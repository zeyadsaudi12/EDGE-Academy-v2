
/* ------------------------------------------------------------------ *
 *  RAG Admin Panel – رفع وحذف ملفات PDF للمساعد الذكي                *
 * ------------------------------------------------------------------ */

let chatKnowledgeEntries = [];
let editingChatKnowledgeId = '';

function chatKnowledgeRequestOptions(method = 'GET', body) {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
    const options = { method, headers: { Authorization: `Bearer ${token}` } };
    if (body !== undefined) {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(body);
    }
    return options;
}

async function loadChatKnowledge() {
    const container = document.getElementById('chat-knowledge-list');
    if (!container) return;
    container.innerHTML = '<p style="color:var(--txt3);text-align:center;padding:20px;">⏳ جاري تحميل المعلومات...</p>';
    try {
        const apiBase = typeof API !== 'undefined' ? API : '';
        const response = await fetch(`${apiBase}/api/admin/chat-knowledge`, chatKnowledgeRequestOptions());
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || 'تعذر تحميل المعلومات');
        chatKnowledgeEntries = Array.isArray(data.entries) ? data.entries : [];
        renderChatKnowledge();
    } catch (error) {
        container.innerHTML = `<p style="color:#ef4444;text-align:center;padding:20px;">❌ ${escapeHtml(error.message)}</p>`;
    }
}

function renderChatKnowledge() {
    const container = document.getElementById('chat-knowledge-list');
    if (!container) return;
    if (!chatKnowledgeEntries.length) {
        container.innerHTML = '<p style="color:var(--txt3);text-align:center;padding:24px;">لا توجد معلومات مضافة بعد. ابدأ بإضافة سؤال وإجابته من النموذج بالأعلى.</p>';
        return;
    }
    container.innerHTML = chatKnowledgeEntries.map(entry => `
        <article class="rag-file-card" style="align-items:flex-start;gap:14px;">
            <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong style="color:var(--txt);font-size:14px;">${escapeHtml(entry.title)}</strong>
                    <span style="font-size:10px;padding:3px 8px;border-radius:20px;background:${entry.active ? 'rgba(16,185,129,.13)' : 'rgba(148,163,184,.14)'};color:${entry.active ? '#10b981' : 'var(--txt3)'};">${entry.active ? 'فعّالة' : 'متوقفة'}</span>
                </div>
                ${entry.question ? `<p style="font-size:12px;color:var(--txt2);margin:8px 0 4px;">السؤال: ${escapeHtml(entry.question)}</p>` : ''}
                ${entry.keywords ? `<p style="font-size:11px;color:var(--txt3);margin:4px 0;">كلمات مفتاحية: ${escapeHtml(entry.keywords)}</p>` : ''}
                <p style="font-size:12px;color:var(--txt2);margin:8px 0 0;white-space:pre-wrap;">${escapeHtml(entry.answer)}</p>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
                <button class="edge-button edge-button--secondary btn-ghost" style="padding:6px 10px;" onclick="editChatKnowledge('${entry._id}')" title="تعديل">تعديل</button>
                <button class="rag-delete-btn" onclick="deleteChatKnowledge('${entry._id}')"><i class="ti ti-trash"></i> حذف</button>
            </div>
        </article>
    `).join('');
}

function clearChatKnowledgeForm() {
    ['title', 'question', 'keywords', 'answer'].forEach(key => {
        const input = document.getElementById(`chat-knowledge-${key}`);
        if (input) input.value = '';
    });
    const active = document.getElementById('chat-knowledge-active');
    if (active) active.checked = true;
    editingChatKnowledgeId = '';
    document.getElementById('chat-knowledge-form-title').textContent = '✍️ أضف معلومة أو سؤال وجواب للبوت';
    document.getElementById('chat-knowledge-save').textContent = 'حفظ المعلومة';
    document.getElementById('chat-knowledge-cancel').style.display = 'none';
}

function editChatKnowledge(id) {
    const entry = chatKnowledgeEntries.find(item => item._id === id);
    if (!entry) return;
    editingChatKnowledgeId = id;
    document.getElementById('chat-knowledge-title').value = entry.title || '';
    document.getElementById('chat-knowledge-question').value = entry.question || '';
    document.getElementById('chat-knowledge-keywords').value = entry.keywords || '';
    document.getElementById('chat-knowledge-answer').value = entry.answer || '';
    document.getElementById('chat-knowledge-active').checked = entry.active !== false;
    document.getElementById('chat-knowledge-form-title').textContent = '✏️ تعديل معلومة البوت';
    document.getElementById('chat-knowledge-save').textContent = 'حفظ التعديل';
    document.getElementById('chat-knowledge-cancel').style.display = 'inline-flex';
    document.getElementById('chat-knowledge-title').focus();
}

function cancelChatKnowledgeEdit() {
    clearChatKnowledgeForm();
}

async function saveChatKnowledge() {
    const payload = {
        title: document.getElementById('chat-knowledge-title').value.trim(),
        question: document.getElementById('chat-knowledge-question').value.trim(),
        keywords: document.getElementById('chat-knowledge-keywords').value.trim(),
        answer: document.getElementById('chat-knowledge-answer').value.trim(),
        active: document.getElementById('chat-knowledge-active').checked
    };
    if (!payload.title || !payload.answer) {
        Swal.fire({ icon: 'warning', title: 'أكمل البيانات المطلوبة', text: 'العنوان والإجابة مطلوبان.' });
        return;
    }

    const button = document.getElementById('chat-knowledge-save');
    button.disabled = true;
    button.textContent = '⏳ جاري الحفظ...';
    try {
        const apiBase = typeof API !== 'undefined' ? API : '';
        const url = `${apiBase}/api/admin/chat-knowledge${editingChatKnowledgeId ? `/${encodeURIComponent(editingChatKnowledgeId)}` : ''}`;
        const response = await fetch(url, chatKnowledgeRequestOptions(editingChatKnowledgeId ? 'PUT' : 'POST', payload));
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || 'تعذر حفظ المعلومة');
        clearChatKnowledgeForm();
        await loadChatKnowledge();
        Swal.fire({ icon: 'success', title: 'تم حفظ المعلومة', text: 'أصبحت متاحة للبوت.', timer: 1700, showConfirmButton: false });
    } catch (error) {
        Swal.fire({ icon: 'error', title: 'لم يتم الحفظ', text: error.message });
    } finally {
        button.disabled = false;
        button.textContent = editingChatKnowledgeId ? 'حفظ التعديل' : 'حفظ المعلومة';
    }
}

async function deleteChatKnowledge(id) {
    const entry = chatKnowledgeEntries.find(item => item._id === id);
    const result = await Swal.fire({
        title: 'حذف المعلومة؟',
        text: `سيُحذف "${entry?.title || 'هذه المعلومة'}" من معرفة البوت.`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'نعم، احذف',
        cancelButtonText: 'إلغاء',
        confirmButtonColor: '#ef4444'
    });
    if (!result.isConfirmed) return;
    try {
        const apiBase = typeof API !== 'undefined' ? API : '';
        const response = await fetch(`${apiBase}/api/admin/chat-knowledge/${encodeURIComponent(id)}`, chatKnowledgeRequestOptions('DELETE'));
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || 'تعذر حذف المعلومة');
        await loadChatKnowledge();
        Swal.fire({ icon: 'success', title: 'تم حذف المعلومة', timer: 1400, showConfirmButton: false });
    } catch (error) {
        Swal.fire({ icon: 'error', title: 'لم يتم الحذف', text: error.message });
    }
}

/** تحميل قائمة الملفات المرفوعة */
async function loadRagFiles() {
    const container = document.getElementById('rag-files-list');
    if (!container) return;
    container.innerHTML = '<p style="color:var(--txt2);text-align:center;padding:20px;">⏳ جاري التحميل...</p>';

    try {
        const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
        const apiBase = typeof API !== 'undefined' ? API : '';
        const res = await fetch(`${apiBase}/api/admin/rag/list-pdfs`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();

        if (!data.success || !data.files?.length) {
            container.innerHTML = '<p style="color:var(--txt3);text-align:center;padding:30px;">📂 لا توجد ملفات مرفوعة بعد</p>';
            return;
        }

        container.innerHTML = data.files.map(f => `
            <div class="rag-file-card" id="ragfile-${f.id}">
                <div class="rag-file-info">
                    <i class="ti ti-file-type-pdf" style="color:#ef4444;font-size:22px;"></i>
                    <div>
                        <div class="rag-file-name">${f.fileName || f.id}</div>
                        <div class="rag-file-meta">${f.chunks} مقطع نصي • ${new Date(f.uploadedAt).toLocaleDateString('ar-EG')}</div>
                    </div>
                </div>
                <button class="rag-delete-btn" onclick="deleteRagFile('${f.id}', '${f.fileName || f.id}')">
                    <i class="ti ti-trash"></i> حذف
                </button>
            </div>
        `).join('');
    } catch (err) {
        container.innerHTML = `<p style="color:#ef4444;text-align:center;padding:20px;">❌ خطأ في تحميل الملفات: ${err.message}</p>`;
    }
}

/** رفع ملف PDF جديد */
async function uploadRagPDF() {
    const fileInput = document.getElementById('rag-upload-input');
    const statusEl = document.getElementById('rag-upload-status');
    const uploadBtn = document.getElementById('rag-upload-btn');

    if (!fileInput?.files?.length) {
        Swal.fire({ icon: 'warning', title: 'اختر ملف PDF أولاً' });
        return;
    }

    const file = fileInput.files[0];
    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
        Swal.fire({ icon: 'error', title: 'يُسمح بملفات PDF فقط' });
        return;
    }

    uploadBtn.disabled = true;
    uploadBtn.textContent = '⏳ جاري الرفع...';
    statusEl.textContent = '';

    const formData = new FormData();
    formData.append('pdf', file);

    try {
        const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
        const apiBase = typeof API !== 'undefined' ? API : '';
        const res = await fetch(`${apiBase}/api/admin/rag/upload-pdf`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
            body: formData
        });
        const data = await res.json();

        if (data.success) {
            statusEl.innerHTML = `<span style="color:#06d6a0;">✅ تم الرفع! ${data.chunks} مقطع نصي تم استخراجه</span>`;
            fileInput.value = '';
            await loadRagFiles();
        } else {
            statusEl.innerHTML = `<span style="color:#ef4444;">❌ ${data.message || 'فشل الرفع'}</span>`;
        }
    } catch (err) {
        statusEl.innerHTML = `<span style="color:#ef4444;">❌ خطأ في الاتصال: ${err.message}</span>`;
    } finally {
        uploadBtn.disabled = false;
        uploadBtn.textContent = '📤 رفع الملف';
    }
}

/** حذف ملف PDF */
async function deleteRagFile(fileId, fileName) {
    const res = await Swal.fire({
        title: `حذف: ${fileName}`,
        text: 'سيُحذف الملف وكل المعلومات المستخرجة منه. هل أنت متأكد؟',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'نعم، احذف',
        cancelButtonText: 'إلغاء',
        confirmButtonColor: '#ef4444'
    });
    if (!res.isConfirmed) return;

    try {
        const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
        const apiBase = typeof API !== 'undefined' ? API : '';
        const r = await fetch(`${apiBase}/api/admin/rag/delete-pdf/${encodeURIComponent(fileId)}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });
        const data = await r.json();
        if (data.success) {
            Swal.fire({ icon: 'success', title: 'تم الحذف', timer: 1500, showConfirmButton: false });
            await loadRagFiles();
        } else {
            Swal.fire({ icon: 'error', title: 'فشل الحذف', text: data.message });
        }
    } catch (err) {
        Swal.fire({ icon: 'error', title: 'خطأ', text: err.message });
    }
}
