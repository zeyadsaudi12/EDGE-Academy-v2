const User = require('../models/user.model');
const mongoose = require('mongoose');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { COOKIE_NAME, signSession } = require('../middleware/auth');
const { validateRegisterPayload, validateLoginPayload } = require('../validators/auth.validator');
const { sendPasswordResetCodeEmail } = require('../services/email.service');

const RESET_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const RESET_CODE_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const RESET_CODE_DIGITS = '23456789';
const RESET_CODE_TTL_MINUTES = 15;
const RESET_MAX_ATTEMPTS = 5;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^01[0125]\d{8}$/;

function generateAlphanumericResetCode(length = 8) {
    const bytes = crypto.randomBytes(length);
    const chars = [];
    for (let i = 0; i < length; i++) {
        chars.push(RESET_CODE_ALPHABET[bytes[i] % RESET_CODE_ALPHABET.length]);
    }
    // Guarantee at least one letter and one digit.
    if (!chars.some(c => RESET_CODE_LETTERS.includes(c))) {
        chars[0] = RESET_CODE_LETTERS[bytes[0] % RESET_CODE_LETTERS.length];
    }
    if (!chars.some(c => RESET_CODE_DIGITS.includes(c))) {
        chars[length - 1] = RESET_CODE_DIGITS[bytes[length - 1] % RESET_CODE_DIGITS.length];
    }
    return chars.join('');
}

function hashResetCode(code) {
    return crypto.createHash('sha256').update(String(code || '').trim().toUpperCase()).digest('hex');
}

function matchesResetCodeHash(suppliedCode, storedHash) {
    if (!suppliedCode || !storedHash) return false;
    const suppliedHash = hashResetCode(suppliedCode);
    const a = Buffer.from(suppliedHash, 'hex');
    const b = Buffer.from(String(storedHash), 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const sessionCookie = (req) => {
    const forwardedProto = String(req?.get?.('x-forwarded-proto') || '').split(',')[0].trim().toLowerCase();
    const isHttps = req ? (Boolean(req.secure) || forwardedProto === 'https') : process.env.NODE_ENV === 'production';
    return {
        httpOnly: true,
        sameSite: 'lax',
        secure: isHttps,
        maxAge: 8 * 60 * 60 * 1000,
        path: '/'
    };
};

exports.register = async (req, res, next) => {
    try {
        const validation = validateRegisterPayload(req.body);
        if (!validation.valid) {
            return res.status(400).json({ success: false, message: validation.message });
        }
        const {
            username: normalizedUsername,
            firstName,
            secondName,
            thirdName,
            lastName,
            birthDate: parsedBirthDate,
            phone: normalizedPhone,
            parentPhone: normalizedParentPhone,
            nationalId: normalizedNationalId,
            governorate: normalizedGovernorate,
            grade,
            educationType,
            university,
            section,
            secondLanguage,
            password
        } = validation.data;

        const existingUser = await User.findOne({ $or: [{ phone: normalizedPhone }, { nationalId: normalizedNationalId }, { username: normalizedUsername }] });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'رقم الهاتف، الرقم القومي أو اسم المستخدم مسجل مسبقاً' });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const newUser = new User({
            username: normalizedUsername,
            firstName,
            secondName,
            thirdName,
            lastName,
            birthDate: parsedBirthDate,
            phone: normalizedPhone,
            parentPhone: normalizedParentPhone || '',
            nationalId: normalizedNationalId,
            governorate: normalizedGovernorate,
            grade,
            educationType,
            university: university || '',
            faculty: '',
            academicYear: '',
            major: '',
            section: section || '',
            secondLanguage: secondLanguage || '',
            password: hashedPassword,
            devices: []
        });

        await newUser.save();
        const user = newUser.toObject();
        delete user.password;
        res.status(201).json({ success: true, user });
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const validation = validateLoginPayload(req.body);
        if (!validation.valid) {
            return res.status(400).json({ success: false, message: validation.message });
        }
        const { phone: normalizedPhone, password, deviceName } = validation.data;
        let { deviceId } = validation.data;
        const user = await User.findOne({ phone: normalizedPhone }).select('+password');
        if (!user) {
            return res.status(401).json({ success: false, message: 'رقم الهاتف أو كلمة المرور غير صحيحة' });
        }
        if (user.isBlocked) {
            return res.status(403).json({ success: false, message: 'تم إيقاف هذا الحساب من قبل الإدارة. تواصل مع الدعم الفني.' });
        }
        // Migrate legacy plaintext passwords only after a successful login.
        const storedPassword = user.password || '';
        const suppliedPassword = String(password);
        const validPassword = storedPassword.startsWith('$2')
            ? await bcrypt.compare(suppliedPassword, storedPassword)
            : suppliedPassword.length === storedPassword.length && crypto.timingSafeEqual(Buffer.from(suppliedPassword), Buffer.from(storedPassword));
        if (!validPassword) return res.status(401).json({ success: false, message: 'رقم الهاتف أو كلمة المرور غير صحيحة' });
        if (!storedPassword.startsWith('$2')) user.password = await bcrypt.hash(String(password), 12);

        // فحص أمان الأجهزة للطلاب
        if (user.role === 'student') {
            if (!user.devices) user.devices = [];
            
            if (!deviceId) {
                deviceId = 'dev_' + crypto.randomBytes(16).toString('hex');
            } else {
                deviceId = String(deviceId).trim();
                if (!/^[A-Za-z0-9_-]{8,128}$/.test(deviceId)) {
                    deviceId = 'dev_' + crypto.randomBytes(16).toString('hex');
                }
            }

            const foundIndex = user.devices.findIndex(d => d.deviceId === deviceId);

            if (foundIndex !== -1) {
                user.devices[foundIndex].ip = req.ip || 'unknown';
                user.devices[foundIndex].lastUsed = new Date();
            } else {
                if (user.devices.length >= 2) {
                    return res.status(403).json({
                        success: false,
                        message: '❌ لقد تم الوصول للحد الأقصى للأجهزة المسموح بها (جهازين). يرجى تسجيل الخروج من أجهزتك الأخرى أولاً أو التواصل مع الإدارة لإعادة ضبط حسابك.'
                    });
                }

                user.devices.push({
                    deviceId,
                    deviceName: deviceName || 'متصفح ويب',
                    ip: req.ip || 'unknown',
                    lastUsed: new Date()
                });
            }

            user.lastActive = new Date();
            await user.save();
        }

        const userData = user.toObject();
        delete userData.password;
        if (deviceId) {
            userData.deviceId = deviceId;
        }

        let sessionToken;
        try {
            sessionToken = signSession(user);
        } catch (sessionError) {
            console.error('Unable to create login session:', sessionError.message);
            return res.status(503).json({
                success: false,
                message: 'خدمة تسجيل الدخول تحتاج إعداداً من إدارة المنصة. يرجى المحاولة لاحقاً.'
            });
        }

        res.cookie(COOKIE_NAME, sessionToken, sessionCookie(req));
        res.json({ success: true, user: userData, deviceId });
    } catch (err) {
        next(err);
    }
};

exports.logout = (req, res) => {
    res.clearCookie(COOKIE_NAME, sessionCookie(req));
    res.json({ success: true });
};

exports.ping = async (req, res, next) => {
    try {
        const { deviceId } = req.body;
        // The signed session is the only trusted identity.  Never accept a
        // user id from the browser here, otherwise one account can update
        // another account's device/online state.
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });

        if (user.role === 'student' && deviceId) {
            const safeDeviceId = String(deviceId).trim();
            const devices = user.devices || [];
            const found = /^[A-Za-z0-9_-]{8,128}$/.test(safeDeviceId) && devices.some(d => d.deviceId === safeDeviceId);

            if (!found) {
                if (devices.length === 0 && /^[A-Za-z0-9_-]{8,128}$/.test(safeDeviceId)) {
                    user.devices.push({
                        deviceId: safeDeviceId,
                        deviceName: 'جهاز مسجل تلقائياً',
                        ip: req.ip || 'unknown',
                        lastUsed: new Date()
                    });
                } else {
                    return res.status(403).json({ success: false, message: 'device_not_registered' });
                }
            }
        }

        user.lastActive = new Date();
        await user.save();
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};

exports.online = async (req, res, next) => {
    try {
        const activeThreshold = new Date(Date.now() - 2 * 60 * 1000);
        const onlineUsers = await User.find({
            lastActive: { $gte: activeThreshold }
        }).select('firstName lastName phone grade role lastActive');
        res.json(onlineUsers);
    } catch (err) {
        next(err);
    }
};

exports.requestPasswordReset = async (req, res, next) => {
    try {
        const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
        const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';

        if (!PHONE_REGEX.test(phone)) {
            return res.status(400).json({ success: false, message: 'أدخل رقم هاتف صحيح مكون من 11 رقماً.' });
        }
        if (!EMAIL_REGEX.test(email) || email.length > 160) {
            return res.status(400).json({ success: false, message: 'أدخل بريداً إلكترونياً صحيحاً لاستلام الكود.' });
        }

        const user = await User.findOne({ phone }).select('+passwordReset.codeHash +passwordReset.expiresAt +passwordReset.attempts +passwordReset.email');
        if (!user) {
            return res.status(404).json({ success: false, message: 'لا يوجد حساب مسجل برقم الهاتف هذا.' });
        }
        if (user.isBlocked) {
            return res.status(403).json({ success: false, message: 'تم إيقاف هذا الحساب من قبل الإدارة.' });
        }

        const code = generateAlphanumericResetCode(8);
        const expiresAt = new Date(Date.now() + RESET_CODE_TTL_MINUTES * 60 * 1000);
        user.passwordReset = {
            codeHash: hashResetCode(code),
            expiresAt,
            attempts: 0,
            email
        };
        await user.save();

        const emailResult = await sendPasswordResetCodeEmail({
            to: email,
            studentName: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username,
            code,
            expiresMinutes: RESET_CODE_TTL_MINUTES
        });

        if (!emailResult?.sent) {
            user.passwordReset = { codeHash: '', expiresAt: null, attempts: 0, email: '' };
            await user.save();
            return res.status(503).json({
                success: false,
                message: 'تعذر إرسال كود التحقق إلى البريد الإلكتروني حالياً. تأكد من إعدادات البريد أو حاول لاحقاً.'
            });
        }

        res.json({
            success: true,
            message: `تم إرسال كود التحقق إلى ${email}. الكود صالح لمدة ${RESET_CODE_TTL_MINUTES} دقيقة.`
        });
    } catch (err) {
        next(err);
    }
};

exports.verifyPasswordResetCode = async (req, res, next) => {
    try {
        const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
        const code = typeof req.body?.code === 'string' ? req.body.code.trim().toUpperCase() : '';

        if (!PHONE_REGEX.test(phone) || !/^[A-Z0-9]{6,12}$/.test(code)) {
            return res.status(400).json({ success: false, message: 'أدخل رقم الهاتف وكود التحقق بشكل صحيح.' });
        }

        const user = await User.findOne({ phone }).select('+passwordReset.codeHash +passwordReset.expiresAt +passwordReset.attempts');
        if (!user || !user.passwordReset?.codeHash || !user.passwordReset?.expiresAt) {
            return res.status(400).json({ success: false, message: 'لا يوجد طلب إعادة تعيين نشط. اطلب كوداً جديداً.' });
        }
        if (new Date() > new Date(user.passwordReset.expiresAt)) {
            return res.status(400).json({ success: false, message: 'انتهت صلاحية الكود. اطلب كوداً جديداً.' });
        }
        if ((user.passwordReset.attempts || 0) >= RESET_MAX_ATTEMPTS) {
            return res.status(429).json({ success: false, message: 'تم تجاوز عدد المحاولات المسموح بها. اطلب كوداً جديداً.' });
        }

        if (!matchesResetCodeHash(code, user.passwordReset.codeHash)) {
            user.passwordReset.attempts = (user.passwordReset.attempts || 0) + 1;
            await user.save();
            const remaining = Math.max(0, RESET_MAX_ATTEMPTS - user.passwordReset.attempts);
            return res.status(400).json({
                success: false,
                message: remaining > 0 ? `كود التحقق غير صحيح. متبقي ${remaining} محاولات.` : 'تم تجاوز عدد المحاولات. اطلب كوداً جديداً.'
            });
        }

        res.json({ success: true, message: 'تم التحقق من الكود بنجاح. أدخل كلمة المرور الجديدة.' });
    } catch (err) {
        next(err);
    }
};

exports.resetPassword = async (req, res, next) => {
    try {
        const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
        const code = typeof req.body?.code === 'string' ? req.body.code.trim().toUpperCase() : '';
        const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

        if (!PHONE_REGEX.test(phone) || !/^[A-Z0-9]{6,12}$/.test(code)) {
            return res.status(400).json({ success: false, message: 'بيانات التحقق غير صحيحة.' });
        }
        if (newPassword.length < 8) {
            return res.status(400).json({ success: false, message: 'كلمة المرور الجديدة يجب ألا تقل عن 8 أحرف.' });
        }

        const user = await User.findOne({ phone }).select('+password +passwordReset.codeHash +passwordReset.expiresAt +passwordReset.attempts +passwordReset.email');
        if (!user || !user.passwordReset?.codeHash || !user.passwordReset?.expiresAt) {
            return res.status(400).json({ success: false, message: 'لا يوجد طلب إعادة تعيين نشط. اطلب كوداً جديداً.' });
        }
        if (new Date() > new Date(user.passwordReset.expiresAt)) {
            return res.status(400).json({ success: false, message: 'انتهت صلاحية الكود. اطلب كوداً جديداً.' });
        }
        if ((user.passwordReset.attempts || 0) >= RESET_MAX_ATTEMPTS) {
            return res.status(429).json({ success: false, message: 'تم تجاوز عدد المحاولات. اطلب كوداً جديداً.' });
        }

        if (!matchesResetCodeHash(code, user.passwordReset.codeHash)) {
            user.passwordReset.attempts = (user.passwordReset.attempts || 0) + 1;
            await user.save();
            return res.status(400).json({ success: false, message: 'كود التحقق غير صحيح.' });
        }

        user.password = await bcrypt.hash(newPassword, 12);
        user.passwordReset = { codeHash: '', expiresAt: null, attempts: 0, email: '' };
        await user.save();

        res.json({ success: true, message: 'تم تغيير كلمة المرور بنجاح! يمكنك تسجيل الدخول الآن.' });
    } catch (err) {
        next(err);
    }
};
