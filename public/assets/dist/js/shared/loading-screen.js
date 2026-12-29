(()=>{const r="edge_loader_seen",s=["رحلتك نحو التفوق تبدأ من هنا","بنجهزلك تجربة تعليمية تستحقها"];let t=null,l=0,o=null,a=null;function c(){try{return document.body?.classList.contains("dark-mode")?!0:localStorage.getItem("theme")==="dark"}catch{return!1}}function m(){if(t&&document.body.contains(t))return t;const e=document.createElement("div");e.id="edgeLoadingScreen",e.className="edge-loader-overlay",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.setAttribute("aria-label","جاري تجهيز المنصة"),e.setAttribute("dir","rtl"),c()&&e.classList.add("is-dark");const n=s[Math.floor(Math.random()*s.length)];return e.innerHTML=`
            <div class="edge-loader-bg-orb edge-loader-bg-orb--1" aria-hidden="true"></div>
            <div class="edge-loader-bg-orb edge-loader-bg-orb--2" aria-hidden="true"></div>
            <div class="edge-loader-card">
                <div class="edge-loader-brand">
                    <img class="edge-loader-logo edge-loader-logo--light" src="/imges/logo-light-mode.png" alt="EDGE Academy" decoding="async" onerror="this.style.display='none'">
                    <img class="edge-loader-logo edge-loader-logo--dark" src="/imges/logo-dark-mode.png" alt="EDGE Academy" decoding="async" onerror="this.style.display='none'">
                </div>
                <p class="edge-loader-title">${n}</p>
                <div class="edge-loader-track" aria-hidden="true">
                    <div class="edge-loader-bar"></div>
                </div>
                <span class="edge-loader-sub">جاري تجهيز المحتوى...</span>
            </div>
        `,t=e,e}function u(){o&&(clearTimeout(o),o=null),a&&(clearTimeout(a),a=null)}function d(e=!1){if(u(),!t)return;const n=Date.now()-l,v=e?0:Math.max(0,450-n);o=setTimeout(()=>{t&&(t.classList.add("is-hiding"),setTimeout(()=>{t&&t.parentNode&&t.parentNode.removeChild(t),document.documentElement.classList.remove("edge-loading-active")},340))},v)}function i(){if(!document.body)return;u();const e=m();e.classList.remove("is-hiding"),e.classList.toggle("is-dark",c()),document.body.contains(e)||document.body.appendChild(e),document.documentElement.classList.add("edge-loading-active"),l=Date.now(),a=setTimeout(()=>d(!0),2400)}async function f(e){i();try{return await e}finally{d()}}function g(){try{if(window.self!==window.top||sessionStorage.getItem(r)==="1")return;sessionStorage.setItem(r,"1")}catch{}i(),document.readyState==="complete"?d():(window.addEventListener("load",()=>d(),{once:!0}),document.readyState==="interactive"?setTimeout(()=>d(),900):document.addEventListener("DOMContentLoaded",()=>setTimeout(()=>d(),900),{once:!0}))}window.EdgeLoader={show:i,hide:d,withLoading:f},document.body?g():document.addEventListener("DOMContentLoaded",g,{once:!0})})();
