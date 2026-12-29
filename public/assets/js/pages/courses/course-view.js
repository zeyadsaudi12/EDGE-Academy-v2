/* Course details page: kept here so this page can load independently of the
   home-page catalogue and always requests the student's current access state. */
(() => {
    const apiUrl = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
    const params = new URLSearchParams(window.location.search);
    const courseId = params.get('id');
    let courseData = null;
    let isEnrolled = false;

    const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[char]);
    const imageUrl = value => value && String(value).startsWith('/uploads/') ? apiUrl + value : (value || 'imges/st.jpg');
    const currentUser = () => {
        try { return JSON.parse(localStorage.getItem('currentUser')); } catch (_) { return null; }
    };
    const showError = message => {
        document.getElementById('cvHeaderCard').innerHTML = `<div style="text-align:center;padding:30px;color:#d63031;"><i class="fas fa-circle-exclamation fa-2x"></i><p style="margin-top:12px;">${escapeHtml(message)}</p><a href="courses" class="cv-play-btn">العودة إلى الكورسات</a></div>`;
        document.getElementById('cvVideosList').innerHTML = '';
        document.getElementById('cvSidebarCol').innerHTML = '';
    };

    function renderCourse(course, videos) {
        const user = currentUser();
        const isAdmin = user && user.role === 'admin';
        const isOpen = course.isFreeOpen === true || (course.isFreeOpen == null && course.requiresCode !== true && (course.price == null || Number(course.price) === 0));
        const hasAccess = isEnrolled || isAdmin;
        const grades = Array.isArray(course.grades) ? course.grades : [];
        const priceText = isOpen ? 'مجاني' : (Number(course.price) > 0 ? `${course.price} جنيه` : 'السعر غير محدد');
        const teacher = course.teacherName ? `
            <div class="cv-teacher-row">
                <img class="cv-teacher-avatar" src="${escapeHtml(imageUrl(course.teacherImage))}" alt="${escapeHtml(course.teacherName)}" onerror="this.src='imges/st.jpg'">
                <div><a class="cv-teacher-info-name" href="teachers">${escapeHtml(course.teacherName)}</a>${course.teacherSubject ? `<div class="cv-teacher-info-sub">${escapeHtml(course.teacherSubject)}</div>` : ''}</div>
            </div>` : '';
        document.title = `${course.title} | EDGE Academy`;
        document.getElementById('cvBreadcrumbCurrent').textContent = course.title;
        document.getElementById('cvHeaderCard').innerHTML = `
            <h1 class="cv-course-title">${escapeHtml(course.title)}</h1>${teacher}
            <div class="cv-tags-bar"><span class="cv-badge"><i class="fas fa-video"></i> ${videos.length} محاضرة</span>${grades.map(grade => `<span class="cv-badge"><i class="fas fa-graduation-cap"></i> ${escapeHtml(grade)}</span>`).join('')}${isOpen ? '<span class="cv-badge"><i class="fas fa-unlock"></i> مجاني بعد الاشتراك</span>' : (isEnrolled ? '<span class="cv-badge badge-enrolled"><i class="fas fa-check-circle"></i> مشترك في الكورس</span>' : '')}</div>
            ${course.description ? `<p class="cv-desc-box">${escapeHtml(course.description)}</p>` : ''}`;
        document.getElementById('cvLecturesCountBadge').textContent = `${videos.length} محاضرة`;
        document.getElementById('cvSidebarCol').innerHTML = `
            <aside class="cv-summary-card">
                <div class="cv-summary-thumb-box"><img class="cv-summary-thumb" src="${escapeHtml(imageUrl(course.imagePath))}" alt="${escapeHtml(course.title)}" onerror="this.src='imges/st.jpg'"><span class="cv-summary-price-badge">${priceText}</span></div>
                <div class="cv-summary-body"><div class="cv-summary-price-text">${priceText}</div>
                    <ul class="cv-features-list"><li><i class="fas fa-check-circle"></i> ${videos.length} محاضرة داخل الكورس</li><li><i class="fas fa-check-circle"></i> متابعة المحتوى حسب موعد الإتاحة</li><li><i class="fas fa-check-circle"></i> مشاهدة من المنصة في أي وقت</li></ul>
                    <div class="cv-summary-actions">${isAdmin ? '<div class="cv-enrolled-banner"><i class="fas fa-user-shield"></i> لديك صلاحية إدارة الكورس</div>' : (isEnrolled ? '<div class="cv-enrolled-banner"><i class="fas fa-check-circle"></i> أنت مشترك في الكورس</div>' : `<button class="cv-btn-subscribe-main" onclick="openActivationModal()"><i class="fas ${isOpen ? 'fa-circle-check' : 'fa-wallet'}"></i> ${isOpen ? 'اشترك مجانًا' : 'اشترك برصيد المحفظة'}</button>`)}</div>
                </div>
            </aside>`;

        const list = document.getElementById('cvVideosList');
        if (!videos.length) {
            list.innerHTML = '<div style="text-align:center;padding:28px;color:var(--gray);">لا توجد محاضرات متاحة في هذا الكورس حاليًا.</div>';
            return;
        }
        list.innerHTML = videos.map((video, index) => {
            const unlocked = Boolean(video.isUnlocked || isAdmin);
            const blocked = Boolean(video.accessBlocked);
            const meta = blocked
                ? '<span><i class="fas fa-lock"></i> موقوف من الإدارة</span>'
                : video.releaseAfterDays > 0 ? `<span><i class="fas fa-calendar"></i> بعد ${video.releaseAfterDays} يوم</span>` : '<span><i class="fas fa-clock"></i> متاح فور التفعيل</span>';
            const remaining = !unlocked && video.daysRemaining ? `<span><i class="fas fa-hourglass-half"></i> متاح بعد ${video.daysRemaining} يوم</span>` : '';
            const action = blocked
                ? '<button class="cv-lock-pill" disabled><i class="fas fa-lock"></i> موقوف</button>'
                : unlocked
                ? `<a class="cv-play-btn" href="watch?videoId=${encodeURIComponent(video._id)}&code=ALREADY_SUBSCRIBED"><i class="fas fa-play"></i> مشاهدة</a>`
                : (hasAccess
                    ? '<button class="cv-lock-pill" disabled><i class="fas fa-clock"></i> غير متاح بعد</button>'
                    : '<button class="cv-lock-pill" onclick="openActivationModal()"><i class="fas fa-lock"></i> فعّل الكورس</button>');
            return `<article class="cv-v-item ${unlocked ? 'unlocked' : ''}"><div class="cv-v-num">${index + 1}</div><img class="cv-v-thumbnail" src="${escapeHtml(imageUrl(video.imagePath || course.imagePath))}" alt="" onerror="this.src='imges/st.jpg'"><div class="cv-v-details"><div class="cv-v-title">${escapeHtml(video.title)}</div><div class="cv-v-meta">${meta}${remaining}</div></div><div class="cv-v-action-btn">${action}</div></article>`;
        }).join('');
    }

    async function loadCourse() {
        if (!courseId) return showError('لم يتم تحديد كورس صالح.');
        const user = currentUser();
        // The built-in local admin account has a non-Mongo identifier. It can
        // view the course as admin without asking the API to look that value up.
        const isDatabaseUser = user && user._id && /^[a-f\d]{24}$/i.test(String(user._id));
        const query = isDatabaseUser ? `?userId=${encodeURIComponent(user._id)}` : '';
        try {
            const headers = {};
        if (user && user._id) headers['x-user-id'] = user._id;
        const response = await fetch(`${apiUrl}/api/courses/${encodeURIComponent(courseId)}/videos${query}`, {
            credentials: 'same-origin',
            headers
        });
            const data = await response.json();
            if (!response.ok || !data.success) throw new Error(data.message || 'تعذّر تحميل الكورس.');
            courseData = data.course;
            isEnrolled = Boolean(data.isEnrolled);
            renderCourse(courseData, data.videos || []);
            if (params.get('activate') === '1' && !isEnrolled && !courseData.isFreeOpen) window.openActivationModal();
        } catch (error) {
            console.error('Course load error:', error);
            showError(error.message || 'تعذّر الاتصال بالخادم.');
        }
    }

    window.openActivationModal = function () {
        const user = currentUser();
        if (!user || !user._id) { window.location.href = 'login'; return; }
        if (isEnrolled || user.role === 'admin') return;
        const isOpen = courseData?.isFreeOpen === true || (courseData?.isFreeOpen == null && courseData?.requiresCode !== true && (courseData?.price == null || Number(courseData?.price) === 0));
        const price = Number(courseData?.price);
        const hasWalletPrice = Number.isFinite(price) && price > 0;
        document.getElementById('cvWalletEnrollBtn').style.display = !isOpen && hasWalletPrice ? 'block' : 'none';
        document.getElementById('cvFreeEnrollBtn').style.display = isOpen ? 'block' : 'none';
        const walletBalanceInfo = document.getElementById('cvWalletBalanceInfo');
        walletBalanceInfo.textContent = hasWalletPrice
            ? `سعر الكورس: ${price} جنيه · رصيد محفظتك: ${Number(user.balance) || 0} جنيه.`
            : isOpen ? '' : 'سعر هذا الكورس غير محدد. يرجى التواصل مع الإدارة لتحديد سعره قبل الاشتراك.';
        walletBalanceInfo.style.color = !isOpen && !hasWalletPrice ? '#d63031' : 'var(--gray)';
        document.getElementById('cvModalDesc').textContent = isOpen
            ? 'هذا الكورس مجاني؛ اشترك مرة واحدة لفتح محاضراته.'
            : hasWalletPrice
                ? 'سيتم خصم قيمة الكورس من رصيد المحفظة عند تأكيد الاشتراك.'
                : 'لا يمكن الاشتراك قبل تحديد سعر الكورس.';
        document.getElementById('cvModalFeedback').textContent = '';
        document.getElementById('cvBuyModal').classList.add('active');
    };
    window.closeActivationModal = function () { document.getElementById('cvBuyModal').classList.remove('active'); };
    async function submitCourseEnrollment(paymentMethod) {
        const user = currentUser();
        const feedback = document.getElementById('cvModalFeedback');
        const button = paymentMethod === 'free' ? document.getElementById('cvFreeEnrollBtn')
            : document.getElementById('cvWalletEnrollBtn');
        if (!user || !user._id) { window.location.href = 'login'; return; }
        button.disabled = true;
        try {
            const endpoint = paymentMethod === 'free'
                ? `${apiUrl}/api/courses/${encodeURIComponent(courseId)}/buy`
                : `${apiUrl}/api/users/${encodeURIComponent(user._id)}/buy-course`;
            const body = paymentMethod === 'free' ? { paymentMethod: 'free' } : { courseId };
            const response = await fetch(endpoint, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            const data = await response.json();
            if (!response.ok || !data.success) throw new Error(data.message || 'تعذّر الاشتراك في الكورس.');
            user.subscribedCourses = [...(user.subscribedCourses || []), {
                courseId,
                purchasedAt: new Date().toISOString(),
                codeUsed: data.codeUsed || (paymentMethod === 'free' ? 'FREE_OPEN' : 'WALLET_BALANCE')
            }];
            if (Number.isFinite(Number(data.balance))) {
                user.balance = Number(data.balance);
                const navbarBalance = document.getElementById('navbarWalletBalance');
                if (navbarBalance) navbarBalance.textContent = user.balance.toLocaleString('ar-EG');
            }
            localStorage.setItem('currentUser', JSON.stringify(user));
            isEnrolled = true;
            closeActivationModal();
            await loadCourse();
        } catch (error) {
            feedback.style.color = '#d63031';
            feedback.textContent = error.message;
        } finally { button.disabled = false; }
    }
    window.handleFreeCourseEnrollment = () => submitCourseEnrollment('free');
    window.handleWalletCourseEnrollment = () => {
        const price = Number(courseData?.price);
        if (!Number.isFinite(price) || price <= 0) return;
        if (!window.confirm(`سيتم خصم ${price} جنيه من رصيد المحفظة للاشتراك في الكورس. متابعة؟`)) return;
        return submitCourseEnrollment('wallet');
    };
    document.addEventListener('DOMContentLoaded', loadCourse);
})();
