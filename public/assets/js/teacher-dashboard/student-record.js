
        async function openTeacherStudentRecord(studentId) {
            const overlay = document.getElementById('tdStudentModalOverlay');
            if (!overlay) return;
            overlay.style.display = 'flex';

            document.getElementById('tdModalStudentName').textContent = 'جاري جلب الملف...';
            document.getElementById('tdModalStudentCode').textContent = '...';
            document.getElementById('tdModalAttendTbody').innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px;">جاري التحميل...</td></tr>';
            document.getElementById('tdModalExamsTbody').innerHTML = '<tr><td colspan="6" style="text-align:center; padding:20px;">جاري التحميل...</td></tr>';
            document.getElementById('tdModalVideosTbody').innerHTML = '<tr><td colspan="5" style="text-align:center; padding:20px;">جاري التحميل...</td></tr>';
            document.getElementById('tdModalPurchasesTbody').innerHTML = '<tr><td colspan="6" style="text-align:center; padding:20px;">جاري التحميل...</td></tr>';

            try {
                const targetId = (dashData && dashData.teacher) ? dashData.teacher._id : currentUser.teacherId;
                const res = await fetch(`${API}/api/teachers/${targetId}/student-record/${studentId}`);
                const data = await res.json();
                if (!res.ok || !data.success) throw new Error(data.message || 'تعذر جلب ملف الطالب');

                const st = data.student || {};
                const stats = data.stats || {};
                const attendances = data.attendances || [];
                const exams = data.examResults || [];
                const videos = data.watchedVideos || [];
                const courses = data.purchasedCourses || [];

                document.getElementById('tdModalAvatar').textContent = (st.fullName || st.firstName || 'ط').charAt(0);
                document.getElementById('tdModalStudentName').textContent = st.fullName || `${st.firstName || ''} ${st.lastName || ''}`;
                document.getElementById('tdModalStudentCode').textContent = `كود: ${(st._id || '').slice(-6).toUpperCase()}`;
                document.getElementById('tdModalStudentGrade').textContent = st.educationType === 'university'
                    ? `طالب جامعي${st.university ? ` · ${st.university}` : ''}`
                    : (st.grade || '—');
                document.getElementById('tdModalStudentGov').textContent = st.governorate || '—';

                document.getElementById('tdModalAttendCount').textContent = stats.attendancesCount || 0;
                document.getElementById('tdModalExamsCount').textContent = stats.examsCount || 0;
                document.getElementById('tdModalAvgScore').textContent = `${stats.avgExamScore || 0}%`;
                document.getElementById('tdModalWatchedCount').textContent = `${stats.watchedCount || 0} من ${stats.totalTeacherVideos || 0}`;

                document.getElementById('tdModalBadgeAttend').textContent = attendances.length;
                document.getElementById('tdModalBadgeExams').textContent = exams.length;
                document.getElementById('tdModalBadgeVideos').textContent = videos.length;
                document.getElementById('tdModalBadgePurchases').textContent = courses.length + videos.filter(v => v.isSubscribed).length;

                // Attendances
                const aTb = document.getElementById('tdModalAttendTbody');
                aTb.innerHTML = !attendances.length 
                    ? '<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--dash-muted);">لا توجد تسجيلات حضور بالسناتر بعد.</td></tr>'
                    : attendances.map((a, i) => `
                        <tr>
                            <td style="color:var(--dash-muted); font-family:'Outfit';">${i + 1}</td>
                            <td style="font-weight:800; color:var(--dash-primary);">${escapeHtml(a.center || '—')}</td>
                            <td>${escapeHtml(a.day || '—')}</td>
                            <td style="font-family:'Outfit';">${escapeHtml(a.time || '—')}</td>
                            <td>${escapeHtml(a.grade || '—')}</td>
                            <td style="font-family:'Outfit'; font-size:0.84rem;">${a.scannedAt ? new Date(a.scannedAt).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }) : '—'}</td>
                            <td>${a.videoId && a.videoId !== 'none' && a.videoId !== 'pending' ? '<span style="color:var(--dash-primary); font-weight:800;">محاضرة أونلاين</span>' : '<span style="color:#059669; font-weight:800;">سنتر عادي</span>'}</td>
                        </tr>
                    `).join('');

                // Exams
                const eTb = document.getElementById('tdModalExamsTbody');
                eTb.innerHTML = !exams.length
                    ? '<tr><td colspan="6" style="text-align:center; padding:20px; color:var(--dash-muted);">لم يحل الطالب أي امتحانات لهذا المعلم بعد.</td></tr>'
                    : exams.map((e, i) => `
                        <tr>
                            <td style="color:var(--dash-muted); font-family:'Outfit';">${i + 1}</td>
                            <td style="font-weight:800;">${escapeHtml(e.examTitle)}</td>
                            <td style="font-family:'Outfit'; font-weight:800;">${e.score} / ${e.totalMarks}</td>
                            <td style="font-family:'Outfit'; font-weight:900;">${e.percentage}%</td>
                            <td style="font-weight:800; color:${e.percentage >= 50 ? '#059669' : '#dc2626'};">${e.percentage >= 50 ? 'ناجح' : 'راسب'}</td>
                            <td style="font-family:'Outfit'; font-size:0.84rem;">${e.submittedAt ? new Date(e.submittedAt).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }) : '—'}</td>
                        </tr>
                    `).join('');

                // Videos
                const vTb = document.getElementById('tdModalVideosTbody');
                vTb.innerHTML = !videos.length
                    ? '<tr><td colspan="5" style="text-align:center; padding:20px; color:var(--dash-muted);">لا توجد محاضرات مشتركة أو مشاهدة بعد.</td></tr>'
                    : videos.map((v, i) => `
                        <tr>
                            <td style="color:var(--dash-muted); font-family:'Outfit';">${i + 1}</td>
                            <td style="font-weight:800;">${escapeHtml(v.title)}</td>
                            <td>${escapeHtml(v.playlistName || 'عام')}</td>
                            <td style="font-family:'Outfit'; font-weight:800;">${v.watchCount} مرة</td>
                            <td style="font-weight:800; color:${v.isWatched ? '#059669' : 'var(--dash-muted)'};">${v.isWatched ? 'مشاهدة' : 'مشترك فقط'}</td>
                        </tr>
                    `).join('');

                const purchases = [
                    ...courses.map(course => ({
                        type: 'كورس',
                        title: course.title,
                        price: course.price,
                        date: course.purchasedAt,
                        method: course.codeUsed === 'WALLET_BALANCE' ? 'محفظة' : course.codeUsed === 'FREE_OPEN' ? 'اشتراك مجاني' : (course.codeUsed || 'اشتراك')
                    })),
                    ...videos.filter(video => video.isSubscribed).map(video => ({
                        type: 'محاضرة',
                        title: video.title,
                        price: video.price,
                        date: null,
                        method: 'اشتراك مفعل'
                    }))
                ];
                const pTb = document.getElementById('tdModalPurchasesTbody');
                pTb.innerHTML = !purchases.length
                    ? '<tr><td colspan="6" style="text-align:center; padding:20px; color:var(--dash-muted);">لا توجد مشتريات مسجلة لهذا الطالب عند هذا المدرس.</td></tr>'
                    : purchases.map((purchase, i) => `
                        <tr>
                            <td style="color:var(--dash-muted); font-family:\'Outfit\';">${i + 1}</td>
                            <td style="font-weight:800; color:var(--dash-primary);">${escapeHtml(purchase.type)}</td>
                            <td style="font-weight:800;">${escapeHtml(purchase.title)}</td>
                            <td style="font-family:\'Outfit\'; font-weight:800;">${Number(purchase.price || 0)} ج</td>
                            <td style="font-family:\'Outfit\'; font-size:0.84rem;">${purchase.date ? new Date(purchase.date).toLocaleDateString('ar-EG') : '—'}</td>
                            <td style="font-weight:800;">${escapeHtml(purchase.method)}</td>
                        </tr>
                    `).join('');

                // WhatsApp
                const pPhone = st.parentPhone && st.parentPhone !== '—' ? st.parentPhone : st.phone;
                document.getElementById('tdModalParentPhone').textContent = pPhone || '—';
                const waBtn = document.getElementById('tdModalWhatsAppBtn');
                if (pPhone && pPhone !== '—') {
                    const rMsg = `السلام عليكم ولي أمر الطالب: ${st.fullName || st.firstName}\nتقرير مستوى الطالب بمادة ${dashData?.teacher?.subjectAr || ''}:\n- الحضور بالسنتر: ${stats.attendancesCount} حصة\n- الامتحانات المنجزة: ${stats.examsCount}\n- متوسط الدرجات: ${stats.avgExamScore}%\n- المحاضرات المشاهدة: ${stats.watchedCount}\nمنصة EDGE Academy.`;
                    waBtn.href = `https://wa.me/20${pPhone.replace(/^0+/, '')}?text=${encodeURIComponent(rMsg)}`;
                    waBtn.style.display = 'inline-flex';
                } else {
                    waBtn.style.display = 'none';
                }
            } catch (err) {
                alert(err.message);
                closeTeacherStudentModal();
            }
        }

        function switchTdModalTab(key, btn) {
            document.querySelectorAll('.td-m-btn').forEach(b => {
                b.style.background = 'transparent';
                b.style.color = 'var(--dash-muted)';
            });
            document.querySelectorAll('.td-pane').forEach(p => p.style.display = 'none');
            if (btn) {
                btn.style.background = 'var(--dash-primary)';
                btn.style.color = '#fff';
            }
            const pane = document.getElementById(`tdPane-${key}`);
            if (pane) pane.style.display = 'block';
        }

        function closeTeacherStudentModal() {
            const overlay = document.getElementById('tdStudentModalOverlay');
            if (overlay) overlay.style.display = 'none';
        }
    