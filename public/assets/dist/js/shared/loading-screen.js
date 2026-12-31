(()=>{const s="edge_loader_seen",c=["رحلتك نحو التفوق تبدأ من هنا","بنجهزلك تجربة تعليمية تستحقها"];let t=null,u=0,a=null,o=null,i=null;function g(){try{return document.body?.classList.contains("dark-mode")?!0:localStorage.getItem("theme")==="dark"}catch{return!1}}function v(){if(t&&document.body.contains(t))return t;const e=document.createElement("div");e.id="edgeLoadingScreen",e.className="edge-loader-overlay",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.setAttribute("aria-label","جاري تجهيز المنصة"),e.setAttribute("dir","rtl"),g()&&e.classList.add("is-dark");const d=c[Math.floor(Math.random()*c.length)];return e.innerHTML=`
            <div class="edge-loader-backdrop-glow edge-loader-backdrop-glow--primary" aria-hidden="true"></div>
            <div class="edge-loader-backdrop-glow edge-loader-backdrop-glow--accent" aria-hidden="true"></div>
            <div class="edge-loader-card">
                <div class="edge-loader-logo-shell">
                    <div class="edge-loader-ring" aria-hidden="true"></div>
                    <img class="edge-loader-logo edge-loader-logo--light" src="/imges/logo-light-mode.png" alt="EDGE Academy" decoding="async" onerror="this.style.display='none'">
                    <img class="edge-loader-logo edge-loader-logo--dark" src="/imges/logo-dark-mode.png" alt="EDGE Academy" decoding="async" onerror="this.style.display='none'">
                </div>
                <p class="edge-loader-title">${d}</p>
                <div class="edge-loader-track" aria-hidden="true">
                    <div class="edge-loader-bar"></div>
                </div>
                <div class="edge-loader-meta">
                    <span class="edge-loader-dot" aria-hidden="true"></span>
                    <span class="edge-loader-sub">جاري تجهيز مساحتك التعليمية...</span>
                </div>
            </div>
        `,t=e,e}function m(){a&&(clearTimeout(a),a=null),o&&(clearTimeout(o),o=null),i&&(clearTimeout(i),i=null)}function n(e=!1){if(m(),!t)return;const d=Date.now()-u,r=e?0:Math.max(0,1400-d);a=setTimeout(()=>{t&&(t.classList.add("is-hiding"),i=setTimeout(()=>{t&&t.parentNode&&t.parentNode.removeChild(t),document.documentElement.classList.remove("edge-loading-active")},200))},r)}function l(){if(!document.body)return;m();const e=v();e.classList.remove("is-hiding"),e.classList.toggle("is-dark",g()),document.body.contains(e)||document.body.appendChild(e),document.documentElement.classList.add("edge-loading-active"),u=Date.now(),o=setTimeout(()=>n(!0),3200)}async function h(e){l();try{return await e}finally{n()}}function f(){try{if(window.self!==window.top||sessionStorage.getItem(s)==="1")return;sessionStorage.setItem(s,"1")}catch{}if(document.readyState==="complete")return;const e=setTimeout(l,250);let d=!1;const r=()=>{d||(d=!0,clearTimeout(e),t&&n(!0))};document.addEventListener("DOMContentLoaded",r,{once:!0}),window.addEventListener("load",r,{once:!0})}window.EdgeLoader={show:l,hide:n,withLoading:h},document.body?f():document.addEventListener("DOMContentLoaded",f,{once:!0})})();
