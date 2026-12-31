// ==========================================
// SUBJECTS DIRECTORY LOGIC
// ==========================================

const SUBJECT_ICONS_MAP = {
    "الرياضيات": "fa-calculator",
    "رياضيات": "fa-calculator",
    "رياضيات وتفاضل": "fa-square-root-variable",
    "تفاضل وتكامل": "fa-infinity",
    "العلوم": "fa-flask",
    "علوم": "fa-flask",
    "اللغة العربية": "fa-book-open",
    "عربي": "fa-book-open",
    "لغة عربية": "fa-book-open",
    "الفيزياء": "fa-atom",
    "فيزياء": "fa-atom",
    "الكيمياء": "fa-vials",
    "كيمياء": "fa-vials",
    "اللغة الإنجليزية": "fa-language",
    "انجليزي": "fa-language",
    "لغة إنجليزية": "fa-language",
    "الأحياء": "fa-dna",
    "أحياء": "fa-dna",
    "أحياء وجيولوجيا": "fa-dna",
    "جيولوجيا": "fa-mountain",
    "برمجه": "fa-laptop-code",
    "برمجة": "fa-code",
    "حاسب آلي": "fa-computer",
    "تاريخ": "fa-landmark",
    "جغرافيا": "fa-earth-africa",
    "دراسات": "fa-book-atlas",
    "فلسفة": "fa-brain",
    "منطق": "fa-lightbulb",
    "علم نفس": "fa-users-line",
    "تربية دينية": "fa-mosque",
    "دين": "fa-mosque",
    "فرنساوي": "fa-comments",
    "فرنسي": "fa-comments"
};

function getSubjectIconClass(subjectName) {
    if (!subjectName) return 'fa-book';
    const clean = subjectName.trim().toLowerCase();
    for (const [key, icon] of Object.entries(SUBJECT_ICONS_MAP)) {
        if (clean.includes(key.toLowerCase())) {
            return icon;
        }
    }
    return 'fa-book';
}

function resolveCardImg(path, apiBase) {
    if (!path) return 'imges/man.webp';
    if (path.startsWith('http')) return path;
    if (path.startsWith('/uploads/')) return apiBase + path;
    if (path.startsWith('uploads/')) return apiBase + '/' + path;
    return path;
}

let loadedTeachersList = [];
let loadedSubjectCourses = null;
let activeSubjectFilter = 'all';
let studentRegisteredGrade = null;
let studentEducationType = null;
let studentUniversity = '';

async function initSubjectsDirectoryPage() {
    const apiBase = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');

    const courseRequest = fetch(`${apiBase}/api/courses`).then(response => {
        if (!response.ok) throw new Error();
        return response.json();
    }).catch(() => null);
    try {
        const response = await fetch(`${apiBase}/api/teachers`);
        loadedTeachersList = await response.json();
    } catch (err) {
        console.error('Error loading teachers:', err);
        loadedTeachersList = JSON.parse(localStorage.getItem('teachers') || '[]');
    }

    const courseList = await courseRequest;
    loadedSubjectCourses = Array.isArray(courseList) ? courseList : null;

    if (!Array.isArray(loadedTeachersList)) {
        loadedTeachersList = [];
    }

    // Check student grade from logged-in user profile
    let currentUser = null;
    try {
        currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    } catch (e) {}

    // Grade filtering is for students only. Administrators and staff need the
    // complete platform catalogue regardless of their profile's grade field.
    studentRegisteredGrade = (currentUser && currentUser.role === 'student' && currentUser.grade)
        ? currentUser.grade.trim()
        : null;
    studentEducationType = currentUser?.role === 'student' ? (currentUser.educationType || 'school') : null;
    studentUniversity = currentUser?.university || '';

    // Check if subject is requested via URL query param
    const urlParams = new URLSearchParams(window.location.search);
    const querySubject = urlParams.get('subject');

    if (querySubject && querySubject.trim()) {
        activeSubjectFilter = querySubject.trim();
    } else {
        activeSubjectFilter = 'all';
    }

    // Show indicator if logged-in student has a grade
    const indicator = document.getElementById('studentGradeIndicator');
    if (indicator && studentRegisteredGrade) {
        indicator.style.display = 'inline-flex';
        indicator.className = 'student-grade-badge';
        const scopeLabel = studentEducationType === 'university'
            ? `التعليم الجامعي${studentUniversity ? ` · ${studentUniversity}` : ''}`
            : `مرحلتك الدراسية المسجلة: ${studentRegisteredGrade}`;
        indicator.innerHTML = `<i class="fas fa-user-graduate"></i> <strong>${scopeLabel}</strong> (المعروض مخصص لك)`;
    }

    // Build subject chips bar dynamically from available teachers
    buildSubjectChips();

    // Render Directory
    renderDirectory();
}

function getGradeFilteredTeachers() {
    if (!studentEducationType) return loadedTeachersList;

    return loadedTeachersList.filter(t => {
        const providerType = ['teacher', 'professor', 'company'].includes(t.providerType) ? t.providerType : 'teacher';
        if (studentEducationType === 'university') return providerType === 'professor' || providerType === 'company';
        if (providerType !== 'teacher') return false;
        if (!studentRegisteredGrade) return true;
        if (!t.grades || !Array.isArray(t.grades) || t.grades.length === 0) return true; // متاح لكل المراحل
        return t.grades.some(g => {
            if (!g) return false;
            const cleanG = g.trim();
            return cleanG === studentRegisteredGrade || studentRegisteredGrade.includes(cleanG) || cleanG.includes(studentRegisteredGrade);
        });
    });
}

function buildSubjectChips() {
    const container = document.getElementById('dynamicSubjectChips');
    if (!container) return;

    const availableTeachers = getGradeFilteredTeachers();

    // Count teachers per subject
    const subjectCounts = {};
    availableTeachers.forEach(t => {
        const teacherSubjects = String(t.subjectAr || '').split('|').map(s => s.trim()).filter(Boolean);
        (teacherSubjects.length ? teacherSubjects : ['أخرى']).forEach(s => {
            subjectCounts[s] = (subjectCounts[s] || 0) + 1;
        });
    });

    const subjects = Object.keys(subjectCounts);

    container.innerHTML = subjects.map(subj => {
        const icon = getSubjectIconClass(subj);
        const count = subjectCounts[subj];
        const isActive = activeSubjectFilter.toLowerCase() === subj.toLowerCase();

        return `
            <button class="grade-chip ${isActive ? 'active' : ''}" data-subject="${subj}" onclick="selectSubjectFilter('${subj}')">
                <i class="fas ${icon}"></i> ${subj} (${count})
            </button>
        `;
    }).join('');

    syncSubjectChips();
}

function syncSubjectChips() {
    document.querySelectorAll('#subjectsChipsBar .grade-chip').forEach(chip => {
        const chipSubject = chip.dataset.subject;
        if (chipSubject && chipSubject.toLowerCase() === activeSubjectFilter.toLowerCase()) {
            chip.classList.add('active');
        } else {
            chip.classList.remove('active');
        }
    });
}

function selectSubjectFilter(subject) {
    activeSubjectFilter = subject;
    syncSubjectChips();
    renderDirectory();

    // Smooth scroll back to content
    const container = document.getElementById('subjectsContainer') || document.querySelector('.subjects-main-container');
    if (container) {
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function renderDirectory() {
    const loadingElem = document.getElementById('directoryLoading');
    const contentElem = document.getElementById('directoryContent');
    const apiBase = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');

    const teachersForGrade = getGradeFilteredTeachers();

    if (!teachersForGrade || teachersForGrade.length === 0) {
        loadingElem.style.display = 'none';
        contentElem.style.display = 'block';
        contentElem.innerHTML = `
            <div class="subjects-empty-state">
                <i class="fas fa-chalkboard-teacher"></i>
                <h3>لا يوجد معلمون متاحون حالياً لمرحلتك الدراسية</h3>
                <p>يمكنك مراجعة إدارة المنصة أو استعراض المواد لاحقاً.</p>
            </div>
        `;
        return;
    }

    // Filter by active subject if a specific subject is chosen
    let displayedTeachers = teachersForGrade;
    if (activeSubjectFilter !== 'all') {
        displayedTeachers = teachersForGrade.filter(t =>
            String(t.subjectAr || '').split('|').map(s => s.trim().toLowerCase()).includes(activeSubjectFilter.toLowerCase())
        );
    }

    const search = (document.getElementById('subjectDirectorySearch')?.value || '').trim().toLocaleLowerCase('ar');
    if (search) {
        displayedTeachers = displayedTeachers.filter(t =>
            [t.name, t.subjectAr].some(value => String(value || '').toLocaleLowerCase('ar').includes(search)));
    }
    if (search && !displayedTeachers.length) {
        loadingElem.style.display = 'none';
        contentElem.style.display = 'block';
        contentElem.innerHTML = '<div class="subjects-empty-state"><h3>لا توجد نتائج مطابقة</h3><p>جرّب كلمة بحث أخرى.</p></div>';
        return;
    }

    if (displayedTeachers.length === 0) {
        loadingElem.style.display = 'none';
        contentElem.style.display = 'block';
        contentElem.innerHTML = `
            <div class="subjects-empty-state">
                <i class="fas fa-search"></i>
                <h3>لا يوجد معلمون مسجلون في مادة (${activeSubjectFilter}) حالياً</h3>
                <p>يمكنك الضغط على "جميع المواد" لرؤية باقي المواد والمعلمين المتاحين.</p>
                <button class="grade-chip active" style="margin-top:15px;" onclick="selectSubjectFilter('all')">
                    <i class="fas fa-th-large"></i> عرض جميع المواد
                </button>
            </div>
        `;
        return;
    }

    // يظهر المعلم متعدد المواد تحت كل مادة يدرسها.
    const subjectGroups = {};
    displayedTeachers.forEach(t => {
        const teacherSubjects = String(t.subjectAr || '').split('|').map(s => s.trim()).filter(Boolean);
        (teacherSubjects.length ? teacherSubjects : ['مواد أخرى']).forEach(subj => {
            if (!subjectGroups[subj]) subjectGroups[subj] = [];
            subjectGroups[subj].push(t);
        });
    });

    const entries = Object.entries(subjectGroups);

    if (entries.length === 0) {
        loadingElem.style.display = 'none';
        contentElem.style.display = 'block';
        contentElem.innerHTML = `
            <div class="subjects-empty-state">
                <i class="fas fa-book"></i>
                <h3>لا توجد مواد مضافة حتى الآن</h3>
            </div>
        `;
        return;
    }

    if (activeSubjectFilter === 'all') {
        const grid = document.createElement('div');
        grid.className = 'catalogue-subject-grid';
        entries.forEach(([subject, teachers]) => {
            const card = document.createElement('article');
            card.className = 'catalogue-subject-card';
            const icon = document.createElement('span');
            icon.className = 'catalogue-subject-icon';
            const glyph = document.createElement('i');
            glyph.className = 'fas ' + getSubjectIconClass(subject);
            glyph.setAttribute('aria-hidden', 'true');
            if (window.EdgeSubjectIcons) icon.innerHTML = window.EdgeSubjectIcons.svg(getSubjectIconClass(subject));
            else icon.append(glyph);
            const title = document.createElement('h2');
            title.textContent = subject;
            const count = document.createElement('p');
            const teacherCount = teachers.length === 1 ? 'معلم واحد' : teachers.length === 2 ? 'معلمان' : teachers.length + ' معلمين';
            let courseCount = null;
            if (loadedSubjectCourses) {
                courseCount = loadedSubjectCourses.filter(course => {
                    const teacher = loadedTeachersList.find(t => String(t._id) === String(course.teacherId));
                    const subjects = String(course.teacherSubject || teacher?.subjectAr || '').split('|').map(s => s.trim());
                    const gradeMatches = ['university', 'professional'].includes(course.audienceType) ||
                        !studentRegisteredGrade || !Array.isArray(course.grades) || !course.grades.length ||
                        course.grades.includes(studentRegisteredGrade);
                    return !course.hidden && gradeMatches && subjects.includes(subject);
                }).length;
            }
            count.textContent = teacherCount + (courseCount === null ? '' : ' • ' + courseCount + (courseCount === 1 ? ' كورس' : ' كورس'));
            const button = document.createElement('button');
            button.type = 'button';
            button.append(document.createTextNode('عرض الكل'));
            const arrow = document.createElement('span');
            arrow.setAttribute('aria-hidden', 'true');
            arrow.textContent = '←';
            button.append(arrow);
            button.addEventListener('click', () => selectSubjectFilter(subject));
            card.append(icon, title, count, button);
            grid.append(card);
        });
        contentElem.replaceChildren(grid);
        loadingElem.style.display = 'none';
        contentElem.style.display = 'block';
        return;
    }

    contentElem.innerHTML = entries.map(([subject, teachersInSubj]) => {
        const safeId = encodeURIComponent(subject);
        const iconClass = getSubjectIconClass(subject);
        const countLabel = teachersInSubj.length === 1 ? 'معلم واحد' : teachersInSubj.length === 2 ? 'معلمان' : `${teachersInSubj.length} معلمين`;

        return `
            <div class="subject-row-block" id="subj-block-${safeId}">
                <!-- Header -->
                <div class="subject-row-header">
                    <div class="subject-row-title-wrap">
                        <div class="subject-icon-box">
                            <i class="fas ${iconClass}"></i>
                        </div>
                        <div>
                            <h2 class="subject-row-title">${subject}</h2>
                            <span class="subject-row-count">${countLabel} متخصصين في هذا المجال</span>
                        </div>
                    </div>
                </div>

                <!-- Teacher cards flow into additional rows automatically. -->
                <div class="subject-teachers-row">
                    ${teachersInSubj.map(teacher => {
                        const avatarUrl = resolveCardImg(teacher.imagePath, apiBase);
                        const gradesPills = (teacher.grades && Array.isArray(teacher.grades) && teacher.grades.length > 0)
                            ? teacher.grades.map(g => `<span class="grade-pill-tag">${g}</span>`).join('')
                            : `<span class="grade-pill-tag">جميع المراحل</span>`;

                        return `
                            <div class="teacher-side-card" onclick="window.location.href='teacher-profile?id=${teacher._id}'">
                                <div class="teacher-side-avatar-wrap">
                                    <img src="${avatarUrl}" alt="${teacher.name}" class="teacher-side-avatar" onerror="this.src='imges/man.webp'">
                                </div>
                                <h3 class="teacher-side-name" title="${teacher.name}">${teacher.name}</h3>
                                <span class="teacher-side-subject-badge">${subject}</span>
                                <div class="teacher-side-grades">
                                    ${gradesPills}
                                </div>
                                <a href="teacher-profile?id=${teacher._id}" class="teacher-side-btn" onclick="event.stopPropagation();">
                                    <i class="fas fa-play-circle"></i> الكورسات والمحاضرات
                                </a>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }).join('');

    loadingElem.style.display = 'none';
    contentElem.style.display = 'grid';
}

// Fire on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSubjectsDirectoryPage);
} else {
    initSubjectsDirectoryPage();
}

document.getElementById('subjectDirectorySearch')?.addEventListener('input', renderDirectory);
