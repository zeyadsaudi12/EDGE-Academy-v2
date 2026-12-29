const test = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const mongoose = require('mongoose');
const uri = process.env.TEST_MONGODB_URI;

test('catalogue counts lectures from local MongoDB', { skip: !uri }, async t => {
    const address = new URL(uri);
    assert.equal(address.protocol, 'mongodb:');
    assert.ok(['localhost', '127.0.0.1', '[::1]'].includes(address.hostname), 'Use a local test MongoDB');
    const dbName = 'edge_test_catalogue_' + randomUUID().replace(/-/g, '');
    await mongoose.connect(uri, { dbName, serverSelectionTimeoutMS: 5000 });
    t.after(async () => {
        try {
            if (mongoose.connection.name === dbName) await mongoose.connection.dropDatabase();
        } finally {
            await mongoose.disconnect();
        }
    });

    const Course = require('../features/courses/models/course.model');
    const Video = require('../features/courses/models/video.model');
    const controller = require('../features/courses/controllers/course.controller');
    const course = await Course.create({ title: 'كورس تجريبي', requiresCode: false });
    await Video.create([
        { title: 'المحاضرة الأولى', courseId: String(course._id) },
        { title: 'المحاضرة الثانية', courseId: String(course._id) }
    ]);
    const response = { json(body) { this.body = body; return this; } };
    await controller.getCourses({ query: {}, user: null }, response, error => { throw error; });
    const result = response.body.find(item => String(item._id) === String(course._id));
    assert.ok(result);
    assert.equal(result.videoCount, 2);
    assert.equal(result.subscriberCount, 0);
});
