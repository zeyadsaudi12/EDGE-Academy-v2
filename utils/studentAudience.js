const UNIVERSITY_GRADE = 'طالب جامعي';
const UNIVERSITY_PROVIDERS = new Set(['professor', 'company']);

function getAudienceType(content = {}) {
    if (content.providerType === 'professor') return 'university';
    if (content.providerType === 'company') return 'professional';
    return content.audienceType || 'school';
}

function matchesStudentAudience(user, content = {}) {
    if (!user || user.role !== 'student') return true;

    const audienceType = getAudienceType(content);
    const grades = Array.isArray(content.grades) ? content.grades : [];
    const isUniversityStudent = user.educationType === 'university';

    // University and company content is shared with all university students.
    if (audienceType === 'university' || audienceType === 'professional') {
        return isUniversityStudent;
    }

    if (isUniversityStudent) {
        // Keep support for older records that target university students only
        // through the grade field, without a saved audience type.
        return grades.includes(user.grade || UNIVERSITY_GRADE);
    }

    // School content without an explicit grade is not assigned to a stage,
    // so it is kept out of student results until an admin targets it.
    return grades.includes(user.grade);
}

function matchesStudentVideo(user, video = {}, parentContent = video) {
    if (!matchesStudentAudience(user, parentContent)) return false;
    if (!user || user.role !== 'student' || getAudienceType(parentContent) !== 'school') return true;

    const videoGrades = Array.isArray(video.grades) ? video.grades : [];
    return videoGrades.length === 0 || videoGrades.includes(user.grade);
}

function matchesStudentTeacher(user, teacher = {}) {
    if (!user || user.role !== 'student') return true;

    if (UNIVERSITY_PROVIDERS.has(teacher.providerType)) {
        return user.educationType === 'university';
    }
    if (user.educationType === 'university') return false;

    const grades = Array.isArray(teacher.grades) ? teacher.grades : [];
    return grades.includes(user.grade);
}

module.exports = { getAudienceType, matchesStudentAudience, matchesStudentVideo, matchesStudentTeacher };
