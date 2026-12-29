/* EDGE Academy — Student Profile & Wallet Module (extracted from script.js) */

// ==========================================

// 13. Student Profile Page

// ==========================================

async function loadFullProfile() {

    let user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) { window.location.href = 'login'; return; }

    // Refresh private account data from the server before showing balances and library state.
    try {
        const profileRes = await fetch(`${API_URL}/api/users/${encodeURIComponent(user._id)}`, walletRequestOptions({ cache: 'no-store' }));
        const profileData = profileRes.ok ? await profileRes.json() : null;
        if (profileData?.success && profileData.user) {
            user = Object.assign({}, user, profileData.user);
            localStorage.setItem('currentUser', JSON.stringify(user));
        }
    } catch (err) {
        console.warn('Could not refresh student profile from server:', err);
    }

    const studentEmail = `${user.username || 'student'}@edgeacademy.edu`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(studentEmail)}&color=111827&bgcolor=ffffff&margin=10`;

    const qrImg = document.getElementById('student-qr-img');
    const qrImgTab = document.getElementById('student-qr-img-tab');
    const modalQrImg = document.getElementById('modal-qr-img');
    const qrCodeVal = document.getElementById('student-qr-code-val');
    const qrCodeValTab = document.getElementById('student-qr-code-val-tab');
    const modalQrCodeVal = document.getElementById('modal-qr-code-val');

    if (qrImg) qrImg.src = qrUrl;
    if (qrImgTab) qrImgTab.src = qrUrl;
    if (modalQrImg) modalQrImg.src = qrUrl;
    if (qrCodeVal) qrCodeVal.textContent = studentEmail;
    if (qrCodeValTab) qrCodeValTab.textContent = studentEmail;
    if (modalQrCodeVal) modalQrCodeVal.textContent = studentEmail;

    // Set ID Pass Details
    const fullName = `${user.firstName || ''} ${user.secondName || ''} ${user.thirdName || ''} ${user.lastName || ''}`.replace(/\s+/g, ' ').trim() || 'طالب المنصة';
    const academicLabel = user.educationType === 'university'
        ? `طالب جامعي${user.university ? ` · ${user.university}` : ''}`
        : (user.grade || 'غير محدد');
    const idName = document.getElementById('id-card-student-name');
    const idGrade = document.getElementById('id-card-student-grade');
    const idPhone = document.getElementById('id-card-student-phone');

    if (idName) idName.textContent = fullName;
    if (idGrade) idGrade.textContent = user.educationType === 'university' ? (user.university || 'طالب جامعي') : academicLabel;
    if (idPhone) idPhone.textContent = user.phone || 'غير مسجل';

    const sideUserName = document.getElementById('sideUserName');

    const sideUserGrade = document.getElementById('sideUserGrade');

    const uName = document.getElementById('u-name');

    const uPhone = document.getElementById('u-phone');

    const uEmail = document.getElementById('u-email');

    const uGrade = document.getElementById('u-grade');

    if (sideUserName) sideUserName.textContent = user.firstName || '';

    if (sideUserGrade) sideUserGrade.textContent = academicLabel;

    if (uName) uName.textContent = fullName;

    if (uPhone) uPhone.textContent = user.phone || '';

    if (uEmail) {
        if (user.email && !user.email.includes('@masar.edu')) {
            uEmail.textContent = user.email;
        } else {
            uEmail.textContent = studentEmail;
        }
    }

    if (uGrade) uGrade.textContent = academicLabel;


    if (user.profileImage) {

        const pImg = document.getElementById('profileImg');

        if (pImg) pImg.src = user.profileImage;

    }

    const avatarInput = document.getElementById('avatarInput');
    if (avatarInput && !avatarInput.dataset.listenerAdded) {
        avatarInput.dataset.listenerAdded = 'true';
        avatarInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('avatar', file);

            try {
                const pImg = document.getElementById('profileImg');
                if (pImg) pImg.style.opacity = '0.5';

                const res = await fetch(`${API_URL}/api/users/${user._id}/avatar`, {
                    method: 'POST',
                    body: formData
                });
                const data = await res.json();
                if (data.success && data.imagePath) {
                    user.profileImage = data.imagePath;
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    if (pImg) {
                        pImg.src = data.imagePath;
                        pImg.style.opacity = '1';
                    }
                    const navAvatar = document.querySelector('.navbar-avatar');
                    if (navAvatar) navAvatar.src = data.imagePath;
                    alert('✅ تم تحديث الصورة الشخصية بنجاح!');
                } else {
                    alert('❌ خطأ: ' + (data.message || 'فشل رفع الصورة'));
                    if (pImg) pImg.style.opacity = '1';
                }
            } catch (err) {
                console.error(err);
                alert('❌ خطأ في الاتصال بالخادم لرفع الصورة');
                const pImg = document.getElementById('profileImg');
                if (pImg) pImg.style.opacity = '1';
            }
        });
    }

    const watchedVideoIds = new Set((user.watchedVideos || []).map(entry => String(
        typeof entry === 'object' ? (entry.videoId?._id || entry.videoId || '') : entry
    )).filter(Boolean));
    let watchedVideosCount = watchedVideoIds.size;

    let examsCount = 0;

    let avgGrade = 0;

    try {

        const res = await fetch(`${API_URL}/api/exams/student/${user._id}/results`);

        const data = await res.json();

        if (data.success && data.results && data.results.length > 0) {

            examsCount = data.results.length;

            const totalPercentage = data.results.reduce((sum, r) => sum + (r.percentage || 0), 0);

            avgGrade = Math.round(totalPercentage / examsCount);

            if (typeof renderRecentExamsPreview === 'function') {
                renderRecentExamsPreview(data.results);
            }
        } else {
            if (typeof renderRecentExamsPreview === 'function') {
                renderRecentExamsPreview([]);
            }
        }

    } catch (err) {
        if (typeof renderRecentExamsPreview === 'function') {
            renderRecentExamsPreview([]);
        }

        console.error('Error loading stats:', err);

    }

    const vCountEl = document.getElementById('v-count');

    const eCountEl = document.getElementById('e-count');

    const gCountEl = document.getElementById('g-count');

    if (vCountEl) vCountEl.setAttribute('data-target', watchedVideosCount);

    if (eCountEl) eCountEl.setAttribute('data-target', examsCount);

    if (gCountEl) gCountEl.setAttribute('data-target', avgGrade);

    // Enriched KPI cards & progress bars inside merged #tab-user
    const subCoursesCount = Array.isArray(user?.subscribedCourses) ? user.subscribedCourses.length : 0;
    const subVideosCount = Array.isArray(user?.subscribedVideos) ? user.subscribedVideos.length : 0;
    const totalSubsCount = subCoursesCount + subVideosCount;
    const followedCount = Array.isArray(user?.followedTeachers) ? user.followedTeachers.length : 0;
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('stat-kpi-videos', String(watchedVideosCount));
    setText('stat-kpi-exams', String(examsCount));
    setText('stat-kpi-avg', String(avgGrade));
    setText('stat-kpi-courses', String(totalSubsCount));
    setText('stat-bar-avg-label', `${avgGrade}%`);
    setText('stat-bar-videos-label', `${watchedVideosCount} فيديو`);
    setText('stat-bar-courses-label', `${totalSubsCount} اشتراك · ${followedCount} مدرس`);
    const avgBar = document.getElementById('stat-bar-avg');
    if (avgBar) avgBar.style.width = `${Math.max(0, Math.min(100, Number(avgGrade) || 0))}%`;
    const vidBar = document.getElementById('stat-bar-videos');
    if (vidBar) vidBar.style.width = `${Math.max(0, Math.min(100, Math.round((watchedVideosCount / Math.max(10, subVideosCount || 10)) * 100)))}%`;
    const crsBar = document.getElementById('stat-bar-courses');
    if (crsBar) crsBar.style.width = `${Math.max(0, Math.min(100, (totalSubsCount + followedCount) * 15))}%`;
    const badge = document.getElementById('stat-level-badge');
    if (badge) {
        if (avgGrade >= 85) badge.textContent = 'أداء ممتاز ⭐';
        else if (avgGrade >= 65) badge.textContent = 'تقدّم جيد جداً 👍';
        else if (examsCount > 0 || watchedVideosCount > 0) badge.textContent = 'في الطريق نحو التفوق 🚀';
        else badge.textContent = 'ابدأ رحلتك الآن ✨';
    }

    runCircularProgress();

}

// ==========================================
// Student Attendance QR Actions
// ==========================================

window.downloadStudentQR = async function () {
    const qrImg = document.getElementById('student-qr-img') || document.getElementById('student-qr-img-tab');
    if (!qrImg || !qrImg.src) {
        if (typeof Swal !== 'undefined') {
            Swal.fire('تنبيه', 'رمز QR غير متوفر حالياً، يرجى إعادة تحميل الصفحة.', 'warning');
        } else {
            alert('رمز QR غير متوفر حالياً');
        }
        return;
    }

    let user = null;
    try {
        user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    } catch (e) { }
    const studentName = user.username || user.firstName || 'student';

    try {
        // Fetch image as blob for direct download
        const response = await fetch(qrImg.src);
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);

        const downloadLink = document.createElement('a');
        downloadLink.href = blobUrl;
        downloadLink.download = `EDGE-QR-${studentName}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        window.URL.revokeObjectURL(blobUrl);

        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'success',
                title: 'تم تنزيل كارت الحضور! ✅',
                text: 'تم حفظ رمز QR بنجاح على جهازك لتسجيل حضورك في الحصص والسنتر.',
                timer: 2500,
                showConfirmButton: false
            });
        }
    } catch (err) {
        // Fallback: Open in new tab for direct save
        const a = document.createElement('a');
        a.href = qrImg.src;
        a.target = '_blank';
        a.download = `EDGE-QR-${studentName}.png`;
        a.click();
    }
};

window.openQRModal = function () {
    const modal = document.getElementById('qrEnlargeModal');
    if (modal) {
        modal.style.display = 'flex';
    }
};

window.closeQRModal = function () {
    const modal = document.getElementById('qrEnlargeModal');
    if (modal) {
        modal.style.display = 'none';
    }
};

function runCircularProgress() {

    const items = document.querySelectorAll('.stat-progress-item');

    const circumference = 283;

    items.forEach(item => {

        const counter = item.querySelector('.counter');

        const circle = item.querySelector('.progress');

        const target = +counter.getAttribute('data-target');

        let count = 0;

        const updateNum = () => {

            const inc = target / 40;

            if (count < target) {

                count += inc;

                counter.innerText = Math.ceil(count);

                setTimeout(updateNum, 35);

            } else { counter.innerText = target; }

        };

        updateNum();

        let max = 100;

        if (item.querySelector('.blue')) max = 40;

        if (item.querySelector('.pink')) max = 20;

        const offset = circumference - (target / max) * circumference;

        circle.style.strokeDashoffset = isNaN(offset) ? circumference : offset;

    });

}

window.switchTab = function (tabId, element) {
    document.querySelectorAll('.profile-pane').forEach(p => {
        p.classList.remove('active');
        p.style.display = 'none';
    });

    document.querySelectorAll('.side-item').forEach(b => b.classList.remove('active'));

    const target = document.getElementById(tabId);
    if (target) {
        target.style.display = 'block';
        setTimeout(() => target.classList.add('active'), 10);
        if (tabId === 'tab-user') runCircularProgress();
        if (tabId === 'tab-teachers') renderFollowedTeachers();
        if (tabId === 'tab-my-courses' || tabId === 'tab-subs') renderSubscribedVideos();
        if (tabId === 'tab-results') loadStudentResults();
        if (tabId === 'tab-wallet') loadStudentWallet();
        if (tabId === 'tab-invoices') loadStudentInvoices();
        if (tabId === 'tab-support') {
            const frame = document.getElementById('profileSupportFrame');
            if (frame && !frame.getAttribute('src')) {
                frame.src = frame.dataset.src;
            }
        }
    }

    // Sync active classes on sidebar items
    const activeItem = document.querySelector('.side-item[onclick*="' + tabId + '"]');
    if (activeItem) {
        activeItem.classList.add('active');

        // Update mobile section title and icon
        const mobileTitle = document.getElementById('mobileActiveTabTitle');
        const mobileIcon = document.getElementById('mobileActiveTabIcon');
        if (mobileTitle) {
            mobileTitle.textContent = activeItem.textContent.trim();
        }
        if (mobileIcon) {
            const iconEl = activeItem.querySelector('i');
            if (iconEl) mobileIcon.className = iconEl.className;
        }
    }

    // Close mobile off-canvas drawer if open
    if (typeof window.toggleProfileSidebar === 'function') {
        window.toggleProfileSidebar(false);
    }
};

window.toggleProfileSidebar = function (open) {
    const sidebar = document.getElementById('royalSidebar') || document.querySelector('.royal-sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const toggle = document.getElementById('profileSidebarToggleBtn');
    if (!sidebar) return;

    // On wide screens the profile sidebar stays fixed. Only phones/tablets
    // use the drawer control.
    if (window.innerWidth > 992) return;

    const shouldOpen = (open !== undefined) ? open : !sidebar.classList.contains('open');
    if (shouldOpen) {
        sidebar.classList.add('open');
        backdrop?.classList.add('show');
        document.body.style.overflow = 'hidden';
    } else {
        sidebar.classList.remove('open');
        backdrop?.classList.remove('show');
        document.body.style.overflow = '';
    }
    toggle?.setAttribute('aria-expanded', String(shouldOpen));
};

document.addEventListener('DOMContentLoaded', () => {

    // Only initialise the protected profile when its own panes exist.
    if (document.querySelector('.profile-pane')) {

        loadFullProfile();

        const activeSide = document.querySelector('.side-item.active');

        const requestedTab = new URLSearchParams(window.location.search).get('tab');
        const tabId = requestedTab === 'wallet' && document.getElementById('tab-wallet') ? 'tab-wallet' : 'tab-user';
        const targetSide = document.querySelector('.side-item[onclick*="' + tabId + '"]') || activeSide;
        if (targetSide) switchTab(tabId, targetSide);

    }

});

function handleWalletUnauthorized(message) {
    setWalletMessage(message || 'انتهت صلاحية الجلسة، يرجى تسجيل الدخول مرة أخرى.', 'error');
    try {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('token');
        sessionStorage.removeItem('token');
    } catch (_) {}
    setTimeout(() => {
        window.location.href = 'login';
    }, 1200);
}

function walletRequestOptions(options = {}) {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
    const headers = new Headers(options.headers || {});
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return { ...options, credentials: 'include', headers };
}

function walletEscapeHtml(value) {
    const element = document.createElement('span');
    element.textContent = String(value ?? '');
    return element.innerHTML;
}

function formatWalletAmount(value) {
    return new Intl.NumberFormat('ar-EG', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value) || 0);
}

async function loadStudentInvoices() {
    const invoicesList = document.getElementById('student-invoices-list');
    if (!invoicesList) return;

    invoicesList.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:30px">جاري تحميل الفواتير...</td></tr>';
    try {
        const response = await fetch(`${API_URL}/api/wallet/invoices`, walletRequestOptions({ cache: 'no-store' }));
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || 'تعذر تحميل سجل الفواتير.');

        const invoices = Array.isArray(data.invoices) ? data.invoices : [];
        invoicesList.innerHTML = invoices.length ? invoices.map(invoice => {
            const date = new Date(invoice.createdAt);
            const dateLabel = Number.isFinite(date.getTime()) ? date.toLocaleDateString('ar-EG') : '—';
            const invoiceNumber = String(invoice.id || '').slice(-8).toUpperCase();
            return `<tr>
                <td>${walletEscapeHtml(dateLabel)}</td>
                <td>${walletEscapeHtml(invoice.description || 'شراء كورس')}${invoiceNumber ? `<small style="display:block;opacity:.7">رقم العملية: ${walletEscapeHtml(invoiceNumber)}</small>` : ''}</td>
                <td>−${formatWalletAmount(invoice.amount)} ج.م</td>
                <td><span class="wallet-status approved">مدفوعة</span></td>
            </tr>`;
        }).join('') : '<tr><td colspan="4" style="text-align:center; padding:30px">لا توجد فواتير شراء حتى الآن.</td></tr>';
    } catch (error) {
        console.error('Failed to load student invoices:', error);
        invoicesList.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:30px">تعذر تحميل الفواتير. حدّث الصفحة وحاول مرة أخرى.</td></tr>';
    }
}

function setWalletMessage(message, type = '') {
    const element = document.getElementById('wallet-message');
    if (!element) return;
    element.textContent = message;
    element.className = `wallet-message${type ? ` ${type}` : ''}`;
}

async function loadStudentWallet() {
    const depositsList = document.getElementById('wallet-deposits-list');
    if (!depositsList) return;
    try {
        const [summaryResponse, depositsResponse] = await Promise.all([
            fetch(`${API_URL}/api/wallet/summary`, walletRequestOptions()),
            fetch(`${API_URL}/api/wallet/deposits`, walletRequestOptions())
        ]);
        const [summary, depositsData] = await Promise.all([summaryResponse.json(), depositsResponse.json()]);
        if (!summaryResponse.ok || !summary.success) throw new Error(summary.message || 'تعذر تحميل رصيد المحفظة.');
        if (!depositsResponse.ok || !depositsData.success) throw new Error(depositsData.message || 'تعذر تحميل طلبات الشحن.');

        const balance = Number(summary.balance) || 0;
        const balanceElement = document.getElementById('wallet-balance');
        const pendingElement = document.getElementById('wallet-pending-count');
        if (balanceElement) balanceElement.textContent = formatWalletAmount(balance);
        if (pendingElement) pendingElement.textContent = String(Number(summary.pendingRequests) || 0);
        const navbarBalance = document.getElementById('navbarWalletBalance');
        if (navbarBalance) navbarBalance.textContent = balance.toLocaleString('ar-EG');

        const statusLabels = { pending: 'قيد المراجعة', approved: 'مقبول', rejected: 'مرفوض' };
        const methodLabels = { wallet: 'محفظة إلكترونية', instapay: 'InstaPay' };
        const deposits = depositsData.deposits || [];
        depositsList.innerHTML = deposits.length ? deposits.map(deposit => `
            <tr>
                <td>${walletEscapeHtml(new Date(deposit.createdAt).toLocaleDateString('ar-EG'))}</td>
                <td>${formatWalletAmount(deposit.amount)} ج.م</td>
                <td>${methodLabels[deposit.method] || '—'}</td>
                <td><span class="wallet-status ${walletEscapeHtml(deposit.status)}">${statusLabels[deposit.status] || 'غير معروف'}</span>
                    ${deposit.adminNote ? `<div class="wallet-notice">${walletEscapeHtml(deposit.adminNote)}</div>` : ''}
                </td>
            </tr>`).join('') : '<tr><td colspan="4">لا توجد طلبات شحن حتى الآن.</td></tr>';

        const transactionsList = document.getElementById('wallet-transactions-list');
        const transactions = summary.transactions || [];
        if (transactionsList) {
            transactionsList.innerHTML = transactions.length ? transactions.map(transaction => `
                <tr>
                    <td>${walletEscapeHtml(new Date(transaction.createdAt).toLocaleDateString('ar-EG'))}</td>
                    <td>${walletEscapeHtml(transaction.description)}</td>
                    <td>${transaction.direction === 'debit' ? '−' : '+'}${formatWalletAmount(transaction.amount)} ج.م</td>
                    <td>${formatWalletAmount(transaction.balanceAfter)} ج.م</td>
                </tr>`).join('') : '<tr><td colspan="4">لا توجد حركات على المحفظة بعد.</td></tr>';
        }
    } catch (error) {
        console.error('Failed to load student wallet:', error);
        depositsList.innerHTML = '<tr><td colspan="4">تعذر تحميل البيانات. حدّث الصفحة وحاول مرة أخرى.</td></tr>';
        const transactionsList = document.getElementById('wallet-transactions-list');
        if (transactionsList) transactionsList.innerHTML = '<tr><td colspan="4">تعذر تحميل سجل الحركة.</td></tr>';
        setWalletMessage(error.message || 'تعذر تحميل المحفظة.', 'error');
    }
}

window.copyWalletValue = async function (value) {
    try {
        await navigator.clipboard.writeText(value);
        setWalletMessage('تم نسخ بيانات التحويل.', 'success');
    } catch (error) {
        setWalletMessage('تعذر النسخ تلقائياً؛ يمكنك تحديد البيانات ونسخها يدوياً.', 'error');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('wallet-deposit-form');
    if (!form) return;
    form.addEventListener('submit', async event => {
        event.preventDefault();
        const submitButton = form.querySelector('button[type="submit"]');
        const fileInput = form.elements.namedItem('proof');
        const file = fileInput?.files?.[0];
        if (!file) return setWalletMessage('اختر صورة إيصال التحويل أولاً.', 'error');
        if (file.size > 3 * 1024 * 1024) return setWalletMessage('حجم الصورة أكبر من 3 ميجابايت.', 'error');

        const formData = new FormData(form);
        if (submitButton) submitButton.disabled = true;
        setWalletMessage('جارٍ إرسال طلب الشحن...');
        try {
            const response = await fetch(`${API_URL}/api/wallet/deposits`, walletRequestOptions({
                method: 'POST',
                body: formData
            }));
            const data = await response.json();
            if (response.status === 401) {
                return handleWalletUnauthorized('انتهت صلاحية الجلسة، جاري تحويلك لصفحة تسجيل الدخول...');
            }
            if (!response.ok || !data.success) throw new Error(data.message || 'تعذر إرسال الطلب.');
            form.reset();
            setWalletMessage(data.message || 'تم إرسال طلب الشحن للمراجعة.', 'success');
            await loadStudentWallet();
        } catch (error) {
            console.error('Failed to submit wallet deposit:', error);
            setWalletMessage(error.message || 'تعذر إرسال طلب الشحن. حاول مرة أخرى.', 'error');
        } finally {
            if (submitButton) submitButton.disabled = false;
        }
    });
});

