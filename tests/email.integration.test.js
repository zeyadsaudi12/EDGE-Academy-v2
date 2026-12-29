const test = require('node:test');
const assert = require('node:assert/strict');
const { sendSupportReplyEmail } = require('../services/email.service');

test('support email builds a message and handles provider responses locally', async t => {
    const keys = ['EMAIL_SMTP_USER', 'EMAIL_SMTP_PASS', 'RESEND_API_KEY', 'EMAIL_FROM', 'PUBLIC_APP_URL'];
    const previous = Object.fromEntries(keys.map(key => [key, process.env[key]]));
    t.after(() => {
        for (const key of keys) {
            if (previous[key] === undefined) delete process.env[key];
            else process.env[key] = previous[key];
        }
    });
    delete process.env.EMAIL_SMTP_USER;
    delete process.env.EMAIL_SMTP_PASS;
    process.env.RESEND_API_KEY = 'local-test-key';
    process.env.EMAIL_FROM = 'test@example.com';
    process.env.PUBLIC_APP_URL = 'https://example.com';
    const requests = [];
    t.mock.method(globalThis, 'fetch', async (_url, options) => {
        requests.push(JSON.parse(options.body));
        return { ok: requests.length === 1, status: requests.length === 1 ? 200 : 503 };
    });
    const input = {
        to: ' Student@Example.com ', studentName: 'طالب تجريبي',
        ticketSubject: 'المحاضرة', replyMessage: 'تمت المراجعة', ticketId: '123'
    };
    assert.deepEqual(await sendSupportReplyEmail(input), { sent: true });
    assert.deepEqual(requests[0].to, ['student@example.com']);
    assert.ok(requests[0].text.includes('https://example.com/support?ticketId=123'));
    assert.deepEqual(await sendSupportReplyEmail(input), {
        sent: false, reason: 'provider_rejected', providerStatus: 503
    });
});
