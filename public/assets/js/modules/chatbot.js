/* =========================================================
 * EDGE Academy — Masar AI Chatbot Module
 * Extracted from script.js
 * ========================================================= */

// ==========================================

// 7. Chatbot (Masar Helper)

// ==========================================

function initMasarChatbot(currentUser) {
    // Prevent any duplicate robot creation
    if (document.getElementById('masarChatbotBtn')) return;

    const path = window.location.pathname.toLowerCase();
    // Show floating assistant chatbot only on the home page
    const isHomePage = document.body.classList.contains('home-page')
        || /^\/(?:index(?:\.html)?)?$/.test(path);
    if (!isHomePage && !document.body.classList.contains('teacher-profile-page')
        && !document.body.classList.contains('secure-video-page')) return;

    if (!document.getElementById('masarChatbotStyles')) {
        const style = document.createElement('style');
        style.id = 'masarChatbotStyles';
        style.textContent = `
            /* ═══════════════════════════════════════════════
               🤖 روبوت EDGE — المساعد الذكي العائم
            ═══════════════════════════════════════════════ */
            .masar-chatbot-btn {
                position: fixed;
                bottom: 22px;
                left: 28px;
                right: auto;
                z-index: 10000;
                cursor: pointer;
                user-select: none;
                touch-action: manipulation;
                transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                filter: drop-shadow(0 10px 24px rgba(26, 107, 219, 0.45));
                animation: edgeRobotFloat 3.2s ease-in-out infinite;
                display: flex;
                flex-direction: column;
                align-items: center;
            }

            @keyframes edgeRobotFloat {
                0%, 100% { transform: translateY(0px) rotate(0deg); }
                50% { transform: translateY(-8px) rotate(2deg); }
            }

            .masar-chatbot-btn:hover {
                transform: scale(1.1) translateY(-4px);
            }

            .masar-chatbot-btn:active {
                transform: scale(0.96);
            }

            /* Robot Body */
            .edge-robot-inner {
                position: relative;
                width: 76px;
                height: 92px;
                display: flex;
                flex-direction: column;
                align-items: center;
            }

            /* Antenna with Pulsing Glow */
            .edge-robot-antenna {
                width: 5px;
                height: 13px;
                background: linear-gradient(180deg, #94a3b8, #475569);
                border-radius: 3px;
                position: relative;
            }
            .edge-robot-antenna::before {
                content: '';
                position: absolute;
                top: -9px;
                left: 50%;
                transform: translateX(-50%);
                width: 13px;
                height: 13px;
                background: #f59e0b;
                border-radius: 50%;
                box-shadow: 0 0 12px #f59e0b, 0 0 20px #fbbf24;
                animation: edgeAntennaPulse 1.2s ease-in-out infinite alternate;
            }

            @keyframes edgeAntennaPulse {
                from { transform: translateX(-50%) scale(0.9); opacity: 0.85; box-shadow: 0 0 8px #f59e0b; }
                to { transform: translateX(-50%) scale(1.25); opacity: 1; box-shadow: 0 0 18px #f59e0b, 0 0 28px #fbbf24; }
            }

            /* Robot Head */
            .edge-robot-head {
                width: 68px;
                height: 44px;
                background: linear-gradient(145deg, #1e293b, #0f172a);
                border: 2px solid #38bdf8;
                border-radius: 17px;
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: inset 0 2px 4px rgba(255,255,255,0.2), 0 4px 10px rgba(0,0,0,0.4);
                margin-top: 1px;
            }

            /* Robot Visor & Eyes */
            .edge-robot-screen {
                width: 52px;
                height: 26px;
                background: #020617;
                border-radius: 9px;
                border: 1px solid rgba(56, 189, 248, 0.45);
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                overflow: hidden;
                position: relative;
            }

            .edge-robot-eye {
                width: 9px;
                height: 11px;
                background: #00f2fe;
                border-radius: 4px;
                box-shadow: 0 0 8px #00f2fe, 0 0 14px #38bdf8;
                animation: edgeBlink 4s infinite;
            }

            @keyframes edgeBlink {
                0%, 94%, 98%, 100% { transform: scaleY(1); }
                96% { transform: scaleY(0.12); }
            }

            /* Robot Torso */
            .edge-robot-torso {
                width: 52px;
                height: 30px;
                background: linear-gradient(145deg, #1a6bdb, #0c4a9e);
                border: 2px solid #60a5fa;
                border-radius: 10px 10px 14px 14px;
                margin-top: 2px;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                box-shadow: 0 4px 10px rgba(26, 107, 219, 0.4);
            }

            /* EDGE Chest Emblem */
            .edge-robot-badge {
                background: rgba(0, 0, 0, 0.6);
                border: 1px solid #38bdf8;
                border-radius: 5px;
                padding: 1px 5px;
                font-size: 9.5px;
                font-weight: 900;
                color: #38bdf8;
                letter-spacing: 1px;
                font-family: monospace;
                text-shadow: 0 0 6px #38bdf8;
            }

            /* Tiny Hovering Jets */
            .edge-robot-thruster {
                width: 16px;
                height: 8px;
                background: linear-gradient(180deg, #f59e0b, #ef4444);
                border-radius: 0 0 50% 50%;
                margin-top: -1px;
                box-shadow: 0 4px 10px #f59e0b, 0 6px 16px #ef4444;
                animation: edgeThrust 0.4s ease-in-out infinite alternate;
            }

            @keyframes edgeThrust {
                from { height: 5px; opacity: 0.8; }
                to { height: 10px; opacity: 1; }
            }

            /* Speech Tooltip Bubble */
            .edge-robot-bubble {
                position: absolute;
                bottom: calc(100% + 10px);
                right: 50%;
                transform: translateX(50%);
                background: #ffffff;
                color: #0f172a;
                font-size: 11.5px;
                font-weight: 800;
                padding: 6px 12px;
                border-radius: 12px;
                box-shadow: 0 8px 24px rgba(0,0,0,0.22);
                white-space: nowrap;
                pointer-events: none;
                opacity: 0.95;
                transition: all 0.25s ease;
                border: 1.5px solid #1a6bdb;
                animation: edgeBounceBubble 2.5s infinite ease-in-out;
                font-family: 'Cairo', sans-serif;
                direction: rtl;
            }

            .edge-robot-bubble::after {
                content: '';
                position: absolute;
                top: 100%;
                right: 50%;
                transform: translateX(50%);
                border-width: 5px;
                border-style: solid;
                border-color: #1a6bdb transparent transparent transparent;
            }

            @keyframes edgeBounceBubble {
                0%, 100% { transform: translateX(50%) translateY(0); }
                50% { transform: translateX(50%) translateY(-3px); }
            }

            .masar-chatbot-btn:hover .edge-robot-bubble {
                background: #fef08a;
                color: #854d0e;
                border-color: #f59e0b;
                opacity: 1;
            }

            /* ═══════════════════════════════════════════════
               💬 نافذة الشات بوت المساعد الذكي
            ═══════════════════════════════════════════════ */
            .masar-chatbot-window {
                position: fixed;
                bottom: 110px;
                left: 28px;
                right: auto;
                width: 370px;
                max-width: calc(100vw - 32px);
                height: 520px;
                max-height: calc(100vh - 130px);
                background: rgba(255, 255, 255, 0.94);
                backdrop-filter: blur(24px) saturate(180%);
                -webkit-backdrop-filter: blur(24px) saturate(180%);
                border: 1px solid rgba(26, 107, 219, 0.20);
                border-radius: 24px;
                box-shadow: 0 20px 50px rgba(15, 23, 42, 0.22), 0 0 25px rgba(26, 107, 219, 0.15);
                z-index: 10001;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                font-family: 'Cairo', 'Tajawal', sans-serif;
                direction: rtl;
                opacity: 0;
                visibility: hidden;
                transform: translateY(20px) scale(0.95);
                pointer-events: none;
                transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
            }

            .masar-chatbot-window.active {
                opacity: 1;
                visibility: visible;
                transform: translateY(0) scale(1);
                pointer-events: all;
            }

            .chatbot-header {
                padding: 14px 18px;
                background: linear-gradient(135deg, #1a6bdb, #0c4a9e);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: space-between;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }

            .chatbot-header-info {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .chatbot-avatar-mini {
                width: 38px;
                height: 38px;
                background: #0f172a;
                border: 1.5px solid #38bdf8;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.25rem;
                box-shadow: 0 0 10px rgba(56, 189, 248, 0.4);
            }

            .chatbot-status {
                display: inline-block;
                width: 8px;
                height: 8px;
                background: #22c55e;
                border-radius: 50%;
                margin-left: 6px;
                box-shadow: 0 0 8px #22c55e;
            }

            .chatbot-close-btn {
                background: rgba(255, 255, 255, 0.15);
                border: none;
                color: #ffffff;
                width: 32px;
                height: 32px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s;
                font-size: 1.1rem;
            }

            .chatbot-close-btn:hover {
                background: rgba(255, 255, 255, 0.3);
                transform: rotate(90deg);
            }

            .chatbot-messages {
                flex: 1;
                padding: 16px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 12px;
                background: rgba(241, 245, 249, 0.6);
            }

            .chat-msg {
                max-width: 86%;
                padding: 12px 16px;
                border-radius: 16px;
                font-size: 0.88rem;
                line-height: 1.55;
                font-weight: 500;
            }

            .chat-msg.bot {
                background: #ffffff;
                color: #1e293b;
                align-self: flex-start;
                border-top-right-radius: 4px;
                border: 1px solid rgba(26, 107, 219, 0.12);
                box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
            }

            .chat-msg.user {
                background: linear-gradient(135deg, #1a6bdb, #0c4a9e);
                color: #ffffff;
                align-self: flex-end;
                border-top-left-radius: 4px;
                box-shadow: 0 4px 12px rgba(26, 107, 219, 0.25);
            }

            .chat-msg.typing {
                font-style: italic;
                color: #1a6bdb;
                background: #eef2ff;
                border: 1px dashed rgba(26, 107, 219, 0.3);
            }

            .chatbot-faq-container {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                margin-top: 10px;
            }

            .faq-pill {
                background: #eef2ff;
                color: #1a6bdb;
                border: 1px solid rgba(26, 107, 219, 0.25);
                padding: 5px 11px;
                border-radius: 12px;
                font-size: 0.76rem;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.2s ease;
            }

            .faq-pill:hover {
                background: #1a6bdb;
                color: #ffffff;
                border-color: #1a6bdb;
                box-shadow: 0 4px 10px rgba(26, 107, 219, 0.25);
            }

            .chatbot-input-area {
                padding: 12px 16px;
                background: #ffffff;
                border-top: 1px solid rgba(15, 23, 42, 0.08);
                display: flex;
                gap: 8px;
            }

            .chatbot-input-area input {
                flex: 1;
                background: #f1f5f9;
                border: 1px solid #cbd5e1;
                border-radius: 12px;
                padding: 10px 14px;
                font-family: inherit;
                color: #1e293b;
                font-size: 0.88rem;
                outline: none;
                transition: all 0.2s;
            }

            .chatbot-input-area input:focus {
                border-color: #1a6bdb;
                background: #ffffff;
                box-shadow: 0 0 0 3px rgba(26, 107, 219, 0.15);
            }

            .chatbot-input-area button {
                background: #1a6bdb;
                color: #ffffff;
                border: none;
                border-radius: 12px;
                padding: 0 18px;
                font-weight: 800;
                font-family: inherit;
                cursor: pointer;
                transition: all 0.2s;
            }

            .chatbot-input-area button:hover {
                background: #0c4a9e;
                transform: translateY(-1px);
            }

            /* Dark Mode Overrides */
            .dark-mode .masar-chatbot-window {
                background: rgba(17, 24, 39, 0.94);
                border-color: rgba(255, 255, 255, 0.1);
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55), 0 0 25px rgba(26, 107, 219, 0.2);
            }

            .dark-mode .chatbot-messages {
                background: rgba(15, 23, 42, 0.5);
            }

            .dark-mode .chat-msg.bot {
                background: #1f2937;
                color: #f3f4f6;
                border-color: rgba(255, 255, 255, 0.08);
            }

            .dark-mode .faq-pill {
                color: #93c5fd;
                background: rgba(26, 107, 219, 0.18);
                border-color: rgba(96, 165, 250, 0.35);
            }

            .dark-mode .faq-pill:hover {
                background: #1a6bdb;
                color: #ffffff;
            }

            .dark-mode .chatbot-input-area {
                background: #111827;
                border-top-color: rgba(255, 255, 255, 0.08);
            }

            .dark-mode .chatbot-input-area input {
                background: #1f2937;
                border-color: #374151;
                color: #f3f4f6;
            }

            .dark-mode .chatbot-input-area input:focus {
                background: #111827;
                border-color: #38bdf8;
            }

            .dark-mode .chatbot-input-area button {
                background: #1a6bdb;
                color: #ffffff;
            }

            .dark-mode .chatbot-input-area button:hover {
                background: #2563eb;
            }

            /* Mobile adjustment */
            @media (max-width: 600px) {
                .masar-chatbot-btn {
                    bottom: 16px;
                    left: 18px;
                    right: auto;
                }
                .edge-robot-inner {
                    width: 64px;
                    height: 78px;
                }
                .edge-robot-head {
                    width: 58px;
                    height: 38px;
                }
                .edge-robot-screen {
                    width: 44px;
                    height: 22px;
                }
                .edge-robot-torso {
                    width: 44px;
                    height: 26px;
                }
                .edge-robot-bubble {
                    display: none;
                }
                .masar-chatbot-window {
                    bottom: 95px;
                    right: 10px;
                    left: 10px;
                    width: auto;
                    height: 72vh;
                }
            }
            .masar-chatbot-btn {
                border: 1px solid rgba(100, 171, 246, .5);
                border-radius: 50%;
                width: 68px;
                height: 68px;
                padding: 0;
                background: radial-gradient(circle at 32% 20%, #e4f5ff, #87b9f0 60%, #3775c3);
                justify-content: center;
                box-shadow: 0 6px 18px rgba(27, 91, 172, .3);
                animation: none;
            }
            .masar-chatbot-btn:hover { transform: translateY(-3px); }
            .masar-chatbot-btn:focus-visible { outline: 3px solid #37c8ed; outline-offset: 3px; }
            .edge-assistant-avatar { width: 100%; height: auto; display: block; pointer-events: none; }
            .chatbot-avatar-mini img { width: 36px; height: auto; }
            @media (max-width: 600px) {
                .masar-chatbot-btn { width: 54px; height: 54px; bottom: 16px; left: 18px; }
            }
            @media (prefers-reduced-motion: reduce) {
                .masar-chatbot-btn, .edge-robot-bubble { animation: none; transition: none; }
            }
            .edge-robot-bubble { right: 0; transform: none; animation: none; }
            .edge-robot-bubble::after { right: 23px; transform: none; }
            .masar-chatbot-btn { left: auto; right: 28px; }
            .masar-chatbot-window { left: auto; right: 28px; }
            @media (max-width: 768px) {
                body .masar-chatbot-btn { left: auto !important; right: max(18px, env(safe-area-inset-right)) !important; bottom: 82px; }
                body .masar-chatbot-window { left: 10px !important; right: 10px !important; bottom: 145px; max-height: calc(100dvh - 160px); }
            }
        `;
        document.head.appendChild(style);
    }

    // 🤖 Create Robot Chatbot Launcher
    const botBtn = document.createElement('button');
    botBtn.type = 'button';
    botBtn.setAttribute('aria-label', 'فتح مساعد EDGE');
    botBtn.setAttribute('aria-controls', 'masarChatbotWindow');
    botBtn.setAttribute('aria-expanded', 'false');
    botBtn.className = 'masar-chatbot-btn';
    botBtn.id = 'masarChatbotBtn';
    botBtn.setAttribute('title', 'المساعد الذكي EDGE');
    botBtn.innerHTML = `
        <div class="edge-robot-bubble" id="edgeRobotBubble">مساعد EDGE الذكي 💬</div>
        <img class="edge-assistant-avatar" src="/imges/edge-orbit-assistant.svg" alt="" width="76" height="68">
    `;

    const botWindow = document.createElement('div');
    botWindow.className = 'masar-chatbot-window';
    botWindow.id = 'masarChatbotWindow';
    botWindow.inert = true;
    botWindow.setAttribute('role', 'dialog');
    botWindow.setAttribute('aria-label', 'مساعد EDGE الذكي');

    const userName = currentUser ? currentUser.firstName : 'طالبنا العزيز';
    const safeUserName = String(userName).replace(/[<>]/g, '');
    window.masarChatHistory = [];

    botWindow.innerHTML = `
        <div class="chatbot-header">
            <div class="chatbot-header-info">
                <div class="chatbot-avatar-mini"><img src="/imges/edge-orbit-assistant.svg" alt="" width="38" height="34"></div>
                <div>
                    <h4 style="margin:0; font-size:0.95rem; font-weight:800;">روبوت EDGE — المساعد الذكي</h4>
                    <span style="font-size:0.72rem; opacity:0.85;"><span class="chatbot-status"></span>جاهز لمساعدتك فوراً</span>
                </div>
            </div>
            <button class="chatbot-close-btn" id="chatbotCloseBtn" title="إغلاق">✕</button>
        </div>
        <div class="chatbot-messages" id="chatbotMessages">
            <div class="chat-msg bot">
                أهلاً بك يا <b>${safeUserName}</b> في منصة EDGE Academy! 🤖✨<br>
                أنا <b>روبوت EDGE</b>، مساعدك الذكي في المنصة.. اسألني عن الكورسات، شحن الأكواد، الامتحانات، أو أي شيء تحتاجه!
                <div class="chatbot-faq-container">
                    <span class="faq-pill" onclick="sendFaqRequest('كيف أشحن كود؟')">💳 كيف أشحن كود؟</span>
                    <span class="faq-pill" onclick="sendFaqRequest('كيف أدخل الامتحان؟')">📝 كيف أدخل الامتحان؟</span>
                    <span class="faq-pill" onclick="sendFaqRequest('المحاضرة لا تعمل')">🎬 المحاضرة لا تعمل</span>
                    <span class="faq-pill" onclick="sendFaqRequest('رقم الدعم الفني')">📞 رقم الدعم الفني</span>
                </div>
            </div>
        </div>
        <form class="chatbot-input-area" id="chatbotForm">
            <input type="text" id="chatbotInput" placeholder="اكتب سؤالك هنا لروبوت EDGE..." autocomplete="off">
            <button type="button" id="chatbotSendBtn">إرسال</button>
        </form>
    `;

    document.body.appendChild(botBtn);
    document.body.appendChild(botWindow);

    // Robot Toggle Button
    botBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = botWindow.classList.toggle('active');
        botWindow.inert = !isOpen;
        botBtn.setAttribute('aria-expanded', String(isOpen));
        const bubble = document.getElementById('edgeRobotBubble');
        if (bubble) {
            bubble.textContent = isOpen ? 'إغلاق المساعد ✕' : 'مساعد EDGE الذكي 💬';
        }
        if (isOpen) {
            setTimeout(() => {
                const inp = document.getElementById('chatbotInput');
                if (inp) inp.focus();
            }, 100);
        }
    });

    // Close Button
    const closeBtn = document.getElementById('chatbotCloseBtn');
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            botWindow.classList.remove('active');
            botWindow.inert = true;
            botBtn.setAttribute('aria-expanded', 'false');
            botBtn.focus();
            const bubble = document.getElementById('edgeRobotBubble');
            if (bubble) bubble.textContent = 'مساعد EDGE الذكي 💬';
        });
    }

    // Direct Form and Input Listeners (Foolproof binding)
    const form = botWindow.querySelector('#chatbotForm');
    const input = botWindow.querySelector('#chatbotInput');
    const sendBtn = botWindow.querySelector('#chatbotSendBtn');

    function doSubmitChat(e) {
        if (e) {
            if (e.preventDefault) e.preventDefault();
            if (e.stopPropagation) e.stopPropagation();
        }
        if (!input) return;
        const msg = String(input.value || '').trim();
        if (!msg) return;
        input.value = '';
        sendBotMessage(msg);
    }

    if (form) form.addEventListener('submit', doSubmitChat);
    if (sendBtn) sendBtn.addEventListener('click', doSubmitChat);
    if (input) {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                doSubmitChat(e);
            }
        });
    }

    // Close when clicking outside on document
    document.addEventListener('click', (e) => {
        if (botWindow.classList.contains('active') && !botWindow.contains(e.target) && !botBtn.contains(e.target)) {
            botWindow.classList.remove('active');
            botWindow.inert = true;
            botBtn.setAttribute('aria-expanded', 'false');
            const bubble = document.getElementById('edgeRobotBubble');
            if (bubble) bubble.textContent = 'مساعد EDGE الذكي 💬';
        }
    });
}

// Global hook for FAQ pill buttons
window.sendFaqRequest = function (faqText) {
    if (typeof sendBotMessage === 'function') {
        sendBotMessage(faqText);
    }
};

window.handleBotSendMessage = function (event) {
    if (event && event.preventDefault) event.preventDefault();
    const input = document.getElementById('chatbotInput');
    if (!input) return;
    const msgText = String(input.value || '').trim();
    if (!msgText) return;
    input.value = '';
    sendBotMessage(msgText);
};

async function sendBotMessage(message) {
    const input = document.getElementById('chatbotInput');
    const sendButton = document.getElementById('chatbotSendBtn') || document.querySelector('#chatbotForm button');
    if (!message) return;

    // 1. Immediately append user message to UI
    appendChatMessage(message, 'user');
    window.masarChatHistory = [...(window.masarChatHistory || []), { role: 'user', content: message }].slice(-10);

    // 2. Typing indicator
    const typing = appendChatMessage('روبوت EDGE يفكر... 🤖', 'bot typing');

    // 3. Instant client-side response for common greetings & fast questions
    const q = String(message).trim().toLowerCase();
    if (/^(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم|صباح الخير|مساء الخير|هلا|هاي|hi|hello)$/.test(q)) {
        setTimeout(() => {
            if (typing && typing.parentNode) typing.remove();
            appendChatMessage('أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy.. أنا هنا لمساعدتك في أي سؤال عن الكورسات، المحاضرات، الامتحانات، وشحن الأكواد!', 'bot');
        }, 200);
        return;
    }
    if (/^(شكرا|شكراً|تسلم|الله يخليك|تمام)$/.test(q)) {
        setTimeout(() => {
            if (typing && typing.parentNode) typing.remove();
            appendChatMessage('العفو يا بطل! 🚀✨ أنا في خدمتك دايماً وأتمنى لك درجات ممتازة والتفوق دائماً.', 'bot');
        }, 200);
        return;
    }

    if (input) input.disabled = true;
    if (sendButton) sendButton.disabled = true;

    // Call server with 30s timeout for RAG + AI processing
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
        const response = await fetch(`${API_URL}/api/chat`, {
            method: 'POST',
            signal: controller.signal,
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message, history: window.masarChatHistory.slice(0, -1) })
        });
        clearTimeout(timeoutId);
        const data = await response.json().catch(() => ({}));
        if (typing && typing.parentNode) typing.remove();
        if (response.ok && data && data.success && data.reply) {
            appendChatMessage(data.reply, 'bot');
            window.masarChatHistory = [...window.masarChatHistory, { role: 'assistant', content: data.reply }].slice(-10);
        } else {
            appendChatMessage(getLocalChatFallback(message), 'bot');
        }
    } catch (error) {
        clearTimeout(timeoutId);
        if (typing && typing.parentNode) typing.remove();
        appendChatMessage(getLocalChatFallback(message), 'bot');
    } finally {
        if (input) {
            input.disabled = false;
            input.focus();
        }
        if (sendButton) sendButton.disabled = false;
    }
}

function getLocalChatFallback(message) {
    const text = String(message || '').toLowerCase();
    if (/(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم)/.test(text)) {
        return 'أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy.. اسألني عن أي حاجة تحتاجها!';
    }
    if (/(نكت|نكتة|اضحك|ضحكني)/.test(text)) {
        return 'مرة طالب قال للمدرس: ينفع أتعلم من غير ما أذاكر؟ قاله: ينفع، بس النتيجة مش هتتعلم معاك 😄';
    }
    if (/(كود|شحن|تفعيل)/.test(text)) return 'لتفعيل كود محاضرة، افتح صفحة الكورسات ثم اختَر المحاضرة وأدخل كود الشحن في الحقل المخصص.';
    if (/(امتحان|اختبار|درجات)/.test(text)) return 'هتلاقي كافة الامتحانات المتاحة في قسم «الامتحانات» في القائمة العلوية.';
    if (/(دعم|فني|تواصل|واتس)/.test(text)) return 'يمكنك التواصل مع الدعم الفني عبر زر الواتساب أو رقم الدعم الموجود أسفل الصفحة الرئيسية.';
    return 'أنا روبوت EDGE، مساعدك الذكي! جاهز لمساعدتك في الكورسات والامتحانات وأكواد المنصة، اسألني في أي وقت 🤖✨';
}

function appendChatMessage(text, sender) {
    const container = document.getElementById('chatbotMessages');
    if (!container) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.innerHTML = escapeCardHtml(String(text || '')).replace(/\n/g, '<br>');
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return div;
}

function getBotRuleResponse(msg) {

    const q = msg.toLowerCase().trim();

    if (q.includes('كود') || q.includes('شحن') || q.includes('اشحن') || q.includes('تفعيل')) {

        return `لشحن أكواد السنتر وتفعيل الكورسات بحسابك، يرجى اتّباع الآتي [16]:

        <br>1. اذهب لصفحة <b>حسابي</b> الشخصي [16].

        <br>2. اختر خانة <b>شحن كود سنتر</b> من القائمة الجانبية [16].

        <br>3. قم بلصق الكود واضغط <b>تحقق</b> لتفعيل الكورس بحسابك للأبد [16]!`;

    }

    if (q.includes('امتحان') || q.includes('اختبار') || q.includes('حل') || q.includes('درجات')) {

        return `لدخول الامتحانات المدرسية المتاحة لصفك [2]:

        <br>1. اضغط على قسم <b>الامتحانات</b> في القائمة العلوية للموقع [2].

        <br>2. اختر الامتحان المخصص لمادتك واضغط <b>ابدأ الامتحان</b> [2].

        <br>âš ï¸ تنبيه هام: نظام الامتحانات مأمن بالكامل، لذا يرجى عدم مغادرة صفحة الامتحان أو التبديل لتبويبات أخرى لتفادي غلق الامتحان وتقديمه تلقائياً بحسابك [2]!`;

    }

    if (q.includes('لا تعمل') || q.includes('شغال') || q.includes('مشكلة') || q.includes('فيديو') || q.includes('صوت') || q.includes('يفتح')) {

        return `إذا واجهتك مشكلة في تشغيل المحاضرات، يرجى التحقق من الآتي [11]:

        <br>1. تأكد من تفعيل كود المحاضرة بحسابك أولاً [11].

        <br>2. تأكد من استقرار شبكة الإنترنت لديك وعمل تحديث (Refresh) للصفحة [11].

        <br>3. ننصح باستخدام متصفح <b>Google Chrome</b> لضمان عمل مشغل الحماية v3 بأعلى كفاءة [11].`;

    }

    if (q.includes('دعم') || q.includes('تواصل') || q.includes('رقم') || q.includes('المشرف') || q.includes('واتس')) {

        return `يمكنك التواصل المباشر مع مشرفي الدعم الفني والتعليمي لمنصة EDGE Academy عبر الواتساب على هذا الرقم [11]:

        <br><b style="color:#06d6a0; font-size:1.05rem;">01556448880</b> (مسار ميديا) [11].

        نحن متواجدون لخدمتك ومساعدتك دائماً 💚!`;

    }

    return `عذراً يا بطل، لم أفهم سؤالك بدقة 🧠. يمكنك تجربة اختيار أحد الأسئلة الجاهزة المخصصة بالبطاقات العلوية، أو التواصل المباشر مع الدعم الفني للمنصة عبر واتساب على الرقم <b style="color:#dda852;">01556448880</b> وسنقوم بحل مشكلتك فوراً [11]!`;

}

