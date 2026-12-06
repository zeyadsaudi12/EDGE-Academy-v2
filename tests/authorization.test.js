const test = require('node:test');
const assert = require('node:assert/strict');
const { isAdmin, ownsTeacherContent, hasTeacherStudentRelationship } = require('../utils/authorization');

test('only the persisted admin role grants administrator access', () => {
    assert.equal(isAdmin({ role: 'admin' }), true);
    assert.equal(isAdmin({ role: 'student', phone: '01556448880' }), false);
    assert.equal(isAdmin({ role: 'teacher' }), false);
});

test('a teacher can access content owned by their linked teacher profile', () => {
    assert.equal(ownsTeacherContent({ role: 'teacher', teacherId: 'teacher-a' }, ['teacher-a']), true);
    assert.equal(ownsTeacherContent({ role: 'assistant', teacherId: 'teacher-a' }, ['teacher-a']), true);
});

test('staff cannot access another teacher content or content with mismatched ownership', () => {
    assert.equal(ownsTeacherContent({ role: 'teacher', teacherId: 'teacher-a' }, ['teacher-b']), false);
    assert.equal(ownsTeacherContent({ role: 'assistant', teacherId: 'teacher-a' }, ['teacher-a', 'teacher-b']), false);
    assert.equal(ownsTeacherContent({ role: 'teacher' }, ['teacher-a']), false);
    assert.equal(ownsTeacherContent({ role: 'student', teacherId: 'teacher-a' }, ['teacher-a']), false);
});

test('a student is related through a subscribed course', () => {
    assert.equal(hasTeacherStudentRelationship(
        { _id: 'student-a', subscribedCourses: [{ courseId: 'course-a' }] },
        { courseIds: ['course-a'] }
    ), true);
});

test('a student is related through a purchased or watched teacher video', () => {
    assert.equal(hasTeacherStudentRelationship(
        { _id: 'student-a', subscribedVideos: ['video-a'] },
        { videoIds: ['video-a'] }
    ), true);
    assert.equal(hasTeacherStudentRelationship(
        { _id: 'student-a', watchedVideos: [{ videoId: 'video-b' }] },
        { videoIds: ['video-b'] }
    ), true);
});

test('attendance or a teacher exam result establishes a relationship', () => {
    assert.equal(hasTeacherStudentRelationship({ _id: 'student-a' }, { hasAttendance: true }), true);
    assert.equal(hasTeacherStudentRelationship({ _id: 'student-a' }, { hasExamResult: true }), true);
});

test('unrelated students do not match and missing student IDs fail closed', () => {
    assert.equal(hasTeacherStudentRelationship(
        { _id: 'student-a', subscribedCourses: [{ courseId: 'other-course' }], subscribedVideos: ['other-video'] },
        { courseIds: ['course-a'], videoIds: ['video-a'] }
    ), false);
    assert.equal(hasTeacherStudentRelationship(null, { hasAttendance: true }), false);
});
