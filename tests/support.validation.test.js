const test = require('node:test');
const assert = require('node:assert/strict');
const { validateTicketCreation, validateSupportMessage } = require('../utils/supportValidation');

test('support ticket creation validates and normalizes its content', () => {
    assert.deepEqual(validateTicketCreation({
        subject: '  مشكلة   في تسجيل الدخول ',
        category: 'technical',
        message: '  لا أستطيع تسجيل الدخول إلى حسابي.  '
    }), {
        valid: true,
        data: {
            subject: 'مشكلة في تسجيل الدخول',
            category: 'technical',
            message: 'لا أستطيع تسجيل الدخول إلى حسابي.',
            contactEmail: ''
        }
    });

    assert.deepEqual(validateTicketCreation({
        subject: 'استفسار عن الكورس',
        category: 'course',
        contactEmail: '  Student@Example.COM ',
        message: 'أحتاج مساعدة في فتح المحاضرة الثانية.'
    }), {
        valid: true,
        data: {
            subject: 'استفسار عن الكورس',
            category: 'course',
            message: 'أحتاج مساعدة في فتح المحاضرة الثانية.',
            contactEmail: 'student@example.com'
        }
    });

    assert.equal(validateTicketCreation({
        subject: 'استفسار',
        category: 'other',
        contactEmail: 'not-an-email',
        message: 'تفاصيل كافية للطلب'
    }).valid, false);
});

test('support ticket creation rejects missing or unsupported fields', () => {
    assert.equal(validateTicketCreation({ subject: 'س', category: 'other', message: 'تفاصيل كافية' }).valid, false);
    assert.equal(validateTicketCreation({ subject: 'مشكلة تقنية', category: 'unknown', message: 'تفاصيل كافية' }).valid, false);
    assert.equal(validateTicketCreation({ subject: 'مشكلة تقنية', category: 'technical', message: 'قصير' }).valid, false);
});

test('support replies require non-empty messages within the size limit', () => {
    assert.deepEqual(validateSupportMessage('  تم حل المشكلة  '), {
        valid: true,
        data: { message: 'تم حل المشكلة' }
    });
    assert.equal(validateSupportMessage('  ').valid, false);
    assert.equal(validateSupportMessage('x'.repeat(2001)).valid, false);
});
