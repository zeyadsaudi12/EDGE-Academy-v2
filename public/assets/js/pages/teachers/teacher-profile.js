(() => {
    const apiUrl = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
    const teacherId = new URLSearchParams(window.location.search).get('id');
    let teacherCourses = [];
    let teacherStandaloneVideos = [];
    let activeGrade = 'all';
    let studentGrade = '';
    let isFollowing = false;
    let followerCount = 0;

    const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[char]);
    const imageUrl = value => value && String(value).startsWith('/uploads/') ? apiUrl + value : (value || 'imges/st.jpg');
    const isForGrade = (item, grade) => {
        if (!grade || grade.toLowerCase() === 'all' || grade === 'الكل') return true;
        if (!Array.isArray(item.grades) || !item.grades.length) return true;
        return item.grades.some(g => String(g).trim().toLowerCase() === String(grade).trim().toLowerCase());
    };
    const contentAudience = (item, teacher) => teacher?.providerType === 'professor' ? 'university'
        : teacher?.providerType === 'company' ? 'professional' : (item.audienceType || 'school');
    const studentCanSeeContent = (item, teacher, user) => {
        if (user?.role !== 'student') return true;
        const audience = contentAudience(item, teacher);
        if (user.educationType === 'university') {
            if (!['university', 'professional'].includes(audience)) return false;
            return !item.university || String(item.university).trim().toLocaleLowerCase() === String(user.university || '').trim().toLocaleLowerCase();
        }
        if (audience !== 'school') return false;
        return !Array.isArray(item.grades) || !item.grades.length || item.grades.includes(user.grade);
    };

    function showError(message) {
        document.getElementById('tpHeroContainer').innerHTML = `<div class="tp-hero-details"><h1 class="tp-teacher-name">تعذّر تحميل صفحة المدرس</h1><p class="tp-bio-text">${escapeHtml(message)}</p><a class="cv-play-btn" href="teachers">العودة إلى المعلمين</a></div>`;
        document.getElementById('tpCoursesGrid').innerHTML = `<div class="tp-empty-box"><i class="fas fa-triangle-exclamation"></i><h3>تعذّر تحميل الكورسات</h3><p>${escapeHtml(message)}</p><button class="tp-chip active" onclick="location.reload()">إعادة المحاولة</button></div>`;
    }

    function renderCourses() {
        const grid = document.getElementById('tpCoursesGrid');
        const search = document.getElementById('tpSearchInput').value.trim().toLowerCase();
        const user = (() => { try { return JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch (_) { return null; } })();
        const enrolledCourseIds = new Set((user?.subscribedCourses || []).map(entry => String(entry.courseId || entry._id || entry)));
        const isAdmin = user?.role === 'admin' || user?.isAdmin === true;
        const filteredCourses = teacherCourses.filter(course => studentCanSeeContent(course, window.currentProfileTeacher, user) && isForGrade(course, activeGrade) && (!search || `${course.title || ''} ${course.description || ''}`.toLowerCase().includes(search)));
        const filteredVideos = teacherStandaloneVideos.filter(video => studentCanSeeContent(video, window.currentProfileTeacher, user) && isForGrade(video, activeGrade) && (!search || `${video.title || ''}`.toLowerCase().includes(search)));
        document.getElementById('tpCoursesCountText').textContent = `${filteredCourses.length + filteredVideos.length} محتوى`;
        if (!filteredCourses.length && !filteredVideos.length) {
            grid.innerHTML = '<div class="tp-empty-box"><i class="fas fa-folder-open"></i><h3>لا توجد كورسات متاحة حاليًا</h3><p>جرّب تغيير المرحلة أو البحث باسم مختلف.</p></div>';
            return;
        }
        const courseCards = filteredCourses.map(course => {
            const isFreeOpen = course.isFreeOpen === true || course.price == null || (Number(course.price) === 0 && course.requiresCode !== true);
            const price = isFreeOpen ? 'مجاني' : (Number(course.price) > 0 ? `${course.price} جنيه` : 'مجاني بكود');
            const hasAccess = isFreeOpen || enrolledCourseIds.has(String(course._id)) || isAdmin;
            const lectures = Number(course.videoCount) || 0;
            return `<article class="course-card course-card-featured" style="cursor:pointer;" onclick="location.href='course-view?id=${encodeURIComponent(course._id)}'">
                <div class="course-thumb-wrap"><span class="course-kind-badge">كورس</span><span class="course-price-badge-overlay">${price}</span><img src="${escapeHtml(imageUrl(course.imagePath))}" class="course-thumb" alt="${escapeHtml(course.title)}" onerror="this.onerror=null;this.src='imges/st.jpg'"></div>
                <div class="course-body"><h3 class="course-title">${escapeHtml(course.title)}</h3><p class="course-description">${escapeHtml(course.description || 'كورس تعليمي شامل')}</p><div class="course-info-row"><span class="course-content-count">${lectures} محاضرة</span></div><div class="course-btns"><a class="edge-button ${hasAccess ? 'edge-button--secondary btn-enter' : 'edge-button--primary btn-join'}" href="course-view?id=${encodeURIComponent(course._id)}${hasAccess ? '' : '&activate=1'}" onclick="event.stopPropagation()">${hasAccess ? 'الدخول للكورس' : 'الاشتراك في الكورس'}</a></div></div>
            </article>`;
        }).join('');
        const videoCards = filteredVideos.map(video => {
            const price = video.price === null || video.price === undefined ? 'مجاني' : (Number(video.price) > 0 ? `${video.price} جنيه` : 'الاشتراك بكود');
            const user = (() => { try { return JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch (_) { return null; } })();
            const subscribed = user && (user.subscribedVideos || []).map(String).includes(String(video._id));
            return `<article class="course-card course-card-featured"><div class="course-thumb-wrap"><span class="course-kind-badge">محاضرة</span><span class="course-price-badge-overlay">${price}</span><img src="${escapeHtml(imageUrl(video.imagePath))}" class="course-thumb" alt="${escapeHtml(video.title)}" onerror="this.onerror=null;this.src='imges/st.jpg'"></div><div class="course-body"><h3 class="course-title">${escapeHtml(video.title)}</h3><div class="course-info-row"><span class="course-content-count">محاضرة منفصلة</span></div><div class="course-btns"><a class="edge-button edge-button--secondary btn-enter" href="javascript:watchVideo('${video._id}')">${subscribed ? 'مشاهدة المحاضرة' : 'الاشتراك في المحاضرة'}</a></div></div></article>`;
        }).join('');
        grid.innerHTML = courseCards + videoCards;
    }

    window.filterTeacherGrade = (grade, button) => {
        activeGrade = grade;
        document.querySelectorAll('#tpGradeChips .tp-chip').forEach(chip => chip.classList.remove('active'));
        if (button) button.classList.add('active');
        renderCourses();
    };
    window.applyTeacherFilter = renderCourses;

    window.toggleFollowTeacher = async () => {
        const currentUser = (() => { try { return JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch (_) { return null; } })();
        if (!currentUser) {
            alert('يجب تسجيل الدخول أولاً لمتابعة المعلم');
            window.location.href = 'login';
            return;
        }
        try {
            const res = await fetch(`${apiUrl}/api/users/${currentUser._id}/follow`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ teacherId })
            });
            const data = await res.json();
            if (data.success) {
                isFollowing = data.isFollowing;
                currentUser.followedTeachers = data.followedTeachers;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                const btn = document.getElementById('tpFollowBtn');
                const countEl = document.getElementById('tpFollowersCount');
                if (btn) {
                    btn.classList.toggle('following', isFollowing);
                    btn.innerHTML = `<i class="fas ${isFollowing ? 'fa-user-check' : 'fa-user-plus'}"></i> <span id="tpFollowBtnText">${isFollowing ? 'إلغاء المتابعة' : 'متابعة المعلم'}</span>`;
                }
                if (countEl) {
                    followerCount = Math.max(0, followerCount + (isFollowing ? 1 : -1));
                    countEl.textContent = followerCount;
                }
            }
        } catch (err) {
            console.error('Follow error:', err);
        }
    };

    async function loadTeacherProfile() {
        if (!teacherId || !/^[a-f\d]{24}$/i.test(teacherId)) return showError('رابط المدرس غير صالح.');
        try {
            const [teacherResponse, coursesResponse, videosResponse] = await Promise.all([
                fetch(`${apiUrl}/api/teachers/${encodeURIComponent(teacherId)}`),
                fetch(`${apiUrl}/api/courses`),
                fetch(`${apiUrl}/api/videos`)
            ]);
            const teacherData = await teacherResponse.json();
            const coursesData = await coursesResponse.json();
            const videosData = await videosResponse.json();
            if (!teacherResponse.ok) throw new Error(teacherData.message || 'المدرس غير موجود.');
            if (!coursesResponse.ok || !Array.isArray(coursesData)) throw new Error(coursesData.message || 'تعذّر تحميل الكورسات.');
            if (!videosResponse.ok || !Array.isArray(videosData)) throw new Error(videosData.message || 'تعذّر تحميل المحاضرات.');
            
            const teacher = teacherData;
            window.currentProfileTeacher = teacher;
            const currentUser = (() => { try { return JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch (_) { return null; } })();
            const isStudent = currentUser && currentUser.role === 'student';
            const isTeacher = currentUser && currentUser.role === 'teacher';
            const isAdmin = currentUser && currentUser.role === 'admin';
            const isThisTeacher = isTeacher && String(currentUser.teacherId) === String(teacherId);

            if (isStudent) {
                const providerType = ['teacher', 'professor', 'company'].includes(teacher.providerType) ? teacher.providerType : 'teacher';
                const providerMatches = currentUser.educationType === 'university'
                    ? ['professor', 'company'].includes(providerType)
                    : providerType === 'teacher';
                if (!providerMatches) {
                    return showError(currentUser.educationType === 'university'
                        ? 'هذه الصفحة مخصصة لطلاب المدارس.'
                        : 'هذه الصفحة مخصصة للطلاب الجامعيين.');
                }
            }

            // Fetch follower count
            try {
                const fcRes = await fetch(`${apiUrl}/api/teachers/follower-counts`);
                if (fcRes.ok) {
                    const counts = await fcRes.json();
                    followerCount = counts[teacherId] || 0;
                }
            } catch (_) {}

            if (isStudent && Array.isArray(currentUser.followedTeachers)) {
                isFollowing = currentUser.followedTeachers.map(String).includes(String(teacherId));
            }

            // Only actual students get restricted to their grade by default
            studentGrade = isStudent && currentUser.educationType !== 'university' && currentUser.grade && currentUser.grade !== 'All' && currentUser.grade !== 'الكل'
                ? String(currentUser.grade).trim()
                : '';

            // Store all courses and videos for this teacher
            teacherCourses = coursesData.filter(course => String(course.teacherId) === String(teacherId) && !course.hidden && studentCanSeeContent(course, teacher, currentUser));
            teacherStandaloneVideos = videosData.filter(video => String(video.teacherId) === String(teacherId) && !video.courseId && !video.hidden && studentCanSeeContent(video, teacher, currentUser));

            document.title = `${teacher.name} | EDGE Academy`;
            document.getElementById('tpBreadcrumbName').textContent = teacher.name || 'بروفايل المدرس';

            // Build hero action buttons based on user role
            let actionButtonsHtml = '';
            if (isThisTeacher) {
                actionButtonsHtml = `<a href="teacher-dashboard" class="tp-action-btn"><i class="fas fa-chart-line"></i> لوحة متابعة طلابك</a>`;
            } else if (isAdmin) {
                actionButtonsHtml = `
                    <a href="teacher-dashboard?teacherId=${encodeURIComponent(teacherId)}" class="tp-action-btn"><i class="fas fa-chart-line"></i> لوحة المعلم</a>
                    <a href="admin" class="tp-action-btn tp-action-outline"><i class="fas fa-edit"></i> لوحة الإدارة</a>
                `;
            } else {
                // Students and visitors see the follow button
                actionButtonsHtml = `
                    <button id="tpFollowBtn" class="tp-follow-btn ${isFollowing ? 'following' : ''}" onclick="toggleFollowTeacher()">
                        <i class="fas ${isFollowing ? 'fa-user-check' : 'fa-user-plus'}"></i>
                        <span id="tpFollowBtnText">${isFollowing ? 'إلغاء المتابعة' : 'متابعة المعلم'}</span>
                    </button>
                `;
            }

            document.getElementById('tpHeroContainer').innerHTML = `
                <div class="tp-avatar-box">
                    <img class="tp-avatar-img" src="${escapeHtml(imageUrl(teacher.imagePath || 'imges/man.webp'))}" alt="${escapeHtml(teacher.name)}" onerror="this.onerror=null;this.src='imges/man.webp'">
                    <span class="tp-avatar-badge"><i class="fas fa-check"></i></span>
                </div>
                <div class="tp-hero-details">
                    <span class="tp-subject-tag"><i class="fas fa-book"></i> ${escapeHtml(teacher.subjectAr || 'مدرس')}</span>
                    <h1 class="tp-teacher-name">${escapeHtml(teacher.name)}</h1>
                    <p class="tp-bio-text">${escapeHtml(teacher.bio || 'مدرس متميز على منصة EDGE Academy.')}</p>
                    <div class="tp-stats-row">
                        <div class="tp-stat-pill"><i class="fas fa-layer-group"></i><strong>${teacherCourses.length + teacherStandaloneVideos.length}</strong> محتوى متاح</div>
                        <div class="tp-stat-pill"><i class="fas fa-users"></i><strong id="tpFollowersCount">${followerCount}</strong> متابع</div>
                        ${Number(teacher.rating) > 0 ? `<div class="tp-stat-pill"><i class="fas fa-star"></i><strong>${escapeHtml(teacher.rating)}</strong> تقييم المعلم</div>` : ''}
                    </div>
                    <div class="tp-hero-actions">
                        ${actionButtonsHtml}
                        <a class="tp-action-btn tp-action-outline" href="#tpCoursesGrid"><i class="fas fa-layer-group" aria-hidden="true"></i> تصفح الكورسات</a>
                    </div>
                </div>
            `;

            const grades = [...new Set([...teacherCourses, ...teacherStandaloneVideos].flatMap(item => Array.isArray(item.grades) ? item.grades : []).filter(Boolean))];
            const chips = document.getElementById('tpGradeChips');

            // إذا كان المستخدم طالب ومسجل في مرحلة معينة، يظهر له زِر مرحلته فقط ولا تظهر له باقي الصفوف
            if (studentGrade) {
                activeGrade = studentGrade;
                chips.innerHTML = `<button class="tp-chip active" data-grade="${escapeHtml(studentGrade)}"><i class="fas fa-graduation-cap"></i> مرحلتك: ${escapeHtml(studentGrade)}</button>`;
            } else {
                // للزوار والمدرسين والأدمن: تظهر جميع المراحل لتصفحها
                activeGrade = 'all';
                let chipsHtml = `<button class="tp-chip active" data-grade="all" onclick="filterTeacherGrade('all', this)"><i class="fas fa-border-all"></i> جميع المراحل</button>`;
                grades.forEach(grade => {
                    chipsHtml += `<button class="tp-chip" data-grade="${escapeHtml(grade)}" onclick="filterTeacherGrade(this.dataset.grade, this)">${escapeHtml(grade)}</button>`;
                });
                chips.innerHTML = chipsHtml;
            }
            renderCourses();
        } catch (error) {
            console.error('Teacher profile load error:', error);
            showError(error.message || 'تعذّر الاتصال بالخادم.');
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadTeacherProfile);
    } else {
        loadTeacherProfile();
    }
})();
