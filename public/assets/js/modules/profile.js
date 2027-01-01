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
    const navUserName = document.getElementById('navUserName');
    if (navUserName) navUserName.textContent = user.firstName || 'الطالب';
    const rawProfileImage = user.profileImage || user.imagePath || '';
    const profileImage = rawProfileImage
        ? (/^(https?:|data:|\/)/i.test(rawProfileImage) ? rawProfileImage : `/${rawProfileImage.replace(/^\.?\//, '')}`)
        : '/imges/man.webp';
    document.querySelectorAll('#profileImg, #navUserAvatar, .user-icon-circle img, .navbar-avatar').forEach(img => {
        img.src = profileImage;
        if (!img.dataset.avatarFallbackBound) {
            img.dataset.avatarFallbackBound = '1';
            img.addEventListener('error', () => {
                if (!img.getAttribute('src')?.endsWith('/imges/man.webp')) {
                    img.src = '/imges/man.webp';
                }
            });
        }
    });

    const uName = document.getElementById('u-name');

    const uPhone = document.getElementById('u-phone');

    const uEmail = document.getElementById('u-email');

    const uGrade = document.getElementById('u-grade');

    if (sideUserName) sideUserName.textContent = fullName;
    if (navUserName) navUserName.textContent = user.firstName || 'الطالب';

    if (sideUserGrade) sideUserGrade.textContent = academicLabel;

    const overviewName = document.getElementById('overviewStudentName');
    if (overviewName) overviewName.textContent = user.firstName || 'الطالب';
    const overviewQr = document.getElementById('overviewStudentQr');
    if (overviewQr) overviewQr.src = qrUrl;
    const overviewStudentCode = document.getElementById('overviewStudentCode');
    if (overviewStudentCode) overviewStudentCode.textContent = user.username || 'كود الطالب';
    const setOverviewValue = (id, value) => {
        const node = document.getElementById(id);
        if (node) node.textContent = value || '—';
    };
    setOverviewValue('overviewGovernorate', user.governorate);
    setOverviewValue('overviewSection', user.section);
    setOverviewValue('overviewLanguage', user.secondLanguage);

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

    const profileForm = document.getElementById('studentProfileEditForm');
    if (profileForm) {
        ['firstName', 'secondName', 'thirdName', 'lastName', 'parentPhone', 'governorate', 'section', 'secondLanguage'].forEach(field => {
            const input = profileForm.elements.namedItem(field);
            if (input) input.value = user[field] || '';
        });
    }

    if (user.profileImage || user.imagePath) {
        const pImg = document.getElementById('profileImg');
        const rawSrc = user.profileImage || user.imagePath;
        if (pImg) pImg.src = /^(https?:|data:|\/)/i.test(rawSrc) ? rawSrc : `/${rawSrc.replace(/^\.?\//, '')}`;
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
                    user.imagePath = data.imagePath;
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    const safeUploaded = /^(https?:|data:|\/)/i.test(data.imagePath)
                        ? data.imagePath
                        : `/${data.imagePath.replace(/^\.?\//, '')}`;
                    document.querySelectorAll('#profileImg, #navUserAvatar, .user-icon-circle img, .navbar-avatar').forEach(img => {
                        img.src = safeUploaded;
                        img.style.opacity = '1';
                    });
                    if (typeof updateNavbarAuth === 'function') updateNavbarAuth(user);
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
        if (tabId === 'tab-wallet') loadStudentWallet();
        if (tabId === 'tab-invoices') loadStudentInvoices();
        if (tabId === 'tab-my-courses' || tabId === 'tab-my-subscriptions') window.EdgeProfileOverview?.load();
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
        const tabMap = { wallet: 'tab-wallet', invoices: 'tab-invoices', courses: 'tab-my-courses', subscriptions: 'tab-my-subscriptions', edit: 'tab-edit-profile', attendance: 'tab-qr-card' };
        const tabId = tabMap[requestedTab] && document.getElementById(tabMap[requestedTab]) ? tabMap[requestedTab] : 'tab-user';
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



// Overview dashboard data: subscriptions, academic progress, and profile edits.
window.EdgeProfileOverview = (function () {
    let student = null;
    let catalogue = { courses: [], lectures: [], results: [] };
    let activitySnapshot = null;
    const byId = items => new Map((Array.isArray(items) ? items : []).filter(item => item && item._id != null).map(item => [String(item._id), item]));
    const entryId = entry => {
        if (!entry) return '';
        if (typeof entry === 'string') return entry;
        return String(entry.courseId?._id || entry.courseId || entry.videoId?._id || entry.videoId || entry._id || '');
    };
    const escape = value => {
        const node = document.createElement('span');
        node.textContent = String(value ?? '');
        return node.innerHTML;
    };
    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };
    const percentage = (value, total) => total ? Math.round(value / total * 100) : 0;
    function renderCourseRows() {
        const lectures = Array.isArray(catalogue.lectures) ? catalogue.lectures : (Array.isArray(catalogue.videos) ? catalogue.videos : []);
        const courseMap = byId(catalogue.courses);
        const videoMap = byId(lectures);
        const videosByCourse = new Map();
        lectures.forEach(video => {
            const courseId = String(video?.courseId?._id || video?.courseId || '');
            if (!courseId) return;
            if (!videosByCourse.has(courseId)) videosByCourse.set(courseId, []);
            videosByCourse.get(courseId).push(video);
        });
        const rawWatched = activitySnapshot?.watched instanceof Set
            ? [...activitySnapshot.watched]
            : (Array.isArray(student?.watchedVideos) ? student.watchedVideos.map(entryId) : []);
        const watched = new Set(rawWatched.map(String).filter(Boolean));
        const subscriptions = (Array.isArray(student?.subscribedCourses) ? student.subscribedCourses : [])
            .filter(Boolean)
            .map(entry => typeof entry === 'string' ? { courseId: entry } : entry);
        const courses = subscriptions.map(entry => courseMap.get(entryId(entry))).filter(Boolean);
        setText('overviewCourseCount', String(courses.length));
        setText('sidebarCourseCount', String(courses.length));
        const videoEntries = (Array.isArray(student?.subscribedVideos) ? student.subscribedVideos : [])
            .filter(Boolean)
            .map(entry => typeof entry === 'string' ? { videoId: entry } : entry);
        const courseContainer = document.getElementById('studentCoursesList');
        if (courseContainer) courseContainer.innerHTML = courses.length ? courses.map(course => {
            const lessons = videosByCourse.get(String(course._id)) || [];
            const watchedCount = lessons.filter(video => watched.has(String(video._id))).length;
            const courseProgress = percentage(watchedCount, lessons.length);
            return `<a class="overview-course-row" href="course-view?id=${encodeURIComponent(course._id)}"><span class="overview-course-thumb"><i class="fas fa-book-open"></i></span><span class="overview-course-row-copy"><b>${escape(course.title || 'كورس دراسي')}</b><small>${escape(course.subject || 'كورس مشترك به')} · ${escape(course.teacherName || 'EDGE Academy')}</small><i class="overview-course-progress"><span style="width:${courseProgress}%"></span></i></span><span class="overview-course-percent">${courseProgress}%</span></a>`;
        }).join('') : '<div class="overview-empty-card"><i class="fas fa-book-open"></i><b>لسه مفيش كورسات مسجل بها</b><a href="courses">استكشف الكورسات</a></div>';
        const latest = [...subscriptions].sort((a, b) => (Date.parse(b?.purchasedAt) || 0) - (Date.parse(a?.purchasedAt) || 0))[0];
        const latestCourse = latest ? courseMap.get(entryId(latest)) : null;
        const latestVideoEntry = [...videoEntries].sort((a, b) => (Date.parse(b?.purchasedAt || b?.activatedAt) || 0) - (Date.parse(a?.purchasedAt || a?.activatedAt) || 0))[0];
        const latestVideo = latestVideoEntry ? videoMap.get(entryId(latestVideoEntry)) : null;
        const latestTime = Date.parse(latest?.purchasedAt) || 0;
        const latestVideoTime = Date.parse(latestVideoEntry?.purchasedAt || latestVideoEntry?.activatedAt) || 0;
        const useVideo = Boolean(latestVideo && (latestVideoTime > latestTime || !latestCourse));
        const latestTitle = useVideo ? latestVideo.title : latestCourse?.title;
        const isPending = Boolean(activitySnapshot?.pending?.has('courses') || activitySnapshot?.pending?.has('lectures'));
        setText('overviewLatestTitle', latestTitle || (isPending ? 'جاري تحميل اشتراكاتك...' : 'لا توجد اشتراكات حتى الآن'));
        setText('overviewLatestMeta', latestTitle
            ? (useVideo ? 'محاضرة مفعّلة' : `كورس · ${latestCourse?.teacherName || 'EDGE Academy'}`)
            : (isPending ? 'الكورسات والمحاضرات' : 'ابدأ باستكشاف الكورسات والمحاضرات'));
        const subscriptionContainer = document.getElementById('studentSubscriptionsList');
        const rows = [];
        subscriptions.forEach(entry => {
            const id = entryId(entry);
            const course = courseMap.get(id);
            if (!course) return;
            rows.push(`<a class="overview-course-row" href="course-view?id=${encodeURIComponent(id)}"><span class="overview-course-thumb"><i class="fas fa-book-open"></i></span><span><b>${escape(course.title || 'كورس')}</b><small>كورس · اشتراك نشط</small></span><i class="fas fa-arrow-left"></i></a>`);
        });
        videoEntries.forEach(entry => {
            const id = entryId(entry);
            const video = videoMap.get(id);
            if (video) rows.push(`<a class="overview-course-row" href="video-view?id=${encodeURIComponent(id)}"><span class="overview-course-thumb overview-course-thumb--video"><i class="fas fa-circle-play"></i></span><span><b>${escape(video.title || 'محاضرة')}</b><small>محاضرة · اشتراك نشط</small></span><i class="fas fa-arrow-left"></i></a>`);
        });
        if (subscriptionContainer) subscriptionContainer.innerHTML = rows.length ? rows.join('') : (isPending ? '<p class="overview-empty-state">جاري تحميل الاشتراكات...</p>' : '<div class="overview-empty-card"><i class="fas fa-layer-group"></i><b>لا توجد اشتراكات نشطة حتى الآن</b><a href="courses">تصفح الكورسات</a></div>');
        const coursesBar = document.getElementById('overviewCoursesBar');
        if (coursesBar) coursesBar.style.width = courses.length ? '100%' : '0%';
        setText('overviewCoursesLabel', `${courses.length} كورس`);
    }
    function renderStats(payload) {
        const { data, errors, pending, watched } = payload;
        if (payload.user) student = Object.assign({}, student || {}, payload.user);
        activitySnapshot = payload;
        catalogue = data || { courses: [], lectures: [], results: [] };
        const lectures = Array.isArray(catalogue.lectures) ? catalogue.lectures : [];
        const results = Array.isArray(catalogue.results) ? catalogue.results : [];
        const total = lectures.length;
        const opened = total ? lectures.filter(video => watched?.has?.(String(video._id))).length : 0;
        const openPercent = percentage(opened, total);
        setText('overviewLectureCount', pending.has('lectures') ? '…' : String(total));
        const graded = results.filter(result => result.isGraded !== false && result.percentage != null && Number.isFinite(Number(result.percentage)));
        const average = graded.length ? Math.round(graded.reduce((sum, result) => sum + Number(result.percentage), 0) / graded.length) : null;
        setText('overviewExamCount', pending.has('results') ? '…' : String(results.length));
        setText('overviewResultsPercent', pending.has('results') ? '…' : String(results.length));
        setText('overviewProgressPercent', pending.has('lectures') ? '…' : `${openPercent}%`);
        setText('overviewProgressCaption', pending.has('lectures') ? 'جاري التحميل' : `${opened} من ${total}`);
        setText('overviewWatchedPercent', pending.has('results') ? '…' : (average === null ? '—' : `${average}%`));
        setText('overviewAverageResult', pending.has('results') ? 'جاري التحميل' : (average === null ? 'لا توجد نتائج بعد' : `${graded.length} نتيجة مصححة`));
        setText('overviewWatchedLabel', `${opened} من ${total}`);
        const watchedBar = document.getElementById('overviewWatchedBar');
        if (watchedBar) watchedBar.style.width = `${openPercent}%`;
        const ring = document.querySelector('.overview-progress-ring--blue');
        if (ring) ring.style.setProperty('--ring-progress', `${openPercent}%`);
        const greenRing = document.querySelector('.overview-progress-ring--green');
        if (greenRing) greenRing.style.setProperty('--ring-progress', `${average || 0}%`);
        const resultsRing = document.querySelector('.overview-progress-ring--gold');
        if (resultsRing) resultsRing.style.setProperty('--ring-progress', `${Math.min(results.length * 12, 100)}%`);
        if (student) renderCourseRows();
        if (errors.size && !pending.size) setText('overviewProgressCaption', 'بعض البيانات غير متاحة الآن');
    }
    async function load() {
        try {
            const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
            if (!user?._id || !window.EdgeStudentActivity) return;
            student = user;
            await window.EdgeStudentActivity.load(user._id, renderStats);
        } catch (error) {
            console.warn('تعذر تحميل ملخص نشاط الطالب:', error);
        }
    }
    function bindProfileEdit() {
        const form = document.getElementById('studentProfileEditForm');
        if (!form || form.dataset.bound) return;
        form.dataset.bound = 'true';
        form.addEventListener('submit', async event => {
            event.preventDefault();
            const message = document.getElementById('studentProfileEditMessage');
            const button = form.querySelector('[type="submit"]');
            const fields = ['firstName', 'secondName', 'thirdName', 'lastName', 'parentPhone', 'governorate', 'section', 'secondLanguage'];
            const update = Object.fromEntries(fields.map(field => [field, String(form.elements.namedItem(field)?.value || '').trim()]));
            if (button) button.disabled = true;
            if (message) { message.textContent = 'جارٍ حفظ التعديلات...'; message.dataset.state = 'pending'; }
            try {
                const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
                const response = await fetch(`${API_URL}/api/users/${encodeURIComponent(user._id)}`, walletRequestOptions({ method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(update) }));
                const result = await response.json();
                if (!response.ok || !result.success || !result.user) throw new Error(result.message || 'تعذر حفظ تعديلات الملف الشخصي.');
                const updated = { ...user, ...result.user };
                localStorage.setItem('currentUser', JSON.stringify(updated));
                student = updated;
                await loadFullProfile();
                if (window.EdgeProfileOverview) await window.EdgeProfileOverview.load();
                if (message) { message.textContent = 'تم حفظ بياناتك بنجاح.'; message.dataset.state = 'success'; }
            } catch (error) {
                if (message) { message.textContent = error.message || 'حصلت مشكلة أثناء الحفظ.'; message.dataset.state = 'error'; }
            } finally {
                if (button) button.disabled = false;
            }
        });
    }
    document.addEventListener('DOMContentLoaded', () => { bindProfileEdit(); load(); });
    return { load, render: renderStats };
})();
