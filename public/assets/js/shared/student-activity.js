(function () {
    'use strict';
    const base = () => typeof API_URL !== 'undefined' ? API_URL :
        location.origin + (location.pathname.includes('/masar') ? '/masar' : '');
    const idOf = value => String(value && typeof value === 'object'
        ? (value.videoId?._id || value.videoId || value.courseId?._id || value.courseId || value.teacherId || value._id || '')
        : value || '');
    async function json(path) {
        const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        const response = await fetch(base() + path, { credentials: 'same-origin', headers, cache: 'no-store' });
        if (!response.ok) throw new Error('تعذر تحميل البيانات');
        return response.json();
    }
    async function results(userId) {
        try {
            const response = await json('/api/exams/student/' + encodeURIComponent(userId) + '/results');
            if (response.success && Array.isArray(response.results)) return response.results;
        } catch (_) {}
        const response = await json('/api/exams');
        if (!response.success || !Array.isArray(response.exams)) throw new Error('تعذر تحميل النتائج');
        return response.exams.flatMap(exam => (exam.results || [])
            .filter(result => idOf(result.studentId) === String(userId))
            .map(result => ({
                examId: exam._id, examTitle: exam.title, subject: exam.subject,
                teacherName: exam.teacherName, totalMarks: exam.totalMarks,
                score: result.score, percentage: result.percentage,
                isGraded: result.isGraded, submittedAt: result.submittedAt
            })));
    }
    async function load(userId, onUpdate) {
        const profile = await json('/api/users/' + encodeURIComponent(userId));
        if (!profile.success || !profile.user) throw new Error('تعذر تحميل بيانات الحساب');
        const user = profile.user;
        const data = { courses: [], lectures: [], results: [], teachers: [] };
        const errors = new Set();
        const pending = new Set(Object.keys(data));
        const ids = key => new Set((Array.isArray(user[key]) ? user[key] : []).map(idOf).filter(Boolean));
        const courses = ids('subscribedCourses'), videos = ids('subscribedVideos');
        const watched = ids('watchedVideos'), teachers = ids('followedTeachers');
        const snapshot = () => ({ user, data, errors, pending, watched });
        onUpdate?.(snapshot());
        await Promise.all([
            ['courses', '/api/courses'], ['lectures', '/api/videos'],
            ['results', null], ['teachers', '/api/teachers']
        ].map(async ([kind, path]) => {
            try {
                const response = kind === 'results' ? await results(userId) : await json(path);
                if (!Array.isArray(response)) throw new Error('بيانات غير متاحة');
                data[kind] = kind === 'results' ? response.slice().sort((a,b) =>
                    (Date.parse(b.submittedAt) || 0) - (Date.parse(a.submittedAt) || 0)) :
                    response.filter(item => {
                        const id = idOf(item._id);
                        if (kind === 'courses') return courses.has(id);
                        if (kind === 'teachers') return teachers.has(id);
                        return videos.has(id) || watched.has(id) || (item.courseId && courses.has(idOf(item.courseId)));
                    });
            } catch (_) { errors.add(kind); }
            finally { pending.delete(kind); onUpdate?.(snapshot()); }
        }));
        return snapshot();
    }
    window.EdgeStudentActivity = { load, idOf };
})();

