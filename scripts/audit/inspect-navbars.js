const fs = require('fs');

const files = [
    'public/pages/home/index.html',
    'public/pages/teachers/teachers.html',
    'public/pages/courses/subjects.html',
    'public/pages/courses/courses.html',
    'public/pages/student/exams.html',
    'public/pages/student/play-study.html',
    'public/pages/courses/course-view.html',
    'public/pages/teachers/teacher-profile.html',
    'public/pages/student/profile.html'
];

files.forEach(f => {
    if (!fs.existsSync(f)) return;
    const content = fs.readFileSync(f, 'utf8');
    const m = content.match(/<div class="header-center">([\s\S]*?)<\/div>/);
    if (m) {
        const links = m[1].match(/href="([^"]+)"/g) || [];
        console.log(f + ' (Desktop): ' + links.join(', '));
    }
});
