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
            <a
              href="assistant-dashboard"
              className="nav-link-item active"
              style={{ color: "var(--primary)", fontWeight: "800" }}
            >
              {"📊 متابعة الطلاب"}
            </a>
            <a href="attendance" className="nav-link-item ">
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
          <a href="assistant-dashboard" className="mobile-nav-link active">
            {"📊 لوحة متابعة الطلاب"}
          </a>
          <a href="attendance" className="mobile-nav-link ">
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
      <div className="dash-container">
        <div
          id="loaderArea"
          style={{ textAlign: "center", padding: "80px 20px" }}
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
          <h3
            style={{
              fontWeight: "800",
              fontSize: "1.1rem",
              color: "var(--text)",
            }}
          >
            {"جاري تحميل بيانات لوحة المساعد والطلاب..."}
          </h3>
        </div>
        <div
          id="mainContent"
          style={{ display: "none", flexDirection: "column", gap: "22px" }}
        >
          <div className="teacher-hero-card">
            <div className="teacher-hero-info">
              <img
                id="teacherAvatar"
                className="teacher-avatar-big"
                src="imges/edge-square.jpg"
                alt="المعلم"
              />
              <div className="teacher-hero-text">
                <h1 id="teacherName">{"أ. المعلم"}</h1>
                <p id="teacherSubject">
                  {"لوحة متابعة طلاب المادة والسناتر والامتحانات والمشاهدات"}
                </p>
              </div>
            </div>
          </div>
          <div
            className="scope-selector-card"
            id="scopeSelectorCard"
            data-school-only="true"
          >
            <div className="scope-header">
              <div className="scope-icon">
                <i className="ti ti-filter" />
              </div>
              <div>
                <h3>{"تحديد مجموعة الطلاب والسنتر"}</h3>
                <p>
                  {
                    "حدد الصف الدراسي والسنتر والمجموعة لإظهار بيانات وكشف الطلاب الخاص بهم"
                  }
                </p>
              </div>
            </div>
            <div className="scope-grid">
              <div className="scope-field">
                <label htmlFor="selectGrade">
                  <i className="ti ti-school" />
                  {" 1. الصف الدراسي *"}
                </label>
                <select
                  id="selectGrade"
                  className="scope-select"
                  onChange={function (event) {
                    const result = function (event) {
                      onScopeGradeChange();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="">{"-- اختر الصف الدراسي --"}</option>
                </select>
              </div>
              <div className="scope-field">
                <label htmlFor="selectCenter">
                  <i className="ti ti-building" />
                  {" 2. السنتر *"}
                </label>
                <select
                  id="selectCenter"
                  className="scope-select"
                  onChange={function (event) {
                    const result = function (event) {
                      onScopeCenterChange();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  disabled={true}
                >
                  <option value="">{"-- اختر السنتر --"}</option>
                </select>
              </div>
              <div className="scope-field">
                <label htmlFor="selectGroup">
                  <i className="ti ti-users-group" />
                  {" 3. المجموعة (الميعاد) *"}
                </label>
                <select
                  id="selectGroup"
                  className="scope-select"
                  onChange={function (event) {
                    const result = function (event) {
                      onScopeGroupChange();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  disabled={true}
                >
                  <option value="">{"-- اختر المجموعة --"}</option>
                </select>
              </div>
            </div>
          </div>
          <div
            id="selectionPromptArea"
            className="selection-prompt-card"
            data-school-only="true"
          >
            <div className="prompt-icon-box">
              <i className="ti ti-hand-click" />
            </div>
            <h3>{"يرجى اختيار الصف الدراسي والسنتر والمجموعة أولاً"}</h3>
            <p>
              {
                "لن يتم عرض أي بيانات أو سجلات للطلاب إلا بعد تحديد الخيارات الثلاثة بالأعلى"
              }
            </p>
          </div>
          <div
            className="metrics-grid"
            id="metricsGrid"
            style={{ display: "none" }}
          >
            <div className="metric-card metric-total">
              <div className="metric-content">
                <h4>{"إجمالي طلاب المدرس"}</h4>
                <div className="num" id="metricTotalStudents">
                  {"0"}
                </div>
              </div>
              <div className="metric-icon-wrap">
                <i className="ti ti-users" />
              </div>
            </div>
            <div className="metric-card metric-attend">
              <div className="metric-content">
                <h4 id="metricAttendancesTitle">{"تسجيلات حضور السناتر"}</h4>
                <div className="num" id="metricAttendances">
                  {"0"}
                </div>
              </div>
              <div className="metric-icon-wrap">
                <i className="ti ti-map-pin" />
              </div>
            </div>
            <div className="metric-card metric-exams">
              <div className="metric-content">
                <h4>{"حلول الامتحانات المسجلة"}</h4>
                <div className="num" id="metricExamsDone">
                  {"0"}
                </div>
              </div>
              <div className="metric-icon-wrap">
                <i className="ti ti-checklist" />
              </div>
            </div>
            <div className="metric-card metric-views">
              <div className="metric-content">
                <h4>{"مشاهدات الفيديوهات"}</h4>
                <div className="num" id="metricVideoViews">
                  {"0"}
                </div>
              </div>
              <div className="metric-icon-wrap">
                <i className="ti ti-player-play" />
              </div>
            </div>
          </div>
          <div
            className="roster-card"
            id="rosterCard"
            style={{ display: "none" }}
          >
            <div className="roster-header">
              <div className="roster-title">
                <h2>
                  <i
                    className="ti ti-user-check"
                    style={{ color: "var(--primary)" }}
                  />
                  {" كشف طلاب المدرس وسجلات المتابعة"}
                </h2>
                <p>
                  {
                    "استعراض جميع الطلاب المسجلين مع المدرس، الحضور في السناتر، والتفاعل اللحظي على المنصة"
                  }
                </p>
              </div>
              <div
                style={{
                  fontWeight: "800",
                  fontSize: "0.92rem",
                  color: "var(--text-muted)",
                }}
              >
                {"\n                        عدد الطلاب المعروضين: "}
                <b
                  id="displayedStudentsCount"
                  style={{ color: "var(--primary)", fontFamily: "'Outfit'" }}
                >
                  {"0"}
                </b>
              </div>
            </div>
            <div className="filter-toolbar">
              <div className="search-box">
                <i className="ti ti-search" />
                <input
                  type="text"
                  id="searchInput"
                  placeholder="ابحث باسم الطالب، الهاتف، رقم ولي الأمر..."
                  onInput={function (event) {
                    const result = function (event) {
                      applyFilters();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                />
              </div>
              <select
                id="statusFilter"
                className="filter-select"
                onChange={function (event) {
                  const result = function (event) {
                    applyFilters();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <option value="ALL">{"جميع حالات التفاعل"}</option>
                <option value="active">{"مشترك ومفعل فقط"}</option>
                <option value="inactive">{"لم يشترك بعد"}</option>
              </select>
              <select
                id="attendFilter"
                className="filter-select"
                onChange={function (event) {
                  const result = function (event) {
                    applyFilters();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <option value="ALL">{"جميع حالات الحضور"}</option>
                <option value="attended">{"حضر بالسنتر"}</option>
                <option value="not_attended">{"لم يحضر بعد"}</option>
              </select>
            </div>
            <div className="mobile-table-hint">
              <i className="ti ti-arrows-left-right" />
              {
                " اسحب الجدول يميناً ويساراً أو اضغط على اسم الطالب لعرض السجل\n                "
              }
            </div>
            <div className="table-responsive">
              <table className="student-table">
                <thead>
                  <tr>
                    <th style={{ width: "45px", textAlign: "center" }}>
                      {"#"}
                    </th>
                    <th>{"الطالب"}</th>
                    <th>{"الصف والمحافظة"}</th>
                    <th>{"هاتف الطالب"}</th>
                    <th>{"هاتف ولي الأمر"}</th>
                    <th
                      style={{ textAlign: "center" }}
                      id="attendanceColumnTitle"
                    >
                      {"حضور السناتر"}
                    </th>
                    <th style={{ textAlign: "center" }}>{"الامتحانات"}</th>
                    <th style={{ textAlign: "center" }}>{"المشاهدات"}</th>
                    <th style={{ textAlign: "center" }}>{"الحالة"}</th>
                    <th style={{ textAlign: "center" }}>{"الملف الكامل"}</th>
                  </tr>
                </thead>
                <tbody id="studentsTbody" />
              </table>
            </div>
          </div>
        </div>
      </div>
      <div
        id="studentModalOverlay"
        className="modal-overlay"
        onClick={function (event) {
          const result = function (event) {
            closeStudentModal(event);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }}
      >
        <div
          className="modal-card"
          onClick={function (event) {
            const result = function (event) {
              event.stopPropagation();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }}
        >
          <div className="modal-header">
            <div className="modal-header-info">
              <div className="modal-avatar-big" id="modalAvatar">
                {"ط"}
              </div>
              <div>
                <h2
                  id="modalStudentName"
                  style={{ fontSize: "1.25rem", fontWeight: "900" }}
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
                  <span className="student-code-badge" id="modalStudentCode">
                    {"STD-000"}
                  </span>
                  <span
                    style={{
                      fontSize: "0.84rem",
                      color: "var(--text-muted)",
                      fontWeight: "700",
                    }}
                    id="modalStudentGrade"
                  >
                    {"الصف الدراسي"}
                  </span>
                  <span
                    style={{
                      fontSize: "0.84rem",
                      color: "var(--text-muted)",
                      fontWeight: "700",
                    }}
                  >
                    {"•"}
                  </span>
                  <span
                    style={{
                      fontSize: "0.84rem",
                      color: "var(--text-muted)",
                      fontWeight: "700",
                    }}
                    id="modalStudentGov"
                  >
                    {"المحافظة"}
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="btn-close-modal"
              onClick={function (event) {
                const result = function (event) {
                  closeStudentModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-x" />
            </button>
          </div>
          <div className="modal-body">
            <div className="modal-stats-strip">
              <div className="modal-stat-box">
                <div className="title">{"حضور السناتر"}</div>
                <div
                  className="value"
                  id="modalAttendCount"
                  style={{ color: "var(--accent-green)" }}
                >
                  {"0"}
                </div>
              </div>
              <div className="modal-stat-box">
                <div className="title">{"الامتحانات المؤداة"}</div>
                <div
                  className="value"
                  id="modalExamsCount"
                  style={{ color: "var(--primary)" }}
                >
                  {"0"}
                </div>
              </div>
              <div className="modal-stat-box">
                <div className="title">{"متوسط الدرجات"}</div>
                <div
                  className="value"
                  id="modalAvgScore"
                  style={{ color: "var(--accent-gold)" }}
                >
                  {"0%"}
                </div>
              </div>
              <div className="modal-stat-box">
                <div className="title">{"المحاضرات المشاهدة"}</div>
                <div className="value" id="modalWatchedCount">
                  {"0"}
                </div>
              </div>
            </div>
            <div className="modal-tabs-nav">
              <button
                type="button"
                className="modal-tab-btn active"
                onClick={function (event) {
                  const result = function (event) {
                    switchModalTab("attendances", this);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <i className="ti ti-map-pin" />
                {" سجل حضور السناتر ("}
                <span id="modalTabAttendCount">{"0"}</span>
                {")\n                    "}
              </button>
              <button
                type="button"
                className="modal-tab-btn"
                onClick={function (event) {
                  const result = function (event) {
                    switchModalTab("exams", this);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <i className="ti ti-checklist" />
                {" نتائج الامتحانات ("}
                <span id="modalTabExamCount">{"0"}</span>
                {")\n                    "}
              </button>
              <button
                type="button"
                className="modal-tab-btn"
                onClick={function (event) {
                  const result = function (event) {
                    switchModalTab("videos", this);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <i className="ti ti-video" />
                {" المحاضرات والتفاعل ("}
                <span id="modalTabVideoCount">{"0"}</span>
                {")\n                    "}
              </button>
            </div>
            <div
              id="modalTabContent-attendances"
              className="modal-tab-pane active"
            >
              <div className="table-responsive">
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>{"#"}</th>
                      <th>{"السنتر / المقر"}</th>
                      <th>{"اليوم"}</th>
                      <th>{"الميعاد"}</th>
                      <th>{"الصف الدراسي"}</th>
                      <th>{"تاريخ ووقت التحضير"}</th>
                      <th>{"نوع الحضور"}</th>
                    </tr>
                  </thead>
                  <tbody id="modalAttendTbody" />
                </table>
              </div>
            </div>
            <div id="modalTabContent-exams" className="modal-tab-pane">
              <div className="table-responsive">
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>{"#"}</th>
                      <th>{"اسم الامتحان"}</th>
                      <th>{"الدرجة"}</th>
                      <th>{"النسبة المئوية"}</th>
                      <th>{"التقدير"}</th>
                      <th>{"تاريخ الحل"}</th>
                    </tr>
                  </thead>
                  <tbody id="modalExamsTbody" />
                </table>
              </div>
            </div>
            <div id="modalTabContent-videos" className="modal-tab-pane">
              <div className="table-responsive">
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>{"#"}</th>
                      <th>{"اسم المحاضرة"}</th>
                      <th>{"الكورس / القسم"}</th>
                      <th>{"عدد المشاهدات"}</th>
                      <th>{"الحالة"}</th>
                    </tr>
                  </thead>
                  <tbody id="modalVideosTbody" />
                </table>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontSize: "0.88rem",
                  fontWeight: "800",
                  color: "var(--text)",
                }}
              >
                {"هاتف ولي الأمر: "}
                <b
                  id="modalParentPhone"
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
                id="modalWhatsAppBtn"
                href="#"
                target="_blank"
                className="btn-wa-icon"
                style={{ padding: "8px 16px", fontSize: "0.85rem" }}
              >
                <i className="ti ti-brand-whatsapp" />
                {" إرسال تقرير المستوى لولي الأمر\n                    "}
              </a>
            </div>
            <button
              type="button"
              className="theme-btn"
              onClick={function (event) {
                const result = function (event) {
                  closeStudentModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              {"إغلاق النافذة"}
            </button>
          </div>
        </div>
      </div>
      <link
        rel="stylesheet"
        href="/css/pages/assistant/assistant-dashboard-2.css?v=layout-3"
      />
    </React.Fragment>
  );
}
