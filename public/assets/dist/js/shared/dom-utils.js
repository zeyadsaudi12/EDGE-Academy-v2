(()=>{const i={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function t(e){return String(e??"").replace(/[&<>"']/g,a=>i[a])}function n(e,a){const r=t(e.name||"مدرس EDGE"),s=t(e.subjectAr||"مدرس المادة"),u=t(!a||/(?:^|\/)man\.webp(?:\?|$)/i.test(a)?"/imges/teacher-placeholder.svg":a);return`<a class="teacher-card teacher-directory-card" href="${"teacher-profile?id="+encodeURIComponent(e._id)}" aria-label="عرض صفحة ${r}">
            <div class="teacher-avatar-container"><div class="teacher-avatar">
                <img src="${u}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='/imges/teacher-placeholder.svg'">
            </div><span class="teacher-card-subject-tag">${s}</span></div>
            <div class="teacher-card-meta"><div class="teacher-card-info">
                <h3 class="teacher-name">${r}</h3><span class="teacher-subject">${s}</span>
            </div><span class="teacher-card-action">عرض الملف الشخصي <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg></span></div>
        </a>`}function d(e,a={dateStyle:"medium",timeStyle:"short"}){const r=new Date(e);return Number.isNaN(r.getTime())?"":r.toLocaleString("ar-EG",a)}function c(e,a="ج.م"){const r=Number(e);return Number.isFinite(r)?`${r.toLocaleString("ar-EG")} ${a}`:`0 ${a}`}function l(e,a,r="جاري التحميل..."){e&&(a?(e.dataset.edgeOrigHtml||(e.dataset.edgeOrigHtml=e.innerHTML),e.disabled=!0,e.classList.add("is-loading"),e.setAttribute("aria-busy","true"),e.innerHTML=`<span class="edge-btn-spinner" aria-hidden="true"></span><span>${t(r)}</span>`):(e.disabled=!1,e.classList.remove("is-loading"),e.removeAttribute("aria-busy"),e.dataset.edgeOrigHtml&&(e.innerHTML=e.dataset.edgeOrigHtml,delete e.dataset.edgeOrigHtml)))}function o(e,{icon:a="fa-inbox",title:r="لا توجد بيانات حالياً",message:s=""}={}){e&&(e.innerHTML=`
            <div class="edge-empty-state" role="status">
                <i class="fas ${t(a)}" aria-hidden="true"></i>
                <h3>${t(r)}</h3>
                ${s?`<p>${t(s)}</p>`:""}
            </div>
        `)}function g(e,{title:a="تعذر تحميل البيانات",message:r="حدث خطأ أثناء الاتصال بالخادم. حاول مرة أخرى."}={}){e&&(e.innerHTML=`
            <div class="edge-error-state" role="alert">
                <i class="fas fa-circle-exclamation" aria-hidden="true"></i>
                <h3>${t(a)}</h3>
                <p>${t(r)}</p>
            </div>
        `)}function h(e,a=4){if(!e)return;const r=Array.from({length:Math.max(1,Number(a)||4)},()=>'<div class="edge-skeleton-line" aria-hidden="true"></div>').join("");e.innerHTML=`<div class="edge-skeleton-stack" role="status" aria-label="جاري التحميل">${r}</div>`}window.EdgeUI=Object.assign(window.EdgeUI||{},{escapeHtml:t,teacherCard:n,formatDateAr:d,formatCurrency:c,setButtonLoading:l,renderEmptyState:o,renderErrorState:g,renderSkeletonRows:h})})();
