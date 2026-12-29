const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const Course = require('../features/courses/models/course.model');
const Video = require('../features/courses/models/video.model');
const User = require('../models/user.model');
const Teacher = require('../features/teachers/models/teacher.model');
const courseController = require('../features/courses/controllers/course.controller');
const videoController = require('../features/courses/controllers/video.controller');

test('course catalogue returns unique student subscriber counts', async t => {
    const courseId = new mongoose.Types.ObjectId();
    const query = {
        sort() { return this; },
        lean: async () => [{
            _id: courseId,
            title: 'Course',
            price: null,
            requiresCode: false,
            grades: [],
            teacherId: null,
            hidden: false
        }]
    };
    t.mock.method(Course, 'find', () => query);
    t.mock.method(Video, 'aggregate', async () => []);
    t.mock.method(User, 'aggregate', async pipeline => {
        assert.ok(pipeline.some(stage => stage.$unwind === '$subscribedCourses'));
        return [{ _id: String(courseId), count: 4 }];
    });

    const response = { json(body) { this.body = body; return this; } };
    await courseController.getCourses({ query: {}, user: null }, response, error => { throw error; });

    assert.equal(response.body[0].subscriberCount, 4);
});

test('video catalogue returns student watch counts without exposing media URLs', async t => {
    const videoId = new mongoose.Types.ObjectId();
    const videoQuery = {
        select() { return this; },
        sort() { return this; },
        lean: async () => [{
            _id: videoId,
            title: 'Standalone lecture',
            courseId: '',
            teacherId: null,
            grades: [],
            audienceType: 'school',
            providerType: 'teacher',
            link: 'https://media.example/video'
        }]
    };
    const teacherQuery = {
        select() { return this; },
        lean: async () => []
    };
    t.mock.method(Video, 'find', () => videoQuery);
    t.mock.method(Teacher, 'find', () => teacherQuery);
    t.mock.method(User, 'aggregate', async pipeline => {
        assert.ok(pipeline.some(stage => stage.$unwind === '$watchedVideos'));
        return [{ _id: videoId, count: 9 }];
    });

    const response = { json(body) { this.body = body; return this; } };
    await videoController.getAllVideos({ query: {}, user: null }, response, error => { throw error; });

    assert.equal(response.body[0].viewCount, 9);
    assert.equal('link' in response.body[0], false);
});
