let currentUser = null;
    try {
        currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    } catch (_) {
        localStorage.removeItem('currentUser');
    }
    // Teacher-owned accounts use the teacher dashboard. The assistant hub is
    // for linked assistant accounts and legacy staff roles only.
    const isAllowedStaff = currentUser && (
        currentUser.role === 'assistant' ||
        ((currentUser.role === 'teacher' || currentUser.role === 'admin') && !currentUser.isTeacherAccount)
    );

    if (!isAllowedStaff) {
        alert('يرجى تسجيل الدخول بحساب مساعد للمتابعة.');
        window.location.href = 'login';
    }

    const nameEl = document.getElementById('userName');
    if (currentUser && currentUser.firstName) {
        nameEl.textContent = currentUser.firstName + ' ' + (currentUser.lastName || '');
    } else if (currentUser && currentUser.name) {
        nameEl.textContent = currentUser.name;
    } else if (nameEl) {
        nameEl.textContent = 'مساعد المنصة';
    }

    function doLogout() {
        const apiBase = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
        fetch(`${apiBase}/api/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
        localStorage.removeItem('currentUser');
        localStorage.removeItem('token');
        sessionStorage.removeItem('assistantLoggedIn');
        window.location.href = 'login';
    }
