/**
 * Premium Frosted-Blur Loading Experience for EDGE Academy (Arabic RTL).
 * - Translucent backdrop-filter blur reveals the page softly behind a glass card.
 * - Balanced timing (min 1.4s, max 3.2s failsafe) so it feels intentional without ever getting stuck.
 */
(() => {
    const SESSION_KEY = 'edge_loader_seen';
    const MIN_DISPLAY_MS = 1400;
    const MAX_DISPLAY_MS = 3200;
    const EXIT_DURATION_MS = 200;
    const MESSAGES = [
        'رحلتك نحو التفوق تبدأ من هنا',
        'بنجهزلك تجربة تعليمية تستحقها'
    ];

    let overlay = null;
    let shownAt = 0;
    let hideTimer = null;
    let failsafeTimer = null;
    let exitTimer = null;

    function isDarkPreferred() {
        try {
            if (document.body?.classList.contains('dark-mode')) return true;
            return localStorage.getItem('theme') === 'dark';
        } catch (_) {
            return false;
        }
    }

    function buildOverlay() {
        if (overlay && document.body.contains(overlay)) return overlay;
        const el = document.createElement('div');
        el.id = 'edgeLoadingScreen';
        el.className = 'edge-loader-overlay';
        el.setAttribute('role', 'status');
        el.setAttribute('aria-live', 'polite');
        el.setAttribute('aria-label', 'جاري تجهيز المنصة');
        el.setAttribute('dir', 'rtl');
        if (isDarkPreferred()) el.classList.add('is-dark');

        const message = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
        el.innerHTML = `
            <div class="edge-loader-backdrop-glow edge-loader-backdrop-glow--primary" aria-hidden="true"></div>
            <div class="edge-loader-backdrop-glow edge-loader-backdrop-glow--accent" aria-hidden="true"></div>
            <div class="edge-loader-card">
                <div class="edge-loader-logo-shell">
                    <div class="edge-loader-ring" aria-hidden="true"></div>
                    <img class="edge-loader-logo edge-loader-logo--light" src="/imges/logo-light-mode.png" alt="EDGE Academy" decoding="async" onerror="this.style.display='none'">
                    <img class="edge-loader-logo edge-loader-logo--dark" src="/imges/logo-dark-mode.png" alt="EDGE Academy" decoding="async" onerror="this.style.display='none'">
                </div>
                <p class="edge-loader-title">${message}</p>
                <div class="edge-loader-track" aria-hidden="true">
                    <div class="edge-loader-bar"></div>
                </div>
                <div class="edge-loader-meta">
                    <span class="edge-loader-dot" aria-hidden="true"></span>
                    <span class="edge-loader-sub">جاري تجهيز مساحتك التعليمية...</span>
                </div>
            </div>
        `;
        overlay = el;
        return el;
    }

    function clearTimers() {
        if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
        if (failsafeTimer) { clearTimeout(failsafeTimer); failsafeTimer = null; }
        if (exitTimer) { clearTimeout(exitTimer); exitTimer = null; }
    }

    function hide(immediate = false) {
        clearTimers();
        if (!overlay) return;
        const elapsed = Date.now() - shownAt;
        const wait = immediate ? 0 : Math.max(0, MIN_DISPLAY_MS - elapsed);

        hideTimer = setTimeout(() => {
            if (!overlay) return;
            overlay.classList.add('is-hiding');
            exitTimer = setTimeout(() => {
                if (overlay && overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
                document.documentElement.classList.remove('edge-loading-active');
            }, EXIT_DURATION_MS);
        }, wait);
    }

    function show() {
        if (!document.body) return;
        clearTimers();
        const el = buildOverlay();
        el.classList.remove('is-hiding');
        el.classList.toggle('is-dark', isDarkPreferred());
        if (!document.body.contains(el)) {
            document.body.appendChild(el);
        }
        document.documentElement.classList.add('edge-loading-active');
        shownAt = Date.now();
        // Hard failsafe so a stuck network request never traps the student.
        failsafeTimer = setTimeout(() => hide(true), MAX_DISPLAY_MS);
    }

    async function withLoading(promise) {
        show();
        try {
            return await promise;
        } finally {
            hide();
        }
    }

    function initInitialLoader() {
        try {
            if (window.self !== window.top) return;
            if (sessionStorage.getItem(SESSION_KEY) === '1') return;
            sessionStorage.setItem(SESSION_KEY, '1');
        } catch (_) {
            // Proceed gracefully if sessionStorage is unavailable.
        }
        // Fast pages should appear immediately without a full-screen overlay.
        if (document.readyState === 'complete') return;
        const pending = setTimeout(show, 250);
        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            clearTimeout(pending);
            if (overlay) hide(true);
        };
        document.addEventListener('DOMContentLoaded', finish, { once: true });
        window.addEventListener('load', finish, { once: true });
    }

    window.EdgeLoader = { show, hide, withLoading };

    if (document.body) {
        initInitialLoader();
    } else {
        document.addEventListener('DOMContentLoaded', initInitialLoader, { once: true });
    }
})();
