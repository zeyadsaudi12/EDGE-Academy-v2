import React from "react";
export default function Page() {
  return (
    <React.Fragment>
      <div className="login-wrap" id="loginPage">
        <div className="login-card">
          <div className="login-logo">{"🎓"}</div>
          <h2>{"بوابة المساعد"}</h2>
          <p>{"سجّل الدخول بحساب المدرس أو المساعد المعتمد من صفحة المنصة."}</p>
          <a href="login" className="login-btn">
            {"الانتقال لتسجيل الدخول "}
            <i className="ti ti-arrow-left" />
          </a>
        </div>
      </div>
      <div id="dashPage" style={{ display: "none" }}>
        <header>
          <div className="header-inner">
            <div className="header-right">
              <button
                type="button"
                className="nav-back-btn"
                onClick={function (event) {
                  const result = function (event) {
                    goBack();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                title="رجوع للصفحة السابقة"
              >
                <i className="ti ti-arrow-right" />
                <span>{"رجوع"}</span>
              </button>
              <a
                href="assistant-hub"
                className="header-brand"
                aria-label="EDGE Academy"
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
            <div className="header-center">
              <a href="assistant-dashboard" className="nav-link-item ">
                {"📊 متابعة الطلاب"}
              </a>
              <a href="attendance" className="nav-link-item ">
                {"📲 بوابة الحضور"}
              </a>
              <a
                href="assistant"
                className="nav-link-item active"
                style={{ color: "var(--primary)", fontWeight: "800" }}
              >
                {"💬 أسئلة الطلاب"}
              </a>
              <a href="assistant-exams" className="nav-link-item ">
                {"📝 إدارة الامتحانات"}
              </a>
              <a href="assistant-hub" className="nav-link-item ">
                {"🎓 بوابة المساعد"}
              </a>
            </div>
            <div className="header-left">
              <nav
                className="header-actions"
                id="authActions"
                style={{ display: "none" }}
              />
              <div className="user-dropdown-container" id="userDropdownArea">
                <button
                  className="user-menu-btn"
                  onClick={function (event) {
                    const result = function (event) {
                      toggleUserMenu();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <span id="navUserName">{"مساعد المعلم"}</span>
                  <div className="user-icon-circle">{"👤"}</div>
                </button>
                <div className="user-dropdown-menu" id="userMenu">
                  <a href="assistant-dashboard" className="menu-item">
                    <i
                      className="ti ti-layout-dashboard"
                      style={{ marginLeft: "6px" }}
                    />
                    {" لوحة المتابعة\n                    "}
                  </a>
                  <a href="attendance" className="menu-item">
                    <i className="ti ti-scan" style={{ marginLeft: "6px" }} />
                    {" بوابة الحضور السريع\n                    "}
                  </a>
                  <a href="assistant" className="menu-item">
                    <i
                      className="ti ti-messages"
                      style={{ marginLeft: "6px" }}
                    />
                    {" أسئلة الطلاب\n                    "}
                  </a>
                  <a href="assistant-exams" className="menu-item">
                    <i
                      className="ti ti-clipboard-check"
                      style={{ marginLeft: "6px" }}
                    />
                    {" إدارة الامتحانات\n                    "}
                  </a>
                  <a href="assistant-hub" className="menu-item">
                    <i className="ti ti-home" style={{ marginLeft: "6px" }} />
                    {" بوابة المساعد الرئيسية\n                    "}
                  </a>
                  <hr />
                  <button
                    onClick={function (event) {
                      const result = function (event) {
                        handleLogout();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="menu-item logout-btn"
                    style={{
                      width: "100%",
                      textAlign: "right",
                      border: "none",
                      background: "none",
                      cursor: "pointer",
                    }}
                  >
                    {
                      "\n                        🚪 تسجيل خروج\n                    "
                    }
                  </button>
                </div>
              </div>
              <div className="theme-capsule" aria-label="تبديل المظهر">
                <button
                  type="button"
                  className="theme-toggle"
                  aria-label="التبديل للوضع الداكن"
                  aria-pressed="false"
                  title="التبديل للوضع الداكن"
                />
              </div>
              <button
                className="hamburger-btn"
                onClick={function (event) {
                  const result = function (event) {
                    toggleMobileMenu();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                aria-label="القائمة"
              >
                <i className="fas fa-bars" />
              </button>
            </div>
          </div>
          <div className="mobile-nav-menu" id="mobileNavMenu">
            <a
              href="javascript:void(0)"
              onClick={function (event) {
                const result = function (event) {
                  goBack();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              className="mobile-nav-link"
              style={{
                color: "var(--primary)",
                fontWeight: "900",
                background: "rgba(26,107,219,0.1)",
                borderRadius: "12px",
                marginBottom: "8px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <i className="ti ti-arrow-right" />
              {" ↩️ رجوع للصفحة السابقة\n        "}
            </a>
            <a href="assistant-dashboard" className="mobile-nav-link ">
              {"📊 لوحة متابعة الطلاب"}
            </a>
            <a href="attendance" className="mobile-nav-link ">
              {"📲 بوابة الحضور السريع"}
            </a>
            <a href="assistant" className="mobile-nav-link active">
              {"💬 أسئلة الطلاب"}
            </a>
            <a href="assistant-exams" className="mobile-nav-link ">
              {"📝 إدارة الامتحانات"}
            </a>
            <a href="assistant-hub" className="mobile-nav-link ">
              {"🎓 بوابة المساعد"}
            </a>
            <div
              className="mobile-menu-auth"
              style={{
                borderTop: "1px solid var(--border)",
                paddingTop: "10px",
                marginTop: "8px",
              }}
            >
              <button
                onClick={function (event) {
                  const result = function (event) {
                    handleLogout();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                className="mobile-nav-link"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  width: "100%",
                  textAlign: "right",
                  color: "#e74c3c",
                  fontFamily: "inherit",
                  fontWeight: "800",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                {"\n                🚪 تسجيل خروج\n            "}
              </button>
            </div>
          </div>
        </header>
        <div className="main">
          <div className="toolbar">
            <h2>
              <i
                className="ti ti-inbox"
                style={{ color: "var(--primary, #1a6bdb)" }}
              />
              {"\n                الأسئلة الواردة\n                "}
              <span className="count-badge" id="qCount">
                {"0"}
              </span>
            </h2>
            <div className="toolbar-actions">
              <div
                className="q-filter-tabs"
                role="tablist"
                aria-label="تصفية الأسئلة"
              >
                <button
                  type="button"
                  className="q-filter-tab active"
                  onClick={function (event) {
                    const result = function (event) {
                      setStatusFilter("all", this);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  {"الكل"}
                </button>
                <button
                  type="button"
                  className="q-filter-tab"
                  onClick={function (event) {
                    const result = function (event) {
                      setStatusFilter("pending", this);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  {"بانتظار الرد"}
                </button>
                <button
                  type="button"
                  className="q-filter-tab"
                  onClick={function (event) {
                    const result = function (event) {
                      setStatusFilter("resolved", this);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  {"تم الرد"}
                </button>
              </div>
              <button
                className="refresh-btn"
                onClick={function (event) {
                  const result = function (event) {
                    loadQuestions();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <i className="ti ti-refresh" />
                {" تحديث\n                "}
              </button>
            </div>
          </div>
          <div className="filter-bar">
            <input
              type="text"
              id="searchInput"
              placeholder="🔍  ابحث باسم الطالب أو السؤال أو اسم المحاضرة..."
              onInput={function (event) {
                const result = function (event) {
                  renderGrid();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            />
          </div>
          <div id="questions-grid">
            <div className="spinner">
              <i
                className="ti ti-loader ti-spin"
                style={{ fontSize: "2rem" }}
              />
              <br />
              {"جاري التحميل..."}
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}
