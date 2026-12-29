(()=>{const s={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function a(e){return String(e??"").replace(/[&<>"']/g,r=>s[r])}function n(e,r={dateStyle:"medium",timeStyle:"short"}){const i=new Date(e);return Number.isNaN(i.getTime())?"":i.toLocaleString("ar-EG",r)}function d(e,r="ج.م"){const i=Number(e);return Number.isFinite(i)?`${i.toLocaleString("ar-EG")} ${r}`:`0 ${r}`}function l(e,r,i="جاري التحميل..."){e&&(r?(e.dataset.edgeOrigHtml||(e.dataset.edgeOrigHtml=e.innerHTML),e.disabled=!0,e.classList.add("is-loading"),e.setAttribute("aria-busy","true"),e.innerHTML=`<span class="edge-btn-spinner" aria-hidden="true"></span><span>${a(i)}</span>`):(e.disabled=!1,e.classList.remove("is-loading"),e.removeAttribute("aria-busy"),e.dataset.edgeOrigHtml&&(e.innerHTML=e.dataset.edgeOrigHtml,delete e.dataset.edgeOrigHtml)))}function g(e,{icon:r="fa-inbox",title:i="لا توجد بيانات حالياً",message:t=""}={}){e&&(e.innerHTML=`
            <div class="edge-empty-state" role="status">
                <i class="fas ${a(r)}" aria-hidden="true"></i>
                <h3>${a(i)}</h3>
                ${t?`<p>${a(t)}</p>`:""}
            </div>
        `)}function c(e,{title:r="تعذر تحميل البيانات",message:i="حدث خطأ أثناء الاتصال بالخادم. حاول مرة أخرى."}={}){e&&(e.innerHTML=`
            <div class="edge-error-state" role="alert">
                <i class="fas fa-circle-exclamation" aria-hidden="true"></i>
                <h3>${a(r)}</h3>
                <p>${a(i)}</p>
            </div>
        `)}function f(e,r=4){if(!e)return;const i=Array.from({length:Math.max(1,Number(r)||4)},()=>'<div class="edge-skeleton-line" aria-hidden="true"></div>').join("");e.innerHTML=`<div class="edge-skeleton-stack" role="status" aria-label="جاري التحميل">${i}</div>`}window.EdgeUI=Object.assign(window.EdgeUI||{},{escapeHtml:a,formatDateAr:n,formatCurrency:d,setButtonLoading:l,renderEmptyState:g,renderErrorState:c,renderSkeletonRows:f})})();
