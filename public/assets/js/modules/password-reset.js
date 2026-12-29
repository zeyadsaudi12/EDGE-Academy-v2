/* =========================================================
 * EDGE Academy — 3-Step Password Reset Flow (Arabic RTL)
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

    function openModal() {
        const modal = qs('passwordResetModal');
        if (!modal) return;
        const loginPhone = document.getElementById('loginPhone')?.value?.trim() || '';
        const resetPhone = qs('pwResetPhone');
        if (resetPhone && loginPhone && !resetPhone.value) {
            resetPhone.value = loginPhone;
        }
        setStep(1);
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        setTimeout(() => (resetPhone?.value ? qs('pwResetEmail') : resetPhone)?.focus(), 80);
    }

    function closeModal() {
        const modal = qs('passwordResetModal');
        if (!modal) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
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
            setFeedback(data.message || 'تم تغيير كلمة المرور بنجاح!', 'success');
            const loginPhone = document.getElementById('loginPhone');
            if (loginPhone && state.phone) loginPhone.value = state.phone;
            setTimeout(() => {
                closeModal();
                if (typeof showLoginFeedback === 'function') {
                    showLoginFeedback('تم تغيير كلمة المرور بنجاح! يمكنك تسجيل الدخول بكلمة المرور الجديدة.', 'success');
                }
                const loginPass = document.getElementById('loginPassword');
                if (loginPass) { loginPass.value = ''; loginPass.focus(); }
            }, 900);
        } catch (error) {
            setFeedback(error.message, 'error');
        } finally {
            if (btn) btn.disabled = false;
        }
    }

    function init() {
        qs('openForgotPasswordBtn')?.addEventListener('click', openModal);
        qs('closePasswordResetBtn')?.addEventListener('click', closeModal);
        qs('passwordResetModal')?.addEventListener('click', event => {
            if (event.target.id === 'passwordResetModal') closeModal();
        });
        qs('pwResetStep1Form')?.addEventListener('submit', handleSendCode);
        qs('pwResetStep2Form')?.addEventListener('submit', handleVerifyCode);
        qs('pwResetStep3Form')?.addEventListener('submit', handleSavePassword);
        qs('pwResetBackToStep1')?.addEventListener('click', () => setStep(1));
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && qs('passwordResetModal')?.classList.contains('open')) {
                closeModal();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
