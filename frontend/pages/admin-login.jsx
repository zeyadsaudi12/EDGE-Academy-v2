import React from "react";
export default function Page() {
  return (
    <React.Fragment>
      <header>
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
      <div className="auth-page">
        <div className="auth-left">
          <img src="imges/st2.jpg" alt="شعار الإدارة" className="hero-image" />
          <div className="auth-left-content">
            <h1>{"لوحة التحكم الإدارية"}</h1>
            <p>
              {
                "بوابة المشرفين وإدارة المحتوى والتحكم الشامل في منصة EDGE Academy التعليمية."
              }
            </p>
          </div>
        </div>
        <div className="auth-right">
          <div className="form-panel" style={{ paddingTop: "0" }}>
            <div className="auth-logo">
              <span>{"EDGE Academy - الإدارة"}</span>
            </div>
            <p className="form-subtitle">{"تسجيل دخول المشرفين"}</p>
            <p className="form-note">
              {"يرجى إدخال هاتف الإدارة وكلمة المرور للدخول إلى اللوحة."}
            </p>
            <form
              onSubmit={function (event) {
                const result = function (event) {
                  return handleAdminLogin(event);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="form-group">
                <label>{"هاتف الإدارة"}</label>
                <input
                  type="tel"
                  name="phone"
                  id="adminPhone"
                  placeholder="مثال: 01234567890"
                  required={true}
                />
              </div>
              <div className="form-group">
                <label>{"كلمة المرور"}</label>
                <div className="password-field">
                  <input
                    type="password"
                    name="password"
                    id="adminPassword"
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
                className="edge-button edge-button--primary btn-fill"
                style={{ width: "100%", fontWeight: "700" }}
              >
                {"دخول لوحة التحكم 🔑"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}
