(()=>{const l="edge_loader_seen",s=["رحلتك نحو التفوق تبدأ من هنا","بنجهزلك تجربة تعليمية تستحقها"];let t=null,c=0,a=null,o=null,i=null;function u(){try{return document.body?.classList.contains("dark-mode")?!0:localStorage.getItem("theme")==="dark"}catch{return!1}}function f(){if(t&&document.body.contains(t))return t;const e=document.createElement("div");e.id="edgeLoadingScreen",e.className="edge-loader-overlay",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.setAttribute("aria-label","جاري تجهيز المنصة"),e.setAttribute("dir","rtl"),u()&&e.classList.add("is-dark");const r=s[Math.floor(Math.random()*s.length)];return e.innerHTML=`
            <div class="edge-loader-backdrop-glow edge-loader-backdrop-glow--primary" aria-hidden="true"></div>
            <div class="edge-loader-backdrop-glow edge-loader-backdrop-glow--accent" aria-hidden="true"></div>
            <div class="edge-loader-card">
                <div class="edge-loader-logo-shell">
                    <div class="edge-loader-ring" aria-hidden="true"></div>
                    <img class="edge-loader-logo edge-loader-logo--light" src="/imges/logo-light-mode.png" alt="EDGE Academy" decoding="async" onerror="this.style.display='none'">
                    <img class="edge-loader-logo edge-loader-logo--dark" src="/imges/logo-dark-mode.png" alt="EDGE Academy" decoding="async" onerror="this.style.display='none'">
                </div>
                <p class="edge-loader-title">${r}</p>
                <div class="edge-loader-track" aria-hidden="true">
                    <div class="edge-loader-bar"></div>
                </div>
                <div class="edge-loader-meta">
                    <span class="edge-loader-dot" aria-hidden="true"></span>
                    <span class="edge-loader-sub">جاري تجهيز مساحتك التعليمية...</span>
                </div>
            </div>
        `,t=e,e}function g(){a&&(clearTimeout(a),a=null),o&&(clearTimeout(o),o=null),i&&(clearTimeout(i),i=null)}function d(e=!1){if(g(),!t)return;const r=Date.now()-c,h=e?0:Math.max(0,1400-r);a=setTimeout(()=>{t&&(t.classList.add("is-hiding"),i=setTimeout(()=>{t&&t.parentNode&&t.parentNode.removeChild(t),document.documentElement.classList.remove("edge-loading-active")},560))},h)}function n(){if(!document.body)return;g();const e=f();e.classList.remove("is-hiding"),e.classList.toggle("is-dark",u()),document.body.contains(e)||document.body.appendChild(e),document.documentElement.classList.add("edge-loading-active"),c=Date.now(),o=setTimeout(()=>d(!0),3200)}async function v(e){n();try{return await e}finally{d()}}function m(){try{if(window.self!==window.top||sessionStorage.getItem(l)==="1")return;sessionStorage.setItem(l,"1")}catch{}n(),document.readyState==="complete"?d():(window.addEventListener("load",()=>d(),{once:!0}),document.readyState==="interactive"?setTimeout(()=>d(),1600):document.addEventListener("DOMContentLoaded",()=>setTimeout(()=>d(),1600),{once:!0}))}window.EdgeLoader={show:n,hide:d,withLoading:v},document.body?m():document.addEventListener("DOMContentLoaded",m,{once:!0})})();
