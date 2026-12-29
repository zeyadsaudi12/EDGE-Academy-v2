/**
 * Modern initial loading experience for EDGE Academy (Arabic RTL).
 * - Displays once per browser session (or when explicitly triggered via EdgeLoader.show()).
 * - Guaranteed auto-dismiss failsafe so it never traps the student behind a stuck loader.
 */
(() => {
    const SESSION_KEY = 'edge_loader_seen';
    const MIN_DISPLAY_MS = 450;
    const MAX_DISPLAY_MS = 2400;
    const MESSAGES = [
        'رحلتك نحو التفوق تبدأ من هنا',
        'بنجهزلك تجربة تعليمية تستحقها'
    ];

    let overlay = null;
    let shownAt = 0;
    let hideTimer = null;
    let failsafeTimer = null;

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
            <div class="edge-loader-bg-orb edge-loader-bg-orb--1" aria-hidden="true"></div>
            <div class="edge-loader-bg-orb edge-loader-bg-orb--2" aria-hidden="true"></div>
            <div class="edge-loader-card">
                <div class="edge-loader-brand">
                    <img class="edge-loader-logo edge-loader-logo--light" src="/imges/logo-light-mode.png" alt="EDGE Academy" decoding="async" onerror="this.style.display='none'">
                    <img class="edge-loader-logo edge-loader-logo--dark" src="/imges/logo-dark-mode.png" alt="EDGE Academy" decoding="async" onerror="this.style.display='none'">
                </div>
                <p class="edge-loader-title">${message}</p>
                <div class="edge-loader-track" aria-hidden="true">
                    <div class="edge-loader-bar"></div>
                </div>
                <span class="edge-loader-sub">جاري تجهيز المحتوى...</span>
            </div>
        `;
        overlay = el;
        return el;
    }

    function clearTimers() {
        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
        if (failsafeTimer) {
            clearTimeout(failsafeTimer);
            failsafeTimer = null;
        }
    }

    function hide(immediate = false) {
        clearTimers();
        if (!overlay) return;
        const elapsed = Date.now() - shownAt;
        const wait = immediate ? 0 : Math.max(0, MIN_DISPLAY_MS - elapsed);

        hideTimer = setTimeout(() => {
            if (!overlay) return;
            overlay.classList.add('is-hiding');
            setTimeout(() => {
                if (overlay && overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
                document.documentElement.classList.remove('edge-loading-active');
            }, 340);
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
        // Hard failsafe: never trap the user behind an endless loading screen.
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
            if (window.self !== window.top) return; // Never cover embedded iframes.
            if (sessionStorage.getItem(SESSION_KEY) === '1') return;
            sessionStorage.setItem(SESSION_KEY, '1');
        } catch (_) {
            // Proceed gracefully if storage is restricted.
        }
        show();
        if (document.readyState === 'complete') {
            hide();
        } else {
            window.addEventListener('load', () => hide(), { once: true });
            // Secondary DOMContentLoaded guard in case slow external assets hang `load`.
            if (document.readyState === 'interactive') {
                setTimeout(() => hide(), 900);
            } else {
                document.addEventListener('DOMContentLoaded', () => setTimeout(() => hide(), 900), { once: true });
            }
        }
    }

    window.EdgeLoader = { show, hide, withLoading };

    if (document.body) {
        initInitialLoader();
    } else {
        document.addEventListener('DOMContentLoaded', initInitialLoader, { once: true });
    }
})();
