/**

 * EDGE Academy - Core Client Script

 * Optimized & Refactored version

 */

// Load the persisted visual identity on every page that uses the shared script.
(function loadSiteAppearance() {
    if (document.querySelector('script[data-edge-site-appearance]')) return;
    const loader = document.createElement('script');
    const appBase = `${window.location.origin}${window.location.pathname.includes('/masar') ? '/masar' : ''}`;
    loader.src = `${appBase}/site-appearance.js?v=teacher-card-v2`;
    loader.async = true;
    loader.dataset.edgeSiteAppearance = 'true';
    (document.head || document.documentElement).appendChild(loader);
})();

// Automatically pick up newly deployed releases & appearance updates without manual refresh.
(function initLiveVersionWatcher() {
    const appBase = `${window.location.origin}${window.location.pathname.includes('/masar') ? '/masar' : ''}`;
    let knownVersion = null;
    let lastCheckedAt = 0;
    let lastAppearanceRefreshAt = Date.now();
    let versionCheckInFlight = null;
    const CHECK_INTERVAL_MS = 2 * 60 * 1000;
    const isSensitivePage = () => /\/(watch|exams|admin|teacher-dashboard|assistant-dashboard)(?:\.html)?$/i.test(window.location.pathname);
    const isEditingField = () => {
        const el = document.activeElement;
        return Boolean(el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
    };

    async function checkForUpdates() {
        const now = Date.now();
        if (versionCheckInFlight || now - lastCheckedAt < CHECK_INTERVAL_MS) return;
        lastCheckedAt = now;
        versionCheckInFlight = (async () => {
            try {
                // The appearance script loads its own cached settings once. Refresh
                // them occasionally instead of making another API call every poll.
                if (now - lastAppearanceRefreshAt >= CHECK_INTERVAL_MS && window.EdgeSiteAppearance?.refresh) {
                    lastAppearanceRefreshAt = now;
                    window.EdgeSiteAppearance.refresh().catch(() => {});
                }
                const res = await fetch(`${appBase}/api/app-version`, { cache: 'no-store' });
                if (!res.ok) return;
                const data = await res.json();
                if (!data?.version) return;
                if (!knownVersion) {
                    knownVersion = data.version;
                    return;
                }
                if (data.version !== knownVersion && !isSensitivePage() && !isEditingField()) {
                    window.location.reload();
                }
            } catch (_) {
            } finally {
                versionCheckInFlight = null;
            }
        })();
        await versionCheckInFlight;
    }

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkForUpdates();
    });
    window.addEventListener('focus', checkForUpdates);
    window.addEventListener('load', () => {
        setTimeout(checkForUpdates, 1200);
    });
    setInterval(() => {
        if (document.visibilityState === 'visible') checkForUpdates();
    }, CHECK_INTERVAL_MS);
})();

// ==========================================

// 1. Global Configuration & Variables

// ==========================================

localStorage.removeItem('apiUrl');
const API_URL = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');

// Helper: fix image paths that come from backend as /uploads/... → prepend API_URL
function resolveImg(path) {
    if (!path) return '';
    if (path.startsWith('http')) {
        if (path.includes('res.cloudinary.com/') && path.includes('/image/upload/') && !path.includes('f_auto')) {
            return path.replace('/image/upload/', '/image/upload/f_auto,q_auto/');
        }
        return path;
    }
    if (path.startsWith('/uploads/')) return API_URL + path;
    return path;
}

function escapeCardHtml(value) {
    if (window.EdgeUI && typeof window.EdgeUI.escapeHtml === 'function') {
        return window.EdgeUI.escapeHtml(value);
    }
    return String(value ?? '').replace(/[&<>'"]/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[character]));
}

function formatGradeLabel(grade) {
    const value = String(grade || '').trim();
    const normalized = value.replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').toLowerCase();
    const numbers = { 'الاول': '1', 'الثاني': '2', 'الثالث': '3', 'first': '1', 'second': '2', 'third': '3' };
    const number = normalized.match(/[١1]/)?.[0] ? '1'
        : normalized.match(/[٢2]/)?.[0] ? '2'
        : normalized.match(/[٣3]/)?.[0] ? '3'
        : Object.entries(numbers).find(([word]) => normalized.includes(word))?.[1];
    if (number && (normalized.includes('اعداد') || normalized.includes('prep'))) return `${number}ع`;
    if (number && (normalized.includes('ثانو') || normalized.includes('secondary'))) return `${number}ث`;
    return value;
}

function formatCardDate(dateValue) {
    if (!dateValue) return '';
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short', year: 'numeric' });
}

function cardGradesMarkup(grades) {
    const items = Array.isArray(grades) ? grades.filter(Boolean) : [];
    if (!items.length) return '<span class="course-grade-pill is-all"><i class="fas fa-graduation-cap"></i> كل المراحل</span>';
    return items.slice(0, 3).map(grade => `<span class="course-grade-pill"><i class="fas fa-graduation-cap"></i> ${escapeCardHtml(formatGradeLabel(grade))}</span>`).join('');
}

function cardAudienceMarkup(content) {
    if (content?.audienceType === 'university') {
        return `<span class="course-grade-pill"><i class="fas fa-university"></i> ${escapeCardHtml(content.university || 'محتوى جامعي')}</span>`;
    }
    if (content?.audienceType === 'professional') {
        const details = [content.organization, content.specialty, content.university].filter(Boolean);
        return `<span class="course-grade-pill"><i class="fas fa-briefcase"></i> ${escapeCardHtml(details.join(' · ') || 'تدريب مهني')}</span>`;
    }
    return cardGradesMarkup(content?.grades);
}

function getStudentGrade(user) {
    if (user?.role !== 'student' || user.educationType === 'university' || !user.grade) return null;
    return String(user.grade).trim();
}

function getStoredCurrentUser() {
    try {
        const rawUser = localStorage.getItem('currentUser');
        if (!rawUser) return null;
        const user = JSON.parse(rawUser);
        return user && typeof user === 'object' ? user : null;
    } catch (_) {
        // A corrupted local entry must not stop the whole page or navbar.
        localStorage.removeItem('currentUser');
        return null;
    }
}

function getCatalogueGrade(user) {
    const studentGrade = getStudentGrade(user);
    if (studentGrade) return studentGrade;
    return user ? null : String(localStorage.getItem('edge_guest_grade_filter') || '').trim() || null;
}

function isAudienceVisibleToUser(content, user) {
    if (!user) return true;
    const audienceType = content?.providerType === 'professor' ? 'university'
        : content?.providerType === 'company' ? 'professional' : (content?.audienceType || 'school');
    if (user?.role === 'student' && user.educationType === 'university' && audienceType === 'school') return false;
    if (!['university', 'professional'].includes(audienceType)) return true;
    if (['admin', 'teacher', 'assistant'].includes(user.role)) return true;
    if (user.role !== 'student' || user.educationType !== 'university') return false;
    if (!content.university) return true;
    return String(content.university).trim().toLocaleLowerCase() === String(user.university || '').trim().toLocaleLowerCase();
}

function initGuestGradeFilters(user) {
    const filters = Array.from(document.querySelectorAll('[data-guest-grade-filter]'));
    if (!filters.length) return;
    const shouldShow = !user;
    const selectedGrade = shouldShow ? (localStorage.getItem('edge_guest_grade_filter') || '') : '';
    filters.forEach(filter => {
        filter.hidden = !shouldShow;
        const select = filter.querySelector('select');
        if (select) select.value = selectedGrade;
    });
}

window.setGuestGradeFilter = function (grade) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (currentUser) return;
    if (grade) localStorage.setItem('edge_guest_grade_filter', grade);
    else localStorage.removeItem('edge_guest_grade_filter');
    initGuestGradeFilters(null);
    renderTeachers();
    renderSubjects();
    if (typeof renderVideos === 'function') renderVideos();
    if (typeof renderCoursesLibrary === 'function') renderCoursesLibrary();
};

let videos = [];
window._allVideos = videos; // مشاركة القائمة مع watchVideo لكشف الفيديوهات المجانية

let courses = [];
window._allCourses = courses;

let codes = [];

let teachers = [];

let users = [];

let violations = [];

// Hero Banner Slider Variables



// ==========================================

// 2. Core App Initialization

// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    const currentUser = getStoredCurrentUser();
    if (currentUser?.role === 'student' && !currentUser.isTeacherAccount && !currentUser.teacherId) {
        configureStudentHomeNavigation();
    }

    // Keep the header accurate even if catalogue requests are slow or fail.
    // Authentication UI must never depend on the courses/teachers API.
    updateNavbarAuth(currentUser);
    initGuestGradeFilters(currentUser);

    // Keep slow API responses from delaying the page and mobile navigation.
    void loadDataFromDB();

    if (currentUser && !localStorage.getItem('masar_device_id')) {
        const randomDevId = 'dev_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        localStorage.setItem('masar_device_id', randomDevId);
    }

    // Apply saved or system theme preference

    initTheme();

    initLanguageSwitcher();

    if (typeof initArabicNameInputs === 'function') initArabicNameInputs();

    // Init 3D canvas animation on auth pages (login/register)

    initAuthCanvas();

    // Heartbeat to keep user online

    if (currentUser && currentUser._id) {

        initHeartbeat();

        initRealtimeSync(currentUser);

    }

    // Initializations for student page elements
    if (currentUser) {

        const welcomeKey = 'welcomeShown_' + (currentUser._id || currentUser.phone || 'guest');

        if (!sessionStorage.getItem(welcomeKey)) {

            showWelcomeNotification(currentUser.firstName || currentUser.name || 'طالب');

            sessionStorage.setItem(welcomeKey, 'true');

        }

    }

    // Init chatbot for students (excluded on admin & watch pages)

    if (typeof initMasarChatbot === 'function') {
        initMasarChatbot(currentUser);
    }

    // Registration Form setup

    const registrationForm = document.getElementById('registrationForm');

    if (registrationForm) {

        showStep(1);

        if (typeof initSearchableGovernorateSelect === 'function') initSearchableGovernorateSelect();

        const schoolStageSelect = document.getElementById('schoolStageSelect');
        if (schoolStageSelect) onSchoolStageChange(schoolStageSelect.value);

        const selectedEducationType = registrationForm.querySelector('input[name="educationType"]:checked')?.value || 'school';
        onEducationTypeChange(selectedEducationType);

        const gradeSelect = document.getElementById('gradeSelect');

        if (gradeSelect) {

            gradeSelect.addEventListener('change', updateSectionVisibility);

            if (typeof updateSectionVisibility === 'function') updateSectionVisibility();

        }

    }

    // Admin pages setup

    if (document.getElementById('violations-list')) {

        loadViolationsFromDB();

    }



    // Bind dummy links in footer and language switcher to beautiful SweetAlerts

    document.querySelectorAll('.site-footer a[href="#"], .site-footer button.lang-btn, header button.lang-btn, .footer-nav a[href="#"]').forEach(el => {

        el.addEventListener('click', (e) => {

            e.preventDefault();

            Swal.fire({

                title: 'ميزة تجريبية',

                text: 'هذه الميزة غير مفعلة حالياً في النسخة التجريبية لمنصة EDGE Academy وسيتم تفعيلها قريباً!',

                icon: 'info',

                confirmButtonText: 'حسناً',

                confirmButtonColor: '#65fc5f'

            });

        });

    });


    initSmartNavbar();

});

function configureStudentHomeNavigation() {
    document.querySelectorAll('header a[href="index.html"], header a[href="./"]').forEach(link => {
        link.href = '/';
    });
    const headerLeft = document.querySelector('header .header-left');
    const logout = document.querySelector('#userMenu .logout-btn');
    if (headerLeft && logout) {
        logout.className = 'edge-button edge-button--secondary student-logout-btn';
        logout.setAttribute('aria-label', 'تسجيل الخروج');
        logout.title = 'تسجيل الخروج';
        const icon = document.createElement('i');
        icon.className = 'fas fa-right-from-bracket';
        icon.setAttribute('aria-hidden', 'true');
        const label = document.createElement('span');
        label.textContent = 'خروج';
        logout.replaceChildren(icon, label);
        headerLeft.appendChild(logout);
    }
    const menuButton = document.querySelector('#userDropdownArea .user-menu-btn');
    if (menuButton) {
        const profileLink = document.createElement('a');
        profileLink.className = menuButton.className;
        profileLink.href = 'profile';
        profileLink.title = 'الملف الشخصي';
        profileLink.append(...menuButton.childNodes);
        menuButton.replaceWith(profileLink);
        document.getElementById('userMenu')?.remove();
    }
}

// ==========================================

// 3D AUTH CANVAS ANIMATION

// ==========================================

function initAuthCanvas() {

    const canvas = document.getElementById('authCanvas');

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    function resize() {

        canvas.width = canvas.offsetWidth;

        canvas.height = canvas.offsetHeight;

    }

    resize();

    window.addEventListener('resize', resize);

    // Particles

    const particles = [];

    const PARTICLE_COUNT = 80;

    const GOLD = 'rgba(217, 154, 38,';

    const BLUE = 'rgba(99, 179, 237,';

    class Particle {

        constructor() { this.reset(true); }

        reset(initial = false) {

            this.x = Math.random() * canvas.width;

            this.y = initial ? Math.random() * canvas.height : canvas.height + 10;

            this.z = Math.random() * 2 + 0.5; // depth 0.5 - 2.5

            this.size = (Math.random() * 2.5 + 0.5) * this.z;

            this.speedY = (Math.random() * 0.4 + 0.15) * this.z;

            this.speedX = (Math.random() - 0.5) * 0.3 * this.z;

            this.opacity = (Math.random() * 0.5 + 0.2) * this.z;

            this.color = Math.random() > 0.5 ? GOLD : BLUE;

            this.twinkle = Math.random() * Math.PI * 2;

            this.twinkleSpeed = Math.random() * 0.04 + 0.01;

        }

        update() {

            this.y -= this.speedY;

            this.x += this.speedX;

            this.twinkle += this.twinkleSpeed;

            this.currentOpacity = this.opacity * (0.6 + 0.4 * Math.sin(this.twinkle));

            if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) this.reset();

        }

        draw() {

            ctx.beginPath();

            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

            ctx.fillStyle = `${this.color}${this.currentOpacity})`;

            ctx.fill();

        }

    }

    // 3D Grid lines

    class GridLine {

        constructor(isH) {

            this.isH = isH;

            this.progress = Math.random();

            this.speed = Math.random() * 0.003 + 0.001;

            this.pos = Math.random();

        }

        update() {

            this.progress += this.speed;

            if (this.progress > 1) this.progress = 0;

        }

        draw() {

            const w = canvas.width, h = canvas.height;

            const vx = w / 2, vy = h * 0.45; // vanishing point

            const edgeSpread = this.isH ? h : w;

            const t = this.pos;

            ctx.beginPath();

            if (this.isH) {

                const y = t * h;

                const ratio = Math.abs(y - vy) / h;

                ctx.moveTo(0, y);

                ctx.lineTo(w, y);

                ctx.strokeStyle = `rgba(217, 154, 38, ${0.03 + ratio * 0.05})`;

                ctx.lineWidth = 0.4 + ratio * 0.4;

            } else {

                const x = t * w;

                const ratio = Math.abs(x - vx) / w;

                ctx.moveTo(x, 0);

                ctx.lineTo(vx + (x - vx) * 0.2, vy);

                ctx.strokeStyle = `rgba(99, 179, 237, ${0.03 + ratio * 0.04})`;

                ctx.lineWidth = 0.3 + ratio * 0.3;

            }

            ctx.stroke();

        }

    }

    // Floating 3D spheres

    class Sphere {

        constructor() {

            this.x = Math.random() * canvas.width;

            this.y = Math.random() * canvas.height;

            this.r = Math.random() * 60 + 30;

            this.phase = Math.random() * Math.PI * 2;

            this.speed = Math.random() * 0.005 + 0.002;

            this.ax = (Math.random() - 0.5) * 40;

            this.ay = (Math.random() - 0.5) * 40;

        }

        update() { this.phase += this.speed; }

        draw() {

            const cx = this.x + Math.sin(this.phase) * this.ax;

            const cy = this.y + Math.cos(this.phase * 0.7) * this.ay;

            const grad = ctx.createRadialGradient(cx - this.r * 0.3, cy - this.r * 0.3, 0, cx, cy, this.r);

            grad.addColorStop(0, 'rgba(217, 154, 38, 0.12)');

            grad.addColorStop(0.5, 'rgba(99, 179, 237, 0.05)');

            grad.addColorStop(1, 'rgba(217, 154, 38, 0)');

            ctx.beginPath();

            ctx.arc(cx, cy, this.r, 0, Math.PI * 2);

            ctx.fillStyle = grad;

            ctx.fill();

            // Ring

            ctx.beginPath();

            ctx.arc(cx, cy, this.r, 0, Math.PI * 2);

            ctx.strokeStyle = 'rgba(217, 154, 38, 0.12)';

            ctx.lineWidth = 1;

            ctx.stroke();

        }

    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    const hLines = Array.from({ length: 12 }, () => new GridLine(true));

    const vLines = Array.from({ length: 10 }, () => new GridLine(false));

    const spheres = Array.from({ length: 4 }, () => new Sphere());

    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw grid

        hLines.forEach(l => { l.update(); l.draw(); });

        vLines.forEach(l => { l.update(); l.draw(); });

        // Draw spheres

        spheres.forEach(s => { s.update(); s.draw(); });

        // Draw particles

        particles.forEach(p => { p.update(); p.draw(); });

        requestAnimationFrame(animate);

    }

    animate();

}

// Load all primary data parallelly to improve performance

async function loadDataFromDB() {
    const storedArray = (key) => {
        try {
            const value = JSON.parse(localStorage.getItem(key) || '[]');
            return Array.isArray(value) ? value : [];
        } catch (_) {
            return [];
        }
    };
    const asList = (result, key, fallback) => {
        if (result.status !== 'fulfilled') return fallback;
        const value = result.value;
        if (Array.isArray(value)) return value;
        if (Array.isArray(value?.[key])) return value[key];
        if (Array.isArray(value?.data)) return value.data;
        return fallback;
    };

    const path = window.location.pathname.replace(/\/$/, '').toLowerCase();
    const isAdminPage = /(?:^|\/)admin(?:\.html)?$/.test(path);
    const needsVideos = Boolean(
        document.getElementById('latest-videos')
        || document.getElementById('coursesGrid')
        || document.getElementById('codes-list')
        || document.querySelector('#generate-codes select')
        || isAdminPage
    );
    const needsTeachers = Boolean(
        document.getElementById('teachersGrid')
        || document.getElementById('subjectsWrapper')
        || document.getElementById('coursesGrid')
        || isAdminPage
    );
    const needsCourses = Boolean(
        document.getElementById('latest-videos')
        || document.getElementById('coursesGrid')
    );
    const needsCodes = Boolean(document.getElementById('codes-list'));
    const requests = {};

    if (needsVideos) requests.videos = fetchJsonWithTimeout(`${API_URL}/api/videos`);
    if (needsTeachers) requests.teachers = fetchJsonWithTimeout(`${API_URL}/api/teachers`);
    if (needsCourses) requests.courses = fetchJsonWithTimeout(`${API_URL}/api/courses`);
    if (needsCodes) requests.codes = fetchJsonWithTimeout(`${API_URL}/api/codes`);

    const results = await Promise.allSettled(Object.entries(requests).map(async ([key, request]) => {
        const value = await request;
        if (key === 'videos') {
            videos = asList({ status: 'fulfilled', value }, 'videos', storedArray('videos'));
            window._allVideos = videos;
            if (typeof renderVideos === 'function') renderVideos();
            if (typeof renderCoursesLibrary === 'function') renderCoursesLibrary();
            if (document.getElementById('codes-list')) populateVideoSelect();
        } else if (key === 'teachers') {
            teachers = asList({ status: 'fulfilled', value }, 'teachers', teachers);
            renderTeachers();
            renderSubjects();
            renderCoursesLibrary();
        } else if (key === 'courses') {
            courses = asList({ status: 'fulfilled', value }, 'courses', courses);
            window._allCourses = courses;
            renderSubjects();
            if (typeof renderVideos === 'function') renderVideos();
            if (typeof renderCoursesLibrary === 'function') renderCoursesLibrary();
        } else if (key === 'codes') {
            codes = asList({ status: 'fulfilled', value }, 'codes', storedArray('codes'));
            displayCodes();
        }
    }));

    if (results.some(result => result.status === 'rejected')) {
        console.warn('Some catalogue data could not be loaded; rendering available data.');
        if (document.getElementById('latest-videos') && !courses.length && !videos.length && typeof renderVideos === 'function') renderVideos();
        if (document.getElementById('coursesGrid') && !courses.length && typeof renderCoursesLibrary === 'function') renderCoursesLibrary();
    }

}

async function fetchJsonWithTimeout(url, timeoutMs = 15000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const response = await fetch(url, {
            signal: controller.signal,
            credentials: 'same-origin'
        });
        if (!response.ok) throw new Error(`Request failed (${response.status}): ${url}`);
        return await response.json();
    } finally {
        clearTimeout(timeoutId);
    }
}

// ==========================================

// 3. Theme & UI Styling

// ==========================================

function initTheme() {
    document.querySelectorAll('.theme-toggle').forEach(button => {
        button.addEventListener('click', () => {
            applyTheme(document.body.classList.contains('dark-mode') ? 'light' : 'dark');
        });
    });

    const themeButtons = document.querySelectorAll('.theme-switcher');

    if (themeButtons.length > 0) {

        themeButtons.forEach(btn => {

            btn.addEventListener('click', () => {

                applyTheme(btn.dataset.theme);

            });

        });

    }
    if (themeButtons.length || document.querySelector('.theme-toggle')) applyTheme(getInitialTheme());

}

function applyTheme(theme) {
    document.documentElement.dataset.initialTheme = theme;
    document.documentElement.style.backgroundColor = theme === 'dark' ? '#0d1526' : '#f0f4ff';
    document.documentElement.style.colorScheme = theme;

    document.body.classList.toggle('dark-mode', theme === 'dark');

    localStorage.setItem('theme', theme);
    document.querySelectorAll('.theme-toggle').forEach(button => {
        const dark = theme === 'dark';
        const label = dark ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن';
        button.setAttribute('aria-pressed', String(dark));
        button.setAttribute('aria-label', label);
        button.title = label;
    });

    const themeButtons = document.querySelectorAll('.theme-switcher');

    themeButtons.forEach(btn => {

        btn.classList.toggle('active', btn.dataset.theme === theme);

    });

}

function getInitialTheme() {

    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark' || savedTheme === 'light') {

        return savedTheme;

    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

}

function updateNavbarAuth(currentUser) {

    const homeIntroCta = document.querySelector('.home-intro-cta');
    if (homeIntroCta) homeIntroCta.hidden = Boolean(currentUser);

    const authActions = document.getElementById('authActions');
    const userDropdownArea = document.getElementById('userDropdownArea');
    const navUserName = document.getElementById('navUserName');
    const userPoints = document.getElementById('userPoints');
    const mobileMenuAuth = document.getElementById('mobileAuthGuest');
    const mobileMenuUser = document.getElementById('mobileAuthUser');
    const mobileUserPoints = document.getElementById('mobileUserPoints');
    const adminPortalNavBtn = document.getElementById('adminPortalNavBtn');
    const adminMenuLink = document.getElementById('adminMenuLink');
    const mobileAdminLink = document.getElementById('mobileAdminLink');
    const adminHeroBadge = document.getElementById('adminHeroBadge');
    const headerLeft = document.querySelector('header .header-left');
    let walletLink = document.getElementById('navbarWalletLink');
    if (headerLeft && !walletLink) {
        walletLink = document.createElement('a');
        walletLink.id = 'navbarWalletLink';
        walletLink.className = 'navbar-wallet-link';
        walletLink.href = 'profile?tab=wallet';
        walletLink.setAttribute('aria-label', 'رصيد المحفظة');
        walletLink.innerHTML = '<i class="fas fa-wallet" aria-hidden="true"></i><span class="navbar-wallet-balance" id="navbarWalletBalance"></span>';
        const dropdown = document.getElementById('userDropdownArea');
        headerLeft.insertBefore(walletLink, dropdown || headerLeft.firstChild);
    }

    const isAdmin = currentUser && (
        currentUser.role === 'admin' ||
        currentUser.phone === '01556448880' ||
        currentUser.phone === '01234567890' ||
        currentUser.isAdmin === true
    );
    const isStudent = Boolean(currentUser && currentUser.role === 'student' && !currentUser.isTeacherAccount && !currentUser.teacherId);

    // Mount student notifications bell in navbar next to wallet/profile
    let notifWrap = document.getElementById('navbarNotifWrap');
    if (headerLeft && !notifWrap) {
        notifWrap = document.createElement('div');
        notifWrap.id = 'navbarNotifWrap';
        notifWrap.className = 'navbar-notif-wrap';
        notifWrap.innerHTML = `
            <button type="button" class="navbar-notif-btn" id="navbarNotifBtn" aria-label="الإشعارات" aria-expanded="false" aria-controls="navbarNotifPanel" title="الإشعارات">
                <i class="fas fa-bell" aria-hidden="true"></i>
                <span class="navbar-notif-badge" id="navbarNotifBadge" hidden>0</span>
            </button>
            <div class="navbar-notif-panel" id="navbarNotifPanel" role="region" aria-label="إشعارات الطالب">
                <div class="navbar-notif-head">
                    <h4><i class="fas fa-bell" aria-hidden="true"></i> الإشعارات</h4>
                    <button type="button" class="navbar-notif-mark-read" id="navbarNotifMarkRead">تحديد الكل كمقروء</button>
                </div>
                <div class="navbar-notif-list" id="navbarNotifList">
                    <div class="navbar-notif-empty">جاري تحميل الإشعارات...</div>
                </div>
            </div>
        `;
        const anchor = document.getElementById('userDropdownArea') || headerLeft.firstChild;
        headerLeft.insertBefore(notifWrap, anchor);
        if (typeof window.initStudentNotificationsBell === 'function') {
            window.initStudentNotificationsBell();
        }
    }
    if (notifWrap) {
        notifWrap.style.display = isStudent ? 'inline-flex' : 'none';
        if (isStudent && typeof window.refreshStudentNotifications === 'function') {
            window.refreshStudentNotifications(currentUser);
        }
    }

    if (adminPortalNavBtn) adminPortalNavBtn.style.display = isAdmin ? 'inline-flex' : 'none';
    if (adminMenuLink) adminMenuLink.style.display = isAdmin ? 'flex' : 'none';
    if (mobileAdminLink) mobileAdminLink.style.display = isAdmin ? 'block' : 'none';
    if (adminHeroBadge) adminHeroBadge.style.display = isAdmin ? 'block' : 'none';

    if (currentUser) {

        if (authActions) authActions.style.display = 'none';

        if (mobileMenuAuth) mobileMenuAuth.style.display = 'none';

        if (mobileMenuUser) mobileMenuUser.style.display = 'flex';

        if (userDropdownArea) {

            userDropdownArea.style.display = 'block';

            if (navUserName) navUserName.textContent = currentUser.firstName || currentUser.name || (isAdmin ? 'مدير المنصة' : 'طالب');

            if (userPoints) userPoints.textContent = currentUser.balance !== undefined ? currentUser.balance : 0;

        }

        // Sync student/user profile avatar across all pages and navbars
        const rawAvatar = currentUser.profileImage || currentUser.imagePath || '';
        const normalizedAvatar = rawAvatar
            ? (/^(https?:|data:|\/)/i.test(rawAvatar) ? rawAvatar : `/${rawAvatar.replace(/^\.?\//, '')}`)
            : '/imges/man.webp';
        document.querySelectorAll('.user-icon-circle').forEach(circle => {
            let img = circle.querySelector('img');
            if (!img) {
                img = document.createElement('img');
                img.id = 'navUserAvatar';
                img.alt = '';
                img.width = 32;
                img.height = 32;
                img.style.cssText = 'width:32px;height:32px;object-fit:cover;border-radius:50%;display:block;';
                circle.replaceChildren(img);
            }
            if (img.getAttribute('src') !== normalizedAvatar) {
                img.src = normalizedAvatar;
            }
            if (!img.dataset.avatarFallbackBound) {
                img.dataset.avatarFallbackBound = '1';
                img.addEventListener('error', () => {
                    if (!img.getAttribute('src')?.endsWith('/imges/man.webp')) {
                        img.src = '/imges/man.webp';
                    }
                });
            }
        });
        document.querySelectorAll('#navUserAvatar, .navbar-avatar, #profileImg').forEach(img => {
            if (!img) return;
            if (img.getAttribute('src') !== normalizedAvatar) {
                img.src = normalizedAvatar;
            }
            if (!img.dataset.avatarFallbackBound) {
                img.dataset.avatarFallbackBound = '1';
                img.addEventListener('error', () => {
                    if (!img.getAttribute('src')?.endsWith('/imges/man.webp')) {
                        img.src = '/imges/man.webp';
                    }
                });
            }
        });

        if (walletLink) {
            walletLink.style.display = isStudent ? 'inline-flex' : 'none';
            walletLink.href = 'profile?tab=wallet';
            const walletBalance = document.getElementById('navbarWalletBalance');
            const balanceText = Number(currentUser.balance || 0).toLocaleString('ar-EG');
            if (walletBalance) walletBalance.textContent = balanceText;
            walletLink.setAttribute('aria-label', `رصيد المحفظة: ${balanceText} جنيه`);
            document.querySelectorAll('#userMenu .balance-item').forEach(function(el) {
                el.style.display = 'none';
            });
        }

        if (mobileUserPoints) {

            mobileUserPoints.textContent = currentUser.balance !== undefined ? currentUser.balance : 0;

        }

        // للمدرس: حول رابط البروفايل لصفحة لوحة المعلم
        if (currentUser.role === 'teacher' || currentUser.isTeacherAccount || currentUser.teacherId) {
            document.querySelectorAll('a[href="profile"], a[href="/profile"], #userMenu a[href="profile"], #mobileAuthUser a[href="profile"], #mobileNavMenu a[href="profile"]').forEach(function(a) {
                a.href = 'teacher-dashboard';
                a.innerHTML = '📊 لوحة المعلم';
            });
            document.querySelectorAll('#mobileAuthUser a[href="profile"]').forEach(function(a) {
                a.href = 'teacher-dashboard';
                a.innerHTML = '📊 لوحة المعلم';
            });
            document.querySelectorAll('#userMenu .balance-item').forEach(function(el) {
                el.style.display = 'none';
            });
        }

        const mobileWalletLink = document.querySelector('#mobileAuthUser .mobile-wallet-link');
        if (isStudent) {
            const mobileUserSection = document.getElementById('mobileAuthUser');
            if (mobileUserSection && !mobileWalletLink) {
                const link = document.createElement('a');
                link.className = 'mobile-nav-link mobile-wallet-link';
                link.href = 'profile?tab=wallet';
                link.innerHTML = '<i class="fas fa-wallet" aria-hidden="true"></i> رصيد المحفظة';
                const profileLink = mobileUserSection.querySelector('a[href="profile"], a[href="/profile"]');
                mobileUserSection.insertBefore(link, profileLink || mobileUserSection.firstChild);
            }
        } else if (mobileWalletLink) {
            mobileWalletLink.remove();
        }

    } else {

        if (walletLink) walletLink.style.display = 'none';
        document.querySelectorAll('#mobileAuthUser .mobile-wallet-link').forEach(function(link) {
            link.remove();
        });

        if (authActions) authActions.style.display = 'flex';

        if (mobileMenuAuth) mobileMenuAuth.style.display = 'flex';

        if (mobileMenuUser) mobileMenuUser.style.display = 'none';

        if (userDropdownArea) userDropdownArea.style.display = 'none';

    }

}

// ==========================================

// 4. Smart Navigation

// ==========================================

function initSmartNavbar() {

    const isIndexPage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/');

    const sections = [

        { id: 'teachersGrid', selector: '[href*="teachersGrid"]' },

        { id: 'subjectsWrapper', selector: '[href*="subjectsWrapper"]' },

        { id: 'latest-videos-section', selector: '[href*="latest-videos-section"]' },

    ];

    document.querySelectorAll('a[href*="index.html#"], a[href^="#"]').forEach(link => {

        link.addEventListener('click', function (e) {

            const href = this.getAttribute('href');

            const hashMatch = href.match(/#(.+)$/);

            if (!hashMatch) return;

            const targetId = hashMatch[1];

            if (isIndexPage) {

                e.preventDefault();

                const target = document.getElementById(targetId);

                if (target) {

                    const headerH = document.querySelector('header')?.offsetHeight || 70;

                    const top = target.getBoundingClientRect().top + window.scrollY - headerH - 20;

                    window.scrollTo({ top, behavior: 'smooth' });

                    setNavActive(this);

                }

            } else {

                e.preventDefault();

                window.location.href = '/';

            }

        });

    });

    if (isIndexPage) {

        const allNavLinks = document.querySelectorAll('.nav-link-item, .mobile-nav-link');

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const id = entry.target.id;

                    allNavLinks.forEach(link => {

                        const href = link.getAttribute('href') || '';

                        if (href.includes(id)) {

                            setNavActive(link);

                        }

                    });

                }

            });

        }, {

            rootMargin: '-30% 0px -60% 0px',

            threshold: 0

        });

        sections.forEach(s => {

            const el = document.getElementById(s.id);

            if (el) observer.observe(el);

        });

        window.addEventListener('scroll', () => {

            if (window.scrollY < 100) {

                allNavLinks.forEach(link => {

                    const href = link.getAttribute('href') || '';

                    if (href === 'index.html' || href === '/' || href === './') {

                        setNavActive(link);

                    }

                });

            }

        }, { passive: true });

    }

}

function setNavActive(activeLink) {

    const href = activeLink.getAttribute('href') || '';

    const isDesktop = activeLink.classList.contains('nav-link-item');

    const isMobile = activeLink.classList.contains('mobile-nav-link');

    if (isDesktop) {

        document.querySelectorAll('.nav-link-item').forEach(l => l.classList.remove('active'));

    }

    if (isMobile) {

        document.querySelectorAll('.mobile-nav-link').forEach(l => l.classList.remove('active'));

    }

    activeLink.classList.add('active');

    const sectionKey = href.split('#')[1] || '';

    if (sectionKey) {

        document.querySelectorAll(`.nav-link-item[href*="${sectionKey}"], .mobile-nav-link[href*="${sectionKey}"]`).forEach(l => {

            l.classList.add('active');

        });

    }

}

// ==========================================

// 5. Auth & User Sessions

// ==========================================

function initHeartbeat() {
    const sendPing = () => {
        if (document.visibilityState !== 'visible') return;
        const deviceId = localStorage.getItem('masar_device_id') || '';
        fetch(`${API_URL}/api/users/ping`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ deviceId })
        })
            .then(async res => {
                if (res.status === 403) {
                    alert('❌ تم إلغاء ربط هذا الجهاز أو تم تسجيل الدخول من جهاز آخر. سيتم تسجيل خروجك الآن.');
                    localStorage.removeItem('currentUser');
                    window.location.href = 'login';
                }
            })
            .catch(() => { });
    };
    sendPing();
    setInterval(sendPing, 60 * 1000);
}

function initRealtimeSync(currentUser) {

    if (currentUser.role === 'admin' || currentUser.role === 'teacher') return;

    let syncInFlight = false;

    const syncUserData = async () => {

        if (document.visibilityState !== 'visible' || syncInFlight) return;
        syncInFlight = true;

        try {

            const res = await fetch(`${API_URL}/api/users/${currentUser._id}`);

            if (!res.ok) return;

            const data = await res.json();

            if (!data.success || !data.user) return;

            const fresh = data.user;

            const local = JSON.parse(localStorage.getItem('currentUser'));

            if (!local) return;

            let changed = false;

            const normalizeIds = entries => (entries || []).map(entry => String(
                typeof entry === 'string' ? entry : (entry.videoId?._id || entry.videoId || entry.courseId || entry._id || '')
            )).filter(Boolean).sort();
            const freshSubs = JSON.stringify(normalizeIds(fresh.subscribedVideos));
            const localSubs = JSON.stringify(normalizeIds(local.subscribedVideos));
            const freshWatched = JSON.stringify(normalizeIds(fresh.watchedVideos));
            const localWatched = JSON.stringify(normalizeIds(local.watchedVideos));
            const freshCourses = JSON.stringify(normalizeIds(fresh.subscribedCourses));
            const localCourses = JSON.stringify(normalizeIds(local.subscribedCourses));
            const libraryChanged = freshSubs !== localSubs || freshWatched !== localWatched || freshCourses !== localCourses;
            if (libraryChanged) changed = true;

            if (fresh.balance !== local.balance) changed = true;

            if (fresh.isBlocked !== local.isBlocked) {

                if (fresh.isBlocked) {

                    localStorage.removeItem('currentUser');

                    sessionStorage.clear();

                    window.location.href = 'login';

                    return;

                }

                changed = true;

            }

            if (changed) {

                const merged = Object.assign({}, local, fresh);

                localStorage.setItem('currentUser', JSON.stringify(merged));

                const upPoints = document.getElementById('userPoints');

                const upMobile = document.getElementById('mobileUserPoints');
                if (upPoints) upPoints.textContent = fresh.balance !== undefined ? fresh.balance : 0;

                if (upMobile) upMobile.textContent = fresh.balance !== undefined ? fresh.balance : 0;

                if (libraryChanged) {

                    const videoRes = await fetch(`${API_URL}/api/videos`);

                    if (videoRes.ok) videos = await videoRes.json();

                    if (typeof renderVideos === 'function') renderVideos();

                    const myCoursesContainer = document.getElementById('student-learning-library');
                    const libraryPane = document.getElementById('tab-my-courses');
                    if (myCoursesContainer && libraryPane?.classList.contains('active')) renderSubscribedVideos();

                }

            }

        } catch (e) {

            // Silently fail without interrupting user experience

        } finally {

            syncInFlight = false;

        }

    };

    setTimeout(syncUserData, 2000);

    // Account changes do not need to poll every five seconds. A minute keeps
    // balances/subscriptions fresh while substantially reducing API and DB load.
    setInterval(syncUserData, 60 * 1000);

}

function showLoginFeedback(message, type = 'error') {
    const feedback = document.getElementById('loginFeedback');
    if (!feedback) return;
    feedback.textContent = message;
    feedback.className = `login-feedback is-${type}`;
    feedback.hidden = false;
}

function handleLogin(event) {

    event.preventDefault();

    const phone = document.getElementById('loginPhone').value.trim();

    const password = document.getElementById('loginPassword').value.trim();

    if (!phone || !password) {

        showLoginFeedback('من فضلك اكتب رقم الهاتف وكلمة المرور أولاً.');

        return false;

    }

    function getDeviceName() {
        const ua = navigator.userAgent;
        let os = "جهاز غير معروف";
        if (ua.match(/Android/i)) os = "أندرويد";
        else if (ua.match(/iPhone|iPad|iPod/i)) os = "آيفون/آيباد";
        else if (ua.match(/Windows/i)) os = "ويندوز";
        else if (ua.match(/Macintosh/i)) os = "ماك";
        else if (ua.match(/Linux/i)) os = "لينكس";

        let browser = "متصفح غير معروف";
        if (ua.match(/Chrome|CriOS/i)) browser = "كروم";
        else if (ua.match(/Safari/i) && !ua.match(/Chrome/i)) browser = "سفاري";
        else if (ua.match(/Firefox/i)) browser = "فايرفوكس";
        else if (ua.match(/Edge/i)) browser = "إيدج";

        return `${os} (${browser})`;
    }

    const deviceId = localStorage.getItem('masar_device_id') || '';
    const deviceName = getDeviceName();

    fetch(`${API_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ phone, password, deviceId, deviceName })
    })
        .then(async res => {
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || 'بيانات الدخول غير صحيحة');
            }
            return data;
        })
        .then(data => {
            if (data.success) {
                if (data.deviceId) {
                    localStorage.setItem('masar_device_id', data.deviceId);
                }
                localStorage.setItem('currentUser', JSON.stringify(data.user));

                if (data.user.role === 'admin') {
                    showLoginFeedback('أهلاً بك يا مدير المنصة، جاري فتح لوحة التحكم...', 'success');
                    window.location.href = 'admin';
                } else if (data.user.role === 'teacher' || data.user.isTeacherAccount) {
                    window.location.href = 'teacher-dashboard';
                } else if (data.user.role === 'coordinator') {
                    window.location.href = 'coordinator';
                } else if (data.user.role === 'assistant') {
                    window.location.href = 'assistant-hub';
                } else {
                    showLoginFeedback('تم تسجيل الدخول بنجاح، أهلاً بك!', 'success');
                    window.location.href = '/';
                }
            } else {
                showLoginFeedback(data.message || 'بيانات الدخول غير صحيحة');
            }
        })
        .catch(err => {
            console.error('Login error:', err);
            showLoginFeedback(err.message || 'تعذر الاتصال بالخادم، حاول مرة أخرى.');
        });

    return false;

}

function handleLogout() {

    fetch(`${API_URL}/api/logout`, { method: 'POST', credentials: 'same-origin' }).catch(() => {});
    localStorage.removeItem('currentUser');

    sessionStorage.clear();

    window.location.href = '/';

}

function togglePasswordVisibility(button) {

    const input = button.previousElementSibling;

    const isPassword = input.getAttribute('type') === 'password';

    input.setAttribute('type', isPassword ? 'text' : 'password');

    button.textContent = isPassword ? '🙈' : '👁️';

}

// Registration module loaded from /js/modules/registration.js
// Masar AI Chatbot module loaded from /js/modules/chatbot.js
// ==========================================

// 8. Banners & Slider (Hero Banner)

// ==========================================


// ==========================================

// 9. Security Violations (Admin View Only)

// ==========================================

async function loadViolationsFromDB() {

    const listContainer = document.getElementById('violations-list');

    if (!listContainer) return;

    try {

        const res = await fetch(`${API_URL}/api/security/reports`);

        const data = await res.json();

        if (data.success) {

            violations = data.reports || [];

            displayViolations();

        }

    } catch (err) {

        console.error('Error fetching security reports:', err);

    }

}

function displayViolations() {

    const container = document.getElementById('violations-list');

    if (!container) return;

    container.innerHTML = `

        <h3 id="violations-section" style="margin-top: 35px; display: flex; justify-content: space-between; align-items: center; font-family: 'Cairo', sans-serif;">

            🚨 سجل محاولات التسجيل والاختراق المرصودة

            <button onclick="clearAllViolations()" class="btn-red" style="font-size: 0.8rem; padding: 7px 14px; background: #e74c3c; border: none; color: #fff; border-radius: 6px; cursor: pointer; font-family: inherit;">مسح السجل بالكامل</button>

        </h3>

    `;

    if (violations.length === 0) {

        container.innerHTML += `

            <p style="color: var(--gray); padding: 20px; background: var(--surface-alt); border-radius: 12px; text-align: center; border: 1px dashed var(--border); font-family: 'Cairo', sans-serif;">

                لا توجد محاولات تسجيل شاشة أو اختراق مرصودة حالياً. المنصة مؤمّنة بالكامل ومستقرة.

            </p>`;

        return;

    }

    let tableHTML = `

        <div class="table-responsive" style="overflow-x: auto; margin-top: 15px;">

            <table style="width: 100%; border-collapse: collapse; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; text-align: right; font-family: 'Cairo', sans-serif; direction: rtl;">

                <thead>

                    <tr style="background: var(--surface-alt); border-bottom: 2px solid var(--border);">

                        <th style="padding: 14px; font-weight: 800;">الطالب (الاسم والهاتف)</th>

                        <th style="padding: 14px; font-weight: 800;">المحاضرة المستهدفة</th>

                        <th style="padding: 14px; font-weight: 800;">نوع الاختراق المرصود</th>

                        <th style="padding: 14px; font-weight: 800;">التوقيت</th>

                        <th style="padding: 14px; font-weight: 800;">حجم الشاشة والجهاز</th>

                        <th style="padding: 14px; font-weight: 800; text-align: center;">الإجراءات السريعة</th>

                    </tr>

                </thead>

                <tbody>

    `;

    violations.forEach(v => {

        const dateStr = new Date(v.timestamp).toLocaleString('ar-EG');

        tableHTML += `

            <tr style="border-bottom: 1px solid var(--border); transition: background 0.2s;">

                <td style="padding: 14px;">

                    <strong style="color: var(--text-dark);">${v.studentName || 'طالب مجهول'}</strong>

                    <div style="font-size: 0.8rem; color: var(--gray); margin-top: 2px;">${v.studentPhone || 'â€”'}</div>

                </td>

                <td style="padding: 14px; font-weight: 700; color: var(--text-dark);">${v.videoTitle || 'â€”'}</td>

                <td style="padding: 14px;">

                    <span style="background: rgba(231,76,60,0.1); color: #e74c3c; padding: 4px 10px; border-radius: 30px; font-size: 0.78rem; font-weight: 800;">

                        ${v.reason || 'محاولة تصوير'}

                    </span>

                </td>

                <td style="padding: 14px; font-size: 0.85rem; color: var(--gray);">${dateStr}</td>

                <td style="padding: 14px; font-size: 0.82rem; font-family: monospace; color: var(--gray);">${v.screenSize || 'â€”'}</td>

                <td style="padding: 14px; text-align: center;">

                    <button onclick="unlockStudentVideo('${v.studentPhone}', '${v.videoId}', this)" style="

                        background: #1A6BDB;

                        color: #fff;

                        border: none;

                        padding: 7px 14px;

                        border-radius: 6px;

                        font-size: 0.8rem;

                        font-weight: 700;

                        cursor: pointer;

                        font-family: inherit;

                        box-shadow: 0 4px 12px rgba(26,107,219,0.2);

                        transition: all 0.2s;

                    ">🔑 إلغاء الحظر وتفعيل الفيديو</button>

                </td>

            </tr>

        `;

    });

    tableHTML += `</tbody></table></div>`;

    container.innerHTML += tableHTML;

}

async function unlockStudentVideo(studentPhone, videoId, btnElement) {

    if (!confirm('تأكيد إلغاء الحظر وإعادة السماح بمشاهدة الفيديو لهذا الطالب؟')) return;

    if (btnElement) {

        btnElement.disabled = true;

        btnElement.textContent = 'جاري الفتح...';

    }

    try {

        const res = await fetch(`${API_URL}/api/security/unlock`, {

            method: 'POST',

            headers: { 'Content-Type': 'application/json' },

            body: JSON.stringify({ studentPhone, videoId })

        });

        const data = await res.json();

        if (data.success) {

            alert('✅ تم فتح حظر الفيديو بنجاح، بإمكان الطالب إعادة تحميل الصفحة والتشغيل الآن!');

            loadViolationsFromDB();

        } else {

            alert('❌ خطأ في إلغاء الحظر: ' + (data.message || 'فشلت العملية'));

            if (btnElement) {

                btnElement.disabled = false;

                btnElement.textContent = '🔑 إلغاء الحظر وتفعيل الفيديو';

            }

        }

    } catch (err) {

        alert('❌ خطأ في الاتصال بقاعدة البيانات. تأكد من تشغيل الخادم');

        if (btnElement) {

            btnElement.disabled = false;

            btnElement.textContent = '🔑 إلغاء الحظر وتفعيل الفيديو';

        }

    }

}

async function clearAllViolations() {

    if (!confirm('تأكيد مسح كافة سجلات الاختراقات المرصودة نهائياً؟')) return;

    try {

        const res = await fetch(`${API_URL}/api/security/reports`, { method: 'DELETE' });

        const data = await res.json();

        if (data.success) {

            alert('✅ تم مسح السجل الأمني بنجاح.');

            loadViolationsFromDB();

        }

    } catch (err) {

        console.error(err);

    }

}

// Courses & lectures module loaded from /js/modules/courses.js
// ==========================================

// 11. Teachers Management

// ==========================================

function renderTeachers() {
    const teachersGrid = document.getElementById('teachersGrid');
    if (!teachersGrid) return;

    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const studentGrade = getCatalogueGrade(currentUser);

    const isStudent = currentUser?.role === 'student';
    const isUniversityStudent = isStudent && currentUser.educationType === 'university';
    let teachersList = teachers.filter(teacher => {
        const providerType = ['teacher', 'professor', 'company'].includes(teacher.providerType) ? teacher.providerType : 'teacher';
        if (!isStudent) return true;
        if (isUniversityStudent) return providerType === 'professor' || providerType === 'company';
        if (providerType !== 'teacher') return false;
        return !studentGrade || !Array.isArray(teacher.grades) || teacher.grades.length === 0 || teacher.grades.includes(studentGrade);
    });

    if (teachersList.length === 0) {
        teachersGrid.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: var(--text-muted); width: 100%;">
                <i class="fas fa-user-friends" style="font-size: 2.4rem; margin-bottom: 12px; color: var(--primary); opacity: 0.6;"></i>
                <p style="margin: 0; font-size: 1rem; font-weight: 700;">${isUniversityStudent ? 'لا يوجد محاضرون جامعيون أو جهات تدريبية متاحة حالياً.' : 'لا يوجد معلمون مسجلون لمرحلتك الدراسية حالياً.'}</p>
            </div>
        `;
        return;
    }

    const cardsHTML = teachersList.map((teacher) => {
        return EdgeUI.teacherCard(teacher, resolveImg(teacher.imagePath || teacher.image));
    }).join('');

    teachersGrid.innerHTML = cardsHTML;

    window.scrollTeachers = function (direction) {
        // In RTL Arabic, scrollBy with smooth behavior handles directional scroll
        const firstCard = teachersGrid.querySelector('.teacher-card');
        const gap = parseFloat(getComputedStyle(teachersGrid).columnGap) || 18;
        const scrollAmount = (firstCard?.getBoundingClientRect().width || 270) + gap;
        teachersGrid.scrollBy({
            left: direction * scrollAmount,
            behavior: 'smooth'
        });
    };
}

function displayAdminTeachers() {

    const list = document.getElementById('teachers-list-admin');

    if (!list) return;

    list.innerHTML = '<h4>المعلمون المضافون</h4>';

    if (teachers.length === 0) {

        list.innerHTML += '<p>لا يوجد معلمون.</p>';

        return;

    }

    teachers.forEach(t => {

        list.innerHTML += `

            <div style="border:1px solid #ccc; padding:10px; margin-bottom:10px; border-radius:5px;">

                <strong>${t.name}</strong> - ${t.subjectAr}

                <button onclick="deleteTeacher('${t._id}')" class="btn-red" style="float:left; padding:5px 10px;">حذف</button>

            </div>`;

    });

}

function handleAddTeacher(event) {

    event.preventDefault();

    const name = document.getElementById('teacher-name').value;

    const subjectAr = document.getElementById('teacher-subject').value;

    const bio = document.getElementById('teacher-bio').value;

    const checkedBoxes = document.querySelectorAll('input[name="teacher-grades-check"]:checked');

    const gradesArray = Array.from(checkedBoxes).map(cb => cb.value);

    if (gradesArray.length === 0) {

        alert('❌ يرجى اختيار صف دراسي واحد على الأقل للمعلم');

        return;

    }

    const grades = gradesArray.join(',');

    const imageFile = document.getElementById('teacher-image').files[0];

    const formData = new FormData();

    formData.append('name', name);

    formData.append('subjectAr', subjectAr);

    formData.append('bio', bio);

    formData.append('grades', grades);

    if (imageFile) formData.append('image', imageFile);

    fetch(`${API_URL}/api/teachers`, {

        method: 'POST',

        body: formData

    })

        .then(res => res.json())

        .then(data => {

            if (data.success) {

                alert('تم إضافة المعلم بنجاح');

                event.target.reset();

                loadDataFromDB().then(() => displayAdminTeachers());

            } else {

                alert('خطأ في إضافة المعلم: ' + (data.message || ''));

            }

        }).catch(err => {

            console.error(err);

            alert('❌ خطأ في الاتصال بقاعدة البيانات. تأكد من تشغيل الخادم');

        });

}

function deleteTeacher(id) {

    if (!confirm('سيُحذف المعلم نهائيًا فقط إذا لم يكن مرتبطًا بمحتوى أو سجلات طلاب. يمكنك إخفاؤه بدلًا من ذلك. هل تريد المتابعة؟')) return;

    fetch(`${API_URL}/api/teachers/${id}`, { method: 'DELETE' })

        .then(res => res.json())

        .then(data => {

            if (data.success) {

                loadDataFromDB().then(() => displayAdminTeachers());

            } else {

                alert(data.message || 'تعذّر حذف المعلم.');

            }

        });

}

window.goToTeacherPage = function (teacherId) {
    window.location.href = `teacher-profile?id=${teacherId}`;
};

// ==========================================

// 12. Subjects & Layouts

// ==========================================

function renderSubjects() {

    const wrapper = document.getElementById('subjectsWrapper');

    const dotsContainer = document.getElementById('paginationDots');

    if (!wrapper) return;

    if (!Array.isArray(teachers)) teachers = [];

    // التحقق من الطالب المسجل ومرحلته الدراسية
    let currentUser = null;
    try {
        currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    } catch (e) { }

    const studentGrade = getCatalogueGrade(currentUser);

    // فلترة المعلمين حسب مرحلة الطالب إذا كان مسجلاً
    let filteredTeachers = teachers;
    if (studentGrade) {
        filteredTeachers = teachers.filter(t => {
            if (!t.grades || !Array.isArray(t.grades) || t.grades.length === 0) return true; // متاح لكل المراحل
            return t.grades.some(g => {
                if (!g) return false;
                const cleanG = g.trim();
                return cleanG === studentGrade || studentGrade.includes(cleanG) || cleanG.includes(studentGrade);
            });
        });
    }

    const subjectCounts = {};

    filteredTeachers.forEach(t => {
        // المادة يمكن أن تحتوي على أكثر من اختيار محفوظ بالفاصل |.
        String(t.subjectAr || '').split('|').map(sub => sub.trim()).filter(Boolean).forEach(sub => {
            subjectCounts[sub] = (subjectCounts[sub] || 0) + 1;
        });
    });

    const subjectsList = Object.keys(subjectCounts);

    if (subjectsList.length === 0) {

        const emptyMsg = studentGrade
            ? `لا توجد مواد أو معلمون مضافون حالياً لمرحلة (${studentGrade}).<br><a href="subjects.html?grade=all" style="color:var(--primary-red); font-weight:700; text-decoration:underline; display:inline-block; margin-top:10px;">استعراض جميع المواد لجميع المراحل</a>`
            : 'لا توجد مواد دراسية مضافة حالياً. يرجى إضافة معلم مادة أولاً.';

        wrapper.innerHTML = `<p style="color: var(--gray); text-align: center; width: 100%; padding: 25px 15px; font-size: 1rem;">${emptyMsg}</p>`;

        if (dotsContainer) dotsContainer.innerHTML = '';

        return;

    }

    const subjectVisuals = {

        "الرياضيات": "fa-calculator",
        "رياضيات": "fa-calculator",
        "رياضيات وتفاضل": "fa-square-root-variable",
        "تفاضل وتكامل": "fa-infinity",

        "العلوم": "fa-flask",
        "علوم": "fa-flask",

        "اللغة العربية": "fa-book-open",
        "عربي": "fa-book-open",

        "الفيزياء": "fa-atom",
        "فيزياء": "fa-atom",

        "الكيمياء": "fa-vials",
        "كيمياء": "fa-vials",

        "اللغة الإنجليزية": "fa-language",
        "انجليزي": "fa-language",
        "اللغة الفرنسية": "fa-comments",
        "اللغة الألمانية": "fa-language",
        "اللغة الإيطالية": "fa-language",

        "الأحياء": "fa-dna",
        "أحياء": "fa-dna",
        "أحياء وجيولوجيا": "fa-dna",
        "جيولوجيا": "fa-mountain",

        "برمجه": "fa-code",
        "البرمجة": "fa-code",
        "برمجة": "fa-code",
        "حاسب آلي": "fa-computer",
        "معلوماتية": "fa-laptop-code",

        "تاريخ": "fa-landmark",
        "التاريخ": "fa-landmark",
        "جغرافيا": "fa-earth-africa",
        "الجغرافيا": "fa-earth-africa",
        "فلسفة": "fa-brain",
        "الفلسفة والمنطق": "fa-brain",
        "منطق": "fa-lightbulb",
        "علم نفس": "fa-users-line",
        "علم النفس والاجتماع": "fa-users-line",
        "فرنساوي": "fa-comments"

    };

    const showcaseSubjects = subjectsList.slice(0, 4);
    wrapper.innerHTML = showcaseSubjects.map(subject => {

        const count = subjectCounts[subject];

        const countLabel = count === 1 ? 'معلم واحد' : count === 2 ? 'معلمان' : `${count} معلمين`;

        const courseCount = (courses || []).filter(course => {
            const courseTeacher = teachers.find(teacher => String(teacher._id) === String(course.teacherId));
            const courseSubjects = String(course.teacherSubject || courseTeacher?.subjectAr || '')
                .split('|').map(value => value.trim());
            const gradeMatches = ['university', 'professional'].includes(course.audienceType)
                || !studentGrade || !Array.isArray(course.grades) || !course.grades.length || course.grades.includes(studentGrade);
            return gradeMatches && isAudienceVisibleToUser(course, currentUser) && courseSubjects.includes(subject);
        }).length;

        const iconClass = subjectVisuals[subject] || "fa-book";

        const subjectUrl = `subjects?subject=${encodeURIComponent(subject)}${studentGrade ? `&grade=${encodeURIComponent(studentGrade)}` : ''}`;

        return `

            <div class="subject-card" onclick="window.location.href='${subjectUrl}'" style="cursor: pointer;" title="استعراض معلمي ${subject}">

                <div class="subject-icon-container">${window.EdgeSubjectIcons?.svg(iconClass) || `<i class="fas ${iconClass}"></i>`}</div>
                <div class="subject-card-content">
                    <h3>${escapeCardHtml(subject)}</h3>
                    <div class="subject-stats" aria-label="إحصاءات المادة">
                        <span><strong>${count}</strong><small>${countLabel}</small></span>
                        <span><strong>${courseCount}</strong><small>${courseCount === 1 ? 'كورس' : 'كورسات'}</small></span>
                    </div>
                    <a href="${subjectUrl}" class="edge-button edge-button--primary subject-view-btn" onclick="event.stopPropagation();">
                        <span>عرض الكل</span>
                        <i class="fas fa-arrow-left" aria-hidden="true"></i>
                    </a>
                </div>

            </div>

        `;

    }).join('');

    if (dotsContainer) {

        dotsContainer.innerHTML = showcaseSubjects.map((_, i) =>

            `<span class="dot ${i === 0 ? 'active' : ''}" onclick="scrollToIndex(${i})"></span>`

        ).join('');

    }

    // الاحتفاظ بالمؤشر الحالي منفصلاً عن scrollLeft لأن سلوكه يختلف بين المتصفحات في RTL.
    wrapper.dataset.activeSubjectIndex = '0';
    let scrollFrame;
    wrapper.onscroll = () => {
        cancelAnimationFrame(scrollFrame);
        scrollFrame = requestAnimationFrame(() => {
            const wrapperCenter = wrapper.getBoundingClientRect().left + (wrapper.clientWidth / 2);
            const cards = Array.from(wrapper.querySelectorAll('.subject-card'));
            let nearestIndex = 0;
            let nearestDistance = Infinity;
            cards.forEach((card, index) => {
                const rect = card.getBoundingClientRect();
                const distance = Math.abs((rect.left + rect.width / 2) - wrapperCenter);
                if (distance < nearestDistance) {
                    nearestDistance = distance;
                    nearestIndex = index;
                }
            });
            wrapper.dataset.activeSubjectIndex = String(nearestIndex);
            document.querySelectorAll('#paginationDots .dot').forEach((dot, index) => dot.classList.toggle('active', index === nearestIndex));
        });
    };

}

window.scrollSubjects = function (direction) {

    const wrapper = document.getElementById('subjectsWrapper');

    if (!wrapper) return;

    const cards = Array.from(wrapper.querySelectorAll('.subject-card'));
    if (!cards.length) return;
    const current = Number(wrapper.dataset.activeSubjectIndex || 0);
    const next = Math.max(0, Math.min(cards.length - 1, current + Number(direction || 0)));
    window.scrollToIndex(next);

};

window.scrollToIndex = function (index) {

    const wrapper = document.getElementById('subjectsWrapper');

    if (!wrapper) return;

    const cards = Array.from(wrapper.querySelectorAll('.subject-card'));
    const targetIndex = Math.max(0, Math.min(cards.length - 1, Number(index) || 0));
    const card = cards[targetIndex];
    if (!card) return;

    wrapper.dataset.activeSubjectIndex = String(targetIndex);
    document.querySelectorAll('#paginationDots .dot').forEach((dot, dotIndex) => {
        dot.classList.toggle('active', dotIndex === targetIndex);
        dot.setAttribute('aria-current', dotIndex === targetIndex ? 'true' : 'false');
    });
    // حرّك حاوية المواد أفقياً فقط؛ scrollIntoView قد يحرك الصفحة عمودياً أيضاً.
    const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
    const wrapperCenter = wrapper.scrollLeft + (wrapper.clientWidth / 2);
    wrapper.scrollBy({ left: cardCenter - wrapperCenter, behavior: 'smooth' });

};

// Profile module loaded from /js/modules/profile.js
// Exams module loaded from /js/modules/exams.js
// Codes module loaded from /js/modules/codes.js
// ==========================================

// 16. Utility UI elements

// ==========================================

function showWelcomeNotification(name) {

    if (!document.getElementById('welcomeToastStyles')) {

        const style = document.createElement('style');

        style.id = 'welcomeToastStyles';

        style.textContent = `

            .welcome-notification-toast {
                position: fixed;
                left: 50%;
                bottom: 20px;
                width: min(340px, calc(100vw - 40px));
                box-sizing: border-box;
                padding: 14px 18px;
                display: flex;
                align-items: center;
                color: #334155;
                background: #eff6fd;
                border: 1px solid #d6e5f5;
                box-shadow: 0 6px 18px rgba(31, 70, 112, 0.12);
                font-family: 'Cairo', sans-serif;
                direction: rtl;
                z-index: 10001;
                animation: welcomeToastEnter 0.28s ease-out both;
            }

            .welcome-notification-toast.fade-out {
                animation: welcomeToastExit 0.25s ease-in both;
            }

            .welcome-toast-content h4 {
                margin: 0 0 4px;
                color: #1558a6;
                font-size: 0.95rem;
                font-weight: 700;
            }

            .welcome-toast-content p {
                margin: 0;
                color: #4b5e73;
                font-size: 0.82rem;
                line-height: 1.6;
                font-weight: 500;
            }

            @keyframes welcomeToastEnter {
                from { opacity: 0; transform: translate(-50%, 10px); }
                to { opacity: 1; transform: translate(-50%, 0); }
            }

            @keyframes welcomeToastExit {
                to { opacity: 0; transform: translate(-50%, 6px); }
            }

            @media (max-width: 640px) {
                .welcome-notification-toast {
                    top: max(76px, calc(env(safe-area-inset-top) + 72px));
                    right: max(12px, env(safe-area-inset-right));
                    left: auto;
                    bottom: auto;
                    width: min(340px, calc(100vw - 24px));
                    animation-name: welcomeToastEnterMobile;
                }

                .welcome-notification-toast.fade-out {
                    animation-name: welcomeToastExitMobile;
                }

                @keyframes welcomeToastEnterMobile {
                    from { opacity: 0; transform: translateY(-8px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @keyframes welcomeToastExitMobile {
                    to { opacity: 0; transform: translateY(-5px); }
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .welcome-notification-toast,
                .welcome-notification-toast.fade-out {
                    animation-duration: 0.01ms;
                }
            }

        `;

        document.head.appendChild(style);

    }

    const toast = document.createElement('div');

    toast.className = 'welcome-notification-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    const content = document.createElement('div');
    content.className = 'welcome-toast-content';

    const heading = document.createElement('h4');
    heading.textContent = `أهلاً بك مجدداً، ${name}!`;

    const message = document.createElement('p');
    message.textContent = 'جاهز لمتابعة مسيرة التفوّق اليوم؟ نتمنى لك دراسة ممتعة وموفقة.';

    content.append(heading, message);
    toast.appendChild(content);

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add('fade-out');

        setTimeout(() => { toast.remove(); }, 600);

    }, 5500);

}

function showMobileDeviceSuggestion() {

    if (window.innerWidth > 768 || sessionStorage.getItem('dismissedMobileSuggestion') === 'true') {

        return;

    }

    const banner = document.createElement('div');

    banner.id = 'mobileSuggestionBanner';

    banner.style.cssText = `

        position: fixed;

        bottom: 85px;

        left: 5%;

        right: 5%;

        background: rgba(19, 32, 28, 0.96);

        border: 2px solid #dda852;

        border-radius: 16px;

        padding: 16px 20px;

        color: #f7f3e8;

        display: flex;

        align-items: center;

        justify-content: space-between;

        gap: 12px;

        box-shadow: 0 10px 30px rgba(0,0,0,0.35);

        z-index: 99999;

        backdrop-filter: blur(10px);

        direction: rtl;

        font-family: 'Cairo', sans-serif;

        animation: slideUpSuggestion 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.2) forwards;

    `;

    if (!document.getElementById('mobileSuggestionStyles')) {

        const style = document.createElement('style');

        style.id = 'mobileSuggestionStyles';

        style.textContent = `@keyframes slideUpSuggestion { from { transform: translateY(100px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }`;

        document.head.appendChild(style);

    }

    banner.innerHTML = `

        <div style="display: flex; align-items: center; gap: 10px; flex: 1;">

            <span style="font-size: 1.5rem;">💻</span>

            <p style="margin: 0; font-size: 0.88rem; font-weight: 700; line-height: 1.5; text-align: right;">

                لتجربة تعليمية أفضل، يرجى فتح المنصة على لابتوب أو كمبيوتر أو ايباد (تابلت).

            </p>

        </div>

        <button onclick="dismissMobileSuggestion()" style="background: none; border: none; color: #dda852; font-size: 1.2rem; cursor: pointer; padding: 4px 8px; font-weight: bold; line-height: 1;">✖</button>

    `;

    document.body.appendChild(banner);

    window.dismissMobileSuggestion = () => {

        const element = document.getElementById('mobileSuggestionBanner');

        if (element) {

            element.style.transition = 'all 0.3s ease';

            element.style.opacity = '0';

            element.style.transform = 'translateY(20px)';

            setTimeout(() => element.remove(), 300);

        }

        sessionStorage.setItem('dismissedMobileSuggestion', 'true');

    };

    // Keep the device suggestion helpful without blocking the form. It is
    // visible long enough to read, then dismisses itself for this session.
    setTimeout(() => {
        window.dismissMobileSuggestion?.();
    }, 2000);

}

window.toggleUserMenu = () => {

    const userMenu = document.getElementById('userMenu');

    if (userMenu) userMenu.classList.toggle('show');

};

window.toggleMobileMenu = () => {

    const mobileMenu = document.getElementById('mobileNavMenu');

    if (mobileMenu) {

        mobileMenu.classList.toggle('active');

        const isOpen = mobileMenu.classList.contains('active');

        document.querySelectorAll('.hamburger-btn, .mobile-more-button').forEach(menuButton => {
            menuButton.setAttribute('aria-expanded', String(isOpen));
        });

        const icon = document.querySelector('.hamburger-btn i');

        if (icon) {

            icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';

        }

    }

};

// On phones, keep the primary destinations within thumb reach and move the
// less-used links into the existing mobile menu.
function initStudentNavigation(viewer, currentPage) {
    const pages = ['courses', 'course-view', 'watch', 'teachers',
        'teacher-profile', 'subjects', 'exams', 'play-study'];
    if (viewer?.role !== 'student' || !pages.includes(currentPage)) return false;
    if (document.querySelector('.student-main-nav')) return true;
    const paths = {
        home: 'M3 10l9-7 9 7v10h-6v-7H9v7H3z',
        courses: 'M2 9l10-5 10 5-10 5z M6 12v5c4 3 8 3 12 0v-5 M22 9v7',
        teachers: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-5 3-8 8-8s8 3 8 8',
        profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-5 3-8 8-8s8 3 8 8',
        more: 'M4 12h.01 M12 12h.01 M20 12h.01'
    };
    const makeIcon = key => {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        const path = document.createElementNS(svg.namespaceURI, 'path');
        path.setAttribute('d', paths[key]);
        svg.append(path);
        return svg;
    };
    const nav = document.createElement('nav');
    nav.className = 'student-main-nav';
    nav.setAttribute('aria-label', 'التنقل الرئيسي للطالب');
    const entries = [
        ['home', 'الرئيسية', '/'],
        ['courses', 'الكورسات', 'courses'],
        ['teachers', 'المعلمون', 'teachers'],
        ['profile', 'حسابي', 'profile']
    ];
    entries.forEach(([key, label, href]) => {
        const link = document.createElement('a');
        link.className = 'student-main-link';
        link.dataset.destination = key;
        link.href = href;
        const text = document.createElement('span');
        text.textContent = label;
        link.append(makeIcon(key), text);
        nav.append(link);
    });
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'student-main-link student-more-toggle';
    more.dataset.destination = 'more';
    more.setAttribute('aria-expanded', 'false');
    more.setAttribute('aria-controls', 'studentMoreMenu');
    const caption = document.createElement('span');
    caption.textContent = 'المزيد';
    more.append(makeIcon('more'), caption);
    nav.append(more);
    const menu = document.createElement('div');
    menu.id = 'studentMoreMenu';
    menu.className = 'student-more-menu';
    menu.hidden = true;
    const extras = [
        ['محاضراتي', 'profile'], ['نتائج الامتحانات', 'exams'],
        ['التقييمات والاختبارات', 'exams'], ['المواد الدراسية', 'subjects'],
        ['Play & Study', 'play-study'], ['الدعم الفني', 'support']
    ];
    extras.forEach(([label, href]) => {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = label;
        menu.append(link);
    });
    function close() {
        menu.hidden = true;
        more.setAttribute('aria-expanded', 'false');
    }
    more.addEventListener('click', () => {
        menu.hidden = !menu.hidden;
        more.setAttribute('aria-expanded', String(!menu.hidden));
    });
    document.addEventListener('click', event => {
        if (!nav.contains(event.target) && !menu.contains(event.target)) close();
        if (menu.contains(event.target) && event.target.closest('a')) close();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !menu.hidden) { close(); more.focus(); }
    });
    function sync() {
        const active = (currentPage === 'index' || currentPage === '')
            ? 'home'
            : ['courses', 'course-view', 'watch'].includes(currentPage) ? 'courses'
            : ['teachers', 'teacher-profile'].includes(currentPage) ? 'teachers'
            : currentPage === 'profile' ? 'profile' : 'more';
        nav.querySelectorAll('[data-destination]').forEach(item => {
            const selected = item.dataset.destination === active;
            item.classList.toggle('active', selected);
            if (selected && item.tagName === 'A') item.setAttribute('aria-current', 'page');
            else item.removeAttribute('aria-current');
        });
        close();
    }
    document.body.classList.add('student-unified-nav');
    const slot = document.getElementById('studentNavSlot');
    if (slot) slot.append(nav, menu);
    else {
        const header = document.querySelector('header');
        if (!header) return false;
        const holder = document.createElement('div');
        holder.className = 'student-nav-holder';
        holder.append(nav, menu);
        header.insertAdjacentElement('afterend', holder);
    }
    window.addEventListener('hashchange', sync);
    sync();
    return true;
}

function initMobileBottomNav() {
    const header = document.querySelector('header');
    const headerLinks = header?.querySelector('.header-center');
    const mobileMenu = document.getElementById('mobileNavMenu');
    if (!headerLinks || !mobileMenu || document.querySelector('.mobile-bottom-nav')) return;

    const links = [...headerLinks.querySelectorAll('a[href]')];
    const byHref = new Map(links.map(link => [link.getAttribute('href').replace(/^\/+|\/$/g, ''), link]));
    const home = byHref.get('') || byHref.get('index');
    const courses = byHref.get('courses');
    const teachers = byHref.get('teachers');
    const account = document.querySelector(
        '#mobileAuthUser a[href="profile"], #mobileAuthUser a[href="/profile"], #mobileAuthUser a[href="teacher-dashboard"], #mobileAuthUser a[href="/teacher-dashboard"]'
    ) || mobileMenu.querySelector('a[href="profile"], a[href="/profile"], a[href="teacher-dashboard"], a[href="/teacher-dashboard"]');

    // Don't replace dashboards that use a different navigation model.
    if (!home || !courses || !teachers || !account) return;

    const path = window.location.pathname.replace(/\/$/, '');
    const activeTopLink = headerLinks.querySelector('a.nav-link-item.active');
    const activeHref = activeTopLink?.getAttribute('href')?.replace(/^\/+|\/$/g, '') || '';
    const icon = {
        home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></svg>',
        courses: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H21v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z"/><path d="M5 4.5v17M9 6h8M9 10h8"/></svg>',
        teachers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 11a4 4 0 0 0 0-8M21 21v-2a4 4 0 0 0-3-3.87"/></svg>',
        profile: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
        more: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>'
    };
    const destinations = [
        { key: 'home', link: home, label: 'الرئيسية' },
        { key: 'courses', link: courses, label: 'الكورسات' },
        { key: 'teachers', link: teachers, label: 'المعلمين' },
        { key: 'profile', link: account, label: 'حسابي' }
    ];

    const nav = document.createElement('nav');
    nav.className = 'mobile-bottom-nav';
    nav.setAttribute('aria-label', 'التنقل الرئيسي');
    nav.innerHTML = destinations.map(item => {
        const href = item.link.getAttribute('href');
        const isActive = item.key === 'home'
            ? (!activeHref && (path === '' || path === '/'))
            : (activeHref === item.key || path.endsWith(`/${item.key}`) || path.endsWith(`/${item.key}.html`));
        return `<a class="mobile-bottom-link${isActive ? ' active' : ''}" href="${href}"${isActive ? ' aria-current="page"' : ''}>${icon[item.key]}<span>${item.label}</span></a>`;
    }).join('') + `<button class="mobile-bottom-link mobile-more-button" type="button" aria-expanded="false" aria-controls="mobileNavMenu">${icon.more}<span>المزيد</span></button>`;

    document.body.classList.add('mobile-bottom-nav-enabled');
    if (document.querySelector('.site-footer')) {
        document.body.classList.add('mobile-bottom-nav-has-footer');
    }
    document.body.appendChild(nav);
    nav.querySelector('.mobile-more-button')?.addEventListener('click', (event) => {
        event.stopPropagation();
        window.toggleMobileMenu();
    });

    // Keep only the secondary/remaining destinations inside the mobile "المزيد" menu
    // so items already in the bottom bar aren't duplicated in two places.
    const dupHrefs = new Set(['', '/', 'index', 'index.html', 'courses', 'teachers', 'profile']);
    mobileMenu.querySelectorAll('a[href]').forEach(link => {
        const raw = (link.getAttribute('href') || '').trim().replace(/^\/+/, '');
        if (raw.includes('?tab=wallet')) return;
        if (dupHrefs.has(raw) || raw === '') {
            link.remove();
        }
    });
    if (!mobileMenu.querySelector('a[href="support"], a[href="/support"]')) {
        const supportLink = document.createElement('a');
        supportLink.href = 'support';
        supportLink.className = 'mobile-nav-link';
        supportLink.innerHTML = '<i class="fas fa-headset" aria-hidden="true"></i> الدعم الفني';
        const authUser = mobileMenu.querySelector('#mobileAuthUser');
        if (authUser) {
            mobileMenu.insertBefore(supportLink, authUser);
        } else {
            mobileMenu.appendChild(supportLink);
        }
    }
}

// تحديث قائمة الموبايل بحسب حالة تسجيل الدخول

function updateMobileMenuAuth() {

    let currentUser = null;

    try {

        currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

    } catch (_) {

        localStorage.removeItem('currentUser');

    }

    const guestSection = document.getElementById('mobileAuthGuest');

    const userSection = document.getElementById('mobileAuthUser');

    if (!guestSection || !userSection) return;

    if (currentUser) {

        guestSection.style.display = 'none';

        userSection.style.display = 'flex';

    } else {

        guestSection.style.display = 'flex';

        userSection.style.display = 'none';

    }

}

// استدعاء عند تحميل الصفحة

document.addEventListener('DOMContentLoaded', () => {

    initMobileBottomNav();
    updateMobileMenuAuth();

    document.querySelectorAll('#mobileNavMenu a, #mobileNavMenu button').forEach(item => {

        item.addEventListener('click', () => {

            const mobileMenu = document.getElementById('mobileNavMenu');
            const menuButton = document.querySelector('.hamburger-btn');
            const icon = menuButton?.querySelector('i');

            if (mobileMenu) mobileMenu.classList.remove('active');
            document.querySelectorAll('.hamburger-btn, .mobile-more-button').forEach(button => button.setAttribute('aria-expanded', 'false'));
            if (icon) icon.className = 'fas fa-bars';

        });

    });

});

// ==========================================
// Global language and direction switcher
// ==========================================
const platformTranslations = {
    "الطلبة غير المفعلين": "Inactive Students",
    "المبيعات الشهرية — آخر 6 أشهر": "Monthly Sales — Last 6 Months",
    "نظرة عامة على المنصة": "Platform Overview",
    "أكثر الطلبة تفاعلاً (بالمحاضرات)": "Most Interactive Students (Lectures)",
    "أكثر الطلبة تفاعلاً": "Most Interactive Students",
    "ملخص المبيعات": "Sales Summary",
    "إجمالي المبيعات": "Total Sales",
    "أكثر 3 سنوات دراسية تسجيلاً": "Top 3 Registered Grades",
    "أكثر 10 محافظات تسجيلاً": "Top 10 Registered Governorates",
    "الطلبة النشطون": "Active Students",
    "آخر المحاضرات المضافة": "Recently Added Lectures",
    "آخر المدرسين المضافين": "Recently Added Teachers",
    "آخر الطلبة المسجلين": "Recently Registered Students",
    "كل المعاملات": "All Transactions",
    "عرض التفاصيل": "View Details",
    "الحسابات": "Accounts",
    "تقارير الماليّات": "Financial Reports",
    "اشتروا اشتراكات": "Purchased Subscriptions",
    "مسجلين فقط": "Registered Only",
    "عملية": "Transactions",
    "الباكدجات": "Packages",
    "السناتر": "Centers",
    "تاريخ الانشاء": "Creation Date",
    "غير مفعل": "Inactive",
    "مفعل": "Active",
    "من تاريخ": "From Date",
    "إلى تاريخ": "To Date",
    "المبيعات والإحصائيات": "Sales & Analytics",
    "المحاضرات المشاهدة": "Lectures Watched",
    // الهيدر والتنقل
    'الرئيسية': 'Home', 'المعلمين': 'Teachers', 'المواد الدراسية': 'Subjects', 'الكورسات': 'Courses',
    'الامتحانات': 'Exams', 'صفحة الادمن': 'Admin Portal', 'تسجيل الدخول': 'Log In', 'سجل الآن': 'Sign Up',
    'الطالب': 'Student', 'البروفايل': 'Profile', 'الملف الشخصي': 'Profile', 'الرصيد:': 'Balance:',
    'تسجيل خروج': 'Log Out', 'تبديل المظهر': 'Theme', 'وضع النهار': 'Light Mode', 'وضع الظلام': 'Dark Mode',
    'تبديل اللغة': 'Switch Language',

    // Homepage FAQ and platform benefits
    'أسئلة شائعة': 'Frequently Asked Questions',
    'عندك سؤال؟': 'Have a question?',
    'إحنا جاوبنا عليه': 'We have answers',
    'جمعنالك أهم الأسئلة عن EDGE Academy عشان تلاقي المعلومة بسهولة.': 'We gathered common questions about EDGE Academy so you can find answers easily.',
    'إزاي أقدر أشترك في الكورسات؟': 'How can I subscribe to courses?',
    'تقدر تشترك باستخدام كود التفعيل اللي بتستلمه من المدرس أو السنتر، أو باستخدام رصيد المحفظة.': 'You can subscribe using an activation code from your teacher or learning center, or by using your wallet balance.',
    'المنصة بتغطي مراحل دراسية إيه؟': 'Which grade levels does the platform cover?',
    'تضم المنصة محتوى للصفوف الثلاثة الإعدادية والصفوف الثلاثة الثانوية، حسب الكورسات المتاحة لكل صف.': 'The platform includes content for all three preparatory and secondary grades, depending on available courses.',
    'هل هلاقي امتحانات لكل مادة؟': 'Are there exams for every subject?',
    'فيه امتحانات مستمرة في جميع المواد وامتحانات شهرية. وبعد مشاهدة كل محاضرة، هتلاقي لعبة أسئلة خاصة بها وتكسب منها نقاط.': 'There are ongoing exams across all subjects, along with monthly exams. After watching each lesson, you can play a quiz game about it and earn points.',
    'ينفع أعيد الامتحان أو أراجع إجاباتي؟': 'Can I retake an exam or review my answers?',
    'عدد المحاولات وإمكانية مراجعة الإجابات بيتحددوا في إعدادات كل امتحان، وهتلاقي التفاصيل قبل ما تبدأ.': 'Attempts and answer review depend on each exam’s settings. You can check the details before starting.',
    'هل في شهادات بعد إنهاء الكورسات أو الامتحانات؟': 'Are certificates available after courses or exams?',
    'لو المحتوى بيقدم شهادة، هتلاقي تفاصيلها موضحة في صفحة الكورس أو الامتحان.': 'If a course or exam offers a certificate, its details will appear on that page.',
    'مميزات المنصة': 'Platform Features',
    'ليه تختار': 'Why choose',
    'كل اللي تحتاجه عشان تتابع دراستك وتوصل لمحتواك بسهولة.': 'Everything you need to follow your studies and reach your learning content easily.',
    'نخبة المدرسين': 'Top Teachers',
    'تعرّف على المدرسين وتخصصاتهم وافتح صفحة كل مدرس لمحتواه.': 'Explore teachers and their subjects, then open each teacher’s page to view their content.',
    'كورسات منظمة': 'Organized Courses',
    'تصفح الكورسات والمحاضرات حسب المادة والصف الدراسي.': 'Browse courses and lessons by subject and grade.',
    'امتحانات ومراجعة': 'Exams and Review',
    'اعرف الامتحانات المتاحة وراجع نتيجتك من حسابك.': 'Find available exams and review your results from your account.',
    'وصول سهل': 'Easy Access',
    'استخدم المنصة من الموبايل أو الكمبيوتر وتابع دراستك من مكانك.': 'Use the platform on your phone or computer and study from anywhere.',
    'معاك خطوة بخطوة': 'With you, step by step',
    'صفحة المدرس': 'Teacher Page',

    // صفحة التسجيل - كروت وشاشات العرض (الصورة 1 و 2)
    'سجّل في الأكاديمية': 'Register at the Academy',
    'خليك من أوائل الطلاب الي يجربوا منظومة تعلم Sherbeni Academy - أذكى تجمع بين أفضل المدرسين، أدوات AI للمذاكرة، ألعاب تعليمية، دعم أكاديمي،': 'Be among the first students to experience the Sherbeni Academy learning ecosystem — combining top teachers, AI study tools, educational games, academic support,',
    'تقارير لأولياء الأمور': 'parent reports',
    'ومتابعة حقيقية للتقدم.': 'and genuine progress tracking.',
    'املأ بياناتك، وفريقنا هيتواصل معاك بكل تفاصيل التسجيل والخطوات القادمة عند فتح باب التسجيل المبكر.': 'Fill in your details, and our team will contact you with all registration details and next steps once early registration opens.',
    'أفضل المدرسين': 'Top Teachers',
    'نخبة من أقوى المدرسين في جميع المواد': 'Elite teachers across all subjects',
    'أدوات AI للمذاكرة': 'AI Study Tools',
    'مذاكرة أذكى وتنظيم الوقت بسهولة': 'Smarter studying & effortless time management',
    'ألعاب تعليمية': 'Educational Games',
    'تعلم ممتع من خلال ألعاب تفاعلية': 'Fun learning through interactive games',
    'دعم أكاديمي': 'Academic Support',
    'دعم ومتابعة مستمرة للطالب': 'Continuous guidance and student care',
    'متابعة الأداء': 'Performance Tracking',
    'تقارير دورية توضح مستوى التقدم': 'Periodic reports detailing student growth',
    'متابعة حقيقية للتقدم': 'Real Progress Tracking',
    'خطط تطوير شخصية لكل طالب': 'Personalized development plans for each student',

    // خطوات ونموذج التسجيل
    'الخطوة الأولى': 'Step 1', 'الخطوة الثانية': 'Step 2', 'الخطوة الثالثة': 'Step 3',
    'شخصي': 'Personal', 'أكاديمي': 'Academic', 'السابق': 'Back', 'التالي': 'Next',
    'إنشاء الحساب': 'Create Account', 'إنشاء حساب جديد': 'Create New Account',
    'هل لديك حساب بالفعل؟': 'Already have an account?', 'قم بتسجيل الدخول من هنا': 'Log in here',
    'الاسم الأول*': 'First Name*', 'الاسم الثاني*': 'Second Name*', 'الاسم الثالث*': 'Third Name*', 'الاسم الأخير*': 'Last Name*',
    'الرقم القومي* (14 رقم)': 'National ID* (14 digits)', 'تاريخ الميلاد*': 'Date of Birth*',
    'رقم الهاتف*': 'Phone Number*', 'رقم هاتف ولي الأمر*': 'Parent Phone Number*', 'المحافظة*': 'Governorate*',
    'الصف الدراسي*': 'Grade*', 'الشعبة*': 'Track*', 'اللغة الثانية*': 'Second Language*',
    'اسم المستخدم*': 'Username*', 'كلمة المرور': 'Password', 'كلمة المرور*': 'Password*', 'تأكيد كلمة المرور*': 'Confirm Password*',
    'أولاً: أكمل بياناتك الشخصية': 'First: complete your personal details',
    'ثانياً: أكمل البيانات الدراسية الخاصة بك': 'Second: complete your academic details',
    'ثالثاً: أنشئ كلمة مرور قوية': 'Third: create a strong password',

    // خيارات القوائم المنسدلة (المحافظات)
    'اختر محافظتك': 'Choose your governorate',
    'القاهرة': 'Cairo', 'الجيزة': 'Giza', 'الإسكندرية': 'Alexandria', 'الدقهلية': 'Dakahlia', 'البحيرة': 'Beheira',
    'الشرقية': 'Sharqia', 'القليوبية': 'Qalyubia', 'الغربية': 'Gharbia', 'المنوفية': 'Monufia', 'كفر الشيخ': 'Kafr El Sheikh',
    'دمياط': 'Damietta', 'بورسعيد': 'Port Said', 'الإسماعيلية': 'Ismailia', 'السويس': 'Suez', 'شمال سيناء': 'North Sinai',
    'جنوب سيناء': 'South Sinai', 'الفيوم': 'Fayoum', 'بني سويف': 'Beni Suef', 'المنيا': 'Minya', 'أسيوط': 'Asyut',
    'سوهاج': 'Sohag', 'قنا': 'Qena', 'الأقصر': 'Luxor', 'أسوان': 'Aswan', 'البحر الأحمر': 'Red Sea',
    'الوادي الجديد': 'New Valley', 'مطروح': 'Matrouh',

    // الصفوف الدراسية
    'اختر الصف الدراسي': 'Choose your grade',
    'الصف الأول الإعدادي': '1st Prep', 'الصف الثاني الإعدادي': '2nd Prep', 'الصف الثالث الإعدادي': '3rd Prep',
    'الصف الأول الثانوي': '1st Secondary', 'الصف الثاني الثانوي': '2nd Secondary', 'الصف الثالث الثانوي': '3rd Secondary',
    'الأول الثانوي': '1st Secondary', 'الثاني الثانوي': '2nd Secondary', 'الثالث الثانوي': '3rd Secondary',

    // الشعب واللغات
    'اختر الشعبة': 'Choose your track', 'علمي علوم': 'Science', 'علمي رياضة': 'Math', 'أدبي': 'Literary',
    'اختر اللغة الثانية': 'Choose a second language', 'إنجليزي': 'English', 'فرنسي': 'French', 'إيطالي': 'Italian', 'ألماني': 'German',

    // صفحة تسجيل الدخول
    'أهلاً تاني، جاهز للمذاكرة؟': 'Welcome back, ready to study?',
    'ادخل رقم هاتفك وكلمة المرور المسجل بهم من قبل.': 'Enter your registered phone number and password.',
    'تذكرني': 'Remember me', 'نسيت كلمة المرور؟': 'Forgot password?',
    'ليس لديك حساب؟': 'Don\'t have an account?',
    'مرحباً بك مرة أخرى': 'Welcome Back',
    'ادخل بياناتك لتواصل رحلتك التعليمية مع EDGE Academy.': 'Enter your details to continue learning with EDGE Academy.',
    'محتوى متميز': 'Premium Content', 'متابعة مستمرة': 'Continuous Follow-up',
    // لوحة المعلم وإحصائيات السناتر والطلاب
    'لوحة المعلم': 'Teacher Dashboard',
    'نظرة عامة والنسب': 'Overview & Rates',
    'أماكن وسناتر الطلاب': 'Student Centers & Locations',
    'الحصص والفيديوهات': 'Lessons & Videos',
    'الامتحانات والنتائج': 'Exams & Results',
    'أسئلة واستفسارات الطلاب': 'Student Inquiries',
    'تسجيل الخروج': 'Log Out',
    'خروج': 'Log Out',
    'المادة الدراسية': 'Subject',
    'حساب المعلم': 'Teacher Account',
    'المعلم': 'Teacher',
    'مرحباً بك أستاذنا ✨': 'Welcome, Teacher ✨',
    'متابعة تفاعلية لحضور الطلاب والسناتر والامتحانات والمشاهدات': 'Interactive tracking of student attendance, centers, exams, and views',
    'معدل نشاط الطلاب': 'Student Activity Rate',
    'الطلاب الفعّالين (المتفاعلين)': 'Active Students',
    'إجمالي المسجلين:': 'Total Enrolled:',
    'مرات الحضور المسجلة بالسناتر': 'Center Attendance Logs',
    'نسبة الحضور التقديرية': 'Estimated Attendance Rate',
    'إجمالي نتائج واختبارات الطلاب': 'Total Exam Results',
    'متوسط درجات الطلاب': 'Average Student Score',
    'إجمالي مشاهدات الحصص والدروس': 'Total Lesson Views',
    'عدد الفيديوهات المرفوعة': 'Uploaded Videos Count',
    'مؤشر توزيع ونسب حضور الطلاب بالأماكن والسناتر': 'Student Attendance & Center Breakdown',
    'مخطط دائري يوضح نسبة الطلاب الحاضرين في كل سنتر ومحافظة بلون مميز': 'A circular chart displaying attendance percentage per center and governorate with distinct colors',
    'حسب السناتر': 'By Centers',
    'حسب المحافظات': 'By Governorates',
    'لوحة شرف الأوائل (المتفوقين دراسياً)': 'Honor Board (Top Performers)',
    'أعلى الطلاب الحاصلين على درجات متفوقة مع إمكانية التهنئة المباشرة': 'Top scoring students with direct congratulations',
    'إجمالي المسجلين بالحضور:': 'Total Attendance Records:',
    'اسم الطالب': 'Student Name',
    'السنتر / المقر': 'Center / Venue',
    'اليوم': 'Day',
    'الميعاد': 'Time',
    'الصف الدراسي': 'Grade',
    'وقت التسجيل': 'Record Time',
    'هاتف الطالب': 'Student Phone',
    'تواصل واتساب': 'WhatsApp Chat',
    'إجمالي الفيديوهات:': 'Total Videos:',
    'الامتحان': 'Exam',
    'المحافظة': 'Governorate',
    'النسبة المئوية': 'Percentage',
    'التقدير': 'Rating',
    'الهاتف': 'Phone',
    'مراسلة': 'Chat',
    'جميع الامتحانات': 'All Exams',
    'تصدير Excel': 'Export Excel',
    'الأسئلة الواردة:': 'Received Questions:',
    'رد عبر واتساب': 'Reply via WhatsApp',
    'طالب مسجل': 'Enrolled Student',
    'حاضر بالسناتر': 'Attended at Centers',
    'طالب مشاهد': 'Student Viewer',
    'طالب حاضر': 'Attended Student',
    'لا توجد بيانات': 'No data available',
    'لا توجد بيانات حضور مسجلة بالسناتر حالياً': 'No attendance records logged in centers yet',
    'لا يوجد طلاب مسجلين بعد': 'No students enrolled yet',
    'لا توجد تسجيلات حضور بعد': 'No attendance logs yet',
    'ممتاز': 'Excellent',
    'جيد جداً': 'Very Good',
    'جيد': 'Good',
    'مقبول': 'Pass',
    'راسب': 'Fail',
    'تهنئة واتساب': 'WhatsApp Greeting',
    'الرقم غير مسجل': 'Number not registered',
    'مؤخراً': 'Recently',
    'لا توجد نتائج مطابقة لبحثك.': 'No results matching your search.',
    'لا توجد أسئلة من الطلاب حالياً.': 'No student inquiries currently.',
    'لا توجد درجات امتحانات كافية بعد لإظهار لوحة الشرف.': 'No exam grades yet to display the honor board.',
    'لا توجد نتائج لتصديرها': 'No results to export',

    // ─ The main page (index.html)
    'المُعلمين المتميزين': 'Outstanding Teachers',
    'تعلم من أفضل الأساتذة المتخصصين لتصل لأعلى الدرجات': 'Learn from the best specialist teachers to reach top grades',
    'تصفح الجميع': 'Browse All',
    'الكورسات التعليمية المتاحة': 'Available Educational Courses',
    'عرض جميع الكورسات': 'View All Courses',
    'تواصل معنا: 01556448880': 'Contact us: 01556448880',
    'تابعنا على السوشيال ميديا': 'Follow us on social media',

    // ─ Mobile menu (Emoji + text)
    '🏠 الرئيسية': '🏠 Home',
    '📚 المواد الدراسية': '📚 Subjects',
    '🎥 الكورسات': '🎥 Courses',
    '📝 الامتحانات': '📝 Exams',
    '👤 البروفايل': '👤 Profile',
    '🚪 تسجيل خروج': '🚪 Log Out',
    '👑 صفحة الادمن': '👑 Admin Portal',
    '💰 الرصيد:': '💰 Balance:',

    // ─ Courses page (courses.html)
    'مكتبة الكورسات': 'Courses Library',
    'اختر كورسك وابدأ رحلة التعلم': 'Choose your course and start your learning journey',
    'فلتر المدرس:': 'Teacher Filter:',
    'الكل': 'All',
    'ابحث عن كورس...': 'Search for a course...',
    'لا توجد كورسات متاحة حالياً.': 'No courses available currently.',
    'لا توجد كورسات تطابق بحثك.': 'No courses match your search.',

    // ─ Profile page (profile.html)
    'ملف المستخدم': 'User Profile',
    'كارت الحضور (QR)': 'Attendance Card (QR)',
    'شحن كود سنتر': 'Recharge Center Code',
    'كورساتي': 'My Courses',
    'الفواتير': 'Invoices',
    'الاشتراكات': 'Subscriptions',
    'المعلومات الشخصية': 'Personal Information',
    'الاسم:': 'Name:',
    'الهاتف:': 'Phone:',
    'البريد:': 'Email:',
    'الصف الدراسي:': 'Grade:',
    'كارت الحضور الذكي (QR Code)': 'Smart Attendance Card (QR Code)',
    'باركود الطالب الرسمي': 'Official Student Barcode',
    'مخصص لحضور السنتر': 'Dedicated for Center Attendance',
    'كارت الطالب لتسجيل الحضور وتفعيل الحصص': 'Student Card for Attendance & Lesson Activation',
    'كود البريد:': 'QR Code:',
    'جاري توليد الرمز...': 'Generating code...',
    'تنزيل كارت QR (حفظ الصورة)': 'Download QR Card (Save Image)',
    'عرض مكبر للشاشة': 'Full Screen View',
    'إحصائيات التعلم': 'Learning Statistics',
    'فيديو تمت مشاهدته': 'Video Watched',
    'امتحان مكتمل': 'Exam Completed',
    'متوسط النتائج': 'Average Results',
    'المدرسين المتابعين': 'Followed Teachers',
    'لا تتابع أي مدرس حالياً.': 'You are not following any teacher currently.',
    'شحن كود السنتر': 'Recharge Center Code',
    'أدخل الكود المكون من 12 رقم': 'Enter the 12-digit code',
    'تحقق': 'Verify',
    'مكتبة كورساتي': 'My Courses Library',
    'كل المواد': 'All Subjects',
    'كل المدرسين': 'All Teachers',
    'لا توجد كورسات مشتراة حالياً.': 'No purchased courses currently.',
    'سجل الفواتير': 'Invoices Record',
    'التاريخ': 'Date',
    'البيان': 'Description',
    'المبلغ': 'Amount',
    'الحالة': 'Status',
    'لا يوجد سجلات': 'No records',
    'الاشتراكات النشطة': 'Active Subscriptions',
    'لا يوجد اشتراكات شهرية حالياً.': 'No monthly subscriptions currently.',
    '📊 نتائج الاختبارات المنجزة': '📊 Completed Exam Results',
    'كل المواد الدراسية': 'All Subjects',
    'كل المعلمين': 'All Teachers',
    'لا توجد نتائج امتحانات متطابقة مع التصفية الحالية': 'No exam results match the current filter',
    'اسم الامتحان': 'Exam Name',
    'الدرجة الكلية': 'Total Score',
    'حالة التصحيح': 'Grading Status',
    'تاريخ حل الامتحان': 'Exam Date',
    'طالب EDGE Academy': 'EDGE Academy Student',

    // ─ Teachers page (teachers.html)
    'جميع معلمي منصة EDGE Academy': 'All EDGE Academy Teachers',
    'جاري تحميل المعلمين...': 'Loading teachers...',
    'جاري تحميل المحاضرات المخصصة لمرحلتك...': 'Loading lectures tailored to your level...',
    'المحاضرات المتاحة لك مع هذا المعلم': 'Available Lectures with this Teacher',
    'لا يوجد معلمون مضافون حالياً.': 'No teachers added currently.',
    'تصفح الكورسات والبروفايل': 'Browse Courses & Profile',
    'متابعة': 'Follow',
    'متابعة المعلم': 'Follow Teacher',
    'إلغاء المتابعة': 'Unfollow',

    // ─ Common UI
    'جاري التحميل...': 'Loading...',
    'حدث خطأ في الاتصال بالخادم.': 'Server connection error.',
    'تأكيد': 'Confirm',
    'إلغاء': 'Cancel',
    'حفظ': 'Save',
    'تم': 'Done',
    'نعم': 'Yes',
    // ─ Subjects page (subjects.html)
    'المواد الدراسية ونخبة المعلمين': 'Subjects & Top Teachers',
    'اختر المادة لعرض المعلمين المتخصصين فيها، أو تصفح جميع المواد ومدرسيها مصنفين لكل مرحلة': 'Select a subject to view its specialist teachers, or browse all subjects and their teachers sorted by level',
    'المادة الدراسية:': 'Subject:',
    'جميع المواد': 'All Subjects',
    'لا': 'No',

    'جميع الحقوق محفوظة. تطوير': 'All rights reserved. Developed by',
    'جميع الحقوق محفوظة': 'All rights reserved',
    ' صفحة الادمن': ' Admin Portal'

};

const platformPlaceholders = {

    "بحث باسم الطالب أو الهاتف...": "Search by student name or phone...",

    'ابحث باسم الطالب أو السنتر...': 'Search by student name or center...',
    'ابحث باسم الفيديو أو الحصة...': 'Search by lesson or video title...',
    'ابحث باسم الطالب أو رقم الهاتف...': 'Search by student name or phone...',
    'ابحث في أسئلة الطلاب...': 'Search student questions...',
    'رقم الهاتف': 'Phone number', 'كلمة السر': 'Password', 'مثال: زياد': 'Example: Zeyad',
    'مثال: أشرف': 'Example: Ashraf', 'ادخل رقم الهاتف': 'Enter phone number',
    'ادخل رقم هاتف ولي الأمر': 'Enter parent phone number', 'ادخل الرقم القومي المكون من 14 رقم': 'Enter 14-digit National ID',
    'اختر محافظتك': 'Choose your governorate', 'اختر الصف الدراسي': 'Choose your grade',
    'اختر الشعبة': 'Choose your track', 'اختر اللغة الثانية': 'Choose a second language',
    'مثال: ziyad.ashraf': 'Example: ziyad.ashraf', 'أدخل كلمة المرور قوية': 'Enter a strong password',
    'أدخل الكود المكون من 12 رقم': 'Enter the 12-digit code',
    'ابحث عن كورس...': 'Search for a course...',
    'أعد إدخال كلمة المرور': 'Re-enter your password'
};

const GLOBE_SVG_ICON = '<svg class="lang-globe-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>';

function setPlatformLanguage(language) {
    const isEnglish = language === 'en';
    localStorage.setItem('platformLanguage', isEnglish ? 'en' : 'ar');
    document.documentElement.lang = isEnglish ? 'en' : 'ar';
    document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
    document.documentElement.setAttribute('dir', isEnglish ? 'ltr' : 'rtl');
    document.body?.classList.toggle('lang-en', isEnglish);

    // تحديث عناوين الصفحات
    if (document.title.includes('حساب جديد') || document.title.includes('New Account')) {
        document.title = isEnglish ? 'New Account | EDGE Academy' : 'حساب جديد | EDGE Academy';
    } else if (document.title.includes('تسجيل الدخول') || document.title.includes('Log In')) {
        document.title = isEnglish ? 'Log In | EDGE Academy' : 'تسجيل الدخول | EDGE Academy';
    }

    // استبدال نصوص العقد النصية
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            return node.parentElement?.closest('script, style, select, pre, code') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
    });

    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach(node => {
        if (!Object.prototype.hasOwnProperty.call(node, '__arabicText')) node.__arabicText = node.nodeValue;
        const original = node.__arabicText;
        const trimmed = original.trim();
        if (!isEnglish) {
            node.nodeValue = original;
            return;
        }
        // Direct match first
        let replacement = platformTranslations[trimmed];
        if (replacement) {
            node.nodeValue = original.replace(trimmed, replacement);
            return;
        }
        // Handle emoji+Arabic text combinations (e.g. '🏠 الرئيسية')
        const emojiMatch = trimmed.match(/^((?:[^\u0600-\u06FF])*)([\u0600-\u06FF][\s\S]*)$/u);
        if (emojiMatch) {
            const emojiPart = emojiMatch[1];
            const arabicPart = emojiMatch[2].trim();
            const arabicReplacement = platformTranslations[arabicPart];
            if (arabicReplacement) {
                node.nodeValue = original.replace(trimmed, emojiPart + arabicReplacement);
            }
        }
    });

    // تحديث خيارات الـ select
    document.querySelectorAll('select option').forEach(option => {
        if (!option.dataset.arText) option.dataset.arText = option.textContent;
        const trimmed = option.dataset.arText.trim();
        option.textContent = isEnglish ? (platformTranslations[trimmed] || option.dataset.arText) : option.dataset.arText;
    });

    // تحديث الـ placeholders
    document.querySelectorAll('[placeholder]').forEach(input => {
        if (!input.dataset.arPlaceholder) input.dataset.arPlaceholder = input.getAttribute('placeholder') || '';
        const trimmed = input.dataset.arPlaceholder.trim();
        input.placeholder = isEnglish ? (platformPlaceholders[trimmed] || platformTranslations[trimmed] || trimmed) : trimmed;
    });

    // تحديث أزرار تبديل اللغة (تطابق الصورة 3)
    document.querySelectorAll('.language-switcher').forEach(button => {
        button.innerHTML = isEnglish ? `<span>عربي</span>${GLOBE_SVG_ICON}` : `<span>EN</span>${GLOBE_SVG_ICON}`;
        button.setAttribute('aria-label', isEnglish ? 'تبديل إلى العربية' : 'Switch to English');
        button.title = button.getAttribute('aria-label');
    });

    // تحديث عنوان خطوة التسجيل الحالية إذا وجدت
    const progressTitle = document.getElementById('register-step-title');
    if (progressTitle && typeof currentStep !== 'undefined') {
        const stepNames = isEnglish ? ['Step 1', 'Step 2', 'Step 3'] : ['الخطوة الأولى', 'الخطوة الثانية', 'الخطوة الثالثة'];
        progressTitle.textContent = stepNames[currentStep - 1] || (isEnglish ? 'Create Account' : 'إنشاء الحساب');
    }

    window.dispatchEvent(new CustomEvent('platformLanguageChanged', { detail: { language: isEnglish ? 'en' : 'ar', dir: isEnglish ? 'ltr' : 'rtl' } }));
}

function initLanguageSwitcher() {
    const headerRight = document.querySelector('header .header-right');
    const headerBrand = document.querySelector('header .header-brand');
    const fallbackHost = document.querySelector('.platform-header-inner') || document.querySelector('.watch-topbar-actions') || document.querySelector('.masar-nav-actions') || document.querySelector('header .header-left');

    let button = document.querySelector('.language-switcher');
    if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'language-switcher';
        button.setAttribute('aria-label', 'تبديل اللغة');
        button.title = 'Switch Language';
        if (headerRight) {
            headerRight.appendChild(button);
        } else if (headerBrand) {
            headerBrand.insertAdjacentElement('afterend', button);
        } else if (fallbackHost) {
            fallbackHost.insertBefore(button, fallbackHost.querySelector('.theme-capsule') || fallbackHost.firstChild);
        }
    } else {
        const parent = button.parentElement;
        if (parent && parent.classList.contains('header-left')) {
            if (headerRight) {
                headerRight.appendChild(button);
            } else if (headerBrand) {
                headerBrand.insertAdjacentElement('afterend', button);
            }
        }
    }

    document.querySelectorAll('.language-switcher').forEach(button => {
        if (!button.dataset.langBound) {
            button.dataset.langBound = 'true';
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const currentLang = localStorage.getItem('platformLanguage') || 'ar';
                setPlatformLanguage(currentLang === 'en' ? 'ar' : 'en');
            });
        }
    });

    setPlatformLanguage(localStorage.getItem('platformLanguage') || 'ar');
}

window.addEventListener('keydown', (e) => {

    if (e.key !== 'Escape') return;

    const mobileMenu = document.getElementById('mobileNavMenu');
    const menuButton = document.querySelector('.hamburger-btn');
    const icon = menuButton?.querySelector('i');

    if (mobileMenu) mobileMenu.classList.remove('active');
    document.querySelectorAll('.hamburger-btn, .mobile-more-button').forEach(button => button.setAttribute('aria-expanded', 'false'));
    if (icon) icon.className = 'fas fa-bars';

});

window.addEventListener('click', (e) => {

    if (!e.target.closest('#userDropdownArea')) {

        const userMenu = document.getElementById('userMenu');

        if (userMenu) userMenu.classList.remove('show');

    }

    if (!e.target.closest('.hamburger-btn') && !e.target.closest('.mobile-more-button') && !e.target.closest('#mobileNavMenu')) {

        const mobileMenu = document.getElementById('mobileNavMenu');

        if (mobileMenu) {

            mobileMenu.classList.remove('active');

            const menuButton = document.querySelector('.hamburger-btn');

            document.querySelectorAll('.hamburger-btn, .mobile-more-button').forEach(button => button.setAttribute('aria-expanded', 'false'));

            const icon = document.querySelector('.hamburger-btn i');

            if (icon) icon.className = 'fas fa-bars';

        }

    }

});

// =========================================================
// Student Navbar Notifications (subscriptions, exams, wallet)
// =========================================================
(() => {
    let _lastNotifItems = [];
    let _notifLoadedForUser = '';
    let _notifInFlight = false;

    function seenKey(userId) {
        return `edge_notif_seen_${userId}`;
    }

    function getSeenIds(userId) {
        try {
            const raw = JSON.parse(localStorage.getItem(seenKey(userId)) || '[]');
            return new Set(Array.isArray(raw) ? raw : []);
        } catch (_) {
            return new Set();
        }
    }

    function saveSeenIds(userId, items) {
        try {
            const ids = items.map(item => item.id);
            localStorage.setItem(seenKey(userId), JSON.stringify(ids));
        } catch (_) {}
    }

    function renderNotifications(userId, items) {
        const list = document.getElementById('navbarNotifList');
        const badge = document.getElementById('navbarNotifBadge');
        if (!list) return;
        const seen = getSeenIds(userId);
        const unreadCount = items.filter(item => !seen.has(item.id)).length;
        if (badge) {
            badge.textContent = unreadCount > 9 ? '9+' : String(unreadCount);
            badge.hidden = unreadCount === 0;
        }
        if (!items.length) {
            list.innerHTML = '<div class="navbar-notif-empty"><i class="fas fa-bell-slash" aria-hidden="true" style="display:block;font-size:1.4rem;margin-bottom:6px;opacity:.6;"></i>لا توجد إشعارات جديدة حالياً.</div>';
            return;
        }
        list.innerHTML = items.map(item => {
            const isUnread = !seen.has(item.id);
            return `
                <a class="navbar-notif-item${isUnread ? ' unread' : ''}" href="${escapeCardHtml(item.href || 'profile')}">
                    <span class="navbar-notif-icon navbar-notif-icon--${escapeCardHtml(item.kind || 'sub')}">
                        <i class="fas ${escapeCardHtml(item.icon || 'fa-bell')}" aria-hidden="true"></i>
                    </span>
                    <span class="navbar-notif-body">
                        <strong>${escapeCardHtml(item.title)}</strong>
                        <span>${escapeCardHtml(item.text)}</span>
                    </span>
                </a>
            `;
        }).join('');
    }

    async function fetchJsonSafe(url) {
        try {
            const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
            const headers = token ? { Authorization: `Bearer ${token}` } : {};
            const res = await fetch(url, { credentials: 'include', headers, cache: 'no-store' });
            if (!res.ok) return null;
            return await res.json();
        } catch (_) {
            return null;
        }
    }

    window.refreshStudentNotifications = async function (currentUser, force = false) {
        const userId = String(currentUser?._id || '');
        if (!userId || currentUser?.role !== 'student') return;
        if (_notifInFlight) return;
        if (!force && _notifLoadedForUser === userId && _lastNotifItems.length) {
            renderNotifications(userId, _lastNotifItems);
            return;
        }
        _notifInFlight = true;
        try {
            const apiBase = typeof API_URL !== 'undefined' ? API_URL : '';
            const [resultsData, examsData, walletData] = await Promise.all([
                fetchJsonSafe(`${apiBase}/api/exams/student/${encodeURIComponent(userId)}/results`),
                fetchJsonSafe(`${apiBase}/api/exams`),
                fetchJsonSafe(`${apiBase}/api/wallet/deposits`)
            ]);

            const items = [];
            const subsCourses = Array.isArray(currentUser.subscribedCourses) ? currentUser.subscribedCourses : [];
            const subsVideos = Array.isArray(currentUser.subscribedVideos) ? currentUser.subscribedVideos : [];
            const totalSubs = subsCourses.length + subsVideos.length;

            if (totalSubs > 0) {
                items.push({
                    id: `subs:${totalSubs}`,
                    kind: 'sub',
                    icon: 'fa-graduation-cap',
                    title: 'اشتراكاتك النشطة',
                    text: `لديك ${subsCourses.length} كورس و${subsVideos.length} محاضرة مفعّلة على حسابك.`,
                    href: 'profile?tab=my-courses'
                });
            }

            const results = Array.isArray(resultsData?.results) ? resultsData.results : [];
            const completedExamIds = new Set(results.map(r => String(r.examId || '')));
            results.slice(0, 3).forEach(r => {
                const pendingEssay = r.isGraded === false;
                items.push({
                    id: `exam-res:${r.examId}:${r.percentage ?? 0}:${pendingEssay ? 'p' : 'g'}`,
                    kind: 'exam',
                    icon: pendingEssay ? 'fa-hourglass-half' : 'fa-award',
                    title: pendingEssay ? `امتحان قيد التصحيح: ${r.examTitle || 'امتحان'}` : `نتيجة ${r.examTitle || 'امتحان'}`,
                    text: pendingEssay ? 'بانتظار مراجعة الأسئلة المقالية من المدرس.' : `حصلت على ${Math.round(Number(r.percentage) || 0)}%.`,
                    href: 'exams'
                });
            });

            const allExams = Array.isArray(examsData?.exams) ? examsData.exams : [];
            const openExams = allExams.filter(ex => ex && ex.isActive !== false && !completedExamIds.has(String(ex._id)));
            if (openExams.length > 0) {
                items.push({
                    id: `open-exams:${openExams.length}:${openExams[0]._id}`,
                    kind: 'exam',
                    icon: 'fa-file-signature',
                    title: `${openExams.length} امتحان متاح لك الآن`,
                    text: `أحدثها: ${openExams[0].title || 'امتحان جديد'} — ابدأه الآن!`,
                    href: 'exams'
                });
            }

            const deposits = Array.isArray(walletData?.deposits) ? walletData.deposits : [];
            deposits.slice(0, 3).forEach(d => {
                const statusMap = {
                    approved: { label: 'تم اعتماد شحن المحفظة', icon: 'fa-circle-check', kind: 'sub' },
                    rejected: { label: 'تم رفض طلب شحن المحفظة', icon: 'fa-circle-xmark', kind: 'alert' },
                    pending: { label: 'طلب شحن قيد المراجعة', icon: 'fa-clock', kind: 'wallet' }
                };
                const meta = statusMap[d.status] || statusMap.pending;
                items.push({
                    id: `wallet:${d.id}:${d.status}`,
                    kind: meta.kind,
                    icon: meta.icon,
                    title: meta.label,
                    text: `مبلغ ${Number(d.amount || 0).toLocaleString('ar-EG')} ج.م${d.status === 'rejected' && d.adminNote ? ` — ${d.adminNote}` : ''}`,
                    href: 'profile?tab=wallet'
                });
            });

            if (!items.length) {
                items.push({
                    id: `welcome:${userId}`,
                    kind: 'sub',
                    icon: 'fa-sparkles',
                    title: 'أهلاً بك في EDGE Academy',
                    text: 'تصفّح الكورسات والامتحانات المتاحة وابدأ رحلتك التعليمية الآن.',
                    href: 'courses'
                });
            }

            _lastNotifItems = items;
            _notifLoadedForUser = userId;
            renderNotifications(userId, items);
        } finally {
            _notifInFlight = false;
        }
    };

    window.initStudentNotificationsBell = function () {
        const btn = document.getElementById('navbarNotifBtn');
        const panel = document.getElementById('navbarNotifPanel');
        const markRead = document.getElementById('navbarNotifMarkRead');
        if (!btn || !panel || btn.dataset.bound === '1') return;
        btn.dataset.bound = '1';

        const closePanel = () => {
            panel.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
        };

        btn.addEventListener('click', event => {
            event.stopPropagation();
            const willOpen = !panel.classList.contains('open');
            panel.classList.toggle('open', willOpen);
            btn.setAttribute('aria-expanded', String(willOpen));
            if (willOpen) {
                const user = typeof getStoredCurrentUser === 'function' ? getStoredCurrentUser() : null;
                if (user?._id) {
                    window.refreshStudentNotifications(user, true);
                }
            }
        });

        markRead?.addEventListener('click', event => {
            event.stopPropagation();
            const user = typeof getStoredCurrentUser === 'function' ? getStoredCurrentUser() : null;
            if (user?._id && _lastNotifItems.length) {
                saveSeenIds(String(user._id), _lastNotifItems);
                renderNotifications(String(user._id), _lastNotifItems);
            }
        });

        document.addEventListener('click', event => {
            if (!event.target.closest('#navbarNotifWrap')) closePanel();
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') closePanel();
        });
    };
})();

// =========================================================
// Global Navbar Search (next to logo)
// =========================================================
(function initGlobalNavbarSearch() {
    let _searchCache = null;
    let _searchPromise = null;

    function esc(value) {
        if (typeof escapeCardHtml === 'function') return escapeCardHtml(value);
        return String(value ?? '').replace(/[&<>"']/g, ch => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[ch]);
    }

    async function ensureSearchIndex() {
        if (_searchCache) return _searchCache;
        if (_searchPromise) return _searchPromise;
        const base = typeof API_URL !== 'undefined' ? API_URL : '';
        _searchPromise = Promise.allSettled([
            fetch(`${base}/api/courses`, { credentials: 'include' }).then(r => r.ok ? r.json() : null),
            fetch(`${base}/api/teachers`, { credentials: 'include' }).then(r => r.ok ? r.json() : null),
            fetch(`${base}/api/videos`, { credentials: 'include' }).then(r => r.ok ? r.json() : null)
        ]).then(([cRes, tRes, vRes]) => {
            const cData = cRes.status === 'fulfilled' ? cRes.value : null;
            const tData = tRes.status === 'fulfilled' ? tRes.value : null;
            const vData = vRes.status === 'fulfilled' ? vRes.value : null;
            _searchCache = {
                courses: Array.isArray(cData?.courses) ? cData.courses : (Array.isArray(cData) ? cData : []),
                teachers: Array.isArray(tData?.teachers) ? tData.teachers : (Array.isArray(tData) ? tData : []),
                videos: Array.isArray(vData?.videos) ? vData.videos : (Array.isArray(vData) ? vData : [])
            };
            return _searchCache;
        }).catch(() => ({ courses: [], teachers: [], videos: [] }));
        return _searchPromise;
    }

    function filterByAudienceAndGrade(items, user, grade) {
        return items.filter(item => {
            if (typeof isAudienceVisibleToUser === 'function' && !isAudienceVisibleToUser(item, user)) return false;
            if (grade && Array.isArray(item.grades) && item.grades.length > 0) {
                const normalized = item.grades.map(g => String(g).trim());
                if (!normalized.includes(grade)) return false;
            }
            return true;
        });
    }

    function mountSearch() {
        if (document.body.classList.contains('auth-body')) return;
        const headerRight = document.querySelector('body > header .header-right');
        if (!headerRight || document.getElementById('navbarSearchWrap')) return;

        const wrap = document.createElement('div');
        wrap.id = 'navbarSearchWrap';
        wrap.className = 'navbar-search-wrap';
        wrap.innerHTML = `
            <div class="navbar-search-box" role="search">
                <i class="fas fa-search navbar-search-icon" aria-hidden="true"></i>
                <input type="search" id="navbarSearchInput" class="navbar-search-input" placeholder="ابحث عن كورس أو معلم..." autocomplete="off" aria-label="بحث في المنصة" aria-expanded="false" aria-controls="navbarSearchResults">
                <button type="button" class="navbar-search-close" id="navbarSearchClose" aria-label="إغلاق البحث"><i class="fas fa-times" aria-hidden="true"></i></button>
            </div>
            <div id="navbarSearchResults" class="navbar-search-results" role="listbox" aria-label="نتائج البحث"></div>
        `;

        const brand = headerRight.querySelector('.header-brand');
        if (brand && brand.nextSibling) {
            headerRight.insertBefore(wrap, brand.nextSibling);
        } else {
            headerRight.appendChild(wrap);
        }

        // Mobile search toggle button inside header-left (shown only <= 768px)
        const headerLeft = document.querySelector('body > header .header-left');
        let toggleBtn = document.getElementById('navbarSearchToggle');
        if (headerLeft && !toggleBtn) {
            toggleBtn = document.createElement('button');
            toggleBtn.type = 'button';
            toggleBtn.id = 'navbarSearchToggle';
            toggleBtn.className = 'navbar-search-toggle';
            toggleBtn.setAttribute('aria-label', 'بحث');
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.setAttribute('aria-controls', 'navbarSearchWrap');
            toggleBtn.innerHTML = '<i class="fas fa-search" aria-hidden="true"></i>';
            headerLeft.insertBefore(toggleBtn, headerLeft.firstChild);
        }

        const input = wrap.querySelector('#navbarSearchInput');
        const resultsEl = wrap.querySelector('#navbarSearchResults');
        const closeBtn = wrap.querySelector('#navbarSearchClose');
        let debounceTimer = null;

        const close = (hideMobileBar = false) => {
            resultsEl.classList.remove('open');
            input.setAttribute('aria-expanded', 'false');
            if (hideMobileBar) {
                document.body.classList.remove('mobile-search-open');
                toggleBtn?.setAttribute('aria-expanded', 'false');
            }
        };

        toggleBtn?.addEventListener('click', event => {
            event.stopPropagation();
            const willOpen = !document.body.classList.contains('mobile-search-open');
            document.body.classList.toggle('mobile-search-open', willOpen);
            toggleBtn.setAttribute('aria-expanded', String(willOpen));
            if (willOpen) {
                setTimeout(() => input.focus(), 60);
            } else {
                close(false);
            }
        });

        closeBtn?.addEventListener('click', event => {
            event.stopPropagation();
            input.value = '';
            resultsEl.innerHTML = '';
            close(true);
        });

        const renderResults = (query, items) => {
            if (!query) {
                close();
                resultsEl.innerHTML = '';
                return;
            }
            if (!items.length) {
                resultsEl.innerHTML = `<div class="navbar-search-empty">لا توجد نتائج مطابقة لـ "${esc(query)}"</div>`;
                resultsEl.classList.add('open');
                input.setAttribute('aria-expanded', 'true');
                return;
            }
            resultsEl.innerHTML = items.slice(0, 8).map(item => `
                <a class="navbar-search-item" href="${esc(item.href)}" role="option">
                    <span class="navbar-search-item-icon navbar-search-item-icon--${esc(item.type)}"><i class="fas ${esc(item.icon)}" aria-hidden="true"></i></span>
                    <span class="navbar-search-item-body">
                        <strong>${esc(item.title)}</strong>
                        <small>${esc(item.meta)}</small>
                    </span>
                </a>
            `).join('');
            resultsEl.classList.add('open');
            input.setAttribute('aria-expanded', 'true');
        };

        const runSearch = async () => {
            const q = input.value.trim();
            if (!q) {
                close();
                return;
            }
            const lower = q.toLocaleLowerCase();
            const user = typeof getStoredCurrentUser === 'function' ? getStoredCurrentUser() : null;
            const grade = typeof getCatalogueGrade === 'function' ? getCatalogueGrade(user) : null;
            const index = await ensureSearchIndex();

            const results = [];
            filterByAudienceAndGrade(index.courses, user, grade).forEach(course => {
                const title = String(course.title || '').trim();
                const subject = String(course.subject || '').trim();
                const teacher = String(course.teacherName || '').trim();
                if (title.toLocaleLowerCase().includes(lower) || subject.toLocaleLowerCase().includes(lower) || teacher.toLocaleLowerCase().includes(lower)) {
                    results.push({
                        type: 'course',
                        icon: 'fa-book-open',
                        title: title || 'كورس',
                        meta: ['كورس', subject, teacher].filter(Boolean).join(' · '),
                        href: `course-view?id=${encodeURIComponent(course._id)}`
                    });
                }
            });

            filterByAudienceAndGrade(index.teachers, user, grade).forEach(t => {
                const name = String(t.name || '').trim();
                const subject = String(t.subject || '').trim();
                if (name.toLocaleLowerCase().includes(lower) || subject.toLocaleLowerCase().includes(lower)) {
                    results.push({
                        type: 'teacher',
                        icon: 'fa-chalkboard-user',
                        title: name || 'معلم',
                        meta: ['معلم', subject].filter(Boolean).join(' · '),
                        href: `teacher-profile?id=${encodeURIComponent(t._id)}`
                    });
                }
            });

            filterByAudienceAndGrade(index.videos, user, grade).forEach(v => {
                const title = String(v.title || '').trim();
                const subject = String(v.subject || '').trim();
                if (title.toLocaleLowerCase().includes(lower) || subject.toLocaleLowerCase().includes(lower)) {
                    results.push({
                        type: 'video',
                        icon: 'fa-circle-play',
                        title: title || 'محاضرة',
                        meta: ['محاضرة', subject].filter(Boolean).join(' · '),
                        href: `watch?id=${encodeURIComponent(v._id)}`
                    });
                }
            });

            if (input.value.trim() === q) {
                renderResults(q, results);
            }
        };

        input.addEventListener('focus', () => {
            ensureSearchIndex();
            if (input.value.trim()) runSearch();
        });

        input.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(runSearch, 180);
        });

        input.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                close(true);
                input.blur();
            } else if (event.key === 'Enter') {
                const first = resultsEl.querySelector('.navbar-search-item');
                if (first) {
                    event.preventDefault();
                    window.location.href = first.getAttribute('href');
                }
            }
        });

        document.addEventListener('click', event => {
            if (!event.target.closest('#navbarSearchWrap') && !event.target.closest('#navbarSearchToggle')) {
                close(true);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountSearch);
    } else {
        mountSearch();
    }
})();

// =========================================================
// Home Hero Banners Slider (rich teacher & platform ads)
// =========================================================
(function initHomeHeroBanners() {
    function esc(value) {
        if (typeof escapeCardHtml === 'function') return escapeCardHtml(value);
        return String(value ?? '').replace(/[&<>"']/g, ch => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[ch]);
    }

    function safeBannerHref(raw) {
        const value = String(raw || '').trim();
        if (!value) return '';
        if (/^(https?:\/\/|\/|[a-z0-9_-]+(?:\?[^#\s]*)?(?:#[^\s]*)?$)/i.test(value)) return value;
        return '';
    }

    function normalizeMediaUrl(raw, fallback) {
        if (!raw) return fallback;
        return /^(https?:|data:|\/)/i.test(raw) ? raw : `/${String(raw).replace(/^\.?\//, '')}`;
    }

    function findMatchingTeacher(banner, teacherList) {
        if (!Array.isArray(teacherList)) return null;
        const id = String(banner?.teacherId || '').trim();
        if (id) {
            const byId = teacherList.find(t => String(t?._id) === id);
            if (byId) return byId;
        }
        const name = String(banner?.teacherName || '').trim().toLocaleLowerCase();
        if (!name) return null;
        return teacherList.find(t => String(t?.name || '').trim().toLocaleLowerCase() === name)
            || teacherList.find(t => String(t?.name || '').trim().toLocaleLowerCase().includes(name))
            || null;
    }

    async function load() {
        const section = document.getElementById('homeHeroBannersSection');
        const track = document.getElementById('homeHeroBannersTrack');
        const detailsCard = document.getElementById('homeBannerDetailsCard');
        const dotsWrap = document.getElementById('homeHeroBannersDots');
        const prevBtn = document.getElementById('homeBannerPrev');
        const nextBtn = document.getElementById('homeBannerNext');
        if (!section || !track) return;

        const base = typeof API_URL !== 'undefined' ? API_URL : '';
        try {
            const [bRes, tRes] = await Promise.allSettled([
                fetch(`${base}/api/banners`, { cache: 'no-store' }).then(r => r.ok ? r.json() : null),
                fetch(`${base}/api/teachers`, { cache: 'no-store' }).then(r => r.ok ? r.json() : null)
            ]);
            const data = bRes.status === 'fulfilled' ? bRes.value : null;
            const tData = tRes.status === 'fulfilled' ? tRes.value : null;
            const teacherList = Array.isArray(tData) ? tData : (Array.isArray(tData?.teachers) ? tData.teachers : []);
            const allBanners = (data?.success && Array.isArray(data.banners)) ? data.banners : [];

            // Filter banners by student's grade when logged in as a student.
            // Guests (not logged in) and staff (admin/teacher/assistant) see all banners.
            const viewer = typeof getStoredCurrentUser === 'function' ? getStoredCurrentUser() : null;
            const isStudentViewer = Boolean(viewer && viewer.role === 'student' && !viewer.isTeacherAccount && !viewer.teacherId);
            const studentGradeKey = isStudentViewer
                ? (viewer.educationType === 'university' ? 'جامعي' : String(viewer.grade || '').trim())
                : '';

            const banners = allBanners.filter(b => {
                if (!isStudentViewer || !studentGradeKey) return true;
                const bGrades = Array.isArray(b.grades) && b.grades.length
                    ? b.grades.map(g => String(g || '').trim()).filter(Boolean)
                    : (b.grade ? String(b.grade).split('·').map(g => g.trim()).filter(Boolean) : []);
                // Banners with no specific grades selected are shown to everyone.
                if (!bGrades.length) return true;
                return bGrades.some(g => g === studentGradeKey || g.includes(studentGradeKey) || studentGradeKey.includes(g));
            });

            if (!banners.length) {
                section.hidden = true;
                return;
            }

            track.innerHTML = banners.map((b, i) => {
                const imgSrc = normalizeMediaUrl(b.imagePath, '/imges/edge-banner.webp');
                const href = safeBannerHref(b.link);
                const imgTag = `<img class="home-banner-img" src="${esc(imgSrc)}" alt="${esc(b.title || 'إعلان')}" loading="${i === 0 ? 'eager' : 'lazy'}">`;
                return `
                    <div class="home-banner-slide${i === 0 ? ' active' : ''}" data-slide-index="${i}">
                        ${href ? `<a href="${esc(href)}" class="home-banner-img-link" aria-label="${esc(b.title || 'عرض الإعلان')}">${imgTag}</a>` : imgTag}
                    </div>
                `;
            }).join('');

            const renderDetails = (idx) => {
                if (!detailsCard) return;
                const b = banners[idx] || banners[0];
                const teacher = findMatchingTeacher(b, teacherList);
                const teacherHref = teacher?._id ? `teacher-profile?id=${encodeURIComponent(teacher._id)}` : '';
                const teacherImg = normalizeMediaUrl(teacher?.imagePath, '/imges/man.webp');
                const teacherDisplayName = b.teacherName || teacher?.name || '';
                const href = safeBannerHref(b.link) || teacherHref;
                const ctaLabel = b.ctaText || (teacherDisplayName ? 'عرض المدرس والكورسات' : 'اكتشف التفاصيل');

                const gradeChips = (Array.isArray(b.grades) && b.grades.length ? b.grades : (b.grade ? [b.grade] : []))
                    .map(g => `<span class="home-banner-chip"><i class="fas fa-graduation-cap" aria-hidden="true"></i> ${esc(g)}</span>`)
                    .join('');

                detailsCard.innerHTML = `
                    <div class="home-banner-details-top">
                        <div class="home-banner-meta">
                            <span class="home-banner-badge">${esc(b.badge || 'إعلان مميز')}</span>
                            ${gradeChips}
                        </div>
                        <span class="home-banner-counter">${idx + 1} / ${banners.length}</span>
                    </div>

                    <h3 class="home-banner-title">${esc(b.title || 'إعلان جديد من EDGE Academy')}</h3>
                    <p class="home-banner-subtitle">${esc(b.subtitle || 'استكشف تفاصيل الإعلان وتابع أحدث المحاضرات والمراجعات المتاحة لك الآن على المنصة.')}</p>

                    ${teacherDisplayName ? `
                        <${teacherHref ? `a href="${esc(teacherHref)}"` : 'div'} class="home-banner-teacher-card">
                            <img src="${esc(teacherImg)}" alt="${esc(teacherDisplayName)}" onerror="this.src='/imges/man.webp'">
                            <div class="home-banner-teacher-info">
                                <small>مقدّم الإعلان</small>
                                <strong>${esc(teacherDisplayName)}</strong>
                                ${(b.teacherSubject || teacher?.subject) ? `<span>${esc(b.teacherSubject || teacher.subject)}</span>` : ''}
                            </div>
                            ${teacherHref ? '<i class="fas fa-arrow-left" aria-hidden="true"></i>' : ''}
                        </${teacherHref ? 'a' : 'div'}>
                    ` : ''}

                    <div class="home-banner-details-actions">
                        ${href ? `<a class="edge-button edge-button--primary btn-fill home-banner-cta" href="${esc(href)}">${esc(ctaLabel)} <i class="fas fa-arrow-left" aria-hidden="true"></i></a>` : '<a class="edge-button edge-button--primary btn-fill home-banner-cta" href="courses">تصفح الكورسات <i class="fas fa-arrow-left" aria-hidden="true"></i></a>'}
                    </div>
                `;
            };

            section.hidden = false;

            const slides = Array.from(track.querySelectorAll('.home-banner-slide'));
            let current = 0;
            let timer = null;

            const show = idx => {
                current = (idx + slides.length) % slides.length;
                slides.forEach((s, i) => s.classList.toggle('active', i === current));
                dotsWrap?.querySelectorAll('button').forEach((d, i) => d.classList.toggle('active', i === current));
                renderDetails(current);
            };

            renderDetails(0);

            if (slides.length <= 1) {
                if (prevBtn) prevBtn.hidden = true;
                if (nextBtn) nextBtn.hidden = true;
                if (dotsWrap) dotsWrap.hidden = true;
                return;
            }

            if (prevBtn) prevBtn.hidden = false;
            if (nextBtn) nextBtn.hidden = false;
            if (dotsWrap) {
                dotsWrap.hidden = false;
                dotsWrap.innerHTML = slides.map((_, i) =>
                    `<button type="button" class="${i === 0 ? 'active' : ''}" aria-label="الإعلان ${i + 1}"></button>`
                ).join('');
                dotsWrap.querySelectorAll('button').forEach((dot, i) => {
                    dot.addEventListener('click', () => show(i));
                });
            }

            prevBtn?.addEventListener('click', () => show(current - 1));
            nextBtn?.addEventListener('click', () => show(current + 1));

            const startAuto = () => {
                clearInterval(timer);
                timer = setInterval(() => show(current + 1), 6500);
            };
            section.addEventListener('mouseenter', () => clearInterval(timer));
            section.addEventListener('mouseleave', startAuto);
            startAuto();
        } catch (_) {
            section.hidden = true;
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', load);
    } else {
        load();
    }
})();




