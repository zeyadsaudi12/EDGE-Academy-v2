/* EDGE Academy — Codes Management Module (extracted from script.js) */

// ==========================================

// 15. Codes Management (Admin Code Generator)

// ==========================================

function handleGenerateCodes(event) {

    event.preventDefault();

    const form = event.target;

    const videoIndex = form.querySelector('select').value;

    const count = parseInt(form.querySelector('input[name="count"]').value);

    const value = parseInt(form.querySelector('input[name="price"]').value);

    if (!videoIndex) {

        alert('❌ يرجى اختيار فيديو');

        return;

    }

    const selectedVideo = videos.find(v => v._id === videoIndex);

    const videoTitle = selectedVideo ? selectedVideo.title : 'فيديو';

    fetch(`${API_URL}/api/codes/generate`, {

        method: 'POST',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ videoId: videoIndex, videoTitle, count, value })

    }).then(res => res.json())

        .then(data => {

            if (data.success) {

                alert('✅ تم توليد ' + data.codes.length + ' أكواد بنجاح!');

                form.reset();

                loadDataFromDB().then(() => {

                    displayCodes();

                    exportCodes(videoIndex);

                });

            } else {

                alert('✅ تم توليد ' + data.codes.length + ' أكواد بنجاح!');

            }

        })

        .catch(err => {

            alert('❌ خطأ في الاتصال بقاعدة البيانات');

            console.error(err);

        });

}

function toggleCode(codeId) {

    const code = codes.find(c => c._id === codeId);

    if (!code) return;

    fetch(`${API_URL}/api/codes/${codeId}`, {

        method: 'PUT',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ used: !code.used })

    }).then(res => res.json())

        .then(data => {

            if (data.success) {

                loadDataFromDB().then(() => displayCodes());

            } else {

                alert('❌ خطأ: ' + data.message);

            }

        })

        .catch(err => console.error(err));

}

function deleteCode(codeId) {

    if (!confirm('هل أنت متأكد من حذف هذا الكود؟')) return;

    fetch(`${API_URL}/api/codes/${codeId}`, {

        method: 'DELETE'

    }).then(res => res.json())

        .then(data => {

            if (data.success) {

                loadDataFromDB().then(() => displayCodes());

            } else {

                alert('❌ خطأ: ' + data.message);

            }

        })

        .catch(err => console.error(err));

}

function clearAllCodes() {

    if (!confirm('هل أنت متأكد من مسح جميع الأكواد؟')) return;

    fetch(`${API_URL}/api/codes`, {

        method: 'DELETE'

    }).then(res => res.json())

        .then(data => {

            if (data.success) {

                loadDataFromDB().then(() => {

                    displayCodes();

                    alert('✅ تم مسح جميع الأكواد');

                });

            }

        })

        .catch(err => console.error(err));

}

function displayCodes() {

    const codesList = document.getElementById('codes-list');

    if (!codesList) return;

    codesList.innerHTML = '<h3 id="codes">الأكواد <button onclick="clearAllCodes()" style="float:right; font-size:0.8rem;">مسح جميع الأكواد</button></h3>';

    const activated = codes.filter(c => c.used || c.views > 0);

    const notActivated = codes.filter(c => !(c.used || c.views > 0));

    if (activated.length > 0) {

        codesList.innerHTML += '<h4>الأكواد المفعلة</h4>';

        activated.forEach(c => {

            codesList.innerHTML += `<div class="code-item">

                <div class="code-field">

                    <label>الكود:</label>

                    <input type="text" value="${c.code}" readonly>

                </div>

                <div class="code-field">

                    <label>القيمة:</label>

                    <input type="text" value="${c.value} جنيه" readonly>

                </div>

                <div class="code-field">

                    <label>المشاهدات:</label>

                    <input type="text" value="${c.views}/1" readonly>

                </div>

                <div class="code-field">

                    <label>الفيديو:</label>

                    <input type="text" value="${c.videoTitle}" readonly>

                </div>

                <div class="code-field">

                    <label>الإجراءات:</label>

                    <button onclick="toggleCode('${c._id}')">إلغاء التفعيل</button>

                    <button onclick="deleteCode('${c._id}')">حذف</button>

                </div>

            </div>`;

        });

    }

    if (notActivated.length > 0) {

        codesList.innerHTML += '<h4>الأكواد غير المفعلة</h4>';

        notActivated.forEach(c => {

            codesList.innerHTML += `<div class="code-item">

                <div class="code-field">

                    <label>الكود:</label>

                    <input type="text" value="${c.code}" readonly>

                </div>

                <div class="code-field">

                    <label>القيمة:</label>

                    <input type="text" value="${c.value} جنيه" readonly>

                </div>

                <div class="code-field">

                    <label>الفيديو:</label>

                    <input type="text" value="${c.videoTitle}" readonly>

                </div>

                <div class="code-field">

                    <label>الإجراءات:</label>

                    <button onclick="toggleCode('${c._id}')">تفعيل</button>

                    <button onclick="deleteCode('${c._id}')">حذف</button>

                </div>

            </div>`;

        });

    }

    if (activated.length === 0 && notActivated.length === 0) {

        codesList.innerHTML += '<p>لا توجد أكواد.</p>';

    }

}

function exportCodes(videoId) {

    const videoCodes = codes.filter(c => c.videoId === videoId);

    if (!videoCodes || videoCodes.length === 0) {

        alert("لا توجد أكواد لهذا الفيديو لتصديرها.");

        return;

    }

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";

    csvContent += "الكود,القيمة,الفيديو,الحالة,المشاهدات\n";

    videoCodes.forEach(c => {

        const status = c.used ? "مستعمل" : "غير مستعمل";

        csvContent += `${c.code},${c.value},"${c.videoTitle}",${status},${c.views}/1\n`;

    });

    const encodedUri = encodeURI(csvContent);

    const link = document.createElement("a");

    link.setAttribute("href", encodedUri);

    link.setAttribute("download", `codes_${Date.now()}.csv`);

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

}

function setPrice(videoId) {

    const video = videos.find(v => v._id === videoId);

    if (video) {

        const prEl = document.getElementById('code-price');

        if (prEl) prEl.value = video.price;

    }

}

function populateVideoSelect() {

    const select = document.querySelector('#generate-codes select');

    if (!select) return;

    select.innerHTML = '<option value="">-- اختر فيديو --</option>';

    videos.forEach(v => {

        select.innerHTML += `<option value="${v._id}">${v.title}</option>`;

    });

}

function checkCenterCode() {

    const codeInput = document.getElementById('centerCode');

    const preview = document.getElementById('codePreview');

    if (!codeInput || !preview) return;

    const codeStr = codeInput.value.trim().toUpperCase();

    if (!codeStr) { alert('❌ يرجى إدخال الكود'); return; }

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser) { alert('❌ يجب تسجيل الدخول أولاً'); window.location.href = 'login'; window.location.href = 'login'; return; }

    fetch(`${API_URL}/api/codes/verify`, {

        method: 'POST',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ codeStr, videoId: null, studentId: currentUser._id })

    })

        .then(res => res.json())

        .then(data => {

            if (data.success) {

                const code = data.code;

                preview.style.display = 'block';

                preview.innerHTML = `

                <div style="padding: 16px;">

                    <h4 style="color: var(--primary-green); margin-bottom: 8px;">✅ كود صحيح!</h4>

                    <p><strong>الفيديو:</strong> ${code.videoTitle || 'â€”'}</p>

                    <p><strong>المشاهدات المتبقية:</strong> ${1 - (code.views || 0)} / 1</p>

                    <p><strong>القيمة:</strong> ${code.value || 0} ج.م</p>

                    <button onclick="window.location.href = 'watch?videoId=${code.videoId}&code=${code.code}'"

                            class="edge-button edge-button--primary btn-fill" style="margin-top: 12px; width: 100%;">

                        مشاهدة الفيديو الآن

                    </button>

                </div>`;

            } else {

                preview.style.display = 'block';

                preview.innerHTML = `<p style="color:red; padding:16px;">âŒ ${data.message || 'كود غير صحيح'}</p>`;

            }

        })

        .catch(() => {

            preview.style.display = 'block';

            preview.innerHTML = '<p style="color:red; padding:16px;">âŒ خطأ في الاتصال بالسيرفر</p>';

        });

}

