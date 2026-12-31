import React from "react";
export default function Page() {
  return (
    <React.Fragment>
      <header hidden={true} style={{ display: "none!important" }} />
      <main className="auth-page pw-auth-page">
        <section className="auth-right pw-auth-right">
          <div className="form-panel auth-card pw-reset-card">
            <div className="auth-back-home-row">
              <a href="/" className="auth-back-home-btn">
                {"← الرجوع للرئيسية"}
              </a>
            </div>
            <a href="/" className="pw-brand" aria-label="EDGE Academy">
              <img
                src="/imges/logo-light-mode.png"
                alt="EDGE Academy"
                className="pw-logo-light"
              />
              <img
                src="/imges/logo-dark-mode.png"
                alt="EDGE Academy"
                className="pw-logo-dark"
              />
            </a>
            <h1>{"إعادة تعيين كلمة المرور"}</h1>
            <p className="pw-reset-desc">
              {
                "استرجع حسابك في 3 خطوات سريعة باستخدام كود تحقق يُرسل إلى بريدك الإلكتروني."
              }
            </p>
            <div className="pw-reset-steps" aria-hidden="true">
              <span className="pw-reset-dot active" data-step-dot="1" />
              <span className="pw-reset-dot" data-step-dot="2" />
              <span className="pw-reset-dot" data-step-dot="3" />
            </div>
            <div
              className="pw-reset-feedback"
              id="pwResetFeedback"
              role="alert"
              aria-live="polite"
            />
            <form
              id="pwResetStep1Form"
              className="pw-reset-step active"
              data-step="1"
            >
              <div className="form-group">
                <label htmlFor="pwResetPhone">{"رقم الهاتف المسجل"}</label>
                <input
                  type="tel"
                  id="pwResetPhone"
                  placeholder="010xxxxxxxx"
                  dir="ltr"
                  required={true}
                />
              </div>
              <div className="form-group">
                <label htmlFor="pwResetEmail">
                  {"البريد الإلكتروني لاستلام الكود"}
                </label>
                <input
                  type="email"
                  id="pwResetEmail"
                  placeholder="example@gmail.com"
                  dir="ltr"
                  required={true}
                />
              </div>
              <div className="pw-reset-actions">
                <button
                  type="submit"
                  id="pwResetSendBtn"
                  className="edge-button edge-button--primary btn-fill"
                >
                  {"إرسال كود التحقق"}
                </button>
                <a href="login" className="edge-button edge-button--secondary">
                  {"العودة لتسجيل الدخول"}
                </a>
              </div>
            </form>
            <form id="pwResetStep2Form" className="pw-reset-step" data-step="2">
              <p className="pw-reset-desc" style={{ marginBottom: "14px" }}>
                {"أدخل الكود المكون من حروف وأرقام والذي أُرسل إلى "}
                <b id="pwResetEmailHint" dir="ltr" />
              </p>
              <div className="form-group">
                <label htmlFor="pwResetCode">{"كود التحقق"}</label>
                <input
                  type="text"
                  id="pwResetCode"
                  className="pw-reset-code-input"
                  placeholder="A7K2M9X4"
                  dir="ltr"
                  maxLength="12"
                  autoComplete="one-time-code"
                  required={true}
                />
              </div>
              <div className="pw-reset-actions">
                <button
                  type="submit"
                  id="pwResetVerifyBtn"
                  className="edge-button edge-button--primary btn-fill"
                >
                  {"التحقق من الكود"}
                </button>
                <button
                  type="button"
                  id="pwResetBackToStep1"
                  className="edge-button edge-button--secondary"
                >
                  {"تغيير البريد أو إعادة الإرسال"}
                </button>
              </div>
            </form>
            <form id="pwResetStep3Form" className="pw-reset-step" data-step="3">
              <div className="form-group">
                <label htmlFor="pwResetNewPassword">
                  {"كلمة المرور الجديدة (8 أحرف على الأقل)"}
                </label>
                <div className="password-field">
                  <input
                    type="password"
                    id="pwResetNewPassword"
                    placeholder="كلمة المرور الجديدة"
                    minLength="8"
                    required={true}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={function (event) {
                      const result = function (event) {
                        togglePasswordVisibility(this);
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    {"👁️"}
                  </button>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="pwResetConfirmPassword">
                  {"تأكيد كلمة المرور الجديدة"}
                </label>
                <div className="password-field">
                  <input
                    type="password"
                    id="pwResetConfirmPassword"
                    placeholder="أعد كتابة كلمة المرور"
                    minLength="8"
                    required={true}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={function (event) {
                      const result = function (event) {
                        togglePasswordVisibility(this);
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    {"👁️"}
                  </button>
                </div>
              </div>
              <div className="pw-reset-actions">
                <button
                  type="submit"
                  id="pwResetSaveBtn"
                  className="edge-button edge-button--primary btn-fill"
                >
                  {"حفظ كلمة المرور الجديدة"}
                </button>
              </div>
            </form>
          </div>
        </section>
        <section
          className="auth-left pw-auth-left bastahalk-showcase"
          aria-label="EDGE Academy"
        >
          <div className="bastahalk-showcase-inner">
            <div className="showcase-illustration" aria-hidden="true">
              <svg
                viewBox="0 0 280 280"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="pwPortalGrad"
                    x1="140"
                    y1="30"
                    x2="140"
                    y2="250"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#d8f3ff" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient
                    id="pwPortalRim"
                    x1="80"
                    y1="30"
                    x2="180"
                    y2="250"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#3d8ef0" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
                <path
                  d="M36 105C36 97 42 91 50 91C52 84 59 80 66 81C72 82 77 87 78 93C84 94 88 99 88 105C88 112 82 117 75 117H48C41 117 36 112 36 105Z"
                  fill="#ffffff"
                  fillOpacity="0.16"
                />
                <path
                  d="M196 78C196 72 201 67 207 67C209 62 214 59 220 60C224 61 228 65 229 69C234 70 237 74 237 78C237 83 233 87 227 87H205C200 87 196 83 196 78Z"
                  fill="#ffffff"
                  fillOpacity="0.14"
                />
                <path
                  d="M126 36C96 36 72 60 72 90C72 109 82 126 97 136L74 244H186L163 136C178 126 188 109 188 90C188 60 164 36 134 36H126Z"
                  fill="url(#pwPortalRim)"
                />
                <path
                  d="M144 36C114 36 90 60 90 90C90 109 100 126 115 136L92 244H204L181 136C196 126 206 109 206 90C206 60 182 36 152 36H144Z"
                  fill="url(#pwPortalGrad)"
                />
                <circle
                  cx="148"
                  cy="112"
                  r="28"
                  fill="#93c5fd"
                  fillOpacity="0.38"
                />
                <rect
                  x="128"
                  y="128"
                  width="40"
                  height="56"
                  rx="12"
                  fill="#93c5fd"
                  fillOpacity="0.55"
                />
                <path
                  d="M138 128V112C138 106 143 101 149 101C155 101 160 106 160 112V128"
                  stroke="#1a6bdb"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="showcase-brand-block">
              <img
                src="/imges/logo-dark-mode.png"
                alt="EDGE Academy"
                className="showcase-logo"
              />
              <p className="showcase-tagline">
                {
                  "منصة متكاملة تساعدك تذاكر صح وتوصل لأعلى درجاتك بكل سهولة وراحة."
                }
              </p>
            </div>
          </div>
        </section>
      </main>
    </React.Fragment>
  );
}
