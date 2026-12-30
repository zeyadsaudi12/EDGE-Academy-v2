(() => {
    const state = {
        user: null,
        selectedTicketId: '',
        tickets: [],
        statusFilter: 'all',
        isUpdatingStatus: false,
        sessionUnavailable: false
    };
    const categoryLabels = {
        technical: 'مشكلة تقنية',
        account: 'الحساب الشخصي',
        wallet: 'المحفظة والدفع',
        course: 'الكورسات والمحاضرات',
        other: 'أخرى'
    };
    const statusLabels = {
        open: 'مفتوح',
        in_progress: 'قيد المعالجة',
        resolved: 'تم الحل'
    };
    const statusIcons = {
        open: 'fa-circle-dot',
        in_progress: 'fa-clock',
        resolved: 'fa-circle-check'
    };
    const apiBase = window.location.pathname.startsWith('/masar/') ? '/masar/api/support' : '/api/support';
    let displayedReplyDraft = '';

    function draftKey(kind) {
        return state.user?._id ? `edge:support-draft:${state.user.role}:${state.user._id}:${kind}` : '';
    }

    function readDraft(kind) {
        try { return JSON.parse(sessionStorage.getItem(draftKey(kind)) || 'null'); }
        catch (_) { return null; }
    }

    function saveDraft(kind, value) {
        const key = draftKey(kind);
        if (!key) return;
        try {
            if (value === null) sessionStorage.removeItem(key);
            else sessionStorage.setItem(key, JSON.stringify(value));
        } catch (_) {}
    }

    function initDrafts() {
        const form = document.getElementById('newTicketForm');
        const fields = ['subject', 'contactEmail', 'category', 'message'];
        const draft = readDraft('new');
        if (draft && typeof draft === 'object') {
            fields.forEach(name => {
                if (typeof draft[name] === 'string') form.elements.namedItem(name).value = draft[name];
            });
            if (state.user.role === 'student') {
                form.classList.add('visible');
                syncNewTicketButton();
            }
        }
        form.addEventListener('input', () => {
            saveDraft('new', Object.fromEntries(new FormData(form).entries()));
        });
        document.getElementById('supportReplyMessage').addEventListener('input', event => {
            if (displayedReplyDraft) saveDraft(`reply:${displayedReplyDraft}`, event.target.value || null);
        });
    }

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, character => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[character]);
    }

    function showAlert(message, type = 'error') {
        const alert = document.getElementById('supportAlert');
        alert.textContent = message;
        alert.className = `support-alert visible ${type}`;
    }

    function hideAlert() {
        const alert = document.getElementById('supportAlert');
        alert.textContent = '';
        alert.className = 'support-alert';
    }

    function showSessionNotice() {
        state.sessionUnavailable = true;
        document.querySelector('.support-main').hidden = true;
        document.getElementById('supportSessionNotice').hidden = false;
    }

    async function request(path, options = {}) {
        const response = await fetch(`${apiBase}${path}`, {
            credentials: 'same-origin',
            ...options,
            headers: {
                ...(options.body ? { 'Content-Type': 'application/json' } : {}),
                ...(options.headers || {})
            }
        });
        const data = await response.json().catch(() => ({}));
        if (response.status === 401) {
            showSessionNotice();
            throw new Error('سجّل الدخول للمتابعة.');
        }
        if (!response.ok || !data.success) throw new Error(data.message || `تعذر تنفيذ الطلب (HTTP ${response.status}).`);
        return data;
    }

    function formatDate(value) {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '' : date.toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });
    }

    function setStudentMode() {
        document.body.classList.add('student-support');
        document.getElementById('ticketListTitle').textContent = 'تذاكري';
        document.getElementById('newTicketButton').hidden = false;
        document.getElementById('supportIntroText').textContent = 'افتح تذكرة دعم وتابع المحادثة مباشرة هنا، وسيصلك إشعار على بريدك الإلكتروني عند أول رد من فريق الدعم.';
    }

    function syncNewTicketButton() {
        const button = document.getElementById('newTicketButton');
        const isOpen = document.getElementById('newTicketForm').classList.contains('visible');
        button.setAttribute('aria-expanded', String(isOpen));
        button.innerHTML = isOpen
            ? '<i class="fas fa-times" aria-hidden="true"></i> إغلاق النموذج'
            : '<i class="fas fa-plus" aria-hidden="true"></i> فتح تذكرة جديدة';
    }

    function setAdminMode() {
        document.getElementById('ticketListTitle').textContent = 'تذاكر الطلاب';
        document.getElementById('newTicketButton').hidden = true;
        document.getElementById('supportIntroText').textContent = 'راجع تذاكر الطلاب، وتابع المحادثة معهم مباشرة، وحدّث حالة كل طلب.';
    }

    function renderTickets() {
        const container = document.getElementById('supportTicketList');
        const tickets = state.user.role === 'admin' || state.statusFilter === 'all'
            ? state.tickets
            : state.tickets.filter(ticket => ticket.status === state.statusFilter);
        document.getElementById('supportEmptyTitle').textContent = tickets.length
            ? 'اختر تذكرة لعرض المحادثة'
            : (state.user.role === 'admin' ? 'لا توجد تذاكر حالياً' : 'لا توجد تذاكر حالياً');
        document.getElementById('supportEmptyCopy').textContent = tickets.length
            ? 'ستظهر هنا رسائلك وردود فريق الدعم مباشرة.'
            : (state.user.role === 'admin' ? 'ستظهر تذاكر الطلاب الجديدة هنا.' : 'اضغط على "فتح تذكرة جديدة" بالأعلى لبدء محادثة مع فريق الدعم.');
        if (!tickets.length) {
            const emptyMessage = state.tickets.length
                ? 'لا توجد طلبات بهذه الحالة.'
                : state.user.role === 'admin' ? 'لا توجد طلبات دعم حالياً.' : 'لا توجد طلبات دعم حتى الآن. أرسل طلبك الأول وسنتابع المحادثة هنا.';
            container.innerHTML = `<div class="support-empty"><i class="fas fa-inbox" aria-hidden="true"></i>${emptyMessage}</div>`;
            return;
        }
        container.innerHTML = tickets.map(ticket => `
            <button type="button" class="support-ticket" data-ticket-id="${escapeHtml(ticket.id)}" aria-current="${ticket.id === state.selectedTicketId}">
                <span class="support-ticket-title">
                    <span>${escapeHtml(ticket.subject)}</span>
                    <span class="support-status ${escapeHtml(ticket.status)}">${escapeHtml(statusLabels[ticket.status] || 'غير معروف')}</span>
                </span>
                ${state.user.role === 'admin' && ticket.student ? `<span class="support-ticket-preview">${escapeHtml(ticket.student.name || ticket.student.phone || 'طالب')}</span>` : ''}
                <span class="support-ticket-preview">${escapeHtml(ticket.lastMessage || categoryLabels[ticket.category] || '')}</span>
                <span class="support-ticket-meta"><span>${escapeHtml(categoryLabels[ticket.category] || 'أخرى')}</span><span>${escapeHtml(formatDate(ticket.lastActivityAt))}</span></span>
            </button>
        `).join('');
    }

    function renderThread(ticket) {
        if (displayedReplyDraft !== ticket.id) {
            displayedReplyDraft = ticket.id;
            const draft = readDraft(`reply:${ticket.id}`);
            document.getElementById('supportReplyMessage').value = typeof draft === 'string' ? draft : '';
        }
        document.getElementById('supportThreadEmpty').hidden = true;
        const content = document.getElementById('supportThreadContent');
        content.classList.add('visible');
        document.body.classList.add('ticket-open');
        document.getElementById('supportTicketSubject').textContent = ticket.subject;
        const studentInfo = state.user.role === 'admin' && ticket.student
            ? `الطالب: ${ticket.student.name || 'بدون اسم'}${ticket.student.phone ? ` · ${ticket.student.phone}` : ''}${ticket.contactEmail ? ` · ${ticket.contactEmail}` : ''} · `
            : (ticket.contactEmail ? `البريد: ${ticket.contactEmail} · ` : '');
        document.getElementById('supportTicketMeta').textContent =
            `${studentInfo}${categoryLabels[ticket.category] || 'أخرى'} · ${formatDate(ticket.createdAt)}`;

        const actions = document.getElementById('supportThreadActions');
        if (state.user.role === 'admin') {
            actions.dataset.ticketId = ticket.id;
            actions.dataset.status = ticket.status;
            const existingPicker = actions.querySelector('.support-status-picker');
            if (!existingPicker) {
                actions.innerHTML = `
                    <div class="support-status-picker" role="group" aria-label="تغيير حالة الطلب">
                        ${Object.entries(statusLabels).map(([value, label]) => `<button type="button" class="support-status-choice ${value} ${ticket.status === value ? 'active' : ''}" data-set-status="${value}" aria-pressed="${ticket.status === value}"><i class="fas ${statusIcons[value] || 'fa-circle'}" aria-hidden="true"></i> ${label}</button>`).join('')}
                    </div>
                    <span class="support-status-feedback" id="supportStatusFeedback" aria-live="polite"></span>
                `;
            } else if (!state.isUpdatingStatus) {
                existingPicker.querySelectorAll('[data-set-status]').forEach(btn => {
                    const isActive = btn.dataset.setStatus === ticket.status;
                    btn.classList.toggle('active', isActive);
                    btn.setAttribute('aria-pressed', String(isActive));
                });
            }
        } else {
            actions.dataset.ticketId = ticket.id;
            actions.dataset.status = ticket.status;
            actions.innerHTML = `<span class="support-status ${escapeHtml(ticket.status)}">${escapeHtml(statusLabels[ticket.status] || 'غير معروف')}</span>`;
        }

        const messages = document.getElementById('supportMessages');
        const prevCount = Number(messages.dataset.msgCount || 0);
        const nextList = ticket.messages || [];
        messages.dataset.msgCount = String(nextList.length);
        messages.innerHTML = nextList.map(message => {
            const isAdmin = message.senderRole === 'admin';
            return `
                <article class="support-message ${isAdmin ? 'admin' : 'student'}">
                    <div class="support-message-meta"><span>${isAdmin ? 'فريق الدعم' : state.user.role === 'admin' ? 'الطالب' : 'أنت'}</span><time>${escapeHtml(formatDate(message.createdAt))}</time></div>
                    <div class="support-message-body">${escapeHtml(message.message)}</div>
                </article>
            `;
        }).join('');
        if (nextList.length !== prevCount) {
            messages.scrollTop = messages.scrollHeight;
        }
        document.getElementById('supportReplyForm').hidden = state.user.role === 'student' && ticket.status === 'resolved';
    }

    async function loadTickets(keepSelected = true) {
        hideAlert();
        const selectedId = keepSelected ? state.selectedTicketId : '';
        const path = state.user.role === 'admin'
            ? `/admin?status=${encodeURIComponent(state.statusFilter)}`
            : '/mine';
        try {
            const data = await request(path);
            state.tickets = data.tickets || [];
            if (selectedId && state.tickets.some(ticket => ticket.id === selectedId)) {
                const loaded = await loadTicket(selectedId);
                renderTickets();
                return loaded;
            } else {
                state.selectedTicketId = '';
                saveDraft('selected', null);
                document.body.classList.remove('ticket-open');
                document.getElementById('supportThreadContent').classList.remove('visible');
                document.getElementById('supportThreadEmpty').hidden = false;
            }
            renderTickets();
            return true;
        } catch (error) {
            showAlert(error.message);
            document.getElementById('supportTicketList').innerHTML = '<div class="support-empty">تعذر تحميل الطلبات.</div>';
            return false;
        }
    }

    async function loadTicket(ticketId) {
        const path = state.user.role === 'admin' ? `/admin/${encodeURIComponent(ticketId)}` : `/mine/${encodeURIComponent(ticketId)}`;
        try {
            const data = await request(path);
            state.selectedTicketId = data.ticket.id;
            saveDraft('selected', data.ticket.id);
            renderThread(data.ticket);
            renderTickets();
            return true;
        } catch (error) {
            showAlert(error.message);
            return false;
        }
    }

    async function createTicket(event) {
        event.preventDefault();
        hideAlert();
        const form = event.currentTarget;
        const button = form.querySelector('button[type="submit"]');
        const body = Object.fromEntries(new FormData(form).entries());
        button.disabled = true;
        try {
            const data = await request('/mine', { method: 'POST', body: JSON.stringify(body) });
            saveDraft('new', null);
            form.reset();
            form.classList.remove('visible');
            syncNewTicketButton();
            state.selectedTicketId = data.ticket.id;
            const loaded = await loadTickets();
            showAlert(
                loaded ? 'تم فتح التذكرة بنجاح. يمكنك متابعة الردود مباشرة من هنا، وسيصلك إشعار على بريدك عند أول رد.' : 'تم إرسال الطلب، لكن تعذر تحديث القائمة. أعد تحميل الصفحة.',
                loaded ? 'success' : 'error'
            );
        } catch (error) {
            showAlert(error.message);
        } finally {
            button.disabled = false;
        }
    }

    async function sendReply(event) {
        event.preventDefault();
        if (!state.selectedTicketId) return;
        hideAlert();
        const form = event.currentTarget;
        const button = form.querySelector('button[type="submit"]');
        const textarea = form.elements.namedItem('message');
        const replyTicketId = state.selectedTicketId;
        const body = { message: textarea.value };
        const path = state.user.role === 'admin'
            ? `/admin/${encodeURIComponent(state.selectedTicketId)}/messages`
            : `/mine/${encodeURIComponent(state.selectedTicketId)}/messages`;
        button.disabled = true;
        try {
            const data = await request(path, { method: 'POST', body: JSON.stringify(body) });
            saveDraft(`reply:${replyTicketId}`, null);
            if (displayedReplyDraft === replyTicketId) textarea.value = '';
            const loaded = await loadTickets();
            if (!loaded) {
                showAlert('تم إرسال الرد، لكن تعذر تحديث المحادثة. أعد تحميل الصفحة.');
            } else if (state.user.role === 'admin') {
                showAlert(
                    data.emailNotified
                        ? 'تم إرسال الرد وإشعار الطالب عبر البريد الإلكتروني (أول رد على التذكرة).'
                        : 'تم إرسال الرد في المحادثة المباشرة.',
                    'success'
                );
            }
        } catch (error) {
            showAlert(error.message);
        } finally {
            button.disabled = false;
        }
    }

    async function updateStatus(nextStatus) {
        const actions = document.getElementById('supportThreadActions');
        const feedback = document.getElementById('supportStatusFeedback');
        const buttons = actions ? Array.from(actions.querySelectorAll('[data-set-status]')) : [];
        if (!state.selectedTicketId || !nextStatus || state.isUpdatingStatus) return;
        if (actions?.dataset.status === nextStatus) return;
        hideAlert();
        state.isUpdatingStatus = true;
        buttons.forEach(btn => { btn.disabled = true; });
        if (feedback) {
            feedback.className = 'support-status-feedback';
            feedback.textContent = 'جاري الحفظ...';
        }
        try {
            const data = await request(`/admin/${encodeURIComponent(state.selectedTicketId)}/status`, {
                method: 'PATCH',
                body: JSON.stringify({ status: nextStatus })
            });
            if (actions) actions.dataset.status = nextStatus;
            buttons.forEach(btn => {
                const isActive = btn.dataset.setStatus === nextStatus;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-pressed', String(isActive));
            });
            const localTicket = state.tickets.find(item => item.id === state.selectedTicketId);
            if (localTicket) localTicket.status = nextStatus;
            if (data.ticket) {
                state.isUpdatingStatus = false;
                renderThread(data.ticket);
            }
            renderTickets();
            if (feedback) {
                feedback.className = 'support-status-feedback success';
                feedback.textContent = `تم: ${statusLabels[nextStatus] || nextStatus}`;
                setTimeout(() => {
                    const currentFeedback = document.getElementById('supportStatusFeedback');
                    if (currentFeedback && currentFeedback.classList.contains('success')) {
                        currentFeedback.textContent = '';
                    }
                }, 2500);
            }
            showAlert(`تم تحديث حالة الطلب إلى «${statusLabels[nextStatus] || nextStatus}».`, 'success');
            if (state.statusFilter !== 'all' && state.statusFilter !== nextStatus) {
                await loadTickets();
                showAlert(`تم تحديث حالة الطلب إلى «${statusLabels[nextStatus] || nextStatus}».`, 'success');
            }
            try {
                if (window.parent && window.parent !== window && typeof window.parent.refreshAdminSupportCount === 'function') {
                    window.parent.refreshAdminSupportCount();
                }
            } catch (_) {}
        } catch (error) {
            if (feedback) {
                feedback.className = 'support-status-feedback error';
                feedback.textContent = error.message || 'تعذر حفظ الحالة';
            }
            showAlert(error.message || 'تعذر تحديث حالة الطلب.');
        } finally {
            state.isUpdatingStatus = false;
            buttons.forEach(btn => { btn.disabled = false; });
        }
    }

    function syncThemeFromEnvironment() {
        let isDark = localStorage.getItem('theme') === 'dark';
        try {
            if (window.parent && window.parent !== window && window.parent.document?.body) {
                const parentDoc = window.parent.document;
                const isAdminHost = Boolean(
                    parentDoc.getElementById('adminSupportFrame')
                    || typeof window.parent.toggleAdminTheme === 'function'
                    || window.parent.location?.pathname?.includes('admin')
                );
                if (isAdminHost) {
                    // admin.html uses dark mode by default and toggles .light-mode.
                    isDark = !parentDoc.body.classList.contains('light-mode');
                } else {
                    isDark = parentDoc.body.classList.contains('dark-mode');
                }
            } else if (state.user?.role === 'admin') {
                const adminTheme = localStorage.getItem('adminTheme');
                if (adminTheme === 'dark' || adminTheme === 'light') {
                    isDark = adminTheme === 'dark';
                }
            }
        } catch (_) {}
        document.body.classList.toggle('dark-mode', isDark);
        document.documentElement.classList.toggle('dark-mode', isDark);
    }

    async function init() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('embed') === '1') {
            document.body.classList.add('support-embed');
        }
        try {
            state.user = JSON.parse(localStorage.getItem('currentUser') || 'null');
        } catch (_) {
            state.user = null;
        }
        syncThemeFromEnvironment();
        window.addEventListener('storage', event => {
            if (event.key === 'theme' || event.key === 'adminTheme') syncThemeFromEnvironment();
        });
        try {
            if (window.parent && window.parent !== window && window.parent.document?.body) {
                const observer = new MutationObserver(syncThemeFromEnvironment);
                observer.observe(window.parent.document.body, { attributes: true, attributeFilter: ['class'] });
            }
        } catch (_) {}
        if (!state.user?._id) {
            showSessionNotice();
            return;
        }
        if (state.user.role === 'admin') setAdminMode();
        else if (state.user.role === 'student') setStudentMode();
        else {
            showAlert('مركز الدعم متاح للطلاب وفريق الإدارة فقط.');
            document.getElementById('supportTicketList').innerHTML = '';
            return;
        }
        if (state.user.role === 'student' && params.get('embed') === '1') {
            const frame = window.frameElement;
            if (frame?.id === 'profileSupportFrame') {
                const mobile = window.matchMedia('(max-width: 760px)');
                const originalHeight = frame.style.height;
                const originalMinHeight = frame.style.minHeight;
                const main = document.querySelector('.support-main');
                const fitFrame = () => {
                    if (mobile.matches) {
                        const height = Math.ceil(main.getBoundingClientRect().height);
                        if (height > 0) {
                            frame.style.minHeight = '0';
                            frame.style.height = `${height + 2}px`;
                        }
                    } else {
                        frame.style.height = originalHeight;
                        frame.style.minHeight = originalMinHeight;
                    }
                };
                new ResizeObserver(fitFrame).observe(main);
                mobile.addEventListener('change', fitFrame);
                fitFrame();
            }
        }
        const emailField = document.querySelector('#newTicketForm input[name="contactEmail"]');
        if (emailField && state.user.email && !emailField.value) {
            emailField.value = state.user.email;
        }
        initDrafts();
        if (state.user.role === 'admin') {
            const backLink = document.querySelector('.support-back');
            backLink.href = 'admin';
            backLink.innerHTML = '<i class="fas fa-arrow-right" aria-hidden="true"></i> العودة إلى لوحة الإدارة';
        }

        const toggleNewTicketForm = () => {
            document.body.classList.remove('ticket-open');
            const form = document.getElementById('newTicketForm');
            form.classList.toggle('visible');
            if (form.classList.contains('visible')) {
                state.selectedTicketId = '';
                saveDraft('selected', null);
                document.getElementById('supportThreadContent').classList.remove('visible');
                document.getElementById('supportThreadEmpty').hidden = false;
            }
            syncNewTicketButton();
            renderTickets();
            if (form.classList.contains('visible')) form.querySelector('input').focus();
        };
        document.getElementById('newTicketButton').addEventListener('click', toggleNewTicketForm);
        document.getElementById('newTicketForm').addEventListener('submit', createTicket);
        document.getElementById('supportReplyForm').addEventListener('submit', sendReply);
        document.getElementById('supportTicketList').addEventListener('click', event => {
            const button = event.target.closest('[data-ticket-id]');
            if (button) loadTicket(button.dataset.ticketId);
        });
        document.getElementById('supportThreadActions').addEventListener('click', event => {
            const button = event.target.closest('[data-set-status]');
            if (button) updateStatus(button.dataset.setStatus);
        });
        document.getElementById('supportStatusTabs').addEventListener('click', event => {
            const tab = event.target.closest('[data-status]');
            if (!tab) return;
            state.statusFilter = tab.dataset.status;
            document.querySelectorAll('.support-status-tab').forEach(button => {
                button.setAttribute('aria-pressed', String(button === tab));
            });
            state.selectedTicketId = '';
            saveDraft('selected', null);
            loadTickets(false);
        });
        document.getElementById('backToTickets').addEventListener('click', () => {
            document.body.classList.remove('ticket-open');
            state.selectedTicketId = '';
            saveDraft('selected', null);
            document.getElementById('supportThreadContent').classList.remove('visible');
            document.getElementById('supportThreadEmpty').hidden = false;
            renderTickets();
        });

        const initialTicketId = params.get('ticketId') || readDraft('selected');
        if (initialTicketId) state.selectedTicketId = initialTicketId;
        await loadTickets(Boolean(initialTicketId));

        // Live-chat polling while tab is visible.
        setInterval(() => {
            if (state.sessionUnavailable) return;
            if (document.visibilityState !== 'visible') return;
            if (state.selectedTicketId) {
                loadTicket(state.selectedTicketId);
            } else {
                loadTickets(false);
            }
        }, 6000);
    }

    document.addEventListener('DOMContentLoaded', init);
})();
