(function () {
    'use strict';

    const DEFAULTS = Object.freeze({
        primaryColor: '#1A6BDB',
        accentColor: '#00B894',
        backgroundColor: '#F0F4FF',
        surfaceColor: '#FFFFFF',
        textColor: '#1A2744',
        buttonTextColor: '#FFFFFF',
        fontFamily: 'Tajawal',
        customFontName: '',
        customFontFormat: '',
        customFontVersion: null,
        fontSize: 16,
        buttonRadius: 14,
        cardRadius: 20,
        buttonStyle: 'solid'
    });
    const CACHE_KEY = 'edge_site_appearance_v1';
    const CACHE_TTL_MS = 60 * 1000;
    const API_BASE = `${window.location.origin}${window.location.pathname.includes('/masar') ? '/masar' : ''}`;
    const FONT_FAMILIES = {
        Tajawal: "'Tajawal', 'Segoe UI', Tahoma, sans-serif",
        Cairo: "'Cairo', 'Segoe UI', Tahoma, sans-serif",
        Arial: "Arial, 'Segoe UI', sans-serif",
        Custom: "'EdgeUploadedFont', 'Tajawal', 'Segoe UI', Tahoma, sans-serif"
    };
    const GOOGLE_FONTS = {
        Tajawal: 'https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap',
        Cairo: 'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap'
    };

    function normaliseSettings(input = {}) {
        const result = { ...DEFAULTS };
        for (const field of ['primaryColor', 'accentColor', 'backgroundColor', 'surfaceColor', 'textColor', 'buttonTextColor']) {
            if (typeof input[field] === 'string' && /^#[\da-f]{6}$/i.test(input[field])) result[field] = input[field].toUpperCase();
        }
        if (Object.prototype.hasOwnProperty.call(FONT_FAMILIES, input.fontFamily)) result.fontFamily = input.fontFamily;
        if (typeof input.customFontName === 'string') result.customFontName = input.customFontName.slice(0, 120);
        if (['woff2', 'woff', 'ttf', 'otf'].includes(input.customFontFormat)) result.customFontFormat = input.customFontFormat;
        const fontVersion = Number(input.customFontVersion);
        if (Number.isSafeInteger(fontVersion) && fontVersion > 0) result.customFontVersion = fontVersion;
        if (Number.isInteger(Number(input.fontSize)) && Number(input.fontSize) >= 14 && Number(input.fontSize) <= 20) result.fontSize = Number(input.fontSize);
        if (Number.isInteger(Number(input.buttonRadius)) && Number(input.buttonRadius) >= 0 && Number(input.buttonRadius) <= 28) result.buttonRadius = Number(input.buttonRadius);
        if (Number.isInteger(Number(input.cardRadius)) && Number(input.cardRadius) >= 0 && Number(input.cardRadius) <= 36) result.cardRadius = Number(input.cardRadius);
        if (['solid', 'gradient', 'outline'].includes(input.buttonStyle)) result.buttonStyle = input.buttonStyle;
        return result;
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
        const root = document.documentElement;
        const midText = mixHex(config.textColor, config.surfaceColor, 0.42);
        const mutedText = mixHex(config.textColor, config.surfaceColor, 0.60);
        const surfaceTint = `color-mix(in srgb, ${config.surfaceColor} 91%, ${config.primaryColor})`;
        const primaryLight = mixHex(config.primaryColor, '#FFFFFF', 0.16);
        const primaryDark = mixHex(config.primaryColor, '#000000', 0.23);
        const primarySelector = [
            '.btn-primary', '.primary-btn', '.login-btn', '.register-btn', '.join-cta-btn',
            '.subject-view-btn', '.submit-btn', '.cta-button', '.course-action-btn',
            'button[type="submit"]', 'input[type="submit"]'
        ].join(',');
        const roundableButtons = [
            'button:not([class*="icon"]):not([class*="arrow"]):not([class*="prev"]):not([class*="next"]):not([class*="close"]):not([class*="toggle"]):not([class*="menu"]):not([class*="dot"]):not([class*="theme"]):not([class*="pagination"])',
            'input[type="button"]', 'input[type="submit"]', '.btn:not([class*="icon"])', '.btn-primary', '.primary-btn', '.login-btn', '.register-btn'
        ].join(',');
        const cardSelectors = [
            '.course-card', '.video-card', '.teacher-card', '.subject-card', '.form-card',
            '.auth-card', '.exam-card', '.hub-card', '.content-card', '.teacher-profile-card'
        ].join(',');
        const buttonStyleRules = config.buttonStyle === 'gradient'
            ? `${primarySelector}{background:linear-gradient(135deg,${config.primaryColor},${config.accentColor})!important;border-color:transparent!important;color:${config.buttonTextColor}!important;}`
            : config.buttonStyle === 'outline'
                ? `${primarySelector}{background:transparent!important;border:2px solid ${config.primaryColor}!important;color:${config.primaryColor}!important;box-shadow:none!important;}`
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
            '--theme-button-text': config.buttonTextColor
        };
        for (const [name, value] of Object.entries(variables)) root.style.setProperty(name, value);
        root.style.fontSize = `${config.fontSize}px`;
        root.dataset.siteAppearance = 'active';
        if (document.body) document.body.dataset.siteButtonStyle = config.buttonStyle;
        ensureFont(config.fontFamily);

        getOverrideStyle().textContent = `
            html, body { font-family: var(--theme-font-family) !important; }
            body { font-size: var(--theme-font-size) !important; color: var(--text-dark, var(--txt)) !important; background-color: var(--bg) !important; }
            ${roundableButtons} { border-radius: var(--theme-button-radius) !important; }
            ${cardSelectors} { border-radius: var(--theme-card-radius) !important; }
            ${buttonStyleRules}
        `;
        if (options.persist) {
            try { localStorage.setItem(CACHE_KEY, JSON.stringify({ settings: config, cachedAt: Date.now() })); } catch (_) {}
        }
        return config;
    }

    const api = {
        defaults: { ...DEFAULTS },
        current: { ...DEFAULTS },
        apply,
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
    } catch (_) {}

    if (shouldFetch) {
        fetch(`${API_BASE}/api/site-appearance`, { credentials: 'same-origin', cache: 'no-store' })
            .then(response => response.ok ? response.json() : null)
            .then(data => {
                if (!data?.success || !data.settings) return;
                const config = apply(data.settings, { persist: true });
                window.dispatchEvent(new CustomEvent('edge:appearance-loaded', { detail: config }));
            })
            .catch(() => {});
    }
})();
