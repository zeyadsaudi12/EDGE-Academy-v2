function isContentAccessBlocked(user, { videoId, courseId } = {}) {
    if (user?.role !== 'student' || !Array.isArray(user.contentAccessBlocks)) return false;

    return user.contentAccessBlocks.some(block => (
        (block.contentType === 'video' && videoId && String(block.contentId) === String(videoId)) ||
        (block.contentType === 'course' && courseId && String(block.contentId) === String(courseId))
    ));
}

module.exports = { isContentAccessBlocked };
