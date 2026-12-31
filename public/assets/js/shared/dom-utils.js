/**
 * Shared DOM, escaping, formatting, and UI state utilities for EDGE Academy.
 * Exposed globally as window.EdgeUI (no bundler required).
 */
(() => {
    const HTML_ESCAPE_MAP = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    };

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, ch => HTML_ESCAPE_MAP[ch]);
    }

    function teacherCard(teacher, image) {
        const name = escapeHtml(teacher.name || 'مدرس EDGE');
        const subject = escapeHtml(teacher.subjectAr || 'مدرس المادة');
        const src = escapeHtml(!image || /(?:^|\/)man\.webp(?:\?|$)/i.test(image) ? '/imges/teacher-placeholder.svg' : image);
        const href = 'teacher-profile?id=' + encodeURIComponent(teacher._id);
        return `<a class="teacher-card teacher-directory-card" href="${href}" aria-label="عرض صفحة ${name}">
            <div class="teacher-avatar-container"><div class="teacher-avatar">
                <img src="${src}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='/imges/teacher-placeholder.svg'">
            </div><span class="teacher-card-subject-tag">${subject}</span></div>
            <div class="teacher-card-meta"><div class="teacher-card-info">
                <h3 class="teacher-name">${name}</h3><span class="teacher-subject">${subject}</span>
            </div><span class="teacher-card-action">عرض الملف الشخصي <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg></span></div>
        </a>`;
    }

    function formatDateAr(value, options = { dateStyle: 'medium', timeStyle: 'short' }) {
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return '';
        return date.toLocaleString('ar-EG', options);
    }

    function formatCurrency(amount, currency = 'ج.م') {
        const num = Number(amount);
        if (!Number.isFinite(num)) return `0 ${currency}`;
        return `${num.toLocaleString('ar-EG')} ${currency}`;
    }

    function setButtonLoading(button, isLoading, loadingText = 'جاري التحميل...') {
        if (!button) return;
        if (isLoading) {
            if (!button.dataset.edgeOrigHtml) {
                button.dataset.edgeOrigHtml = button.innerHTML;
            }
            button.disabled = true;
            button.classList.add('is-loading');
            button.setAttribute('aria-busy', 'true');
            button.innerHTML = `<span class="edge-btn-spinner" aria-hidden="true"></span><span>${escapeHtml(loadingText)}</span>`;
        } else {
            button.disabled = false;
            button.classList.remove('is-loading');
            button.removeAttribute('aria-busy');
            if (button.dataset.edgeOrigHtml) {
                button.innerHTML = button.dataset.edgeOrigHtml;
                delete button.dataset.edgeOrigHtml;
            }
        }
    }

    function renderEmptyState(container, { icon = 'fa-inbox', title = 'لا توجد بيانات حالياً', message = '' } = {}) {
        if (!container) return;
        container.innerHTML = `
            <div class="edge-empty-state" role="status">
                <i class="fas ${escapeHtml(icon)}" aria-hidden="true"></i>
                <h3>${escapeHtml(title)}</h3>
                ${message ? `<p>${escapeHtml(message)}</p>` : ''}
            </div>
        `;
    }

    function renderErrorState(container, { title = 'تعذر تحميل البيانات', message = 'حدث خطأ أثناء الاتصال بالخادم. حاول مرة أخرى.' } = {}) {
        if (!container) return;
        container.innerHTML = `
            <div class="edge-error-state" role="alert">
                <i class="fas fa-circle-exclamation" aria-hidden="true"></i>
                <h3>${escapeHtml(title)}</h3>
                <p>${escapeHtml(message)}</p>
            </div>
        `;
    }

    function renderSkeletonRows(container, count = 4) {
        if (!container) return;
        const rows = Array.from({ length: Math.max(1, Number(count) || 4) }, () =>
            '<div class="edge-skeleton-line" aria-hidden="true"></div>'
        ).join('');
        container.innerHTML = `<div class="edge-skeleton-stack" role="status" aria-label="جاري التحميل">${rows}</div>`;
    }

    window.EdgeUI = Object.assign(window.EdgeUI || {}, {
        escapeHtml,
        teacherCard,
        formatDateAr,
        formatCurrency,
        setButtonLoading,
        renderEmptyState,
        renderErrorState,
        renderSkeletonRows
    });
})();
