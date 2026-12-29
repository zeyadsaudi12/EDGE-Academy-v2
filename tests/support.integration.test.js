const test = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const mongoose = require('mongoose');

const uri = process.env.TEST_MONGODB_URI;

test('support ticket lifecycle with a local MongoDB', { skip: !uri }, async t => {
    const address = new URL(uri);
    assert.equal(address.protocol, 'mongodb:');
    assert.ok(['localhost', '127.0.0.1', '[::1]'].includes(address.hostname), 'Use a local test MongoDB');
    const dbName = 'edge_test_support_' + randomUUID().replace(/-/g, '');
    await mongoose.connect(uri, { dbName, serverSelectionTimeoutMS: 5000 });
    t.after(async () => {
        try {
            if (mongoose.connection.name === dbName) await mongoose.connection.dropDatabase();
        } finally {
            await mongoose.disconnect();
        }
    });

    const email = require('../services/email.service');
    const notifications = [];
    t.mock.method(email, 'sendSupportReplyEmail', async payload => {
        notifications.push(payload);
        return { sent: true };
    });
    // Register the referenced model used by ticket population.
    require('../models/user.model');
    const controller = require('../features/support/controllers/support.controller');
    const student = { _id: new mongoose.Types.ObjectId(), role: 'student', email: 'student@example.com' };
    const admin = { _id: new mongoose.Types.ObjectId(), role: 'admin' };

    async function call(handler, req) {
        const result = { status: 200, body: null };
        const res = {
            status(code) { result.status = code; return this; },
            json(body) { result.body = body; return this; }
        };
        await handler(req, res, error => { throw error; });
        return result;
    }

    const created = await call(controller.createMine, {
        user: student,
        body: { subject: 'مشكلة المحاضرة', category: 'course', message: 'المحاضرة لا تفتح', contactEmail: student.email }
    });
    assert.equal(created.status, 201);
    const id = created.body.ticket.id;
    assert.equal(created.body.ticket.status, 'open');
    assert.equal(created.body.ticket.messages.length, 1);

    const list = await call(controller.listMine, { user: student });
    assert.equal(list.body.tickets.length, 1);
    const detail = await call(controller.getMine, { user: student, params: { id } });
    assert.equal(detail.body.ticket.subject, 'مشكلة المحاضرة');

    const first = await call(controller.replyAdmin, {
        user: admin, params: { id }, body: { message: 'تمت مراجعة الطلب' }
    });
    assert.equal(first.body.ticket.status, 'in_progress');
    assert.equal(first.body.emailNotified, true);
    assert.equal(notifications.length, 1);
    assert.equal(notifications[0].to, student.email);

    const second = await call(controller.replyAdmin, {
        user: admin, params: { id }, body: { message: 'جرب مرة أخرى' }
    });
    assert.equal(second.body.emailNotified, false);
    assert.equal(notifications.length, 1);

    const resolved = await call(controller.updateStatus, {
        user: admin, params: { id }, body: { status: 'resolved' }
    });
    assert.equal(resolved.body.ticket.status, 'resolved');
    const reply = await call(controller.replyMine, {
        user: student, params: { id }, body: { message: 'ما زالت المشكلة موجودة' }
    });
    assert.equal(reply.body.ticket.status, 'open');
    assert.equal(reply.body.ticket.messages.length, 4);

    const invalid = await call(controller.updateStatus, {
        user: admin, params: { id }, body: { status: 'unknown' }
    });
    assert.equal(invalid.status, 400);
});
