import React from "react";
export default function Page() {
  return (
    <React.Fragment>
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
            <a
              href="attendance"
              className="nav-link-item active"
              style={{ color: "var(--primary)", fontWeight: "800" }}
            >
              {"📲 بوابة الحضور"}
            </a>
            <a href="assistant" className="nav-link-item ">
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
                  <i className="ti ti-messages" style={{ marginLeft: "6px" }} />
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
          <a href="attendance" className="mobile-nav-link active">
            {"📲 بوابة الحضور السريع"}
          </a>
          <a href="assistant" className="mobile-nav-link ">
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
      <div id="alert-box" />
      <div className="attendance-page-container">
        <div id="networkStatusBanner" className="network-status-banner online">
          <div className="network-status-left">
            <span className="status-indicator-dot" />
            <div className="status-texts">
              <span className="status-title" id="networkStatusTitle">
                {"🟢 متصل بالإنترنت (وضع المزامنة المباشر)"}
              </span>
              <span className="status-subtitle" id="networkStatusDesc">
                {
                  "يتم تسجيل الحضور ورفعه تلقائياً للموقع فوراً. في حال انقطاع النت سيعمل النظام أوفلاين دون توقف!"
                }
              </span>
            </div>
          </div>
          <div className="network-status-actions">
            <div id="offlineQueueBadge" className="offline-queue-badge hidden">
              <i className="ti ti-clock" />{" "}
              <span id="offlineQueueCount">{"0"}</span>
              {" بانتظار المزامنة\n            "}
            </div>
            <button
              type="button"
              id="manualSyncBtn"
              onClick={function (event) {
                const result = function (event) {
                  triggerManualSync();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              className="btn-manual-sync hidden"
              title="مزامنة التسجيلات المحفوظة مع الموقع الآن"
            >
              <i className="ti ti-refresh" />
              {" مزامنة الآن للموقع\n            "}
            </button>
          </div>
        </div>
        <div className="panel-card">
          <div className="card-hero-head">
            <div className="hero-icon-box">
              <i className="ti ti-scan" />
            </div>
            <div>
              <h2>{"جلسة حضور السنتر الذكية"}</h2>
              <p>
                {
                  "اختر السنتر والمجموعة لبدء التحضير التلقائي بالكاميرا أو إدخال كود الطالب"
                }
              </p>
            </div>
          </div>
          <div className="form-field">
            <label>
              <i className="ti ti-building-community" />
              {" بيانات حصة السنتر والمجموعة *"}
            </label>
            <div className="schedule-grid">
              <div className="schedule-choice">
                <label htmlFor="setup-center">
                  <i className="ti ti-building" />
                  {" السنتر"}
                </label>
                <select
                  id="setup-center"
                  className="form-control"
                  onChange={function (event) {
                    const result = function (event) {
                      onCenterChange();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="">{"-- اختر السنتر --"}</option>
                </select>
              </div>
              <div className="schedule-choice">
                <label htmlFor="setup-grade">
                  <i className="ti ti-school" />
                  {" الصف الدراسي"}
                </label>
                <select
                  id="setup-grade"
                  className="form-control"
                  onChange={function (event) {
                    const result = function (event) {
                      onGradeChange();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  disabled={true}
                >
                  <option value="">{"-- اختر الصف --"}</option>
                </select>
              </div>
              <div className="schedule-choice">
                <label htmlFor="setup-day">
                  <i className="ti ti-calendar" />
                  {" اليوم"}
                </label>
                <select
                  id="setup-day"
                  className="form-control"
                  onChange={function (event) {
                    const result = function (event) {
                      onDayChange();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  disabled={true}
                >
                  <option value="">{"-- اختر اليوم --"}</option>
                </select>
              </div>
              <div className="schedule-choice">
                <label htmlFor="setup-time">
                  <i className="ti ti-clock" />
                  {" الساعة / المجموعة"}
                </label>
                <select
                  id="setup-time"
                  className="form-control"
                  onChange={function (event) {
                    const result = function (event) {
                      onTimeChange();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  disabled={true}
                >
                  <option value="">{"-- اختر الساعة --"}</option>
                </select>
              </div>
            </div>
            <small id="schedule-help" className="help-pill">
              <i className="ti ti-info-circle" />
              {
                " اختر السنتر أولاً، ثم أكمل باقي بيانات المجموعة بالترتيب.\n            "
              }
            </small>
          </div>
          <div className="form-field">
            <label>
              <i className="ti ti-adjustments-horizontal" />
              {" نوع جلسة التحضير *"}
            </label>
            <div className="mode-cards-grid">
              <label className="mode-card active" id="label-mode-regular">
                <input
                  type="radio"
                  name="attendMode"
                  defaultValue="regular"
                  id="mode-regular"
                  defaultChecked={true}
                  onChange={function (event) {
                    const result = function (event) {
                      onAttendModeChange();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                />
                <div>
                  <span className="mode-card-title">
                    <i
                      className="ti ti-user-check"
                      style={{ color: "#00b894" }}
                    />
                    {" تحضير سنتر عادي"}
                  </span>
                  <span className="mode-card-sub">
                    {"تسجيل الحضور بالسنتر فقط بدون ربط بفيديو"}
                  </span>
                </div>
              </label>
              <label className="mode-card" id="label-mode-video">
                <input
                  type="radio"
                  name="attendMode"
                  defaultValue="video"
                  id="mode-video"
                  onChange={function (event) {
                    const result = function (event) {
                      onAttendModeChange();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                />
                <div>
                  <span className="mode-card-title">
                    <i
                      className="ti ti-video"
                      style={{ color: "var(--primary)" }}
                    />
                    {" تحضير مع محاضرة أونلاين"}
                  </span>
                  <span className="mode-card-sub">
                    {"فتح المحاضرة في حساب الطالب فور تحضيره"}
                  </span>
                </div>
              </label>
            </div>
          </div>
          <div
            className="form-field"
            id="video-select-group"
            style={{ display: "none" }}
          >
            <label>
              <i className="ti ti-player-play" />
              {" المحاضرة الأونلاين المراد تفعيلها للطلاب *"}
            </label>
            <select id="setup-video" className="form-control">
              <option value="">{"-- أكمل بيانات حصة السنتر أولاً --"}</option>
            </select>
          </div>
          <div className="manual-box">
            <label
              style={{
                fontSize: "0.86rem",
                fontWeight: "800",
                color: "var(--text-dark)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <i
                className="ti ti-keyboard"
                style={{ color: "var(--primary)" }}
              />
              {
                " أو التحضير السريع بكتابة بريد / كود الطالب يدوياً\n            "
              }
            </label>
            <div className="manual-input-row">
              <input
                type="text"
                id="manual-student-id"
                placeholder="اكتب بريد الطالب (مثال: ahmed) أو رقمه..."
                onKeyDown={function (event) {
                  const result = function (event) {
                    if (event.key === "Enter") submitManualAttendance();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              />
              <button
                type="button"
                id="manual-attendance-btn"
                onClick={function (event) {
                  const result = function (event) {
                    submitManualAttendance();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                className="btn-manual-submit"
              >
                <i className="ti ti-check" />
                {" تحضير يدوياً\n                "}
              </button>
            </div>
          </div>
          <div id="qr-reader-container">
            <div id="qr-reader" style={{ width: "100%" }} />
          </div>
          <button
            id="action-btn"
            onClick={function (event) {
              const result = function (event) {
                toggleSession();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }}
            className="btn-action-start"
          >
            <i className="ti ti-scan" />
            {" بدء جلسة التحضير وتشغيل الكاميرا\n        "}
          </button>
        </div>
        <div className="logs-card">
          <div className="logs-header">
            <h3>
              <i
                className="ti ti-users-group"
                style={{ color: "var(--primary)" }}
              />
              {" الطلاب الحاضرين اليوم"}
            </h3>
            <span className="logs-count" id="live-count">
              <i className="ti ti-check" />
              {" 0"}
            </span>
          </div>
          <div className="logs-table-wrapper">
            <table className="logs-table">
              <thead>
                <tr>
                  <th style={{ width: "45px", textAlign: "center" }}>{"#"}</th>
                  <th>{"الطالب"}</th>
                  <th>{"السنتر والمجموعة"}</th>
                  <th>{"توقيت التحضير"}</th>
                  <th style={{ textAlign: "center" }}>{"حالة المزامنة"}</th>
                </tr>
              </thead>
              <tbody id="logs-tbody">
                <tr id="empty-row">
                  <td
                    colSpan="5"
                    style={{
                      textAlign: "center",
                      color: "var(--gray)",
                      padding: "32px 14px",
                    }}
                  >
                    <i
                      className="ti ti-scan"
                      style={{
                        fontSize: "2.2rem",
                        display: "block",
                        marginBottom: "8px",
                        opacity: "0.4",
                      }}
                    />
                    {
                      "\n                            لم يتم مسح أي طالب بعد في هذه الجلسة.\n                        "
                    }
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}
