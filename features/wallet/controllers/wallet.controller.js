const mongoose = require('mongoose');
const User = require('../../../models/user.model');
const WalletDeposit = require('../models/walletDeposit.model');
const WalletTransaction = require('../models/walletTransaction.model');
const { validateDepositDetails, detectImageMimeType } = require('../../../utils/walletValidation');

function serializeDeposit(deposit) {
    return {
        id: String(deposit._id),
        method: deposit.method,
        amount: deposit.amount,
        senderPhone: deposit.senderPhone,
        status: deposit.status,
        adminNote: deposit.adminNote || '',
        reviewedAt: deposit.reviewedAt || null,
        createdAt: deposit.createdAt,
        student: deposit.userId?.firstName !== undefined
            ? {
                id: String(deposit.userId._id),
                name: `${deposit.userId.firstName || ''} ${deposit.userId.lastName || ''}`.trim(),
                phone: deposit.userId.phone || '',
                username: deposit.userId.username || ''
            }
            : null
    };
}

exports.summary = async (req, res, next) => {
    try {
        const [pendingRequests, transactions] = await Promise.all([
            WalletDeposit.countDocuments({ userId: req.user._id, status: 'pending' }),
            WalletTransaction.find({ userId: req.user._id })
                .sort({ createdAt: -1 })
                .limit(30)
                .select('type direction amount balanceAfter description createdAt')
                .lean()
        ]);
        res.json({
            success: true,
            balance: Math.max(0, Number(req.user.balance) || 0),
            pendingRequests,
            transactions
        });
    } catch (err) {
        next(err);
    }
};

exports.listInvoices = async (req, res, next) => {
    try {
        const invoices = await WalletTransaction.find({
            userId: req.user._id,
            type: 'course_purchase',
            direction: 'debit'
        })
            .sort({ createdAt: -1 })
            .limit(100)
            .select('amount description referenceId createdAt')
            .lean();
        res.json({
            success: true,
            invoices: invoices.map(invoice => ({
                id: String(invoice._id),
                amount: invoice.amount,
                description: invoice.description,
                referenceId: invoice.referenceId,
                createdAt: invoice.createdAt
            }))
        });
    } catch (err) {
        next(err);
    }
};

exports.listMine = async (req, res, next) => {
    try {
        const deposits = await WalletDeposit.find({ userId: req.user._id })
            .sort({ createdAt: -1 })
            .limit(50)
            .select('method amount senderPhone status adminNote reviewedAt createdAt')
            .lean();
        res.json({ success: true, deposits: deposits.map(serializeDeposit) });
    } catch (err) {
        next(err);
    }
};

exports.createDeposit = async (req, res, next) => {
    try {
        const validation = validateDepositDetails(req.body);
        if (!validation.valid) {
            return res.status(400).json({ success: false, message: validation.message });
        }
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ success: false, message: 'أرفق صورة واضحة لإيصال التحويل.' });
        }

        const proofMimeType = detectImageMimeType(req.file.buffer);
        if (!proofMimeType || proofMimeType !== req.file.mimetype) {
            return res.status(400).json({ success: false, message: 'ملف الإثبات يجب أن يكون صورة JPG أو PNG أو WEBP صحيحة.' });
        }

        const deposit = await WalletDeposit.create({
            userId: req.user._id,
            ...validation.data,
            proof: req.file.buffer,
            proofMimeType
        });
        res.status(201).json({
            success: true,
            message: 'تم إرسال طلب الشحن، وسيُضاف الرصيد بعد مراجعة التحويل.',
            deposit: serializeDeposit(deposit)
        });
    } catch (err) {
        next(err);
    }
};

exports.listAdmin = async (req, res, next) => {
    try {
        const status = String(req.query.status || 'pending');
        if (!['pending', 'approved', 'rejected', 'all'].includes(status)) {
            return res.status(400).json({ success: false, message: 'حالة الطلب غير صحيحة.' });
        }
        const filter = status === 'all' ? {} : { status };
        const deposits = await WalletDeposit.find(filter)
            .populate('userId', 'firstName lastName phone username')
            .sort({ createdAt: -1 })
            .limit(100)
            .select('userId method amount senderPhone status adminNote reviewedAt createdAt')
            .lean();
        res.json({ success: true, deposits: deposits.map(serializeDeposit) });
    } catch (err) {
        next(err);
    }
};

exports.getProof = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ success: false, message: 'معرف الطلب غير صالح.' });
        }
        const deposit = await WalletDeposit.findById(req.params.id)
            .select('+proof proofMimeType userId')
            .lean();
        if (!deposit) return res.status(404).json({ success: false, message: 'طلب الشحن غير موجود.' });
        if (req.user.role !== 'admin' && String(deposit.userId) !== String(req.user._id)) {
            return res.status(403).json({ success: false, message: 'لا تملك صلاحية عرض هذا الإيصال.' });
        }
        res.set({
            'Content-Type': deposit.proofMimeType,
            'Cache-Control': 'private, no-store',
            'X-Content-Type-Options': 'nosniff'
        }).send(deposit.proof);
    } catch (err) {
        next(err);
    }
};

exports.reviewDeposit = async (req, res, next) => {
    const decision = String(req.body.decision || '');
    const adminNote = String(req.body.note || '').trim().slice(0, 500);
    if (!['approve', 'reject'].includes(decision)) {
        return res.status(400).json({ success: false, message: 'اختر قبول الطلب أو رفضه.' });
    }
    if (decision === 'reject' && !adminNote) {
        return res.status(400).json({ success: false, message: 'اكتب سبب رفض الطلب ليظهر للطالب.' });
    }
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ success: false, message: 'معرف الطلب غير صالح.' });
    }

    if (decision === 'reject') {
        try {
            const deposit = await WalletDeposit.findOneAndUpdate(
                { _id: req.params.id, status: 'pending' },
                { $set: { status: 'rejected', adminNote, reviewedBy: req.user._id, reviewedAt: new Date() } },
                { new: true, runValidators: true }
            ).select('userId method amount senderPhone status adminNote reviewedAt createdAt').lean();
            if (!deposit) {
                const exists = await WalletDeposit.exists({ _id: req.params.id });
                return res.status(exists ? 409 : 404).json({
                    success: false,
                    message: exists ? 'تمت مراجعة الطلب بالفعل.' : 'طلب الشحن غير موجود.'
                });
            }
            return res.json({ success: true, deposit: serializeDeposit(deposit) });
        } catch (err) {
            return next(err);
        }
    }

    let session;
    try {
        session = await mongoose.startSession();
        let response;
        await session.withTransaction(async () => {
            const deposit = await WalletDeposit.findOne({ _id: req.params.id, status: 'pending' }).session(session);
            if (!deposit) {
                const exists = await WalletDeposit.exists({ _id: req.params.id }).session(session);
                throw Object.assign(new Error(exists ? 'تمت مراجعة الطلب بالفعل.' : 'طلب الشحن غير موجود.'), {
                    statusCode: exists ? 409 : 404
                });
            }
            const user = await User.findOne({ _id: deposit.userId, role: 'student' }).session(session);
            if (!user) throw Object.assign(new Error('حساب الطالب غير موجود.'), { statusCode: 404 });

            user.balance = Math.max(0, Number(user.balance) || 0) + deposit.amount;
            await user.save({ session });

            const [transaction] = await WalletTransaction.create([{
                userId: user._id,
                type: 'deposit',
                direction: 'credit',
                amount: deposit.amount,
                balanceAfter: user.balance,
                description: 'شحن المحفظة بعد اعتماد التحويل',
                depositRequestId: deposit._id,
                performedBy: req.user._id
            }], { session });

            deposit.status = 'approved';
            deposit.reviewedBy = req.user._id;
            deposit.reviewedAt = new Date();
            deposit.adminNote = adminNote;
            deposit.transactionId = transaction._id;
            await deposit.save({ session });
            response = {
                deposit: serializeDeposit(deposit),
                balance: user.balance
            };
        });
        res.json({ success: true, ...response });
    } catch (err) {
        if (err.statusCode) return res.status(err.statusCode).json({ success: false, message: err.message });
        next(err);
    } finally {
        if (session) await session.endSession();
    }
};
