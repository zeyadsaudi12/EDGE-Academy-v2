/* =========================================================
 * EDGE Academy — Standalone 3-Step Password Reset Flow
 * Works on /forgot-password (public/pages/forgot-password.html)
 * Step 1: Phone + Email -> POST /api/forgot-password
 * Step 2: Alphanumeric Code -> POST /api/verify-reset-code
 * Step 3: New Password -> POST /api/reset-password
 * ========================================================= */
(() => {
    const state = {
        phone: '',
        email: '',
        code: ''
    };

    const apiBase = window.location.pathname.startsWith('/masar/') ? '/masar/api' : '/api';

    function qs(id) {
        return document.getElementById(id);
    }

    function setFeedback(message, type = '') {
        const el = qs('pwResetFeedback');
        if (!el) return;
        el.textContent = message || '';
        el.className = `pw-reset-feedback${message ? ` visible ${type}` : ''}`;
    }

    function setStep(step) {
        document.querySelectorAll('.pw-reset-step').forEach(node => {
            node.classList.toggle('active', Number(node.dataset.step) === step);
        });
        document.querySelectorAll('.pw-reset-dot').forEach(dot => {
            const idx = Number(dot.dataset.stepDot);
            dot.classList.toggle('active', idx === step);
            dot.classList.toggle('done', idx < step);
        });
        setFeedback('');
    }

    async function postJson(path, body) {
        const response = await fetch(`${apiBase}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.success) {
            throw new Error(data.message || 'تعذر تنفيذ الطلب. حاول مرة أخرى.');
        }
        return data;
    }

    async function handleSendCode(event) {
        event.preventDefault();
        const phone = qs('pwResetPhone')?.value.trim() || '';
        const email = qs('pwResetEmail')?.value.trim().toLowerCase() || '';
        const btn = qs('pwResetSendBtn');
        if (!/^01[0125]\d{8}$/.test(phone)) {
            return setFeedback('أدخل رقم هاتف مصري صحيح مكون من 11 رقماً.', 'error');
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return setFeedback('أدخل بريداً إلكترونياً صحيحاً لاستلام الكود.', 'error');
        }
        if (btn) btn.disabled = true;
        setFeedback('جاري إرسال كود التحقق إلى بريدك...', 'info');
        try {
            const data = await postJson('/forgot-password', { phone, email });
            state.phone = phone;
            state.email = email;
            const hint = qs('pwResetEmailHint');
            if (hint) hint.textContent = email;
            setStep(2);
            setFeedback(data.message || 'تم إرسال كود التحقق إلى بريدك.', 'success');
            setTimeout(() => qs('pwResetCode')?.focus(), 80);
        } catch (error) {
            setFeedback(error.message, 'error');
        } finally {
            if (btn) btn.disabled = false;
        }
    }

    async function handleVerifyCode(event) {
        event.preventDefault();
        const code = (qs('pwResetCode')?.value || '').trim().toUpperCase().replace(/\s+/g, '');
        const btn = qs('pwResetVerifyBtn');
        if (!/^[A-Z0-9]{6,12}$/.test(code)) {
            return setFeedback('أدخل كود التحقق المكون من حروف وأرقام.', 'error');
        }
        if (btn) btn.disabled = true;
        setFeedback('جاري التحقق من الكود...', 'info');
        try {
            const data = await postJson('/verify-reset-code', { phone: state.phone, code });
            state.code = code;
            setStep(3);
            setFeedback(data.message || 'الكود صحيح! اكتب كلمة المرور الجديدة.', 'success');
            setTimeout(() => qs('pwResetNewPassword')?.focus(), 80);
        } catch (error) {
            setFeedback(error.message, 'error');
        } finally {
            if (btn) btn.disabled = false;
        }
    }

    async function handleSavePassword(event) {
        event.preventDefault();
        const newPassword = qs('pwResetNewPassword')?.value || '';
        const confirmPassword = qs('pwResetConfirmPassword')?.value || '';
        const btn = qs('pwResetSaveBtn');
        if (newPassword.length < 8) {
            return setFeedback('كلمة المرور الجديدة يجب ألا تقل عن 8 أحرف.', 'error');
        }
        if (newPassword !== confirmPassword) {
            return setFeedback('كلمتا المرور غير متطابقتين.', 'error');
        }
        if (btn) btn.disabled = true;
        setFeedback('جاري حفظ كلمة المرور الجديدة...', 'info');
        try {
            const data = await postJson('/reset-password', {
                phone: state.phone,
                code: state.code,
                newPassword
            });
            const isInline = Boolean(document.querySelector('[data-inline-password-reset="true"]'));
            if (isInline) {
                state.code = '';
                ['pwResetCode', 'pwResetNewPassword', 'pwResetConfirmPassword'].forEach(id => {
                    const input = qs(id);
                    if (input) input.value = '';
                });
                setStep(1);
                setFeedback(data.message || 'تم تغيير كلمة المرور بنجاح!', 'success');
            } else {
                setFeedback(data.message || 'تم تغيير كلمة المرور بنجاح! جاري تحويلك لتسجيل الدخول...', 'success');
                setTimeout(() => {
                    window.location.href = `login?phone=${encodeURIComponent(state.phone)}`;
                }, 1300);
            }
        } catch (error) {
            setFeedback(error.message, 'error');
        } finally {
            if (btn) btn.disabled = false;
        }
    }

    function init() {
        const params = new URLSearchParams(window.location.search);
        const initialPhone = params.get('phone');
        const phoneInput = qs('pwResetPhone');
        const emailInput = qs('pwResetEmail');
        if (initialPhone && phoneInput) phoneInput.value = initialPhone;

        try {
            const storedUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
            if (storedUser) {
                if (phoneInput && !phoneInput.value && storedUser.phone) phoneInput.value = storedUser.phone;
                if (emailInput && !emailInput.value && storedUser.email && !String(storedUser.email).includes('@masar.edu')) {
                    emailInput.value = storedUser.email;
                }
            }
        } catch (_) {}

        setStep(1);
        qs('pwResetStep1Form')?.addEventListener('submit', handleSendCode);
        qs('pwResetStep2Form')?.addEventListener('submit', handleVerifyCode);
        qs('pwResetStep3Form')?.addEventListener('submit', handleSavePassword);
        qs('pwResetBackToStep1')?.addEventListener('click', () => setStep(1));
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
