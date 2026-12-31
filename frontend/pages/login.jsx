import React from "react";
export default function Page() {
  return (
    <React.Fragment>
      <header hidden={true} style={{ display: "none!important" }}>
        <div className="header-inner">
          <div className="header-right">
            <a
              href="/"
              className="header-brand"
              aria-label="EDGE Academy الرئيسية"
            >
              <img
                src="imges/logo-light-mode.png"
                alt="EDGE Academy"
                className="logo-img logo-light"
              />
              <img
                src="imges/logo-dark-mode.png"
                alt="EDGE Academy"
                className="logo-img logo-dark"
              />
            </a>
            <button
              type="button"
              className="language-switcher"
              aria-label="تبديل اللغة"
              title="Switch Language"
            >
              <span>{"EN"}</span>
              <svg
                className="lang-globe-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </button>
          </div>
          <div className="header-left">
            <nav className="header-actions">
              <a
                href="register"
                className="edge-button edge-button--primary btn-fill"
              >
                {"سجل الآن"}
              </a>
              <a
                href="/"
                className="edge-button edge-button--secondary btn-outline"
              >
                {"الرئيسية"}
              </a>
            </nav>
            <div className="theme-capsule" aria-label="تبديل المظهر">
              <button
                type="button"
                className="theme-toggle"
                aria-label="التبديل للوضع الداكن"
                aria-pressed="false"
                title="التبديل للوضع الداكن"
              />
            </div>
          </div>
        </div>
      </header>
      <main className="auth-page">
        <section
          className="auth-left login-showcase bastahalk-showcase"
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
                    id="loginPortalGrad"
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
                    id="loginPortalRim"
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
                  fill="url(#loginPortalRim)"
                />
                <path
                  d="M144 36C114 36 90 60 90 90C90 109 100 126 115 136L92 244H204L181 136C196 126 206 109 206 90C206 60 182 36 152 36H144Z"
                  fill="url(#loginPortalGrad)"
                />
                <path
                  d="M122 104C122 98 127 93 133 93C135 87 141 84 147 85C152 86 156 90 157 95C163 96 167 100 167 105C167 111 162 115 156 115H133C127 115 122 110 122 104Z"
                  fill="#93c5fd"
                  fillOpacity="0.45"
                />
                <path
                  d="M110 198C110 191 116 185 123 185C126 178 133 174 140 175C146 176 151 181 152 187C159 188 164 193 164 199C164 206 158 211 151 211H123C116 211 110 205 110 198Z"
                  fill="#93c5fd"
                  fillOpacity="0.35"
                />
              </svg>
            </div>
            <div className="showcase-brand-block">
              <img
                src="imges/logo-dark-mode.png"
                alt="EDGE Academy"
                className="showcase-logo"
              />
              <p className="showcase-tagline">
                {
                  "\n                        منصة متكاملة بتساعدك تذاكر صح، تختار مدرسينك ودكاترتك، وتوصل لأعلى درجاتك في المدارس والجامعات بكل سهولة وراحة.\n                    "
                }
              </p>
            </div>
          </div>
        </section>
        <section className="auth-right login-form-panel">
          <div className="form-panel auth-card">
            <div className="auth-back-home-row">
              <a href="/" className="auth-back-home-btn">
                {"← الرجوع للرئيسية"}
              </a>
            </div>
            <div className="auth-brand">
              <img
                src="imges/logo-light-mode.png"
                alt="EDGE Academy"
                className="auth-brand-logo auth-brand-logo-light"
              />
              <img
                src="imges/logo-dark-mode.png"
                alt="EDGE Academy"
                className="auth-brand-logo auth-brand-logo-dark"
              />
            </div>
            <p className="form-subtitle">{"أهلاً تاني، جاهز للمذاكرة؟"}</p>
            <p className="form-note">
              {"ادخل رقم هاتفك وكلمة المرور المسجل بهم من قبل."}
            </p>
            <form
              onSubmit={function (event) {
                const result = function (event) {
                  return handleLogin(event);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="form-group">
                <label>{"رقم الهاتف"}</label>
                <input
                  type="tel"
                  name="phone"
                  id="loginPhone"
                  placeholder="رقم الهاتف"
                  required={true}
                />
              </div>
              <div className="form-group">
                <label>{"كلمة المرور"}</label>
                <div className="password-field">
                  <input
                    type="password"
                    name="password"
                    id="loginPassword"
                    placeholder="كلمة السر"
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
              <button
                type="submit"
                className="edge-button edge-button--primary btn-fill auth-submit"
                style={{ width: "100%" }}
              >
                {"تسجيل الدخول\n                        "}
                <span>{"←"}</span>
              </button>
              <a
                href="forgot-password"
                className="edge-button edge-button--secondary"
                style={{
                  width: "100%",
                  marginTop: "10px",
                  justifyContent: "center",
                  textDecoration: "none",
                }}
              >
                {"نسيت كلمة المرور؟"}
              </a>
              <div
                id="loginFeedback"
                className="login-feedback"
                role="alert"
                aria-live="polite"
                hidden={true}
              />
            </form>
            <p className="form-footer">
              {"ليس لديك حساب؟ "}
              <a href="register">{"سجل الآن"}</a>
            </p>
          </div>
        </section>
      </main>
    </React.Fragment>
  );
}
