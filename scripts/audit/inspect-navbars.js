const fs = require('fs');

const files = [
    'public/pages/index.html',
    'public/pages/teachers.html',
    'public/pages/subjects.html',
    'public/pages/courses.html',
    'public/pages/exams.html',
    'public/pages/play-study.html',
    'public/pages/course-view.html',
    'public/pages/teacher-profile.html',
    'public/pages/profile.html'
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
