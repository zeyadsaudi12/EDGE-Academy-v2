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
const tickets = [
    {
        id: '000000000000000000000011', subject: 'المحاضرة لا تفتح على الموبايل',
        category: 'course', status: 'in_progress', lastMessage: 'هنراجع المشكلة ونرد عليك قريبًا.',
        createdAt: '2026-12-28T10:00:00Z', lastActivityAt: '2026-12-29T10:00:00Z',
        messages: [
            { senderRole: 'student', message: 'المحاضرة بتقف عند بداية التشغيل.', createdAt: '2026-12-28T10:00:00Z' },
            { senderRole: 'admin', message: 'هنراجع المشكلة ونرد عليك قريبًا.', createdAt: '2026-12-29T10:00:00Z' }
        ]
    },
    {
        id: '000000000000000000000012', subject: 'استفسار عن المحفظة',
        category: 'wallet', status: 'resolved', lastMessage: 'تم توضيح طريقة الاستخدام.',
        createdAt: '2026-12-25T10:00:00Z', lastActivityAt: '2026-12-26T10:00:00Z',
        messages: []
    }
];

function previewResponse(pathname) {
    if (pathname === '/api/support/mine') return { success: true, tickets };
    if (pathname.startsWith('/api/support/mine/')) {
        const ticket = tickets.find(item => pathname.endsWith('/' + item.id));
        if (ticket) return { success: true, ticket };
    }
    if (pathname === '/api/teachers') return [teacher];
    if (pathname === '/api/videos') return [video];
    if (pathname === '/api/videos/' + video._id) return { success: true, video };
    if (pathname === '/api/teachers/dashboard/' + teacher._id) {
        return { success: true, teacher, stats: {}, attendances: [], videos: [video], exams: [], questions: [] };
    }
    return null;
}

module.exports = { teacher, video, previewResponse };
