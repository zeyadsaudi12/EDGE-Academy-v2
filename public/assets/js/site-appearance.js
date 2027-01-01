(function () {
    'use strict';

    const DEFAULTS = Object.freeze({
        primaryColor: '#1A6BDB',
        accentColor: '#00B894',
        backgroundColor: '#F0F4FF',
        surfaceColor: '#FFFFFF',
        cardBackgroundColor: '#FFFFFF',
        cardBorderColor: '#DDE7F7',
        cardBackgroundColorDark: '#152038',
        cardBorderColorDark: '#2A4070',
        navbarBackgroundColor: '#FFFFFF',
        navbarTextColor: '#1A2744',
        heroBackgroundColor: '#EAF2FF',
        teachersBackgroundColor: '#F6F8FC',
        subjectsBackgroundColor: '#EDF4FF',
        coursesBackgroundColor: '#FFFFFF',
        faqBackgroundColor: '#F6F8FC',
        benefitsBackgroundColor: '#EAF2FF',
        footerBackgroundColor: '#102B4E',
        sectionTitleColor: '#1A2744',
        textColor: '#1A2744',
        buttonTextColor: '#FFFFFF',
        fontFamily: 'Alexandria',
        customFontName: '',
        customFontFormat: '',
        customFontVersion: null,
        fontSize: 16,
        buttonRadius: 14,
        cardRadius: 8,
        buttonStyle: 'solid',
        cardStyle: 'elevated',
        courseCardStyle: 'elevated',
        teacherCardStyle: 'elevated',
        courseImageRatio: '16:9',
        teacherImageStyle: 'banner',
        teacherImageFit: 'cover',
        teacherImageHeight: 220
    });
    const CACHE_KEY = 'edge_site_appearance_v4';
    const CACHE_TTL_MS = 60 * 1000;
    const API_BASE = `${window.location.origin}${window.location.pathname.includes('/masar') ? '/masar' : ''}`;
    const IS_ADMIN_PAGE = /(^|\/)admin(?:\.html)?\/?$/i.test(window.location.pathname);
    const FONT_FAMILIES = {
        Alexandria: "'Alexandria', 'Tajawal', 'Segoe UI', Tahoma, sans-serif",
        Tajawal: "'Tajawal', 'Segoe UI', Tahoma, sans-serif",
        Cairo: "'Cairo', 'Segoe UI', Tahoma, sans-serif",
        Arial: "Arial, 'Segoe UI', sans-serif",
        Custom: "'EdgeUploadedFont', 'Alexandria', 'Tajawal', 'Segoe UI', Tahoma, sans-serif"
    };
    const GOOGLE_FONTS = {
        Alexandria: 'https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;600;700;800;900&display=swap',
        Tajawal: 'https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap',
        Cairo: 'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap'
    };

    function normaliseSettings(input = {}) {
        const result = { ...DEFAULTS };
        for (const field of ['primaryColor', 'accentColor', 'backgroundColor', 'surfaceColor', 'cardBackgroundColor', 'cardBorderColor', 'cardBackgroundColorDark', 'cardBorderColorDark', 'textColor', 'buttonTextColor', 'navbarBackgroundColor', 'navbarTextColor', 'heroBackgroundColor', 'teachersBackgroundColor', 'subjectsBackgroundColor', 'coursesBackgroundColor', 'faqBackgroundColor', 'benefitsBackgroundColor', 'footerBackgroundColor', 'sectionTitleColor']) {
            if (typeof input[field] === 'string' && /^#[\da-f]{6}$/i.test(input[field])) result[field] = input[field].toUpperCase();
        }
        if (result.footerBackgroundColor === '#13201C') result.footerBackgroundColor = DEFAULTS.footerBackgroundColor;
        if (Object.prototype.hasOwnProperty.call(FONT_FAMILIES, input.fontFamily)) result.fontFamily = input.fontFamily;
        if (typeof input.customFontName === 'string') result.customFontName = input.customFontName.slice(0, 120);
        if (['woff2', 'woff', 'ttf', 'otf'].includes(input.customFontFormat)) result.customFontFormat = input.customFontFormat;
        const fontVersion = Number(input.customFontVersion);
        if (Number.isSafeInteger(fontVersion) && fontVersion > 0) result.customFontVersion = fontVersion;
        if (Number.isInteger(Number(input.fontSize)) && Number(input.fontSize) >= 14 && Number(input.fontSize) <= 20) result.fontSize = Number(input.fontSize);
        if (Number.isInteger(Number(input.buttonRadius)) && Number(input.buttonRadius) >= 0 && Number(input.buttonRadius) <= 28) result.buttonRadius = Number(input.buttonRadius);
        if (Number.isInteger(Number(input.cardRadius)) && Number(input.cardRadius) >= 0 && Number(input.cardRadius) <= 36) result.cardRadius = Number(input.cardRadius);
        if (['solid', 'gradient', 'outline'].includes(input.buttonStyle)) result.buttonStyle = input.buttonStyle;
        for (const field of ['cardStyle', 'courseCardStyle', 'teacherCardStyle']) {
            if (['elevated', 'flat', 'outlined', 'glass'].includes(input[field])) result[field] = input[field];
        }
        if (['16:9', '4:3', '1:1'].includes(input.courseImageRatio)) result.courseImageRatio = input.courseImageRatio;
        if (['banner', 'circle'].includes(input.teacherImageStyle)) result.teacherImageStyle = input.teacherImageStyle;
        if (['cover', 'contain'].includes(input.teacherImageFit)) result.teacherImageFit = input.teacherImageFit;
        if (Number.isInteger(Number(input.teacherImageHeight)) && Number(input.teacherImageHeight) >= 160 && Number(input.teacherImageHeight) <= 320) {
            result.teacherImageHeight = Number(input.teacherImageHeight);
        }
        return result;
    }

    function applyAdminPreview(config) {
        const preview = document.querySelector('#section-site-appearance .appearance-preview-surface');
        if (!preview) return;
        const page = preview.querySelector('.appearance-demo-page');
        if (!page) return;
        const variables = {
            '--demo-primary': config.primaryColor,
            '--demo-accent': config.accentColor,
            '--demo-bg': config.backgroundColor,
            '--demo-card': config.cardBackgroundColor,
            '--demo-border': config.cardBorderColor,
            '--demo-text': config.textColor,
            '--demo-muted': mixHex(config.textColor, config.cardBackgroundColor, 0.58),
            '--demo-title': config.sectionTitleColor,
            '--demo-navbar-bg': config.navbarBackgroundColor,
            '--demo-navbar-text': config.navbarTextColor,
            '--demo-hero-bg': config.heroBackgroundColor,
            '--demo-teachers-bg': config.teachersBackgroundColor,
            '--demo-subjects-bg': config.subjectsBackgroundColor,
            '--demo-courses-bg': config.coursesBackgroundColor,
            '--demo-faq-bg': config.faqBackgroundColor,
            '--demo-benefits-bg': config.benefitsBackgroundColor,
            '--demo-footer-bg': config.footerBackgroundColor,
            '--theme-button-text': config.buttonTextColor,
            '--theme-teacher-image-height': `${config.teacherImageHeight}px`,
            '--theme-teacher-image-fit': config.teacherImageFit,
            '--demo-teacher-image-height': `${Math.max(48, Math.min(96, Math.round(config.teacherImageHeight * 0.3)))}px`,
            '--demo-teacher-image-fit': config.teacherImageFit
        };
        for (const [name, value] of Object.entries(variables)) page.style.setProperty(name, value);
        page.dataset.cardStyle = config.cardStyle;
        page.dataset.courseStyle = config.courseCardStyle;
        page.dataset.teacherStyle = config.teacherCardStyle;
        page.dataset.buttonStyle = config.buttonStyle;
        page.dataset.teacherImage = config.teacherImageStyle;
        page.dataset.courseRatio = config.courseImageRatio;
        const previewFont = FONT_FAMILIES[config.fontFamily];
        page.style.setProperty('font-family', previewFont, 'important');
        page.querySelectorAll(':not(i):not(svg):not(svg *):not([class*="icon"]):not([class*="ti-"]):not([class~="fa"]):not([class~="fas"]):not([class~="far"]):not([class~="fab"]):not([class^="fa-"]):not([class*=" fa-"])')
            .forEach(node => node.style.setProperty('font-family', previewFont, 'important'));
        page.style.fontSize = `${config.fontSize}px`;
        page.style.setProperty('--theme-card-radius', `${config.cardRadius}px`);
        page.style.setProperty('--theme-button-radius', `${config.buttonRadius}px`);
        ensureFont(config.fontFamily);
    }

    function cardStyleRules(selectors, style) {
        const background = style === 'outlined' ? 'transparent'
            : style === 'glass' ? 'color-mix(in srgb, var(--theme-card-background) 78%, transparent)'
                : 'var(--theme-card-background)';
        const border = style === 'flat' ? '1px solid transparent'
            : style === 'outlined' ? '2px solid var(--theme-card-border)'
                : '1px solid var(--theme-card-border)';
        const shadow = style === 'elevated' ? '0 14px 34px color-mix(in srgb, var(--primary) 18%, transparent)' : 'none';
        const blur = style === 'glass' ? 'blur(14px)' : 'none';
        return `${selectors}{background:${background}!important;border:${border}!important;box-shadow:${shadow}!important;backdrop-filter:${blur};-webkit-backdrop-filter:${blur};}`;
    }

    function scopedCardSelectors(attribute, selectors) {
        return selectors.split(',').map(selector => `html[${attribute}] ${selector.trim()}`).join(',');
    }

    function mixHex(colorA, colorB, amount = 0.5) {
        const a = colorA.slice(1).match(/.{2}/g).map(value => parseInt(value, 16));
        const b = colorB.slice(1).match(/.{2}/g).map(value => parseInt(value, 16));
        return `#${a.map((value, index) => Math.round(value * (1 - amount) + b[index] * amount).toString(16).padStart(2, '0')).join('')}`;
    }

    function getOverrideStyle() {
        let style = document.getElementById('edge-site-appearance-css');
        if (!style) {
            style = document.createElement('style');
            style.id = 'edge-site-appearance-css';
            (document.head || document.documentElement).appendChild(style);
        }
        return style;
    }

    function ensureFont(fontFamily) {
        if (fontFamily === 'Custom') {
            const config = window.EdgeSiteAppearance?.current;
            if (!config?.customFontVersion || !config?.customFontFormat) return;
            let style = document.getElementById('edge-custom-font-css');
            if (!style) {
                style = document.createElement('style');
                style.id = 'edge-custom-font-css';
                document.head.appendChild(style);
            }
            const format = ({ woff2: 'woff2', woff: 'woff', ttf: 'truetype', otf: 'opentype' })[config.customFontFormat];
            const src = `${API_BASE}/api/site-appearance/font?v=${encodeURIComponent(config.customFontVersion)}`;
            style.textContent = `@font-face{font-family:'EdgeUploadedFont';src:url('${src}') format('${format}');font-style:normal;font-weight:100 900;font-display:swap;}`;
            return;
        }
        const href = GOOGLE_FONTS[fontFamily];
        if (!href || document.querySelector(`link[data-edge-font="${fontFamily}"]`)) return;
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.dataset.edgeFont = fontFamily;
        document.head.appendChild(link);
    }

    function apply(settings, options = {}) {
        const config = normaliseSettings(settings);
        api.current = config;
        if (IS_ADMIN_PAGE) {
            applyAdminPreview(config);
            if (options.persist) {
                try { localStorage.setItem(CACHE_KEY, JSON.stringify({ settings: config, cachedAt: Date.now() })); } catch (_) { }
            }
            return config;
        }
        const root = document.documentElement;
        const midText = mixHex(config.textColor, config.surfaceColor, 0.42);
        const mutedText = mixHex(config.textColor, config.surfaceColor, 0.60);
        const surfaceTint = `color-mix(in srgb, ${config.surfaceColor} 91%, ${config.primaryColor})`;
        const primaryLight = mixHex(config.primaryColor, '#FFFFFF', 0.16);
        const primaryDark = mixHex(config.primaryColor, '#000000', 0.23);
        const primarySelector = [
            '.edge-button--primary', '.btn-fill', '.btn-join', '.btn-primary', '.primary-btn', '.login-btn', '.register-btn', '.join-cta-btn',
            '.teacher-btn', '.btn-royal-action', '.subject-view-btn', '.submit-btn', '.cta-button', '.course-action-btn',
            'button[type="submit"]', 'input[type="submit"]'
        ].join(',');
        const roundableButtons = [
            'button:not([class*="icon"]):not([class*="arrow"]):not([class*="prev"]):not([class*="next"]):not([class*="close"]):not([class*="toggle"]):not([class*="menu"]):not([class*="dot"]):not([class*="theme"]):not([class*="pagination"])',
            'input[type="button"]', 'input[type="submit"]', '.edge-button:not([class*="icon"])', '.btn:not([class*="icon"])', '.btn-primary', '.primary-btn', '.login-btn', '.register-btn'
        ].join(',');
        const cardSelectors = [
            '.course-card', '.video-card', '.subject-card', '.form-card',
            '.auth-card', '.exam-card', '.hub-card', '.content-card', '.teacher-profile-card'
        ].join(',');
        const buttonStyleRules = config.buttonStyle === 'outline'
            ? `${primarySelector}{background:transparent!important;border:2px solid ${config.primaryColor}!important;color:${config.primaryColor}!important;box-shadow:none!important;}`
            : config.buttonStyle === 'gradient'
                ? `${primarySelector}{background:linear-gradient(135deg,${config.primaryColor} 0%,${config.accentColor} 100%)!important;border-color:transparent!important;color:${config.buttonTextColor}!important;}`
                : `${primarySelector}{background:${config.primaryColor}!important;border-color:${config.primaryColor}!important;color:${config.buttonTextColor}!important;}`;

        const variables = {
            '--primary': config.primaryColor,
            '--primary-light': primaryLight,
            '--primary-dark': primaryDark,
            '--primary-red': config.primaryColor,
            '--accent-green': config.accentColor,
            '--primary-green': config.accentColor,
            '--accent-yellow': config.accentColor,
            '--accent-orange': config.primaryColor,
            '--bg': config.backgroundColor,
            '--bg2': config.surfaceColor,
            '--bg3': surfaceTint,
            '--surface': config.surfaceColor,
            '--surface-alt': surfaceTint,
            '--theme-card-background': config.cardBackgroundColor,
            '--theme-card-border': config.cardBorderColor,
            '--creamy-white': config.surfaceColor,
            '--panel-white': config.surfaceColor,
            '--text-dark': config.textColor,
            '--txt': config.textColor,
            '--txt1': config.textColor,
            '--txt2': midText,
            '--txt3': mutedText,
            '--gray': midText,
            '--border': `color-mix(in srgb, ${config.primaryColor} 14%, transparent)`,
            '--border2': `color-mix(in srgb, ${config.primaryColor} 23%, transparent)`,
            '--header-outer': primaryDark,
            '--header-inner': `color-mix(in srgb, ${config.surfaceColor} 88%, transparent)`,
            '--header-text': config.primaryColor,
            '--button-fill-bg': config.primaryColor,
            '--button-fill-text': config.buttonTextColor,
            '--button-outline-bg': config.surfaceColor,
            '--button-outline-text': config.primaryColor,
            '--icon-bg': `color-mix(in srgb, ${config.primaryColor} 12%, transparent)`,
            '--icon-color': config.primaryColor,
            '--icon-border': `color-mix(in srgb, ${config.primaryColor} 25%, transparent)`,
            '--input-bg': config.surfaceColor,
            '--input-border': `color-mix(in srgb, ${config.primaryColor} 30%, ${config.surfaceColor})`,
            '--dark-charcoal': primaryDark,
            '--accent': config.accentColor,
            '--gold': config.accentColor,
            '--teal': config.accentColor,
            '--green': config.accentColor,
            '--blue': config.primaryColor,
            '--purple': config.accentColor,
            '--theme-font-family': FONT_FAMILIES[config.fontFamily],
            '--theme-font-size': `${config.fontSize}px`,
            '--theme-button-radius': `${config.buttonRadius}px`,
            '--theme-card-radius': `${config.cardRadius}px`,
            '--theme-teacher-image-height': `${config.teacherImageHeight}px`,
            '--theme-teacher-image-fit': config.teacherImageFit,
            '--theme-button-text': config.buttonTextColor,
            '--theme-navbar-background': config.navbarBackgroundColor,
            '--theme-navbar-text': config.navbarTextColor,
            '--theme-hero-background': config.heroBackgroundColor,
            '--theme-teachers-background': config.teachersBackgroundColor,
            '--theme-subjects-background': config.subjectsBackgroundColor,
            '--theme-courses-background': config.coursesBackgroundColor,
            '--theme-faq-background': config.faqBackgroundColor,
            '--theme-benefits-background': config.benefitsBackgroundColor,
            '--theme-footer-background': config.footerBackgroundColor,
            '--theme-section-title': config.sectionTitleColor
        };
        for (const [name, value] of Object.entries(variables)) root.style.setProperty(name, value);
        root.style.fontSize = `${config.fontSize}px`;
        root.dataset.siteAppearance = 'active';
        root.dataset.siteCardStyle = config.cardStyle;
        root.dataset.siteCourseCardStyle = config.courseCardStyle;
        root.dataset.siteTeacherCardStyle = config.teacherCardStyle;
        root.dataset.siteTeacherImage = config.teacherImageStyle;
        root.dataset.siteCourseImageRatio = config.courseImageRatio;
        if (document.body) document.body.dataset.siteButtonStyle = config.buttonStyle;
        ensureFont(config.fontFamily);

        const commonCards = '.video-card,.subject-card,.content-card,.teacher-profile-card';
        const courseCards = '.course-card,.video-grid .course-card-featured';
        const teacherCards = '.teacher-card';
        const courseImageRatio = ({ '16:9': '16 / 9', '4:3': '4 / 3', '1:1': '1 / 1' })[config.courseImageRatio];
        const teacherImageRules = config.teacherImageStyle === 'banner'
            ? `html[data-site-teacher-image="banner"] .teacher-card{padding:0!important;border-radius:8px!important;}html[data-site-teacher-image="banner"] .teacher-avatar-container{width:100%!important;height:var(--theme-teacher-image-height)!important;aspect-ratio:auto!important;margin:0!important;overflow:hidden!important;border-radius:0!important;}html[data-site-teacher-image="banner"] .teacher-avatar{width:100%!important;height:100%!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;}html[data-site-teacher-image="banner"] .teacher-avatar img{width:100%!important;height:100%!important;border:0!important;border-radius:0!important;object-fit:${config.teacherImageFit}!important;object-position:center bottom!important;}html[data-site-teacher-image="banner"] .teacher-avatar::after{display:none!important;}`
            : `html[data-site-teacher-image="circle"] .teacher-card{padding:24px 18px!important;}html[data-site-teacher-image="circle"] .teacher-avatar-container{width:160px!important;height:160px!important;margin:0 auto 20px!important;overflow:visible!important;border-radius:50%!important;}html[data-site-teacher-image="circle"] .teacher-avatar{width:160px!important;height:160px!important;padding:4px!important;border-radius:50%!important;}html[data-site-teacher-image="circle"] .teacher-avatar img{width:152px!important;height:152px!important;border-radius:50%!important;object-fit:${config.teacherImageFit}!important;}`;
        getOverrideStyle().textContent = `
            html, body { font-family: var(--theme-font-family) !important; }
            html[data-site-appearance="active"] body :not(i):not(svg):not(svg *):not([class*="icon"]):not([class*="ti-"]):not([class~="fa"]):not([class~="fas"]):not([class~="far"]):not([class~="fab"]):not([class^="fa-"]):not([class*=" fa-"]){font-family:var(--theme-font-family)!important;}
            body { font-size: var(--theme-font-size) !important; color: var(--text-dark, var(--txt)) !important; background-color: var(--bg) !important; }
            body.dark-mode {
                --bg: #0d1526;
                --bg2: #152038;
                --bg3: #1c2e50;
                --surface: #152038;
                --surface-alt: #1c2e50;
                --creamy-white: #152038;
                --panel-white: #152038;
                --text-dark: #e8effe;
                --txt: #e8effe;
                --txt1: #e8effe;
                --txt2: #b4c3df;
                --txt3: #8aa0c8;
                --gray: #8aa0c8;
                --border: rgba(61, 142, 240, 0.22);
                --border2: rgba(61, 142, 240, 0.34);
                --header-outer: #0d1526;
                --header-inner: rgba(21, 32, 56, 0.88);
                --header-text: #3d8ef0;
                --button-outline-bg: #1c2e50;
                --button-outline-text: #e8effe;
                --input-bg: #1c2e50;
                --input-border: #2a4070;
                --theme-card-background: ${config.cardBackgroundColorDark};
                --theme-card-border: ${config.cardBorderColorDark};
            }
            html[data-site-appearance="active"] body:not(.dark-mode) header .header-inner { background:var(--theme-navbar-background)!important;color:var(--theme-navbar-text)!important;border-color:color-mix(in srgb,var(--primary) 16%,transparent)!important; }
            html[data-site-appearance="active"] body:not(.dark-mode) header .header-inner .nav-link-item:not(.active) { color:var(--theme-navbar-text)!important; }
            html[data-site-appearance="active"] body:not(.dark-mode) header .header-inner .header-brand,
            html[data-site-appearance="active"] body:not(.dark-mode) header .header-inner .header-actions { color:var(--theme-navbar-text)!important; }
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .main-hero-area,
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .hero-banner { background-color:var(--theme-hero-background)!important; }
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .teachers-section { background:var(--theme-teachers-background)!important; }
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .subjects-section { background:var(--theme-subjects-background)!important; }
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .courses-section { background:var(--theme-courses-background)!important; }
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .home-faq-section { background:var(--theme-faq-background)!important; }
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .edge-benefits-section { background:var(--theme-benefits-background)!important; }
            html[data-site-appearance="active"] body .site-footer { background:var(--theme-footer-background)!important; }
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .teachers-section .section-title,
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .subjects-section .section-title,
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .courses-section .section-main-title,
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .home-faq-section h2,
            html[data-site-appearance="active"] body.home-page:not(.dark-mode) .edge-benefits-section h2 { color:var(--theme-section-title)!important; }
            ${roundableButtons} { border-radius: var(--theme-button-radius) !important; }
            ${cardSelectors} { border-radius: var(--theme-card-radius) !important; }
            ${buttonStyleRules}
            ${cardStyleRules(scopedCardSelectors('data-site-card-style', commonCards), config.cardStyle)}
            ${cardStyleRules(scopedCardSelectors('data-site-course-card-style', courseCards), config.courseCardStyle)}
            ${cardStyleRules(scopedCardSelectors('data-site-teacher-card-style', teacherCards), config.teacherCardStyle)}
            html[data-site-course-image-ratio] .course-card .course-thumb-wrap,html[data-site-course-image-ratio] #latest-videos .course-card-featured .course-thumb-wrap{width:100%!important;height:auto!important;aspect-ratio:${courseImageRatio}!important;}
            ${teacherImageRules}
        `;
        if (options.persist) {
            try { localStorage.setItem(CACHE_KEY, JSON.stringify({ settings: config, cachedAt: Date.now() })); } catch (_) { }
        }
        return config;
    }

    async function refresh() {
        if (IS_ADMIN_PAGE) return api.current;
        const response = await fetch(`${API_BASE}/api/site-appearance`, { credentials: 'same-origin', cache: 'no-store' });
        const data = await response.json().catch(() => null);
        if (data?.success && data.settings) {
            const next = normaliseSettings(data.settings);
            if (JSON.stringify(next) !== JSON.stringify(api.current)) {
                return apply(next, { persist: true });
            }
        }
        return api.current;
    }

    const api = {
        defaults: { ...DEFAULTS },
        current: { ...DEFAULTS },
        apply,
        refresh,
        normaliseSettings
    };
    window.EdgeSiteAppearance = api;

    let shouldFetch = true;
    try {
        const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
        if (cached) {
            const cachedSettings = cached.settings || cached;
            apply(cachedSettings);
            shouldFetch = !cached.cachedAt || Date.now() - cached.cachedAt >= CACHE_TTL_MS;
        }
    } catch (_) { }

    if (shouldFetch) {
        fetch(`${API_BASE}/api/site-appearance`, { credentials: 'same-origin', cache: 'no-store' })
            .then(response => response.ok ? response.json() : null)
            .then(data => {
                if (!data?.success || !data.settings) return;
                const config = apply(data.settings, { persist: true });
                window.dispatchEvent(new CustomEvent('edge:appearance-loaded', { detail: config }));
            })
            .catch(() => { });
    }
})();
