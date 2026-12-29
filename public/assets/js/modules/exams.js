/* EDGE Academy — Exam Results Dashboard Module (extracted from script.js) */

// ==========================================

// 14. Exam Results Dashboard

// ==========================================

let _studentExamResults = [];

async function loadStudentResults() {

    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) return;

    const subSel = document.getElementById('resSub');

    const teachSel = document.getElementById('resTeach');

    const tbody = document.getElementById('student-results-tbody');

    const wrapper = document.getElementById('student-results-table-wrapper');

    const emptyState = document.getElementById('student-results-empty');

    if (!tbody) return;

    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--gray);">جاري تحميل ورقة النتائج...</td></tr>';

    if (wrapper) wrapper.style.display = 'block';

    if (emptyState) emptyState.style.display = 'none';

    try {

        const res = await fetch(`${API_URL}/api/exams/student/${user._id}/results`);

        const d = await res.json();

        if (d.success && d.results.length > 0) {

            _studentExamResults = d.results;

            if (subSel && subSel.options.length <= 1) {

                subSel.innerHTML = '<option value="">كل المواد الدراسية</option>';

                const uniqueSubjects = [...new Set(d.results.map(r => r.subject).filter(Boolean))];

                uniqueSubjects.forEach(s => {
                    const opt = document.createElement('option');
                    opt.value = s;
                    opt.textContent = s;
                    subSel.appendChild(opt);
                });

            }

            if (teachSel && teachSel.options.length <= 1) {

                teachSel.innerHTML = '<option value="">كل المعلمين</option>';

                const uniqueTeachers = [...new Set(d.results.map(r => r.teacherName).filter(Boolean))];

                uniqueTeachers.forEach(t => {
                    const opt = document.createElement('option');
                    opt.value = t;
                    opt.textContent = t;
                    teachSel.appendChild(opt);
                });

            }

            filterStudentResults();

        } else {

            if (wrapper) wrapper.style.display = 'none';

            if (emptyState) {

                emptyState.style.display = 'block';

                emptyState.querySelector('p').textContent = 'لم تقم بإجراء أي امتحانات حتى الآن على المنصة';

            }

        }

    } catch (err) {

        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:red; padding:20px;">خطأ في استدعاء النتائج من الخادم</td></tr>';

    }

}

window.renderRecentExamsPreview = function(results) {
    const container = document.getElementById('recent-exams-preview-container');
    if (!container) return;

    if (!results || results.length === 0) {
        container.innerHTML = `
            <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:16px; padding:28px 20px; text-align:center;">
                <i class="fas fa-clipboard-list" style="font-size:2.2rem; color:var(--accent-gold); opacity:0.8; margin-bottom:12px; display:inline-block;"></i>
                <h4 style="margin:0 0 6px 0; font-weight:800; color:var(--text-dark);">لم تقم بإجراء أي امتحانات بعد</h4>
                <p style="margin:0 0 16px 0; font-size:0.88rem; opacity:0.75; color:var(--text-dark);">يمكنك البدء في خوض الامتحانات التفاعلية لقياس فهمك للدروس فوراً.</p>
                <a href="exams" style="display:inline-flex; align-items:center; gap:8px; padding:8px 20px; border-radius:999px; background:var(--accent-gold); color:#000; font-weight:800; text-decoration:none; font-size:0.88rem; margin:auto;">
                    <i class="fas fa-pen-to-square"></i> تصفح الامتحانات المتاحة
                </a>
            </div>
        `;
        return;
    }

    const recent = [...results].reverse().slice(0, 3);

    container.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
            ${recent.map(r => {
                const pct = Number(r.percentage || 0);
                let badgeBg = 'rgba(34, 197, 94, 0.15)';
                let badgeColor = '#22c55e';
                let statusText = 'ممتاز 🌟';
                if (pct < 50) {
                    badgeBg = 'rgba(239, 68, 68, 0.15)';
                    badgeColor = '#ef4444';
                    statusText = 'بحاجة لمراجعة ⚠️';
                } else if (pct < 65) {
                    badgeBg = 'rgba(249, 115, 22, 0.15)';
                    badgeColor = '#f97316';
                    statusText = 'مقبول';
                } else if (pct < 85) {
                    badgeBg = 'rgba(234, 179, 8, 0.15)';
                    badgeColor = '#eab308';
                    statusText = 'جيد جداً 👍';
                }

                const dateStr = r.submittedAt ? new Date(r.submittedAt).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric', year: 'numeric' }) : 'مؤخراً';

                return `
                    <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:18px; padding:18px 20px; display:flex; flex-direction:column; justify-content:space-between; gap:14px; transition:transform 0.2s ease, border-color 0.2s ease; box-shadow:0 4px 20px rgba(0,0,0,0.02);">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
                                <span style="font-size:0.78rem; font-weight:800; color:var(--accent-gold); background:rgba(221, 168, 82, 0.12); padding:3px 10px; border-radius:999px;">
                                    ${r.subject || 'مادة دراسية'}
                                </span>
                                <span style="font-size:0.75rem; color:var(--text-dark); opacity:0.6; font-weight:600;">
                                    <i class="far fa-clock"></i> ${dateStr}
                                </span>
                            </div>
                            <h4 style="margin:0 0 6px 0; font-size:1rem; font-weight:800; color:var(--text-dark); line-height:1.4;">
                                ${r.examTitle || 'امتحان إلكتروني'}
                            </h4>
                            <p style="margin:0; font-size:0.82rem; opacity:0.75; color:var(--text-dark);">
                                المعلم: ${r.teacherName || 'معلم المادة'}
                            </p>
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--glass-border); padding-top:12px; margin-top:2px;">
                            <div>
                                <span style="font-size:0.78rem; opacity:0.7; color:var(--text-dark); display:block;">الدرجة المستحقة:</span>
                                <b style="font-size:1.1rem; color:var(--text-dark); font-family:inherit;">${r.score} <span style="font-size:0.82rem; opacity:0.6;">من ${r.totalMarks}</span></b>
                            </div>
                            <div style="text-align:left;">
                                <span style="display:inline-block; font-size:0.85rem; font-weight:800; padding:4px 12px; border-radius:8px; background:${badgeBg}; color:${badgeColor};">
                                    ${pct}% · ${statusText}
                                </span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
};

window.filterStudentResults = function () {

    const sub = document.getElementById('resSub').value;

    const teach = document.getElementById('resTeach').value;

    const tbody = document.getElementById('student-results-tbody');

    const wrapper = document.getElementById('student-results-table-wrapper');

    const emptyState = document.getElementById('student-results-empty');

    if (!tbody) return;

    let filtered = [..._studentExamResults];

    if (sub) filtered = filtered.filter(r => r.subject === sub);

    if (teach) filtered = filtered.filter(r => r.teacherName === teach);

    if (filtered.length === 0) {

        if (wrapper) wrapper.style.display = 'none';

        if (emptyState) {

            emptyState.style.display = 'block';

            emptyState.querySelector('p').textContent = 'لا توجد نتائج مطابقة للمادة أو المدرس المختارين';

        }

        return;

    }

    if (wrapper) wrapper.style.display = 'block';

    if (emptyState) emptyState.style.display = 'none';

    tbody.innerHTML = filtered.map(r => {

        const statusText = r.isGraded ? 'تم التصحيح ✓' : '⏳ قيد مراجعة المقالي';

        const statusColor = r.isGraded ? 'var(--primary-green)' : '#dda852';

        return `

            <tr>

                <td style="font-weight:700; color:var(--text-dark);">${r.examTitle}</td>

                <td>${r.subject || 'â€”'}</td>

                <td>${r.teacherName || 'â€”'}</td>

                <td style="font-weight:700;">${r.score} / ${r.totalMarks}</td>

                <td>

                    <span style="color:${r.percentage >= 50 ? 'var(--primary-green)' : '#ff6b6b'}; font-weight:800;">

                        ${r.percentage}%

                    </span>

                </td>

                <td style="color:${statusColor}; font-weight:700;">${statusText}</td>

                <td>${new Date(r.submittedAt).toLocaleDateString('ar-EG')}</td>

            </tr>

        `;

    }).join('');

};

async function renderFollowedTeachers() {

    const container = document.getElementById('tab-teachers');

    if (!container) return;

    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user || !user.followedTeachers || user.followedTeachers.length === 0) {

        container.innerHTML = `

            <div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>

            <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>لا تتابع أي مدرس حالياً.</p></div>`;

        return;

    }

    try {

        const res = await fetch(`${API_URL}/api/teachers`);

        const allTeachers = await res.json();

        const followed = allTeachers.filter(t => user.followedTeachers.includes(t._id));

        if (followed.length === 0) {

            container.innerHTML = `

                <div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>

                <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>لا تتابع أي مدرس حالياً.</p></div>`;

            return;

        }

        let html = '<div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>';

        html += '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; margin-top: 20px;">';

        followed.forEach(teacher => {

            html += `

                <div class="teacher-card" style="width: 100%; box-sizing: border-box; background: var(--p-bg); border: 1px solid var(--p-border);">

                    <div class="teacher-avatar-container" style="width: 110px; height: 110px; margin: 0 auto 15px;">

                        <div class="teacher-avatar" style="width: 110px; height: 110px;">

                            <img src="${teacher.imagePath || 'imges/1.webp'}" alt="${teacher.name}" style="width: 100%; height: 100%; border-radius: 50%;">

                        </div>

                    </div>

                    <h3 class="teacher-name">${teacher.name}</h3>

                    <p class="teacher-subject">${teacher.subjectAr}</p>

                    <button class="edge-button edge-button--primary teacher-btn" onclick="goToTeacherPage('${teacher._id}')" style="margin-top: 10px; width: 100%;">تصفح البروفايل</button>

                </div>`;

        });

        html += '</div>';

        container.innerHTML = html;

    } catch (err) {

        console.error(err);

    }

}

function renderActiveStudentSubscriptions(user, allCourses, allVideos) {
    const container = document.getElementById('student-active-subscriptions');
    if (!container) return;

    const accessBlocks = Array.isArray(user.contentAccessBlocks) ? user.contentAccessBlocks : [];
    const isCourseBlocked = courseId => accessBlocks.some(block =>
        block.contentType === 'course' && String(block.contentId) === String(courseId)
    );
    const isVideoBlocked = (videoId, courseId) => accessBlocks.some(block =>
        (block.contentType === 'video' && String(block.contentId) === String(videoId)) ||
        (block.contentType === 'course' && courseId && String(block.contentId) === String(courseId))
    );
    const courseEntries = (user.subscribedCourses || [])
        .map(entry => typeof entry === 'string' ? { courseId: entry } : entry)
        .filter(entry => entry && (entry.courseId || entry._id));
    const courseIds = new Set(courseEntries.map(entry => String(entry.courseId || entry._id)));
    const courseById = new Map(allCourses.map(course => [String(course._id), course]));
    const rows = courseEntries.map(entry => {
        const courseId = String(entry.courseId || entry._id);
        const course = courseById.get(courseId);
        const title = course?.title || 'كورس مشترك به (غير متاح حالياً)';
        const purchasedAt = new Date(entry.purchasedAt);
        const dateLabel = Number.isFinite(purchasedAt.getTime()) ? purchasedAt.toLocaleDateString('ar-EG') : '—';
        const status = entry.codeUsed === 'WALLET_BALANCE'
            ? 'مدفوع من المحفظة'
            : entry.codeUsed === 'FREE_OPEN' ? 'اشتراك مجاني' : 'اشتراك نشط';
        const blocked = isCourseBlocked(courseId);
        const courseLink = course
            ? blocked
                ? '<button type="button" class="subscription-action-btn" disabled>موقوف من الإدارة</button>'
                : `<a class="subscription-action-btn" href="course-view?id=${encodeURIComponent(String(course._id))}"><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> عرض الكورس</a>`
            : '—';
        return `<tr>
            <td>كورس</td>
            <td>${walletEscapeHtml(title)}</td>
            <td>${walletEscapeHtml(dateLabel)}</td>
            <td>${blocked ? 'موقوف من الإدارة' : walletEscapeHtml(status)}</td>
            <td>${courseLink}</td>
        </tr>`;
    });

    const videoEntries = (user.subscribedVideos || [])
        .map(entry => typeof entry === 'string' ? { videoId: entry } : entry)
        .filter(entry => entry && (entry.videoId || entry._id));
    videoEntries.forEach(entry => {
        const videoId = String(entry.videoId?._id || entry.videoId || entry._id);
        const video = allVideos.find(item => String(item._id) === videoId);
        if (video?.courseId && courseIds.has(String(video.courseId))) return;
        const dateValue = entry.purchasedAt || entry.activatedAt || entry.createdAt;
        const activatedAt = dateValue ? new Date(dateValue) : null;
        const dateLabel = activatedAt && Number.isFinite(activatedAt.getTime())
            ? activatedAt.toLocaleDateString('ar-EG')
            : '—';
        const blocked = video && isVideoBlocked(videoId, video.courseId);
        const action = video
            ? blocked
                ? '<button type="button" class="subscription-action-btn" disabled>موقوف من الإدارة</button>'
                : `<button type="button" class="subscription-action-btn" onclick="watchVideo('${String(video._id)}')"><i class="fas fa-play" aria-hidden="true"></i> مشاهدة المحاضرة</button>`
            : '—';
        rows.push(`<tr>
            <td>محاضرة</td>
            <td>${walletEscapeHtml(video?.title || 'محاضرة مفعّلة (غير متاحة حالياً)')}</td>
            <td>${walletEscapeHtml(dateLabel)}</td>
            <td>${blocked ? 'موقوف من الإدارة' : 'اشتراك نشط'}</td>
            <td>${action}</td>
        </tr>`);
    });

    container.innerHTML = rows.length ? `
        <div class="table-responsive">
            <table class="royal-table">
                <thead><tr><th>النوع</th><th>المحتوى</th><th>تاريخ التفعيل</th><th>الحالة</th><th>الإجراء</th></tr></thead>
                <tbody>${rows.join('')}</tbody>
            </table>
        </div>` : '<div class="empty-state-royal"><i class="fas fa-calendar-alt"></i><p>لا توجد اشتراكات نشطة حالياً.</p></div>';
}

async function renderSubscribedVideos() {

    const pane = document.getElementById('tab-my-courses');
    const container = document.getElementById('student-learning-library') || pane;
    if (!container) return;
    const subscriptionsContainer = document.getElementById('student-active-subscriptions');

    const renderEmpty = message => {
        container.innerHTML = `<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>${escapeCardHtml(message)}</p></div>`;
    };
    const renderSubscriptionsMessage = message => {
        if (subscriptionsContainer) {
            subscriptionsContainer.innerHTML = `<div class="empty-state-royal"><i class="fas fa-circle-info"></i><p>${escapeCardHtml(message)}</p></div>`;
        }
    };
    let user;
    try { user = JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch (_) { user = null; }
    if (!user?._id) {
        renderEmpty('سجّل الدخول لعرض مكتبتك التعليمية.');
        renderSubscriptionsMessage('سجّل الدخول لعرض اشتراكاتك.');
        return;
    }

    renderEmpty('جاري تحميل الكورسات والمحاضرات...');
    renderSubscriptionsMessage('جاري تحميل الاشتراكات...');
    try {
        const [profileRes, videosRes, coursesRes] = await Promise.all([
            fetch(`${API_URL}/api/users/${encodeURIComponent(user._id)}`, walletRequestOptions({ cache: 'no-store' })),
            fetch(`${API_URL}/api/videos`, walletRequestOptions({ cache: 'no-store' })),
            fetch(`${API_URL}/api/courses`, walletRequestOptions({ cache: 'no-store' }))
        ]);
        if (!profileRes.ok || !videosRes.ok || !coursesRes.ok) {
            throw new Error('تعذر جلب بيانات الاشتراكات من الخادم.');
        }
        const [profileData, videosData, coursesData] = await Promise.all([
            profileRes.json(),
            videosRes.json(),
            coursesRes.json()
        ]);
        if (!profileData?.success || !profileData.user) {
            throw new Error(profileData?.message || 'تعذر تحميل بيانات حسابك.');
        }
        user = Object.assign({}, user, profileData.user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        const courseEntries = (user.subscribedCourses || [])
            .map(entry => typeof entry === 'string' ? { courseId: entry } : entry)
            .filter(entry => entry && (entry.courseId || entry._id));
        const courseIds = new Set(courseEntries.map(entry => String(entry.courseId || entry._id)));
        const subscribedVideoIds = new Set((user.subscribedVideos || []).map(entry => String(
            typeof entry === 'string' ? entry : (entry.videoId?._id || entry.videoId || entry._id || '')
        )).filter(Boolean));
        const watchedVideoIds = new Set((user.watchedVideos || []).map(entry => String(
            typeof entry === 'string' ? entry : (entry.videoId?._id || entry.videoId || '')
        )).filter(Boolean));

        const allCourses = Array.isArray(coursesData) ? coursesData : [];
        const allVideos = Array.isArray(videosData) ? videosData : [];
        window._allVideos = allVideos;
        const myCourses = allCourses.filter(course => courseIds.has(String(course._id)));
        const myVideos = allVideos.filter(video => subscribedVideoIds.has(String(video._id)) || watchedVideoIds.has(String(video._id)));
        renderActiveStudentSubscriptions(user, allCourses, allVideos);
        const accessBlocks = Array.isArray(user.contentAccessBlocks) ? user.contentAccessBlocks : [];
        const courseCards = myCourses.map(course => {
            const image = resolveImg(course.imagePath) || 'imges/st.jpg';
            const blocked = accessBlocks.some(block =>
                block.contentType === 'course' && String(block.contentId) === String(course._id)
            );
            return `<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(image)}" class="course-thumb" alt="${escapeCardHtml(course.title || 'كورس')}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:${blocked ? '#dc2626' : 'var(--primary-blue,#2563eb)'};font-weight:800">${blocked ? 'موقوف من الإدارة' : 'كورس مشترك فيه'}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(course.title || 'كورس')}</h3>
                    <p style="margin:0;opacity:.75">${escapeCardHtml(course.teacherName || (course.providerType === 'company' ? 'محتوى شركة' : 'كورس تعليمي'))}</p>
                    ${blocked
                        ? '<button class="edge-button edge-button--primary btn-join" type="button" disabled style="width:100%;margin-top:12px;opacity:.6;cursor:not-allowed">موقوف مؤقتًا</button>'
                        : `<a class="edge-button edge-button--primary btn-join" href="course-view?id=${encodeURIComponent(course._id)}" style="display:flex;align-items:center;justify-content:center;width:100%;margin-top:12px;text-decoration:none">فتح الكورس</a>`}
                </div>
            </article>`;
        }).join('');

        const videoCards = myVideos.map(video => {
            const image = resolveImg(video.imagePath) || 'imges/st.jpg';
            const watched = watchedVideoIds.has(String(video._id));
            const blocked = accessBlocks.some(block =>
                (block.contentType === 'video' && String(block.contentId) === String(video._id)) ||
                (block.contentType === 'course' && video.courseId && String(block.contentId) === String(video.courseId))
            );
            return `<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(image)}" class="course-thumb" alt="${escapeCardHtml(video.title || 'محاضرة')}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:${blocked ? '#dc2626' : 'var(--primary-blue,#2563eb)'};font-weight:800">${blocked ? 'موقوف من الإدارة' : watched ? 'تمت مشاهدتها' : 'مفعّلة في حسابك'}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(video.title || 'محاضرة')}</h3>
                    <button class="edge-button edge-button--primary btn-join" onclick="watchVideo('${escapeCardHtml(video._id)}')" ${blocked ? 'disabled' : ''} style="width:100%;margin-top:12px;${blocked ? 'opacity:.6;cursor:not-allowed;' : ''}">${blocked ? 'موقوف مؤقتًا' : 'مشاهدة المحاضرة'}</button>
                </div>
            </article>`;
        }).join('');

        const cards = courseCards + videoCards;
        container.innerHTML = `${cards
            ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:18px">${cards}</div>`
            : '<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>لم تشترك في كورس أو محاضرة بعد.</p></div>'}`;
    } catch (err) {
        console.error('Failed to load student course library:', err);
        renderEmpty('تعذر تحميل مكتبتك الآن. حدّث الصفحة وحاول مرة أخرى.');
        renderSubscriptionsMessage('تعذر تحميل الاشتراكات. حدّث الصفحة وحاول مرة أخرى.');
    }

}

