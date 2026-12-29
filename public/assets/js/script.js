/**

 * EDGE Academy - Core Client Script

 * Optimized & Refactored version

 */

// Load the persisted visual identity on every page that uses the shared script.
(function loadSiteAppearance() {
    if (document.querySelector('script[data-edge-site-appearance]')) return;
    const loader = document.createElement('script');
    const appBase = `${window.location.origin}${window.location.pathname.includes('/masar') ? '/masar' : ''}`;
    loader.src = `${appBase}/site-appearance.js?v=20261207-v6`;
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
    renderVideos();
    renderCoursesLibrary();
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

let currentHeroSlideIdx = 0;

let heroSliderTimer = null;

// ==========================================

// 2. Core App Initialization

// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    const currentUser = getStoredCurrentUser();

    // Keep the header accurate even if catalogue requests are slow or fail.
    // Authentication UI must never depend on the courses/teachers API.
    updateNavbarAuth(currentUser);
    initGuestGradeFilters(currentUser);

    // Keep slow API responses from delaying the page and mobile navigation.
    void loadDataFromDB();
    void loadHomeBanners();

    if (currentUser && !localStorage.getItem('masar_device_id')) {
        const randomDevId = 'dev_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        localStorage.setItem('masar_device_id', randomDevId);
    }

    // Apply saved or system theme preference

    initTheme();

    initLanguageSwitcher();

    initArabicNameInputs();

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

    initMasarChatbot(currentUser);

    // Registration Form setup

    const registrationForm = document.getElementById('registrationForm');

    if (registrationForm) {

        showStep(1);

        initSearchableGovernorateSelect();

        const schoolStageSelect = document.getElementById('schoolStageSelect');
        if (schoolStageSelect) onSchoolStageChange(schoolStageSelect.value);

        const selectedEducationType = registrationForm.querySelector('input[name="educationType"]:checked')?.value || 'school';
        onEducationTypeChange(selectedEducationType);

        const gradeSelect = document.getElementById('gradeSelect');

        if (gradeSelect) {

            gradeSelect.addEventListener('change', updateSectionVisibility);

            updateSectionVisibility();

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

    showMobileDeviceSuggestion();

    initSmartNavbar();

});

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
            renderVideos();
            renderCoursesLibrary();
            if (document.getElementById('codes-list')) populateVideoSelect();
        } else if (key === 'teachers') {
            teachers = asList({ status: 'fulfilled', value }, 'teachers', teachers);
            renderTeachers();
            renderSubjects();
            renderCoursesLibrary();
        } else if (key === 'courses') {
            courses = asList({ status: 'fulfilled', value }, 'courses', courses);
            window._allCourses = courses;
            renderVideos();
            renderCoursesLibrary();
        } else if (key === 'codes') {
            codes = asList({ status: 'fulfilled', value }, 'codes', storedArray('codes'));
            displayCodes();
        }
    }));

    if (results.some(result => result.status === 'rejected')) {
        console.warn('Some catalogue data could not be loaded; rendering available data.');
        if (document.getElementById('latest-videos') && !courses.length && !videos.length) renderVideos();
        if (document.getElementById('coursesGrid') && !courses.length) renderCoursesLibrary();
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

    const themeButtons = document.querySelectorAll('.theme-switcher');

    if (themeButtons.length > 0) {

        themeButtons.forEach(btn => {

            btn.addEventListener('click', () => {

                applyTheme(btn.dataset.theme);

            });

        });

        applyTheme(getInitialTheme());

    }

}

function applyTheme(theme) {

    document.body.classList.toggle('dark-mode', theme === 'dark');

    localStorage.setItem('theme', theme);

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

                    renderVideos();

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
                } else if (data.user.role === 'assistant' || data.user.role === 'teacher') {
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

// ==========================================

// 6. Registration Flow Steps

// ==========================================

let currentStep = 1;

function showStep(step) {

    const form = document.getElementById('registrationForm');

    if (!form) return;

    document.querySelectorAll('.form-step').forEach(el => {

        el.classList.remove('active');

    });

    form.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');

    document.querySelectorAll('.step').forEach(el => {

        el.classList.toggle('active', parseInt(el.dataset.step) === step);

    });

    // Update the registration progress whenever the visible form step changes.
    const isEn = localStorage.getItem('platformLanguage') === 'en';
    const progress = Math.round((step / 3) * 100);
    const progressBar = document.getElementById('register-progress-bar');
    const progressValue = document.getElementById('register-progress-value');
    const progressTitle = document.getElementById('register-step-title');
    const stepNames = isEn ? ['Step 1', 'Step 2', 'Step 3'] : ['الخطوة الأولى', 'الخطوة الثانية', 'الخطوة الثالثة'];
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (progressValue) progressValue.textContent = `${progress}%`;
    if (progressTitle) progressTitle.textContent = stepNames[step - 1] || (isEn ? 'Create Account' : 'إنشاء الحساب');

    const prevBtn = document.getElementById('prevBtn');

    const nextBtn = document.getElementById('nextBtn');

    const submitBtn = document.getElementById('submitBtn');

    if (prevBtn) prevBtn.style.display = step > 1 ? 'block' : 'none';

    if (nextBtn) nextBtn.style.display = step < 3 ? 'block' : 'none';

    if (submitBtn) submitBtn.style.display = step === 3 ? 'block' : 'none';

}

function nextStep() {

    if (validateStep(currentStep)) {

        currentStep++;

        if (currentStep > 3) currentStep = 3;

        showStep(currentStep);

        window.scrollTo(0, 0);

    }

}

function previousStep() {

    currentStep--;

    if (currentStep < 1) currentStep = 1;

    showStep(currentStep);

    window.scrollTo(0, 0);

}

function validateStep(step) {
    const form = document.getElementById('registrationForm');
    const currentStepElement = form.querySelector(`.form-step[data-step="${step}"]`);
    const inputs = currentStepElement.querySelectorAll('input[required], select[required]');

    const eduRadio = form.querySelector('input[name="educationType"]:checked');
    const isUniv = eduRadio && eduRadio.value === 'university';

    if (step === 1) {
        if (!validateArabicNameFields(form)) return false;

        const phone = form.querySelector('input[name="phone"]').value.trim();
        const parentPhone = (form.querySelector('input[name="parentPhone"]')?.value || '').trim();
        const phoneRegex = /^01[0125]\d{8}$/;

        if (!phoneRegex.test(phone)) {
            alert('❌ رقم الهاتف غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 010 أو 011 أو 012 أو 015');
            return false;
        }

        if (!isUniv) {
            if (!phoneRegex.test(parentPhone)) {
                alert('❌ رقم هاتف ولي الأمر غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 010 أو 011 أو 012 أو 015');
                return false;
            }
            if (phone === parentPhone) {
                alert('❌ رقم هاتف الطالب لا يمكن أن يكون متطابقاً مع رقم هاتف ولي الأمر');
                return false;
            }
        } else if (parentPhone) {
            if (!phoneRegex.test(parentPhone)) {
                alert('❌ رقم هاتف ولي الأمر غير صحيح (أو اتركه فارغاً للطلاب الجامعيين)');
                return false;
            }
        }
    }

    if (step === 2) {
        const governorateSelect = form.querySelector('select[name="governorate"]');
        if (!governorateSelect?.value) {
            alert('❌ الرجاء اختيار المحافظة');
            document.getElementById('governorateTrigger')?.focus();
            document.getElementById('governorateDropdown')?.removeAttribute('hidden');
            document.getElementById('governorateTrigger')?.setAttribute('aria-expanded', 'true');
            return false;
        }

        if (!isUniv) {
            const schoolStage = form.querySelector('select[name="schoolStage"]');
            if (!schoolStage?.value) {
                alert('❌ الرجاء اختيار المرحلة الدراسية');
                schoolStage?.focus();
                return false;
            }
            const gradeSelect = form.querySelector('select[name="grade"]');
            if (!gradeSelect || !gradeSelect.value) {
                alert('❌ الرجاء اختيار الصف الدراسي');
                return false;
            }
        } else {
            const university = form.querySelector('select[name="university"]')?.value;
            const otherUniversity = form.querySelector('input[name="otherUniversity"]')?.value.trim();
            if (!university) {
                alert('❌ الرجاء اختيار الجامعة');
                return false;
            }
            if (university === 'أخرى' && !otherUniversity) {
                alert('❌ الرجاء كتابة اسم الجامعة');
                form.querySelector('input[name="otherUniversity"]')?.focus();
                return false;
            }
        }
    }

    for (let input of inputs) {
        // Skip parentPhone if university
        if (isUniv && input.name === 'parentPhone') continue;
        // Validate only fields in the active education path. Hidden school
        // controls stay in the form DOM when a university is selected.
        if (isUniv && input.closest('#schoolFieldsContainer')) continue;
        if (!isUniv && input.closest('#universityFieldsContainer')) continue;
        if (input.disabled || input.getClientRects().length === 0) continue;
        if (!input.value) {
            alert('❌ الرجاء ملء جميع الحقول المطلوبة');
            return false;
        }
    }

    if (step === 3) {
        const password = form.querySelector('input[name="password"]').value;
        const confirmPassword = form.querySelector('input[name="confirmPassword"]').value;
        if (password !== confirmPassword) {
            alert('❌ كلمة المرور وتأكيدها غير متطابقين');
            return false;
        }
        if (password.length < 6) {
            alert('❌ كلمة المرور يجب أن تكون 6 أحرف على الأقل');
            return false;
        }
    }

    return true;
}

function validateArabicNameFields(form) {
    const fields = [...form.querySelectorAll('[data-arabic-name]')];
    const arabicNamePattern = /^[\u0621-\u063A\u0641-\u064A\u0670\u0649\s]+$/;

    for (const field of fields) {
        const value = field.value.trim().replace(/\s+/g, ' ');
        field.value = value;
        const parts = value.split(' ').filter(Boolean);
        const isValid = Boolean(value) && arabicNamePattern.test(value)
            && (parts.length === 3 || parts.length === 4)
            && parts.every(part => part.length >= 2);
        field.classList.toggle('input-language-error', !isValid && Boolean(value));
        field.setAttribute('aria-invalid', String(!isValid && Boolean(value)));
        if (!isValid) {
            alert('❌ اكتب الاسم الكامل بالعربية من ثلاث أو أربع كلمات، بدون أرقام أو حروف إنجليزية.');
            field.focus();
            return false;
        }
    }
    return true;
}

function initArabicNameInputs() {
    document.querySelectorAll('[data-arabic-name]').forEach(field => {
        field.addEventListener('input', () => {
            const containsNonArabic = /[^\u0621-\u063A\u0641-\u064A\u0670\u0649\s]/.test(field.value);
            const tooManyParts = field.value.trim().split(/\s+/).filter(Boolean).length > 4;
            const invalid = containsNonArabic || tooManyParts;
            field.classList.toggle('input-language-error', invalid);
            field.setAttribute('aria-invalid', String(invalid));
            field.title = containsNonArabic ? 'اكتب الاسم باللغة العربية فقط' : tooManyParts ? 'اكتب الاسم الثلاثي أو الرباعي' : '';
        });
    });
}

function initSearchableGovernorateSelect() {
    const picker = document.getElementById('governoratePicker');
    const select = document.getElementById('governorateSelect');
    const trigger = document.getElementById('governorateTrigger');
    const label = document.getElementById('governorateSelectedLabel');
    const dropdown = document.getElementById('governorateDropdown');
    const search = document.getElementById('governorateSearch');
    const optionsBox = document.getElementById('governorateOptions');
    if (!picker || !select || !trigger || !label || !dropdown || !search || !optionsBox) return;

    const normalize = value => String(value || '').normalize('NFD').replace(/[\u064B-\u065F\u0670\u0640]/g, '').toLocaleLowerCase('ar').trim();
    const governorates = [...select.options].filter(option => option.value);

    const render = query => {
        const term = normalize(query);
        const filtered = governorates.filter(option => normalize(option.textContent).includes(term));
        optionsBox.replaceChildren();
        if (!filtered.length) {
            const empty = document.createElement('div');
            empty.className = 'search-select-empty';
            empty.textContent = 'لا توجد محافظة بهذا الاسم';
            optionsBox.appendChild(empty);
            return;
        }
        filtered.forEach(option => {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'search-select-option';
            item.setAttribute('role', 'option');
            item.setAttribute('aria-selected', String(select.value === option.value));
            item.textContent = option.textContent;
            item.addEventListener('click', () => {
                select.value = option.value;
                label.textContent = option.textContent;
                trigger.setAttribute('aria-label', option.textContent);
                select.dispatchEvent(new Event('change', { bubbles: true }));
                close();
            });
            optionsBox.appendChild(item);
        });
    };
    const close = () => {
        dropdown.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
    };
    trigger.addEventListener('click', () => {
        const open = dropdown.hidden;
        dropdown.hidden = !open;
        trigger.setAttribute('aria-expanded', String(open));
        if (open) {
            search.value = '';
            render('');
        }
    });
    search.addEventListener('input', () => render(search.value));
    search.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            close();
            trigger.focus();
        }
        if (event.key === 'ArrowDown') optionsBox.querySelector('.search-select-option')?.focus();
    });
    select.addEventListener('change', () => {
        const selected = governorates.find(option => option.value === select.value);
        label.textContent = selected?.textContent || 'اختر محافظتك';
        trigger.setAttribute('aria-label', selected?.textContent || 'اختر المحافظة');
    });
    document.addEventListener('click', event => {
        if (!picker.contains(event.target)) close();
    });
    render('');
}

// ==========================================
// Teacher application (separate from student accounts)
// ==========================================

// ==========================================
// University & Partner Dynamic Handlers
// ==========================================
function selectRegisterStage(stage) {
    document.querySelectorAll('#stageCardsGrid .stage-option-card').forEach(btn => {
        const isMatch = btn.dataset.stage === stage;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    const radioSchool = document.getElementById('eduRadioSchool');
    const radioUniv = document.getElementById('eduRadioUniversity');
    const stageSelect = document.getElementById('schoolStageSelect');

    if (stage === 'university') {
        if (radioUniv) radioUniv.checked = true;
        if (stageSelect) stageSelect.value = '';
        onSchoolStageChange('');
        onEducationTypeChange('university');
        return;
    }

    if (radioSchool) radioSchool.checked = true;
    onEducationTypeChange('school');
    if (stageSelect) stageSelect.value = stage;
    onSchoolStageChange(stage);
}
window.selectRegisterStage = selectRegisterStage;

function selectRegisterGrade(grade) {
    const gradeSelect = document.getElementById('gradeSelect');
    if (gradeSelect) gradeSelect.value = grade;
    document.querySelectorAll('#gradePillsGrid .grade-pill-btn').forEach(btn => {
        const isMatch = btn.dataset.grade === grade;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
    updateSectionVisibility();
}
window.selectRegisterGrade = selectRegisterGrade;

function onSchoolStageChange(stage) {
    const gradeSelect = document.getElementById('gradeSelect');
    const gradeRow = document.getElementById('schoolGradeRow');
    const stageSelect = document.getElementById('schoolStageSelect');
    const pillsGrid = document.getElementById('gradePillsGrid');
    if (!gradeSelect || !gradeRow || !stageSelect) return;

    const gradesByStage = {
        prep: ['الصف الأول الإعدادي', 'الصف الثاني الإعدادي', 'الصف الثالث الإعدادي'],
        secondary: ['الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي']
    };
    const grades = gradesByStage[stage] || [];
    gradeSelect.replaceChildren(new Option('اختر الصف الدراسي', ''));
    grades.forEach(grade => gradeSelect.add(new Option(grade, grade)));
    gradeSelect.value = '';
    gradeSelect.disabled = !grades.length;
    gradeSelect.required = false;
    gradeRow.style.display = grades.length ? '' : 'none';
    if (pillsGrid) {
        pillsGrid.innerHTML = grades.map(grade => `
            <button type="button" class="grade-pill-btn" data-grade="${escapeCardHtml(grade)}" onclick="selectRegisterGrade('${escapeCardHtml(grade)}')" aria-pressed="false">${escapeCardHtml(grade)}</button>
        `).join('');
    }
    stageSelect.setAttribute('aria-invalid', 'false');
    updateSectionVisibility();
}

function onEducationTypeChange(type) {
    const isUniv = type === 'university';
    const cardSchool = document.getElementById('eduCardSchool');
    const cardUniv = document.getElementById('eduCardUniversity');
    const schoolContainer = document.getElementById('schoolFieldsContainer');
    const univContainer = document.getElementById('universityFieldsContainer');
    const gradeSelect = document.getElementById('gradeSelect');
    const schoolStageSelect = document.getElementById('schoolStageSelect');
    const sectionSelect = document.querySelector('#sectionGroup select[name="section"]');
    const secondLanguageSelect = document.querySelector('select[name="secondLanguage"]');
    const parentPhoneInput = document.getElementById('parentPhoneInput');
    const parentPhoneLabel = document.getElementById('parentPhoneLabel');
    const parentPhoneHelp = document.getElementById('parentPhoneHelp');

    if (cardSchool && cardUniv) {
        cardSchool.classList.toggle('active', !isUniv);
        cardUniv.classList.toggle('active', isUniv);
    }
    if (schoolContainer && univContainer) {
        schoolContainer.style.display = isUniv ? 'none' : 'block';
        univContainer.style.display = isUniv ? 'block' : 'none';
    }
    const hasStageCards = Boolean(document.getElementById('stageCardsGrid'));
    if (schoolStageSelect) schoolStageSelect.required = !isUniv && !hasStageCards;
    if (gradeSelect) {
        gradeSelect.required = !isUniv && !hasStageCards && Boolean(schoolStageSelect?.value);
        gradeSelect.disabled = isUniv || !schoolStageSelect?.value;
    }
    if (sectionSelect) sectionSelect.required = !isUniv;
    if (secondLanguageSelect) secondLanguageSelect.required = !isUniv;
    const universitySelect = document.getElementById('universitySelect');
    if (universitySelect) universitySelect.required = isUniv;

    if (!isUniv) {
        const otherUnivInput = document.getElementById('otherUniversityInput');
        if (otherUnivInput) otherUnivInput.required = false;
    } else {
        updateOtherUniversityRow();
    }
    updateSectionVisibility();

    if (parentPhoneInput && parentPhoneLabel) {
        parentPhoneInput.required = !isUniv;
        parentPhoneLabel.textContent = isUniv ? 'رقم هاتف ولي الأمر (اختياري للجامعيين)' : 'رقم هاتف ولي الأمر*';
        if (parentPhoneHelp) parentPhoneHelp.style.display = isUniv ? 'block' : 'none';
    }
}

function updateOtherUniversityRow() {
    const univVal = document.getElementById('universitySelect')?.value;
    const row = document.getElementById('otherUniversityRow');
    const otherUnivGroup = document.getElementById('otherUniversityGroup');
    const otherUnivInput = document.getElementById('otherUniversityInput');

    const showUniv = univVal === 'أخرى';

    if (otherUnivGroup) otherUnivGroup.style.display = showUniv ? 'block' : 'none';
    if (otherUnivInput) otherUnivInput.required = showUniv;
    if (row) row.style.display = showUniv ? '' : 'none';
}

function onUniversityChange(val) {
    updateOtherUniversityRow();
    if (val === 'أخرى') document.getElementById('otherUniversityInput')?.focus();
}

function onApplicantTypeChange(type) {
    const isTeacher = type === 'teacher';
    const isProf = type === 'professor';
    const isCompany = type === 'company';

    ['chipProviderTeacher', 'chipProviderProfessor', 'chipProviderCompany'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('active');
    });

    if (isTeacher) document.getElementById('chipProviderTeacher')?.classList.add('active');
    if (isProf) document.getElementById('chipProviderProfessor')?.classList.add('active');
    if (isCompany) document.getElementById('chipProviderCompany')?.classList.add('active');

    const profGroup = document.getElementById('professorFieldsGroup');
    const companyGroup = document.getElementById('companyFieldsGroup');
    const teacherSubGroup = document.getElementById('teacherSubjectGroup');
    const customSpecGroup = document.getElementById('customSpecialtyGroup');
    const teacherGradeFieldset = document.getElementById('teacherGradeFieldset');
    const higherGradeFieldset = document.getElementById('higherGradeFieldset');

    const nameLabel = document.getElementById('applicantNameLabel');
    const nameHelp = document.getElementById('applicantNameHelp');
    const photoLabel = document.getElementById('applicantPhotoLabel');
    const photoHelp = document.getElementById('applicantPhotoHelp');
    const customSpecLabel = document.getElementById('customSpecialtyLabel');
    const customSpecInput = document.getElementById('customSpecialtyInput');
    const higherGradeLegend = document.getElementById('higherGradeLegend');

    if (profGroup) profGroup.style.display = isProf ? 'block' : 'none';
    if (companyGroup) companyGroup.style.display = isCompany ? 'block' : 'none';
    if (teacherSubGroup) teacherSubGroup.style.display = isTeacher ? 'block' : 'none';
    if (customSpecGroup) customSpecGroup.style.display = isTeacher ? 'none' : 'block';
    if (teacherGradeFieldset) teacherGradeFieldset.style.display = isTeacher ? 'block' : 'none';
    if (higherGradeFieldset) higherGradeFieldset.style.display = isTeacher ? 'none' : 'block';

    if (isTeacher) {
        if (nameLabel) nameLabel.textContent = 'الاسم الرباعي *';
        if (nameHelp) nameHelp.textContent = 'يمكن كتابة الاسم بالعربية أو الإنجليزية.';
        if (photoLabel) photoLabel.textContent = 'صورة شخصية واضحة *';
        if (photoHelp) photoHelp.textContent = 'صورة حديثة وواضحة للوجه. تُرسل للإدارة فقط ولن تظهر تلقائياً.';
    } else if (isProf) {
        if (nameLabel) nameLabel.textContent = 'الاسم الأكاديمي (ثلاثي أو رباعي) *';
        if (nameHelp) nameHelp.textContent = 'الاسم الأكاديمي كما يظهر لطلاب الجامعة.';
        if (photoLabel) photoLabel.textContent = 'صورة شخصية أكاديمية *';
        if (photoHelp) photoHelp.textContent = 'صورة رسمية لائقة لعضو هيئة التدريس.';
        if (customSpecLabel) customSpecLabel.textContent = 'المقرر الجامعي أو التخصص الأكاديمي *';
        if (customSpecInput) customSpecInput.placeholder = 'مثال: هياكل بيانات وخوارزميات، تشريح وباثولوجي، فيزياء جوامد...';
        if (higherGradeLegend) higherGradeLegend.textContent = 'الفرق الدراسية المستهدفة *';
    } else if (isCompany) {
        if (nameLabel) nameLabel.textContent = 'اسم المسؤول / المفوض للشركة *';
        if (nameHelp) nameHelp.textContent = 'اسم الشخص الممثل للشركة أو المركز التدريبي.';
        if (photoLabel) photoLabel.textContent = 'شعار الشركة أو المركز (Logo) *';
        if (photoHelp) photoHelp.textContent = 'ارفع لوجو الشركة بجودة واضحة (PNG/JPG).';
        if (customSpecLabel) customSpecLabel.textContent = 'مجال وتخصص الكورسات والتدريب *';
        if (customSpecInput) customSpecInput.placeholder = 'مثال: تطوير البرمجيات والذكاء الاصطناعي، لغات وترجمة، إدارة أعمال...';
        if (higherGradeLegend) higherGradeLegend.textContent = 'المستويات المستهدفة للكورسات *';
    }
}

function setRegistrationType(type, button) {
    const isTeacher = type === 'teacher';
    const studentForm = document.getElementById('registrationForm');
    const teacherForm = document.getElementById('teacherApplicationForm');
    const progress = document.querySelector('.register-progress');
    const steps = document.querySelector('.steps-indicator');
    const subtitle = document.querySelector('.form-subtitle');

    if (!studentForm || !teacherForm) return;
    studentForm.hidden = isTeacher;
    teacherForm.hidden = !isTeacher;
    if (progress) progress.hidden = isTeacher;
    if (steps) steps.hidden = isTeacher;
    if (subtitle) subtitle.textContent = isTeacher ? 'انضم كشريك تعليمي في المنصة' : 'إنشاء حساب جديد';

    document.querySelectorAll('.registration-type').forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
    });
}

function showRegistrationMessage(message, icon = 'success') {
    if (window.Swal) {
        return window.Swal.fire({ icon, title: icon === 'success' ? 'تم بنجاح' : 'تعذر الإرسال', text: message, confirmButtonText: 'حسنًا' });
    }
    alert(message);
    return Promise.resolve();
}

async function handleTeacherApplication(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const applicantTypeRadio = form.querySelector('input[name="applicantType"]:checked');
    const applicantType = applicantTypeRadio ? applicantTypeRadio.value : 'teacher';

    const isTeacher = applicantType === 'teacher';
    const isProf = applicantType === 'professor';
    const isCompany = applicantType === 'company';

    const fullName = form.elements.fullName.value.trim().replace(/\s+/g, ' ');
    let subject = '';
    let organization = '';
    let title = '';
    let website = '';

    let grades = [];
    if (isTeacher) {
        subject = form.elements.subject?.value || '';
        grades = Array.from(form.querySelectorAll('#teacherGradeFieldset input[name="teacherGrades"]:checked')).map(input => input.value);
    } else if (isProf) {
        title = form.elements.profTitle?.value || 'دكتور';
        organization = form.elements.profOrganization?.value.trim() || '';
        subject = form.elements.customSpecialty?.value.trim() || '';
        grades = Array.from(form.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(input => input.value);
        if (!grades.length) grades = ['جميع الفرق الدراسية'];
    } else if (isCompany) {
        title = 'شركة / أكاديمية';
        organization = form.elements.companyName?.value.trim() || fullName;
        website = form.elements.companyWebsite?.value.trim() || '';
        subject = form.elements.customSpecialty?.value.trim() || '';
        grades = Array.from(form.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(input => input.value);
        if (!grades.length) grades = ['مسارات مهنية', 'جميع المستويات'];
    }

    const phone = form.elements.phone.value.trim();
    const whatsapp = form.elements.whatsapp.value.trim();
    const email = form.elements.email.value.trim().toLowerCase();
    const photo = form.elements.photo.files[0];
    const phonePattern = /^01[0125]\d{8}$/;
    const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
    const namePattern = /^[A-Za-z\u0621-\u063A\u0641-\u064A\u0670\u0649\s.'-]+$/u;
    const submitButton = form.querySelector('button[type="submit"]');

    if (!namePattern.test(fullName)) {
        showRegistrationMessage('اكتب الاسم بحروف عربية أو إنجليزية صحيحة.', 'error');
        form.elements.fullName.focus();
        return false;
    }
    if (isTeacher && fullName.split(' ').filter(Boolean).length < 4) {
        showRegistrationMessage('اكتب الاسم الرباعي بحروف عربية أو إنجليزية فقط.', 'error');
        form.elements.fullName.focus();
        return false;
    }
    if (isProf && (!organization || !subject)) {
        showRegistrationMessage('الرجاء كتابة اسم الجامعة والكلية والمقرر الجامعي.', 'error');
        return false;
    }
    if (isCompany && (!organization || !subject)) {
        showRegistrationMessage('الرجاء كتابة اسم الشركة أو الأكاديمية ومجال الكورسات.', 'error');
        return false;
    }
    if (isTeacher && (!subject || !grades.length)) {
        showRegistrationMessage('اختر المادة الدراسية ومرحلة واحدة على الأقل.', 'error');
        return false;
    }
    if (!phonePattern.test(phone) || !phonePattern.test(whatsapp)) {
        showRegistrationMessage('أدخل رقم هاتف ورقم واتساب مصريين صحيحين.', 'error');
        return false;
    }
    if (!emailPattern.test(email)) {
        showRegistrationMessage('اكتب بريداً إلكترونياً صحيحاً لاستلام بيانات الدخول.', 'error');
        form.elements.email.focus();
        return false;
    }
    if (!photo || !['image/jpeg', 'image/png', 'image/webp'].includes(photo.type)) {
        showRegistrationMessage('ارفع صورة أو شعار واضح بصيغة JPG أو PNG أو WEBP.', 'error');
        return false;
    }
    if (photo.size > 8 * 1024 * 1024) {
        showRegistrationMessage('حجم الصورة يجب ألا يتجاوز 8 ميجابايت.', 'error');
        return false;
    }

    try {
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.dataset.originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="ti ti-loader-2"></i> جارٍ إرسال الطلب...';
        }
        const formData = new FormData();
        formData.append('applicantType', applicantType);
        formData.append('fullName', fullName);
        formData.append('subject', subject);
        formData.append('organization', organization);
        formData.append('title', title);
        formData.append('website', website);
        grades.forEach(grade => formData.append('grades', grade));
        formData.append('phone', phone);
        formData.append('whatsapp', whatsapp);
        formData.append('email', email);
        formData.append('photo', photo);

        const response = await fetch(`${API_URL}/api/teacher-applications`, {
            method: 'POST',
            body: formData
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.success) throw new Error(data.message || 'تعذر إرسال طلب الانضمام.');

        form.reset();
        await showRegistrationMessage(data.message, 'success');
        setRegistrationType('student', document.querySelector('.registration-type'));
    } catch (error) {
        showRegistrationMessage(error.message || 'تعذر الاتصال بالخادم. حاول مرة أخرى.', 'error');
    } finally {
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.innerHTML = submitButton.dataset.originalText || '<i class="ti ti-send"></i> إرسال طلب الانضمام';
        }
    }
    return false;
}

function handleRegister(event) {
    event.preventDefault();
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return false;

    const form = event.target;
    const eduRadio = form.querySelector('input[name="educationType"]:checked');
    const educationType = eduRadio ? eduRadio.value : 'school';
    const isUniv = educationType === 'university';

    const username = form.querySelector('input[name="username"]').value;
    const password = form.querySelector('input[name="password"]').value;
    const fullName = form.querySelector('input[name="fullName"]').value.trim().replace(/\s+/g, ' ');
    const nameParts = fullName.split(' ').filter(Boolean);
    const [firstName, secondName, thirdName, lastName] = nameParts.length === 3
        ? [nameParts[0], '', '', nameParts.slice(1).join(' ')]
        : nameParts;
    const birthDate = form.querySelector('input[name="birthDate"]').value;
    const phone = form.querySelector('input[name="phone"]').value;
    const parentPhone = form.querySelector('input[name="parentPhone"]')?.value || '';
    const nationalId = form.querySelector('input[name="nationalId"]').value;
    const governorate = form.querySelector('select[name="governorate"]').value;

    let grade = '';
    let section = '';
    let secondLanguage = '';
    let university = '';

    if (isUniv) {
        university = form.querySelector('select[name="university"]')?.value || '';
        if (university === 'أخرى') {
            university = form.querySelector('input[name="otherUniversity"]')?.value.trim() || 'أخرى';
        }
        grade = 'طالب جامعي';
    } else {
        grade = form.querySelector('select[name="grade"]')?.value || '';
        section = form.querySelector('select[name="section"]')?.value || '';
        secondLanguage = form.querySelector('select[name="secondLanguage"]')?.value || '';
    }

    const payload = {
        username, fullName, firstName, secondName, thirdName, lastName, birthDate, phone, parentPhone,
        nationalId, governorate, grade, section, secondLanguage, password,
        educationType, university
    };

    fetch(`${API_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    }).then(res => res.json())
        .then(data => {
            if (data.success) {
                alert('✅ تم إنشاء الحساب بنجاح!');
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                window.location.href = '/';
            } else {
                alert('❌ خطأ: ' + data.message);
            }
        })
        .catch(err => {
            alert('❌ خطأ في الاتصال بقاعدة البيانات');
            console.error(err);
        });

    return false;
}

function updateSectionVisibility() {

    const gradeSelect = document.getElementById('gradeSelect');

    const sectionGroup = document.getElementById('sectionGroup');

    const sectionSelect = sectionGroup ? sectionGroup.querySelector('select[name="section"]') : null;

    if (!gradeSelect || !sectionGroup || !sectionSelect) return;

    const secondLanguageSelect = document.querySelector('select[name="secondLanguage"]');
    const secondLanguageGroup = document.getElementById('secondLanguageGroup');

    const isUniv = document.querySelector('input[name="educationType"]:checked')?.value === 'university';
    if (isUniv) {
        sectionSelect.required = false;
        if (secondLanguageSelect) secondLanguageSelect.required = false;
        return;
    }

    if (!gradeSelect.value) {
        sectionGroup.style.display = 'none';
        sectionSelect.required = false;
        sectionSelect.value = '';
        if (secondLanguageGroup) secondLanguageGroup.style.display = 'none';
        if (secondLanguageSelect) {
            secondLanguageSelect.required = false;
            secondLanguageSelect.value = '';
        }
        return;
    }

    if (secondLanguageGroup) secondLanguageGroup.style.display = '';
    if (secondLanguageSelect) secondLanguageSelect.required = true;

    // The scientific/literary track starts from second secondary; it is not
    // applicable to preparatory grades or first secondary.
    const gradesWithoutSection = [

        'الصف الأول الإعدادي',

        'الصف الثاني الإعدادي',

        'الصف الثالث الإعدادي',

        'الصف الأول الثانوي'

    ];

    const isPreparatory = gradesWithoutSection.includes(gradeSelect.value);

    if (isPreparatory) {

        sectionGroup.style.display = 'none';

        sectionSelect.required = false;

        sectionSelect.value = '';

    } else {

        sectionGroup.style.display = 'block';

        sectionSelect.required = true;

    }

}

// Calculate birth date from National ID input

document.addEventListener('DOMContentLoaded', () => {

    const nationalIdInput = document.getElementById('nationalId');

    const birthDateInput = document.getElementById('birthDate');

    if (!nationalIdInput || !birthDateInput) return;

    nationalIdInput.addEventListener('input', (e) => {

        let val = e.target.value;

        val = val.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

        val = val.replace(/\D/g, '');

        e.target.value = val;

        if (val.length === 14) {

            const century = val[0];

            const year = val.substring(1, 3);

            const month = val.substring(3, 5);

            const day = val.substring(5, 7);

            let fullYear = '';

            if (century === '2') fullYear = '19' + year;

            else if (century === '3') fullYear = '20' + year;

            else {

                alert('❌ رقم قومي غير صحيح (القرن يجب أن يبدأ بـ 2 أو 3)');

                return;

            }

            birthDateInput.value = `${fullYear}-${month}-${day}`;

        } else {

            birthDateInput.value = '';

        }

    });

});

// ==========================================

// 7. Chatbot (Masar Helper)

// ==========================================

function initMasarChatbot(currentUser) {
    // Prevent any duplicate robot creation
    if (document.getElementById('masarChatbotBtn')) return;

    const path = window.location.pathname.toLowerCase();
    // Show floating assistant chatbot only on the home page
    const isHomePage = document.body.classList.contains('home-page')
        || /^\/(?:index(?:\.html)?)?$/.test(path);
    if (!isHomePage) return;

    if (!document.getElementById('masarChatbotStyles')) {
        const style = document.createElement('style');
        style.id = 'masarChatbotStyles';
        style.textContent = `
            /* ═══════════════════════════════════════════════
               🤖 روبوت EDGE — المساعد الذكي العائم
            ═══════════════════════════════════════════════ */
            .masar-chatbot-btn {
                position: fixed;
                bottom: 22px;
                left: 28px;
                right: auto;
                z-index: 10000;
                cursor: pointer;
                user-select: none;
                touch-action: manipulation;
                transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                filter: drop-shadow(0 10px 24px rgba(26, 107, 219, 0.45));
                animation: edgeRobotFloat 3.2s ease-in-out infinite;
                display: flex;
                flex-direction: column;
                align-items: center;
            }

            @keyframes edgeRobotFloat {
                0%, 100% { transform: translateY(0px) rotate(0deg); }
                50% { transform: translateY(-8px) rotate(2deg); }
            }

            .masar-chatbot-btn:hover {
                transform: scale(1.1) translateY(-4px);
            }

            .masar-chatbot-btn:active {
                transform: scale(0.96);
            }

            /* Robot Body */
            .edge-robot-inner {
                position: relative;
                width: 76px;
                height: 92px;
                display: flex;
                flex-direction: column;
                align-items: center;
            }

            /* Antenna with Pulsing Glow */
            .edge-robot-antenna {
                width: 5px;
                height: 13px;
                background: linear-gradient(180deg, #94a3b8, #475569);
                border-radius: 3px;
                position: relative;
            }
            .edge-robot-antenna::before {
                content: '';
                position: absolute;
                top: -9px;
                left: 50%;
                transform: translateX(-50%);
                width: 13px;
                height: 13px;
                background: #f59e0b;
                border-radius: 50%;
                box-shadow: 0 0 12px #f59e0b, 0 0 20px #fbbf24;
                animation: edgeAntennaPulse 1.2s ease-in-out infinite alternate;
            }

            @keyframes edgeAntennaPulse {
                from { transform: translateX(-50%) scale(0.9); opacity: 0.85; box-shadow: 0 0 8px #f59e0b; }
                to { transform: translateX(-50%) scale(1.25); opacity: 1; box-shadow: 0 0 18px #f59e0b, 0 0 28px #fbbf24; }
            }

            /* Robot Head */
            .edge-robot-head {
                width: 68px;
                height: 44px;
                background: linear-gradient(145deg, #1e293b, #0f172a);
                border: 2px solid #38bdf8;
                border-radius: 17px;
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: inset 0 2px 4px rgba(255,255,255,0.2), 0 4px 10px rgba(0,0,0,0.4);
                margin-top: 1px;
            }

            /* Robot Visor & Eyes */
            .edge-robot-screen {
                width: 52px;
                height: 26px;
                background: #020617;
                border-radius: 9px;
                border: 1px solid rgba(56, 189, 248, 0.45);
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                overflow: hidden;
                position: relative;
            }

            .edge-robot-eye {
                width: 9px;
                height: 11px;
                background: #00f2fe;
                border-radius: 4px;
                box-shadow: 0 0 8px #00f2fe, 0 0 14px #38bdf8;
                animation: edgeBlink 4s infinite;
            }

            @keyframes edgeBlink {
                0%, 94%, 98%, 100% { transform: scaleY(1); }
                96% { transform: scaleY(0.12); }
            }

            /* Robot Torso */
            .edge-robot-torso {
                width: 52px;
                height: 30px;
                background: linear-gradient(145deg, #1a6bdb, #0c4a9e);
                border: 2px solid #60a5fa;
                border-radius: 10px 10px 14px 14px;
                margin-top: 2px;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                box-shadow: 0 4px 10px rgba(26, 107, 219, 0.4);
            }

            /* EDGE Chest Emblem */
            .edge-robot-badge {
                background: rgba(0, 0, 0, 0.6);
                border: 1px solid #38bdf8;
                border-radius: 5px;
                padding: 1px 5px;
                font-size: 9.5px;
                font-weight: 900;
                color: #38bdf8;
                letter-spacing: 1px;
                font-family: monospace;
                text-shadow: 0 0 6px #38bdf8;
            }

            /* Tiny Hovering Jets */
            .edge-robot-thruster {
                width: 16px;
                height: 8px;
                background: linear-gradient(180deg, #f59e0b, #ef4444);
                border-radius: 0 0 50% 50%;
                margin-top: -1px;
                box-shadow: 0 4px 10px #f59e0b, 0 6px 16px #ef4444;
                animation: edgeThrust 0.4s ease-in-out infinite alternate;
            }

            @keyframes edgeThrust {
                from { height: 5px; opacity: 0.8; }
                to { height: 10px; opacity: 1; }
            }

            /* Speech Tooltip Bubble */
            .edge-robot-bubble {
                position: absolute;
                bottom: calc(100% + 10px);
                right: 50%;
                transform: translateX(50%);
                background: #ffffff;
                color: #0f172a;
                font-size: 11.5px;
                font-weight: 800;
                padding: 6px 12px;
                border-radius: 12px;
                box-shadow: 0 8px 24px rgba(0,0,0,0.22);
                white-space: nowrap;
                pointer-events: none;
                opacity: 0.95;
                transition: all 0.25s ease;
                border: 1.5px solid #1a6bdb;
                animation: edgeBounceBubble 2.5s infinite ease-in-out;
                font-family: 'Cairo', sans-serif;
                direction: rtl;
            }

            .edge-robot-bubble::after {
                content: '';
                position: absolute;
                top: 100%;
                right: 50%;
                transform: translateX(50%);
                border-width: 5px;
                border-style: solid;
                border-color: #1a6bdb transparent transparent transparent;
            }

            @keyframes edgeBounceBubble {
                0%, 100% { transform: translateX(50%) translateY(0); }
                50% { transform: translateX(50%) translateY(-3px); }
            }

            .masar-chatbot-btn:hover .edge-robot-bubble {
                background: #fef08a;
                color: #854d0e;
                border-color: #f59e0b;
                opacity: 1;
            }

            /* ═══════════════════════════════════════════════
               💬 نافذة الشات بوت المساعد الذكي
            ═══════════════════════════════════════════════ */
            .masar-chatbot-window {
                position: fixed;
                bottom: 110px;
                left: 28px;
                right: auto;
                width: 370px;
                max-width: calc(100vw - 32px);
                height: 520px;
                max-height: calc(100vh - 130px);
                background: rgba(255, 255, 255, 0.94);
                backdrop-filter: blur(24px) saturate(180%);
                -webkit-backdrop-filter: blur(24px) saturate(180%);
                border: 1px solid rgba(26, 107, 219, 0.20);
                border-radius: 24px;
                box-shadow: 0 20px 50px rgba(15, 23, 42, 0.22), 0 0 25px rgba(26, 107, 219, 0.15);
                z-index: 10001;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                font-family: 'Cairo', 'Tajawal', sans-serif;
                direction: rtl;
                opacity: 0;
                transform: translateY(20px) scale(0.95);
                pointer-events: none;
                transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.15);
            }

            .masar-chatbot-window.active {
                opacity: 1;
                transform: translateY(0) scale(1);
                pointer-events: all;
            }

            .chatbot-header {
                padding: 14px 18px;
                background: linear-gradient(135deg, #1a6bdb, #0c4a9e);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: space-between;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }

            .chatbot-header-info {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .chatbot-avatar-mini {
                width: 38px;
                height: 38px;
                background: #0f172a;
                border: 1.5px solid #38bdf8;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.25rem;
                box-shadow: 0 0 10px rgba(56, 189, 248, 0.4);
            }

            .chatbot-status {
                display: inline-block;
                width: 8px;
                height: 8px;
                background: #22c55e;
                border-radius: 50%;
                margin-left: 6px;
                box-shadow: 0 0 8px #22c55e;
            }

            .chatbot-close-btn {
                background: rgba(255, 255, 255, 0.15);
                border: none;
                color: #ffffff;
                width: 32px;
                height: 32px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s;
                font-size: 1.1rem;
            }

            .chatbot-close-btn:hover {
                background: rgba(255, 255, 255, 0.3);
                transform: rotate(90deg);
            }

            .chatbot-messages {
                flex: 1;
                padding: 16px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 12px;
                background: rgba(241, 245, 249, 0.6);
            }

            .chat-msg {
                max-width: 86%;
                padding: 12px 16px;
                border-radius: 16px;
                font-size: 0.88rem;
                line-height: 1.55;
                font-weight: 500;
            }

            .chat-msg.bot {
                background: #ffffff;
                color: #1e293b;
                align-self: flex-start;
                border-top-right-radius: 4px;
                border: 1px solid rgba(26, 107, 219, 0.12);
                box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
            }

            .chat-msg.user {
                background: linear-gradient(135deg, #1a6bdb, #0c4a9e);
                color: #ffffff;
                align-self: flex-end;
                border-top-left-radius: 4px;
                box-shadow: 0 4px 12px rgba(26, 107, 219, 0.25);
            }

            .chat-msg.typing {
                font-style: italic;
                color: #1a6bdb;
                background: #eef2ff;
                border: 1px dashed rgba(26, 107, 219, 0.3);
            }

            .chatbot-faq-container {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                margin-top: 10px;
            }

            .faq-pill {
                background: #eef2ff;
                color: #1a6bdb;
                border: 1px solid rgba(26, 107, 219, 0.25);
                padding: 5px 11px;
                border-radius: 12px;
                font-size: 0.76rem;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.2s ease;
            }

            .faq-pill:hover {
                background: #1a6bdb;
                color: #ffffff;
                border-color: #1a6bdb;
                box-shadow: 0 4px 10px rgba(26, 107, 219, 0.25);
            }

            .chatbot-input-area {
                padding: 12px 16px;
                background: #ffffff;
                border-top: 1px solid rgba(15, 23, 42, 0.08);
                display: flex;
                gap: 8px;
            }

            .chatbot-input-area input {
                flex: 1;
                background: #f1f5f9;
                border: 1px solid #cbd5e1;
                border-radius: 12px;
                padding: 10px 14px;
                font-family: inherit;
                color: #1e293b;
                font-size: 0.88rem;
                outline: none;
                transition: all 0.2s;
            }

            .chatbot-input-area input:focus {
                border-color: #1a6bdb;
                background: #ffffff;
                box-shadow: 0 0 0 3px rgba(26, 107, 219, 0.15);
            }

            .chatbot-input-area button {
                background: #1a6bdb;
                color: #ffffff;
                border: none;
                border-radius: 12px;
                padding: 0 18px;
                font-weight: 800;
                font-family: inherit;
                cursor: pointer;
                transition: all 0.2s;
            }

            .chatbot-input-area button:hover {
                background: #0c4a9e;
                transform: translateY(-1px);
            }

            /* Dark Mode Overrides */
            .dark-mode .masar-chatbot-window {
                background: rgba(17, 24, 39, 0.94);
                border-color: rgba(255, 255, 255, 0.1);
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55), 0 0 25px rgba(26, 107, 219, 0.2);
            }

            .dark-mode .chatbot-messages {
                background: rgba(15, 23, 42, 0.5);
            }

            .dark-mode .chat-msg.bot {
                background: #1f2937;
                color: #f3f4f6;
                border-color: rgba(255, 255, 255, 0.08);
            }

            .dark-mode .faq-pill {
                color: #93c5fd;
                background: rgba(26, 107, 219, 0.18);
                border-color: rgba(96, 165, 250, 0.35);
            }

            .dark-mode .faq-pill:hover {
                background: #1a6bdb;
                color: #ffffff;
            }

            .dark-mode .chatbot-input-area {
                background: #111827;
                border-top-color: rgba(255, 255, 255, 0.08);
            }

            .dark-mode .chatbot-input-area input {
                background: #1f2937;
                border-color: #374151;
                color: #f3f4f6;
            }

            .dark-mode .chatbot-input-area input:focus {
                background: #111827;
                border-color: #38bdf8;
            }

            .dark-mode .chatbot-input-area button {
                background: #1a6bdb;
                color: #ffffff;
            }

            .dark-mode .chatbot-input-area button:hover {
                background: #2563eb;
            }

            /* Mobile adjustment */
            @media (max-width: 600px) {
                .masar-chatbot-btn {
                    bottom: 16px;
                    left: 18px;
                    right: auto;
                }
                .edge-robot-inner {
                    width: 64px;
                    height: 78px;
                }
                .edge-robot-head {
                    width: 58px;
                    height: 38px;
                }
                .edge-robot-screen {
                    width: 44px;
                    height: 22px;
                }
                .edge-robot-torso {
                    width: 44px;
                    height: 26px;
                }
                .edge-robot-bubble {
                    display: none;
                }
                .masar-chatbot-window {
                    bottom: 95px;
                    right: 10px;
                    left: 10px;
                    width: auto;
                    height: 72vh;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // 🤖 Create Robot Chatbot Launcher
    const botBtn = document.createElement('div');
    botBtn.className = 'masar-chatbot-btn';
    botBtn.id = 'masarChatbotBtn';
    botBtn.setAttribute('title', 'المساعد الذكي EDGE');
    botBtn.innerHTML = `
        <div class="edge-robot-bubble" id="edgeRobotBubble">مساعد EDGE الذكي 💬</div>
        <div class="edge-robot-inner">
            <div class="edge-robot-antenna"></div>
            <div class="edge-robot-head">
                <div class="edge-robot-screen">
                    <div class="edge-robot-eye"></div>
                    <div class="edge-robot-eye"></div>
                </div>
            </div>
            <div class="edge-robot-torso">
                <span class="edge-robot-badge">EDGE</span>
            </div>
            <div class="edge-robot-thruster"></div>
        </div>
    `;

    const botWindow = document.createElement('div');
    botWindow.className = 'masar-chatbot-window';
    botWindow.id = 'masarChatbotWindow';

    const userName = currentUser ? currentUser.firstName : 'طالبنا العزيز';
    const safeUserName = String(userName).replace(/[<>]/g, '');
    window.masarChatHistory = [];

    botWindow.innerHTML = `
        <div class="chatbot-header">
            <div class="chatbot-header-info">
                <div class="chatbot-avatar-mini">🤖</div>
                <div>
                    <h4 style="margin:0; font-size:0.95rem; font-weight:800;">روبوت EDGE — المساعد الذكي</h4>
                    <span style="font-size:0.72rem; opacity:0.85;"><span class="chatbot-status"></span>جاهز لمساعدتك فوراً</span>
                </div>
            </div>
            <button class="chatbot-close-btn" id="chatbotCloseBtn" title="إغلاق">✕</button>
        </div>
        <div class="chatbot-messages" id="chatbotMessages">
            <div class="chat-msg bot">
                أهلاً بك يا <b>${safeUserName}</b> في منصة EDGE Academy! 🤖✨<br>
                أنا <b>روبوت EDGE</b>، مساعدك الذكي في المنصة.. اسألني عن الكورسات، شحن الأكواد، الامتحانات، أو أي شيء تحتاجه!
                <div class="chatbot-faq-container">
                    <span class="faq-pill" onclick="sendFaqRequest('كيف أشحن كود؟')">💳 كيف أشحن كود؟</span>
                    <span class="faq-pill" onclick="sendFaqRequest('كيف أدخل الامتحان؟')">📝 كيف أدخل الامتحان؟</span>
                    <span class="faq-pill" onclick="sendFaqRequest('المحاضرة لا تعمل')">🎬 المحاضرة لا تعمل</span>
                    <span class="faq-pill" onclick="sendFaqRequest('رقم الدعم الفني')">📞 رقم الدعم الفني</span>
                </div>
            </div>
        </div>
        <form class="chatbot-input-area" id="chatbotForm">
            <input type="text" id="chatbotInput" placeholder="اكتب سؤالك هنا لروبوت EDGE..." autocomplete="off">
            <button type="button" id="chatbotSendBtn">إرسال</button>
        </form>
    `;

    document.body.appendChild(botBtn);
    document.body.appendChild(botWindow);

    // Robot Toggle Button
    botBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = botWindow.classList.toggle('active');
        const bubble = document.getElementById('edgeRobotBubble');
        if (bubble) {
            bubble.textContent = isOpen ? 'إغلاق المساعد ✕' : 'مساعد EDGE الذكي 💬';
        }
        if (isOpen) {
            setTimeout(() => {
                const inp = document.getElementById('chatbotInput');
                if (inp) inp.focus();
            }, 100);
        }
    });

    // Close Button
    const closeBtn = document.getElementById('chatbotCloseBtn');
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            botWindow.classList.remove('active');
            const bubble = document.getElementById('edgeRobotBubble');
            if (bubble) bubble.textContent = 'مساعد EDGE الذكي 💬';
        });
    }

    // Direct Form and Input Listeners (Foolproof binding)
    const form = botWindow.querySelector('#chatbotForm');
    const input = botWindow.querySelector('#chatbotInput');
    const sendBtn = botWindow.querySelector('#chatbotSendBtn');

    function doSubmitChat(e) {
        if (e) {
            if (e.preventDefault) e.preventDefault();
            if (e.stopPropagation) e.stopPropagation();
        }
        if (!input) return;
        const msg = String(input.value || '').trim();
        if (!msg) return;
        input.value = '';
        sendBotMessage(msg);
    }

    if (form) form.addEventListener('submit', doSubmitChat);
    if (sendBtn) sendBtn.addEventListener('click', doSubmitChat);
    if (input) {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                doSubmitChat(e);
            }
        });
    }

    // Close when clicking outside on document
    document.addEventListener('click', (e) => {
        if (botWindow.classList.contains('active') && !botWindow.contains(e.target) && !botBtn.contains(e.target)) {
            botWindow.classList.remove('active');
            const bubble = document.getElementById('edgeRobotBubble');
            if (bubble) bubble.textContent = 'مساعد EDGE الذكي 💬';
        }
    });
}

// Global hook for FAQ pill buttons
window.sendFaqRequest = function (faqText) {
    if (typeof sendBotMessage === 'function') {
        sendBotMessage(faqText);
    }
};

window.handleBotSendMessage = function (event) {
    if (event && event.preventDefault) event.preventDefault();
    const input = document.getElementById('chatbotInput');
    if (!input) return;
    const msgText = String(input.value || '').trim();
    if (!msgText) return;
    input.value = '';
    sendBotMessage(msgText);
};

async function sendBotMessage(message) {
    const input = document.getElementById('chatbotInput');
    const sendButton = document.getElementById('chatbotSendBtn') || document.querySelector('#chatbotForm button');
    if (!message) return;

    // 1. Immediately append user message to UI
    appendChatMessage(message, 'user');
    window.masarChatHistory = [...(window.masarChatHistory || []), { role: 'user', content: message }].slice(-10);

    // 2. Typing indicator
    const typing = appendChatMessage('روبوت EDGE يفكر... 🤖', 'bot typing');

    // 3. Instant client-side response for common greetings & fast questions
    const q = String(message).trim().toLowerCase();
    if (/^(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم|صباح الخير|مساء الخير|هلا|هاي|hi|hello)$/.test(q)) {
        setTimeout(() => {
            if (typing && typing.parentNode) typing.remove();
            appendChatMessage('أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy.. أنا هنا لمساعدتك في أي سؤال عن الكورسات، المحاضرات، الامتحانات، وشحن الأكواد!', 'bot');
        }, 200);
        return;
    }
    if (/^(شكرا|شكراً|تسلم|الله يخليك|تمام)$/.test(q)) {
        setTimeout(() => {
            if (typing && typing.parentNode) typing.remove();
            appendChatMessage('العفو يا بطل! 🚀✨ أنا في خدمتك دايماً وأتمنى لك درجات ممتازة والتفوق دائماً.', 'bot');
        }, 200);
        return;
    }

    if (input) input.disabled = true;
    if (sendButton) sendButton.disabled = true;

    // Call server with 30s timeout for RAG + AI processing
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
        const response = await fetch(`${API_URL}/api/chat`, {
            method: 'POST',
            signal: controller.signal,
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message, history: window.masarChatHistory.slice(0, -1) })
        });
        clearTimeout(timeoutId);
        const data = await response.json().catch(() => ({}));
        if (typing && typing.parentNode) typing.remove();
        if (response.ok && data && data.success && data.reply) {
            appendChatMessage(data.reply, 'bot');
            window.masarChatHistory = [...window.masarChatHistory, { role: 'assistant', content: data.reply }].slice(-10);
        } else {
            appendChatMessage(getLocalChatFallback(message), 'bot');
        }
    } catch (error) {
        clearTimeout(timeoutId);
        if (typing && typing.parentNode) typing.remove();
        appendChatMessage(getLocalChatFallback(message), 'bot');
    } finally {
        if (input) {
            input.disabled = false;
            input.focus();
        }
        if (sendButton) sendButton.disabled = false;
    }
}

function getLocalChatFallback(message) {
    const text = String(message || '').toLowerCase();
    if (/(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم)/.test(text)) {
        return 'أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy.. اسألني عن أي حاجة تحتاجها!';
    }
    if (/(نكت|نكتة|اضحك|ضحكني)/.test(text)) {
        return 'مرة طالب قال للمدرس: ينفع أتعلم من غير ما أذاكر؟ قاله: ينفع، بس النتيجة مش هتتعلم معاك 😄';
    }
    if (/(كود|شحن|تفعيل)/.test(text)) return 'لتفعيل كود محاضرة، افتح صفحة الكورسات ثم اختَر المحاضرة وأدخل كود الشحن في الحقل المخصص.';
    if (/(امتحان|اختبار|درجات)/.test(text)) return 'هتلاقي كافة الامتحانات المتاحة في قسم «الامتحانات» في القائمة العلوية.';
    if (/(دعم|فني|تواصل|واتس)/.test(text)) return 'يمكنك التواصل مع الدعم الفني عبر زر الواتساب أو رقم الدعم الموجود أسفل الصفحة الرئيسية.';
    return 'أنا روبوت EDGE، مساعدك الذكي! جاهز لمساعدتك في الكورسات والامتحانات وأكواد المنصة، اسألني في أي وقت 🤖✨';
}

function appendChatMessage(text, sender) {
    const container = document.getElementById('chatbotMessages');
    if (!container) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.innerHTML = String(text || '').replace(/\n/g, '<br>');
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return div;
}

function getBotRuleResponse(msg) {

    const q = msg.toLowerCase().trim();

    if (q.includes('كود') || q.includes('شحن') || q.includes('اشحن') || q.includes('تفعيل')) {

        return `لشحن أكواد السنتر وتفعيل الكورسات بحسابك، يرجى اتّباع الآتي [16]:

        <br>1. اذهب لصفحة <b>حسابي</b> الشخصي [16].

        <br>2. اختر خانة <b>شحن كود سنتر</b> من القائمة الجانبية [16].

        <br>3. قم بلصق الكود واضغط <b>تحقق</b> لتفعيل الكورس بحسابك للأبد [16]!`;

    }

    if (q.includes('امتحان') || q.includes('اختبار') || q.includes('حل') || q.includes('درجات')) {

        return `لدخول الامتحانات المدرسية المتاحة لصفك [2]:

        <br>1. اضغط على قسم <b>الامتحانات</b> في القائمة العلوية للموقع [2].

        <br>2. اختر الامتحان المخصص لمادتك واضغط <b>ابدأ الامتحان</b> [2].

        <br>âš ï¸ تنبيه هام: نظام الامتحانات مأمن بالكامل، لذا يرجى عدم مغادرة صفحة الامتحان أو التبديل لتبويبات أخرى لتفادي غلق الامتحان وتقديمه تلقائياً بحسابك [2]!`;

    }

    if (q.includes('لا تعمل') || q.includes('شغال') || q.includes('مشكلة') || q.includes('فيديو') || q.includes('صوت') || q.includes('يفتح')) {

        return `إذا واجهتك مشكلة في تشغيل المحاضرات، يرجى التحقق من الآتي [11]:

        <br>1. تأكد من تفعيل كود المحاضرة بحسابك أولاً [11].

        <br>2. تأكد من استقرار شبكة الإنترنت لديك وعمل تحديث (Refresh) للصفحة [11].

        <br>3. ننصح باستخدام متصفح <b>Google Chrome</b> لضمان عمل مشغل الحماية v3 بأعلى كفاءة [11].`;

    }

    if (q.includes('دعم') || q.includes('تواصل') || q.includes('رقم') || q.includes('المشرف') || q.includes('واتس')) {

        return `يمكنك التواصل المباشر مع مشرفي الدعم الفني والتعليمي لمنصة EDGE Academy عبر الواتساب على هذا الرقم [11]:

        <br><b style="color:#06d6a0; font-size:1.05rem;">01556448880</b> (مسار ميديا) [11].

        نحن متواجدون لخدمتك ومساعدتك دائماً 💚!`;

    }

    return `عذراً يا بطل، لم أفهم سؤالك بدقة 🧠. يمكنك تجربة اختيار أحد الأسئلة الجاهزة المخصصة بالبطاقات العلوية، أو التواصل المباشر مع الدعم الفني للمنصة عبر واتساب على الرقم <b style="color:#dda852;">01556448880</b> وسنقوم بحل مشكلتك فوراً [11]!`;

}

// ==========================================

// 8. Banners & Slider (Hero Banner)

// ==========================================

async function loadHomeBanners() {
    const track = document.getElementById('heroSlidesTrack');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    const pagination = document.getElementById('heroPagination');
    const bannerArea = document.getElementById('main-hero-area');
    const introScroll = document.querySelector('.home-intro-scroll');
    if (!track || !bannerArea) return;

    bannerArea.hidden = true;
    if (introScroll) introScroll.hidden = true;
    if (prevBtn) prevBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
    if (pagination) pagination.replaceChildren();

    try {
        const data = await fetchJsonWithTimeout(`${API_URL}/api/banners`, 5000);
        const banners = data.success && Array.isArray(data.banners) ? data.banners : [];
        if (!banners.length) {
            track.replaceChildren();
            return;
        }

        let slidesHTML = '';
        let dotsHTML = '';
        banners.forEach((b, idx) => {
            const activeClass = idx === 0 ? 'active' : '';
            const clickAttr = b.link ? `style="cursor: pointer;" onclick="window.open('${b.link}', '_blank')"` : '';
            const bannerImgUrl = resolveImg(b.imagePath);
            slidesHTML += `
                <div class="hero-slide hero-slide--img ${activeClass}" ${clickAttr} style="background-image: url('${bannerImgUrl}'); position: absolute; inset: 0; transition: opacity 0.7s ease; opacity: ${idx === 0 ? '1' : '0'}; background-size: cover !important; background-position: center center !important; background-repeat: no-repeat !important; width: 100% !important; height: 100% !important;">
                    ${b.title ? `<div class="hero-banner-caption">${b.title}</div>` : ''}
                </div>
            `;
            dotsHTML += `<span class="hp-dot ${idx === 0 ? 'active' : ''}" onclick="goToHeroSlide(${idx})"></span>`;
        });

        track.innerHTML = slidesHTML;
        if (pagination) pagination.innerHTML = dotsHTML;
        bannerArea.hidden = false;
        if (introScroll) introScroll.hidden = false;

        if (banners.length > 1) {
            if (prevBtn) prevBtn.style.display = 'flex';
            if (nextBtn) nextBtn.style.display = 'flex';
            startAutoHeroSlider();
        }
    } catch (err) {
        console.error('Error loading home banners:', err);
    }
}

window.heroSlide = function (direction) {

    const slides = document.querySelectorAll('.hero-slide');

    if (slides.length <= 1) return;

    slides[currentHeroSlideIdx].classList.remove('active');

    slides[currentHeroSlideIdx].style.opacity = '0';

    currentHeroSlideIdx = (currentHeroSlideIdx + direction + slides.length) % slides.length;

    slides[currentHeroSlideIdx].classList.add('active');

    slides[currentHeroSlideIdx].style.opacity = '1';

    updateHeroDots();

    resetHeroTimer();

};

window.goToHeroSlide = function (idx) {

    const slides = document.querySelectorAll('.hero-slide');

    if (slides.length <= 1) return;

    slides[currentHeroSlideIdx].classList.remove('active');

    slides[currentHeroSlideIdx].style.opacity = '0';

    currentHeroSlideIdx = idx;

    slides[currentHeroSlideIdx].classList.add('active');

    slides[currentHeroSlideIdx].style.opacity = '1';

    updateHeroDots();

    resetHeroTimer();

};

function updateHeroDots() {

    const dots = document.querySelectorAll('.hp-dot');

    dots.forEach((dot, i) => {

        dot.classList.toggle('active', i === currentHeroSlideIdx);

    });

}

function startAutoHeroSlider() {

    if (heroSliderTimer) clearInterval(heroSliderTimer);

    heroSliderTimer = setInterval(() => {

        window.heroSlide(1);

    }, 5000);

}

function resetHeroTimer() {

    if (heroSliderTimer) {

        clearInterval(heroSliderTimer);

        startAutoHeroSlider();

    }

}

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

// ==========================================

// 10. Lectures & Course Subscription

// ==========================================

function renderVideos() {

    const container = document.getElementById('latest-videos');

    const section = document.getElementById('latest-videos-section');

    if (!container) return;

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    const studentGrade = getCatalogueGrade(currentUser);

    // Courses and standalone lectures may coexist.  Do not hide a teacher's
    // standalone lecture merely because another course exists on the platform.
    const visibleCourses = (courses || []).filter(course => {
        if (course.hidden) return false;
        if (!isAudienceVisibleToUser(course, currentUser)) return false;
        if (!['university', 'professional'].includes(course.audienceType) && studentGrade && course.grades && course.grades.length > 0) {
            return course.grades.includes(studentGrade);
        }
        return true;
    });
    const visibleStandaloneVideos = (videos || []).filter(video => {
        if (video.courseId) return false;
        if (video.hidden === true || video.hidden === 'true') return false;
        if (!isAudienceVisibleToUser(video, currentUser)) return false;
        if (!['university', 'professional'].includes(video.audienceType) && studentGrade && video.grades && video.grades.length > 0) {
            return video.grades.includes(studentGrade);
        }
        return true;
    });
    const itemsToDisplay = [
        ...visibleCourses.map(course => ({ ...course, _isStandaloneVideo: false })),
        ...visibleStandaloneVideos.map(video => ({ ...video, _isStandaloneVideo: true }))
    ];

    if (itemsToDisplay.length === 0) {

        if (section) section.style.display = 'block';

        container.innerHTML = '<p style="color: var(--gray); text-align: center; width: 100%; padding: 24px 0;">لا توجد كورسات متاحة لهذا الاختيار حالياً.</p>';

        return;

    }

    if (section) section.style.display = 'block';

    const enrolledCourseIds = currentUser ? (currentUser.subscribedCourses || []).map(e => {
        if (typeof e === 'string') return e;
        return String(e.courseId || e._id || '');
    }).filter(Boolean) : [];
    const enrolledVideoIds = currentUser ? (currentUser.subscribedVideos || []).map(entry => String(
        typeof entry === 'string' ? entry : (entry.videoId?._id || entry.videoId || entry._id || '')
    )).filter(Boolean) : [];
    const isAdmin = currentUser && (currentUser.role === 'admin' || currentUser.isAdmin === true);

    container.innerHTML = itemsToDisplay.map((item, index) => {
        const itemId = String(item._id);
        const isStandaloneVideo = item._isStandaloneVideo === true;
        const isSubscribed = isStandaloneVideo ? enrolledVideoIds.includes(itemId) : enrolledCourseIds.includes(itemId);
        const isFreeOpen = item.isFreeOpen === true || (item.isFreeOpen == null && item.requiresCode !== true && (item.price == null || Number(item.price) === 0));
        const destUrl = isStandaloneVideo ? `watch?videoId=${itemId}&code=ALREADY_SUBSCRIBED` : `course-view?id=${itemId}`;
        const subscribeUrl = isStandaloneVideo ? `javascript:watchVideo('${itemId}')` : (isSubscribed ? destUrl : `course-view?id=${itemId}&activate=1`);

        const priceLabelText = isFreeOpen
            ? 'مجاني'
            : (item.price > 0 ? `${item.price} جنية` : 'مجاني بكود');
        const priceBadgeClass = isFreeOpen ? 'course-price-badge-overlay free' : 'course-price-badge-overlay';

        const enterBtn = isStandaloneVideo
            ? `<a href="javascript:watchVideo('${itemId}')" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">${isSubscribed || isFreeOpen || isAdmin ? 'مشاهدة المحاضرة' : 'الاشتراك في المحاضرة'}</a>`
            : `<a href="${destUrl}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">الدخول للكورس</a>`;

        let actionButtonHTML;
        if (isFreeOpen) {
            actionButtonHTML = `<a href="${isStandaloneVideo ? `javascript:watchVideo('${itemId}')` : destUrl}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${isStandaloneVideo ? (isSubscribed ? 'مشاهدة المحاضرة' : 'الاشتراك مجاناً') : 'مشاهدة الكورس مجاناً !'}
            </a>`;
        } else if (isSubscribed || (!isStandaloneVideo && isAdmin)) {
            actionButtonHTML = `<a href="${isStandaloneVideo ? `javascript:watchVideo('${itemId}')` : destUrl}" class="edge-button edge-button--primary btn-join btn-enrolled-green" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${isStandaloneVideo ? 'مشاهدة المحاضرة' : 'الدخول للكورس'}
            </a>`;
        } else {
            actionButtonHTML = `<a href="${subscribeUrl}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                ${isStandaloneVideo ? 'الاشتراك في المحاضرة !' : 'الإشتراك في الكورس !'}
            </a>`;
        }

        // Meta info (Teacher name & lecture count)
        const tName = item.teacherName || (teachers.find(t => t._id === item.teacherId)?.name) || '';
        const tSubject = item.teacherSubject || (teachers.find(t => t._id === item.teacherId)?.subjectAr) || '';
        const teacherMeta = tName ? `<div class="course-card-teacher"><i class="fas fa-chalkboard-teacher"></i>${escapeCardHtml(tName)}${tSubject ? ` <span>· ${escapeCardHtml(tSubject)}</span>` : ''}</div>` : '';
        const lecturesMeta = isStandaloneVideo
            ? '<span class="course-content-count"><i class="fas fa-play-circle"></i> محاضرة منفصلة</span>'
            : (item.videoCount ? `<span class="course-content-count"><i class="fas fa-video"></i> ${item.videoCount} محاضرة</span>` : '');
        const engagementMeta = isStandaloneVideo
            ? `<span class="course-content-count"><i class="fas fa-eye"></i> ${Math.max(0, Number(item.viewCount) || 0).toLocaleString('ar-EG')} مشاهدة</span>`
            : `<span class="course-content-count"><i class="fas fa-users"></i> ${Math.max(0, Number(item.subscriberCount) || 0).toLocaleString('ar-EG')} مشترك</span>`;
        const cardDate = formatCardDate(isStandaloneVideo ? (item.startDate || item.createdAt) : item.createdAt);
        const details = String(item.description || '').trim();

        return `
            <div class="course-card course-card-featured" data-course-index="${index}" onclick="${isStandaloneVideo ? '' : `location.href='${destUrl}'`}">
                <div class="course-thumb-wrap">
                    <span class="${priceBadgeClass}">${priceLabelText}</span>
                    <img src="${resolveImg(item.imagePath || item.image) || 'imges/st.jpg'}" class="course-thumb" alt="${escapeCardHtml(item.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                </div>
                <div class="course-body">
                    <div class="course-grade-row">${cardGradesMarkup(item.grades)}</div>
                    <h3 class="course-title">${escapeCardHtml(item.title)}</h3>
                    ${teacherMeta}
                    ${details ? `<p class="course-description">${escapeCardHtml(details)}</p>` : ''}
                    <div class="course-info-row">
                        ${lecturesMeta}
                        ${engagementMeta}
                        ${cardDate ? `<span class="course-date"><i class="far fa-calendar-alt"></i> ${cardDate}</span>` : ''}
                    </div>
                    <div class="course-price course-price-prominent">${priceLabelText}</div>
                    <div class="course-btns">${isFreeOpen || isSubscribed || isAdmin ? enterBtn : actionButtonHTML}</div>
                </div>
            </div>
        `;
    }).join('');

    setupLatestCourseCarousel(container);
}

window.scrollLatestCourses = function (direction) {
    const container = document.getElementById('latest-videos');
    if (!container) return;
    const cards = Array.from(container.querySelectorAll('.course-card, .video-card'));
    if (!cards.length) return;
    const step = Math.sign(Number(direction) || 0);
    if (!step) return;
    const current = Math.max(0, Math.min(
        cards.length - 1,
        Number(container.dataset.activeCourseIndex || findNearestLatestCourseIndex(container, cards))
    ));
    const currentCard = cards[current];
    if (!currentCard) return;
    const currentCenter = currentCard.getBoundingClientRect().left + (currentCard.offsetWidth / 2);
    const candidates = cards.map((card, index) => ({
        index,
        center: card.getBoundingClientRect().left + (card.offsetWidth / 2)
    })).filter(card => step > 0 ? card.center > currentCenter : card.center < currentCenter);
    candidates.sort((a, b) => Math.abs(a.center - currentCenter) - Math.abs(b.center - currentCenter));
    if (candidates.length) scrollLatestCourseTo(candidates[0].index);
};

function findNearestLatestCourseIndex(container, cards) {
    const center = container.getBoundingClientRect().left + (container.clientWidth / 2);
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const distance = Math.abs((rect.left + rect.width / 2) - center);
        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = index;
        }
    });
    return nearestIndex;
}

function setupLatestCourseCarousel(container) {
    const dots = document.getElementById('latestVideosDots');
    const cards = Array.from(container.querySelectorAll('.course-card, .video-card'));
    if (!dots) return;
    dots.innerHTML = cards.map((_, index) => `<button type="button" class="course-carousel-dot" aria-label="الكورس ${index + 1}" onclick="scrollLatestCourseTo(${index})"></button>`).join('');
    let frame;
    container.onscroll = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
            setLatestCourseDot(findNearestLatestCourseIndex(container, cards));
        });
    };
    setLatestCourseDot(findNearestLatestCourseIndex(container, cards));
}

function setLatestCourseDot(index) {
    const container = document.getElementById('latest-videos');
    if (container) container.dataset.activeCourseIndex = String(index);
    document.querySelectorAll('#latestVideosDots .course-carousel-dot').forEach((dot, dotIndex) => {
        const active = dotIndex === index;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
}

window.scrollLatestCourseTo = function (index) {
    const container = document.getElementById('latest-videos');
    if (!container) return;
    const cards = Array.from(container.querySelectorAll('.course-card, .video-card'));
    const target = Math.max(0, Math.min(cards.length - 1, Number(index) || 0));
    const card = cards[target];
    if (!card) return;
    setLatestCourseDot(target);
    const cardRect = card.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const cardCenter = cardRect.left + (cardRect.width / 2);
    const containerCenter = containerRect.left + (container.clientWidth / 2);
    container.scrollBy({ left: cardCenter - containerCenter, behavior: 'smooth' });
};

// ==========================================
// COURSES LIBRARY PAGE (courses.html)
// ==========================================
let _coursesLibraryData = [];
let _coursesLibraryTeacherFilter = 'all';

function renderCoursesLibrary() {
    const grid = document.getElementById('coursesGrid');
    if (!grid) return; // not on courses page

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const studentGrade = getCatalogueGrade(currentUser);

    const visibleCourses = (courses || []).filter(course => {
        if (course.hidden) return false;
        if (!isAudienceVisibleToUser(course, currentUser)) return false;
        if (!['university', 'professional'].includes(course.audienceType) && studentGrade && course.grades && course.grades.length > 0) {
            return course.grades.includes(studentGrade);
        }
        return true;
    }).map(course => ({ ...course, _isStandaloneVideo: false }));
    const visibleStandaloneVideos = (videos || []).filter(video => {
        if (video.courseId || video.hidden === true || video.hidden === 'true') return false;
        if (!isAudienceVisibleToUser(video, currentUser)) return false;
        if (!['university', 'professional'].includes(video.audienceType) && studentGrade && video.grades && video.grades.length > 0) {
            return video.grades.includes(studentGrade);
        }
        return true;
    }).map(video => ({ ...video, _isStandaloneVideo: true }));
    _coursesLibraryData = [...visibleCourses, ...visibleStandaloneVideos];

    // Build teacher filter chips
    _buildTeacherChips();
    applyCoursesFilter();
}

function _buildTeacherChips() {
    const chipsContainer = document.getElementById('teacherChips');
    if (!chipsContainer) return;

    const seenTeachers = new Map();
    _coursesLibraryData.forEach(item => {
        const teacherId = String(item.teacherId || '');
        if (teacherId && !seenTeachers.has(teacherId)) {
            seenTeachers.set(teacherId, {
                id: teacherId,
                name: item.teacherName || (teachers.find(teacher => String(teacher._id) === teacherId)?.name) || 'معلم',
                image: item.teacherImage || (teachers.find(teacher => String(teacher._id) === teacherId)?.imagePath) || ''
            });
        }
    });

    // Keep "الكل" chip and inject teacher chips
    const allChipHTML = `<button class="filter-chip active" data-teacher-id="all" onclick="filterByTeacher('all', this)"><i class="fas fa-border-all"></i> الكل</button>`;
    const teacherChipsHTML = [...seenTeachers.values()].map(t => {
        const img = t.image ? `<img src="${resolveImg(t.image)}" onerror="this.style.display='none'">` : '';
        return `<button class="filter-chip" data-teacher-id="${escapeCardHtml(t.id)}" onclick="filterByTeacher('${escapeCardHtml(t.id)}', this)">${img} ${escapeCardHtml(t.name)}</button>`;
    }).join('');

    chipsContainer.innerHTML = allChipHTML + teacherChipsHTML;
}

function filterByTeacher(teacherId, btn) {
    _coursesLibraryTeacherFilter = teacherId;
    document.querySelectorAll('#teacherChips .filter-chip').forEach(c => c.classList.remove('active'));
    if (btn) btn.classList.add('active');
    applyCoursesFilter();
}

function applyCoursesFilter() {
    const grid = document.getElementById('coursesGrid');
    const resultsInfo = document.getElementById('coursesResultsInfo');
    const searchInput = document.getElementById('coursesSearchInput');
    if (!grid) return;

    const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const enrolledCourseIds = currentUser ? (currentUser.subscribedCourses || []).map(e => String(e.courseId || e._id || '')).filter(Boolean) : [];
    const enrolledVideoIds = currentUser ? (currentUser.subscribedVideos || []).map(entry => String(
        typeof entry === 'string' ? entry : (entry.videoId?._id || entry.videoId || entry._id || '')
    )).filter(Boolean) : [];
    const isAdmin = currentUser && (currentUser.role === 'admin' || currentUser.isAdmin === true);

    let filtered = _coursesLibraryData;

    // Filter by teacher
    if (_coursesLibraryTeacherFilter !== 'all') {
        filtered = filtered.filter(item => String(item.teacherId || '') === _coursesLibraryTeacherFilter);
    }

    // Filter by search
    if (searchTerm) {
        filtered = filtered.filter(item =>
            (item.title || '').toLowerCase().includes(searchTerm) ||
            (item.teacherName || '').toLowerCase().includes(searchTerm) ||
            (item.description || '').toLowerCase().includes(searchTerm)
        );
    }

    if (resultsInfo) {
        resultsInfo.innerHTML = filtered.length > 0
            ? `عدد الكورسات والمحاضرات: <span>${filtered.length}</span>`
            : '&nbsp;';
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="courses-empty"><i class="fas fa-search"></i><h3>لا توجد نتائج</h3><p>جرب البحث بكلمة مختلفة أو غيّر الفلتر</p></div>`;
        return;
    }

    grid.innerHTML = filtered.map(item => {
        if (item._isStandaloneVideo) {
            const videoId = String(item._id);
            const isSubscribed = enrolledVideoIds.includes(videoId);
            const isFreeOpen = item.isFreeOpen === true || (item.isFreeOpen == null && item.requiresCode !== true && (item.price == null || Number(item.price) === 0));
            const priceLabelText = isFreeOpen ? 'مجاني' : (item.price > 0 ? `${item.price} جنية` : 'مجاني بكود');
            const priceBadgeClass = isFreeOpen ? 'course-price-badge-overlay free' : 'course-price-badge-overlay';
            const teacherName = item.teacherName || (teachers.find(teacher => String(teacher._id) === String(item.teacherId))?.name) || '';
            const teacherImage = item.teacherImage || (teachers.find(teacher => String(teacher._id) === String(item.teacherId))?.imagePath) || '';
            const teacherBadge = teacherName ? `<div class="course-card-teacher">${teacherImage ? `<img src="${resolveImg(teacherImage)}" alt="" onerror="this.style.display='none'">` : '<i class="fas fa-chalkboard-teacher"></i>'}<span>${escapeCardHtml(teacherName)}</span></div>` : '';
            const viewCountMeta = `<span class="course-content-count"><i class="fas fa-eye"></i> ${Math.max(0, Number(item.viewCount) || 0).toLocaleString('ar-EG')} مشاهدة</span>`;
            const cardDate = formatCardDate(item.startDate || item.createdAt);
            const details = String(item.description || '').trim();
            const actionLabel = isSubscribed ? 'مشاهدة المحاضرة' : isFreeOpen ? 'الاشتراك مجاناً' : 'الاشتراك في المحاضرة';
            return `
            <div class="course-card course-card-featured" onclick="watchVideo('${videoId}')">
                <div class="course-thumb-wrap">
                    <span class="${priceBadgeClass}">${priceLabelText}</span>
                    <img src="${resolveImg(item.imagePath || item.image) || 'imges/st.jpg'}" class="course-thumb" alt="${escapeCardHtml(item.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                </div>
                <div class="course-body">
                    <div class="course-grade-row">${cardAudienceMarkup(item)}</div>
                    <h3 class="course-title">${escapeCardHtml(item.title)}</h3>
                    ${teacherBadge}
                    ${details ? `<p class="course-description">${escapeCardHtml(details)}</p>` : ''}
                    <div class="course-info-row">
                        <span class="course-content-count"><i class="fas fa-play-circle"></i> محاضرة منفصلة</span>
                        ${viewCountMeta}
                        ${cardDate ? `<span class="course-date"><i class="far fa-calendar-alt"></i> ${cardDate}</span>` : ''}
                    </div>
                    <div class="course-price course-price-prominent">${priceLabelText}</div>
                    <div class="course-btns"><a href="javascript:watchVideo('${videoId}')" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()"><i class="fas fa-play"></i> ${actionLabel}</a></div>
                </div>
            </div>`;
        }

        const course = item;
        const courseId = String(course._id);
        const isSubscribed = enrolledCourseIds.includes(courseId);
        const isFreeOpen = course.isFreeOpen === true || (course.isFreeOpen == null && course.requiresCode !== true && (course.price == null || Number(course.price) === 0));
        const destUrl = `course-view?id=${courseId}`;
        const subscribeUrl = isSubscribed ? destUrl : `course-view?id=${courseId}&activate=1`;

        const priceLabelText = isFreeOpen ? 'مجاني' : (course.price > 0 ? `${course.price} جنية` : 'مجاني بكود');
        const priceBadgeClass = isFreeOpen ? 'course-price-badge-overlay free' : 'course-price-badge-overlay';

        const tName = course.teacherName || (teachers.find(t => t._id === course.teacherId)?.name) || '';
        const tImg = course.teacherImage || (teachers.find(t => t._id === course.teacherId)?.imagePath) || '';
        const teacherBadge = tName ? `<div class="course-card-teacher">${tImg ? `<img src="${resolveImg(tImg)}" alt="" onerror="this.style.display='none'">` : '<i class="fas fa-chalkboard-teacher"></i>'}<span>${escapeCardHtml(tName)}</span></div>` : '';
        const lecturesMeta = course.videoCount ? `<span class="course-content-count"><i class="fas fa-video"></i> ${course.videoCount} محاضرة</span>` : '';
        const subscriberCountMeta = `<span class="course-content-count"><i class="fas fa-users"></i> ${Math.max(0, Number(course.subscriberCount) || 0).toLocaleString('ar-EG')} مشترك</span>`;
        const cardDate = formatCardDate(course.createdAt);
        const details = String(course.description || '').trim();

        let actionBtn;
        if (isFreeOpen || isSubscribed || isAdmin) {
            actionBtn = `<a href="${destUrl}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()"><i class="fas fa-play"></i> الدخول للكورس</a>`;
        } else {
            actionBtn = `<a href="${subscribeUrl}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">الاشتراك في الكورس</a>`;
        }

        return `
        <div class="course-card course-card-featured" onclick="location.href='${destUrl}'">
            <div class="course-thumb-wrap">
                <span class="${priceBadgeClass}">${priceLabelText}</span>
                <img src="${resolveImg(course.imagePath || course.image) || 'imges/st.jpg'}" class="course-thumb" alt="${escapeCardHtml(course.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
            </div>
            <div class="course-body">
                <div class="course-grade-row">${cardAudienceMarkup(course)}</div>
                <h3 class="course-title">${escapeCardHtml(course.title)}</h3>
                ${teacherBadge}
                ${details ? `<p class="course-description">${escapeCardHtml(details)}</p>` : ''}
                <div class="course-info-row">
                    ${lecturesMeta}
                    ${subscriberCountMeta}
                    ${cardDate ? `<span class="course-date"><i class="far fa-calendar-alt"></i> ${cardDate}</span>` : ''}
                </div>
                <div class="course-price course-price-prominent">${priceLabelText}</div>
                <div class="course-btns">${actionBtn}</div>
            </div>
        </div>`;
    }).join('');
}

async function watchVideo(videoId) {

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser) {

        alert('يرجى تسجيل الدخول أولاً');

        window.location.href = 'login';

        return;

    }

    // Free lectures require a one-click subscription too, so the teacher can
    // see every enrolled student in the watcher list.
    let videoObj = (window._allVideos || []).find(v => String(v._id) === String(videoId));
    if (!videoObj) {
        try {
            const catalogueRes = await fetch(`${API_URL}/api/videos`, { credentials: 'same-origin' });
            const catalogue = catalogueRes.ok ? await catalogueRes.json() : [];
            if (Array.isArray(catalogue)) {
                window._allVideos = catalogue;
                videoObj = catalogue.find(video => String(video._id) === String(videoId));
            }
        } catch (err) {
            console.warn('Could not load video details before activation:', err);
        }
    }
    const isSubscribed = (currentUser.subscribedVideos || []).some(entry =>
        String(typeof entry === 'object' ? (entry.videoId?._id || entry.videoId || entry._id || '') : entry) === String(videoId)
    );

    const isAdmin = currentUser.role === 'admin' || currentUser.phone === '01556448880' || currentUser.phone === '01234567890';

    const enrolledCourseIds = (currentUser.subscribedCourses || []).map(entry =>
        String(typeof entry === 'string' ? entry : (entry.courseId || entry._id || ''))
    );
    if (videoObj?.courseId) {
        if (!isAdmin && !enrolledCourseIds.includes(String(videoObj.courseId))) {
            window.location.href = `course-view?id=${encodeURIComponent(videoObj.courseId)}&activate=1`;
            return;
        }
        if (!isAdmin) {
            window.location.href = `watch?videoId=${encodeURIComponent(videoId)}&code=ALREADY_SUBSCRIBED`;
            return;
        }
    }

    if (isSubscribed || isAdmin) {

        window.location.href = `watch?videoId=${videoId}&code=ALREADY_SUBSCRIBED`;

        return;

    }

    const mayBeFree = videoObj && (videoObj.price === null || videoObj.price === undefined || Number(videoObj.price) === 0);
    if (mayBeFree) {
        try {
            const freeRes = await fetch(`${API_URL}/api/users/${currentUser._id}/subscribe-free`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ videoId })
            });
            const freeData = await freeRes.json();
            if (freeRes.ok && freeData.success) {
                currentUser.subscribedVideos = currentUser.subscribedVideos || [];
                if (!currentUser.subscribedVideos.includes(videoId)) currentUser.subscribedVideos.push(videoId);
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                await Swal.fire({ title: 'تم الاشتراك بنجاح!', text: 'تمت إضافة المحاضرة إلى حسابك ويمكنك مشاهدتها الآن.', icon: 'success', confirmButtonText: 'ابدأ المشاهدة', confirmButtonColor: '#2ca772' });
                window.location.href = `watch?videoId=${videoId}&code=ALREADY_SUBSCRIBED`;
                return;
            }
            if (!freeData.requiresCode) {
                await Swal.fire({ title: 'تعذّر الاشتراك', text: freeData.message || 'حدث خطأ أثناء الاشتراك المجاني.', icon: 'error' });
                return;
            }
        } catch (err) {
            console.error('Free subscription error:', err);
            await Swal.fire({ title: 'تعذّر الاتصال', text: 'تعذّر تسجيل الاشتراك المجاني الآن.', icon: 'error' });
            return;
        }
    }

    // Double check on backend for device compatibility / sync

    try {

        const res = await fetch(`${API_URL}/api/codes/verify`, {

            method: 'POST',

            headers: { 'Content-Type': 'application/json' },

            body: JSON.stringify({ codeStr: null, videoId, studentId: currentUser._id })

        });

        const data = await res.json();

        if (data.success && data.alreadySubscribed) {

            currentUser.subscribedVideos = currentUser.subscribedVideos || [];

            if (!currentUser.subscribedVideos.includes(videoId)) {

                currentUser.subscribedVideos.push(videoId);

                localStorage.setItem('currentUser', JSON.stringify(currentUser));

            }

            window.location.href = `watch?videoId=${videoId}&code=ALREADY_SUBSCRIBED`;

            return;

        }

    } catch (e) {

        // Continue fallback flow

    }

    const activationChoice = await Swal.fire({

        title: 'تفعيل المحاضرة',

        text: 'أدخل كود التفعيل للاشتراك في هذه المحاضرة وتفعيلها في بروفايلك:',

        input: 'text',

        inputPlaceholder: 'أدخل الكود هنا',

        icon: 'info',

        showCancelButton: true,

        confirmButtonText: 'تفعيل الآن',

        cancelButtonText: 'إلغاء',

        confirmButtonColor: '#2ca772',

        cancelButtonColor: '#e74c3c',

        inputValidator: (value) => {

            if (!value) return 'يرجى إدخال الكود!';

        }

    });

    const code = activationChoice.value;
    if (!activationChoice.isConfirmed || !code) return;

    Swal.fire({

        title: 'جاري التحقق...',

        text: 'يرجى الانتظار بينما نتحقق من الكود',

        allowOutsideClick: false,

        didOpen: () => { Swal.showLoading(); }

    });

    fetch(`${API_URL}/api/codes/verify`, {

        method: 'POST',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ codeStr: code.trim().toUpperCase(), videoId, studentId: currentUser._id })

    })

        .then(res => res.json())

        .then(data => {

            if (data.success) {

                currentUser.subscribedVideos = currentUser.subscribedVideos || [];

                if (!currentUser.subscribedVideos.includes(videoId)) {

                    currentUser.subscribedVideos.push(videoId);

                    localStorage.setItem('currentUser', JSON.stringify(currentUser));

                }

                Swal.fire({

                    title: 'عملية ناجحة!',

                    text: '🎉 تم الاشتراك في المحاضرة بنجاح وتم تفعيلها في بروفايلك!',

                    icon: 'success',

                    confirmButtonText: 'ابدأ المشاهدة',

                    confirmButtonColor: '#2ca772'

                }).then(() => {

                    const codeParam = data.code ? data.code.code : 'ALREADY_SUBSCRIBED';

                    window.location.href = `watch?videoId=${videoId}&code=${codeParam}`;

                });

            } else {

                Swal.fire({

                    title: 'خطأ في الكود',

                    text: data.message,

                    icon: 'error',

                    confirmButtonText: 'حسناً',

                    confirmButtonColor: '#e74c3c'

                });

            }

        })

        .catch(err => {

            console.error(err);

            Swal.fire({

                title: 'خطأ في الاتصال',

                text: 'حدث خطأ في الاتصال بالسيرفر. يرجى المحاولة لاحقاً',

                icon: 'warning',

                confirmButtonText: 'حسناً',

                confirmButtonColor: '#e74c3c'

            });

        });

}

window.subscribeVideo = function (videoId) {
    return watchVideo(videoId);
};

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
        const profileUrl = `teacher-profile?id=${encodeURIComponent(teacher._id)}`;
        const teacherImg = escapeCardHtml(resolveImg(teacher.imagePath || teacher.image) || 'imges/man.png');
        const teacherName = escapeCardHtml(teacher.name || 'مدرس EDGE');
        const teacherSubject = escapeCardHtml(teacher.subjectAr || 'مدرس المادة');

        return `
            <a href="${escapeCardHtml(profileUrl)}" class="teacher-card" aria-label="عرض صفحة ${teacherName}">
                <div class="teacher-avatar-container">
                    <div class="teacher-avatar">
                        <img src="${teacherImg}" alt="${teacherName}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/man.png';">
                    </div>
                </div>
                <div class="teacher-card-meta">
                    <div class="teacher-card-info">
                        <h3 class="teacher-name">${teacherName}</h3>
                        <span class="teacher-subject">${teacherSubject}</span>
                    </div>
                </div>
            </a>
        `;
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

        "برمجه": "fa-laptop-code",
        "برمجة": "fa-laptop-code",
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

    wrapper.innerHTML = subjectsList.map(subject => {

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

                <div class="subject-icon-container"><i class="fas ${iconClass}"></i></div>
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

        dotsContainer.innerHTML = subjectsList.map((_, i) =>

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

// ==========================================

// 13. Student Profile Page

// ==========================================

async function loadFullProfile() {

    let user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) { window.location.href = 'login'; return; }

    // Refresh private account data from the server before showing balances and library state.
    try {
        const profileRes = await fetch(`${API_URL}/api/users/${encodeURIComponent(user._id)}`, walletRequestOptions({ cache: 'no-store' }));
        const profileData = profileRes.ok ? await profileRes.json() : null;
        if (profileData?.success && profileData.user) {
            user = Object.assign({}, user, profileData.user);
            localStorage.setItem('currentUser', JSON.stringify(user));
        }
    } catch (err) {
        console.warn('Could not refresh student profile from server:', err);
    }

    const studentEmail = `${user.username || 'student'}@edgeacademy.edu`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(studentEmail)}&color=111827&bgcolor=ffffff&margin=10`;

    const qrImg = document.getElementById('student-qr-img');
    const qrImgTab = document.getElementById('student-qr-img-tab');
    const modalQrImg = document.getElementById('modal-qr-img');
    const qrCodeVal = document.getElementById('student-qr-code-val');
    const qrCodeValTab = document.getElementById('student-qr-code-val-tab');
    const modalQrCodeVal = document.getElementById('modal-qr-code-val');

    if (qrImg) qrImg.src = qrUrl;
    if (qrImgTab) qrImgTab.src = qrUrl;
    if (modalQrImg) modalQrImg.src = qrUrl;
    if (qrCodeVal) qrCodeVal.textContent = studentEmail;
    if (qrCodeValTab) qrCodeValTab.textContent = studentEmail;
    if (modalQrCodeVal) modalQrCodeVal.textContent = studentEmail;

    // Set ID Pass Details
    const fullName = `${user.firstName || ''} ${user.secondName || ''} ${user.thirdName || ''} ${user.lastName || ''}`.replace(/\s+/g, ' ').trim() || 'طالب المنصة';
    const academicLabel = user.educationType === 'university'
        ? `طالب جامعي${user.university ? ` · ${user.university}` : ''}`
        : (user.grade || 'غير محدد');
    const idName = document.getElementById('id-card-student-name');
    const idGrade = document.getElementById('id-card-student-grade');
    const idPhone = document.getElementById('id-card-student-phone');

    if (idName) idName.textContent = fullName;
    if (idGrade) idGrade.textContent = user.educationType === 'university' ? (user.university || 'طالب جامعي') : academicLabel;
    if (idPhone) idPhone.textContent = user.phone || 'غير مسجل';

    const sideUserName = document.getElementById('sideUserName');

    const sideUserGrade = document.getElementById('sideUserGrade');

    const uName = document.getElementById('u-name');

    const uPhone = document.getElementById('u-phone');

    const uEmail = document.getElementById('u-email');

    const uGrade = document.getElementById('u-grade');

    if (sideUserName) sideUserName.textContent = user.firstName || '';

    if (sideUserGrade) sideUserGrade.textContent = academicLabel;

    if (uName) uName.textContent = fullName;

    if (uPhone) uPhone.textContent = user.phone || '';

    if (uEmail) {
        if (user.email && !user.email.includes('@masar.edu')) {
            uEmail.textContent = user.email;
        } else {
            uEmail.textContent = studentEmail;
        }
    }

    if (uGrade) uGrade.textContent = academicLabel;


    if (user.profileImage) {

        const pImg = document.getElementById('profileImg');

        if (pImg) pImg.src = user.profileImage;

    }

    const avatarInput = document.getElementById('avatarInput');
    if (avatarInput && !avatarInput.dataset.listenerAdded) {
        avatarInput.dataset.listenerAdded = 'true';
        avatarInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('avatar', file);

            try {
                const pImg = document.getElementById('profileImg');
                if (pImg) pImg.style.opacity = '0.5';

                const res = await fetch(`${API_URL}/api/users/${user._id}/avatar`, {
                    method: 'POST',
                    body: formData
                });
                const data = await res.json();
                if (data.success && data.imagePath) {
                    user.profileImage = data.imagePath;
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    if (pImg) {
                        pImg.src = data.imagePath;
                        pImg.style.opacity = '1';
                    }
                    const navAvatar = document.querySelector('.navbar-avatar');
                    if (navAvatar) navAvatar.src = data.imagePath;
                    alert('✅ تم تحديث الصورة الشخصية بنجاح!');
                } else {
                    alert('❌ خطأ: ' + (data.message || 'فشل رفع الصورة'));
                    if (pImg) pImg.style.opacity = '1';
                }
            } catch (err) {
                console.error(err);
                alert('❌ خطأ في الاتصال بالخادم لرفع الصورة');
                const pImg = document.getElementById('profileImg');
                if (pImg) pImg.style.opacity = '1';
            }
        });
    }

    const watchedVideoIds = new Set((user.watchedVideos || []).map(entry => String(
        typeof entry === 'object' ? (entry.videoId?._id || entry.videoId || '') : entry
    )).filter(Boolean));
    let watchedVideosCount = watchedVideoIds.size;

    let examsCount = 0;

    let avgGrade = 0;

    try {

        const res = await fetch(`${API_URL}/api/exams/student/${user._id}/results`);

        const data = await res.json();

        if (data.success && data.results && data.results.length > 0) {

            examsCount = data.results.length;

            const totalPercentage = data.results.reduce((sum, r) => sum + (r.percentage || 0), 0);

            avgGrade = Math.round(totalPercentage / examsCount);

            if (typeof renderRecentExamsPreview === 'function') {
                renderRecentExamsPreview(data.results);
            }
        } else {
            if (typeof renderRecentExamsPreview === 'function') {
                renderRecentExamsPreview([]);
            }
        }

    } catch (err) {
        if (typeof renderRecentExamsPreview === 'function') {
            renderRecentExamsPreview([]);
        }

        console.error('Error loading stats:', err);

    }

    const vCountEl = document.getElementById('v-count');

    const eCountEl = document.getElementById('e-count');

    const gCountEl = document.getElementById('g-count');

    if (vCountEl) vCountEl.setAttribute('data-target', watchedVideosCount);

    if (eCountEl) eCountEl.setAttribute('data-target', examsCount);

    if (gCountEl) gCountEl.setAttribute('data-target', avgGrade);

    runCircularProgress();

}

// ==========================================
// Student Attendance QR Actions
// ==========================================

window.downloadStudentQR = async function () {
    const qrImg = document.getElementById('student-qr-img') || document.getElementById('student-qr-img-tab');
    if (!qrImg || !qrImg.src) {
        if (typeof Swal !== 'undefined') {
            Swal.fire('تنبيه', 'رمز QR غير متوفر حالياً، يرجى إعادة تحميل الصفحة.', 'warning');
        } else {
            alert('رمز QR غير متوفر حالياً');
        }
        return;
    }

    let user = null;
    try {
        user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    } catch (e) { }
    const studentName = user.username || user.firstName || 'student';

    try {
        // Fetch image as blob for direct download
        const response = await fetch(qrImg.src);
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);

        const downloadLink = document.createElement('a');
        downloadLink.href = blobUrl;
        downloadLink.download = `EDGE-QR-${studentName}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        window.URL.revokeObjectURL(blobUrl);

        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'success',
                title: 'تم تنزيل كارت الحضور! ✅',
                text: 'تم حفظ رمز QR بنجاح على جهازك لتسجيل حضورك في الحصص والسنتر.',
                timer: 2500,
                showConfirmButton: false
            });
        }
    } catch (err) {
        // Fallback: Open in new tab for direct save
        const a = document.createElement('a');
        a.href = qrImg.src;
        a.target = '_blank';
        a.download = `EDGE-QR-${studentName}.png`;
        a.click();
    }
};

window.openQRModal = function () {
    const modal = document.getElementById('qrEnlargeModal');
    if (modal) {
        modal.style.display = 'flex';
    }
};

window.closeQRModal = function () {
    const modal = document.getElementById('qrEnlargeModal');
    if (modal) {
        modal.style.display = 'none';
    }
};

function runCircularProgress() {

    const items = document.querySelectorAll('.stat-progress-item');

    const circumference = 283;

    items.forEach(item => {

        const counter = item.querySelector('.counter');

        const circle = item.querySelector('.progress');

        const target = +counter.getAttribute('data-target');

        let count = 0;

        const updateNum = () => {

            const inc = target / 40;

            if (count < target) {

                count += inc;

                counter.innerText = Math.ceil(count);

                setTimeout(updateNum, 35);

            } else { counter.innerText = target; }

        };

        updateNum();

        let max = 100;

        if (item.querySelector('.blue')) max = 40;

        if (item.querySelector('.pink')) max = 20;

        const offset = circumference - (target / max) * circumference;

        circle.style.strokeDashoffset = isNaN(offset) ? circumference : offset;

    });

}

window.switchTab = function (tabId, element) {
    document.querySelectorAll('.profile-pane').forEach(p => {
        p.classList.remove('active');
        p.style.display = 'none';
    });

    document.querySelectorAll('.side-item').forEach(b => b.classList.remove('active'));

    const target = document.getElementById(tabId);
    if (target) {
        target.style.display = 'block';
        setTimeout(() => target.classList.add('active'), 10);
        if (tabId === 'tab-user') runCircularProgress();
        if (tabId === 'tab-teachers') renderFollowedTeachers();
        if (tabId === 'tab-my-courses' || tabId === 'tab-subs') renderSubscribedVideos();
        if (tabId === 'tab-results') loadStudentResults();
        if (tabId === 'tab-wallet') loadStudentWallet();
        if (tabId === 'tab-invoices') loadStudentInvoices();
        if (tabId === 'tab-support') {
            const frame = document.getElementById('profileSupportFrame');
            if (frame && !frame.getAttribute('src')) {
                frame.src = frame.dataset.src;
            }
        }
    }

    // Sync active classes on sidebar items
    const activeItem = document.querySelector('.side-item[onclick*="' + tabId + '"]');
    if (activeItem) {
        activeItem.classList.add('active');

        // Update mobile section title and icon
        const mobileTitle = document.getElementById('mobileActiveTabTitle');
        const mobileIcon = document.getElementById('mobileActiveTabIcon');
        if (mobileTitle) {
            mobileTitle.textContent = activeItem.textContent.trim();
        }
        if (mobileIcon) {
            const iconEl = activeItem.querySelector('i');
            if (iconEl) mobileIcon.className = iconEl.className;
        }
    }

    // Close mobile off-canvas drawer if open
    if (typeof window.toggleProfileSidebar === 'function') {
        window.toggleProfileSidebar(false);
    }
};

window.toggleProfileSidebar = function (open) {
    const sidebar = document.getElementById('royalSidebar') || document.querySelector('.royal-sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const toggle = document.getElementById('profileSidebarToggleBtn');
    if (!sidebar) return;

    // On wide screens the profile sidebar stays fixed. Only phones/tablets
    // use the drawer control.
    if (window.innerWidth > 992) return;

    const shouldOpen = (open !== undefined) ? open : !sidebar.classList.contains('open');
    if (shouldOpen) {
        sidebar.classList.add('open');
        backdrop?.classList.add('show');
        document.body.style.overflow = 'hidden';
    } else {
        sidebar.classList.remove('open');
        backdrop?.classList.remove('show');
        document.body.style.overflow = '';
    }
    toggle?.setAttribute('aria-expanded', String(shouldOpen));
};

document.addEventListener('DOMContentLoaded', () => {

    // Only initialise the protected profile when its own panes exist.
    if (document.querySelector('.profile-pane')) {

        loadFullProfile();

        const activeSide = document.querySelector('.side-item.active');

        const requestedTab = new URLSearchParams(window.location.search).get('tab');
        const tabId = requestedTab === 'wallet' && document.getElementById('tab-wallet') ? 'tab-wallet' : 'tab-user';
        const targetSide = document.querySelector('.side-item[onclick*="' + tabId + '"]') || activeSide;
        if (targetSide) switchTab(tabId, targetSide);

    }

});

function walletRequestOptions(options = {}) {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
    const headers = new Headers(options.headers || {});
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return { ...options, credentials: 'same-origin', headers };
}

function walletEscapeHtml(value) {
    const element = document.createElement('span');
    element.textContent = String(value ?? '');
    return element.innerHTML;
}

function formatWalletAmount(value) {
    return new Intl.NumberFormat('ar-EG', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value) || 0);
}

async function loadStudentInvoices() {
    const invoicesList = document.getElementById('student-invoices-list');
    if (!invoicesList) return;

    invoicesList.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:30px">جاري تحميل الفواتير...</td></tr>';
    try {
        const response = await fetch(`${API_URL}/api/wallet/invoices`, walletRequestOptions({ cache: 'no-store' }));
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || 'تعذر تحميل سجل الفواتير.');

        const invoices = Array.isArray(data.invoices) ? data.invoices : [];
        invoicesList.innerHTML = invoices.length ? invoices.map(invoice => {
            const date = new Date(invoice.createdAt);
            const dateLabel = Number.isFinite(date.getTime()) ? date.toLocaleDateString('ar-EG') : '—';
            const invoiceNumber = String(invoice.id || '').slice(-8).toUpperCase();
            return `<tr>
                <td>${walletEscapeHtml(dateLabel)}</td>
                <td>${walletEscapeHtml(invoice.description || 'شراء كورس')}${invoiceNumber ? `<small style="display:block;opacity:.7">رقم العملية: ${walletEscapeHtml(invoiceNumber)}</small>` : ''}</td>
                <td>−${formatWalletAmount(invoice.amount)} ج.م</td>
                <td><span class="wallet-status approved">مدفوعة</span></td>
            </tr>`;
        }).join('') : '<tr><td colspan="4" style="text-align:center; padding:30px">لا توجد فواتير شراء حتى الآن.</td></tr>';
    } catch (error) {
        console.error('Failed to load student invoices:', error);
        invoicesList.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:30px">تعذر تحميل الفواتير. حدّث الصفحة وحاول مرة أخرى.</td></tr>';
    }
}

function setWalletMessage(message, type = '') {
    const element = document.getElementById('wallet-message');
    if (!element) return;
    element.textContent = message;
    element.className = `wallet-message${type ? ` ${type}` : ''}`;
}

async function loadStudentWallet() {
    const depositsList = document.getElementById('wallet-deposits-list');
    if (!depositsList) return;
    try {
        const [summaryResponse, depositsResponse] = await Promise.all([
            fetch(`${API_URL}/api/wallet/summary`, walletRequestOptions()),
            fetch(`${API_URL}/api/wallet/deposits`, walletRequestOptions())
        ]);
        const [summary, depositsData] = await Promise.all([summaryResponse.json(), depositsResponse.json()]);
        if (!summaryResponse.ok || !summary.success) throw new Error(summary.message || 'تعذر تحميل رصيد المحفظة.');
        if (!depositsResponse.ok || !depositsData.success) throw new Error(depositsData.message || 'تعذر تحميل طلبات الشحن.');

        const balance = Number(summary.balance) || 0;
        const balanceElement = document.getElementById('wallet-balance');
        const pendingElement = document.getElementById('wallet-pending-count');
        if (balanceElement) balanceElement.textContent = formatWalletAmount(balance);
        if (pendingElement) pendingElement.textContent = String(Number(summary.pendingRequests) || 0);
        const navbarBalance = document.getElementById('navbarWalletBalance');
        if (navbarBalance) navbarBalance.textContent = balance.toLocaleString('ar-EG');

        const statusLabels = { pending: 'قيد المراجعة', approved: 'مقبول', rejected: 'مرفوض' };
        const methodLabels = { wallet: 'محفظة إلكترونية', instapay: 'InstaPay' };
        const deposits = depositsData.deposits || [];
        depositsList.innerHTML = deposits.length ? deposits.map(deposit => `
            <tr>
                <td>${walletEscapeHtml(new Date(deposit.createdAt).toLocaleDateString('ar-EG'))}</td>
                <td>${formatWalletAmount(deposit.amount)} ج.م</td>
                <td>${methodLabels[deposit.method] || '—'}</td>
                <td><span class="wallet-status ${walletEscapeHtml(deposit.status)}">${statusLabels[deposit.status] || 'غير معروف'}</span>
                    ${deposit.adminNote ? `<div class="wallet-notice">${walletEscapeHtml(deposit.adminNote)}</div>` : ''}
                </td>
            </tr>`).join('') : '<tr><td colspan="4">لا توجد طلبات شحن حتى الآن.</td></tr>';

        const transactionsList = document.getElementById('wallet-transactions-list');
        const transactions = summary.transactions || [];
        if (transactionsList) {
            transactionsList.innerHTML = transactions.length ? transactions.map(transaction => `
                <tr>
                    <td>${walletEscapeHtml(new Date(transaction.createdAt).toLocaleDateString('ar-EG'))}</td>
                    <td>${walletEscapeHtml(transaction.description)}</td>
                    <td>${transaction.direction === 'debit' ? '−' : '+'}${formatWalletAmount(transaction.amount)} ج.م</td>
                    <td>${formatWalletAmount(transaction.balanceAfter)} ج.م</td>
                </tr>`).join('') : '<tr><td colspan="4">لا توجد حركات على المحفظة بعد.</td></tr>';
        }
    } catch (error) {
        console.error('Failed to load student wallet:', error);
        depositsList.innerHTML = '<tr><td colspan="4">تعذر تحميل البيانات. حدّث الصفحة وحاول مرة أخرى.</td></tr>';
        const transactionsList = document.getElementById('wallet-transactions-list');
        if (transactionsList) transactionsList.innerHTML = '<tr><td colspan="4">تعذر تحميل سجل الحركة.</td></tr>';
        setWalletMessage(error.message || 'تعذر تحميل المحفظة.', 'error');
    }
}

window.copyWalletValue = async function (value) {
    try {
        await navigator.clipboard.writeText(value);
        setWalletMessage('تم نسخ بيانات التحويل.', 'success');
    } catch (error) {
        setWalletMessage('تعذر النسخ تلقائياً؛ يمكنك تحديد البيانات ونسخها يدوياً.', 'error');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('wallet-deposit-form');
    if (!form) return;
    form.addEventListener('submit', async event => {
        event.preventDefault();
        const submitButton = form.querySelector('button[type="submit"]');
        const fileInput = form.elements.namedItem('proof');
        const file = fileInput?.files?.[0];
        if (!file) return setWalletMessage('اختر صورة إيصال التحويل أولاً.', 'error');
        if (file.size > 3 * 1024 * 1024) return setWalletMessage('حجم الصورة أكبر من 3 ميجابايت.', 'error');

        const formData = new FormData(form);
        if (submitButton) submitButton.disabled = true;
        setWalletMessage('جارٍ إرسال طلب الشحن...');
        try {
            const response = await fetch(`${API_URL}/api/wallet/deposits`, walletRequestOptions({
                method: 'POST',
                body: formData
            }));
            const data = await response.json();
            if (!response.ok || !data.success) throw new Error(data.message || 'تعذر إرسال الطلب.');
            form.reset();
            setWalletMessage(data.message || 'تم إرسال طلب الشحن للمراجعة.', 'success');
            await loadStudentWallet();
        } catch (error) {
            console.error('Failed to submit wallet deposit:', error);
            setWalletMessage(error.message || 'تعذر إرسال طلب الشحن. حاول مرة أخرى.', 'error');
        } finally {
            if (submitButton) submitButton.disabled = false;
        }
    });
});

// ==========================================

// 14. Exam Results Dashboard

// ==========================================

let _studentExamResults = [];

async function loadStudentResults() {

    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) return;

    const subSel = document.getElementById('resSub');

    const teachSel = document.getElementById('resTeach');

    const tbody = document.getElementById('student-results-tbody');

    const wrapper = document.getElementById('student-results-table-wrapper');

    const emptyState = document.getElementById('student-results-empty');

    if (!tbody) return;

    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--gray);">جاري تحميل ورقة النتائج...</td></tr>';

    if (wrapper) wrapper.style.display = 'block';

    if (emptyState) emptyState.style.display = 'none';

    try {

        const res = await fetch(`${API_URL}/api/exams/student/${user._id}/results`);

        const d = await res.json();

        if (d.success && d.results.length > 0) {

            _studentExamResults = d.results;

            if (subSel && subSel.options.length <= 1) {

                subSel.innerHTML = '<option value="">كل المواد الدراسية</option>';

                const uniqueSubjects = [...new Set(d.results.map(r => r.subject).filter(Boolean))];

                uniqueSubjects.forEach(s => subSel.innerHTML += `<option value="${s}">${s}</option>`);

            }

            if (teachSel && teachSel.options.length <= 1) {

                teachSel.innerHTML = '<option value="">كل المعلمين</option>';

                const uniqueTeachers = [...new Set(d.results.map(r => r.teacherName).filter(Boolean))];

                uniqueTeachers.forEach(t => teachSel.innerHTML += `<option value="${t}">${t}</option>`);

            }

            filterStudentResults();

        } else {

            if (wrapper) wrapper.style.display = 'none';

            if (emptyState) {

                emptyState.style.display = 'block';

                emptyState.querySelector('p').textContent = 'لم تقم بإجراء أي امتحانات حتى الآن على المنصة';

            }

        }

    } catch (err) {

        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:red; padding:20px;">خطأ في استدعاء النتائج من الخادم</td></tr>';

    }

}

window.renderRecentExamsPreview = function(results) {
    const container = document.getElementById('recent-exams-preview-container');
    if (!container) return;

    if (!results || results.length === 0) {
        container.innerHTML = `
            <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:16px; padding:28px 20px; text-align:center;">
                <i class="fas fa-clipboard-list" style="font-size:2.2rem; color:var(--accent-gold); opacity:0.8; margin-bottom:12px; display:inline-block;"></i>
                <h4 style="margin:0 0 6px 0; font-weight:800; color:var(--text-dark);">لم تقم بإجراء أي امتحانات بعد</h4>
                <p style="margin:0 0 16px 0; font-size:0.88rem; opacity:0.75; color:var(--text-dark);">يمكنك البدء في خوض الامتحانات التفاعلية لقياس فهمك للدروس فوراً.</p>
                <a href="exams" style="display:inline-flex; align-items:center; gap:8px; padding:8px 20px; border-radius:999px; background:var(--accent-gold); color:#000; font-weight:800; text-decoration:none; font-size:0.88rem; margin:auto;">
                    <i class="fas fa-pen-to-square"></i> تصفح الامتحانات المتاحة
                </a>
            </div>
        `;
        return;
    }

    const recent = [...results].reverse().slice(0, 3);

    container.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
            ${recent.map(r => {
                const pct = Number(r.percentage || 0);
                let badgeBg = 'rgba(34, 197, 94, 0.15)';
                let badgeColor = '#22c55e';
                let statusText = 'ممتاز 🌟';
                if (pct < 50) {
                    badgeBg = 'rgba(239, 68, 68, 0.15)';
                    badgeColor = '#ef4444';
                    statusText = 'بحاجة لمراجعة ⚠️';
                } else if (pct < 65) {
                    badgeBg = 'rgba(249, 115, 22, 0.15)';
                    badgeColor = '#f97316';
                    statusText = 'مقبول';
                } else if (pct < 85) {
                    badgeBg = 'rgba(234, 179, 8, 0.15)';
                    badgeColor = '#eab308';
                    statusText = 'جيد جداً 👍';
                }

                const dateStr = r.submittedAt ? new Date(r.submittedAt).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric', year: 'numeric' }) : 'مؤخراً';

                return `
                    <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:18px; padding:18px 20px; display:flex; flex-direction:column; justify-content:space-between; gap:14px; transition:transform 0.2s ease, border-color 0.2s ease; box-shadow:0 4px 20px rgba(0,0,0,0.02);">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
                                <span style="font-size:0.78rem; font-weight:800; color:var(--accent-gold); background:rgba(221, 168, 82, 0.12); padding:3px 10px; border-radius:999px;">
                                    ${r.subject || 'مادة دراسية'}
                                </span>
                                <span style="font-size:0.75rem; color:var(--text-dark); opacity:0.6; font-weight:600;">
                                    <i class="far fa-clock"></i> ${dateStr}
                                </span>
                            </div>
                            <h4 style="margin:0 0 6px 0; font-size:1rem; font-weight:800; color:var(--text-dark); line-height:1.4;">
                                ${r.examTitle || 'امتحان إلكتروني'}
                            </h4>
                            <p style="margin:0; font-size:0.82rem; opacity:0.75; color:var(--text-dark);">
                                المعلم: ${r.teacherName || 'معلم المادة'}
                            </p>
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--glass-border); padding-top:12px; margin-top:2px;">
                            <div>
                                <span style="font-size:0.78rem; opacity:0.7; color:var(--text-dark); display:block;">الدرجة المستحقة:</span>
                                <b style="font-size:1.1rem; color:var(--text-dark); font-family:inherit;">${r.score} <span style="font-size:0.82rem; opacity:0.6;">من ${r.totalMarks}</span></b>
                            </div>
                            <div style="text-align:left;">
                                <span style="display:inline-block; font-size:0.85rem; font-weight:800; padding:4px 12px; border-radius:8px; background:${badgeBg}; color:${badgeColor};">
                                    ${pct}% · ${statusText}
                                </span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
};

window.filterStudentResults = function () {

    const sub = document.getElementById('resSub').value;

    const teach = document.getElementById('resTeach').value;

    const tbody = document.getElementById('student-results-tbody');

    const wrapper = document.getElementById('student-results-table-wrapper');

    const emptyState = document.getElementById('student-results-empty');

    if (!tbody) return;

    let filtered = [..._studentExamResults];

    if (sub) filtered = filtered.filter(r => r.subject === sub);

    if (teach) filtered = filtered.filter(r => r.teacherName === teach);

    if (filtered.length === 0) {

        if (wrapper) wrapper.style.display = 'none';

        if (emptyState) {

            emptyState.style.display = 'block';

            emptyState.querySelector('p').textContent = 'لا توجد نتائج مطابقة للمادة أو المدرس المختارين';

        }

        return;

    }

    if (wrapper) wrapper.style.display = 'block';

    if (emptyState) emptyState.style.display = 'none';

    tbody.innerHTML = filtered.map(r => {

        const statusText = r.isGraded ? 'تم التصحيح ✓' : '⏳ قيد مراجعة المقالي';

        const statusColor = r.isGraded ? 'var(--primary-green)' : '#dda852';

        return `

            <tr>

                <td style="font-weight:700; color:var(--text-dark);">${r.examTitle}</td>

                <td>${r.subject || 'â€”'}</td>

                <td>${r.teacherName || 'â€”'}</td>

                <td style="font-weight:700;">${r.score} / ${r.totalMarks}</td>

                <td>

                    <span style="color:${r.percentage >= 50 ? 'var(--primary-green)' : '#ff6b6b'}; font-weight:800;">

                        ${r.percentage}%

                    </span>

                </td>

                <td style="color:${statusColor}; font-weight:700;">${statusText}</td>

                <td>${new Date(r.submittedAt).toLocaleDateString('ar-EG')}</td>

            </tr>

        `;

    }).join('');

};

async function renderFollowedTeachers() {

    const container = document.getElementById('tab-teachers');

    if (!container) return;

    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user || !user.followedTeachers || user.followedTeachers.length === 0) {

        container.innerHTML = `

            <div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>

            <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>لا تتابع أي مدرس حالياً.</p></div>`;

        return;

    }

    try {

        const res = await fetch(`${API_URL}/api/teachers`);

        const allTeachers = await res.json();

        const followed = allTeachers.filter(t => user.followedTeachers.includes(t._id));

        if (followed.length === 0) {

            container.innerHTML = `

                <div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>

                <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>لا تتابع أي مدرس حالياً.</p></div>`;

            return;

        }

        let html = '<div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>';

        html += '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; margin-top: 20px;">';

        followed.forEach(teacher => {

            html += `

                <div class="teacher-card" style="width: 100%; box-sizing: border-box; background: var(--p-bg); border: 1px solid var(--p-border);">

                    <div class="teacher-avatar-container" style="width: 110px; height: 110px; margin: 0 auto 15px;">

                        <div class="teacher-avatar" style="width: 110px; height: 110px;">

                            <img src="${teacher.imagePath || 'imges/1.png'}" alt="${teacher.name}" style="width: 100%; height: 100%; border-radius: 50%;">

                        </div>

                    </div>

                    <h3 class="teacher-name">${teacher.name}</h3>

                    <p class="teacher-subject">${teacher.subjectAr}</p>

                    <button class="edge-button edge-button--primary teacher-btn" onclick="goToTeacherPage('${teacher._id}')" style="margin-top: 10px; width: 100%;">تصفح البروفايل</button>

                </div>`;

        });

        html += '</div>';

        container.innerHTML = html;

    } catch (err) {

        console.error(err);

    }

}

function renderActiveStudentSubscriptions(user, allCourses, allVideos) {
    const container = document.getElementById('student-active-subscriptions');
    if (!container) return;

    const accessBlocks = Array.isArray(user.contentAccessBlocks) ? user.contentAccessBlocks : [];
    const isCourseBlocked = courseId => accessBlocks.some(block =>
        block.contentType === 'course' && String(block.contentId) === String(courseId)
    );
    const isVideoBlocked = (videoId, courseId) => accessBlocks.some(block =>
        (block.contentType === 'video' && String(block.contentId) === String(videoId)) ||
        (block.contentType === 'course' && courseId && String(block.contentId) === String(courseId))
    );
    const courseEntries = (user.subscribedCourses || [])
        .map(entry => typeof entry === 'string' ? { courseId: entry } : entry)
        .filter(entry => entry && (entry.courseId || entry._id));
    const courseIds = new Set(courseEntries.map(entry => String(entry.courseId || entry._id)));
    const courseById = new Map(allCourses.map(course => [String(course._id), course]));
    const rows = courseEntries.map(entry => {
        const courseId = String(entry.courseId || entry._id);
        const course = courseById.get(courseId);
        const title = course?.title || 'كورس مشترك به (غير متاح حالياً)';
        const purchasedAt = new Date(entry.purchasedAt);
        const dateLabel = Number.isFinite(purchasedAt.getTime()) ? purchasedAt.toLocaleDateString('ar-EG') : '—';
        const status = entry.codeUsed === 'WALLET_BALANCE'
            ? 'مدفوع من المحفظة'
            : entry.codeUsed === 'FREE_OPEN' ? 'اشتراك مجاني' : 'اشتراك نشط';
        const blocked = isCourseBlocked(courseId);
        const courseLink = course
            ? blocked
                ? '<button type="button" class="subscription-action-btn" disabled>موقوف من الإدارة</button>'
                : `<a class="subscription-action-btn" href="course-view?id=${encodeURIComponent(String(course._id))}"><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> عرض الكورس</a>`
            : '—';
        return `<tr>
            <td>كورس</td>
            <td>${walletEscapeHtml(title)}</td>
            <td>${walletEscapeHtml(dateLabel)}</td>
            <td>${blocked ? 'موقوف من الإدارة' : walletEscapeHtml(status)}</td>
            <td>${courseLink}</td>
        </tr>`;
    });

    const videoEntries = (user.subscribedVideos || [])
        .map(entry => typeof entry === 'string' ? { videoId: entry } : entry)
        .filter(entry => entry && (entry.videoId || entry._id));
    videoEntries.forEach(entry => {
        const videoId = String(entry.videoId?._id || entry.videoId || entry._id);
        const video = allVideos.find(item => String(item._id) === videoId);
        if (video?.courseId && courseIds.has(String(video.courseId))) return;
        const dateValue = entry.purchasedAt || entry.activatedAt || entry.createdAt;
        const activatedAt = dateValue ? new Date(dateValue) : null;
        const dateLabel = activatedAt && Number.isFinite(activatedAt.getTime())
            ? activatedAt.toLocaleDateString('ar-EG')
            : '—';
        const blocked = video && isVideoBlocked(videoId, video.courseId);
        const action = video
            ? blocked
                ? '<button type="button" class="subscription-action-btn" disabled>موقوف من الإدارة</button>'
                : `<button type="button" class="subscription-action-btn" onclick="watchVideo('${String(video._id)}')"><i class="fas fa-play" aria-hidden="true"></i> مشاهدة المحاضرة</button>`
            : '—';
        rows.push(`<tr>
            <td>محاضرة</td>
            <td>${walletEscapeHtml(video?.title || 'محاضرة مفعّلة (غير متاحة حالياً)')}</td>
            <td>${walletEscapeHtml(dateLabel)}</td>
            <td>${blocked ? 'موقوف من الإدارة' : 'اشتراك نشط'}</td>
            <td>${action}</td>
        </tr>`);
    });

    container.innerHTML = rows.length ? `
        <div class="table-responsive">
            <table class="royal-table">
                <thead><tr><th>النوع</th><th>المحتوى</th><th>تاريخ التفعيل</th><th>الحالة</th><th>الإجراء</th></tr></thead>
                <tbody>${rows.join('')}</tbody>
            </table>
        </div>` : '<div class="empty-state-royal"><i class="fas fa-calendar-alt"></i><p>لا توجد اشتراكات نشطة حالياً.</p></div>';
}

async function renderSubscribedVideos() {

    const pane = document.getElementById('tab-my-courses');
    const container = document.getElementById('student-learning-library') || pane;
    if (!container) return;
    const subscriptionsContainer = document.getElementById('student-active-subscriptions');

    const renderEmpty = message => {
        container.innerHTML = `<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>${escapeCardHtml(message)}</p></div>`;
    };
    const renderSubscriptionsMessage = message => {
        if (subscriptionsContainer) {
            subscriptionsContainer.innerHTML = `<div class="empty-state-royal"><i class="fas fa-circle-info"></i><p>${escapeCardHtml(message)}</p></div>`;
        }
    };
    let user;
    try { user = JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch (_) { user = null; }
    if (!user?._id) {
        renderEmpty('سجّل الدخول لعرض مكتبتك التعليمية.');
        renderSubscriptionsMessage('سجّل الدخول لعرض اشتراكاتك.');
        return;
    }

    renderEmpty('جاري تحميل الكورسات والمحاضرات...');
    renderSubscriptionsMessage('جاري تحميل الاشتراكات...');
    try {
        const [profileRes, videosRes, coursesRes] = await Promise.all([
            fetch(`${API_URL}/api/users/${encodeURIComponent(user._id)}`, walletRequestOptions({ cache: 'no-store' })),
            fetch(`${API_URL}/api/videos`, walletRequestOptions({ cache: 'no-store' })),
            fetch(`${API_URL}/api/courses`, walletRequestOptions({ cache: 'no-store' }))
        ]);
        if (!profileRes.ok || !videosRes.ok || !coursesRes.ok) {
            throw new Error('تعذر جلب بيانات الاشتراكات من الخادم.');
        }
        const [profileData, videosData, coursesData] = await Promise.all([
            profileRes.json(),
            videosRes.json(),
            coursesRes.json()
        ]);
        if (!profileData?.success || !profileData.user) {
            throw new Error(profileData?.message || 'تعذر تحميل بيانات حسابك.');
        }
        user = Object.assign({}, user, profileData.user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        const courseEntries = (user.subscribedCourses || [])
            .map(entry => typeof entry === 'string' ? { courseId: entry } : entry)
            .filter(entry => entry && (entry.courseId || entry._id));
        const courseIds = new Set(courseEntries.map(entry => String(entry.courseId || entry._id)));
        const subscribedVideoIds = new Set((user.subscribedVideos || []).map(entry => String(
            typeof entry === 'string' ? entry : (entry.videoId?._id || entry.videoId || entry._id || '')
        )).filter(Boolean));
        const watchedVideoIds = new Set((user.watchedVideos || []).map(entry => String(
            typeof entry === 'string' ? entry : (entry.videoId?._id || entry.videoId || '')
        )).filter(Boolean));

        const allCourses = Array.isArray(coursesData) ? coursesData : [];
        const allVideos = Array.isArray(videosData) ? videosData : [];
        window._allVideos = allVideos;
        const myCourses = allCourses.filter(course => courseIds.has(String(course._id)));
        const myVideos = allVideos.filter(video => subscribedVideoIds.has(String(video._id)) || watchedVideoIds.has(String(video._id)));
        renderActiveStudentSubscriptions(user, allCourses, allVideos);
        const accessBlocks = Array.isArray(user.contentAccessBlocks) ? user.contentAccessBlocks : [];
        const courseCards = myCourses.map(course => {
            const image = resolveImg(course.imagePath) || 'imges/st.jpg';
            const blocked = accessBlocks.some(block =>
                block.contentType === 'course' && String(block.contentId) === String(course._id)
            );
            return `<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(image)}" class="course-thumb" alt="${escapeCardHtml(course.title || 'كورس')}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:${blocked ? '#dc2626' : 'var(--primary-blue,#2563eb)'};font-weight:800">${blocked ? 'موقوف من الإدارة' : 'كورس مشترك فيه'}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(course.title || 'كورس')}</h3>
                    <p style="margin:0;opacity:.75">${escapeCardHtml(course.teacherName || (course.providerType === 'company' ? 'محتوى شركة' : 'كورس تعليمي'))}</p>
                    ${blocked
                        ? '<button class="edge-button edge-button--primary btn-join" type="button" disabled style="width:100%;margin-top:12px;opacity:.6;cursor:not-allowed">موقوف مؤقتًا</button>'
                        : `<a class="edge-button edge-button--primary btn-join" href="course-view?id=${encodeURIComponent(course._id)}" style="display:flex;align-items:center;justify-content:center;width:100%;margin-top:12px;text-decoration:none">فتح الكورس</a>`}
                </div>
            </article>`;
        }).join('');

        const videoCards = myVideos.map(video => {
            const image = resolveImg(video.imagePath) || 'imges/st.jpg';
            const watched = watchedVideoIds.has(String(video._id));
            const blocked = accessBlocks.some(block =>
                (block.contentType === 'video' && String(block.contentId) === String(video._id)) ||
                (block.contentType === 'course' && video.courseId && String(block.contentId) === String(video.courseId))
            );
            return `<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(image)}" class="course-thumb" alt="${escapeCardHtml(video.title || 'محاضرة')}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:${blocked ? '#dc2626' : 'var(--primary-blue,#2563eb)'};font-weight:800">${blocked ? 'موقوف من الإدارة' : watched ? 'تمت مشاهدتها' : 'مفعّلة في حسابك'}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(video.title || 'محاضرة')}</h3>
                    <button class="edge-button edge-button--primary btn-join" onclick="watchVideo('${escapeCardHtml(video._id)}')" ${blocked ? 'disabled' : ''} style="width:100%;margin-top:12px;${blocked ? 'opacity:.6;cursor:not-allowed;' : ''}">${blocked ? 'موقوف مؤقتًا' : 'مشاهدة المحاضرة'}</button>
                </div>
            </article>`;
        }).join('');

        const cards = courseCards + videoCards;
        container.innerHTML = `${cards
            ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:18px">${cards}</div>`
            : '<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>لم تشترك في كورس أو محاضرة بعد.</p></div>'}`;
    } catch (err) {
        console.error('Failed to load student course library:', err);
        renderEmpty('تعذر تحميل مكتبتك الآن. حدّث الصفحة وحاول مرة أخرى.');
        renderSubscriptionsMessage('تعذر تحميل الاشتراكات. حدّث الصفحة وحاول مرة أخرى.');
    }

}

// ==========================================

// 15. Codes Management (Admin Code Generator)

// ==========================================

function handleGenerateCodes(event) {

    event.preventDefault();

    const form = event.target;

    const videoIndex = form.querySelector('select').value;

    const count = parseInt(form.querySelector('input[name="count"]').value);

    const value = parseInt(form.querySelector('input[name="price"]').value);

    if (!videoIndex) {

        alert('❌ يرجى اختيار فيديو');

        return;

    }

    const selectedVideo = videos.find(v => v._id === videoIndex);

    const videoTitle = selectedVideo ? selectedVideo.title : 'فيديو';

    fetch(`${API_URL}/api/codes/generate`, {

        method: 'POST',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ videoId: videoIndex, videoTitle, count, value })

    }).then(res => res.json())

        .then(data => {

            if (data.success) {

                alert('✅ تم توليد ' + data.codes.length + ' أكواد بنجاح!');

                form.reset();

                loadDataFromDB().then(() => {

                    displayCodes();

                    exportCodes(videoIndex);

                });

            } else {

                alert('✅ تم توليد ' + data.codes.length + ' أكواد بنجاح!');

            }

        })

        .catch(err => {

            alert('❌ خطأ في الاتصال بقاعدة البيانات');

            console.error(err);

        });

}

function toggleCode(codeId) {

    const code = codes.find(c => c._id === codeId);

    if (!code) return;

    fetch(`${API_URL}/api/codes/${codeId}`, {

        method: 'PUT',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ used: !code.used })

    }).then(res => res.json())

        .then(data => {

            if (data.success) {

                loadDataFromDB().then(() => displayCodes());

            } else {

                alert('❌ خطأ: ' + data.message);

            }

        })

        .catch(err => console.error(err));

}

function deleteCode(codeId) {

    if (!confirm('هل أنت متأكد من حذف هذا الكود؟')) return;

    fetch(`${API_URL}/api/codes/${codeId}`, {

        method: 'DELETE'

    }).then(res => res.json())

        .then(data => {

            if (data.success) {

                loadDataFromDB().then(() => displayCodes());

            } else {

                alert('❌ خطأ: ' + data.message);

            }

        })

        .catch(err => console.error(err));

}

function clearAllCodes() {

    if (!confirm('هل أنت متأكد من مسح جميع الأكواد؟')) return;

    fetch(`${API_URL}/api/codes`, {

        method: 'DELETE'

    }).then(res => res.json())

        .then(data => {

            if (data.success) {

                loadDataFromDB().then(() => {

                    displayCodes();

                    alert('✅ تم مسح جميع الأكواد');

                });

            }

        })

        .catch(err => console.error(err));

}

function displayCodes() {

    const codesList = document.getElementById('codes-list');

    if (!codesList) return;

    codesList.innerHTML = '<h3 id="codes">الأكواد <button onclick="clearAllCodes()" style="float:right; font-size:0.8rem;">مسح جميع الأكواد</button></h3>';

    const activated = codes.filter(c => c.used || c.views > 0);

    const notActivated = codes.filter(c => !(c.used || c.views > 0));

    if (activated.length > 0) {

        codesList.innerHTML += '<h4>الأكواد المفعلة</h4>';

        activated.forEach(c => {

            codesList.innerHTML += `<div class="code-item">

                <div class="code-field">

                    <label>الكود:</label>

                    <input type="text" value="${c.code}" readonly>

                </div>

                <div class="code-field">

                    <label>القيمة:</label>

                    <input type="text" value="${c.value} جنيه" readonly>

                </div>

                <div class="code-field">

                    <label>المشاهدات:</label>

                    <input type="text" value="${c.views}/1" readonly>

                </div>

                <div class="code-field">

                    <label>الفيديو:</label>

                    <input type="text" value="${c.videoTitle}" readonly>

                </div>

                <div class="code-field">

                    <label>الإجراءات:</label>

                    <button onclick="toggleCode('${c._id}')">إلغاء التفعيل</button>

                    <button onclick="deleteCode('${c._id}')">حذف</button>

                </div>

            </div>`;

        });

    }

    if (notActivated.length > 0) {

        codesList.innerHTML += '<h4>الأكواد غير المفعلة</h4>';

        notActivated.forEach(c => {

            codesList.innerHTML += `<div class="code-item">

                <div class="code-field">

                    <label>الكود:</label>

                    <input type="text" value="${c.code}" readonly>

                </div>

                <div class="code-field">

                    <label>القيمة:</label>

                    <input type="text" value="${c.value} جنيه" readonly>

                </div>

                <div class="code-field">

                    <label>الفيديو:</label>

                    <input type="text" value="${c.videoTitle}" readonly>

                </div>

                <div class="code-field">

                    <label>الإجراءات:</label>

                    <button onclick="toggleCode('${c._id}')">تفعيل</button>

                    <button onclick="deleteCode('${c._id}')">حذف</button>

                </div>

            </div>`;

        });

    }

    if (activated.length === 0 && notActivated.length === 0) {

        codesList.innerHTML += '<p>لا توجد أكواد.</p>';

    }

}

function exportCodes(videoId) {

    const videoCodes = codes.filter(c => c.videoId === videoId);

    if (!videoCodes || videoCodes.length === 0) {

        alert("لا توجد أكواد لهذا الفيديو لتصديرها.");

        return;

    }

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";

    csvContent += "الكود,القيمة,الفيديو,الحالة,المشاهدات\n";

    videoCodes.forEach(c => {

        const status = c.used ? "مستعمل" : "غير مستعمل";

        csvContent += `${c.code},${c.value},"${c.videoTitle}",${status},${c.views}/1\n`;

    });

    const encodedUri = encodeURI(csvContent);

    const link = document.createElement("a");

    link.setAttribute("href", encodedUri);

    link.setAttribute("download", `codes_${Date.now()}.csv`);

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

}

function setPrice(videoId) {

    const video = videos.find(v => v._id === videoId);

    if (video) {

        const prEl = document.getElementById('code-price');

        if (prEl) prEl.value = video.price;

    }

}

function populateVideoSelect() {

    const select = document.querySelector('#generate-codes select');

    if (!select) return;

    select.innerHTML = '<option value="">-- اختر فيديو --</option>';

    videos.forEach(v => {

        select.innerHTML += `<option value="${v._id}">${v.title}</option>`;

    });

}

function checkCenterCode() {

    const codeInput = document.getElementById('centerCode');

    const preview = document.getElementById('codePreview');

    if (!codeInput || !preview) return;

    const codeStr = codeInput.value.trim().toUpperCase();

    if (!codeStr) { alert('❌ يرجى إدخال الكود'); return; }

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser) { alert('❌ يجب تسجيل الدخول أولاً'); window.location.href = 'login'; window.location.href = 'login'; return; }

    fetch(`${API_URL}/api/codes/verify`, {

        method: 'POST',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ codeStr, videoId: null, studentId: currentUser._id })

    })

        .then(res => res.json())

        .then(data => {

            if (data.success) {

                const code = data.code;

                preview.style.display = 'block';

                preview.innerHTML = `

                <div style="padding: 16px;">

                    <h4 style="color: var(--primary-green); margin-bottom: 8px;">✅ كود صحيح!</h4>

                    <p><strong>الفيديو:</strong> ${code.videoTitle || 'â€”'}</p>

                    <p><strong>المشاهدات المتبقية:</strong> ${1 - (code.views || 0)} / 1</p>

                    <p><strong>القيمة:</strong> ${code.value || 0} ج.م</p>

                    <button onclick="window.location.href = 'watch?videoId=${code.videoId}&code=${code.code}'"

                            class="edge-button edge-button--primary btn-fill" style="margin-top: 12px; width: 100%;">

                        مشاهدة الفيديو الآن

                    </button>

                </div>`;

            } else {

                preview.style.display = 'block';

                preview.innerHTML = `<p style="color:red; padding:16px;">âŒ ${data.message || 'كود غير صحيح'}</p>`;

            }

        })

        .catch(() => {

            preview.style.display = 'block';

            preview.innerHTML = '<p style="color:red; padding:16px;">âŒ خطأ في الاتصال بالسيرفر</p>';

        });

}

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
    const profile = document.querySelector('#mobileAuthUser a[href="profile"], #mobileAuthUser a[href="/profile"]')
        || mobileMenu.querySelector('a[href="profile"], a[href="/profile"]');

    // Don't replace dashboards that use a different navigation model.
    if (!home || !courses || !teachers || !profile) return;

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
        { key: 'profile', link: profile, label: 'حسابي' }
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
    nav.querySelector('.mobile-more-button')?.addEventListener('click', () => window.toggleMobileMenu());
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

