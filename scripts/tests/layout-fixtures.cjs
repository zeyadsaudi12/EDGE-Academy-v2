// Synthetic records used only by the local layout preview.
const teacher = {
    _id: '000000000000000000000002',
    name: 'أستاذ تجريبي',
    subjectAr: 'الرياضيات',
    providerType: 'teacher',
    schedule: [{ center: 'السنتر التجريبي', day: 'السبت', grade: 'الأول الثانوي', time: '16:00' }]
};
const video = {
    _id: '000000000000000000000003',
    title: 'المحاضرة الأولى في الرياضيات',
    teacherId: teacher._id,
    courseId: '000000000000000000000004',
    grades: ['الأول الثانوي'],
    parts: [],
    bookletFiles: [],
    homeworkFiles: []
};

function previewResponse(pathname) {
    if (pathname === '/api/teachers') return [teacher];
    if (pathname === '/api/videos') return [video];
    if (pathname === '/api/videos/' + video._id) return { success: true, video };
    if (pathname === '/api/teachers/dashboard/' + teacher._id) {
        return { success: true, teacher, stats: {}, attendances: [], videos: [video], exams: [], questions: [] };
    }
    return null;
}

module.exports = { teacher, video, previewResponse };
