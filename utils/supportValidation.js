const SUPPORT_CATEGORIES = new Set(['technical', 'account', 'wallet', 'course', 'other']);

function validateTicketCreation(payload = {}) {
    const subject = String(payload.subject ?? '').replace(/\s+/g, ' ').trim();
    const category = String(payload.category ?? '');
    const message = String(payload.message ?? '').replace(/\r\n?/g, '\n').trim();

    if (subject.length < 3 || subject.length > 100) {
        return { valid: false, message: 'اكتب عنواناً من 3 إلى 100 حرف.' };
    }
    if (!SUPPORT_CATEGORIES.has(category)) {
        return { valid: false, message: 'اختر نوع الطلب من القائمة.' };
    }
    if (message.length < 5 || message.length > 2000) {
        return { valid: false, message: 'اكتب تفاصيل من 5 إلى 2000 حرف.' };
    }

    return { valid: true, data: { subject, category, message } };
}

function validateSupportMessage(value) {
    const message = String(value ?? '').replace(/\r\n?/g, '\n').trim();
    if (message.length < 1 || message.length > 2000) {
        return { valid: false, message: 'اكتب رسالة من حرف واحد إلى 2000 حرف.' };
    }
    return { valid: true, data: { message } };
}

module.exports = { SUPPORT_CATEGORIES, validateTicketCreation, validateSupportMessage };
