// ===== الحاجز الأمني لبوابة الحضور السنتر =====
    let currentUser = {};
    try {
        currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null') || {};
    } catch (_) {
        localStorage.removeItem('currentUser');
    }
    const isStaff = ['assistant', 'teacher', 'admin'].includes(currentUser.role);
    if (!isStaff) {
        alert('🚫 غير مصرح بالدخول: هذه البوابة مخصصة للمعلمين والمساعدين المعتمدين فقط.');
        window.location.href = 'login';
    }

    const API = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');

    let isSessionActive = false;
    let scannerInstance = null;
    let attendedCount = 0;
    let _teacherSchedule = []; // مصفوفة لحفظ جدول الحصص الفعلي للمدرس
    let _allVideos = [];
    let _activeTeacherId = currentUser.teacherId || null;
    let isSyncing = false;

    const staffStorageScope = [
        currentUser.role || 'guest',
        currentUser._id || 'anonymous',
        currentUser.teacherId || (currentUser.role === 'admin' ? 'all-teachers' : 'unlinked')
    ].map(value => String(value).replace(/[^a-zA-Z0-9_-]/g, '_')).join(':');
    const QUEUE_STORAGE_KEY = `EDGE_OFFLINE_ATTENDANCE_QUEUE:${staffStorageScope}`;
    const SCHEDULE_CACHE_KEY = `EDGE_OFFLINE_SCHEDULE_CACHE:${staffStorageScope}`;
    const VIDEOS_CACHE_KEY = `EDGE_OFFLINE_VIDEOS_CACHE:${staffStorageScope}`;

    function migrateLegacyCache(oldKey, newKey, isOwnedRow) {
        if (localStorage.getItem(newKey) !== null) return;
        try {
            const oldRows = JSON.parse(localStorage.getItem(oldKey) || '[]');
            if (!Array.isArray(oldRows)) return;
            const ownedRows = oldRows.filter(isOwnedRow);
            if (ownedRows.length) localStorage.setItem(newKey, JSON.stringify(ownedRows));
        } catch (_) {}
    }

    const isOwnedLegacyRow = row => {
        const rowTeacherId = String(row?.teacherId || '');
        if (currentUser.role === 'admin') return /^[a-f\d]{24}$/i.test(rowTeacherId);
        return Boolean(_activeTeacherId && rowTeacherId === String(_activeTeacherId));
    };
    migrateLegacyCache('EDGE_OFFLINE_ATTENDANCE_QUEUE', QUEUE_STORAGE_KEY, isOwnedLegacyRow);
    migrateLegacyCache('EDGE_OFFLINE_SCHEDULE_CACHE', SCHEDULE_CACHE_KEY, isOwnedLegacyRow);
    migrateLegacyCache('EDGE_OFFLINE_VIDEOS_CACHE', VIDEOS_CACHE_KEY, isOwnedLegacyRow);

    // دوال إدارة قائمة الانتظار أوفلاين
    function getOfflineQueue() {
        try {
            const queue = JSON.parse(localStorage.getItem(QUEUE_STORAGE_KEY) || '[]');
            return Array.isArray(queue) ? queue : [];
        } catch (e) {
            return [];
        }
    }

    function saveOfflineQueue(queue) {
        try {
            localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
        } catch (e) {
            console.error('Failed to save offline queue:', e);
        }
    }

    function addToOfflineQueue(record) {
        const queue = getOfflineQueue();
        // منع التكرار في طابور الأوفلاين لنفس الطالب والسنتر واليوم
        const isDup = queue.some(r =>
            String(r.studentId).trim().toLowerCase() === String(record.studentId).trim().toLowerCase() &&
            r.centerName === record.centerName &&
            r.day === record.day
        );
        if (isDup) {
            return { success: false, duplicate: true, message: 'الطالب مسجل بالفعل في قائمة الانتظار الحالية!' };
        }
        queue.push(record);
        saveOfflineQueue(queue);
        updateNetworkStatusUI();
        return { success: true };
    }

    // تحديث شريط حالة الاتصال والمزامنة في واجهة المستخدم
    function updateNetworkStatusUI() {
        const banner = document.getElementById('networkStatusBanner');
        const title = document.getElementById('networkStatusTitle');
        const desc = document.getElementById('networkStatusDesc');
        const badge = document.getElementById('offlineQueueBadge');
        const countSpan = document.getElementById('offlineQueueCount');
        const syncBtn = document.getElementById('manualSyncBtn');

        if (!banner) return;

        const queue = getOfflineQueue();
        const isOnline = navigator.onLine;

        if (queue.length > 0) {
            if (badge) {
                badge.classList.remove('hidden');
                countSpan.textContent = queue.length;
            }
            if (syncBtn) {
                syncBtn.classList.remove('hidden');
                syncBtn.disabled = !isOnline || isSyncing;
            }
        } else {
            if (badge) badge.classList.add('hidden');
            if (syncBtn) syncBtn.classList.add('hidden');
        }

        if (isSyncing) {
            banner.className = 'network-status-banner syncing';
            title.innerHTML = '<i class="ti ti-refresh" style="animation:spin 1s linear infinite;"></i> جاري المزامنة مع الموقع...';
            desc.textContent = `جاري رفع وتحديث ${queue.length} تسجيل حضور إلى المنصة...`;
        } else if (isOnline) {
            banner.className = 'network-status-banner online';
            title.innerHTML = '🟢 متصل بالإنترنت (وضع المزامنة المباشر)';
            if (queue.length > 0) {
                desc.textContent = `لديك ${queue.length} تسجيلات محفوظة تم تحضيرها دون نت، اضغط "مزامنة الآن" أو سيتم رفعها تلقائياً.`;
            } else {
                desc.textContent = 'يتم تسجيل الحضور ورفعه تلقائياً للموقع فوراً. في حال انقطاع النت سيعمل النظام أوفلاين دون توقف!';
            }
        } else {
            banner.className = 'network-status-banner offline';
            title.innerHTML = '🟡 وضع عدم الاتصال (أوفلاين بدون نت)';
            desc.textContent = `الإنترنت غير متوفر حالياً. تم حفظ ${queue.length} تسجيل محلياً وسيتم رفعها تلقائياً فور توفر الاتصال!`;
        }
    }

    // محرك المزامنة التلقائية واليدوية
    async function syncOfflineAttendanceQueue() {
        if (!isStaff || !hasAttendanceScope() || isSyncing || !navigator.onLine) return;
        const queue = getOfflineQueue();
        if (!queue || queue.length === 0) {
            updateNetworkStatusUI();
            return;
        }
        const batch = queue.slice(0, 250);
        const queuedTail = queue.slice(batch.length);

        isSyncing = true;
        updateNetworkStatusUI();

        try {
            const res = await fetch(`${API}/api/attendance/sync-offline`, {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ records: batch })
            });

            if (res.status === 401) {
                localStorage.removeItem('currentUser');
                localStorage.removeItem('token');
                window.location.href = 'login';
                return;
            }
            if (!res.ok) {
                throw new Error(`Sync error: status ${res.status}`);
            }

            const data = await res.json();
            if (data.success && Array.isArray(data.results)) {
                const resultsByIndex = new Map(data.results
                    .filter(result => Number.isInteger(result.index) && result.index >= 0 && result.index < batch.length)
                    .map(result => [result.index, result]));
                if (resultsByIndex.size !== batch.length) {
                    throw new Error('Incomplete sync response');
                }

                const failedBatchRecords = [];
                batch.forEach((record, index) => {
                    const result = resultsByIndex.get(index);
                    if (result.success) {
                        const tag = document.getElementById(`tag-${record.id}`);
                        if (tag) {
                            tag.className = 'sync-tag synced';
                            tag.innerHTML = '<i class="ti ti-cloud-check"></i> تم الرفع للموقع';
                        }
                    } else {
                        failedBatchRecords.push(record);
                    }
                });
                // Scanning can continue while the upload is in flight. Keep
                // any records added after this batch started syncing.
                const submittedRecordIds = new Set(batch.map(record => String(record.id || '')));
                const addedDuringSync = getOfflineQueue().filter(record => !submittedRecordIds.has(String(record.id || '')));
                const remainingQueue = [...failedBatchRecords, ...addedDuringSync];
                saveOfflineQueue(remainingQueue);
                if (remainingQueue.length) {
                    const failedBatchCount = failedBatchRecords.length;
                    const syncedBatchCount = batch.length - failedBatchCount;
                    const message = addedDuringSync.length
                        ? `تمت معالجة ${syncedBatchCount} سجل، تعذر ${failedBatchCount}، ويوجد ${addedDuringSync.length} سجل في انتظار المزامنة التالية.`
                        : `تمت مزامنة ${syncedBatchCount} سجل، وما زال ${failedBatchCount} سجل يحتاج للمحاولة مرة أخرى.`;
                    showAlert(`⚠️ ${message}`, 'orange');
                } else {
                    showAlert(`🚀 تمت مزامنة ${batch.length} تسجيل حضور بنجاح!`, 'green');
                }
            } else {
                showAlert(`⚠️ تعذر اكتمال المزامنة: ${data.message}`, 'orange');
            }
        } catch (err) {
            console.warn('Auto sync attempt failed:', err);
        } finally {
            isSyncing = false;
            updateNetworkStatusUI();
        }
    }

    function triggerManualSync() {
        if (!navigator.onLine) {
            showAlert('⚠️ لا يوجد اتصال بالإنترنت حالياً للمزامنة!', 'orange');
            return;
        }
        syncOfflineAttendanceQueue();
    }

    function hasAttendanceScope() {
        return currentUser.role === 'admin' || Boolean(_activeTeacherId);
    }

    // تحميل جدول حصص المدرس والفيديوهات تلقائياً عند فتح الصفحة
    document.addEventListener('DOMContentLoaded', async () => {
        if (!isStaff) return;
        updateNetworkStatusUI();
        if (currentUser.role !== 'admin' && !_activeTeacherId) {
            populateScheduleFilters();
            showAlert('⚠️ حساب المساعد غير مرتبط بمدرس. اطلب من الإدارة ربط الحساب أولاً.', 'orange');
            return;
        }

        window.addEventListener('online', () => {
            updateNetworkStatusUI();
            syncOfflineAttendanceQueue();
        });
        window.addEventListener('offline', () => {
            updateNetworkStatusUI();
        });

        // تحقق دوري للمزامنة كل 25 ثانية
        setInterval(() => {
            if (navigator.onLine && getOfflineQueue().length > 0 && !isSyncing) {
                syncOfflineAttendanceQueue();
            }
        }, 25000);

        try {
            const isAdmin = currentUser.role === 'admin';
            _activeTeacherId = isAdmin ? null : String(_activeTeacherId);

            // لا نستخدم الاسم أو رقم الهاتف لاختيار مدرس؛ الربط المعتمد هو teacherId فقط.
            const teachersUrl = isAdmin ? `${API}/api/teachers?includeHidden=true` : `${API}/api/teachers`;
            const tRes = await fetch(teachersUrl, { credentials: 'include' });
            if (!tRes.ok) throw new Error(`Teachers request failed: ${tRes.status}`);
            const teachers = await tRes.json();

            if (!Array.isArray(teachers)) throw new Error('Invalid teachers response');
            const toScheduleRows = (teacher) => (teacher.schedule || []).map(sch => ({
                ...sch,
                centerName: sch.centerName || sch.center || '',
                teacherId: String(teacher._id)
            }));

            if (isAdmin) {
                _teacherSchedule = teachers.flatMap(toScheduleRows);
            } else {
                const activeTeacher = teachers.find(teacher => String(teacher._id) === _activeTeacherId);
                if (!activeTeacher) throw new Error('Linked teacher was not found');
                _teacherSchedule = toScheduleRows(activeTeacher);
            }

            // حفظ الجدول محلياً لدعم العمل أوفلاين في قاعات وسناتر السرداب
            if (_teacherSchedule && _teacherSchedule.length > 0) {
                localStorage.setItem(SCHEDULE_CACHE_KEY, JSON.stringify(_teacherSchedule));
            } else {
                localStorage.setItem(SCHEDULE_CACHE_KEY, '[]');
            }

            populateScheduleFilters();

            // 2. جلب الفيديوهات وتخزينها لفلترتها لاحقاً حسب الحصة المختارة
            const vRes = await fetch(`${API}/api/videos`, { credentials: 'include' });
            if (!vRes.ok) throw new Error(`Videos request failed: ${vRes.status}`);
            const videos = await vRes.json();
            if (!Array.isArray(videos)) throw new Error('Invalid videos response');
            _allVideos = isAdmin ? videos : videos.filter(video => String(video.teacherId || '') === _activeTeacherId);
            localStorage.setItem(VIDEOS_CACHE_KEY, JSON.stringify(_allVideos));

            // محاولة رفع أي حضور معلق سابقاً تلقائياً
            if (navigator.onLine && getOfflineQueue().length > 0) {
                setTimeout(syncOfflineAttendanceQueue, 1000);
            }

        } catch (err) {
            console.warn('Error fetching online schedule/videos, loading from cache:', err);
            const cachedSched = localStorage.getItem(SCHEDULE_CACHE_KEY);
            if (cachedSched) {
                try {
                    const cachedRows = JSON.parse(cachedSched);
                    _teacherSchedule = Array.isArray(cachedRows)
                        ? cachedRows.filter(row => currentUser.role === 'admin' || String(row.teacherId || '') === _activeTeacherId)
                        : [];
                    populateScheduleFilters();
                    showAlert('⚡ وضع أوفلاين: تم تحميل جدول الحصص من الذاكرة المؤقتة!', 'orange');
                } catch(e) {}
            }
            const cachedVids = localStorage.getItem(VIDEOS_CACHE_KEY);
            if (cachedVids) {
                try {
                    const cachedRows = JSON.parse(cachedVids);
                    _allVideos = Array.isArray(cachedRows)
                        ? cachedRows.filter(video => currentUser.role === 'admin' || String(video.teacherId || '') === _activeTeacherId)
                        : [];
                    populateVideoOptions();
                } catch(e) {}
            }
        }
    });

    function uniqueValues(rows, key) {
        return [...new Set(rows.map(item => item[key]).filter(Boolean))];
    }

    function fillSelect(id, placeholder, values, disabled = false) {
        const select = document.getElementById(id);
        if (!select) return;
        select.innerHTML = `<option value="">-- ${placeholder} --</option>` +
            values.map(val => `<option value="${val}">${val}</option>`).join('');
        select.disabled = disabled;
    }

    function populateScheduleFilters() {
        const centers = uniqueValues(_teacherSchedule, 'centerName');
        fillSelect('setup-center', 'اختر السنتر', centers, false);
        fillSelect('setup-grade', 'اختر الصف', [], true);
        fillSelect('setup-day', 'اختر اليوم', [], true);
        fillSelect('setup-time', 'اختر الساعة', [], true);
        updateScheduleHelp();
        populateVideoOptions();
    }

    function onCenterChange() {
        const center = document.getElementById('setup-center').value;
        if (!center) {
            fillSelect('setup-grade', 'اختر الصف', [], true);
            fillSelect('setup-day', 'اختر اليوم', [], true);
            fillSelect('setup-time', 'اختر الساعة', [], true);
        } else {
            const filtered = _teacherSchedule.filter(s => s.centerName === center);
            const grades = uniqueValues(filtered, 'grade');
            fillSelect('setup-grade', 'اختر الصف', grades, false);
            fillSelect('setup-day', 'اختر اليوم', [], true);
            fillSelect('setup-time', 'اختر الساعة', [], true);
        }
        updateScheduleHelp();
        populateVideoOptions();
    }

    function onGradeChange() {
        const center = document.getElementById('setup-center').value;
        const grade = document.getElementById('setup-grade').value;
        if (!grade) {
            fillSelect('setup-day', 'اختر اليوم', [], true);
            fillSelect('setup-time', 'اختر الساعة', [], true);
        } else {
            const filtered = _teacherSchedule.filter(s => s.centerName === center && s.grade === grade);
            const days = uniqueValues(filtered, 'day');
            fillSelect('setup-day', 'اختر اليوم', days, false);
            fillSelect('setup-time', 'اختر الساعة', [], true);
        }
        updateScheduleHelp();
        populateVideoOptions();
    }

    function onDayChange() {
        const center = document.getElementById('setup-center').value;
        const grade = document.getElementById('setup-grade').value;
        const day = document.getElementById('setup-day').value;
        if (!day) {
            fillSelect('setup-time', 'اختر الساعة', [], true);
        } else {
            const filtered = _teacherSchedule.filter(s => s.centerName === center && s.grade === grade && s.day === day);
            const times = uniqueValues(filtered, 'time');
            fillSelect('setup-time', 'اختر الساعة', times, false);
        }
        updateScheduleHelp();
        populateVideoOptions();
    }

    function onTimeChange() {
        updateScheduleHelp();
        populateVideoOptions();
    }

    function updateScheduleHelp() {
        const help = document.getElementById('schedule-help');
        const sched = selectedSchedule();
        if (sched) {
            help.className = 'help-pill complete';
            help.innerHTML = `<i class="ti ti-check"></i> تم ضبط الحصة: <strong>${escapeHtml(sched.centerName)}</strong> - ${escapeHtml(sched.grade)} (${escapeHtml(sched.day)} ${escapeHtml(sched.time)})`;
        } else {
            help.className = 'help-pill';
            help.innerHTML = '<i class="ti ti-info-circle"></i> اختر السنتر أولاً، ثم أكمل باقي بيانات المجموعة بالترتيب.';
        }
    }

    function selectedSchedule() {
        const center = document.getElementById('setup-center')?.value;
        const grade = document.getElementById('setup-grade')?.value;
        const day = document.getElementById('setup-day')?.value;
        const time = document.getElementById('setup-time')?.value;
        if (!center || !grade || !day || !time) return null;
        return _teacherSchedule.find(s => s.centerName === center && s.grade === grade && s.day === day && s.time === time);
    }

    function onAttendModeChange() {
        const isVideo = document.getElementById('mode-video').checked;
        document.getElementById('label-mode-regular').classList.toggle('active', !isVideo);
        document.getElementById('label-mode-video').classList.toggle('active', isVideo);
        document.getElementById('video-select-group').style.display = isVideo ? 'block' : 'none';
        populateVideoOptions();
    }

    function populateVideoOptions() {
        const isVideo = document.getElementById('mode-video')?.checked;
        const videoSelect = document.getElementById('setup-video');
        if (!isVideo || !videoSelect) return;

        const sched = selectedSchedule();
        if (!sched) {
            videoSelect.innerHTML = '<option value="">-- أكمل بيانات حصة السنتر أولاً --</option>';
            return;
        }

        const filtered = _allVideos.filter(v => {
            const gradeMatches = !v.grade || v.grade === sched.grade || (Array.isArray(v.grades) && v.grades.includes(sched.grade));
            const teacherMatches = !_activeTeacherId || String(v.teacherId) === String(_activeTeacherId);
            return gradeMatches && teacherMatches;
        });

        if (filtered.length === 0) {
            videoSelect.innerHTML = '<option value="">-- لا توجد محاضرات مطابقة لهذا الصف بعد --</option>';
            return;
        }

        videoSelect.innerHTML = '<option value="">-- اختر المحاضرة التي ستُفتح --</option>' +
            filtered.map(v => `<option value="${v._id}">${escapeHtml(v.title)} (${escapeHtml(v.grade || 'عام')})</option>`).join('');
    }

    function getTargetVideoId() {
        const isVideo = document.getElementById('mode-video')?.checked;
        if (!isVideo) return 'none';
        return document.getElementById('setup-video')?.value || '';
    }

    // بدء / إنهاء جلسة التحضير
    function toggleSession() {
        if (!isStaff || !hasAttendanceScope()) {
            showAlert('⚠️ حسابك غير مرتبط بمدرس معتمد لتسجيل الحضور.', 'orange');
            return;
        }
        const btn = document.getElementById('action-btn');
        const container = document.getElementById('qr-reader-container');

        if (!isSessionActive) {
            const activeSched = selectedSchedule();
            if (!activeSched) {
                showAlert('⚠️ يرجى اختيار السنتر والصف واليوم والساعة أولاً!', 'orange');
                return;
            }

            const isVideo = document.getElementById('mode-video')?.checked;
            const videoId = getTargetVideoId();
            if (isVideo && !videoId) {
                showAlert('⚠️ يرجى اختيار المحاضرة التي ستُفتح للطلاب أولاً!', 'orange');
                return;
            }

            isSessionActive = true;
            btn.className = 'btn-action-stop';
            btn.innerHTML = '<i class="ti ti-player-stop"></i> إنهاء الجلسة وإيقاف الكاميرا';
            container.style.display = 'block';

            // تجميد القوائم أثناء الجلسة
            ['setup-center', 'setup-grade', 'setup-day', 'setup-time', 'setup-video'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.disabled = true;
            });

            startScanner();
            showAlert('🎥 تم بدء جلسة التحضير بنجاح! وجاهز لمسح أكواد الطلاب.', 'green');

        } else {
            isSessionActive = false;
            btn.className = 'btn-action-start';
            btn.innerHTML = '<i class="ti ti-scan"></i> بدء جلسة التحضير وتشغيل الكاميرا';
            container.style.display = 'none';

            ['setup-center', 'setup-grade', 'setup-day', 'setup-time'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.disabled = false;
            });
            if (document.getElementById('mode-video')?.checked) {
                const v = document.getElementById('setup-video');
                if (v) v.disabled = false;
            }

            stopScanner();
            showAlert('🛑 تم إنهاء جلسة التحضير وإيقاف الكاميرا.', 'orange');
        }
    }

    function startScanner() {
        scannerInstance = new Html5QrcodeScanner("qr-reader", {
            fps: 15,
            qrbox: { width: 280, height: 280 },
            aspectRatio: 1.0,
            showTorchButtonIfSupported: true,
            rememberLastUsedCamera: true
        });

        scannerInstance.render(
            onScanSuccess,
            (error) => {}
        );
    }

    function stopScanner() {
        if (scannerInstance) {
            scannerInstance.stop().then(() => {
                scannerInstance.clear();
            }).catch(err => console.error("Error stopping scanner:", err));
        }
    }

    // إرسال كود الطالب المسحوب يدوياً (مع دعم أوفلاين كامل والمزامنة التلقائية)
    async function submitManualAttendance() {
        if (!isStaff || !hasAttendanceScope()) {
            showAlert('⚠️ حسابك غير مرتبط بمدرس معتمد لتسجيل الحضور.', 'orange');
            return;
        }
        const studentIdInput = document.getElementById('manual-student-id');
        const studentId = studentIdInput.value.trim();
        const activeSched = selectedSchedule();
        const isVideo = document.getElementById('mode-video')?.checked;
        const videoId = getTargetVideoId();

        if (!activeSched) {
            showAlert('⚠️ اختر السنتر والصف واليوم والساعة أولاً!', 'orange');
            return;
        }

        if (isVideo && !videoId) {
            showAlert('⚠️ اختر المحاضرة التي ستُفتح للطلاب أولاً!', 'orange');
            return;
        }

        if (!studentId) {
            showAlert('⚠️ يرجى كتابة بريد أو كود الطالب أولاً!', 'orange');
            studentIdInput.focus();
            return;
        }

        const submitBtn = document.getElementById('manual-attendance-btn');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="ti ti-loader" style="animation:spin 1s linear infinite;"></i> جاري...';

        const recordId = 'off_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
        const record = {
            id: recordId,
            studentId: studentId,
            videoId: videoId,
            centerName: activeSched.centerName,
            scheduleId: activeSched._id || null,
            teacherId: activeSched.teacherId || _activeTeacherId || currentUser.teacherId,
            grade: activeSched.grade,
            day: activeSched.day,
            time: activeSched.time,
            scannedAt: new Date().toISOString()
        };

        // وضع الأوفلاين: حفظ فوري دون اتصال
        if (!navigator.onLine) {
            const addRes = addToOfflineQueue(record);
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="ti ti-check"></i> تحضير يدوياً';
            if (!addRes.success) {
                playBeep(false);
                showAlert(`⚠️ ${addRes.message}`, 'orange');
                return;
            }
            playBeep(true);
            showAlert('⚡ تم حفظ حضور الطالب محلياً (وضع أوفلاين)! سيتم الرفع فور توفر النت.', 'orange');
            addLogToTable(studentId, activeSched.centerName, 'pending', recordId);
            studentIdInput.value = '';
            studentIdInput.focus();
            return;
        }

        // وضع الاتصال المباشر مع Fallback تلقائي للأوفلاين
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 4500);

            const res = await fetch(`${API}/api/attendance/scan`, {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(record),
                signal: controller.signal
            });
            clearTimeout(timeoutId);

            if (res.status === 401) {
                localStorage.removeItem('currentUser');
                localStorage.removeItem('token');
                window.location.href = 'login';
                return;
            }

            const data = await res.json();
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="ti ti-check"></i> تحضير يدوياً';

            if (data.success) {
                playBeep(true);
                showAlert(data.isDuplicate
                    ? `ℹ️ الطالب (${data.studentName}) مسجل بالفعل في هذا السنتر اليوم.`
                    : `✅ تم تسجيل حضور الطالب (${data.studentName}) بنجاح!`, data.isDuplicate ? 'orange' : 'green');
                addLogToTable(data.studentName, activeSched.centerName, 'synced', recordId);
                studentIdInput.value = '';
                studentIdInput.focus();
            } else {
                playBeep(false);
                showAlert(`❌ ${data.message}`, 'red');
            }
        } catch (err) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="ti ti-check"></i> تحضير يدوياً';
            const addRes = addToOfflineQueue(record);
            playBeep(true);
            showAlert('⚡ انقطع الاتصال! تم حفظ حضور الطالب محلياً بنجاح وسيتم رفعه تلقائياً فور توفر النت.', 'orange');
            addLogToTable(studentId, activeSched.centerName, 'pending', recordId);
            studentIdInput.value = '';
            studentIdInput.focus();
        }
    }

    // عند مسح QR بنجاح (مع دعم أوفلاين كامل والمزامنة التلقائية)
    async function onScanSuccess(studentId) {
        if (!isSessionActive || !isStaff || !hasAttendanceScope()) return;

        scannerInstance.pause();

        const activeSched = selectedSchedule();
        const isVideo = document.getElementById('mode-video')?.checked;
        const videoId = getTargetVideoId();

        const recordId = 'off_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
        const record = {
            id: recordId,
            studentId: studentId,
            videoId: videoId,
            centerName: activeSched.centerName,
            scheduleId: activeSched._id || null,
            teacherId: activeSched.teacherId || _activeTeacherId || currentUser.teacherId,
            grade: activeSched.grade,
            day: activeSched.day,
            time: activeSched.time,
            scannedAt: new Date().toISOString()
        };

        if (!navigator.onLine) {
            const addRes = addToOfflineQueue(record);
            if (!addRes.success) {
                playBeep(false);
                showAlert(`⚠️ ${addRes.message}`, 'orange');
            } else {
                playBeep(true);
                showAlert('⚡ تم حفظ حضور الطالب محلياً (وضع أوفلاين)!', 'orange');
                addLogToTable(studentId, activeSched.centerName, 'pending', recordId);
            }
            setTimeout(() => {
                if (scannerInstance && isSessionActive) scannerInstance.resume();
            }, 1800);
            return;
        }

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 4500);

            const res = await fetch(`${API}/api/attendance/scan`, {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(record),
                signal: controller.signal
            });
            clearTimeout(timeoutId);

            if (res.status === 401) {
                localStorage.removeItem('currentUser');
                localStorage.removeItem('token');
                window.location.href = 'login';
                return;
            }

            const data = await res.json();
            if (data.success) {
                playBeep(true);
                showAlert(data.isDuplicate
                    ? `ℹ️ الطالب (${data.studentName}) مسجل بالفعل في هذا السنتر اليوم.`
                    : `✅ تم تسجيل حضور الطالب (${data.studentName}) بنجاح!`, data.isDuplicate ? 'orange' : 'green');
                addLogToTable(data.studentName, activeSched.centerName, 'synced', recordId);
            } else {
                playBeep(false);
                showAlert(`❌ ${data.message}`, 'red');
            }
        } catch (err) {
            const addRes = addToOfflineQueue(record);
            playBeep(true);
            showAlert('⚡ انقطع الاتصال! تم حفظ حضور الطالب محلياً وسيتم رفعه تلقائياً.', 'orange');
            addLogToTable(studentId, activeSched.centerName, 'pending', recordId);
        } finally {
            setTimeout(() => {
                if (scannerInstance && isSessionActive) scannerInstance.resume();
            }, 1800);
        }
    }

    function addLogToTable(name, center, syncStatus = 'synced', recordId = '') {
        const emptyRow = document.getElementById('empty-row');
        if (emptyRow) emptyRow.remove();

        const tbody = document.getElementById('logs-tbody');
        const now = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        attendedCount++;

        const isSynced = syncStatus === 'synced';
        const syncTagHtml = isSynced
            ? '<span class="sync-tag synced"><i class="ti ti-cloud-check"></i> تم الرفع للموقع</span>'
            : `<span class="sync-tag pending" id="tag-${recordId}"><i class="ti ti-clock"></i> في انتظار النت</span>`;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="text-align:center; font-family:'Outfit'; font-weight:800; color:var(--gray);">${attendedCount}</td>
            <td>
                <div class="attendee-name">
                    <div class="attendee-avatar">${escapeHtml(name.charAt(0))}</div>
                    <span>${escapeHtml(name)}</span>
                </div>
            </td>
            <td><span class="center-pill">${escapeHtml(center)}</span></td>
            <td><span class="time-pill"><i class="ti ti-check"></i> ${now}</span></td>
            <td style="text-align:center;">${syncTagHtml}</td>
        `;
        tbody.insertBefore(tr, tbody.firstChild);

        const countBadge = document.getElementById('live-count');
        if (countBadge) countBadge.innerHTML = `<i class="ti ti-check"></i> ${attendedCount}`;
    }

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
    }

    function goBack() {
        if (document.referrer && document.referrer.includes(window.location.host) && !document.referrer.includes('/attendance')) {
            window.history.back();
        } else if (window.history.length > 1) {
            window.history.back();
        } else {
            if (currentUser.role === 'teacher') {
                window.location.href = 'teacher-dashboard';
            } else {
                window.location.href = 'assistant-hub';
            }
        }
    }

    function handleLogout() {
        fetch(`${API}/api/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
        localStorage.removeItem('currentUser');
        localStorage.removeItem('token');
        localStorage.removeItem('assistantLoggedIn');
        sessionStorage.clear();
        window.location.href = 'login';
    }

    function playBeep(isSuccess) {
        try {
            const context = new (window.AudioContext || window.webkitAudioContext)();
            const osc = context.createOscillator();
            osc.type = isSuccess ? 'sine' : 'square';
            osc.frequency.setValueAtTime(isSuccess ? 800 : 200, context.currentTime);
            osc.connect(context.destination);
            osc.start();
            setTimeout(() => osc.stop(), isSuccess ? 150 : 400);
        } catch (e) {}
    }

    function showAlert(msg, color) {
        const box = document.getElementById('alert-box');
        if (!box) return;
        box.style.display = 'block';
        box.style.borderColor = color === 'green' ? '#00b894' : color === 'red' ? '#e74c3c' : 'var(--primary)';
        box.style.color = color === 'green' ? '#00b894' : color === 'red' ? '#e74c3c' : 'var(--primary)';
        box.textContent = msg;

        setTimeout(() => {
            box.style.display = 'none';
        }, 3200);
    }
