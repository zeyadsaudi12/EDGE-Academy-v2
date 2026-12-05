(function(){"use strict";const u=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||"ontouchstart"in window;if(!u){if((function(){const n=document.createElement("style");n.textContent=`
            img, video {
                -webkit-user-select: none !important;
                -moz-user-select: none !important;
                user-select: none !important;
                -webkit-touch-callout: none !important;
                pointer-events: none !important;
            }
            /* السماح بالتشغيل للفيديوهات مع منع القائمة */
            video {
                pointer-events: auto !important;
                -webkit-touch-callout: none !important;
            }
            body {
                -webkit-user-select: none !important;
                -moz-user-select: none !important;
                user-select: none !important;
            }
        `,document.head.appendChild(n)})(),document.addEventListener("contextmenu",function(e){return e.preventDefault(),!1}),u){let e=null;document.addEventListener("touchstart",function(t){const o=t.target;(o.nodeName==="IMG"||o.nodeName==="VIDEO"||o.nodeName==="A")&&(e=setTimeout(function(){t.preventDefault()},300))},{passive:!1}),document.addEventListener("touchend",function(){e&&(clearTimeout(e),e=null)}),document.addEventListener("touchmove",function(){e&&(clearTimeout(e),e=null)}),document.addEventListener("touchforcechange",function(t){t.preventDefault()},{passive:!1}),document.addEventListener("gesturestart",function(t){t.preventDefault()},{passive:!1}),document.querySelectorAll("img, video").forEach(function(t){t.addEventListener("contextmenu",function(o){return o.preventDefault(),!1}),t.addEventListener("touchstart",function(o){o.preventDefault()},{passive:!1})}),new MutationObserver(function(t){t.forEach(function(o){o.addedNodes.forEach(function(i){i.nodeType===1&&((i.querySelectorAll?i.querySelectorAll("img, video"):[]).forEach(function(r){r.addEventListener("contextmenu",function(a){return a.preventDefault(),!1}),r.addEventListener("touchstart",function(a){a.preventDefault()},{passive:!1})}),(i.nodeName==="IMG"||i.nodeName==="VIDEO")&&(i.addEventListener("contextmenu",function(r){return r.preventDefault(),!1}),i.addEventListener("touchstart",function(r){r.preventDefault()},{passive:!1})))})})}).observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("visibilitychange",function(){document.hidden&&document.querySelectorAll("video").forEach(function(t){t.paused||t.pause()})})}document.addEventListener("keydown",function(e){const n=e.ctrlKey||e.metaKey,t=e.altKey||e.shiftKey;if(e.key==="F12"||n&&(e.key==="u"||e.key==="U")||n&&e.altKey&&(e.key==="u"||e.key==="U")||n&&(e.key==="s"||e.key==="S")||n&&t&&(e.key==="i"||e.key==="I")||n&&t&&(e.key==="j"||e.key==="J")||n&&t&&(e.key==="c"||e.key==="C")||n&&e.shiftKey&&(e.key==="k"||e.key==="K"))return e.preventDefault(),!1}),document.addEventListener("dragstart",function(e){(e.target.nodeName==="IMG"||e.target.nodeName==="VIDEO")&&e.preventDefault()});try{const e=function(){};console.log=e,console.warn=e,console.error=e,console.info=e,console.dir=e}catch{}}})();
