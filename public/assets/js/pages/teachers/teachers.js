document.addEventListener('DOMContentLoaded', async () => {
            const API_URL = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
            const urlParams = new URLSearchParams(window.location.search);
            const teacherId = urlParams.get('teacherId');
            const targetId = urlParams.get('id') || teacherId;
            if (targetId) {
                window.location.replace('teacher-profile?id=' + encodeURIComponent(targetId));
                return;
            }
            
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const studentGrade = currentUser?.role === 'student' && currentUser.educationType !== 'university' ? currentUser.grade : null;

            let isFollowing = false;

            // ─── السيناريو الأول: إذا فتحت الصفحة العامة (تصفح جميع المعلمين) ───
            if (!teacherId) {
                // إخفاء الشريط الجانبي الفردي
                const sidebar = document.querySelector('.royal-sidebar');
                if (sidebar) sidebar.style.display = 'none';

                // جعل الحاوية تفرش الصفحة بالكامل (عرض 100%) لحل مشكلة التكدس الجانبي
                const wrapper = document.querySelector('.royal-wrapper');
                if (wrapper) wrapper.style.display = 'block';

                const content = document.querySelector('.royal-content');
                if (content) {
                    content.classList.add('teachers-directory-shell');
                    content.style.width = '100%';
                    content.innerHTML = `
                        <div class="glass-section-title">
                            <h3><i class="fas fa-users"></i> جميع معلمي منصة EDGE Academy</h3>
                        </div>
                        <div class="teachers-grid" id="allTeachersGrid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 24px; margin-top: 20px;">
                            <p style="color: var(--gray); text-align: center; width: 100%;">جاري تحميل المعلمين...</p>
                        </div>
                    `;
                }

                try {
                    const res = await fetch(`${API_URL}/api/teachers`);
                    const teachers = await res.json();
                    const grid = document.getElementById('allTeachersGrid');

                    if (!teachers || teachers.length === 0) {
                        grid.innerHTML = `<p style="color: var(--gray); text-align: center; width: 100%;">لا يوجد معلمون مضافون حالياً.</p>`;
                        return;
                    }

                    function resolveTeacherImg(path) {
                        if (!path || /(?:^|\/)man\.webp(?:\?|$)/i.test(path)) return '/imges/teacher-placeholder.svg';
                        if (path.startsWith('http')) return path;
                        if (path.startsWith('/uploads/')) return API_URL + path;
                        if (path.startsWith('uploads/')) return API_URL + '/' + path;
                        return path;
                    }

                    function escapeTeacherHtml(value) {
                        return String(value ?? '').replace(/[&<>"']/g, char => ({
                            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
                        })[char]);
                    }

                    // رندر كروت جميع المعلمين بشكل شبكي منسق مع مسارات الصور الصحيحة
                    grid.innerHTML = teachers.map((teacher, index) => {
                        const profileUrl = `teacher-profile?id=${encodeURIComponent(teacher._id)}`;
                        const avatarUrl = escapeTeacherHtml(resolveTeacherImg(teacher.imagePath));
                        const teacherName = escapeTeacherHtml(teacher.name || 'مدرس EDGE');
                        const teacherSubject = escapeTeacherHtml(teacher.subjectAr || 'معلم');
                        return `
                            <a href="${escapeTeacherHtml(profileUrl)}" class="teacher-card teacher-directory-card" aria-label="عرض صفحة ${teacherName}">
                                <div class="teacher-avatar-container">
                                    <span class="teacher-card-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
                                    <div class="teacher-avatar">
                                        <img src="${avatarUrl}" alt="${teacherName}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='/imges/teacher-placeholder.svg'">
                                    </div>
                                </div>
                                <div class="teacher-card-meta">
                                    <div class="teacher-card-info">
                                        <h3 class="teacher-name">${teacherName}</h3>
                                        <span class="teacher-subject">${teacherSubject}</span>
                                    </div>
                                    <span class="teacher-directory-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg></span>
                                </div>
                            </a>
                        `;
                    }).join('');

                } catch (err) {
                    console.error(err);
                    const grid = document.getElementById('allTeachersGrid');
                    if (grid) grid.innerHTML = `<p style="color: red; text-align: center; width: 100%;">حدث خطأ في الاتصال بالخادم.</p>`;
                }
                return; // إيقاف تنفيذ السيناريو الفردي
            }

            // ─── السيناريو الثاني: إذا تم فتح الصفحة لمعلم محدد (الكود القديم يعمل كما هو) ───
            if (currentUser) {
                isFollowing = (currentUser.followedTeachers || []).includes(teacherId);
                updateFollowButton();
            }

            function updateFollowButton() {
                const btn = document.getElementById('followBtn');
                if (!btn) return;
                if (isFollowing) {
                    btn.textContent = 'إلغاء المتابعة';
                    btn.style.background = '#e63946'; 
                    btn.style.color = '#fff';
                } else {
                    btn.textContent = 'متابعة المعلم';
                    btn.style.background = 'var(--primary-red)';
                    btn.style.color = '#13201c';
                }
            }

            window.toggleFollow = async function() {
                if (!currentUser) { alert('يجب تسجيل الدخول أولاً لمتابعة المعلم'); window.location.href = 'login'; return; }
                try {
                    const res = await fetch(`${API_URL}/api/users/${currentUser._id}/follow`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ teacherId })
                    });
                    const data = await res.json();
                    if (data.success) {
                        isFollowing = data.isFollowing;
                        currentUser.followedTeachers = data.followedTeachers;
                        localStorage.setItem('currentUser', JSON.stringify(currentUser)); 
                        updateFollowButton();
                    }
                } catch (err) {
                    console.error(err);
                }
            };

            try {
                const teacherRes = await fetch(`${API_URL}/api/teachers`);
                const teachers = await teacherRes.json();
                const teacher = teachers.find(t => t._id === teacherId);

                if (!teacher) {
                    alert('المعلم غير موجود');
                    window.location.href = '/';
                    return;
                }

                document.getElementById('teacherAvatar').src = teacher.imagePath || 'imges/man.webp';
                document.getElementById('teacherName').textContent = teacher.name;
                document.getElementById('teacherSubject').textContent = teacher.subjectAr;
                document.getElementById('teacherBio').textContent = teacher.bio;

                const videoRes = await fetch(`${API_URL}/api/videos`);
                const allVideos = await videoRes.json();

                const filteredVideos = allVideos.filter(video => {
                    const matchTeacher = video.teacherId === teacherId;
                    const matchGrade = !studentGrade || !video.grades || video.grades.length === 0 || video.grades.includes(studentGrade);
                    return matchTeacher && matchGrade;
                });

                const container = document.getElementById('teacherVideos');
                if (filteredVideos.length === 0) {
                    container.innerHTML = `<p style="color: var(--gray); text-align: center; width: 100%; padding: 40px 0;">لا توجد محاضرات متاحة لمرحلتك الدراسية (${studentGrade || 'عام'}) مع هذا المعلم حالياً.</p>`;
                    return;
                }

                const enrolledCourseIds = new Set((currentUser?.subscribedCourses || []).map(entry =>
                    String(typeof entry === 'string' ? entry : (entry.courseId || entry._id || ''))
                ));
                container.innerHTML = filteredVideos.map(video => {
                    const isSubscribed = currentUser && (
                        (currentUser.subscribedVideos || []).some(entry => String(typeof entry === 'object' ? (entry.videoId?._id || entry.videoId || entry._id || '') : entry) === String(video._id)) ||
                        (video.courseId && enrolledCourseIds.has(String(video.courseId)))
                    );
                    const actionButtonHTML = isSubscribed
                        ? `<button class="edge-button edge-button--primary btn-join" onclick="watchVideo('${video._id}')" style="width:100%;">مشاهدة المحاضرة !</button>`
                        : `<button class="edge-button edge-button--secondary btn-enter" onclick="subscribeVideo('${video._id}')" style="width:100%;">اشترك الآن 💰</button>`;

                    return `
                        <div class="course-card" style="flex: 0 0 320px; box-sizing: border-box;">
                            <img src="${video.imagePath || 'imges/st.jpg'}" class="course-thumb" alt="${video.title}">
                            <div class="course-body">
                                <h3 class="course-title">${video.title}</h3>
                                <div class="course-price">${video.price || 0} ج.م</div>
                                <div class="course-btns">
                                    ${actionButtonHTML}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');

            } catch (err) {
                console.error(err);
            }
        });
