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
              href="teacher-dashboard"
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
          <nav className="header-center">
            <a
              href="teacher-dashboard"
              className="nav-link-item active"
              aria-current="page"
            >
              <i className="ti ti-layout-dashboard" />
              <span>{"لوحة المعلم"}</span>
            </a>
            <a href="assistant-dashboard" className="nav-link-item">
              <i className="ti ti-users" />
              <span>{"متابعة الطلاب"}</span>
            </a>
            <a
              href="attendance"
              className="nav-link-item"
              data-school-only="true"
            >
              <i className="ti ti-calendar-check" />
              <span>{"الحضور"}</span>
            </a>
            <a href="assistant" className="nav-link-item">
              <i className="ti ti-message-circle-question" />
              <span>{"أسئلة الطلاب"}</span>
            </a>
          </nav>
          <div className="header-left">
            <nav
              className="header-actions"
              id="authActions"
              style={{ display: "none" }}
            />
            <div
              className="user-dropdown-container"
              id="userDropdownArea"
              style={{ display: "none" }}
            >
              <button
                className="user-menu-btn"
                onClick={function (event) {
                  const result = function (event) {
                    toggleUserMenu();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <span id="navUserName">{"المعلم"}</span>
                <div className="user-icon-circle">{"👤"}</div>
              </button>
              <div className="user-dropdown-menu" id="userMenu">
                <a
                  href="teacher-dashboard"
                  className="menu-item"
                  style={{ color: "var(--dash-primary)", fontWeight: "800" }}
                >
                  {"📊 لوحة المعلم"}
                </a>
                <div className="menu-item balance-item">
                  <span>{"💰 الرصيد:"}</span>
                  <span id="userPoints">{"0"}</span>
                  {" ج.م"}
                </div>
                <hr />
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      handleLogout();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  className="menu-item logout-btn"
                >
                  {"🚪 تسجيل خروج"}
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
              type="button"
              className="edge-button edge-button--primary btn-fill"
              onClick={function (event) {
                const result = function (event) {
                  handleLogout ? handleLogout() : logout();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              style={{ padding: "8px 18px", fontSize: "0.88rem" }}
            >
              <i className="ti ti-logout" style={{ marginLeft: "4px" }} />
              {" خروج\n                "}
            </button>
            <button
              type="button"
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
            href="teacher-dashboard"
            className="mobile-nav-link active"
            aria-current="page"
          >
            <i className="ti ti-layout-dashboard" />
            <span>{"لوحة المعلم"}</span>
          </a>
          <a href="assistant-dashboard" className="mobile-nav-link">
            <i className="ti ti-users" />
            <span>{"متابعة الطلاب"}</span>
          </a>
          <a
            href="attendance"
            className="mobile-nav-link"
            data-school-only="true"
          >
            <i className="ti ti-calendar-check" />
            <span>{"الحضور"}</span>
          </a>
          <a href="assistant" className="mobile-nav-link">
            <i className="ti ti-message-circle-question" />
            <span>{"أسئلة الطلاب"}</span>
          </a>
          <div
            className="mobile-menu-auth"
            id="mobileAuthGuest"
            style={{ display: "none" }}
          />
          <div
            className="mobile-menu-auth"
            id="mobileAuthUser"
            style={{ display: "flex" }}
          >
            <button
              onClick={function (event) {
                const result = function (event) {
                  handleLogout ? handleLogout() : logout();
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
                color: "#dc2626",
                fontFamily: "inherit",
                fontWeight: "800",
              }}
            >
              {"🚪 تسجيل خروج"}
            </button>
          </div>
        </div>
      </header>
      <div
        className="dash-sidebar-backdrop"
        id="dashSidebarBackdrop"
        onClick={function (event) {
          const result = function (event) {
            toggleSidebar(false);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }}
      />
      <button
        className="sidebar-mobile-toggle"
        onClick={function (event) {
          const result = function (event) {
            toggleSidebar();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }}
        aria-controls="dashSidebar"
        aria-expanded="false"
        aria-label="القائمة الجانبية"
      >
        <i className="ti ti-layout-sidebar-right" />
        <span>{"القائمة الجانبية"}</span>
      </button>
      <div className="dash-layout">
        <aside className="dash-sidebar" id="dashSidebar">
          <div className="dash-sidebar-top-controls">
            <span
              style={{
                fontSize: "0.85rem",
                fontWeight: "800",
                color: "var(--dash-muted)",
              }}
            >
              {"قائمة المعلم"}
            </span>
            <button
              type="button"
              className="dash-sidebar-close"
              onClick={function (event) {
                const result = function (event) {
                  toggleSidebar(false);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              aria-label="إخفاء القائمة الجانبية"
            >
              {"✕"}
            </button>
          </div>
          <div className="sidebar-teacher-card">
            <img
              id="sidebarAvatarImg"
              className="sidebar-avatar"
              src=""
              alt="المدرس"
              style={{ display: "none" }}
              onError={function (event) {
                const result = function (event) {
                  this.onerror = null;
                  this.src = "imges/edge-square.jpg";
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            />
            <div id="sidebarAvatarFallback" className="sidebar-avatar">
              {"م"}
            </div>
            <div style={{ minWidth: "0", flex: "1" }}>
              <div className="sidebar-teacher-name" id="sidebarTeacherName">
                {"حساب المعلم"}
              </div>
              <span className="sidebar-teacher-sub" id="sidebarTeacherSubject">
                {"المادة الدراسية"}
              </span>
            </div>
          </div>
          <div className="sidebar-menu">
            <div className="sidebar-section-title">
              <span>{"الرئيسية والمالية"}</span>
            </div>
            <button
              className="sidebar-link active"
              onClick={function (event) {
                const result = function (event) {
                  activateTab("overview", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="sidebar-link-content">
                <i className="ti ti-layout-dashboard" />
                <span>{"نظرة عامة والنسب"}</span>
              </div>
            </button>
            <button
              className="sidebar-link"
              onClick={function (event) {
                const result = function (event) {
                  activateTab("sales", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="sidebar-link-content">
                <i className="ti ti-chart-line" />
                <span>{"المبيعات والإحصائيات"}</span>
              </div>
              <span
                className="sidebar-badge badge-currency"
                id="sideBadgeSales"
              >
                {"0 ج"}
              </span>
            </button>
            <div className="sidebar-section-title">
              <span>{"المحتوى والامتحانات"}</span>
            </div>
            <button
              className="sidebar-link"
              onClick={function (event) {
                const result = function (event) {
                  activateTab("videos", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="sidebar-link-content">
                <i className="ti ti-video" />
                <span>{"الفيديوهات والمشاهدات"}</span>
              </div>
              <span className="sidebar-badge" id="sideBadgeVideos">
                {"0"}
              </span>
            </button>
            <button
              className="sidebar-link"
              onClick={function (event) {
                const result = function (event) {
                  activateTab("exams", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="sidebar-link-content">
                <i className="ti ti-file-certificate" />
                <span>{"الامتحانات والدرجات"}</span>
              </div>
              <span className="sidebar-badge" id="sideBadgeExams">
                {"0"}
              </span>
            </button>
            <button
              className="sidebar-link"
              onClick={function (event) {
                const result = function (event) {
                  activateTab("questions", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="sidebar-link-content">
                <i className="ti ti-messages" />
                <span>{"استفسارات الطلاب"}</span>
              </div>
              <span className="sidebar-badge" id="sideBadgeQuestions">
                {"0"}
              </span>
            </button>
            <div className="sidebar-section-title">
              <span id="sideTeacherStudentSectionTitle">
                {"الطلاب والسناتر"}
              </span>
            </div>
            <button
              className="sidebar-link"
              data-school-only="true"
              onClick={function (event) {
                const result = function (event) {
                  activateTab("centers", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="sidebar-link-content">
                <i className="ti ti-map-pin" />
                <span>{"أماكن وسناتر الطلاب"}</span>
              </div>
              <span className="sidebar-badge" id="sideBadgeCenters">
                {"0"}
              </span>
            </button>
            <a
              href="assistant-dashboard"
              target="_blank"
              className="sidebar-link"
              style={{ textDecoration: "none" }}
            >
              <div className="sidebar-link-content">
                <i className="ti ti-layout-dashboard" />
                <span>{"لوحة وسجلات المساعد"}</span>
              </div>
              <span
                className="sidebar-badge"
                style={{
                  background: "var(--dash-primary)",
                  color: "#fff",
                  fontWeight: "800",
                }}
              >
                {"جديد"}
              </span>
            </a>
            <button
              className="sidebar-link"
              onClick={function (event) {
                const result = function (event) {
                  activateTab("students", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="sidebar-link-content">
                <i className="ti ti-user-x" />
                <span>{"الطلبة غير المفعلين"}</span>
              </div>
              <span
                className="sidebar-badge badge-warning"
                id="sideBadgeInactive"
              >
                {"0"}
              </span>
            </button>
          </div>
          <div className="sidebar-footer">
            <a href="/" className="sidebar-footer-link" title="المنصة الرئيسية">
              <i className="ti ti-home" />
              <span>{"المنصة الرئيسية"}</span>
            </a>
            <button
              className="sidebar-logout-btn"
              onClick={function (event) {
                const result = function (event) {
                  logout();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-logout" />
              <span>{"تسجيل الخروج"}</span>
            </button>
          </div>
        </aside>
        <main className="dash-main">
          <div
            id="dashLoader"
            style={{ textAlign: "center", padding: "100px 20px" }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                border: "4px solid rgba(26,107,219,0.2)",
                borderTopColor: "#1a6bdb",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
                margin: "0 auto 16px",
              }}
            />
            <h3 style={{ fontSize: "1.15rem", fontWeight: "800" }}>
              {"جاري تحميل لوحة المؤشرات والسناتر..."}
            </h3>
          </div>
          <div id="dashContent" style={{ display: "none" }}>
            <div className="teacher-hero-banner">
              <div>
                <h1 className="hero-welcome-h1" id="heroGreeting">
                  {"مرحباً بك أستاذنا ✨"}
                </h1>
                <p className="hero-welcome-p" id="heroSubjectText">
                  {
                    "متابعة تفاعلية لحضور الطلاب والسناتر والامتحانات والمشاهدات"
                  }
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginTop: "12px",
                  }}
                >
                  <div id="heroProfileLinkWrap" />
                  <div
                    id="adminTeacherSwitcherArea"
                    style={{
                      display: "none",
                      background: "rgba(0,0,0,0.2)",
                      padding: "6px 14px",
                      borderRadius: "50px",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: "800",
                        color: "#cbd5e1",
                        marginLeft: "6px",
                      }}
                    >
                      <i className="ti ti-switch-horizontal" />
                      {" تبديل المعلم:"}
                    </span>
                    <select
                      id="adminTeacherSelect"
                      onChange={function (event) {
                        const result = function (event) {
                          location.href =
                            "teacher-dashboard?teacherId=" + this.value;
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      style={{
                        background: "#1e293b",
                        color: "#fff",
                        border: "1px solid #475569",
                        padding: "4px 10px",
                        borderRadius: "8px",
                        fontWeight: "700",
                        fontFamily: "inherit",
                        outline: "none",
                        cursor: "pointer",
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="hero-stat-badge">
                <i
                  className="ti ti-activity"
                  style={{ fontSize: "1.8rem", color: "#38bdf8" }}
                />
                <div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "#bfdbfe",
                      fontWeight: "700",
                    }}
                  >
                    {"معدل نشاط الطلاب"}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Outfit'",
                      fontSize: "1.35rem",
                      fontWeight: "900",
                    }}
                    id="heroActiveRate"
                  >
                    {"0%"}
                  </div>
                </div>
              </div>
            </div>
            <div className="metrics-grid">
              <div className="metric-card">
                <div className="metric-top">
                  <div className="metric-icon-wrap blue">
                    <i className="ti ti-users-group" />
                  </div>
                  <span className="pct-pill good" id="metricActivePct">
                    {"0% نشاط"}
                  </span>
                </div>
                <div>
                  <div className="metric-main-val" id="metricActiveCount">
                    {"0"}
                  </div>
                  <div className="metric-title">
                    {"الطلاب الفعّالين (المتفاعلين)"}
                  </div>
                  <div className="metric-progress-track">
                    <div
                      className="metric-progress-bar bar-blue"
                      id="metricActiveBar"
                      style={{ width: "0%" }}
                    />
                  </div>
                  <div className="metric-subtext">
                    <span>
                      {"إجمالي المسجلين: "}
                      <b id="metricTotalRegistered">{"0"}</b>
                    </span>
                    <span id="metricActiveRatioText">{"0 / 0"}</span>
                  </div>
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-top">
                  <div className="metric-icon-wrap emerald">
                    <i className="ti ti-qrcode" />
                  </div>
                  <span className="pct-pill good" id="metricAttendPct">
                    {"0% حضور"}
                  </span>
                </div>
                <div>
                  <div className="metric-main-val" id="metricAttendCount">
                    {"0"}
                  </div>
                  <div className="metric-title" id="metricAttendTitle">
                    {"مرات الحضور المسجلة بالسناتر"}
                  </div>
                  <div className="metric-progress-track">
                    <div
                      className="metric-progress-bar bar-emerald"
                      id="metricAttendBar"
                      style={{ width: "0%" }}
                    />
                  </div>
                  <div className="metric-subtext">
                    <span>{"نسبة الحضور التقديرية"}</span>
                    <span id="metricAttendSub">{"0 طالب"}</span>
                  </div>
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-top">
                  <div className="metric-icon-wrap purple">
                    <i className="ti ti-award" />
                  </div>
                  <span className="pct-pill info" id="metricPassRate">
                    {"0% نجاح"}
                  </span>
                </div>
                <div>
                  <div className="metric-main-val" id="metricExamResultsCount">
                    {"0"}
                  </div>
                  <div className="metric-title">
                    {"إجمالي نتائج واختبارات الطلاب"}
                  </div>
                  <div className="metric-progress-track">
                    <div
                      className="metric-progress-bar bar-purple"
                      id="metricPassBar"
                      style={{ width: "0%" }}
                    />
                  </div>
                  <div className="metric-subtext">
                    <span>{"متوسط درجات الطلاب"}</span>
                    <span id="metricAvgScore">{"0%"}</span>
                  </div>
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-top">
                  <div className="metric-icon-wrap orange">
                    <i className="ti ti-player-play" />
                  </div>
                  <span className="pct-pill warning" id="metricInquiriesCount">
                    {"0 سؤال"}
                  </span>
                </div>
                <div>
                  <div className="metric-main-val" id="metricTotalViews">
                    {"0"}
                  </div>
                  <div className="metric-title">
                    {"إجمالي مشاهدات الحصص والدروس"}
                  </div>
                  <div className="metric-progress-track">
                    <div
                      className="metric-progress-bar bar-orange"
                      id="metricViewsBar"
                      style={{ width: "0%" }}
                    />
                  </div>
                  <div className="metric-subtext">
                    <span>{"عدد الفيديوهات المرفوعة"}</span>
                    <span id="metricVideosCount">{"0 فيديو"}</span>
                  </div>
                </div>
              </div>
            </div>
            <div id="tab-overview" className="tab-content-area active">
              <div
                className="dash-charts-grid-2"
                style={{ marginBottom: "24px" }}
              >
                <div className="dash-widget-box">
                  <div className="widget-header">
                    <h3>
                      <i className="ti ti-chart-pie" />
                      {" نظرة عامة على المنصة"}
                    </h3>
                  </div>
                  <div className="widget-body">
                    <div
                      className="platform-donut-wrap"
                      style={{ height: "200px" }}
                    >
                      <canvas id="chartPlatformOverview" />
                    </div>
                    <div className="platform-donut-legend">
                      <span className="p-legend-item">
                        <span
                          className="p-dot"
                          style={{ background: "#6366f1" }}
                        />
                        {"المدرسين"}
                      </span>
                      <span className="p-legend-item">
                        <span
                          className="p-dot"
                          style={{ background: "#f87171" }}
                        />
                        {"الطلبة"}
                      </span>
                      <span className="p-legend-item">
                        <span
                          className="p-dot"
                          style={{ background: "#14b8a6" }}
                        />
                        {"الكورسات"}
                      </span>
                      <span className="p-legend-item">
                        <span
                          className="p-dot"
                          style={{ background: "#f59e0b" }}
                        />
                        {"المحاضرات"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="dash-widget-box">
                  <div className="widget-header">
                    <h3>
                      <i className="ti ti-user-check" />
                      {" نسبة الطلاب الفعّالين مقابل غير الفعّالين"}
                    </h3>
                  </div>
                  <div className="widget-body">
                    <div style={{ position: "relative", height: "200px" }}>
                      <canvas id="chartActiveVsInactive" />
                    </div>
                    <div className="active-students-pills-row">
                      <div className="active-pill-box">
                        <span
                          className="active-num-badge teal"
                          id="badgeActiveCount"
                        >
                          {"0"}
                        </span>
                        <span
                          style={{
                            fontSize: "0.8rem",
                            fontWeight: "700",
                            color: "var(--dash-muted)",
                          }}
                        >
                          {"اشتروا اشتراكات"}
                        </span>
                      </div>
                      <div className="active-pill-box">
                        <span
                          className="active-num-badge"
                          style={{
                            background: "rgba(148,163,184,0.2)",
                            color: "var(--dash-text)",
                          }}
                          id="badgeInactiveCount"
                        >
                          {"0"}
                        </span>
                        <span
                          style={{
                            fontSize: "0.8rem",
                            fontWeight: "700",
                            color: "var(--dash-muted)",
                          }}
                        >
                          {"مسجلين فقط"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="centers-attendance-section"
                style={{ padding: "24px", marginBottom: "24px" }}
              >
                <div
                  className="section-header-flex"
                  style={{ marginBottom: "16px" }}
                >
                  <div className="section-title-wrap">
                    <h2>
                      <i
                        className="ti ti-trophy"
                        style={{ color: "#eab308" }}
                      />
                      {
                        "\n                                    لوحة شرف الأوائل (المتفوقين دراسياً)\n                                "
                      }
                    </h2>
                    <p>
                      {
                        "أعلى الطلاب الحاصلين على درجات متفوقة مع إمكانية التهنئة المباشرة"
                      }
                    </p>
                  </div>
                </div>
                <div
                  id="topStudentsListWrap"
                  className="centers-breakdown-list"
                />
              </div>
              <div
                className="dash-charts-grid-2"
                style={{ marginBottom: "24px" }}
              >
                <div className="dash-widget-box" data-school-only="true">
                  <div className="widget-header">
                    <h3>
                      <i className="ti ti-school" />
                      {" توزيع الصفوف الدراسية (Top 3)"}
                    </h3>
                  </div>
                  <div className="widget-body">
                    <div style={{ height: "180px" }}>
                      <canvas id="chartTopGrades" />
                    </div>
                    <div
                      id="gradesLegendContainer"
                      style={{
                        marginTop: "12px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        padding: "0 8px",
                      }}
                    />
                  </div>
                </div>
                <div className="dash-widget-box">
                  <div className="widget-header">
                    <h3>
                      <i className="ti ti-map-pins" />
                      {" أعلى 10 محافظات تسجيلاً"}
                    </h3>
                  </div>
                  <div className="widget-body" style={{ height: "280px" }}>
                    <canvas id="chartTopGovs" />
                  </div>
                </div>
              </div>
              <div className="dash-charts-grid-2">
                <div className="dash-widget-box">
                  <div className="widget-header">
                    <h3>
                      <i className="ti ti-video" />
                      {" آخر المحاضرات المضافة"}
                    </h3>
                    <a
                      href="#"
                      onClick={function (event) {
                        const result = function (event) {
                          activateTab("videos");
                          return false;
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      className="widget-header-link"
                    >
                      {"عرض الكل"}
                    </a>
                  </div>
                  <div className="widget-body" style={{ padding: "12px 16px" }}>
                    <div
                      className="recent-items-list"
                      id="recentLecturesList"
                    />
                  </div>
                </div>
                <div className="dash-widget-box">
                  <div className="widget-header">
                    <h3>
                      <i className="ti ti-user-plus" />
                      {" آخر الطلاب المسجلين"}
                    </h3>
                  </div>
                  <div className="widget-body" style={{ padding: "12px 16px" }}>
                    <div
                      className="recent-items-list"
                      id="recentStudentsList"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div id="tab-sales" className="tab-content-area">
              <div id="salesSummaryWrap" style={{ marginBottom: "24px" }}>
                <div
                  className="dash-widget-box"
                  style={{ marginBottom: "24px", padding: "24px" }}
                >
                  <div className="sales-grand-card">
                    <div className="grand-card-label">
                      {"إجمالي المبيعات المحققة"}
                    </div>
                    <div className="grand-card-val" id="salesGrandVal">
                      {"0 ج"}
                    </div>
                  </div>
                  <div className="sales-sub-grid">
                    <div className="sales-sub-card">
                      <div className="sub-card-title">{"مبيعات الكورسات"}</div>
                      <div className="sub-card-val" id="subSalesCoursesVal">
                        {"0"}
                      </div>
                      <div className="sub-card-ops" id="subSalesCoursesOps">
                        {"0 عملية"}
                      </div>
                    </div>
                    <div className="sales-sub-card">
                      <div className="sub-card-title">{"مبيعات الباكدجات"}</div>
                      <div className="sub-card-val" id="subSalesPackagesVal">
                        {"0"}
                      </div>
                      <div className="sub-card-ops" id="subSalesPackagesOps">
                        {"0 عملية"}
                      </div>
                    </div>
                    <div className="sales-sub-card">
                      <div className="sub-card-title">{"مبيعات المحاضرات"}</div>
                      <div className="sub-card-val" id="subSalesLecturesVal">
                        {"0"}
                      </div>
                      <div className="sub-card-ops" id="subSalesLecturesOps">
                        {"0 عملية"}
                      </div>
                    </div>
                    <div className="sales-sub-card">
                      <div className="sub-card-title">{"مبيعات السناتر"}</div>
                      <div className="sub-card-val" id="subSalesCentersVal">
                        {"0"}
                      </div>
                      <div className="sub-card-ops" id="subSalesCentersOps">
                        {"0 عملية"}
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="dash-widget-box"
                  style={{ marginBottom: "24px" }}
                >
                  <div className="widget-header">
                    <h3>
                      <i className="ti ti-chart-line" />
                      {" المبيعات الشهرية وتسجيلات الطلبة"}
                    </h3>
                  </div>
                  <div className="widget-body" style={{ height: "320px" }}>
                    <canvas id="chartMonthlySales" />
                  </div>
                </div>
              </div>
            </div>
            <div id="tab-videos" className="tab-content-area">
              <div className="dash-filter-row">
                <div className="search-box-input">
                  <i className="ti ti-search" />
                  <input
                    type="text"
                    id="searchVideosInput"
                    placeholder="ابحث باسم الفيديو أو الحصة..."
                    onInput={function (event) {
                      const result = function (event) {
                        filterVideosTab();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  />
                </div>
                <div
                  style={{
                    fontWeight: "800",
                    color: "var(--dash-muted)",
                    fontSize: "0.92rem",
                  }}
                >
                  {"\n                            إجمالي الفيديوهات: "}
                  <b id="tabVideosCount">{"0"}</b>
                </div>
              </div>
              <div id="videosAccordionWrap" />
            </div>
            <div id="tab-exams" className="tab-content-area">
              <div className="dash-filter-row">
                <div className="search-box-input">
                  <i className="ti ti-search" />
                  <input
                    type="text"
                    id="searchExamsInput"
                    placeholder="ابحث باسم الطالب أو رقم الهاتف..."
                    onInput={function (event) {
                      const result = function (event) {
                        filterExamsTable();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <select
                    id="selectExamFilter"
                    onChange={function (event) {
                      const result = function (event) {
                        filterExamsTable();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    style={{
                      padding: "9px 14px",
                      borderRadius: "10px",
                      border: "1px solid var(--dash-border)",
                      fontFamily: "inherit",
                      fontWeight: "700",
                      background: "var(--dash-card)",
                      color: "var(--dash-text)",
                    }}
                  >
                    <option value="ALL">{"جميع الامتحانات"}</option>
                  </select>
                  <button
                    onClick={function (event) {
                      const result = function (event) {
                        exportExamsCSV();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    style={{
                      padding: "9px 16px",
                      borderRadius: "10px",
                      background: "#f0fdf4",
                      border: "1px solid #86efac",
                      color: "#166534",
                      fontFamily: "inherit",
                      fontWeight: "800",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <i className="ti ti-file-spreadsheet" />
                    {" تصدير Excel\n                            "}
                  </button>
                </div>
              </div>
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>{"#"}</th>
                      <th>{"اسم الطالب"}</th>
                      <th>{"الامتحان"}</th>
                      <th>{"الصف الدراسي"}</th>
                      <th>{"المحافظة"}</th>
                      <th>{"النسبة المئوية"}</th>
                      <th>{"التقدير"}</th>
                      <th>{"الهاتف"}</th>
                      <th>{"مراسلة"}</th>
                    </tr>
                  </thead>
                  <tbody id="examResultsTbody" />
                </table>
              </div>
            </div>
            <div id="tab-questions" className="tab-content-area">
              <div className="dash-filter-row">
                <div className="search-box-input">
                  <i className="ti ti-search" />
                  <input
                    type="text"
                    id="searchQuestionsInput"
                    placeholder="ابحث في أسئلة الطلاب..."
                    onInput={function (event) {
                      const result = function (event) {
                        filterQuestionsTab();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  />
                </div>
                <div
                  style={{
                    fontWeight: "800",
                    color: "var(--dash-muted)",
                    fontSize: "0.92rem",
                  }}
                >
                  {"\n                            الأسئلة الواردة: "}
                  <b id="tabQuestionsCount">{"0"}</b>
                </div>
              </div>
              <div
                id="questionsCardsGrid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                  gap: "16px",
                }}
              />
            </div>
            <div
              id="tab-centers"
              className="tab-content-area"
              data-school-only="true"
            >
              <div
                className="centers-attendance-section"
                style={{ marginBottom: "24px" }}
              >
                <div className="section-header-flex">
                  <div className="section-title-wrap">
                    <h2>
                      <i
                        className="ti ti-chart-donut-filled"
                        style={{ color: "var(--dash-primary)" }}
                      />
                      {
                        "\n                                    مؤشر توزيع ونسب حضور الطلاب بالأماكن والسناتر\n                                "
                      }
                    </h2>
                    <p>
                      {
                        "مخطط دائري يوضح نسبة الطلاب الحاضرين في كل سنتر ومحافظة بلون مميز"
                      }
                    </p>
                  </div>
                  <div className="toggle-group">
                    <button
                      className="toggle-btn active"
                      id="btnToggleCenters"
                      onClick={function (event) {
                        const result = function (event) {
                          setAttendanceViewMode("centers");
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      {"حسب السناتر"}
                    </button>
                    <button
                      className="toggle-btn"
                      id="btnToggleGovs"
                      onClick={function (event) {
                        const result = function (event) {
                          setAttendanceViewMode("govs");
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      {"حسب المحافظات"}
                    </button>
                  </div>
                </div>
                <div className="centers-grid-layout">
                  <div className="center-chart-box">
                    <canvas id="chartCentersDonut" />
                    <div className="chart-center-cutout">
                      <div className="cutout-number" id="cutoutTotalCount">
                        {"0"}
                      </div>
                      <div className="cutout-label" id="cutoutLabelText">
                        {"طالب مسجل"}
                      </div>
                    </div>
                  </div>
                  <div
                    className="centers-breakdown-list"
                    id="centersBreakdownGrid"
                  />
                </div>
              </div>
              <div className="dash-filter-row">
                <div className="search-box-input">
                  <i className="ti ti-search" />
                  <input
                    type="text"
                    id="attendanceSearchInput"
                    placeholder="ابحث باسم الطالب أو السنتر..."
                    onInput={function (event) {
                      const result = function (event) {
                        filterAttendanceLogs();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <a
                    href="assistant-dashboard"
                    target="_blank"
                    style={{
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "var(--dash-primary)",
                      color: "#fff",
                      padding: "7px 14px",
                      borderRadius: "10px",
                      fontWeight: "800",
                      fontSize: "0.85rem",
                      boxShadow: "0 3px 10px rgba(26,107,219,0.2)",
                    }}
                  >
                    <i className="ti ti-layout-dashboard" />
                    {
                      " لوحة المساعد وسجلات الطلاب\n                            "
                    }
                  </a>
                  <div
                    style={{
                      fontWeight: "800",
                      color: "var(--dash-muted)",
                      fontSize: "0.92rem",
                    }}
                  >
                    {
                      "\n                                إجمالي المسجلين بالحضور: "
                    }
                    <b id="totalAttendRecords">{"0"}</b>
                  </div>
                </div>
              </div>
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>{"#"}</th>
                      <th>{"اسم الطالب"}</th>
                      <th>{"السنتر / المقر"}</th>
                      <th>{"اليوم"}</th>
                      <th>{"الميعاد"}</th>
                      <th>{"الصف الدراسي"}</th>
                      <th>{"وقت التسجيل"}</th>
                      <th>{"هاتف الطالب"}</th>
                      <th>{"تواصل واتساب"}</th>
                    </tr>
                  </thead>
                  <tbody id="attendanceTableBody" />
                </table>
              </div>
            </div>
            <div id="tab-students" className="tab-content-area">
              <div className="dash-widget-box" style={{ marginBottom: "24px" }}>
                <div className="widget-header">
                  <h3>
                    <i className="ti ti-flame" />
                    {" أكثر الطلاب تفاعلاً (مشاهدات المحاضرات)"}
                  </h3>
                </div>
                <div className="widget-body" style={{ height: "260px" }}>
                  <canvas id="chartTopInteractiveStudents" />
                </div>
              </div>
              <div
                className="dash-widget-box"
                id="tableInactiveStudentsWrap"
                style={{ marginBottom: "28px" }}
              >
                <div
                  className="widget-header"
                  style={{
                    padding: "18px 24px",
                    borderBottom: "1px solid var(--dash-border)",
                    flexWrap: "wrap",
                    gap: "12px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "1.15rem",
                      fontWeight: "800",
                      color: "var(--dash-text)",
                    }}
                  >
                    <i className="ti ti-user-x" />
                    {" الطلبة غير المفعلين (مسجلين دون اشتراكات)"}
                  </h3>
                  <div className="table-search-box">
                    <i className="ti ti-search" />
                    <input
                      type="text"
                      id="inactiveSearchInput"
                      placeholder="بحث باسم الطالب أو الهاتف..."
                      onInput={function (event) {
                        const result = function (event) {
                          filterInactiveStudentsTable();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                  </div>
                </div>
                <div
                  className="dash-table-wrap"
                  style={{ border: "none", borderRadius: "0" }}
                >
                  <table className="dash-table inactive-table">
                    <thead>
                      <tr>
                        <th style={{ width: "50px", textAlign: "center" }}>
                          {"م"}
                        </th>
                        <th>{"الاسم"}</th>
                        <th>{"رقم الهاتف"}</th>
                        <th>{"المحافظة"}</th>
                        <th>{"السنة الدراسية"}</th>
                        <th>{"تاريخ الانشاء"}</th>
                        <th style={{ textAlign: "center" }}>{"الحالة"}</th>
                      </tr>
                    </thead>
                    <tbody id="inactiveStudentsTbody" />
                  </table>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <div
        id="tdStudentModalOverlay"
        style={{
          position: "fixed",
          inset: "0",
          background: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(6px)",
          zIndex: "99999",
          display: "none",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px",
        }}
      >
        <div
          style={{
            background: "var(--dash-card)",
            border: "1px solid var(--dash-border)",
            borderRadius: "20px",
            width: "100%",
            maxWidth: "920px",
            maxHeight: "90vh",
            overflowY: "auto",
            boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
            display: "flex",
            flexDirection: "column",
          }}
          onClick={function (event) {
            const result = function (event) {
              event.stopPropagation();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }}
        >
          <div
            style={{
              padding: "18px 24px",
              borderBottom: "1px solid var(--dash-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              position: "sticky",
              top: "0",
              background: "var(--dash-card)",
              zIndex: "10",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div
                id="tdModalAvatar"
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "14px",
                  background:
                    "linear-gradient(135deg, var(--dash-primary), #00b894)",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontSize: "1.4rem",
                  fontWeight: "900",
                }}
              >
                {"ط"}
              </div>
              <div>
                <h2
                  id="tdModalStudentName"
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "900",
                    margin: "0",
                  }}
                >
                  {"اسم الطالب"}
                </h2>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "3px",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    id="tdModalStudentCode"
                    style={{
                      fontFamily: "'Outfit'",
                      fontWeight: "800",
                      fontSize: "0.75rem",
                      background: "var(--dash-primary-light)",
                      color: "var(--dash-primary)",
                      padding: "2px 8px",
                      borderRadius: "6px",
                    }}
                  >
                    {"STD-000"}
                  </span>
                  <span
                    id="tdModalStudentGrade"
                    style={{
                      fontSize: "0.84rem",
                      color: "var(--dash-muted)",
                      fontWeight: "700",
                    }}
                  >
                    {"الصف"}
                  </span>
                  <span
                    style={{
                      fontSize: "0.84rem",
                      color: "var(--dash-muted)",
                      fontWeight: "700",
                    }}
                  >
                    {"•"}
                  </span>
                  <span
                    id="tdModalStudentGov"
                    style={{
                      fontSize: "0.84rem",
                      color: "var(--dash-muted)",
                      fontWeight: "700",
                    }}
                  >
                    {"المحافظة"}
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={function (event) {
                const result = function (event) {
                  closeTeacherStudentModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              style={{
                background: "var(--dash-bg)",
                border: "1px solid var(--dash-border)",
                color: "var(--dash-text)",
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "1.2rem",
              }}
            >
              <i className="ti ti-x" />
            </button>
          </div>
          <div
            style={{
              padding: "22px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                gap: "12px",
              }}
            >
              <div
                style={{
                  background: "var(--dash-bg)",
                  border: "1px solid var(--dash-border)",
                  borderRadius: "10px",
                  padding: "12px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--dash-muted)",
                    fontWeight: "800",
                    marginBottom: "4px",
                  }}
                >
                  {"حضور السناتر"}
                </div>
                <div
                  id="tdModalAttendCount"
                  style={{
                    fontFamily: "'Outfit'",
                    fontSize: "1.35rem",
                    fontWeight: "900",
                    color: "#059669",
                  }}
                >
                  {"0"}
                </div>
              </div>
              <div
                style={{
                  background: "var(--dash-bg)",
                  border: "1px solid var(--dash-border)",
                  borderRadius: "10px",
                  padding: "12px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--dash-muted)",
                    fontWeight: "800",
                    marginBottom: "4px",
                  }}
                >
                  {"الامتحانات المؤداة"}
                </div>
                <div
                  id="tdModalExamsCount"
                  style={{
                    fontFamily: "'Outfit'",
                    fontSize: "1.35rem",
                    fontWeight: "900",
                    color: "var(--dash-primary)",
                  }}
                >
                  {"0"}
                </div>
              </div>
              <div
                style={{
                  background: "var(--dash-bg)",
                  border: "1px solid var(--dash-border)",
                  borderRadius: "10px",
                  padding: "12px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--dash-muted)",
                    fontWeight: "800",
                    marginBottom: "4px",
                  }}
                >
                  {"متوسط الدرجات"}
                </div>
                <div
                  id="tdModalAvgScore"
                  style={{
                    fontFamily: "'Outfit'",
                    fontSize: "1.35rem",
                    fontWeight: "900",
                    color: "#d97706",
                  }}
                >
                  {"0%"}
                </div>
              </div>
              <div
                style={{
                  background: "var(--dash-bg)",
                  border: "1px solid var(--dash-border)",
                  borderRadius: "10px",
                  padding: "12px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--dash-muted)",
                    fontWeight: "800",
                    marginBottom: "4px",
                  }}
                >
                  {"المحاضرات المشاهدة"}
                </div>
                <div
                  id="tdModalWatchedCount"
                  style={{
                    fontFamily: "'Outfit'",
                    fontSize: "1.35rem",
                    fontWeight: "900",
                    color: "var(--dash-text)",
                  }}
                >
                  {"0"}
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                gap: "8px",
                borderBottom: "2px solid var(--dash-border)",
                paddingBottom: "4px",
              }}
            >
              <button
                type="button"
                className="td-m-btn active"
                onClick={function (event) {
                  const result = function (event) {
                    switchTdModalTab("attendances", this);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                style={{
                  background: "var(--dash-primary)",
                  color: "#fff",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  fontWeight: "800",
                  cursor: "pointer",
                }}
              >
                <i className="ti ti-map-pin" />
                {" سجل حضور السناتر ("}
                <span id="tdModalBadgeAttend">{"0"}</span>
                {")"}
              </button>
              <button
                type="button"
                className="td-m-btn"
                onClick={function (event) {
                  const result = function (event) {
                    switchTdModalTab("exams", this);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                style={{
                  background: "transparent",
                  color: "var(--dash-muted)",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  fontWeight: "800",
                  cursor: "pointer",
                }}
              >
                <i className="ti ti-checklist" />
                {" نتائج الامتحانات ("}
                <span id="tdModalBadgeExams">{"0"}</span>
                {")"}
              </button>
              <button
                type="button"
                className="td-m-btn"
                onClick={function (event) {
                  const result = function (event) {
                    switchTdModalTab("videos", this);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                style={{
                  background: "transparent",
                  color: "var(--dash-muted)",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  fontWeight: "800",
                  cursor: "pointer",
                }}
              >
                <i className="ti ti-video" />
                {" المحاضرات والتفاعل ("}
                <span id="tdModalBadgeVideos">{"0"}</span>
                {")"}
              </button>
              <button
                type="button"
                className="td-m-btn"
                onClick={function (event) {
                  const result = function (event) {
                    switchTdModalTab("purchases", this);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                style={{
                  background: "transparent",
                  color: "var(--dash-muted)",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  fontWeight: "800",
                  cursor: "pointer",
                }}
              >
                <i className="ti ti-shopping-bag" />
                {" المشتريات ("}
                <span id="tdModalBadgePurchases">{"0"}</span>
                {")"}
              </button>
            </div>
            <div
              id="tdPane-attendances"
              className="td-pane"
              style={{ display: "block" }}
            >
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>{"#"}</th>
                      <th>{"السنتر"}</th>
                      <th>{"اليوم"}</th>
                      <th>{"الميعاد"}</th>
                      <th>{"الصف"}</th>
                      <th>{"تاريخ ووقت التحضير"}</th>
                      <th>{"النوع"}</th>
                    </tr>
                  </thead>
                  <tbody id="tdModalAttendTbody" />
                </table>
              </div>
            </div>
            <div
              id="tdPane-exams"
              className="td-pane"
              style={{ display: "none" }}
            >
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>{"#"}</th>
                      <th>{"الامتحان"}</th>
                      <th>{"الدرجة"}</th>
                      <th>{"النسبة %"}</th>
                      <th>{"التقدير"}</th>
                      <th>{"تاريخ الحل"}</th>
                    </tr>
                  </thead>
                  <tbody id="tdModalExamsTbody" />
                </table>
              </div>
            </div>
            <div
              id="tdPane-videos"
              className="td-pane"
              style={{ display: "none" }}
            >
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>{"#"}</th>
                      <th>{"المحاضرة"}</th>
                      <th>{"الكورس"}</th>
                      <th>{"المشاهدات"}</th>
                      <th>{"الحالة"}</th>
                    </tr>
                  </thead>
                  <tbody id="tdModalVideosTbody" />
                </table>
              </div>
            </div>
            <div
              id="tdPane-purchases"
              className="td-pane"
              style={{ display: "none" }}
            >
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>{"#"}</th>
                      <th>{"النوع"}</th>
                      <th>{"المحتوى"}</th>
                      <th>{"السعر"}</th>
                      <th>{"تاريخ الشراء"}</th>
                      <th>{"طريقة التفعيل"}</th>
                    </tr>
                  </thead>
                  <tbody id="tdModalPurchasesTbody" />
                </table>
              </div>
            </div>
          </div>
          <div
            style={{
              padding: "16px 24px",
              borderTop: "1px solid var(--dash-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "var(--dash-bg)",
              borderRadius: "0 0 20px 20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontWeight: "800", fontSize: "0.86rem" }}>
                {"ولي الأمر: "}
                <b
                  id="tdModalParentPhone"
                  style={{
                    fontFamily: "'Outfit'",
                    direction: "ltr",
                    display: "inline-block",
                  }}
                >
                  {"—"}
                </b>
              </span>
              <a
                id="tdModalWhatsAppBtn"
                href="#"
                target="_blank"
                className="btn-wa-action"
                style={{
                  padding: "6px 14px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <i className="ti ti-brand-whatsapp" />
                {" مراسلة ولي الأمر"}
              </a>
            </div>
            <button
              type="button"
              onClick={function (event) {
                const result = function (event) {
                  closeTeacherStudentModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "1px solid var(--dash-border)",
                background: "var(--dash-card)",
                color: "var(--dash-text)",
                fontWeight: "800",
                cursor: "pointer",
              }}
            >
              {"إغلاق"}
            </button>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}
