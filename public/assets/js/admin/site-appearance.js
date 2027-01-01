
const DEFAULT_SITE_APPEARANCE = {
    primaryColor: '#1A6BDB', accentColor: '#00B894', backgroundColor: '#F0F4FF',
    surfaceColor: '#FFFFFF', cardBackgroundColor: '#FFFFFF', cardBorderColor: '#DDE7F7',
    cardBackgroundColorDark: '#152038', cardBorderColorDark: '#2A4070',
    navbarBackgroundColor: '#FFFFFF', navbarTextColor: '#1A2744', heroBackgroundColor: '#EAF2FF',
    teachersBackgroundColor: '#F6F8FC', subjectsBackgroundColor: '#EDF4FF', coursesBackgroundColor: '#FFFFFF',
    faqBackgroundColor: '#F6F8FC', benefitsBackgroundColor: '#EAF2FF', footerBackgroundColor: '#102B4E', sectionTitleColor: '#1A2744',
    textColor: '#1A2744', buttonTextColor: '#FFFFFF',
    fontFamily: 'Alexandria', customFontName: '', customFontFormat: '', customFontVersion: null,
    fontSize: 16, buttonRadius: 14, cardRadius: 8, buttonStyle: 'solid',
    cardStyle: 'elevated', courseCardStyle: 'elevated', teacherCardStyle: 'elevated',
    courseImageRatio: '16:9', teacherImageStyle: 'banner', teacherImageFit: 'cover', teacherImageHeight: 220
};

function collectSiteAppearanceForm() {
    return {
        primaryColor: document.getElementById('appearance-primary').value,
        accentColor: document.getElementById('appearance-accent').value,
        backgroundColor: document.getElementById('appearance-background').value,
        surfaceColor: document.getElementById('appearance-surface').value,
        cardBackgroundColor: document.getElementById('appearance-card-background').value,
        cardBorderColor: document.getElementById('appearance-card-border').value,
        cardBackgroundColorDark: document.getElementById('appearance-card-background-dark').value,
        cardBorderColorDark: document.getElementById('appearance-card-border-dark').value,
        navbarBackgroundColor: document.getElementById('appearance-navbar-background').value,
        navbarTextColor: document.getElementById('appearance-navbar-text').value,
        heroBackgroundColor: document.getElementById('appearance-hero-background').value,
        teachersBackgroundColor: document.getElementById('appearance-teachers-background').value,
        subjectsBackgroundColor: document.getElementById('appearance-subjects-background').value,
        coursesBackgroundColor: document.getElementById('appearance-courses-background').value,
        faqBackgroundColor: document.getElementById('appearance-faq-background').value,
        benefitsBackgroundColor: document.getElementById('appearance-benefits-background').value,
        footerBackgroundColor: document.getElementById('appearance-footer-background').value,
        sectionTitleColor: document.getElementById('appearance-section-title').value,
        textColor: document.getElementById('appearance-text').value,
        buttonTextColor: document.getElementById('appearance-button-text').value,
        fontFamily: document.getElementById('appearance-font').value,
        customFontName: window.EdgeSiteAppearance?.current?.customFontName || '',
        customFontFormat: window.EdgeSiteAppearance?.current?.customFontFormat || '',
        customFontVersion: window.EdgeSiteAppearance?.current?.customFontVersion || null,
        cardStyle: document.getElementById('appearance-card-style').value,
        courseCardStyle: document.getElementById('appearance-course-style').value,
        teacherCardStyle: document.getElementById('appearance-teacher-style').value,
        courseImageRatio: document.getElementById('appearance-course-image-ratio').value,
        teacherImageStyle: document.getElementById('appearance-teacher-image-style').value,
        teacherImageFit: document.getElementById('appearance-teacher-image-fit').value,
        teacherImageHeight: Number(document.getElementById('appearance-teacher-image-height').value),
        fontSize: Number(document.getElementById('appearance-font-size').value),
        buttonRadius: Number(document.getElementById('appearance-button-radius').value),
        cardRadius: Number(document.getElementById('appearance-card-radius').value),
        buttonStyle: document.getElementById('appearance-button-style').value
    };
}

function fillSiteAppearanceForm(settings = DEFAULT_SITE_APPEARANCE) {
    const values = { ...DEFAULT_SITE_APPEARANCE, ...settings };
    const customFontOption = document.getElementById('appearance-font-custom-option');
    if (customFontOption) {
        customFontOption.hidden = !values.customFontVersion;
        customFontOption.textContent = values.customFontName ? `الخط المخصص: ${values.customFontName}` : 'خط مخصص';
        if (!values.customFontVersion && values.fontFamily === 'Custom') values.fontFamily = 'Alexandria';
    }
    const fields = {
        primary: values.primaryColor, accent: values.accentColor, background: values.backgroundColor,
        surface: values.surfaceColor, text: values.textColor, 'button-text': values.buttonTextColor,
        'card-background': values.cardBackgroundColor, 'card-border': values.cardBorderColor,
        'card-background-dark': values.cardBackgroundColorDark, 'card-border-dark': values.cardBorderColorDark,
        'navbar-background': values.navbarBackgroundColor, 'navbar-text': values.navbarTextColor,
        'hero-background': values.heroBackgroundColor, 'teachers-background': values.teachersBackgroundColor,
        'subjects-background': values.subjectsBackgroundColor, 'courses-background': values.coursesBackgroundColor,
        'faq-background': values.faqBackgroundColor, 'benefits-background': values.benefitsBackgroundColor,
        'footer-background': values.footerBackgroundColor, 'section-title': values.sectionTitleColor,
        font: values.fontFamily, 'font-size': values.fontSize, 'button-radius': values.buttonRadius,
        'card-radius': values.cardRadius, 'button-style': values.buttonStyle, 'card-style': values.cardStyle,
        'course-style': values.courseCardStyle, 'teacher-style': values.teacherCardStyle,
        'course-image-ratio': values.courseImageRatio, 'teacher-image-style': values.teacherImageStyle,
        'teacher-image-fit': values.teacherImageFit, 'teacher-image-height': values.teacherImageHeight
    };
    for (const [key, value] of Object.entries(fields)) {
        const control = document.getElementById(`appearance-${key}`);
        if (control) control.value = value;
    }
    document.getElementById('appearance-font-size-label').textContent = values.fontSize;
    document.getElementById('appearance-button-radius-label').textContent = values.buttonRadius;
    document.getElementById('appearance-card-radius-label').textContent = values.cardRadius;
    document.getElementById('appearance-teacher-image-height-label').textContent = values.teacherImageHeight;
}

function setAppearanceStatus(message, isError = false) {
    const status = document.getElementById('appearance-status');
    if (!status) return;
    status.textContent = message;
    status.style.color = isError ? '#ef4444' : 'var(--txt2)';
}

function showSelectedSiteFont(input) {
    const label = document.getElementById('appearance-font-file-name');
    if (label) label.textContent = input.files?.[0]?.name || 'الصيغ المدعومة: WOFF2 وWOFF وTTF وOTF — بحد أقصى 5 ميجابايت.';
}

function previewSiteAppearance() {
    const settings = collectSiteAppearanceForm();
    document.getElementById('appearance-font-size-label').textContent = settings.fontSize;
    document.getElementById('appearance-button-radius-label').textContent = settings.buttonRadius;
    document.getElementById('appearance-card-radius-label').textContent = settings.cardRadius;
    document.getElementById('appearance-teacher-image-height-label').textContent = settings.teacherImageHeight;
    if (window.EdgeSiteAppearance) window.EdgeSiteAppearance.apply(settings);
    setAppearanceStatus('معاينة مباشرة — اضغط حفظ وتطبيق لنشر التغيير.');
}

function setAppearancePreviewViewport(viewport, button) {
    const surface = document.querySelector('#section-site-appearance .appearance-preview-surface');
    if (!surface || !['desktop', 'mobile'].includes(viewport)) return;
    surface.dataset.viewport = viewport;
    document.querySelectorAll('#section-site-appearance .appearance-demo-view-toggle button').forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
    });
}

function applyAppearancePreset(preset) {
    const presets = {
        edge: { primaryColor: '#1A6BDB', accentColor: '#00B894', backgroundColor: '#F0F4FF', surfaceColor: '#FFFFFF', textColor: '#1A2744', navbarBackgroundColor: '#FFFFFF', navbarTextColor: '#1A2744', heroBackgroundColor: '#EAF2FF', teachersBackgroundColor: '#F6F8FC', subjectsBackgroundColor: '#EDF4FF', coursesBackgroundColor: '#FFFFFF', faqBackgroundColor: '#F6F8FC', benefitsBackgroundColor: '#EAF2FF', footerBackgroundColor: '#102B4E', sectionTitleColor: '#1A2744' },
        ocean: { primaryColor: '#087EBA', accentColor: '#17BEBB', backgroundColor: '#EAF7FC', surfaceColor: '#FFFFFF', textColor: '#15324A', navbarBackgroundColor: '#FFFFFF', navbarTextColor: '#15324A', heroBackgroundColor: '#DDF5FC', teachersBackgroundColor: '#F2FAFC', subjectsBackgroundColor: '#E4F5FB', coursesBackgroundColor: '#FFFFFF', faqBackgroundColor: '#F2FAFC', benefitsBackgroundColor: '#DDF5FC', footerBackgroundColor: '#123747', sectionTitleColor: '#15324A' },
        violet: { primaryColor: '#6848C7', accentColor: '#E45A8D', backgroundColor: '#F4F0FF', surfaceColor: '#FFFFFF', textColor: '#2C2447', navbarBackgroundColor: '#FFFFFF', navbarTextColor: '#2C2447', heroBackgroundColor: '#EEE8FF', teachersBackgroundColor: '#F8F5FF', subjectsBackgroundColor: '#F0EBFF', coursesBackgroundColor: '#FFFFFF', faqBackgroundColor: '#F8F5FF', benefitsBackgroundColor: '#EEE8FF', footerBackgroundColor: '#241D3E', sectionTitleColor: '#2C2447' }
    };
    const selected = presets[preset];
    if (!selected) return;
    document.getElementById('appearance-primary').value = selected.primaryColor;
    document.getElementById('appearance-accent').value = selected.accentColor;
    document.getElementById('appearance-background').value = selected.backgroundColor;
    document.getElementById('appearance-surface').value = selected.surfaceColor;
    document.getElementById('appearance-text').value = selected.textColor;
    const sectionInputIds = {
        navbarBackgroundColor: 'appearance-navbar-background', navbarTextColor: 'appearance-navbar-text',
        heroBackgroundColor: 'appearance-hero-background', teachersBackgroundColor: 'appearance-teachers-background',
        subjectsBackgroundColor: 'appearance-subjects-background', coursesBackgroundColor: 'appearance-courses-background',
        faqBackgroundColor: 'appearance-faq-background', benefitsBackgroundColor: 'appearance-benefits-background',
        footerBackgroundColor: 'appearance-footer-background', sectionTitleColor: 'appearance-section-title'
    };
    for (const [field, id] of Object.entries(sectionInputIds)) {
        const input = document.getElementById(id);
        if (input) input.value = selected[field];
    }
    previewSiteAppearance();
}

function appearanceApiOptions(method = 'GET', body) {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
    const headers = {};
    if (token) headers.Authorization = `Bearer ${token}`;
    const options = { method, cache: 'no-store', credentials: 'include', headers };
    if (body !== undefined) {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(body);
    }
    return options;
}

function appearanceRequestError(response, data, fallback) {
    if (response.status === 401) {
        localStorage.removeItem('currentUser');
        setTimeout(() => { window.location.href = 'admin-login'; }, 1800);
        return 'انتهت جلسة الإدارة. سيتم نقلك لتسجيل الدخول مرة أخرى.';
    }
    if (response.status === 403) return 'الحساب الحالي لا يملك صلاحية تعديل هوية المنصة.';
    return data?.message || fallback;
}

async function adminLogout() {
    try {
        await fetch(`${API}/api/logout`, { method: 'POST', credentials: 'include', cache: 'no-store' });
    } catch (_) {}
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    window.location.href = 'admin-login';
}

async function loadSiteAppearanceSettings() {
    try {
        const apiBase = typeof API !== 'undefined' ? API : window.location.origin;
        const response = await fetch(`${apiBase}/api/site-appearance`, appearanceApiOptions());
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(appearanceRequestError(response, data, 'تعذر تحميل الإعدادات'));
        fillSiteAppearanceForm(data.settings);
        if (window.EdgeSiteAppearance) window.EdgeSiteAppearance.apply(data.settings, { persist: true });
        setAppearanceStatus('تم تحميل الشكل الحالي. غيّر الخيارات لمعاينتها.');
    } catch (error) {
        setAppearanceStatus(error.message, true);
    }
}

async function saveSiteAppearance() {
    const button = document.getElementById('appearance-save-btn');
    button.disabled = true;
    setAppearanceStatus('جاري حفظ الإعدادات...');
    try {
        const apiBase = typeof API !== 'undefined' ? API : window.location.origin;
        const response = await fetch(`${apiBase}/api/site-appearance`, appearanceApiOptions('PUT', collectSiteAppearanceForm()));
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(appearanceRequestError(response, data, 'تعذر حفظ الإعدادات'));
        fillSiteAppearanceForm(data.settings);
        if (window.EdgeSiteAppearance) window.EdgeSiteAppearance.apply(data.settings, { persist: true });
        setAppearanceStatus('اتحفظت الإعدادات واتطبقت. هتظهر للزوار مع تحديث الصفحة.');
        Swal.fire({ icon: 'success', title: 'تم تطبيق الشكل الجديد', timer: 1700, showConfirmButton: false });
    } catch (error) {
        setAppearanceStatus(error.message, true);
        Swal.fire({ icon: 'error', title: 'تعذر حفظ الشكل', text: error.message });
    } finally {
        button.disabled = false;
    }
}

async function uploadSiteFont() {
    const input = document.getElementById('appearance-font-file');
    const button = document.getElementById('appearance-font-upload-btn');
    const file = input?.files?.[0];
    if (!file) {
        setAppearanceStatus('اختر ملف الخط الذي تريد رفعه أولاً.', true);
        return;
    }
    if (file.size > 5 * 1024 * 1024) {
        setAppearanceStatus('حجم الخط أكبر من 5 ميجابايت.', true);
        return;
    }
    button.disabled = true;
    setAppearanceStatus('جاري رفع الخط وتطبيقه...');
    try {
        const apiBase = typeof API !== 'undefined' ? API : window.location.origin;
        const form = new FormData();
        form.append('font', file);
        const response = await fetch(`${apiBase}/api/site-appearance/font`, {
            method: 'POST', cache: 'no-store', credentials: 'include',
            headers: (() => {
                const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
                return token ? { Authorization: `Bearer ${token}` } : {};
            })(),
            body: form
        });
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(appearanceRequestError(response, data, 'تعذر رفع الخط'));
        fillSiteAppearanceForm(data.settings);
        if (window.EdgeSiteAppearance) window.EdgeSiteAppearance.apply(data.settings, { persist: true });
        input.value = '';
        showSelectedSiteFont(input);
        setAppearanceStatus(`تم رفع «${data.settings.customFontName}» وتطبيقه على صفحات المنصة.`);
        Swal.fire({ icon: 'success', title: 'تم رفع الخط وتطبيقه', timer: 1800, showConfirmButton: false });
    } catch (error) {
        setAppearanceStatus(error.message, true);
        Swal.fire({ icon: 'error', title: 'تعذر رفع الخط', text: error.message });
    } finally {
        button.disabled = false;
    }
}

async function resetSiteAppearance() {
    const confirmation = await Swal.fire({
        title: 'استعادة شكل EDGE الافتراضي؟',
        text: 'سيُستبدل الشكل الحالي بالألوان والخط والإعدادات الافتراضية.',
        icon: 'question', showCancelButton: true,
        confirmButtonText: 'استعادة الافتراضي', cancelButtonText: 'إلغاء'
    });
    if (!confirmation.isConfirmed) return;
    try {
        const apiBase = typeof API !== 'undefined' ? API : window.location.origin;
        const response = await fetch(`${apiBase}/api/site-appearance/reset`, appearanceApiOptions('POST', {}));
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(appearanceRequestError(response, data, 'تعذر استعادة الشكل الافتراضي'));
        fillSiteAppearanceForm(data.settings);
        if (window.EdgeSiteAppearance) window.EdgeSiteAppearance.apply(data.settings, { persist: true });
        setAppearanceStatus('رجع شكل المنصة للإعدادات الافتراضية.');
        Swal.fire({ icon: 'success', title: 'تمت الاستعادة', timer: 1500, showConfirmButton: false });
    } catch (error) {
        setAppearanceStatus(error.message, true);
        Swal.fire({ icon: 'error', title: 'تعذر الاستعادة', text: error.message });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('section-site-appearance')) {
        loadSiteAppearanceSettings();
    }
});
