const test = require('node:test');
const assert = require('node:assert/strict');
const { isContentAccessBlocked } = require('../utils/contentAccess');

test('content access blocks target the chosen student and content', () => {
    const student = {
        role: 'student',
        contentAccessBlocks: [
            { contentType: 'video', contentId: 'video-1' },
            { contentType: 'course', contentId: 'course-2' }
        ]
    };

    assert.equal(isContentAccessBlocked(student, { videoId: 'video-1' }), true);
    assert.equal(isContentAccessBlocked(student, { videoId: 'video-2', courseId: 'course-2' }), true);
    assert.equal(isContentAccessBlocked(student, { videoId: 'video-2', courseId: 'course-3' }), false);
    assert.equal(isContentAccessBlocked({ ...student, role: 'admin' }, { videoId: 'video-1' }), false);
});
