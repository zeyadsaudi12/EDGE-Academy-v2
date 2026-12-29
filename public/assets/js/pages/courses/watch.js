let isFollowing = false;
    let isLiked = false;
    let currentTeacherId = '';
    let currentVideoId = '';
    let currentVideoTitle = '';

    document.addEventListener('DOMContentLoaded', async () => {
        const API_URL = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
        // Helper: resolve image paths starting with /uploads/
        function resolveImg(path) {
            if (!path) return '';
            if (path.startsWith('http')) return path;
            if (path.startsWith('/uploads/')) return API_URL + path;
            return path;
        }
        const urlParams = new URLSearchParams(window.location.search);
        currentVideoId = urlParams.get('videoId');
        const codeStr   = urlParams.get('code') || 'ALREADY_SUBSCRIBED';
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

        if (!currentUser) {
            alert('عذراً، يجب تسجيل الدخول لمشاهدة المحاضرة.');
            window.location.href = 'login';
            return;
        }
        if (!currentVideoId) {
            alert('لم يتم تحديد محاضرة صالحة.');
            window.location.href = 'courses';
            return;
        }

        const isAdmin = currentUser && (currentUser.role === 'admin' || currentUser.phone === '01556448880' || currentUser.phone === '01234567890' || currentUser.isAdmin === true);
        const isPrivileged = isAdmin || ['teacher', 'assistant'].includes(currentUser?.role);

        const loadingOverlay = document.getElementById('loadingOverlay');

        try {
            let verifyData = { success: true, remainingViews: isPrivileged ? '∞' : '3' };

            // Free lectures must be enrolled through the subscribe button;
            // FREE_ACCESS is no longer a valid bypass for student accounts.
            if (!isPrivileged && codeStr === 'FREE_ACCESS') {
                alert('يرجى الاشتراك في المحاضرة أولاً قبل المشاهدة.');
                window.location.href = 'courses';
                return;
            }
            if (!isPrivileged) {
                // 1. التحقق من الكود
                const verifyRes = await fetch(`${API_URL}/api/codes/verify`, {
                    method: 'POST',
                    credentials: 'include',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        codeStr: codeStr === 'ALREADY_SUBSCRIBED' ? '' : codeStr.trim().toUpperCase(),
                        videoId: currentVideoId,
                        studentId: currentUser._id
                    })
                });
                verifyData = await verifyRes.json().catch(() => ({}));
                if (verifyRes.status === 401) {
                    localStorage.removeItem('currentUser');
                    alert(verifyData.message || 'انتهت صلاحية الجلسة، يرجى تسجيل الدخول مرة أخرى.');
                    window.location.href = 'login';
                    return;
                }
                if (!verifyRes.ok || !verifyData.success) {
                    alert(verifyData.message || 'فشل التحقق من الكود');
                    window.location.href = '/';
                    return;
                }
            }

            // 2. جلب بيانات الفيديو
            const videoRes  = await fetch(`${API_URL}/api/videos/${currentVideoId}`, { credentials: 'include' });
            const videoData = await videoRes.json().catch(() => ({}));

            if (videoRes.status === 401) {
                localStorage.removeItem('currentUser');
                alert(videoData.message || 'انتهت صلاحية الجلسة، يرجى تسجيل الدخول مرة أخرى.');
                window.location.href = 'login';
                return;
            }

            if (!videoRes.ok || !videoData.success) {
                alert(videoData.message || 'خطأ في جلب بيانات الفيديو');
                window.location.href = '/';
                return;
            }

            const video = videoData.video;

            currentTeacherId = video.teacherId;

            // ── فحص الامتحان القبلي المشروط لفتح المحاضرة (اجتياز 50% كحد أدنى) ──
            // المسؤول (Admin) يتم فتح جميع المحاضرات له مباشرة بدون أي شروط
            if (!isAdmin && video.requiredExamId) {
                try {
                    const examCheckRes = await fetch(`${API_URL}/api/exams/${video.requiredExamId}?studentId=${currentUser._id}`);
                    const examCheckData = await examCheckRes.json();
                    
                    let passedExam = false;
                    let studentScoreText = 'لم تؤدِ الامتحان بعد';

                    if (examCheckData.success && examCheckData.exam) {
                        const ex = examCheckData.exam;
                        const userResults = (ex.results || []).filter(r => r.studentId === currentUser._id);
                        if (userResults.length > 0) {
                            const bestResult = userResults.reduce((max, r) => (r.percentage > (max.percentage || 0) ? r : max), userResults[0]);
                            studentScoreText = bestResult.isGraded === false
                                ? 'تم إرسال الامتحان وبانتظار تصحيح الأسئلة المقالية'
                                : `درجتك الحالية: ${bestResult.percentage}% (${bestResult.score}/${bestResult.totalMarks || ex.totalMarks})`;
                            // لا تفتح المحاضرة على نتيجة مؤقتة بها أسئلة مقالية لم تُصحح بعد.
                            if (bestResult.isGraded !== false && Number(bestResult.percentage) >= 50) {
                                passedExam = true;
                            }
                        }
                    }

                    if (!passedExam) {
                        const overlay = document.getElementById('examPrerequisiteOverlay');
                        if (overlay) {
                            overlay.style.display = 'flex';
                            document.getElementById('examPrerequisiteStatus').innerHTML = `
                                <div style="font-weight:700; color:#dda852; margin-bottom:4px;">${examCheckData.exam?.title || 'الامتحان القبلي'}</div>
                                <div style="color:var(--txt2); font-size:12px;">شرط الفتح: اجتياز الامتحان بنسبة 50% أو أكثر</div>
                                <div style="color:${studentScoreText.includes('لم') ? 'var(--txt3)' : '#ff6b6b'}; font-size:12px; margin-top:4px; font-weight:700;">${studentScoreText}</div>
                            `;
                            document.getElementById('examPrerequisiteBtn').href = `exams.html?examId=${video.requiredExamId}`;
                        }
                        // منع تشغيل المحاضرة
                        const loadingOverlay = document.getElementById('loadingOverlay');
                        if (loadingOverlay) loadingOverlay.style.display = 'none';
                        return;
                    }
                } catch (e) {
                    // تعذّر فحص الشرط لا يعني السماح بالمشاهدة؛ يظل الفيديو مقفولاً.
                    console.error('Error checking required exam:', e);
                    const overlay = document.getElementById('examPrerequisiteOverlay');
                    if (overlay) {
                        overlay.style.display = 'flex';
                        document.getElementById('examPrerequisiteStatus').innerHTML = `
                            <div style="font-weight:700; color:#dda852; margin-bottom:4px;">الامتحان القبلي</div>
                            <div style="color:var(--txt2); font-size:12px;">تعذّر التحقق من نتيجتك الآن. أتمّ الامتحان ثم أعد المحاولة.</div>
                        `;
                        document.getElementById('examPrerequisiteBtn').href = `exams.html?examId=${video.requiredExamId}`;
                    }
                    if (loadingOverlay) loadingOverlay.style.display = 'none';
                    return;
                }
            }

            // ── عرض ملفات ومرفقات المحاضرة (المذكرة والواجب) ──
            const bookletFiles = video.bookletFiles || [];
            const homeworkFiles = video.homeworkFiles || [];

            if (bookletFiles.length > 0 || homeworkFiles.length > 0) {
                const attachBlock = document.getElementById('watchAttachmentsBlock');
                if (attachBlock) attachBlock.style.display = 'block';

                if (bookletFiles.length > 0) {
                    const bContainer = document.getElementById('bookletFilesContainer');
                    const bList = document.getElementById('bookletFilesList');
                    if (bContainer && bList) {
                        bContainer.style.display = 'block';
                        bList.innerHTML = bookletFiles.map((f, i) => `
                            <a href="${resolveImg(f.url)}" download="${f.name || 'المذكرة'}" target="_blank" class="attachment-dl-btn" style="
                                display: inline-flex; align-items: center; gap: 8px;
                                padding: 10px 16px; background: rgba(46, 196, 182, 0.12);
                                border: 1px solid rgba(46, 196, 182, 0.35); border-radius: 12px;
                                color: #2ec4b6; font-weight: 700; text-decoration: none; font-size: 0.88rem;
                                transition: all 0.2s ease;
                            ">
                                <i class="fas fa-file-pdf" style="font-size: 1.1rem;"></i>
                                <span>${f.name || `مذكرة المحاضرة (${i + 1})`}</span>
                                <span style="font-size: 0.75rem; opacity: 0.75; margin-right: 4px;">(${f.size || 'تحميل'})</span>
                                <i class="fas fa-download" style="font-size: 0.85rem; margin-right: 6px;"></i>
                            </a>
                        `).join('');
                    }
                }

                if (homeworkFiles.length > 0) {
                    const hContainer = document.getElementById('homeworkFilesContainer');
                    const hList = document.getElementById('homeworkFilesList');
                    if (hContainer && hList) {
                        hContainer.style.display = 'block';
                        hList.innerHTML = homeworkFiles.map((f, i) => `
                            <a href="${resolveImg(f.url)}" download="${f.name || 'الواجب'}" target="_blank" class="attachment-dl-btn" style="
                                display: inline-flex; align-items: center; gap: 8px;
                                padding: 10px 16px; background: rgba(244, 162, 97, 0.12);
                                border: 1px solid rgba(244, 162, 97, 0.35); border-radius: 12px;
                                color: #f4a261; font-weight: 700; text-decoration: none; font-size: 0.88rem;
                                transition: all 0.2s ease;
                            ">
                                <i class="fas fa-tasks" style="font-size: 1.1rem;"></i>
                                <span>${f.name || `واجب المحاضرة (${i + 1})`}</span>
                                <span style="font-size: 0.75rem; opacity: 0.75; margin-right: 4px;">(${f.size || 'تحميل'})</span>
                                <i class="fas fa-download" style="font-size: 0.85rem; margin-right: 6px;"></i>
                            </a>
                        `).join('');
                    }
                }
            }

            // ── تحميل الفيديو بشكل مؤمّن ──
            const resolveMediaUrl = (mediaPath) => {
                if (!mediaPath) return '';
                if (/^https?:\/\//i.test(mediaPath)) return mediaPath;
                return `${API_URL}${mediaPath.startsWith('/') ? '' : '/'}${mediaPath}`;
            };
            const rawVideoUrl = video.videoPath
                ? resolveMediaUrl(video.videoPath)
                : (video.link || '');

            if (rawVideoUrl) {
                // انتظر حتى يتهيأ MasarSecurity من video-security.js
                // نستخدم polling لأن defer scripts قد تشتغل بعد DOMContentLoaded
                const waitForSecurity = (url, maxWait = 3000) => {
                    const start = Date.now();
                    const tryLoad = () => {
                        if (window.MasarSecurity && window.MasarSecurity.loadVideoSecurely) {
                            window.MasarSecurity.loadVideoSecurely(url);
                        } else if (Date.now() - start < maxWait) {
                            // لسه ما اتحمّلش - نحاول تاني بعد 50ms
                            setTimeout(tryLoad, 50);
                        } else {
                            // timeout: نحمّل بشكل مباشر كـ fallback
                            const ve = document.getElementById('secureVideo');
                            if (ve) { ve.src = url; ve.load(); }
                        }
                    };
                    tryLoad();
                };
                waitForSecurity(rawVideoUrl);
            }

            // ── أجزاء الفيديو محفوظة في parts للاستخدام في الـ Sidebar أدناه ──
            const parts = video.parts || [];

            // تحديث العناوين
            
            // ── تسجيل استماع ومشاهدة المحاضرة لتفعيل أسئلتها في Play & Study ──
            if (currentUser?.role === 'student' && currentUser._id && currentVideoId) {
                fetch('/api/play-study/mark-watched', {
                    method: 'POST',
                    credentials: 'include',
                    keepalive: true,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ videoId: currentVideoId })
                }).then(async response => {
                    if (!response.ok) {
                        const result = await response.json().catch(() => ({}));
                        console.warn('Play & Study could not save this lecture:', result.message || response.status);
                    }
                }).catch(err => console.error('Failed to mark video watched for Play & Study:', err));
            }

            document.getElementById('videoTitle').textContent = video.title;
            currentVideoTitle = video.title;
            document.getElementById('remainingViews').textContent = codeStr === 'FREE_ACCESS' ? '∞' : (verifyData.remainingViews ?? 3);

            // إظهار زر دخول الامتحان إذا كان متوفراً
            if (video.examLink) {
                document.getElementById('examBtnContainer').style.display = 'block';
            }

            // اللايك
            const likesArr = video.likes || [];
            document.getElementById('likesCount').textContent = likesArr.length;
            isLiked = likesArr.includes(currentUser._id);
            updateLikeButton();

            // 3. جلب بيانات المعلم
            if (currentTeacherId) {
                const teacherRes = await fetch(`${API_URL}/api/teachers`);
                const teachers   = await teacherRes.json();
                const teacher    = teachers.find(t => t._id === currentTeacherId);
                if (teacher) {
                    document.getElementById('teacherAvatar').src = resolveImg(teacher.imagePath) || 'imges/man.png';
                    document.getElementById('teacherName').textContent    = teacher.name;
                    document.getElementById('teacherSubject').textContent = teacher.subjectAr;
                    isFollowing = (currentUser.followedTeachers || []).includes(currentTeacherId);
                    updateFollowButton();
                }
            }

            // 4. تحميل البلاي ليست
            const playlistContainer = document.getElementById('playlistVideos');

            if (video.playlistName) {
                const allRes    = await fetch(`${API_URL}/api/videos`);
                const allVideos = await allRes.json();
                const grade     = currentUser.educationType === 'university' ? null : currentUser.grade;
                const plVideos  = allVideos.filter(v =>
                    v.playlistName === video.playlistName &&
                    (!grade || !v.grades || v.grades.length === 0 || v.grades.includes(grade))
                );

                if (plVideos.length > 1) {
                    document.getElementById('playlistTitle').textContent = video.playlistName;
                    document.getElementById('playlistCount').textContent = `${plVideos.length} محاضرة في السلسلة`;

                    playlistContainer.innerHTML = plVideos.map((v, idx) => {
                        const active = v._id === currentVideoId;
                        return `
                        <div class="playlist-item-new ${active ? 'active' : ''}"
                             onclick="${active ? '' : `goToVideo('${v._id}')`}"
                             style="${active ? 'cursor:default;' : ''}">
                            <div class="playlist-item-num">${idx + 1}</div>
                            <div class="playlist-thumb-wrap">
                                <img src="${resolveImg(v.imagePath) || 'imges/st.jpg'}" class="playlist-item-img-new" alt="${v.title}">
                                <span class="playlist-playing-icon">▶</span>
                            </div>
                            <div class="playlist-item-info-new">
                                <h4 class="playlist-item-title-new">${v.title}</h4>
                                ${active ? '<span class="playlist-item-lbl">▶ جاري التشغيل</span>' : ''}
                            </div>
                        </div>`;
                    }).join('');

                    setTimeout(() => {
                        const activeItem = playlistContainer.querySelector('.playlist-item-new.active');
                        if (activeItem) activeItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 300);

                } else {
                    document.getElementById('playlistTitle').textContent = 'محاضرة مستقلة';
                    document.getElementById('playlistCount').textContent = '';
                    playlistContainer.innerHTML = `
                        <div class="watch-empty-col">
                            <i class="fas fa-film"></i>
                            <p>هذه المحاضرة لا تنتمي لسلسلة</p>
                        </div>`;
                }
            } else if (parts && parts.length > 0) {
                // ── فيديو فيه أجزاء: عرضهم في الـ Sidebar ──
                const allParts = [
                    { title: 'شرح الحصة', url: rawVideoUrl, imagePath: video.imagePath },
                    ...parts.map(p => ({ title: p.label, url: p.url, imagePath: video.imagePath }))
                ];
                document.getElementById('playlistTitle').textContent = video.title;
                document.getElementById('playlistCount').textContent = allParts.length + ' أجزاء';
                let activeSidebarBtn = null;
                playlistContainer.innerHTML = allParts.map((p, idx) => {
                    const isActive = idx === 0;
                    // تشفير الـ URL لتجنب كسر الـ HTML attribute
                    const safeUrl = p.url.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
                    return `
                    <div class="playlist-item-new ${isActive ? 'active' : ''}" data-part-url="${safeUrl}" onclick="switchVideoPartFromSidebar(this)" style="cursor:pointer;">
                        <div class="playlist-item-num">${idx + 1}</div>
                        <div class="playlist-thumb-wrap">
                            <img src="${resolveImg(p.imagePath) || 'imges/st.jpg'}" class="playlist-item-img-new" alt="${p.title}">
                            <span class="playlist-playing-icon">${isActive ? '▶' : ''}</span>
                        </div>
                        <div class="playlist-item-info-new">
                            <h4 class="playlist-item-title-new">${p.title}</h4>
                            ${isActive ? '<span class="playlist-item-lbl">▶ جاري التشغيل</span>' : ''}
                        </div>
                    </div>`;
                }).join('');
            } else {
                // ── محاضرة مستقلة: لا توجد سلسلة ──
                document.getElementById('playlistTitle').textContent = 'محاضرة مستقلة';
                document.getElementById('playlistCount').textContent = '';
                playlistContainer.innerHTML = `
                    <div class="watch-empty-col">
                        <i class="fas fa-film"></i>
                        <p>هذه المحاضرة مستقلة ولا تنتمي لسلسلة</p>
                    </div>`;
            }

            if (loadingOverlay) loadingOverlay.style.display = 'none';

        } catch (err) {
            console.error(err);
            alert('حدث خطأ أثناء تحميل المحاضرة');
            window.location.href = '/';
        }
    });

    window.goBackFromWatch = function() {
        try {
            if (document.referrer && new URL(document.referrer).origin === window.location.origin && window.history.length > 1) {
                window.history.back();
                return;
            }
        } catch (_) {}
        window.location.href = '/courses';
    };

    window.goToVideo = function(videoId) {
        window.location.href = `watch.html?videoId=${videoId}&code=ALREADY_SUBSCRIBED`;
    };

    window.goToSecureExam = function() {
        window.location.href = `exams.html?videoId=${currentVideoId}`;
    };

    // ── اللايك ──
    window.toggleLike = async function() {
        const u = JSON.parse(localStorage.getItem('currentUser'));
        if (!u) return;
        try {
            const res  = await fetch(`${API_URL}/api/videos/${currentVideoId}/like`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ studentId: u._id })
            });
            const data = await res.json();
            if (data.success) {
                isLiked = data.liked;
                document.getElementById('likesCount').textContent = data.likesCount;
                updateLikeButton();
            }
        } catch (e) { console.error(e); }
    };

    function updateLikeButton() {
        const btn  = document.getElementById('likeBtn');
        const icon = document.getElementById('likeIcon');
        if (!btn || !icon) return;
        if (isLiked) { btn.classList.add('liked'); icon.className = 'fas fa-thumbs-up'; }
        else         { btn.classList.remove('liked'); icon.className = 'far fa-thumbs-up'; }
    }
    // ── التبديل بين أجزاء الفيديو من الـ Sidebar ──
    window.switchVideoPartFromSidebar = function(el) {
        const url = el.getAttribute('data-part-url');
        if (!url) return;
        // تحديث حالة الـ active في الـ Sidebar (الـ ID الصحيح هو playlistVideos)
        document.querySelectorAll('#playlistVideos .playlist-item-new').forEach(item => {
            item.classList.remove('active');
            const icon = item.querySelector('.playlist-playing-icon');
            const lbl  = item.querySelector('.playlist-item-lbl');
            if (icon) icon.textContent = '';
            if (lbl)  lbl.remove();
        });
        el.classList.add('active');
        const icon = el.querySelector('.playlist-playing-icon');
        const info = el.querySelector('.playlist-item-info-new');
        if (icon) icon.textContent = '▶';
        if (info && !info.querySelector('.playlist-item-lbl')) {
            const lbl = document.createElement('span');
            lbl.className = 'playlist-item-lbl';
            lbl.textContent = '▶ جاري التشغيل';
            info.appendChild(lbl);
        }
        // تحميل الفيديو
        window.switchVideoPart(url, null);
    };

    // ── التبديل بين أجزاء الفيديو ──
    window.switchVideoPart = function(url, btn) {
        if (!url) return;

        // 1. إيقاف الفيديو الحالي
        const ve = document.getElementById('secureVideo');
        if (ve) { try { ve.pause(); } catch(_){} }

        // 2. تحميل الـ URL الجديد عبر MasarSecurity
        if (window.MasarSecurity && window.MasarSecurity.loadVideoSecurely) {
            window.MasarSecurity.loadVideoSecurely(url);
        } else if (ve) {
            ve.src = url;
            ve.load();
        }

        // 3. scroll للبلاير
        document.querySelector('.watch-player-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // ── إرسال سؤال للمدرس ──
    window.submitVideoQuestion = async function() {
        const questionInput = document.getElementById('studentQuestionText');
        const text = questionInput ? questionInput.value.trim() : '';
        if (!text) {
            alert('يرجى كتابة السؤال أولاً');
            return;
        }

        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!currentUser) {
            alert('يرجى تسجيل الدخول أولاً');
            return;
        }

        const btn = document.getElementById('submitQuestionBtn');
        const originalHTML = btn ? btn.innerHTML : '';
        if (btn) { btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...'; btn.disabled = true; }

        try {
            const baseURL = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
            const payload = {
                videoId: currentVideoId,
                videoTitle: currentVideoTitle || 'فيديو غير معروف',
                question: text,
                studentId: currentUser._id,
                studentName: currentUser.username || currentUser.name || 'طالب',
                studentPhone: currentUser.phone || ''
            };
            const res = await fetch(`${baseURL}/api/video-questions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.success) {
                if (questionInput) questionInput.value = '';
                if (typeof Swal !== 'undefined') {
                    Swal.fire({ icon: 'success', title: 'تم الإرسال ✅', text: 'تم إرسال سؤالك للمدرس بنجاح، سيتم الرد عليك عبر الواتساب قريباً.' });
                } else {
                    alert('✅ تم إرسال سؤالك بنجاح! سيتم الرد عليك قريباً.');
                }
            } else {
                if (typeof Swal !== 'undefined') {
                    Swal.fire({ icon: 'error', title: 'خطأ', text: data.message || 'حدث خطأ أثناء الإرسال' });
                } else {
                    alert('خطأ: ' + (data.message || 'حدث خطأ أثناء الإرسال'));
                }
            }
        } catch (error) {
            console.error('submitVideoQuestion error:', error);
            alert('❌ حدث خطأ في الاتصال بالخادم: ' + error.message);
        } finally {
            if (btn) { btn.innerHTML = originalHTML; btn.disabled = false; }
        }
    };

    // ── المتابعة ──
    window.toggleFollow = async function() {
        const u = JSON.parse(localStorage.getItem('currentUser'));
        if (!u) return;
        try {
            const res  = await fetch(`${API_URL}/api/users/${u._id}/follow`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ teacherId: currentTeacherId })
            });
            const data = await res.json();
            if (data.success) {
                isFollowing = data.isFollowing;
                u.followedTeachers = data.followedTeachers;
                localStorage.setItem('currentUser', JSON.stringify(u));
                updateFollowButton();
            }
        } catch (e) { console.error(e); }
    };

    function updateFollowButton() {
        const btn = document.getElementById('followBtn');
        if (!btn) return;
        if (isFollowing) { btn.textContent = 'متابع ✔'; btn.classList.add('following'); }
        else             { btn.textContent = 'متابعة';   btn.classList.remove('following'); }
    }
