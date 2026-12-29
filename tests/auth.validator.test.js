const test = require('node:test');
const assert = require('node:assert/strict');
const { validateRegisterPayload, validateLoginPayload } = require('../validators/auth.validator');

test('validateRegisterPayload accepts a valid school student and normalizes fields', () => {
    const result = validateRegisterPayload({
        educationType: 'school',
        fullName: 'أحمد محمد علي حسن',
        username: '  ahmed.ali_1  ',
        birthDate: '2008-05-10',
        phone: ' 01012345678 ',
        parentPhone: ' 01212345678 ',
        nationalId: ' 30805101234567 ',
        governorate: ' القاهرة ',
        grade: 'الصف الثالث الثانوي',
        section: 'علمي علوم',
        secondLanguage: 'فرنسي',
        password: 'StrongPassword123'
    });

    assert.equal(result.valid, true);
    assert.equal(result.data.username, 'ahmed.ali_1');
    assert.equal(result.data.phone, '01012345678');
    assert.equal(result.data.parentPhone, '01212345678');
    assert.equal(result.data.nationalId, '30805101234567');
    assert.equal(result.data.firstName, 'أحمد');
    assert.equal(result.data.lastName, 'حسن');
});

test('validateRegisterPayload rejects invalid nationalId, future birthDate, and short password', () => {
    const base = {
        educationType: 'university',
        fullName: 'سارة خالد محمود',
        username: 'sara_khalid',
        birthDate: '2004-02-15',
        phone: '01112345678',
        nationalId: '30402151234567',
        governorate: 'الجيزة',
        university: 'جامعة القاهرة',
        password: 'Password123!'
    };

    assert.equal(validateRegisterPayload({ ...base, nationalId: '12345' }).valid, false);
    assert.equal(validateRegisterPayload({ ...base, birthDate: '2099-01-01' }).valid, false);
    assert.equal(validateRegisterPayload({ ...base, password: 'short' }).valid, false);
});

test('validateLoginPayload trims phone and rejects non-string credentials', () => {
    const ok = validateLoginPayload({ phone: ' 01012345678 ', password: 'secret' });
    assert.equal(ok.valid, true);
    assert.equal(ok.data.phone, '01012345678');

    assert.equal(validateLoginPayload({ phone: { $ne: null }, password: 'secret' }).valid, false);
    assert.equal(validateLoginPayload({ phone: '01012345678', password: '' }).valid, false);
});
