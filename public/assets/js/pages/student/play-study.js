(() => {
    let currentUser = null;
    let selectedSubject = 'الكل';
    let selectedVideoId = null;
    let currentGamePoints = 0;
    const MAX_WALLET_CONVERSION_POINTS = Number(document.getElementById('walletPointsInput')?.max) || 1000;
    let eligibleLecturesList = [];
    let currentQuiz = null;
    let currentQIndex = 0;
    let userAnswers = [];
    let timerInterval = null;
    let timeLeft = 20;

    function getUserId() {
        try {
            currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
            return currentUser ? currentUser._id : null;
        } catch (_) {
            return null;
        }
    }

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, character => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[character]);
    }

    function updateWalletConversionPreview() {
        const input = document.getElementById('walletPointsInput');
        const preview = document.getElementById('walletConversionPreview');
        const button = document.getElementById('btnConvertWallet');
        if (!input || !preview || !button) return;

        const rawPoints = input.value.trim();
        const points = Number(rawPoints);
        const maxAvailablePoints = Math.min(currentGamePoints, MAX_WALLET_CONVERSION_POINTS);
        const isValid = rawPoints !== '' && Number.isSafeInteger(points) &&
            points >= 2 && points % 2 === 0 &&
            points <= MAX_WALLET_CONVERSION_POINTS && points <= currentGamePoints;
        input.max = String(maxAvailablePoints);
        const selectedPoints = Number.isSafeInteger(points) ? Math.min(MAX_WALLET_CONVERSION_POINTS, Math.max(0, points)) : 0;
        const progress = document.getElementById('redeemFill');
        const progressText = document.getElementById('redeemText');
        if (progress) progress.style.width = `${(selectedPoints / MAX_WALLET_CONVERSION_POINTS) * 100}%`;
        if (progressText) progressText.textContent = rawPoints === ''
            ? `حد التحويل: ${MAX_WALLET_CONVERSION_POINTS} نقطة = ${MAX_WALLET_CONVERSION_POINTS / 2} جنيه`
            : `${selectedPoints} / ${MAX_WALLET_CONVERSION_POINTS} نقطة`;
        preview.textContent = rawPoints === ''
            ? maxAvailablePoints >= 2
                ? `كل نقطتين = 1 جنيه. يمكنك تحويل حتى ${maxAvailablePoints} نقطة الآن.`
                : 'كل نقطتين = 1 جنيه. تحتاج إلى نقطتين على الأقل للتحويل.'
            : isValid
                ? `سيُضاف ${points / 2} جنيه إلى محفظتك.`
                : points > MAX_WALLET_CONVERSION_POINTS
                    ? `الحد الأقصى في العملية الواحدة ${MAX_WALLET_CONVERSION_POINTS} نقطة (${MAX_WALLET_CONVERSION_POINTS / 2} جنيه).`
                    : points > currentGamePoints
                        ? `رصيدك الحالي ${currentGamePoints} نقطة فقط.`
                        : `أدخل عددًا صحيحًا زوجيًا من نقطتين إلى ${MAX_WALLET_CONVERSION_POINTS} نقطة.`;
        preview.style.color = isValid ? '#10b981' : 'var(--ps-muted)';
        button.disabled = !isValid;
        button.style.background = isValid ? '#1a6bdb' : '#94a3b8';
    }

    function showPlayStudyLoadError(message, needsLogin = false) {
        const container = document.querySelector('.ps-container');
        if (!container) return;
        container.innerHTML = `
            <div style="grid-column:1/-1; margin:24px auto; max-width:640px; background:var(--ps-card); border:1px solid var(--ps-border); border-radius:20px; padding:32px 24px; text-align:center; color:var(--ps-text); box-shadow:0 12px 32px rgba(15,23,42,.08);">
                <i class="fas fa-cloud-arrow-down" style="font-size:2.5rem; color:var(--ps-primary); margin-bottom:14px;"></i>
                <h2 style="margin:0 0 10px; font-weight:900;">تعذر تحميل بيانات Play &amp; Study</h2>
                <p id="playStudyLoadErrorMessage" style="margin:0 0 20px; color:var(--ps-muted); line-height:1.8;"></p>
                <a href="${needsLogin ? 'login' : 'play-study'}" style="display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:11px 22px; border-radius:12px; background:var(--ps-primary); color:#fff; text-decoration:none; font-weight:800;">
                    <i class="fas ${needsLogin ? 'fa-right-to-bracket' : 'fa-rotate-right'}"></i>${needsLogin ? 'تسجيل الدخول' : 'إعادة المحاولة'}
                </a>
            </div>
        `;
        const messageEl = document.getElementById('playStudyLoadErrorMessage');
        if (messageEl) messageEl.textContent = message;
    }

    async function loadPlayStudyProfile() {
        const userId = getUserId();
        if (!userId) {
            Swal.fire({
                icon: 'warning',
                title: 'تسجيل الدخول مطلوب',
                text: 'يجب تسجيل الدخول كطالب لتتمكن من اللعب وجمع النقاط واستبدالها.',
                confirmButtonText: 'تسجيل الدخول'
            }).then(() => window.location.href = 'login');
            return;
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);
        let responseReceived = false;
        try {
            const res = await fetch('/api/play-study/profile', {
                credentials: 'include',
                cache: 'no-store',
                signal: controller.signal
            });
            const json = await res.json().catch(() => ({}));
            responseReceived = true;
            
            // Anti-Cheat Ban Detection:
            if (json.isBanned === true) {
                Swal.fire({
                    icon: 'error',
                    title: '🚫 تم إيقاف اللعبة وحسابك محظور',
                    text: json.message || 'لقد تم حظرك بسبب الغش!',
                    allowOutsideClick: false,
                    allowEscapeKey: false,
                    showConfirmButton: true,
                    confirmButtonText: 'العودة للرئيسية',
                    confirmButtonColor: '#e11d48'
                }).then(() => {
                    window.location.href = '/';
                });
                document.querySelector('.ps-container').innerHTML = `
                    <div style="grid-column:1/-1; background:#fee2e2; border:2px solid #ef4444; border-radius:20px; padding:40px; text-align:center; color:#991b1b;">
                        <i class="fas fa-ban" style="font-size:3.5rem; margin-bottom:16px;"></i>
                        <h2 style="margin:0 0 10px; font-weight:900;">لقد تم حظرك بسبب الغش!</h2>
                        <p style="margin:0; font-size:1.1rem; font-weight:700;">${json.message}</p>
                    </div>
                `;
                return;
            }

            if (res.status === 401) {
                showPlayStudyLoadError('انتهت جلسة تسجيل الدخول. سجّل الدخول مرة أخرى ثم أعد فتح الصفحة.', true);
                return;
            }

            if (!res.ok || !json.success || !json.data) {
                showPlayStudyLoadError(json.message || 'حصلت مشكلة أثناء تحميل بيانات النقاط والمحاضرات. حاول مرة أخرى.');
                return;
            }

            const d = json.data;
                currentGamePoints = Number(d.points) || 0;
                document.getElementById('hudPoints').textContent = d.points;
                document.getElementById('hudEnergy').textContent = `${d.dailyEnergy} / 4`;
                const walletBalanceInfo = document.getElementById('walletBalanceInfo');
                if (walletBalanceInfo) {
                    const balance = Number(d.walletBalance ?? currentUser?.balance) || 0;
                    walletBalanceInfo.textContent = `رصيد محفظتك: ${balance} جنيه · كل نقطتين = 1 جنيه · الحد الأقصى لكل تحويل ${MAX_WALLET_CONVERSION_POINTS} نقطة (${MAX_WALLET_CONVERSION_POINTS / 2} جنيه).`;
                }
                updateWalletConversionPreview();

                // Render redeemed coupons if any
                if (Array.isArray(d.redeemedCoupons) && d.redeemedCoupons.length > 0) {
                    document.getElementById('myCouponsList').style.display = 'block';
                    document.getElementById('couponsContainer').innerHTML = d.redeemedCoupons.map(c => `
                        <div style="background:var(--ps-card-alt); border:1px solid var(--ps-border); padding:8px 12px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; font-size:0.85rem;">
                            <span style="font-family:monospace; font-weight:900; color:#1a6bdb;">${c.code}</span>
                            <span style="font-weight:800; color:#10b981;">100 ج</span>
                        </div>
                    `).join('');
                }

                // Render Leaderboard
                eligibleLecturesList = d.eligibleLectures || [];
                renderWatchedLecturesGrid(eligibleLecturesList);
                const lb = d.leaderboard || [];
                const lbContainer = document.getElementById('leaderboardList');
                if (lb.length === 0) {
                    lbContainer.innerHTML = '<div style="text-align:center; padding:15px; color:var(--ps-muted); font-size:0.85rem;">ستظهر هنا أسماء الطلاب بعد جمع نقاط التحدي.</div>';
                } else {
                    lbContainer.innerHTML = lb.map((p, idx) => {
                        const rankClass = idx === 0 ? 'r1' : idx === 1 ? 'r2' : idx === 2 ? 'r3' : '';
                        return `
                            <div class="lb-item">
                                <div style="display:flex; align-items:center; gap:8px;">
                                    <span class="lb-rank ${rankClass}">${p.rank}</span>
                                    <span>${p.name}</span>
                                </div>
                                <span style="color:#f59e0b; font-weight:900;">${p.points} نقطة</span>
                            </div>
                        `;
                    }).join('');
                }
        } catch (err) {
            console.error('Failed to load play study profile:', err);
            showPlayStudyLoadError(!responseReceived
                ? (err.name === 'AbortError'
                    ? 'استغرق الاتصال وقتاً أطول من المعتاد. تحقق من الاتصال ثم حاول مرة أخرى.'
                    : 'تعذر الاتصال بالخادم. تحقق من الاتصال ثم حاول مرة أخرى.')
                : 'وصلت البيانات لكن تعذر عرضها. أعد تحميل الصفحة، وإذا تكررت المشكلة تواصل مع الدعم.');
        } finally {
            clearTimeout(timeoutId);
        }
    }

    
    function updateTopicsUI() {
        const container = document.getElementById('topicsChipsList');
        if (!container) return;
        
        let chipsHtml = `<button class="subject-btn ${selectedTopic === 'الكل' ? 'active' : ''}" style="padding:8px 16px; font-size:0.85rem;" data-topic="الكل" onclick="pickTopic('الكل', this)">🌟 شامل كل ما درسته</button>`;
        
        if (selectedSubject !== 'الكل' && availableTopicsMap[selectedSubject]) {
            availableTopicsMap[selectedSubject].forEach(t => {
                chipsHtml += `<button class="subject-btn ${selectedTopic === t ? 'active' : ''}" style="padding:8px 16px; font-size:0.85rem;" data-topic="${t}" onclick="pickTopic('${t}', this)">📌 ${t}</button>`;
            });
        }
        
        container.innerHTML = chipsHtml;
    }

    window.pickTopic = (topic, btn) => {
        selectedTopic = topic;
        document.querySelectorAll('#topicsChipsList .subject-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
    };

    
    function renderWatchedLecturesGrid(lectures) {
        const grid = document.getElementById('watchedLecturesGrid');
        if (!grid) return;

        if (!lectures || lectures.length === 0) {
            const btn = document.getElementById('btnLaunchQuiz');
            if (btn) {
                btn.disabled = true;
                btn.style.background = '#94a3b8';
                btn.style.cursor = 'not-allowed';
                btn.style.opacity = '0.7';
                document.getElementById('btnLaunchText').textContent = 'شاهد محاضرة أولاً لفتح التحدي';
            }

            grid.innerHTML = `
                <div style="grid-column:1/-1; background:rgba(26,107,219,0.04); border:1.5px dashed var(--ps-border); border-radius:16px; padding:30px 20px; text-align:center;">
                    <i class="fas fa-video-slash" style="font-size:2.2rem; color:var(--ps-primary); margin-bottom:10px;"></i>
                    <h4 style="margin:0 0 6px; font-weight:900; color:var(--ps-text);">لم تشاهد أي محاضرات بعد!</h4>
                    <p style="margin:0 0 16px; font-size:0.88rem; color:var(--ps-muted); font-weight:700;">
                        عندما تشاهد وتتم أي محاضرة على المنصة، ستظهر هنا فوراً لتمتحن على ما درسته بالضبط وتكسب النقاط!
                    </p>
                    <a href="courses" style="display:inline-flex; align-items:center; gap:6px; background:#1a6bdb; color:#fff; text-decoration:none; padding:8px 20px; border-radius:50px; font-size:0.85rem; font-weight:800;">
                        <i class="fas fa-play"></i> تصفح المحاضرات وابدأ المذاكرة
                    </a>
                </div>
            `;
            return;
        }

        const readyCount = lectures.filter(lecture => lecture.hasQuiz === true).length;
        const launchButton = document.getElementById('btnLaunchQuiz');
        const launchText = document.getElementById('btnLaunchText');
        if (launchButton) launchButton.disabled = true;
        if (launchText) launchText.textContent = readyCount
            ? 'اختر محاضرة جاهزة لبدء التحدي'
            : 'أسئلة المحاضرات لم تُرفع بعد';

        grid.innerHTML = lectures.map(lec => {
            const isSelected = selectedVideoId === lec.id;
            const hasQuiz = lec.hasQuiz === true;
            const safeId = escapeHtml(lec.id);
            return `
                <div class="watched-lec-card ${isSelected ? 'active' : ''}" data-quiz-ready="${hasQuiz}" ${hasQuiz ? `onclick="selectWatchedLecture('${safeId}', this)"` : 'aria-disabled="true" title="سيظهر التحدي بعد رفع أسئلته"'} style="background:var(--ps-card); border:${isSelected ? '2px solid #1a6bdb' : '1px solid var(--ps-border)'}; border-radius:16px; padding:14px; cursor:${hasQuiz ? 'pointer' : 'not-allowed'}; opacity:${hasQuiz ? '1' : '.72'}; transition:all 0.2s; position:relative;">
                    <div style="display:flex; align-items:center; gap:12px;">
                        <div style="width:40px; height:40px; border-radius:10px; background:linear-gradient(135deg,#1a6bdb,#00b894); color:#fff; display:grid; place-items:center; font-size:1.1rem; flex-shrink:0;">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div style="min-width:0; flex:1;">
                            <div style="font-weight:900; font-size:0.92rem; color:var(--ps-text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(lec.title)}</div>
                            <small style="color:var(--ps-muted); font-weight:800; font-size:0.75rem;"><i class="fas fa-eye"></i> تمت مشاهدتها</small>
                            <div style="margin-top:7px; font-size:.72rem; font-weight:900; color:${hasQuiz ? '#10b981' : 'var(--ps-muted)'};">${hasQuiz ? '✓ التحدي جاهز' : 'الأسئلة قيد الإعداد'}</div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    window.selectWatchedLecture = (videoId, cardEl) => {
        if (!cardEl || cardEl.dataset.quizReady !== 'true') return;
        selectedVideoId = videoId;
        document.querySelectorAll('.watched-lec-card').forEach(c => {
            c.style.borderColor = 'var(--ps-border)';
            c.style.background = 'var(--ps-card)';
        });
        if (cardEl) {
            cardEl.style.borderColor = '#1a6bdb';
            cardEl.style.background = 'rgba(26,107,219,0.06)';
        }
        
        // Enable Start Button
        const btn = document.getElementById('btnLaunchQuiz');
        const icon = document.getElementById('btnLaunchIcon');
        const text = document.getElementById('btnLaunchText');
        if (btn) {
            btn.disabled = false;
            btn.style.background = '#1A6BDB';
            btn.style.cursor = 'pointer';
            btn.style.opacity = '1';
            if (icon) icon.className = 'fas fa-play';
            if (text) text.textContent = 'ابدأ التحدي الآن (يستهلك 1 طاقة)';
        }
    };

    window.pickSubject = (sub, btn) => {
        selectedSubject = sub;
        selectedVideoId = null;
        const launchButton = document.getElementById('btnLaunchQuiz');
        if (launchButton) launchButton.disabled = true;
        const launchText = document.getElementById('btnLaunchText');
        if (launchText) launchText.textContent = 'اختر محاضرة جاهزة لبدء التحدي';
        document.querySelectorAll('.watched-lec-card').forEach(c => {
            c.style.borderColor = 'var(--ps-border)';
            c.style.background = 'var(--ps-card)';
        });
        document.querySelectorAll('.subject-pick-grid .subject-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
    };

    window.startPlayStudyQuiz = async () => {
        const userId = getUserId();
        if (!userId) return;

        if (!selectedVideoId) {
            Swal.fire({
                icon: 'warning',
                title: 'اختر محاضرة أولاً',
                text: 'اختر محاضرة شاهدتها وظهرت عليها علامة «التحدي جاهز». أسئلتها تكون مضافة مسبقاً من لوحة التحكم.'
            });
            return;
        }

        try {
            const res = await fetch('/api/play-study/start', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, subject: selectedSubject, videoId: selectedVideoId })
            });
            const data = await res.json();
            if (!data.success) {
                Swal.fire({
                    icon: data.isBanned ? 'error' : 'info',
                    title: 'تنبيه',
                    text: data.message
                });
                return;
            }

            currentQuiz = data;
            currentQIndex = 0;
            userAnswers = [];

            document.getElementById('quizLobbyView').style.display = 'none';
            document.getElementById('quizResultView').style.display = 'none';
            document.getElementById('quizPlayView').style.display = 'block';

            document.getElementById('hudEnergy').textContent = `${data.remainingEnergy} / 4`;
            document.getElementById('quizTotalCount').textContent = data.questions.length;
            renderQuestion();
        } catch (err) {
            console.error('Start quiz error:', err);
            Swal.fire({ icon: 'error', title: 'خطأ', text: 'تعذر بدء التحدي، حاول مجدداً.' });
        }
    };

    function renderQuestion() {
        if (!currentQuiz || !currentQuiz.questions[currentQIndex]) return;
        const q = currentQuiz.questions[currentQIndex];
        
        document.getElementById('qCurrentIndex').textContent = currentQIndex + 1;
        document.getElementById('qTitle').textContent = q.text;
        document.getElementById('quizSubjectLabel').textContent = `مادة: ${q.subject || selectedSubject}`;
        
        // Progress fill
        const pct = ((currentQIndex + 1) / currentQuiz.questions.length) * 100;
        document.getElementById('quizProgressFill').style.width = pct + '%';

        // Options
        const container = document.getElementById('qOptionsList');
        container.innerHTML = q.options.map((opt, idx) => `
            <button class="option-choice-btn" onclick="selectOption('${idx}', this)">
                <span style="width:24px; height:24px; border-radius:50%; background:rgba(0,0,0,0.06); display:grid; place-items:center; font-size:0.8rem; font-weight:800;">${idx + 1}</span>
                <span>${opt}</span>
            </button>
        `).join('');

        document.getElementById('btnNextQuestion').disabled = true;

        // Reset timer
        clearInterval(timerInterval);
        timeLeft = 25;
        document.getElementById('timerVal').textContent = timeLeft;
        timerInterval = setInterval(() => {
            timeLeft--;
            document.getElementById('timerVal').textContent = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                nextQuestion(); // auto advance
            }
        }, 1000);
    }

    window.selectOption = (optIndex, btn) => {
        document.querySelectorAll('.option-choice-btn').forEach(b => b.classList.remove('selected'));
        if (btn) btn.classList.add('selected');
        userAnswers[currentQIndex] = optIndex;
        document.getElementById('btnNextQuestion').disabled = false;
    };

    window.nextQuestion = () => {
        clearInterval(timerInterval);
        if (userAnswers[currentQIndex] === undefined) {
            userAnswers[currentQIndex] = '-1'; // timeout / skipped
        }

        currentQIndex++;
        if (currentQIndex < currentQuiz.questions.length) {
            renderQuestion();
        } else {
            submitQuizResults();
        }
    };

    async function submitQuizResults() {
        const userId = getUserId();
        try {
            const res = await fetch('/api/play-study/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId,
                    quizToken: currentQuiz.quizToken,
                    userAnswers
                })
            });
            const data = await res.json();
            if (data.success) {
                document.getElementById('quizPlayView').style.display = 'none';
                document.getElementById('quizResultView').style.display = 'block';

                document.getElementById('resPercentage').textContent = data.percentage + '%';
                document.getElementById('resEarnedPoints').textContent = `+${data.pointsEarned} نقطة`;

                if (data.percentage === 100) {
                    document.getElementById('resultIcon').textContent = '🥇';
                    document.getElementById('resultHeading').textContent = 'علامة كاملة خارقة! مبروك!';
                    document.getElementById('resultMsg').textContent = `أجبت على ${data.score} من ${data.totalCount} أسئلة بشكل صحيح تماماً وكسبت 10 نقاط كاملة!`;
                } else if (data.percentage >= 70) {
                    document.getElementById('resultIcon').textContent = '🥈';
                    document.getElementById('resultHeading').textContent = 'أداء رائع ومتميز!';
                    document.getElementById('resultMsg').textContent = `أجبت على ${data.score} من ${data.totalCount} أسئلة صحيحة وتجاوزت نسبة 70% وكسبت 5 نقاط!`;
                } else {
                    document.getElementById('resultIcon').textContent = '💪';
                    document.getElementById('resultHeading').textContent = 'محاولة جيدة، حظ أفضل في المرة القادمة!';
                    document.getElementById('resultMsg').textContent = `حصلت على ${data.percentage}%. تحتاج إلى 70% على الأقل لكسب النقاط.`;
                }

                loadPlayStudyProfile();
            }
        } catch (err) {
            console.error('Submit quiz error:', err);
        }
    }

    
    window.confirmExitQuiz = async () => {
        const res = await Swal.fire({
            title: 'هل تريد الانسحاب حقاً؟',
            text: 'إذا خرجت الآن، سيتم اعتبار المحاولة مكتملة وسيتم خصمها من محاولاتك اليومية (4/4) ولن تكسب أي نقاط!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'نعم، انسحاب وخروج',
            cancelButtonText: 'متابعة التحدي',
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#1a6bdb'
        });

        if (res.isConfirmed) {
            clearInterval(timerInterval);
            document.getElementById('quizPlayView').style.display = 'none';
            document.getElementById('quizLobbyView').style.display = 'block';

            // Reset selection
            selectedVideoId = null;
            document.querySelectorAll('.watched-lec-card').forEach(c => {
                c.style.borderColor = 'var(--ps-border)';
                c.style.background = 'var(--ps-card)';
            });
            const btn = document.getElementById('btnLaunchQuiz');
            if (btn) {
                btn.disabled = true;
                btn.style.background = '#94a3b8';
                btn.style.cursor = 'not-allowed';
                btn.style.opacity = '0.85';
                document.getElementById('btnLaunchText').textContent = 'اختر محاضرة جاهزة لبدء التحدي';
                document.getElementById('btnLaunchIcon').className = 'fas fa-lock';
            }

            Swal.fire({
                icon: 'info',
                title: 'تم الانسحاب',
                text: 'تم إنهاء الجلسة واحتساب المحاولة المستهلكة من رصيد الطاقة اليومي.',
                timer: 2000,
                showConfirmButton: false
            });

            loadPlayStudyProfile();
        }
    };

    window.returnToLobby = () => {
        document.getElementById('quizResultView').style.display = 'none';
        document.getElementById('quizLobbyView').style.display = 'block';
    };

    window.redeemPointsToWallet = async () => {
        const userId = getUserId();
        const input = document.getElementById('walletPointsInput');
        const points = Number(input?.value);
        if (!userId || !Number.isSafeInteger(points) || points < 2 ||
            points % 2 !== 0 || points > MAX_WALLET_CONVERSION_POINTS || points > currentGamePoints) {
            updateWalletConversionPreview();
            return;
        }

        const amount = points / 2;
        const confirmation = await Swal.fire({
            title: 'تحويل نقاط اللعبة؟',
            text: `سيتم خصم ${points} نقطة وإضافة ${amount} جنيه إلى محفظتك.`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'تحويل الآن',
            cancelButtonText: 'إلغاء'
        });
        if (!confirmation.isConfirmed) return;

        const button = document.getElementById('btnConvertWallet');
        button.disabled = true;
        try {
            const response = await fetch('/api/play-study/redeem', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ target: 'wallet', points })
            });
            const data = await response.json();
            if (!response.ok || !data.success) throw new Error(data.message || 'تعذر تحويل النقاط.');

            if (currentUser && Number.isFinite(Number(data.balance))) {
                currentUser.balance = Number(data.balance);
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                const navbarBalance = document.getElementById('navbarWalletBalance');
                if (navbarBalance) navbarBalance.textContent = currentUser.balance.toLocaleString('ar-EG');
                const walletBalanceInfo = document.getElementById('walletBalanceInfo');
                if (walletBalanceInfo) {
                    walletBalanceInfo.textContent = `رصيد محفظتك: ${currentUser.balance} جنيه · كل نقطتين = 1 جنيه.`;
                }
            }
            input.value = '';
            await Swal.fire({
                icon: 'success',
                title: 'تم التحويل بنجاح',
                text: data.message
            });
            await loadPlayStudyProfile();
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'تعذر التحويل', text: error.message || 'حاول مرة أخرى.' });
        } finally {
            updateWalletConversionPreview();
        }
    };

    document.getElementById('walletPointsInput')?.addEventListener('input', updateWalletConversionPreview);
    document.addEventListener('DOMContentLoaded', loadPlayStudyProfile);
})();
