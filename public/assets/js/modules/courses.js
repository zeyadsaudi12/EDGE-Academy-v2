/* EDGE Academy — Courses, Lectures & Watch Gate Module (extracted from script.js) */

// ==========================================

// 10. Lectures & Course Subscription

// ==========================================

function renderVideos() {

    const container = document.getElementById('latest-videos');

    const section = document.getElementById('latest-videos-section');

    if (!container) return;

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    const studentGrade = getCatalogueGrade(currentUser);

    // Courses and standalone lectures may coexist.  Do not hide a teacher's
    // standalone lecture merely because another course exists on the platform.
    const visibleCourses = (courses || []).filter(course => {
        if (course.hidden) return false;
        if (!isAudienceVisibleToUser(course, currentUser)) return false;
        if (!['university', 'professional'].includes(course.audienceType) && studentGrade && course.grades && course.grades.length > 0) {
            return course.grades.includes(studentGrade);
        }
        return true;
    });
    const visibleStandaloneVideos = (videos || []).filter(video => {
        if (video.courseId) return false;
        if (video.hidden === true || video.hidden === 'true') return false;
        if (!isAudienceVisibleToUser(video, currentUser)) return false;
        if (!['university', 'professional'].includes(video.audienceType) && studentGrade && video.grades && video.grades.length > 0) {
            return video.grades.includes(studentGrade);
        }
        return true;
    });
    const itemsToDisplay = [
        ...visibleCourses.map(course => ({ ...course, _isStandaloneVideo: false })),
        ...visibleStandaloneVideos.map(video => ({ ...video, _isStandaloneVideo: true }))
    ];

    if (itemsToDisplay.length === 0) {

        if (section) section.style.display = 'block';

        container.innerHTML = '<p style="color: var(--gray); text-align: center; width: 100%; padding: 24px 0;">لا توجد كورسات متاحة لهذا الاختيار حالياً.</p>';

        return;

    }

    if (section) section.style.display = 'block';

    const enrolledCourseIds = currentUser ? (currentUser.subscribedCourses || []).map(e => {
        if (typeof e === 'string') return e;
        return String(e.courseId || e._id || '');
    }).filter(Boolean) : [];
    const enrolledVideoIds = currentUser ? (currentUser.subscribedVideos || []).map(entry => String(
        typeof entry === 'string' ? entry : (entry.videoId?._id || entry.videoId || entry._id || '')
    )).filter(Boolean) : [];
    const isAdmin = currentUser && (currentUser.role === 'admin' || currentUser.isAdmin === true);

    container.innerHTML = itemsToDisplay.map((item, index) => {
        const itemId = String(item._id);
        const isStandaloneVideo = item._isStandaloneVideo === true;
        const isSubscribed = isStandaloneVideo ? enrolledVideoIds.includes(itemId) : enrolledCourseIds.includes(itemId);
        const isFreeOpen = item.isFreeOpen === true || (item.isFreeOpen == null && item.requiresCode !== true && (item.price == null || Number(item.price) === 0));
        const destUrl = isStandaloneVideo ? `watch?videoId=${itemId}&code=ALREADY_SUBSCRIBED` : `course-view?id=${itemId}`;
        const subscribeUrl = isStandaloneVideo ? `javascript:watchVideo('${itemId}')` : (isSubscribed ? destUrl : `course-view?id=${itemId}&activate=1`);

        const priceLabelText = isFreeOpen
            ? 'مجاني'
            : (item.price > 0 ? `${item.price} جنية` : 'مجاني بكود');
        const priceBadgeClass = isFreeOpen ? 'course-price-badge-overlay free' : 'course-price-badge-overlay';

        const enterBtn = isStandaloneVideo
            ? `<a href="javascript:watchVideo('${itemId}')" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">${isSubscribed || isFreeOpen || isAdmin ? 'مشاهدة المحاضرة' : 'الاشتراك في المحاضرة'}</a>`
            : `<a href="${destUrl}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">الدخول للكورس</a>`;

        let actionButtonHTML;
        if (isFreeOpen) {
            actionButtonHTML = `<a href="${isStandaloneVideo ? `javascript:watchVideo('${itemId}')` : destUrl}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${isStandaloneVideo ? (isSubscribed ? 'مشاهدة المحاضرة' : 'الاشتراك مجاناً') : 'مشاهدة الكورس مجاناً !'}
            </a>`;
        } else if (isSubscribed || (!isStandaloneVideo && isAdmin)) {
            actionButtonHTML = `<a href="${isStandaloneVideo ? `javascript:watchVideo('${itemId}')` : destUrl}" class="edge-button edge-button--primary btn-join btn-enrolled-green" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${isStandaloneVideo ? 'مشاهدة المحاضرة' : 'الدخول للكورس'}
            </a>`;
        } else {
            actionButtonHTML = `<a href="${subscribeUrl}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                ${isStandaloneVideo ? 'الاشتراك في المحاضرة !' : 'الإشتراك في الكورس !'}
            </a>`;
        }

        // Meta info (Teacher name & lecture count)
        const tName = item.teacherName || (teachers.find(t => t._id === item.teacherId)?.name) || '';
        const tSubject = item.teacherSubject || (teachers.find(t => t._id === item.teacherId)?.subjectAr) || '';
        const teacherMeta = tName ? `<div class="course-card-teacher"><i class="fas fa-chalkboard-teacher"></i>${escapeCardHtml(tName)}${tSubject ? ` <span>· ${escapeCardHtml(tSubject)}</span>` : ''}</div>` : '';
        const lecturesMeta = isStandaloneVideo
            ? '<span class="course-content-count"><i class="fas fa-play-circle"></i> محاضرة منفصلة</span>'
            : (item.videoCount ? `<span class="course-content-count"><i class="fas fa-video"></i> ${item.videoCount} محاضرة</span>` : '');
        const engagementMeta = isStandaloneVideo
            ? `<span class="course-content-count"><i class="fas fa-eye"></i> ${Math.max(0, Number(item.viewCount) || 0).toLocaleString('ar-EG')} مشاهدة</span>`
            : `<span class="course-content-count"><i class="fas fa-users"></i> ${Math.max(0, Number(item.subscriberCount) || 0).toLocaleString('ar-EG')} مشترك</span>`;
        const cardDate = formatCardDate(isStandaloneVideo ? (item.startDate || item.createdAt) : item.createdAt);
        const details = String(item.description || '').trim();

        return `
            <div class="course-card course-card-featured" data-course-index="${index}" onclick="${isStandaloneVideo ? '' : `location.href='${destUrl}'`}">
                <div class="course-thumb-wrap">
                    <span class="${priceBadgeClass}">${priceLabelText}</span>
                    <img src="${resolveImg(item.imagePath || item.image) || 'imges/st.jpg'}" class="course-thumb" alt="${escapeCardHtml(item.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                </div>
                <div class="course-body">
                    <div class="course-grade-row">${cardGradesMarkup(item.grades)}</div>
                    <h3 class="course-title">${escapeCardHtml(item.title)}</h3>
                    ${teacherMeta}
                    ${details ? `<p class="course-description">${escapeCardHtml(details)}</p>` : ''}
                    <div class="course-info-row">
                        ${lecturesMeta}
                        ${engagementMeta}
                        ${cardDate ? `<span class="course-date"><i class="far fa-calendar-alt"></i> ${cardDate}</span>` : ''}
                    </div>
                    <div class="course-price course-price-prominent">${priceLabelText}</div>
                    <div class="course-btns">${isFreeOpen || isSubscribed || isAdmin ? enterBtn : actionButtonHTML}</div>
                </div>
            </div>
        `;
    }).join('');

    setupLatestCourseCarousel(container);
}

window.scrollLatestCourses = function (direction) {
    const container = document.getElementById('latest-videos');
    if (!container) return;
    const cards = Array.from(container.querySelectorAll('.course-card, .video-card'));
    if (!cards.length) return;
    const step = Math.sign(Number(direction) || 0);
    if (!step) return;
    const current = Math.max(0, Math.min(
        cards.length - 1,
        Number(container.dataset.activeCourseIndex || findNearestLatestCourseIndex(container, cards))
    ));
    const currentCard = cards[current];
    if (!currentCard) return;
    const currentCenter = currentCard.getBoundingClientRect().left + (currentCard.offsetWidth / 2);
    const candidates = cards.map((card, index) => ({
        index,
        center: card.getBoundingClientRect().left + (card.offsetWidth / 2)
    })).filter(card => step > 0 ? card.center > currentCenter : card.center < currentCenter);
    candidates.sort((a, b) => Math.abs(a.center - currentCenter) - Math.abs(b.center - currentCenter));
    if (candidates.length) scrollLatestCourseTo(candidates[0].index);
};

function findNearestLatestCourseIndex(container, cards) {
    const center = container.getBoundingClientRect().left + (container.clientWidth / 2);
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const distance = Math.abs((rect.left + rect.width / 2) - center);
        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = index;
        }
    });
    return nearestIndex;
}

function setupLatestCourseCarousel(container) {
    const dots = document.getElementById('latestVideosDots');
    const cards = Array.from(container.querySelectorAll('.course-card, .video-card'));
    if (!dots) return;
    dots.innerHTML = cards.map((_, index) => `<button type="button" class="course-carousel-dot" aria-label="الكورس ${index + 1}" onclick="scrollLatestCourseTo(${index})"></button>`).join('');
    let frame;
    container.onscroll = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
            setLatestCourseDot(findNearestLatestCourseIndex(container, cards));
        });
    };
    setLatestCourseDot(findNearestLatestCourseIndex(container, cards));
}

function setLatestCourseDot(index) {
    const container = document.getElementById('latest-videos');
    if (container) container.dataset.activeCourseIndex = String(index);
    document.querySelectorAll('#latestVideosDots .course-carousel-dot').forEach((dot, dotIndex) => {
        const active = dotIndex === index;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
}

window.scrollLatestCourseTo = function (index) {
    const container = document.getElementById('latest-videos');
    if (!container) return;
    const cards = Array.from(container.querySelectorAll('.course-card, .video-card'));
    const target = Math.max(0, Math.min(cards.length - 1, Number(index) || 0));
    const card = cards[target];
    if (!card) return;
    setLatestCourseDot(target);
    const cardRect = card.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const cardCenter = cardRect.left + (cardRect.width / 2);
    const containerCenter = containerRect.left + (container.clientWidth / 2);
    container.scrollBy({ left: cardCenter - containerCenter, behavior: 'smooth' });
};

// ==========================================
// COURSES LIBRARY PAGE (courses.html)
// ==========================================
let _coursesLibraryData = [];
let _coursesLibraryTeacherFilter = 'all';

function renderCoursesLibrary() {
    const grid = document.getElementById('coursesGrid');
    if (!grid) return; // not on courses page

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const studentGrade = getCatalogueGrade(currentUser);

    const visibleCourses = (courses || []).filter(course => {
        if (course.hidden) return false;
        if (!isAudienceVisibleToUser(course, currentUser)) return false;
        if (!['university', 'professional'].includes(course.audienceType) && studentGrade && course.grades && course.grades.length > 0) {
            return course.grades.includes(studentGrade);
        }
        return true;
    }).map(course => ({ ...course, _isStandaloneVideo: false }));
    const visibleStandaloneVideos = (videos || []).filter(video => {
        if (video.courseId || video.hidden === true || video.hidden === 'true') return false;
        if (!isAudienceVisibleToUser(video, currentUser)) return false;
        if (!['university', 'professional'].includes(video.audienceType) && studentGrade && video.grades && video.grades.length > 0) {
            return video.grades.includes(studentGrade);
        }
        return true;
    }).map(video => ({ ...video, _isStandaloneVideo: true }));
    _coursesLibraryData = [...visibleCourses, ...visibleStandaloneVideos];

    // Build teacher filter chips
    _buildTeacherChips();
    applyCoursesFilter();
}

function _buildTeacherChips() {
    const chipsContainer = document.getElementById('teacherChips');
    if (!chipsContainer) return;

    const seenTeachers = new Map();
    _coursesLibraryData.forEach(item => {
        const teacherId = String(item.teacherId || '');
        if (teacherId && !seenTeachers.has(teacherId)) {
            seenTeachers.set(teacherId, {
                id: teacherId,
                name: item.teacherName || (teachers.find(teacher => String(teacher._id) === teacherId)?.name) || 'معلم',
                image: item.teacherImage || (teachers.find(teacher => String(teacher._id) === teacherId)?.imagePath) || ''
            });
        }
    });

    // Keep "الكل" chip and inject teacher chips
    const allChipHTML = `<button class="filter-chip active" data-teacher-id="all" onclick="filterByTeacher('all', this)"><i class="fas fa-border-all"></i> الكل</button>`;
    const teacherChipsHTML = [...seenTeachers.values()].map(t => {
        const img = t.image ? `<img src="${resolveImg(t.image)}" onerror="this.style.display='none'">` : '';
        return `<button class="filter-chip" data-teacher-id="${escapeCardHtml(t.id)}" onclick="filterByTeacher('${escapeCardHtml(t.id)}', this)">${img} ${escapeCardHtml(t.name)}</button>`;
    }).join('');

    chipsContainer.innerHTML = allChipHTML + teacherChipsHTML;
}

function filterByTeacher(teacherId, btn) {
    _coursesLibraryTeacherFilter = teacherId;
    document.querySelectorAll('#teacherChips .filter-chip').forEach(c => c.classList.remove('active'));
    if (btn) btn.classList.add('active');
    applyCoursesFilter();
}

function applyCoursesFilter() {
    const grid = document.getElementById('coursesGrid');
    const resultsInfo = document.getElementById('coursesResultsInfo');
    const searchInput = document.getElementById('coursesSearchInput');
    if (!grid) return;

    const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const enrolledCourseIds = currentUser ? (currentUser.subscribedCourses || []).map(e => String(e.courseId || e._id || '')).filter(Boolean) : [];
    const enrolledVideoIds = currentUser ? (currentUser.subscribedVideos || []).map(entry => String(
        typeof entry === 'string' ? entry : (entry.videoId?._id || entry.videoId || entry._id || '')
    )).filter(Boolean) : [];
    const isAdmin = currentUser && (currentUser.role === 'admin' || currentUser.isAdmin === true);

    let filtered = _coursesLibraryData;

    // Filter by teacher
    if (_coursesLibraryTeacherFilter !== 'all') {
        filtered = filtered.filter(item => String(item.teacherId || '') === _coursesLibraryTeacherFilter);
    }

    // Filter by search
    if (searchTerm) {
        filtered = filtered.filter(item =>
            (item.title || '').toLowerCase().includes(searchTerm) ||
            (item.teacherName || '').toLowerCase().includes(searchTerm) ||
            (item.description || '').toLowerCase().includes(searchTerm)
        );
    }

    if (resultsInfo) {
        resultsInfo.innerHTML = filtered.length > 0
            ? `عدد الكورسات والمحاضرات: <span>${filtered.length}</span>`
            : '&nbsp;';
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="courses-empty"><i class="fas fa-search"></i><h3>لا توجد نتائج</h3><p>جرب البحث بكلمة مختلفة أو غيّر الفلتر</p></div>`;
        return;
    }

    grid.innerHTML = filtered.map(item => {
        if (item._isStandaloneVideo) {
            const videoId = String(item._id);
            const isSubscribed = enrolledVideoIds.includes(videoId);
            const isFreeOpen = item.isFreeOpen === true || (item.isFreeOpen == null && item.requiresCode !== true && (item.price == null || Number(item.price) === 0));
            const priceLabelText = isFreeOpen ? 'مجاني' : (item.price > 0 ? `${item.price} جنية` : 'مجاني بكود');
            const priceBadgeClass = isFreeOpen ? 'course-price-badge-overlay free' : 'course-price-badge-overlay';
            const teacherName = item.teacherName || (teachers.find(teacher => String(teacher._id) === String(item.teacherId))?.name) || '';
            const teacherImage = item.teacherImage || (teachers.find(teacher => String(teacher._id) === String(item.teacherId))?.imagePath) || '';
            const teacherBadge = teacherName ? `<div class="course-card-teacher">${teacherImage ? `<img src="${resolveImg(teacherImage)}" alt="" onerror="this.style.display='none'">` : '<i class="fas fa-chalkboard-teacher"></i>'}<span>${escapeCardHtml(teacherName)}</span></div>` : '';
            const viewCountMeta = `<span class="course-content-count"><i class="fas fa-eye"></i> ${Math.max(0, Number(item.viewCount) || 0).toLocaleString('ar-EG')} مشاهدة</span>`;
            const cardDate = formatCardDate(item.startDate || item.createdAt);
            const details = String(item.description || '').trim();
            const actionLabel = isSubscribed ? 'مشاهدة المحاضرة' : isFreeOpen ? 'الاشتراك مجاناً' : 'الاشتراك في المحاضرة';
            return `
            <div class="course-card course-card-featured" onclick="watchVideo('${videoId}')">
                <div class="course-thumb-wrap">
                    <span class="${priceBadgeClass}">${priceLabelText}</span>
                    <img src="${resolveImg(item.imagePath || item.image) || 'imges/st.jpg'}" class="course-thumb" alt="${escapeCardHtml(item.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                </div>
                <div class="course-body">
                    <div class="course-grade-row">${cardAudienceMarkup(item)}</div>
                    <h3 class="course-title">${escapeCardHtml(item.title)}</h3>
                    ${teacherBadge}
                    ${details ? `<p class="course-description">${escapeCardHtml(details)}</p>` : ''}
                    <div class="course-info-row">
                        <span class="course-content-count"><i class="fas fa-play-circle"></i> محاضرة منفصلة</span>
                        ${viewCountMeta}
                        ${cardDate ? `<span class="course-date"><i class="far fa-calendar-alt"></i> ${cardDate}</span>` : ''}
                    </div>
                    <div class="course-price course-price-prominent">${priceLabelText}</div>
                    <div class="course-btns"><a href="javascript:watchVideo('${videoId}')" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()"><i class="fas fa-play"></i> ${actionLabel}</a></div>
                </div>
            </div>`;
        }

        const course = item;
        const courseId = String(course._id);
        const isSubscribed = enrolledCourseIds.includes(courseId);
        const isFreeOpen = course.isFreeOpen === true || (course.isFreeOpen == null && course.requiresCode !== true && (course.price == null || Number(course.price) === 0));
        const destUrl = `course-view?id=${courseId}`;
        const subscribeUrl = isSubscribed ? destUrl : `course-view?id=${courseId}&activate=1`;

        const priceLabelText = isFreeOpen ? 'مجاني' : (course.price > 0 ? `${course.price} جنية` : 'مجاني بكود');
        const priceBadgeClass = isFreeOpen ? 'course-price-badge-overlay free' : 'course-price-badge-overlay';

        const tName = course.teacherName || (teachers.find(t => t._id === course.teacherId)?.name) || '';
        const tImg = course.teacherImage || (teachers.find(t => t._id === course.teacherId)?.imagePath) || '';
        const teacherBadge = tName ? `<div class="course-card-teacher">${tImg ? `<img src="${resolveImg(tImg)}" alt="" onerror="this.style.display='none'">` : '<i class="fas fa-chalkboard-teacher"></i>'}<span>${escapeCardHtml(tName)}</span></div>` : '';
        const lecturesMeta = course.videoCount ? `<span class="course-content-count"><i class="fas fa-video"></i> ${course.videoCount} محاضرة</span>` : '';
        const subscriberCountMeta = `<span class="course-content-count"><i class="fas fa-users"></i> ${Math.max(0, Number(course.subscriberCount) || 0).toLocaleString('ar-EG')} مشترك</span>`;
        const cardDate = formatCardDate(course.createdAt);
        const details = String(course.description || '').trim();

        let actionBtn;
        if (isFreeOpen || isSubscribed || isAdmin) {
            actionBtn = `<a href="${destUrl}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()"><i class="fas fa-play"></i> الدخول للكورس</a>`;
        } else {
            actionBtn = `<a href="${subscribeUrl}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">الاشتراك في الكورس</a>`;
        }

        return `
        <div class="course-card course-card-featured" onclick="location.href='${destUrl}'">
            <div class="course-thumb-wrap">
                <span class="${priceBadgeClass}">${priceLabelText}</span>
                <img src="${resolveImg(course.imagePath || course.image) || 'imges/st.jpg'}" class="course-thumb" alt="${escapeCardHtml(course.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
            </div>
            <div class="course-body">
                <div class="course-grade-row">${cardAudienceMarkup(course)}</div>
                <h3 class="course-title">${escapeCardHtml(course.title)}</h3>
                ${teacherBadge}
                ${details ? `<p class="course-description">${escapeCardHtml(details)}</p>` : ''}
                <div class="course-info-row">
                    ${lecturesMeta}
                    ${subscriberCountMeta}
                    ${cardDate ? `<span class="course-date"><i class="far fa-calendar-alt"></i> ${cardDate}</span>` : ''}
                </div>
                <div class="course-price course-price-prominent">${priceLabelText}</div>
                <div class="course-btns">${actionBtn}</div>
            </div>
        </div>`;
    }).join('');
}

async function watchVideo(videoId) {

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser) {

        alert('يرجى تسجيل الدخول أولاً');

        window.location.href = 'login';

        return;

    }

    // Free lectures require a one-click subscription too, so the teacher can
    // see every enrolled student in the watcher list.
    let videoObj = (window._allVideos || []).find(v => String(v._id) === String(videoId));
    if (!videoObj) {
        try {
            const catalogueRes = await fetch(`${API_URL}/api/videos`, { credentials: 'same-origin' });
            const catalogue = catalogueRes.ok ? await catalogueRes.json() : [];
            if (Array.isArray(catalogue)) {
                window._allVideos = catalogue;
                videoObj = catalogue.find(video => String(video._id) === String(videoId));
            }
        } catch (err) {
            console.warn('Could not load video details before activation:', err);
        }
    }
    const isSubscribed = (currentUser.subscribedVideos || []).some(entry =>
        String(typeof entry === 'object' ? (entry.videoId?._id || entry.videoId || entry._id || '') : entry) === String(videoId)
    );

    const isAdmin = currentUser.role === 'admin' || currentUser.phone === '01556448880' || currentUser.phone === '01234567890';

    const enrolledCourseIds = (currentUser.subscribedCourses || []).map(entry =>
        String(typeof entry === 'string' ? entry : (entry.courseId || entry._id || ''))
    );
    if (videoObj?.courseId) {
        if (!isAdmin && !enrolledCourseIds.includes(String(videoObj.courseId))) {
            window.location.href = `course-view?id=${encodeURIComponent(videoObj.courseId)}&activate=1`;
            return;
        }
        if (!isAdmin) {
            window.location.href = `watch?videoId=${encodeURIComponent(videoId)}&code=ALREADY_SUBSCRIBED`;
            return;
        }
    }

    if (isSubscribed || isAdmin) {

        window.location.href = `watch?videoId=${videoId}&code=ALREADY_SUBSCRIBED`;

        return;

    }

    const mayBeFree = videoObj && (videoObj.price === null || videoObj.price === undefined || Number(videoObj.price) === 0);
    if (mayBeFree) {
        try {
            const freeRes = await fetch(`${API_URL}/api/users/${currentUser._id}/subscribe-free`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ videoId })
            });
            const freeData = await freeRes.json();
            if (freeRes.ok && freeData.success) {
                currentUser.subscribedVideos = currentUser.subscribedVideos || [];
                if (!currentUser.subscribedVideos.includes(videoId)) currentUser.subscribedVideos.push(videoId);
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                await Swal.fire({ title: 'تم الاشتراك بنجاح!', text: 'تمت إضافة المحاضرة إلى حسابك ويمكنك مشاهدتها الآن.', icon: 'success', confirmButtonText: 'ابدأ المشاهدة', confirmButtonColor: '#2ca772' });
                window.location.href = `watch?videoId=${videoId}&code=ALREADY_SUBSCRIBED`;
                return;
            }
            if (!freeData.requiresCode) {
                await Swal.fire({ title: 'تعذّر الاشتراك', text: freeData.message || 'حدث خطأ أثناء الاشتراك المجاني.', icon: 'error' });
                return;
            }
        } catch (err) {
            console.error('Free subscription error:', err);
            await Swal.fire({ title: 'تعذّر الاتصال', text: 'تعذّر تسجيل الاشتراك المجاني الآن.', icon: 'error' });
            return;
        }
    }

    // Double check on backend for device compatibility / sync

    try {

        const res = await fetch(`${API_URL}/api/codes/verify`, {

            method: 'POST',

            headers: { 'Content-Type': 'application/json' },

            body: JSON.stringify({ codeStr: null, videoId, studentId: currentUser._id })

        });

        const data = await res.json();

        if (data.success && data.alreadySubscribed) {

            currentUser.subscribedVideos = currentUser.subscribedVideos || [];

            if (!currentUser.subscribedVideos.includes(videoId)) {

                currentUser.subscribedVideos.push(videoId);

                localStorage.setItem('currentUser', JSON.stringify(currentUser));

            }

            window.location.href = `watch?videoId=${videoId}&code=ALREADY_SUBSCRIBED`;

            return;

        }

    } catch (e) {

        // Continue fallback flow

    }

    const activationChoice = await Swal.fire({

        title: 'تفعيل المحاضرة',

        text: 'أدخل كود التفعيل للاشتراك في هذه المحاضرة وتفعيلها في بروفايلك:',

        input: 'text',

        inputPlaceholder: 'أدخل الكود هنا',

        icon: 'info',

        showCancelButton: true,

        confirmButtonText: 'تفعيل الآن',

        cancelButtonText: 'إلغاء',

        confirmButtonColor: '#2ca772',

        cancelButtonColor: '#e74c3c',

        inputValidator: (value) => {

            if (!value) return 'يرجى إدخال الكود!';

        }

    });

    const code = activationChoice.value;
    if (!activationChoice.isConfirmed || !code) return;

    Swal.fire({

        title: 'جاري التحقق...',

        text: 'يرجى الانتظار بينما نتحقق من الكود',

        allowOutsideClick: false,

        didOpen: () => { Swal.showLoading(); }

    });

    fetch(`${API_URL}/api/codes/verify`, {

        method: 'POST',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ codeStr: code.trim().toUpperCase(), videoId, studentId: currentUser._id })

    })

        .then(res => res.json())

        .then(data => {

            if (data.success) {

                currentUser.subscribedVideos = currentUser.subscribedVideos || [];

                if (!currentUser.subscribedVideos.includes(videoId)) {

                    currentUser.subscribedVideos.push(videoId);

                    localStorage.setItem('currentUser', JSON.stringify(currentUser));

                }

                Swal.fire({

                    title: 'عملية ناجحة!',

                    text: '🎉 تم الاشتراك في المحاضرة بنجاح وتم تفعيلها في بروفايلك!',

                    icon: 'success',

                    confirmButtonText: 'ابدأ المشاهدة',

                    confirmButtonColor: '#2ca772'

                }).then(() => {

                    const codeParam = data.code ? data.code.code : 'ALREADY_SUBSCRIBED';

                    window.location.href = `watch?videoId=${videoId}&code=${codeParam}`;

                });

            } else {

                Swal.fire({

                    title: 'خطأ في الكود',

                    text: data.message,

                    icon: 'error',

                    confirmButtonText: 'حسناً',

                    confirmButtonColor: '#e74c3c'

                });

            }

        })

        .catch(err => {

            console.error(err);

            Swal.fire({

                title: 'خطأ في الاتصال',

                text: 'حدث خطأ في الاتصال بالسيرفر. يرجى المحاولة لاحقاً',

                icon: 'warning',

                confirmButtonText: 'حسناً',

                confirmButtonColor: '#e74c3c'

            });

        });

}

window.subscribeVideo = function (videoId) {
    return watchVideo(videoId);
};

