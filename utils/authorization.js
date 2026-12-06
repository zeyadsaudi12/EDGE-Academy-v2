const STAFF_ROLES = new Set(['teacher', 'assistant']);

function isAdmin(user) {
    return user?.role === 'admin';
}

function ownsTeacherContent(user, ownerIds) {
    if (!STAFF_ROLES.has(user?.role) || !user?.teacherId) return false;
    const owners = (Array.isArray(ownerIds) ? ownerIds : [ownerIds])
        .filter(value => value !== null && value !== undefined && String(value).trim())
        .map(String);
    return owners.length > 0 && owners.every(id => id === String(user.teacherId));
}

function hasTeacherStudentRelationship(student, { courseIds = [], videoIds = [], hasAttendance = false, hasExamResult = false } = {}) {
    if (!student?._id) return false;
    const allowedCourses = new Set(courseIds.map(String));
    const allowedVideos = new Set(videoIds.map(String));
    const enrolledCourses = new Set((student.subscribedCourses || []).map(entry =>
        String(typeof entry === 'string' ? entry : (entry?.courseId || entry?._id || ''))
    ));
    const subscribedVideos = new Set((student.subscribedVideos || []).map(String));
    const watchedVideos = new Set((student.watchedVideos || []).map(entry => String(entry?.videoId || '')));

    return hasAttendance || hasExamResult
        || [...allowedCourses].some(id => enrolledCourses.has(id))
        || [...allowedVideos].some(id => subscribedVideos.has(id) || watchedVideos.has(id));
}

module.exports = { isAdmin, ownsTeacherContent, hasTeacherStudentRelationship };
