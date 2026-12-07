const PAYMENT_METHODS = new Set(['wallet', 'instapay']);
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

function normalizePhone(value) {
    const text = String(value ?? '').replace(/[٠-٩]/g, digit => String(ARABIC_DIGITS.indexOf(digit))).trim();
    if (!/^\+?[\d\s()-]+$/.test(text)) return null;
    const digits = text.replace(/\D/g, '');
    return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

function validateDepositDetails(payload = {}) {
    const method = String(payload.method || '');
    const amount = Number(payload.amount);
    const senderPhone = normalizePhone(payload.senderPhone);

    if (!PAYMENT_METHODS.has(method)) {
        return { valid: false, message: 'اختر طريقة التحويل الصحيحة.' };
    }
    if (!Number.isFinite(amount) || amount <= 0 || Math.round(amount * 100) / 100 !== amount) {
        return { valid: false, message: 'أدخل مبلغاً صحيحاً لا يقل عن قرش واحد.' };
    }
    if (!senderPhone) {
        return { valid: false, message: 'أدخل رقم هاتف صحيحاً أُجري منه التحويل.' };
    }

    return {
        valid: true,
        data: { method, amount, senderPhone }
    };
}

function detectImageMimeType(buffer) {
    if (!Buffer.isBuffer(buffer)) return null;
    if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
        return 'image/jpeg';
    }
    if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
        return 'image/png';
    }
    if (buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') {
        return 'image/webp';
    }
    return null;
}

module.exports = { normalizePhone, validateDepositDetails, detectImageMimeType };
