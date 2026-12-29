const SCHOOL_GRADES = new Set([
    'الصف الأول الإعدادي', 'الصف الثاني الإعدادي', 'الصف الثالث الإعدادي',
    'الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي'
]);
const SCHOOL_SECTIONS = new Set(['علمي علوم', 'علمي رياضة', 'أدبي']);
const SECOND_LANGUAGES = new Set(['فرنسي', 'إيطالي', 'ألماني']);
const ARABIC_NAME_PATTERN = /^[\u0621-\u063A\u0641-\u064A\u0670\u0649\s]+$/;
const USERNAME_PATTERN = /^[A-Za-z0-9._-]{3,40}$/;
const PHONE_PATTERN = /^01[0125]\d{8}$/;
const NATIONAL_ID_PATTERN = /^\d{14}$/;

function validateRegisterPayload(body = {}) {
    const educationType = body.educationType === 'university' ? 'university' : 'school';
    const { username, birthDate, phone, nationalId, governorate, password } = body;
    const submittedFullName = String(body.fullName || '').trim();
    const legacyNameParts = [body.firstName, body.secondName, body.thirdName, body.lastName]
        .map(name => String(name || '').trim())
        .filter(Boolean);
    const nameParts = (submittedFullName ? submittedFullName.split(/\s+/) : legacyNameParts)
        .map(name => String(name).trim().replace(/\s+/g, ' '));

    let university = String(body.university || '').trim();
    const otherUniversity = String(body.otherUniversity || '').trim();
    let parentPhone = typeof body.parentPhone === 'string' ? body.parentPhone.trim() : '';
    let grade = String(body.grade || '').trim();
    let section = String(body.section || '').trim();
    let secondLanguage = String(body.secondLanguage || '').trim();

    if (educationType === 'university') {
        if (university === 'أخرى') university = otherUniversity;
        if (!university || university.length > 120) {
            return { valid: false, message: 'الرجاء اختيار الجامعة للطالب الجامعي' };
        }
        grade = 'طالب جامعي';
        section = '';
        secondLanguage = '';
    } else {
        if (!parentPhone) {
            return { valid: false, message: 'رقم هاتف ولي الأمر مطلوب لطلاب المدارس' };
        }
        if (!grade) {
            return { valid: false, message: 'الرجاء اختيار الصف الدراسي' };
        }
        if (!SCHOOL_GRADES.has(grade)) {
            return { valid: false, message: 'الصف الدراسي المختار غير صحيح' };
        }
        const requiresSection = ['الصف الثاني الثانوي', 'الصف الثالث الثانوي'].includes(grade);
        section = requiresSection ? section : '';
        if (requiresSection && !SCHOOL_SECTIONS.has(section)) {
            return { valid: false, message: 'اختر الشعبة المناسبة للصف الدراسي' };
        }
        if (!SECOND_LANGUAGES.has(secondLanguage)) {
            return { valid: false, message: 'اختر اللغة الثانية' };
        }
        university = '';
    }

    const normalizedPhone = typeof phone === 'string' ? phone.trim() : '';
    const normalizedNationalId = typeof nationalId === 'string' ? nationalId.trim() : '';
    const normalizedGovernorate = typeof governorate === 'string' ? governorate.trim() : '';

    if (!username || !birthDate || !normalizedPhone || !normalizedNationalId || !normalizedGovernorate || !password) {
        return { valid: false, message: 'الرجاء ملء جميع الحقول المطلوبة' };
    }

    const parsedBirthDate = new Date(birthDate);
    if (Number.isNaN(parsedBirthDate.getTime()) || parsedBirthDate > new Date()) {
        return { valid: false, message: 'تاريخ الميلاد غير صحيح' };
    }

    if (!NATIONAL_ID_PATTERN.test(normalizedNationalId)) {
        return { valid: false, message: 'الرقم القومي يجب أن يتكون من 14 رقماً' };
    }

    if ((nameParts.length !== 3 && nameParts.length !== 4)
        || nameParts.some(name => name.length < 2 || !ARABIC_NAME_PATTERN.test(name))) {
        return { valid: false, message: 'اكتب الاسم الكامل بالعربية من ثلاث أو أربع كلمات' };
    }

    const storedNameParts = nameParts.length === 3
        ? [nameParts[0], '', '', nameParts.slice(1).join(' ')]
        : nameParts;

    const normalizedUsername = String(username).trim();
    if (!USERNAME_PATTERN.test(normalizedUsername)) {
        return { valid: false, message: 'اسم المستخدم يجب أن يكون من 3 إلى 40 حرفاً إنجليزياً أو رقماً (._- مسموحة)' };
    }

    if (!PHONE_PATTERN.test(normalizedPhone) || (parentPhone && !PHONE_PATTERN.test(parentPhone))) {
        return { valid: false, message: 'رقم الهاتف غير صحيح' };
    }

    if (String(password).length < 8) {
        return { valid: false, message: 'كلمة المرور يجب ألا تقل عن 8 أحرف' };
    }

    return {
        valid: true,
        data: {
            username: normalizedUsername,
            firstName: storedNameParts[0],
            secondName: storedNameParts[1],
            thirdName: storedNameParts[2],
            lastName: storedNameParts[3],
            birthDate: parsedBirthDate,
            phone: normalizedPhone,
            parentPhone,
            nationalId: normalizedNationalId,
            governorate: normalizedGovernorate,
            grade,
            educationType,
            university,
            section,
            secondLanguage,
            password: String(password)
        }
    };
}

function validateLoginPayload(body = {}) {
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (!phone || !password) {
        return { valid: false, message: 'رقم الهاتف وكلمة المرور مطلوبان' };
    }
    return {
        valid: true,
        data: {
            phone,
            password,
            deviceName: body.deviceName,
            deviceId: body.deviceId
        }
    };
}

module.exports = {
    SCHOOL_GRADES,
    SCHOOL_SECTIONS,
    SECOND_LANGUAGES,
    validateRegisterPayload,
    validateLoginPayload
};
