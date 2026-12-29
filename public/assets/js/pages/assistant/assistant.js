// ══════════════ CONFIG ══════════════
    const API = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
    sessionStorage.removeItem('assistantLoggedIn');

    // Student questions, names and lecture titles are user supplied. Escape
    // them before inserting into innerHTML.
    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
    }

    let allQuestions = [];
    let currentStatusFilter = 'all';

    function setStatusFilter(filter, btn) {
        currentStatusFilter = filter;
        document.querySelectorAll('.q-filter-tab').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderGrid();
    }

    function formatQuestionDate(raw) {
        if (!raw) return '';
        const d = new Date(raw);
        if (Number.isNaN(d.getTime())) return escapeHtml(raw);
        return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short', year: 'numeric' });
    }

    // ══════════════ AUTH ══════════════
    function checkAuth() {
        let currentUser = null;
        try {
            currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        } catch (_) {
            localStorage.removeItem('currentUser');
        }
        if (currentUser?._id === 'assistant-session-id') {
            localStorage.removeItem('currentUser');
            currentUser = null;
        }
        const isStaff = Boolean(currentUser && ['assistant', 'teacher', 'admin'].includes(currentUser.role));
        return { isStaff, currentUser };
    }

    function doLogin() {
        window.location.href = 'login';
    }

    
    function goBack() {
        if (document.referrer && document.referrer.includes(window.location.host) && !document.referrer.includes('/assistant')) {
            window.history.back();
        } else if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = 'assistant-hub';
        }
    }

    
    function handleLogout() {
        doLogout();
    }

    function doLogout() {
        fetch(`${API}/api/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
        localStorage.removeItem('currentUser');
        localStorage.removeItem('token');
        window.location.href = 'login';
    }

    function showDash() {
        const { isStaff, currentUser } = checkAuth();
        if (!isStaff) {
            window.location.href = 'login';
            return;
        }
        const nameEl = document.getElementById('navUserName') || document.getElementById('assistantNameDisplay');
        if (nameEl && currentUser && currentUser.firstName) {
            nameEl.textContent = currentUser.firstName + ' ' + (currentUser.lastName || '');
        }
        const loginPage = document.getElementById('loginPage');
        const dashPage = document.getElementById('dashPage');
        if (loginPage) loginPage.style.display = 'none';
        if (dashPage) dashPage.style.display = 'block';
        loadQuestions();
    }

    // Open the dashboard shell only for a recognized staff profile. The API
    // still verifies the signed session before returning private data.
    const { isStaff } = checkAuth();
    if (isStaff) {
        showDash();
    } else {
        document.getElementById('loginPage').style.display = 'flex';
        document.getElementById('dashPage').style.display = 'none';
    }

    // ══════════════ DATA ══════════════
    async function loadQuestions() {
        const grid = document.getElementById('questions-grid');
        grid.innerHTML = '<div class="spinner"><i class="ti ti-loader" style="font-size:2rem;animation:spin 1s linear infinite;"></i><br>جاري التحميل...</div>';
        try {
            const { currentUser } = checkAuth();
            const userId = currentUser && currentUser._id ? currentUser._id : '';
            const teacherId = currentUser && currentUser.teacherId ? currentUser.teacherId : '';
            const queryParams = new URLSearchParams();
            if (userId) queryParams.set('userId', userId);
            if (teacherId) queryParams.set('teacherId', teacherId);
            const res = await fetch(`${API}/api/video-questions?${queryParams.toString()}`, {
                credentials: 'include'
            });
            if (res.status === 401) {
                localStorage.removeItem('currentUser');
                localStorage.removeItem('token');
                window.location.href = 'login';
                return;
            }
            const data = await res.json();
            if (data.success && Array.isArray(data.data)) {
                allQuestions = data.data;
                renderGrid();
            } else {
                grid.innerHTML = `<div class="empty-state"><i class="ti ti-alert-circle"></i>${escapeHtml(data.message || 'حدث خطأ في جلب الأسئلة')}</div>`;
            }
        } catch(e) {
            grid.innerHTML = `<div class="empty-state"><i class="ti ti-wifi-off"></i>تعذّر الاتصال بالسيرفر<br><small>${e.message}</small></div>`;
        }
    }

    function renderGrid() {
        const query = document.getElementById('searchInput').value.trim().toLowerCase();
        let list = allQuestions;
        if (currentStatusFilter === 'pending') {
            list = list.filter(q => q.status !== 'answered');
        } else if (currentStatusFilter === 'resolved') {
            list = list.filter(q => q.status === 'answered');
        }
        if (query) {
            list = list.filter(q =>
                (q.studentName || '').toLowerCase().includes(query) ||
                (q.question || '').toLowerCase().includes(query) ||
                (q.videoTitle || '').toLowerCase().includes(query) ||
                (q.studentPhone || '').includes(query)
            );
        }

        document.getElementById('qCount').textContent = list.length;

        if (list.length === 0) {
            document.getElementById('questions-grid').innerHTML = '<div class="empty-state"><i class="ti ti-messages-off"></i>لا توجد أسئلة</div>';
            return;
        }

        document.getElementById('questions-grid').innerHTML = list.map(q => {
            const initial = (q.studentName || 'ط')[0];
            const isResolved = q.status === 'answered';
            const waText = encodeURIComponent(`أهلاً ${q.studentName}، بخصوص سؤالك عن محاضرة (${q.videoTitle}):\n"${q.question}"\n\nالرد:\n`);
            const waLink = `https://wa.me/2${encodeURIComponent(q.studentPhone || '')}?text=${waText}`;
            const formattedDate = formatQuestionDate(q.createdAt);

            return `
            <div class="q-card ${isResolved ? 'resolved' : ''}" id="card-${q._id}">
                <div class="q-card-header">
                    <div class="q-avatar">${escapeHtml(initial)}</div>
                    <div style="flex:1; min-width:0;">
                        <div class="q-name">${escapeHtml(q.studentName || 'طالب مجهول')} ${isResolved ? '<span class="badge-done">✔ تم الرد</span>' : ''}</div>
                        <div class="q-phone">${escapeHtml(q.studentPhone || '—')}</div>
                    </div>
                    <div class="q-time">${formattedDate}</div>
                </div>
                <div class="q-video-tag"><i class="ti ti-video"></i> ${escapeHtml(q.videoTitle || '—')}</div>
                <div class="q-text">${escapeHtml(q.question)}</div>
                <div class="q-actions">
                    <a class="btn-wa" href="${waLink}" target="_blank" rel="noopener noreferrer">
                        <i class="fab fa-whatsapp" style="font-size:1rem;"></i> رد عبر الواتساب
                    </a>
                    <button class="btn-done" onclick="updateQuestionStatus('${q._id}', '${isResolved ? 'pending' : 'answered'}')">
                        <i class="ti ${isResolved ? 'ti-rotate' : 'ti-check'}"></i> ${isResolved ? 'إعادة للانتظار' : 'تم الرد'}
                    </button>
                </div>
            </div>`;
        }).join('');
    }

    async function updateQuestionStatus(id, status) {
        const card = document.getElementById('card-' + id);
        const button = card?.querySelector('.btn-done');
        if (button) button.disabled = true;
        try {
            const response = await fetch(`${API}/api/video-questions/${encodeURIComponent(id)}/status`, {
                method: 'PATCH',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (response.status === 401) {
                localStorage.removeItem('currentUser');
                localStorage.removeItem('token');
                window.location.href = 'login';
                return;
            }
            const data = await response.json();
            if (!response.ok || !data.success) throw new Error(data.message || 'تعذر حفظ حالة الرد');
            const question = allQuestions.find(item => String(item._id) === String(id));
            if (question) question.status = data.data?.status || status;
            renderGrid();
        } catch (error) {
            if (button) button.disabled = false;
            let notice = document.querySelector('[data-question-action-error]');
            if (!notice) {
                notice = document.createElement('div');
                notice.className = 'empty-state';
                notice.dataset.questionActionError = 'true';
                notice.setAttribute('role', 'alert');
                document.getElementById('questions-grid').prepend(notice);
            }
            notice.textContent = error.message || 'تعذر حفظ حالة الرد';
        }
    }

    // Auto-refresh every 60 seconds
    setInterval(loadQuestions, 60000);

    // Spin animation
    const style = document.createElement('style');
    style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
    document.head.appendChild(style);
