(()=>{const s={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function i(e){return String(e??"").replace(/[&<>"']/g,r=>s[r])}function n(e,r){const a=i(e.name||"مدرس EDGE"),t=i(e.subjectAr||"مدرس المادة"),m=i(!r||/(?:^|\/)man\.webp(?:\?|$)/i.test(r)?"/imges/teacher-placeholder.svg":r);return`<a class="teacher-card teacher-directory-card" href="${"teacher-profile?id="+encodeURIComponent(e._id)}" aria-label="عرض صفحة ${a}">
            <div class="teacher-avatar-container"><div class="teacher-avatar">
                <img src="${m}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='/imges/teacher-placeholder.svg'">
            </div></div>
            <div class="teacher-card-meta"><div class="teacher-card-info">
                <h3 class="teacher-name">${a}</h3><span class="teacher-subject">${t}</span>
            </div><span class="teacher-directory-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg></span></div>
        </a>`}function d(e,r={dateStyle:"medium",timeStyle:"short"}){const a=new Date(e);return Number.isNaN(a.getTime())?"":a.toLocaleString("ar-EG",r)}function c(e,r="ج.م"){const a=Number(e);return Number.isFinite(a)?`${a.toLocaleString("ar-EG")} ${r}`:`0 ${r}`}function l(e,r,a="جاري التحميل..."){e&&(r?(e.dataset.edgeOrigHtml||(e.dataset.edgeOrigHtml=e.innerHTML),e.disabled=!0,e.classList.add("is-loading"),e.setAttribute("aria-busy","true"),e.innerHTML=`<span class="edge-btn-spinner" aria-hidden="true"></span><span>${i(a)}</span>`):(e.disabled=!1,e.classList.remove("is-loading"),e.removeAttribute("aria-busy"),e.dataset.edgeOrigHtml&&(e.innerHTML=e.dataset.edgeOrigHtml,delete e.dataset.edgeOrigHtml)))}function o(e,{icon:r="fa-inbox",title:a="لا توجد بيانات حالياً",message:t=""}={}){e&&(e.innerHTML=`
            <div class="edge-empty-state" role="status">
                <i class="fas ${i(r)}" aria-hidden="true"></i>
                <h3>${i(a)}</h3>
                ${t?`<p>${i(t)}</p>`:""}
            </div>
        `)}function g(e,{title:r="تعذر تحميل البيانات",message:a="حدث خطأ أثناء الاتصال بالخادم. حاول مرة أخرى."}={}){e&&(e.innerHTML=`
            <div class="edge-error-state" role="alert">
                <i class="fas fa-circle-exclamation" aria-hidden="true"></i>
                <h3>${i(r)}</h3>
                <p>${i(a)}</p>
            </div>
        `)}function h(e,r=4){if(!e)return;const a=Array.from({length:Math.max(1,Number(r)||4)},()=>'<div class="edge-skeleton-line" aria-hidden="true"></div>').join("");e.innerHTML=`<div class="edge-skeleton-stack" role="status" aria-label="جاري التحميل">${a}</div>`}window.EdgeUI=Object.assign(window.EdgeUI||{},{escapeHtml:i,teacherCard:n,formatDateAr:d,formatCurrency:c,setButtonLoading:l,renderEmptyState:o,renderErrorState:g,renderSkeletonRows:h})})();
