const test = require('node:test');
const assert = require('node:assert/strict');
const { validateDepositDetails, detectImageMimeType } = require('../utils/walletValidation');

test('wallet deposit validation normalizes supported methods, amounts, and phone numbers', () => {
    assert.deepEqual(validateDepositDetails({
        method: 'instapay',
        amount: '125.50',
        senderPhone: '٠١٠ ١٢٣٤ ٥٦٧٨'
    }), {
        valid: true,
        data: { method: 'instapay', amount: 125.5, senderPhone: '01012345678' }
    });
});

test('wallet deposit validation rejects unsupported methods and malformed values', () => {
    assert.equal(validateDepositDetails({ method: 'cash', amount: 20, senderPhone: '01012345678' }).valid, false);
    assert.equal(validateDepositDetails({ method: 'wallet', amount: 0, senderPhone: '01012345678' }).valid, false);
    assert.equal(validateDepositDetails({ method: 'wallet', amount: 1.234, senderPhone: '01012345678' }).valid, false);
    assert.equal(validateDepositDetails({ method: 'wallet', amount: 10, senderPhone: 'not-a-phone' }).valid, false);
});

test('wallet proof validation identifies image signatures rather than trusting filenames', () => {
    assert.equal(detectImageMimeType(Buffer.from([0xff, 0xd8, 0xff, 0x00])), 'image/jpeg');
    assert.equal(detectImageMimeType(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), 'image/png');
    assert.equal(detectImageMimeType(Buffer.from('RIFF0000WEBP')), 'image/webp');
    assert.equal(detectImageMimeType(Buffer.from('not an image')), null);
});
