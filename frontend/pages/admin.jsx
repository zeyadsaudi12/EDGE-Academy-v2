import React from "react";
export default function Page() {
  return (
    <React.Fragment>
      <nav className="masar-navbar" id="adminNavbar">
        <div className="masar-nav-inner">
          <div
            className="masar-logo"
            style={{ display: "flex", alignItems: "center", gap: "12px" }}
          >
            <button
              className="sidebar-toggle-btn"
              onClick={function (event) {
                const result = function (event) {
                  toggleSidebar();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              aria-label="فتح القائمة"
            >
              <i className="ti ti-menu-2" />
            </button>
            <a
              href="/"
              target="_blank"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                textDecoration: "none",
              }}
            >
              <img
                src="imges/logo-dark-mode.png"
                alt="EDGE Academy"
                className="admin-nav-logo-dark"
                style={{ height: "32px", width: "auto", display: "block" }}
              />
              <img
                src="imges/logo-light-mode.png"
                alt="EDGE Academy"
                className="admin-nav-logo-light"
                style={{ height: "32px", width: "auto", display: "none" }}
              />
            </a>
            <span className="masar-badge">{"👑 لوحة الإدارة"}</span>
          </div>
          <div className="masar-nav-links" aria-label="التنقل الرئيسي">
            <a href="/" className="masar-link" target="_blank">
              <i className="ti ti-home" />
              {" الرئيسية\n                    "}
            </a>
          </div>
          <div className="masar-nav-actions">
            <div
              className="masar-theme-toggle"
              id="themeToggle"
              onClick={function (event) {
                const result = function (event) {
                  toggleAdminTheme();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              title="تبديل الوضع"
            >
              <span className="theme-icon sun">{"☀️"}</span>
              <span className="toggle-track">
                <span className="toggle-thumb" />
              </span>
              <span className="theme-icon moon">{"🌙"}</span>
            </div>
            <div className="masar-admin-info">
              <div className="admin-avatar">{"👑"}</div>
              <span className="admin-name">{"الإدارة"}</span>
            </div>
            <button
              className="masar-logout-btn"
              onClick={function (event) {
                const result = function (event) {
                  adminLogout();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-logout" />
              <span>{"خروج"}</span>
            </button>
          </div>
        </div>
      </nav>
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="brand">
            <div>
              <div className="brand-name">{"لوحة التحكم"}</div>
              <div className="brand-sub">{"إدارة المنصة"}</div>
            </div>
          </div>
        </div>
        <div className="sidebar-stats">
          <div className="mini-stat">
            <div className="val" id="sb-users">
              {"—"}
            </div>
            <div className="lbl">{"طالب"}</div>
          </div>
          <div className="mini-stat">
            <div className="val" id="sb-codes">
              {"—"}
            </div>
            <div className="lbl">{"كود"}</div>
          </div>
          <div className="mini-stat">
            <div className="val" id="sb-videos">
              {"—"}
            </div>
            <div className="lbl">{"فيديو"}</div>
          </div>
          <div className="mini-stat">
            <div className="val" id="sb-teachers">
              {"—"}
            </div>
            <div className="lbl">{"معلم"}</div>
          </div>
        </div>
        <nav className="sidebar-nav" aria-label="أقسام لوحة الإدارة">
          <div className="nav-group-title">{"الرئيسية"}</div>
          <button
            className="nav-item active"
            onClick={function (event) {
              const result = function (event) {
                showSection("overview", this);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }}
          >
            <i className="ti ti-layout-dashboard" />
            {" نظرة عامة\n                "}
          </button>
          <details className="admin-nav-group" open={true}>
            <summary className="nav-group-title">{"إدارة الطلاب"}</summary>
            <button
              className="nav-item nav-users"
              onClick={function (event) {
                const result = function (event) {
                  showSection("users", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-users" />
              {" الطلاب\n                    "}
              <span className="nav-badge" id="nav-users-count">
                {"0"}
              </span>
            </button>
            <button
              className="nav-item"
              onClick={function (event) {
                const result = function (event) {
                  showSection("online", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-wifi" />
              {" المتصلون الآن\n                    "}
              <span
                className="nav-badge"
                id="nav-online-count"
                style={{ background: "var(--green)" }}
              >
                {"0"}
              </span>
            </button>
          </details>
          <details className="admin-nav-group" open={true}>
            <summary className="nav-group-title">{"المالية"}</summary>
            <button
              className="nav-item"
              onClick={function (event) {
                const result = function (event) {
                  showSection("wallet-deposits", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-wallet" />
              {" طلبات شحن المحفظة\n                    "}
              <span className="nav-badge" id="nav-wallet-pending-count">
                {"0"}
              </span>
            </button>
            <button
              className="nav-item"
              type="button"
              onClick={function (event) {
                const result = function (event) {
                  showSection("support", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-headset" />
              {" مركز الدعم الفني\n                    "}
              <span className="nav-badge" id="nav-support-open-count">
                {"0"}
              </span>
            </button>
          </details>
          <details className="admin-nav-group">
            <summary className="nav-group-title">{"المحتوى التعليمي"}</summary>
            <button
              className="nav-item nav-add-video"
              onClick={function (event) {
                const result = function (event) {
                  showSection("add-video", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-video-plus" />
              {" إضافة فيديو\n                "}
            </button>
            <button
              className="nav-item"
              onClick={function (event) {
                const result = function (event) {
                  showSection("manage-videos", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-video-off" />
              {" التحكم بالفيديوهات\n                "}
            </button>
            <button
              className="nav-item nav-add-course"
              onClick={function (event) {
                const result = function (event) {
                  showSection("add-course", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-book-upload" />
              {" إضافة كورس\n                "}
            </button>
            <button
              className="nav-item"
              onClick={function (event) {
                const result = function (event) {
                  showSection("manage-courses", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-books" />
              {" عرض الكورسات\n                    "}
              <span className="nav-badge" id="nav-courses-count">
                {"0"}
              </span>
            </button>
            <div className="nav-dropdown" id="nav-teachers-dropdown">
              <button
                className="nav-dropdown-toggle"
                onClick={function (event) {
                  const result = function (event) {
                    toggleTeachersDropdown();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <i className="ti ti-school" />
                {" إدارة المعلمين\n                        "}
                <span className="arrow">
                  <i className="ti ti-chevron-down" />
                </span>
              </button>
              <div className="nav-dropdown-menu">
                <button
                  className="nav-sub-item"
                  id="nav-sub-add-teacher"
                  onClick={function (event) {
                    const result = function (event) {
                      showTeacherSubSection("add-teacher", this);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-user-plus" />
                  {" إضافة معلمين\n                        "}
                </button>
                <button
                  className="nav-sub-item"
                  id="nav-sub-edit-teachers"
                  onClick={function (event) {
                    const result = function (event) {
                      showTeacherSubSection("edit-teachers", this);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-users" />
                  {" تعديل معلمين\n                        "}
                </button>
                <button
                  className="nav-sub-item"
                  id="nav-sub-teacher-applications"
                  onClick={function (event) {
                    const result = function (event) {
                      showTeacherSubSection("teacher-applications", this);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-hourglass" />
                  {" طلبات الانضمام\n                            "}
                  <span
                    className="nav-badge"
                    id="nav-teacher-applications-count"
                  >
                    {"0"}
                  </span>
                </button>
              </div>
            </div>
          </details>
          <details className="admin-nav-group">
            <summary className="nav-group-title">
              {"الأكواد والاشتراكات"}
            </summary>
            <button
              className="nav-item"
              onClick={function (event) {
                const result = function (event) {
                  showSection("codes", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-ticket" />
              {" إدارة الأكواد\n                    "}
              <span className="nav-badge" id="nav-codes-count">
                {"0"}
              </span>
            </button>
            <button
              className="nav-item"
              onClick={function (event) {
                const result = function (event) {
                  showSection("generate-codes", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-qrcode" />
              {" توليد أكواد\n                "}
            </button>
          </details>
          <details className="admin-nav-group">
            <summary className="nav-group-title">
              {"الاختبارات والأنشطة"}
            </summary>
            <div className="nav-dropdown" id="nav-exams-dropdown">
              <button
                className="nav-dropdown-toggle"
                onClick={function (event) {
                  const result = function (event) {
                    toggleExamsDropdown();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <i className="ti ti-clipboard-check" />
                {" الامتحانات\n                        "}
                <span className="arrow">
                  <i className="ti ti-chevron-down" />
                </span>
              </button>
              <div className="nav-dropdown-menu">
                <button
                  className="nav-sub-item"
                  id="nav-sub-add-exam"
                  onClick={function (event) {
                    const result = function (event) {
                      showExamSubSection("add-exam", this);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-clipboard-plus" />
                  {" إضافة امتحانات\n                        "}
                </button>
                <button
                  className="nav-sub-item"
                  id="nav-sub-manage-exams"
                  onClick={function (event) {
                    const result = function (event) {
                      showExamSubSection("manage-exams", this);
                      if (typeof switchExamManageTab === "function")
                        switchExamManageTab("list");
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-clipboard-list" />
                  {" إدارة الامتحانات\n                            "}
                  <span className="nav-badge" id="nav-exams-count">
                    {"0"}
                  </span>
                </button>
                <button
                  className="nav-sub-item"
                  id="nav-sub-exam-results"
                  onClick={function (event) {
                    const result = function (event) {
                      showExamSubSection("manage-exams", this);
                      if (typeof switchExamManageTab === "function")
                        switchExamManageTab("results");
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-chart-bar" />
                  {" نتائج الامتحانات\n                        "}
                </button>
              </div>
            </div>
            <button
              className="nav-item"
              onClick={function (event) {
                const result = function (event) {
                  showSection("play-study", this);
                  loadAdminPlayStudy();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-device-gamepad" />
              {" إدارة Play & Study\n                "}
            </button>
          </details>
          <details className="admin-nav-group">
            <summary className="nav-group-title">{"إعدادات المنصة"}</summary>
            <button
              className="nav-item"
              onClick={function (event) {
                const result = function (event) {
                  showSection("site-appearance", this);
                  loadSiteAppearanceSettings();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-palette" />
              {" هوية وشكل المنصة\n                "}
            </button>
            <button
              className="nav-item"
              onClick={function (event) {
                const result = function (event) {
                  showSection("banners", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-photo" />
              {" إعلانات الهيرو\n                "}
            </button>
            <button
              className="nav-item"
              onClick={function (event) {
                const result = function (event) {
                  showSection("ai-assistant", this);
                  loadChatKnowledge();
                  loadRagFiles();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-robot" />
              {" معرفة المساعد الذكي\n                "}
            </button>
          </details>
          <div className="nav-group-title">{"الحماية والرقابة"}</div>
          <button
            className="nav-item"
            onClick={function (event) {
              const result = function (event) {
                showSection("violations", this);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }}
          >
            <i className="ti ti-shield-alert" />
            {" سجل الاختراقات\n                    "}
            <span
              className="nav-badge"
              id="nav-violations-count"
              style={{ background: "var(--accent2)" }}
            >
              {"0"}
            </span>
          </button>
        </nav>
        <div className="sidebar-footer">
          <button
            className="logout-btn"
            onClick={function (event) {
              const result = function (event) {
                window.location.href = "/";
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }}
          >
            <i className="ti ti-logout" />
            {"\n                    خروج من لوحة التحكم\n                "}
          </button>
        </div>
      </aside>
      <button
        className="sidebar-backdrop"
        type="button"
        onClick={function (event) {
          const result = function (event) {
            toggleSidebar();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }}
        aria-label="إغلاق القائمة"
      />
      <main className="main">
        <div className="topbar" id="topbar">
          <div>
            <div className="topbar-title" id="topbar-title">
              {"نظرة عامة"}
            </div>
            <div className="topbar-subtitle" id="topbar-sub">
              {"مرحباً بك في لوحة تحكم EDGE Academy"}
            </div>
          </div>
          <div className="topbar-actions">
            <button
              className="topbar-btn"
              onClick={function (event) {
                const result = function (event) {
                  refreshData();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-refresh" />
              {"\n                        تحديث\n                    "}
            </button>
            <button
              className="topbar-btn primary"
              id="topbar-action-btn"
              style={{ display: "none" }}
            />
          </div>
        </div>
        <div className="content">
          <div id="section-overview" className="section active">
            <div className="overview-heading">
              <div>
                <span className="overview-eyebrow">
                  <i className="ti ti-sparkles" />
                  {" مساحة إدارة EDGE Academy"}
                </span>
                <h2>{"ملخص المنصة"}</h2>
                <p>{"تابع النشاط اليومي، وادخل بسرعة إلى أهم مهام الإدارة."}</p>
              </div>
              <div className="overview-heading-icon">
                <i className="ti ti-layout-dashboard" />
              </div>
            </div>
            <div className="kpi-grid">
              <div className="kpi-card red">
                <div className="kpi-icon">
                  <i className="ti ti-users" />
                </div>
                <div className="kpi-val" id="kpi-users">
                  {"0"}
                </div>
                <div className="kpi-lbl">{"إجمالي الطلاب"}</div>
                <div className="kpi-change up">
                  <i className="ti ti-trending-up" />
                  {" نشط"}
                </div>
              </div>
              <div className="kpi-card gold">
                <div className="kpi-icon">
                  <i className="ti ti-ticket" />
                </div>
                <div className="kpi-val" id="kpi-codes">
                  {"0"}
                </div>
                <div className="kpi-lbl">{"إجمالي الأكواد"}</div>
                <div
                  className="kpi-change"
                  id="kpi-codes-sub"
                  style={{ color: "var(--txt3)" }}
                >
                  {"جاري التحميل..."}
                </div>
              </div>
              <div className="kpi-card teal">
                <div className="kpi-icon">
                  <i className="ti ti-video" />
                </div>
                <div className="kpi-val" id="kpi-videos">
                  {"0"}
                </div>
                <div className="kpi-lbl">{"الفيديوهات المرفوعة"}</div>
                <div className="kpi-change up">
                  <i className="ti ti-check" />
                  {" متاحة"}
                </div>
              </div>
              <div className="kpi-card blue">
                <div className="kpi-icon">
                  <i className="ti ti-school" />
                </div>
                <div className="kpi-val" id="kpi-teachers">
                  {"0"}
                </div>
                <div className="kpi-lbl">{"المعلمون"}</div>
                <div className="kpi-change up">
                  <i className="ti ti-check" />
                  {" نشطون"}
                </div>
              </div>
            </div>
            <div className="overview-layout">
              <div className="table-card overview-recent-card">
                <div className="table-header">
                  <div>
                    <h3>{"آخر الطلاب المسجلين"}</h3>
                    <p>{"أحدث 5 طلاب انضموا للمنصة"}</p>
                  </div>
                  <button
                    className="topbar-btn"
                    onClick={function (event) {
                      const result = function (event) {
                        showSection(
                          "users",
                          document.querySelector(".nav-users"),
                        );
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    <i className="ti ti-arrow-left" />
                    {" عرض الكل\n                                "}
                  </button>
                </div>
                <div className="table-responsive overview-table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>{"الطالب"}</th>
                        <th>{"رقم الهاتف"}</th>
                        <th>{"الصف"}</th>
                        <th>{"المحافظة"}</th>
                      </tr>
                    </thead>
                    <tbody id="overview-users-table">
                      <tr>
                        <td
                          colSpan="4"
                          style={{
                            textAlign: "center",
                            padding: "30px",
                            color: "var(--txt3)",
                          }}
                        >
                          {"جاري التحميل..."}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <aside className="overview-actions-card">
                <div className="overview-actions-heading">
                  <span className="overview-eyebrow">{"ابدأ بسرعة"}</span>
                  <h3>{"اختصارات الإدارة"}</h3>
                  <p>{"المهام الأكثر استخداماً في مكان واحد."}</p>
                </div>
                <button
                  className="overview-action"
                  onClick={function (event) {
                    const result = function (event) {
                      showSection(
                        "add-video",
                        document.querySelector(".nav-add-video"),
                      );
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <span className="overview-action-icon blue">
                    <i className="ti ti-video-plus" />
                  </span>
                  <span>
                    <strong>{"إضافة فيديو"}</strong>
                    <small>{"ارفع محاضرة جديدة"}</small>
                  </span>
                  <i className="ti ti-arrow-left overview-action-arrow" />
                </button>
                <button
                  className="overview-action"
                  onClick={function (event) {
                    const result = function (event) {
                      showSection(
                        "add-course",
                        document.querySelector(".nav-add-course"),
                      );
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <span className="overview-action-icon teal">
                    <i className="ti ti-book-upload" />
                  </span>
                  <span>
                    <strong>{"إنشاء كورس"}</strong>
                    <small>{"أضف كورساً للمنصة"}</small>
                  </span>
                  <i className="ti ti-arrow-left overview-action-arrow" />
                </button>
                <button
                  className="overview-action"
                  onClick={function (event) {
                    const result = function (event) {
                      showTeacherSubSection(
                        "teacher-applications",
                        document.getElementById("nav-sub-teacher-applications"),
                      );
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <span className="overview-action-icon gold">
                    <i className="ti ti-user-check" />
                  </span>
                  <span>
                    <strong>{"طلبات المدرسين"}</strong>
                    <small>{"راجع طلبات الانضمام"}</small>
                  </span>
                  <i className="ti ti-arrow-left overview-action-arrow" />
                </button>
              </aside>
            </div>
          </div>
          <div id="section-violations" className="section">
            <div className="table-card" id="violations-list" />
          </div>
          <div id="section-users" className="section">
            <div className="table-card">
              <div className="table-header">
                <div>
                  <h3>{"قائمة الطلاب"}</h3>
                  <p id="users-count-label">{"جاري التحميل..."}</p>
                </div>
              </div>
              <div className="table-toolbar">
                <div className="search-wrapper">
                  <i className="ti ti-search" />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="ابحث بالاسم أو رقم الهاتف..."
                    onInput={function (event) {
                      const result = function (event) {
                        filterUsers(this.value);
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  />
                </div>
                <select
                  className="filter-select"
                  onChange={function (event) {
                    const result = function (event) {
                      filterUsersByGrade(this.value);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="">{"كل الصفوف"}</option>
                  <option value="__university__">{"الطلاب الجامعيون"}</option>
                  <option>{"الصف الأول الإعدادي"}</option>
                  <option>{"الصف الثاني الإعدادي"}</option>
                  <option>{"الصف الثالث الإعدادي"}</option>
                  <option>{"الصف الأول الثانوي"}</option>
                  <option>{"الصف الثاني الثانوي"}</option>
                  <option>{"الصف الثالث الثانوي"}</option>
                </select>
              </div>
              <div className="table-responsive admin-table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>{"الطالب"}</th>
                      <th>{"رقم الهاتف"}</th>
                      <th>{"المرحلة / الجامعة"}</th>
                      <th>{"المحافظة"}</th>
                      <th>{"الشعبة"}</th>
                      <th>{"إجراءات"}</th>
                    </tr>
                  </thead>
                  <tbody id="users-table-body">
                    <tr>
                      <td
                        colSpan="6"
                        style={{
                          textAlign: "center",
                          padding: "40px",
                          color: "var(--txt3)",
                        }}
                      >
                        {"جاري التحميل..."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div id="section-support" className="section">
            <div className="table-card" style={{ padding: "18px" }}>
              <div className="table-header" style={{ marginBottom: "14px" }}>
                <div>
                  <h3>{"مركز الدعم الفني وتذاكر الطلاب"}</h3>
                  <p>
                    {
                      "تابع تذاكر الطلاب ورد عليها مباشرة مع إرسال إشعار لبريد الطالب عند أول رد."
                    }
                  </p>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button
                    className="topbar-btn"
                    type="button"
                    onClick={function (event) {
                      const result = function (event) {
                        reloadAdminSupportFrame();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    <i className="ti ti-refresh" />
                    {" تحديث\n                                "}
                  </button>
                  <a
                    className="topbar-btn"
                    href="support"
                    target="_blank"
                    rel="noopener"
                    style={{ textDecoration: "none" }}
                  >
                    <i className="ti ti-external-link" />
                    {" فتح في نافذة مستقلة\n                                "}
                  </a>
                </div>
              </div>
              <iframe
                id="adminSupportFrame"
                data-src="support?embed=1&amp;v=20261229-v9"
                title="مركز الدعم الفني"
                style={{
                  width: "100%",
                  height: "min(78vh, 720px)",
                  minHeight: "560px",
                  border: "0",
                  borderRadius: "18px",
                  background: "transparent",
                }}
              />
            </div>
          </div>
          <div id="section-wallet-deposits" className="section">
            <div className="table-card">
              <div className="table-header">
                <div>
                  <h3>{"طلبات شحن المحفظة"}</h3>
                  <p>
                    {"راجع بيانات التحويل والإيصال قبل اعتماد إضافة الرصيد."}
                  </p>
                </div>
                <button
                  className="topbar-btn"
                  type="button"
                  onClick={function (event) {
                    const result = function (event) {
                      loadWalletDeposits();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-refresh" />
                  {" تحديث\n                            "}
                </button>
              </div>
              <div className="table-toolbar">
                <label htmlFor="wallet-deposit-status-filter">
                  {"حالة الطلب"}
                </label>
                <select
                  className="filter-select"
                  id="wallet-deposit-status-filter"
                  onChange={function (event) {
                    const result = function (event) {
                      setWalletDepositStatus(this.value);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="pending">{"قيد المراجعة"}</option>
                  <option value="approved">{"مقبول"}</option>
                  <option value="rejected">{"مرفوض"}</option>
                  <option value="all">{"كل الطلبات"}</option>
                </select>
              </div>
              <div className="table-responsive admin-table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>{"التاريخ"}</th>
                      <th>{"الطالب"}</th>
                      <th>{"طريقة التحويل"}</th>
                      <th>{"المبلغ"}</th>
                      <th>{"الإيصال"}</th>
                      <th>{"الحالة / السبب"}</th>
                      <th>{"الإجراء"}</th>
                    </tr>
                  </thead>
                  <tbody id="wallet-deposits-table-body">
                    <tr>
                      <td
                        colSpan="7"
                        style={{
                          textAlign: "center",
                          padding: "30px",
                          color: "var(--txt3)",
                        }}
                      >
                        {"افتح هذا القسم لعرض الطلبات."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div id="section-codes" className="section">
            <div className="table-card">
              <div className="table-header">
                <div>
                  <h3>{"إدارة أكواد الشحن"}</h3>
                  <p id="codes-count-label">{"جاري التحميل..."}</p>
                </div>
                <button
                  className="topbar-btn"
                  onClick={function (event) {
                    const result = function (event) {
                      confirmClearCodes();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    borderColor: "rgba(230,57,70,0.4)",
                    color: "var(--accent2)",
                  }}
                >
                  <i className="ti ti-trash" />
                  {" مسح الكل\n                            "}
                </button>
              </div>
              <div
                className="table-toolbar"
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  padding: "12px 22px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <select
                  className="filter-select"
                  id="code-filter-teacher"
                  onChange={function (event) {
                    const result = function (event) {
                      filterCodes();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="">{"كل المعلمين"}</option>
                </select>
                <select
                  className="filter-select"
                  id="code-filter-grade"
                  onChange={function (event) {
                    const result = function (event) {
                      filterCodes();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="">{"كل الصفوف الدراسية"}</option>
                  <option>{"الصف الأول الإعدادي"}</option>
                  <option>{"الصف الثاني الإعدادي"}</option>
                  <option>{"الصف الثالث الإعدادي"}</option>
                  <option>{"الصف الأول الثانوي"}</option>
                  <option>{"الصف الثاني الثانوي"}</option>
                  <option>{"الصف الثالث الثانوي"}</option>
                </select>
                <select
                  className="filter-select"
                  id="code-filter-video"
                  onChange={function (event) {
                    const result = function (event) {
                      filterCodes();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="">{"كل الفيديوهات"}</option>
                </select>
              </div>
              <div className="codes-tabs">
                <button
                  className="code-tab active"
                  onClick={function (event) {
                    const result = function (event) {
                      switchCodeTab("active", this);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  {"المفعّلة"}
                </button>
                <button
                  className="code-tab"
                  onClick={function (event) {
                    const result = function (event) {
                      switchCodeTab("inactive", this);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  {"غير المفعّلة"}
                </button>
                <button
                  className="code-tab"
                  onClick={function (event) {
                    const result = function (event) {
                      switchCodeTab("all", this);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  {"الكل"}
                </button>
              </div>
              <div className="codes-panel active" id="codes-panel-active" />
              <div className="codes-panel" id="codes-panel-inactive" />
              <div className="codes-panel" id="codes-panel-all" />
            </div>
          </div>
          <div id="section-online" className="section">
            <div className="table-card">
              <div className="table-header">
                <div>
                  <h3>
                    {"المتصلون الآن "}
                    <span
                      id="online-count-badge"
                      style={{
                        display: "none",
                        background: "var(--teal,#2ca772)",
                        color: "#fff",
                        fontSize: "12px",
                        padding: "2px 10px",
                        borderRadius: "20px",
                        marginRight: "8px",
                        fontWeight: "700",
                      }}
                    >
                      {"0"}
                    </span>
                  </h3>
                  <p>{"الطلاب النشطون في آخر دقيقتين"}</p>
                </div>
                <button
                  className="topbar-btn"
                  onClick={function (event) {
                    const result = function (event) {
                      loadOnlineUsers();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-refresh" />
                  {" تحديث\n                            "}
                </button>
              </div>
              <div
                id="online-users-loading"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "50px",
                  gap: "14px",
                  color: "var(--txt3)",
                }}
              >
                <div
                  className="loading-spinner"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderWidth: "3px",
                  }}
                />
                <p style={{ fontSize: "14px" }}>{"جاري جلب البيانات..."}</p>
              </div>
              <div
                className="table-wrapper"
                id="online-users-table-wrapper"
                style={{ display: "none" }}
              >
                <table>
                  <thead>
                    <tr>
                      <th>{"اسم الطالب"}</th>
                      <th>{"رقم الهاتف"}</th>
                      <th>{"الصف الدراسي"}</th>
                      <th>{"آخر نشاط"}</th>
                      <th>{"الحالة"}</th>
                    </tr>
                  </thead>
                  <tbody id="online-users-tbody" />
                </table>
              </div>
              <div
                className="online-empty"
                id="online-users-empty"
                style={{ display: "none" }}
              >
                <i className="ti ti-wifi-off" />
                <p>{"لا يوجد طلاب متصلون حالياً"}</p>
                <p
                  style={{
                    fontSize: "12px",
                    marginTop: "8px",
                    color: "var(--txt3)",
                  }}
                >
                  {"ستظهر هنا بيانات الاتصال المباشر"}
                </p>
              </div>
              <div
                id="online-users-error"
                style={{
                  display: "none",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "40px",
                  gap: "10px",
                  color: "#e74c3c",
                  textAlign: "center",
                }}
              >
                <i className="ti ti-wifi-off" style={{ fontSize: "2rem" }} />
                <p style={{ fontWeight: "700" }}>
                  {"تعذّر الاتصال بقاعدة البيانات"}
                </p>
                <p style={{ fontSize: "12px", color: "var(--txt3)" }}>
                  {"تأكد من تشغيل السيرفر والاتصال بالإنترنت"}
                </p>
                <button
                  className="topbar-btn"
                  onClick={function (event) {
                    const result = function (event) {
                      loadOnlineUsers();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{ marginTop: "8px" }}
                >
                  <i className="ti ti-refresh" />
                  {" إعادة المحاولة"}
                </button>
              </div>
            </div>
          </div>
          <div id="section-add-video" className="section">
            <div className="add-video-container">
              <div className="av-header-banner">
                <div className="av-header-info">
                  <div className="av-header-icon">
                    <i className="ti ti-video-plus" />
                  </div>
                  <div className="av-header-text">
                    <h3>{"إضافة محاضرة / فيديو جديد"}</h3>
                    <p>
                      {
                        "أدخل بيانات المحاضرة، اختر وسائط العرض، واربطها بالمعلم والصفوف والسنتر بسهولة"
                      }
                    </p>
                  </div>
                </div>
                <div className="av-header-badges">
                  <span className="av-badge active">
                    <i className="ti ti-shield-check" />
                    {" محمي بنظام DRM"}
                  </span>
                  <span className="av-badge">
                    <i className="ti ti-device-tv" />
                    {" دعم البلاي ليست"}
                  </span>
                  <span className="av-badge">
                    <i className="ti ti-qrcode" />
                    {" ربط فوري بالسنتر"}
                  </span>
                </div>
              </div>
              <form
                id="admin-add-video-form"
                onSubmit={function (event) {
                  const result = function (event) {
                    handleAdminAddVideo(event);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <div className="add-video-grid">
                  <div
                    className="av-form-column av-form-column-main"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "24px",
                    }}
                  >
                    <div className="av-card">
                      <div className="av-card-title">
                        <div className="av-card-title-left">
                          <div className="av-card-icon">
                            <i className="ti ti-info-circle" />
                          </div>
                          <div>
                            <h4>{"البيانات الأساسية للمحاضرة"}</h4>
                            <span className="sub">
                              {"حدد عنوان المحاضرة والمعلم والتسعير"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field full">
                          <label>{"عنوان المحاضرة أو الفيديو *"}</label>
                          <input
                            type="text"
                            name="title"
                            id="av-title-input"
                            placeholder="مثال: شرح الباب الأول - مقدمة الكيمياء العضوية"
                            required={true}
                            onInput={function (event) {
                              const result = function (event) {
                                updateLiveVideoSummary();
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label>{"نوع المحتوى المستهدف *"}</label>
                          <select
                            name="audienceType"
                            id="av-audience-type"
                            required={true}
                            onChange={function (event) {
                              const result = function (event) {
                                onAudienceTypeChange("av");
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          >
                            <option value="">
                              {"-- اختر نوع المحتوى أولاً --"}
                            </option>
                            <option value="school">{"مدارس"}</option>
                            <option value="university">
                              {"طلاب الجامعات"}
                            </option>
                            <option value="professional">
                              {"تدريب مهني / شركات"}
                            </option>
                          </select>
                        </div>
                      </div>
                      <div
                        id="av-university-fields"
                        className="form-row audience-context"
                        style={{ display: "none" }}
                      >
                        <div className="form-field full">
                          <div className="audience-guidance">
                            <i className="ti ti-school" />
                            <span>
                              {
                                "سيظهر المحتوى لكل الطلاب الجامعيين، بدون تحديد جامعة بعينها."
                              }
                            </span>
                          </div>
                        </div>
                      </div>
                      <div
                        id="av-professional-fields"
                        className="form-row audience-context"
                        style={{ display: "none" }}
                      >
                        <div className="form-field full">
                          <div className="audience-guidance">
                            <i className="ti ti-building-community" />
                            <span>
                              {
                                "اختر الشركة المسجلة أدناه؛ اسمها يُضاف تلقائياً، والمحتوى متاح للطلاب الجامعيين."
                              }
                            </span>
                          </div>
                        </div>
                        <div className="form-field full">
                          <label>{"مجال التدريب (اختياري)"}</label>
                          <input
                            name="specialty"
                            id="av-specialty"
                            type="text"
                            placeholder="مثال: مهارات الأعمال"
                          />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label>
                            {"المدرس / المحاضر / الشركة المسؤولة *"}
                          </label>
                          <select
                            name="teacherId"
                            id="av-teacher-select"
                            required={true}
                            disabled={true}
                            onChange={function (event) {
                              const result = function (event) {
                                onAdminVideoTeacherChange(this);
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          >
                            <option value="">{"اختر نوع المحتوى أولاً"}</option>
                          </select>
                        </div>
                        <div className="form-field">
                          <label>{"الكورس التابع له الفيديو (اختياري)"}</label>
                          <select
                            name="courseId"
                            id="add-video-course-select"
                            onChange={function (event) {
                              const result = function (event) {
                                onAddVideoCourseChange(this);
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          >
                            <option value="">
                              {"-- بدون كورس (محاضرة منفردة) --"}
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label>
                            {"اسم قائمة التشغيل / السلسلة (اختياري)"}
                          </label>
                          <input
                            type="text"
                            name="playlistName"
                            placeholder="مثال: مراجعة ليلة الامتحان 2026"
                          />
                        </div>
                        <div className="form-field">
                          <label>
                            {"سعر المحاضرة (جنيه) "}
                            <span
                              id="price-course-tag"
                              style={{
                                display: "none",
                                fontSize: "11px",
                                color: "var(--teal)",
                                fontWeight: "700",
                              }}
                            >
                              {"(مشمول بالكورس)"}
                            </span>
                          </label>
                          <input
                            type="number"
                            name="price"
                            id="av-price-input"
                            placeholder="اتركه فارغاً للمجاني"
                            min="0"
                            onInput={function (event) {
                              const result = function (event) {
                                updateLiveVideoSummary();
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          />
                          <div
                            id="course-price-notice"
                            style={{
                              display: "none",
                              background: "rgba(0,184,148,0.12)",
                              border: "1px solid rgba(0,184,148,0.25)",
                              borderRadius: "8px",
                              padding: "8px 12px",
                              marginTop: "8px",
                              color: "var(--teal)",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            <i className="ti ti-check" />
                            {
                              " هذا الفيديو تابع لكورس — سيكون متاحاً مجاناً وتلقائياً لجميع المشتركين في الكورس بدون الحاجة لتسعيره منفصلاً.\n                                                "
                            }
                          </div>
                          <div
                            className="price-preset-group"
                            id="video-price-preset-group"
                          >
                            <button
                              type="button"
                              className="price-preset-btn"
                              onClick={function (event) {
                                const result = function (event) {
                                  setPricePreset("");
                                }.call(event.currentTarget, event);
                                if (result === false) event.preventDefault();
                              }}
                            >
                              {"مجاني بدون كود"}
                            </button>
                            <button
                              type="button"
                              className="price-preset-btn"
                              onClick={function (event) {
                                const result = function (event) {
                                  setPricePreset("0");
                                }.call(event.currentTarget, event);
                                if (result === false) event.preventDefault();
                              }}
                            >
                              {"مجاني بكود (0)"}
                            </button>
                            <button
                              type="button"
                              className="price-preset-btn"
                              onClick={function (event) {
                                const result = function (event) {
                                  setPricePreset("50");
                                }.call(event.currentTarget, event);
                                if (result === false) event.preventDefault();
                              }}
                            >
                              {"50 ج"}
                            </button>
                            <button
                              type="button"
                              className="price-preset-btn"
                              onClick={function (event) {
                                const result = function (event) {
                                  setPricePreset("100");
                                }.call(event.currentTarget, event);
                                if (result === false) event.preventDefault();
                              }}
                            >
                              {"100 ج"}
                            </button>
                            <button
                              type="button"
                              className="price-preset-btn"
                              onClick={function (event) {
                                const result = function (event) {
                                  setPricePreset("150");
                                }.call(event.currentTarget, event);
                                if (result === false) event.preventDefault();
                              }}
                            >
                              {"150 ج"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="av-card">
                      <div className="av-card-title">
                        <div className="av-card-title-left">
                          <div
                            className="av-card-icon"
                            style={{ color: "var(--teal)" }}
                          >
                            <i className="ti ti-player-play" />
                          </div>
                          <div>
                            <h4>{"وسائط الفيديو والمشاهدة"}</h4>
                            <span className="sub">
                              {"ضع رابط الفيديو المباشر للمشاهدة"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field full">
                          <label>
                            {
                              "رابط الفيديو الأساسي (YouTube / Vimeo / MP4 / Google Drive / iframe)"
                            }
                          </label>
                          <div style={{ position: "relative" }}>
                            <input
                              type="text"
                              name="link"
                              id="av-video-link"
                              placeholder="https://..."
                              style={{ paddingLeft: "40px" }}
                            />
                            <i
                              className="ti ti-link"
                              style={{
                                position: "absolute",
                                left: "12px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "var(--txt3)",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field full">
                          <label>{"يُفتح بعد كم يوم من شراء الكورس؟"}</label>
                          <input
                            type="number"
                            name="releaseAfterDays"
                            placeholder="0"
                            min="0"
                            defaultValue="0"
                          />
                        </div>
                      </div>
                      <div
                        style={{
                          borderTop: "1px dashed var(--border2)",
                          paddingTop: "14px",
                          marginTop: "6px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            marginBottom: "10px",
                          }}
                        >
                          <div>
                            <span
                              style={{
                                fontSize: "13px",
                                fontWeight: "700",
                                color: "var(--txt)",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                              }}
                            >
                              <i
                                className="ti ti-playlist"
                                style={{ color: "var(--teal)" }}
                              />
                              {
                                " أجزاء إضافية للمحاضرة (بلاي ليست)\n                                                    "
                              }
                            </span>
                            <p
                              style={{
                                fontSize: "11px",
                                color: "var(--txt3)",
                                marginTop: "2px",
                              }}
                            >
                              {
                                "مثال: الجزء الأول (شرح) + الجزء الثاني (حل التمارين)"
                              }
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={function (event) {
                              const result = function (event) {
                                addModernVideoPart();
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                            style={{
                              background: "rgba(46,196,182,0.12)",
                              border: "1px solid rgba(46,196,182,0.3)",
                              color: "var(--teal)",
                              padding: "6px 14px",
                              borderRadius: "8px",
                              fontFamily: "inherit",
                              fontSize: "12px",
                              fontWeight: "600",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              transition: "all 0.2s",
                            }}
                          >
                            <i className="ti ti-plus" />
                            {
                              " إضافة جزء\n                                                "
                            }
                          </button>
                        </div>
                        <div
                          id="video-parts-list"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                          }}
                        />
                      </div>
                    </div>
                    <div className="av-card">
                      <div className="av-card-title">
                        <div className="av-card-title-left">
                          <div
                            className="av-card-icon"
                            style={{ color: "var(--purple)" }}
                          >
                            <i className="ti ti-calendar-event" />
                          </div>
                          <div>
                            <h4>{"الجدولة، الامتحان، وربط السنتر"}</h4>
                            <span className="sub">
                              {
                                "مواعيد العرض، الامتحان المرفق، وربط حصص السنتر المعلقة"
                              }
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field full">
                          <label>
                            {
                              "رابط امتحان المحاضرة (Google Form أو منصة امتحانات مَسار)"
                            }
                          </label>
                          <div style={{ position: "relative" }}>
                            <input
                              type="text"
                              name="examLink"
                              placeholder="https://... أو مسار الامتحان"
                            />
                            <i
                              className="ti ti-certificate"
                              style={{
                                position: "absolute",
                                left: "12px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                color: "var(--txt3)",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field full">
                          <label
                            style={{
                              color: "var(--accent)",
                              fontWeight: "700",
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                            }}
                          >
                            <i className="ti ti-lock" />
                            {
                              " الامتحان القبلي الإجباري لفتح المحاضرة (اجتياز 50% كحد أدنى)\n                                                "
                            }
                          </label>
                          <select
                            name="requiredExamId"
                            id="add-video-required-exam"
                            style={{
                              background: "var(--bg2)",
                              borderColor: "var(--accent)",
                            }}
                          >
                            <option value="">
                              {"-- بدون امتحان قبلي (المحاضرة تفتح مباشرة) --"}
                            </option>
                          </select>
                          <small
                            style={{
                              color: "var(--txt3)",
                              fontSize: "11px",
                              marginTop: "4px",
                              display: "block",
                            }}
                          >
                            {
                              "\n                                                    عند اختيار امتحان، لن تفتح المحاضرة للطالب إلا بعد أداء الامتحان والحصول على 50% من الدرجة على الأقل.\n                                                "
                            }
                          </small>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label>{"تاريخ بداية العرض (اختياري)"}</label>
                          <input type="datetime-local" name="startDate" />
                        </div>
                        <div className="form-field">
                          <label>{"تاريخ نهاية العرض (اختياري)"}</label>
                          <input type="datetime-local" name="endDate" />
                        </div>
                      </div>
                      <div style={{ marginTop: "10px" }}>
                        <label
                          className="grade-pill"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            cursor: "pointer",
                            padding: "10px 16px",
                          }}
                        >
                          <input type="checkbox" name="hidden" />
                          <span className="dot" />
                          {
                            " إخفاء المحاضرة مؤقتاً عن الطلاب\n                                            "
                          }
                        </label>
                      </div>
                    </div>
                    <div className="av-card">
                      <div className="av-card-title">
                        <div className="av-card-title-left">
                          <div
                            className="av-card-icon"
                            style={{ color: "var(--teal)" }}
                          >
                            <i className="ti ti-files" />
                          </div>
                          <div>
                            <h4>
                              {"ملفات ومرفقات المحاضرة (المذكرة والواجب)"}
                            </h4>
                            <span className="sub">
                              {
                                "رفع ملفات المذكرات والواجب ليتمكن الطلاب من تحميلها"
                              }
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label style={{ fontWeight: "700" }}>
                            <i
                              className="ti ti-file-text"
                              style={{ color: "var(--teal)" }}
                            />
                            {
                              " ملفات المذكرة (PDF / مستندات - يمكن اختيار أكثر من ملف)"
                            }
                          </label>
                          <input
                            type="file"
                            name="bookletFiles[]"
                            id="add-video-booklet-files"
                            multiple={true}
                            accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.rar,image/*"
                          />
                          <small
                            style={{
                              color: "var(--txt3)",
                              fontSize: "11px",
                              marginTop: "4px",
                              display: "block",
                            }}
                          >
                            {
                              "يمكنك اختيار ملف أو أكثر للمذكرة لتحميلها من صفحة المحاضرة."
                            }
                          </small>
                        </div>
                        <div className="form-field">
                          <label style={{ fontWeight: "700" }}>
                            <i
                              className="ti ti-checklist"
                              style={{ color: "var(--gold)" }}
                            />
                            {" ملف الواجب المنزلي (PDF / مستندات)"}
                          </label>
                          <input
                            type="file"
                            name="homeworkFiles[]"
                            id="add-video-homework-files"
                            multiple={true}
                            accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.rar,image/*"
                          />
                          <small
                            style={{
                              color: "var(--txt3)",
                              fontSize: "11px",
                              marginTop: "4px",
                              display: "block",
                            }}
                          >
                            {"ملف الواجب والتدريبات المرفق مع المحاضرة."}
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="av-form-column av-form-column-side"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "24px",
                      position: "sticky",
                      top: "84px",
                    }}
                  >
                    <div className="av-card">
                      <div className="av-card-title">
                        <div className="av-card-title-left">
                          <div
                            className="av-card-icon"
                            style={{ color: "var(--gold)" }}
                          >
                            <i className="ti ti-photo" />
                          </div>
                          <div>
                            <h4>{"صورة غلاف المحاضرة *"}</h4>
                            <span className="sub">
                              {"المقاس الموصى به: 16:9 (1280x720)"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <input
                        type="file"
                        name="image"
                        id="av-cover-file-input"
                        accept="image/*"
                        required={true}
                        style={{ display: "none" }}
                        onChange={function (event) {
                          const result = function (event) {
                            handleCoverFileSelect(event);
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <div
                        className="cover-dropzone-box"
                        id="av-cover-dropzone"
                        onClick={function (event) {
                          const result = function (event) {
                            document
                              .getElementById("av-cover-file-input")
                              .click();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      >
                        <img
                          id="av-cover-preview"
                          className="cover-preview-img"
                          alt="Cover Preview"
                        />
                        <div
                          className="cover-dropzone-content"
                          id="av-dropzone-placeholder"
                        >
                          <i className="ti ti-cloud-upload" />
                          <span
                            style={{
                              fontWeight: "700",
                              fontSize: "14px",
                              color: "var(--txt)",
                            }}
                          >
                            {"اضغط هنا لاختيار صورة الغلاف"}
                          </span>
                          <span
                            style={{ fontSize: "11px", color: "var(--txt3)" }}
                          >
                            {"أو اسحب الصورة وأفلتها هنا (PNG, JPG, WEBP)"}
                          </span>
                        </div>
                        <div
                          className="cover-overlay-actions"
                          id="av-cover-overlay"
                        >
                          <span>
                            <i
                              className="ti ti-check"
                              style={{ color: "var(--green)" }}
                            />
                            {" تم تحديد الغلاف"}
                          </span>
                          <button
                            type="button"
                            onClick={function (event) {
                              const result = function (event) {
                                event.stopPropagation();
                                removeCoverPreview();
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                            style={{
                              background: "rgba(230,57,70,0.8)",
                              color: "#fff",
                              border: "none",
                              borderRadius: "6px",
                              padding: "3px 8px",
                              fontSize: "11px",
                              cursor: "pointer",
                            }}
                          >
                            <i className="ti ti-trash" />
                            {
                              " حذف\n                                                "
                            }
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="av-card" id="video-school-grades-card">
                      <div className="av-card-title">
                        <div className="av-card-title-left">
                          <div
                            className="av-card-icon"
                            style={{ color: "var(--green)" }}
                          >
                            <i className="ti ti-school" />
                          </div>
                          <div>
                            <h4>{"الصفوف الدراسية المستهدفة *"}</h4>
                            <span className="sub">
                              {"من هم الطلاب المصرح لهم برؤية هذا الفيديو؟"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="grade-batch-bar">
                        <div
                          style={{
                            display: "flex",
                            gap: "4px",
                            flexWrap: "wrap",
                          }}
                        >
                          <button
                            type="button"
                            className="batch-btn"
                            onClick={function (event) {
                              const result = function (event) {
                                selectGradesGroup("prep");
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          >
                            {"كل الإعدادي"}
                          </button>
                          <button
                            type="button"
                            className="batch-btn"
                            onClick={function (event) {
                              const result = function (event) {
                                selectGradesGroup("sec");
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          >
                            {"كل الثانوي"}
                          </button>
                        </div>
                        <div style={{ display: "flex", gap: "4px" }}>
                          <button
                            type="button"
                            className="batch-btn"
                            onClick={function (event) {
                              const result = function (event) {
                                selectGradesGroup("all");
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          >
                            {"تحديد الكل"}
                          </button>
                          <button
                            type="button"
                            className="batch-btn"
                            onClick={function (event) {
                              const result = function (event) {
                                selectGradesGroup("none");
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          >
                            {"إلغاء"}
                          </button>
                        </div>
                      </div>
                      <div
                        className="grades-grid"
                        id="video-grades-pills"
                        style={{ gridTemplateColumns: "1fr 1fr" }}
                      >
                        <label className="grade-pill" data-group="prep">
                          <input
                            type="checkbox"
                            name="video-grades-check"
                            defaultValue="الصف الأول الإعدادي"
                            onChange={function (event) {
                              const result = function (event) {
                                updateLiveVideoSummary();
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          />
                          <span className="dot" />
                          {" أول إعدادي"}
                        </label>
                        <label className="grade-pill" data-group="prep">
                          <input
                            type="checkbox"
                            name="video-grades-check"
                            defaultValue="الصف الثاني الإعدادي"
                            onChange={function (event) {
                              const result = function (event) {
                                updateLiveVideoSummary();
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          />
                          <span className="dot" />
                          {" ثاني إعدادي"}
                        </label>
                        <label className="grade-pill" data-group="prep">
                          <input
                            type="checkbox"
                            name="video-grades-check"
                            defaultValue="الصف الثالث الإعدادي"
                            onChange={function (event) {
                              const result = function (event) {
                                updateLiveVideoSummary();
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          />
                          <span className="dot" />
                          {" ثالث إعدادي"}
                        </label>
                        <label className="grade-pill" data-group="sec">
                          <input
                            type="checkbox"
                            name="video-grades-check"
                            defaultValue="الصف الأول الثانوي"
                            onChange={function (event) {
                              const result = function (event) {
                                updateLiveVideoSummary();
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          />
                          <span className="dot" />
                          {" أول ثانوي"}
                        </label>
                        <label className="grade-pill" data-group="sec">
                          <input
                            type="checkbox"
                            name="video-grades-check"
                            defaultValue="الصف الثاني الثانوي"
                            onChange={function (event) {
                              const result = function (event) {
                                updateLiveVideoSummary();
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          />
                          <span className="dot" />
                          {" ثاني ثانوي"}
                        </label>
                        <label className="grade-pill" data-group="sec">
                          <input
                            type="checkbox"
                            name="video-grades-check"
                            defaultValue="الصف الثالث الثانوي"
                            onChange={function (event) {
                              const result = function (event) {
                                updateLiveVideoSummary();
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          />
                          <span className="dot" />
                          {" ثالث ثانوي"}
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="av-sticky-footer" style={{ marginTop: "24px" }}>
                  <div className="av-live-summary">
                    <span>
                      <i
                        className="ti ti-user"
                        style={{ color: "var(--accent)" }}
                      />
                      {" المعلم: "}
                      <strong id="summary-teacher">{"غير محدد"}</strong>
                    </span>
                    <span>
                      <i
                        className="ti ti-coin"
                        style={{ color: "var(--gold)" }}
                      />
                      {" السعر: "}
                      <strong id="summary-price">{"مجاني"}</strong>
                    </span>
                    <span>
                      <i
                        className="ti ti-school"
                        style={{ color: "var(--teal)" }}
                      />
                      {" الصفوف: "}
                      <strong id="summary-grades">{"0 صفوف"}</strong>
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <button
                      type="reset"
                      className="edge-button edge-button--secondary btn-ghost"
                      onClick={function (event) {
                        const result = function (event) {
                          resetModernVideoForm();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      style={{ padding: "10px 18px" }}
                    >
                      <i className="ti ti-rotate-clockwise" />
                      {" تفريغ الحقول\n                                    "}
                    </button>
                    <button
                      type="submit"
                      className="edge-button edge-button--primary btn-primary"
                      id="av-submit-btn"
                      style={{
                        padding: "10px 28px",
                        fontSize: "15px",
                        fontWeight: "700",
                        boxShadow: "0 6px 20px rgba(221,168,82,0.35)",
                      }}
                    >
                      <i className="ti ti-upload" />
                      {
                        " رفع ونشر المحاضرة\n                                    "
                      }
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div id="section-generate-codes" className="section">
            <div className="form-panel">
              <div className="form-panel-header">
                <div className="form-panel-icon">
                  <i className="ti ti-qrcode" />
                </div>
                <div>
                  <h3>{"توليد أكواد شحن"}</h3>
                  <p>{"أنشئ أكواداً جديدة وصدّرها بصيغة CSV"}</p>
                </div>
              </div>
              <form
                onSubmit={function (event) {
                  const result = function (event) {
                    handleGenerateCodes(event);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <div className="form-body">
                  <div className="form-row">
                    <div className="form-field">
                      <label>{"اختر الفيديو *"}</label>
                      <select
                        name="videoSelect"
                        required={true}
                        onChange={function (event) {
                          const result = function (event) {
                            setPrice(this.value);
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      >
                        <option value="">{"-- اختر فيديو --"}</option>
                      </select>
                    </div>
                    <div className="form-field">
                      <label>{"قيمة الكود (جنيه) *"}</label>
                      <input
                        type="number"
                        id="code-price"
                        name="price"
                        placeholder="0"
                        required={true}
                        min="1"
                      />
                    </div>
                  </div>
                  <div className="form-row full">
                    <div className="form-field">
                      <label>{"عدد الأكواد المطلوبة *"}</label>
                      <input
                        type="number"
                        name="count"
                        placeholder="مثال: 50"
                        required={true}
                        min="1"
                        max="500"
                      />
                    </div>
                  </div>
                </div>
                <div className="form-footer">
                  <button
                    type="submit"
                    className="edge-button edge-button--primary btn-primary"
                  >
                    <i className="ti ti-file-download" />
                    {" تفعيل وتصدير\n                                    CSV"}
                  </button>
                </div>
              </form>
            </div>
            <div
              className="gen-result"
              id="gen-result"
              style={{
                display: "none",
                maxWidth: "720px",
                marginTop: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <h4 style={{ fontSize: "14px", fontWeight: "600" }}>
                  {"الأكواد المُنشأة ("}
                  <span id="gen-count">{"0"}</span>
                  {")\n                            "}
                </h4>
                <button
                  className="edge-button edge-button--secondary btn-ghost"
                  onClick={function (event) {
                    const result = function (event) {
                      copyAllCodes();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{ fontSize: "12px", padding: "6px 12px" }}
                >
                  <i className="ti ti-copy" />
                  {" نسخ الكل\n                            "}
                </button>
              </div>
              <div className="gen-codes-grid" id="gen-codes-display" />
            </div>
          </div>
          <div id="section-add-teacher" className="section">
            <div className="form-panel teacher-add-panel">
              <div className="form-panel-header">
                <div className="form-panel-icon">
                  <i className="ti ti-user-plus" />
                </div>
                <div>
                  <h3 id="teacher-add-title">{"إضافة مدرس مدارس"}</h3>
                  <p id="teacher-add-description">
                    {"أدخل بيانات المدرس وحدد مواده وصفوفه الدراسية"}
                  </p>
                </div>
              </div>
              <form
                className="teacher-add-form"
                data-provider-type="teacher"
                onSubmit={function (event) {
                  const result = function (event) {
                    handleAdminAddTeacher(event);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                onReset={function (event) {
                  const result = function (event) {
                    setTimeout(toggleAdminAddTeacherType, 0);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <div className="form-body teacher-add-body">
                  <div className="form-row full teacher-add-kind">
                    <div className="form-field">
                      <label htmlFor="teacher-provider-type">
                        {"نوع الإضافة *"}
                      </label>
                      <select
                        id="teacher-provider-type"
                        required={true}
                        onChange={function (event) {
                          const result = function (event) {
                            toggleAdminAddTeacherType();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      >
                        <option value="teacher">{"مدرس مدارس"}</option>
                        <option value="professor">{"محاضر جامعي"}</option>
                        <option value="company">{"شركة / أكاديمية"}</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row full teacher-add-name">
                    <div className="form-field">
                      <label id="teacher-name-label" htmlFor="teacher-name">
                        {"اسم المدرس *"}
                      </label>
                      <input
                        type="text"
                        id="teacher-name"
                        placeholder="مثال: أ. محمد أحمد"
                        required={true}
                      />
                    </div>
                  </div>
                  <div className="form-row full teacher-add-subjects">
                    <div
                      className="form-field teacher-selection-block"
                      id="teacher-school-subjects"
                    >
                      <label>{"المواد الدراسية *"}</label>
                      <small className="teacher-selection-help">
                        {"اختار مادة أو أكثر لتظهر للطلاب تحت تصنيفاتها"}
                      </small>
                      <div className="grades-grid" id="teacher-subjects-pills">
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="اللغة العربية"
                          />
                          <span className="dot" />
                          {" اللغة العربية"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="اللغة الإنجليزية"
                          />
                          <span className="dot" />
                          {" اللغة الإنجليزية"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="الرياضيات"
                          />
                          <span className="dot" />
                          {" الرياضيات"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="العلوم"
                          />
                          <span className="dot" />
                          {" العلوم"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="الفيزياء"
                          />
                          <span className="dot" />
                          {" الفيزياء"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="الكيمياء"
                          />
                          <span className="dot" />
                          {" الكيمياء"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="الأحياء"
                          />
                          <span className="dot" />
                          {" الأحياء"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="الجيولوجيا"
                          />
                          <span className="dot" />
                          {" الجيولوجيا"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="التاريخ"
                          />
                          <span className="dot" />
                          {" التاريخ"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="الجغرافيا"
                          />
                          <span className="dot" />
                          {" الجغرافيا"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="الفلسفة والمنطق"
                          />
                          <span className="dot" />
                          {" الفلسفة والمنطق"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="علم النفس والاجتماع"
                          />
                          <span className="dot" />
                          {" علم النفس والاجتماع"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="اللغة الفرنسية"
                          />
                          <span className="dot" />
                          {" اللغة الفرنسية"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="اللغة الألمانية"
                          />
                          <span className="dot" />
                          {" اللغة الألمانية"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="اللغة الإيطالية"
                          />
                          <span className="dot" />
                          {" اللغة الإيطالية"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-subject-check"
                            defaultValue="البرمجة"
                          />
                          <span className="dot" />
                          {" البرمجة"}
                        </label>
                      </div>
                    </div>
                    <div
                      className="form-field teacher-selection-block"
                      id="teacher-provider-subject-field"
                      style={{ display: "none" }}
                    >
                      <label
                        id="teacher-provider-subject-label"
                        htmlFor="teacher-provider-subject"
                      >
                        {"المادة أو التخصص *"}
                      </label>
                      <small className="teacher-selection-help">
                        {
                          "اكتب التخصص أو مجالات الشركة، وافصل بين أكثر من مجال بعلامة |"
                        }
                      </small>
                      <input
                        type="text"
                        id="teacher-provider-subject"
                        placeholder="مثال: هندسة البرمجيات | الذكاء الاصطناعي"
                        maxLength="500"
                      />
                    </div>
                  </div>
                  <div className="form-row full teacher-add-bio">
                    <div className="form-field">
                      <label id="teacher-bio-label" htmlFor="teacher-bio">
                        {"نبذة عن المدرس *"}
                      </label>
                      <input
                        type="text"
                        id="teacher-bio"
                        placeholder="خبرة 10 سنوات..."
                        required={true}
                      />
                    </div>
                  </div>
                  <div
                    className="form-row full teacher-add-details"
                    id="teacher-provider-details"
                    style={{ display: "none" }}
                  >
                    <div className="teacher-provider-details-grid">
                      <div className="form-field">
                        <label
                          id="teacher-organization-label"
                          htmlFor="teacher-organization"
                        >
                          {"الجامعة / الجهة"}
                        </label>
                        <input
                          type="text"
                          id="teacher-organization"
                          placeholder="اسم الجامعة أو الجهة"
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="teacher-website">
                          {"الموقع الإلكتروني (اختياري)"}
                        </label>
                        <input
                          type="url"
                          id="teacher-website"
                          placeholder="https://example.com"
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="teacher-title">{"المسمى الظاهر"}</label>
                        <input
                          type="text"
                          id="teacher-title"
                          defaultValue="أستاذ"
                          data-default-title="أستاذ"
                          maxLength="80"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-row full teacher-add-image">
                    <div className="form-field teacher-image-field">
                      <label id="teacher-image-label" htmlFor="teacher-image">
                        {"صورة المدرس *"}
                      </label>
                      <small
                        id="teacher-image-help"
                        className="teacher-selection-help"
                      >
                        {"ارفع صورة واضحة للملف التعريفي للمدرس"}
                      </small>
                      <input
                        className="teacher-image-input"
                        type="file"
                        id="teacher-image"
                        accept="image/*"
                        required={true}
                      />
                    </div>
                  </div>
                  <div
                    className="form-row full teacher-add-grades"
                    id="teacher-add-grades-row"
                  >
                    <div
                      className="form-field teacher-selection-block"
                      id="teacher-school-grades"
                    >
                      <label>{"الصفوف الدراسية *"}</label>
                      <small className="teacher-selection-help">
                        {"حدد الصفوف التي يدرّس لها هذا المعلم"}
                      </small>
                      <div className="grades-grid" id="teacher-grades-pills">
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-grades-check"
                            defaultValue="الصف الأول الإعدادي"
                          />
                          <span className="dot" />
                          {" أول إعدادي"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-grades-check"
                            defaultValue="الصف الثاني الإعدادي"
                          />
                          <span className="dot" />
                          {" ثاني إعدادي"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-grades-check"
                            defaultValue="الصف الثالث الإعدادي"
                          />
                          <span className="dot" />
                          {" ثالث إعدادي"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-grades-check"
                            defaultValue="الصف الأول الثانوي"
                          />
                          <span className="dot" />
                          {" أول ثانوي"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-grades-check"
                            defaultValue="الصف الثاني الثانوي"
                          />
                          <span className="dot" />
                          {" ثاني ثانوي"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="teacher-grades-check"
                            defaultValue="الصف الثالث الثانوي"
                          />
                          <span className="dot" />
                          {" ثالث ثانوي"}
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-footer">
                  <button
                    type="submit"
                    className="edge-button edge-button--primary btn-primary"
                  >
                    <i className="ti ti-plus" />
                    {" إضافة معلم"}
                  </button>
                  <button
                    type="reset"
                    className="edge-button edge-button--secondary btn-ghost"
                    onClick={function (event) {
                      const result = function (event) {
                        resetPills("teacher-grades-pills");
                        resetPills("teacher-subjects-pills");
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    <i className="ti ti-x" />
                    {" إعادة تعيين"}
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div id="section-edit-teachers" className="section">
            <div className="table-card">
              <div className="table-header">
                <div>
                  <h3>{"تعديل المعلمين"}</h3>
                  <p id="teachers-count-label">{"جاري التحميل..."}</p>
                </div>
              </div>
              <div className="table-toolbar">
                <div className="search-wrapper">
                  <i className="ti ti-search" />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="ابحث باسم المعلم أو المادة..."
                    onInput={function (event) {
                      const result = function (event) {
                        filterTeachersAdmin(this.value);
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  />
                </div>
              </div>
              <div id="teachers-list-admin" />
            </div>
          </div>
          <div id="section-teacher-applications" className="section">
            <div className="table-card">
              <div className="table-header">
                <div>
                  <h3>{"طلبات انضمام المدرسين"}</h3>
                  <p>
                    {
                      "راجع بيانات المتقدم ثم اقبل الطلب لإضافة ملف المدرس للمنصة."
                    }
                  </p>
                </div>
                <select
                  id="teacher-application-status"
                  className="filter-select"
                  onChange={function (event) {
                    const result = function (event) {
                      renderTeacherApplications();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="pending">{"قيد الانتظار"}</option>
                  <option value="all">{"كل الطلبات"}</option>
                  <option value="approved">{"المقبولة"}</option>
                  <option value="rejected">{"المرفوضة"}</option>
                </select>
              </div>
              <div id="teacher-applications-list" />
            </div>
          </div>
          <div id="section-manage-videos" className="section">
            <div className="table-card">
              <div className="table-header">
                <div>
                  <h3>{"التحكم بالفيديوهات"}</h3>
                  <p>{"قفل، فتح، تعديل، أو حذف المحاضرات المرفوعة"}</p>
                </div>
              </div>
              <div className="table-toolbar">
                <select
                  className="filter-select"
                  id="manage-teacher-select"
                  onChange={function (event) {
                    const result = function (event) {
                      filterManageVideos();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="">{"كل المعلمين"}</option>
                </select>
                <select
                  className="filter-select"
                  id="manage-grade-select"
                  onChange={function (event) {
                    const result = function (event) {
                      filterManageVideos();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="">{"كل الصفوف الدراسية"}</option>
                  <option>{"الصف الأول الإعدادي"}</option>
                  <option>{"الصف الثاني الإعدادي"}</option>
                  <option>{"الصف الثالث الإعدادي"}</option>
                  <option>{"الصف الأول الثانوي"}</option>
                  <option>{"الصف الثاني الثانوي"}</option>
                  <option>{"الصف الثالث الثانوي"}</option>
                </select>
              </div>
              <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th>{"المحاضرة"}</th>
                      <th>{"المعلم"}</th>
                      <th>{"السعر"}</th>
                      <th>{"الفئة المستهدفة"}</th>
                      <th>{"الحالة"}</th>
                      <th>{"إجراءات"}</th>
                    </tr>
                  </thead>
                  <tbody id="manage-videos-table-body">
                    <tr>
                      <td
                        colSpan="6"
                        style={{
                          textAlign: "center",
                          padding: "40px",
                          color: "var(--txt3)",
                        }}
                      >
                        {
                          "يرجى\n                                            اختيار المعلم أو المرحلة..."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div id="section-add-course" className="section">
            <div className="add-video-container">
              <div className="av-header-banner ac-header-banner">
                <div className="av-header-info">
                  <div
                    className="av-header-icon"
                    style={{
                      background: "linear-gradient(135deg,#1a6bdb,#00b894)",
                    }}
                  >
                    <i className="ti ti-book-upload" />
                  </div>
                  <div className="av-header-text">
                    <h3>{"إضافة كورس جديد"}</h3>
                    <p>
                      {
                        "أدخل بيانات الكورس الكاملة ثم قم بإضافة الفيديوهات إليه لاحقاً من صفحة التحكم بالفيديوهات"
                      }
                    </p>
                  </div>
                </div>
              </div>
              <form
                id="admin-add-course-form"
                onSubmit={function (event) {
                  const result = function (event) {
                    handleAdminAddCourse(event);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                encType="multipart/form-data"
              >
                <div className="add-video-grid">
                  <div
                    className="av-form-column av-form-column-main"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "24px",
                    }}
                  >
                    <div className="av-card">
                      <div className="av-card-title">
                        <div className="av-card-title-left">
                          <div className="av-card-icon">
                            <i className="ti ti-info-circle" />
                          </div>
                          <div>
                            <h4>{"البيانات الأساسية للكورس"}</h4>
                            <span className="sub">
                              {"اسم الكورس والمعلم والسعر"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field full">
                          <label>{"عنوان الكورس *"}</label>
                          <input
                            type="text"
                            name="title"
                            id="ac-title"
                            placeholder="مثال: كورس الفيزياء الشامل - الصف الثالث الثانوي"
                            required={true}
                          />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label>{"نوع المحتوى المستهدف *"}</label>
                          <select
                            name="audienceType"
                            id="ac-audience-type"
                            required={true}
                            onChange={function (event) {
                              const result = function (event) {
                                onAudienceTypeChange("ac");
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          >
                            <option value="">
                              {"-- اختر نوع المحتوى أولاً --"}
                            </option>
                            <option value="school">{"مدارس"}</option>
                            <option value="university">
                              {"طلاب الجامعات"}
                            </option>
                            <option value="professional">
                              {"تدريب مهني / شركات"}
                            </option>
                          </select>
                        </div>
                      </div>
                      <div
                        id="ac-university-fields"
                        className="form-row audience-context"
                        style={{ display: "none" }}
                      >
                        <div className="form-field full">
                          <div className="audience-guidance">
                            <i className="ti ti-school" />
                            <span>
                              {
                                "سيظهر الكورس لكل الطلاب الجامعيين، بدون تحديد جامعة بعينها."
                              }
                            </span>
                          </div>
                        </div>
                      </div>
                      <div
                        id="ac-professional-fields"
                        className="form-row audience-context"
                        style={{ display: "none" }}
                      >
                        <div className="form-field full">
                          <div className="audience-guidance">
                            <i className="ti ti-building-community" />
                            <span>
                              {
                                "اختر الشركة المسجلة أدناه؛ اسمها يُضاف تلقائياً، والكورس متاح للطلاب الجامعيين."
                              }
                            </span>
                          </div>
                        </div>
                        <div className="form-field full">
                          <label>{"مجال التدريب (اختياري)"}</label>
                          <input
                            name="specialty"
                            id="ac-specialty"
                            type="text"
                            placeholder="مثال: مهارات الأعمال"
                          />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field">
                          <label>
                            {"المدرس / المحاضر / الشركة المسؤولة *"}
                          </label>
                          <select
                            name="teacherId"
                            id="ac-teacher-select"
                            required={true}
                            disabled={true}
                            onChange={function (event) {
                              const result = function (event) {
                                onAdminCourseTeacherChange(this);
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                          >
                            <option value="">{"اختر نوع المحتوى أولاً"}</option>
                          </select>
                        </div>
                        <div className="form-field">
                          <label>{"سعر الكورس (جنيه)"}</label>
                          <input
                            type="number"
                            name="price"
                            id="ac-price"
                            placeholder="اتركه فارغًا للكورس المفتوح"
                            min="0"
                          />
                          <small
                            style={{
                              display: "block",
                              marginTop: "6px",
                              color: "var(--txt3)",
                            }}
                          >
                            {
                              "اترك السعر فارغًا لفتح الكورس للجميع، واختر «بكود (0)» فقط إذا أردت تفعيلًا بكود."
                            }
                          </small>
                          <div className="price-preset-group">
                            <button
                              type="button"
                              className="price-preset-btn"
                              onClick={function (event) {
                                const result = function (event) {
                                  document.getElementById("ac-price").value =
                                    "";
                                }.call(event.currentTarget, event);
                                if (result === false) event.preventDefault();
                              }}
                            >
                              {"مجاني"}
                            </button>
                            <button
                              type="button"
                              className="price-preset-btn"
                              onClick={function (event) {
                                const result = function (event) {
                                  document.getElementById("ac-price").value =
                                    "0";
                                }.call(event.currentTarget, event);
                                if (result === false) event.preventDefault();
                              }}
                            >
                              {"بكود (0)"}
                            </button>
                            <button
                              type="button"
                              className="price-preset-btn"
                              onClick={function (event) {
                                const result = function (event) {
                                  document.getElementById("ac-price").value =
                                    "100";
                                }.call(event.currentTarget, event);
                                if (result === false) event.preventDefault();
                              }}
                            >
                              {"100 ج"}
                            </button>
                            <button
                              type="button"
                              className="price-preset-btn"
                              onClick={function (event) {
                                const result = function (event) {
                                  document.getElementById("ac-price").value =
                                    "150";
                                }.call(event.currentTarget, event);
                                if (result === false) event.preventDefault();
                              }}
                            >
                              {"150 ج"}
                            </button>
                            <button
                              type="button"
                              className="price-preset-btn"
                              onClick={function (event) {
                                const result = function (event) {
                                  document.getElementById("ac-price").value =
                                    "200";
                                }.call(event.currentTarget, event);
                                if (result === false) event.preventDefault();
                              }}
                            >
                              {"200 ج"}
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field full">
                          <label>{"وصف الكورس (اختياري)"}</label>
                          <textarea
                            name="description"
                            id="ac-desc"
                            rows="3"
                            placeholder="اكتب وصفاً مختصراً عن محتوى الكورس وما سيتعلمه الطالب..."
                            style={{
                              width: "100%",
                              padding: "10px",
                              borderRadius: "8px",
                              border: "1px solid var(--border2)",
                              background: "var(--bg3)",
                              color: "var(--txt)",
                              fontFamily: "inherit",
                              fontSize: "13px",
                              resize: "vertical",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="av-card">
                      <div className="av-card-title">
                        <div className="av-card-title-left">
                          <div
                            className="av-card-icon"
                            style={{ color: "var(--teal)" }}
                          >
                            <i className="ti ti-photo" />
                          </div>
                          <div>
                            <h4>{"صورة الغلاف"}</h4>
                            <span className="sub">
                              {"صورة مميزة تظهر على بطاقة الكورس"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-field full">
                          <label>{"رفع صورة الغلاف *"}</label>
                          <input
                            type="file"
                            name="image"
                            id="ac-image"
                            accept="image/*"
                            onChange={function (event) {
                              const result = function (event) {
                                previewCourseImage(this);
                              }.call(event.currentTarget, event);
                              if (result === false) event.preventDefault();
                            }}
                            required={true}
                          />
                          <div
                            id="ac-image-preview"
                            style={{ marginTop: "12px", display: "none" }}
                          >
                            <img
                              id="ac-preview-img"
                              src=""
                              alt="معاينة"
                              style={{
                                width: "100%",
                                maxHeight: "180px",
                                objectFit: "cover",
                                borderRadius: "12px",
                                border: "1px solid var(--border2)",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="av-form-column av-form-column-side"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "24px",
                    }}
                  >
                    <div className="av-card" id="ac-school-grades-card">
                      <div className="av-card-title">
                        <div className="av-card-title-left">
                          <div
                            className="av-card-icon"
                            style={{ color: "var(--gold)" }}
                          >
                            <i className="ti ti-school" />
                          </div>
                          <div>
                            <h4>{"الصفوف الدراسية"}</h4>
                            <span className="sub">
                              {"حدد الصفوف التي يستهدفها الكورس"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div
                        className="grades-grid"
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "10px",
                        }}
                      >
                        <label
                          className="grade-pill"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "10px 12px",
                            border: "1px solid var(--border2)",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="checkbox"
                            name="grades"
                            defaultValue="الصف الأول الإعدادي"
                          />
                          <span className="dot" />
                          {
                            " أول إعدادي\n                                            "
                          }
                        </label>
                        <label
                          className="grade-pill"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "10px 12px",
                            border: "1px solid var(--border2)",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="checkbox"
                            name="grades"
                            defaultValue="الصف الثاني الإعدادي"
                          />
                          <span className="dot" />
                          {
                            " ثاني إعدادي\n                                            "
                          }
                        </label>
                        <label
                          className="grade-pill"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "10px 12px",
                            border: "1px solid var(--border2)",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="checkbox"
                            name="grades"
                            defaultValue="الصف الثالث الإعدادي"
                          />
                          <span className="dot" />
                          {
                            " ثالث إعدادي\n                                            "
                          }
                        </label>
                        <label
                          className="grade-pill"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "10px 12px",
                            border: "1px solid var(--border2)",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="checkbox"
                            name="grades"
                            defaultValue="الصف الأول الثانوي"
                          />
                          <span className="dot" />
                          {
                            " أول ثانوي\n                                            "
                          }
                        </label>
                        <label
                          className="grade-pill"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "10px 12px",
                            border: "1px solid var(--border2)",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="checkbox"
                            name="grades"
                            defaultValue="الصف الثاني الثانوي"
                          />
                          <span className="dot" />
                          {
                            " ثاني ثانوي\n                                            "
                          }
                        </label>
                        <label
                          className="grade-pill"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "10px 12px",
                            border: "1px solid var(--border2)",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="checkbox"
                            name="grades"
                            defaultValue="الصف الثالث الثانوي"
                          />
                          <span className="dot" />
                          {
                            " ثالث ثانوي\n                                            "
                          }
                        </label>
                      </div>
                    </div>
                    <div
                      className="av-card"
                      style={{
                        background: "rgba(26,107,219,0.06)",
                        borderColor: "rgba(26,107,219,0.2)",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "13px",
                          color: "var(--txt2)",
                          lineHeight: "1.7",
                        }}
                      >
                        <p
                          style={{
                            fontWeight: "700",
                            color: "var(--txt)",
                            marginBottom: "8px",
                          }}
                        >
                          <i
                            className="ti ti-info-circle"
                            style={{ color: "#1a6bdb" }}
                          />
                          {" ملاحظة:"}
                        </p>
                        <p>
                          {"بعد إضافة الكورس، يمكنك ربط الفيديوهات به من قسم "}
                          <strong>{"التحكم بالفيديوهات"}</strong>
                          {' عن طريق تحديد الكورس في حقل "الكورس التابع له".'}
                        </p>
                      </div>
                    </div>
                    <label
                      className="grade-pill"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "10px 12px",
                        border: "1px solid rgba(230,57,70,0.35)",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <input type="checkbox" id="ac-hidden" />
                      <span className="dot" />
                      {
                        " إخفاء الكورس عن الطلاب (مؤقتاً)\n                                    "
                      }
                    </label>
                    <div
                      className="ac-form-actions"
                      style={{ display: "flex", gap: "12px" }}
                    >
                      <button
                        type="submit"
                        className="edge-button edge-button--primary btn-primary"
                        style={{
                          flex: "1",
                          padding: "13px",
                          fontSize: "15px",
                          fontWeight: "800",
                          cursor: "pointer",
                        }}
                      >
                        <i className="ti ti-plus" />
                        {
                          " إضافة الكورس\n                                        "
                        }
                      </button>
                      <button
                        type="reset"
                        className="edge-button edge-button--secondary btn-ghost"
                        style={{ padding: "13px 18px", cursor: "pointer" }}
                      >
                        <i className="ti ti-refresh" />
                        {" مسح\n                                        "}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div id="section-manage-courses" className="section">
            <div className="table-card">
              <div className="table-header">
                <div>
                  <h3>{"إدارة الكورسات"}</h3>
                  <p id="manage-courses-count-label">{"جاري التحميل..."}</p>
                </div>
                <button
                  className="topbar-btn"
                  onClick={function (event) {
                    const result = function (event) {
                      loadAdminCourses();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-refresh" />
                  {" تحديث\n                            "}
                </button>
              </div>
              <div
                className="table-toolbar"
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  padding: "12px 22px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <div className="search-wrapper">
                  <i className="ti ti-search" />
                  <input
                    type="text"
                    className="search-input"
                    id="courses-search-input"
                    placeholder="ابحث باسم الكورس..."
                    onInput={function (event) {
                      const result = function (event) {
                        filterAdminCourses(this.value);
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  />
                </div>
                <select
                  className="filter-select"
                  id="courses-filter-teacher"
                  onChange={function (event) {
                    const result = function (event) {
                      filterAdminCourses();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <option value="">{"كل المعلمين"}</option>
                </select>
              </div>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>{"الكورس"}</th>
                      <th>{"المعلم"}</th>
                      <th>{"السعر"}</th>
                      <th>{"الفيديوهات"}</th>
                      <th>{"الصفوف"}</th>
                      <th>{"الحالة"}</th>
                      <th>{"إجراءات"}</th>
                    </tr>
                  </thead>
                  <tbody id="manage-courses-table-body">
                    <tr>
                      <td
                        colSpan="7"
                        style={{
                          textAlign: "center",
                          padding: "40px",
                          color: "var(--txt3)",
                        }}
                      >
                        {"جاري التحميل..."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="modal-bg" id="editCourseModal">
            <div
              className="modal-box"
              style={{ maxWidth: "860px", width: "95%", textAlign: "right" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                  borderBottom: "1px solid var(--border2)",
                  paddingBottom: "12px",
                }}
              >
                <div>
                  <h3
                    style={{
                      margin: "0",
                      fontSize: "1.2rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <i
                      className="ti ti-books"
                      style={{ color: "var(--accent)" }}
                    />
                    <span>{"إدارة وتعديل الكورس:"}</span>
                    <span
                      id="edit-course-modal-title-header"
                      style={{ color: "var(--teal)", fontWeight: "800" }}
                    />
                  </h3>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "var(--txt3)",
                      margin: "4px 0 0",
                    }}
                  >
                    {
                      "استعرض فيديوهات ومحاضرات الكورس، أضف أو افصل محاضرات، وعدّل بيانات الكورس بسهولة"
                    }
                  </p>
                </div>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      closeEditCourseModal();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--txt2)",
                    cursor: "pointer",
                    fontSize: "1.3rem",
                  }}
                >
                  {"✕"}
                </button>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  borderBottom: "1px solid var(--border2)",
                  marginBottom: "16px",
                  paddingBottom: "6px",
                }}
              >
                <button
                  type="button"
                  id="course-tab-btn-videos"
                  className="course-modal-tab-btn active"
                  onClick={function (event) {
                    const result = function (event) {
                      switchCourseModalTab("videos");
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    background: "rgba(46,196,182,0.15)",
                    color: "var(--teal)",
                    border: "1px solid rgba(46,196,182,0.3)",
                    padding: "8px 18px",
                    borderRadius: "8px",
                    fontFamily: "inherit",
                    fontWeight: "700",
                    fontSize: "13px",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <i className="ti ti-video" />
                  {" فيديوهات ومحاضرات الكورس ("}
                  <span id="edit-course-videos-badge">{"0"}</span>
                  {")\n                            "}
                </button>
                <button
                  type="button"
                  id="course-tab-btn-details"
                  className="course-modal-tab-btn"
                  onClick={function (event) {
                    const result = function (event) {
                      switchCourseModalTab("details");
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    background: "transparent",
                    color: "var(--txt2)",
                    border: "1px solid transparent",
                    padding: "8px 18px",
                    borderRadius: "8px",
                    fontFamily: "inherit",
                    fontWeight: "700",
                    fontSize: "13px",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <i className="ti ti-settings" />
                  {" بيانات وتفاصيل الكورس\n                            "}
                </button>
              </div>
              <div id="course-tab-content-videos">
                <div
                  style={{
                    background: "var(--bg3)",
                    border: "1px solid var(--border2)",
                    borderRadius: "10px",
                    padding: "12px 16px",
                    marginBottom: "14px",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <label
                    style={{
                      fontSize: "12px",
                      fontWeight: "700",
                      color: "var(--txt)",
                      margin: "0",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <i
                      className="ti ti-circle-plus"
                      style={{ color: "var(--teal)", fontSize: "1.1rem" }}
                    />
                    {
                      " ضم محاضرة لهذا الكورس:\n                                "
                    }
                  </label>
                  <select
                    id="link-video-to-course-select"
                    style={{
                      flex: "1",
                      minWidth: "240px",
                      padding: "8px 12px",
                      borderRadius: "8px",
                      border: "1px solid var(--border2)",
                      background: "var(--bg2)",
                      color: "var(--txt)",
                      fontFamily: "inherit",
                      fontSize: "12px",
                    }}
                  >
                    <option value="">
                      {"-- اختر محاضرة لضمها لهذا الكورس --"}
                    </option>
                  </select>
                  <button
                    type="button"
                    onClick={function (event) {
                      const result = function (event) {
                        handleLinkVideoToCourse();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="topbar-btn"
                    style={{
                      background: "var(--teal)",
                      color: "#fff",
                      fontWeight: "700",
                      border: "none",
                      padding: "8px 16px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <i className="ti ti-link" />
                    {" ضم للكورس\n                                "}
                  </button>
                </div>
                <div
                  id="edit-course-videos-container"
                  style={{ maxHeight: "380px", overflowY: "auto" }}
                >
                  <div
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      color: "var(--txt3)",
                    }}
                  >
                    <i
                      className="ti ti-loader ti-spin"
                      style={{
                        fontSize: "2rem",
                        display: "block",
                        marginBottom: "8px",
                      }}
                    />
                    {
                      "\n                                    جاري تحميل فيديوهات الكورس...\n                                "
                    }
                  </div>
                </div>
              </div>
              <div id="course-tab-content-details" style={{ display: "none" }}>
                <form
                  onSubmit={function (event) {
                    const result = function (event) {
                      handleSaveEditCourse(event);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <input type="hidden" id="edit-course-id" />
                  <div
                    className="form-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "14px",
                      marginBottom: "14px",
                    }}
                  >
                    <div className="form-field">
                      <label>{"عنوان الكورس *"}</label>
                      <input
                        type="text"
                        id="edit-course-title"
                        required={true}
                      />
                    </div>
                    <div className="form-field">
                      <label>{"السعر (جنيه - 0 تعني مجاني)"}</label>
                      <input
                        type="number"
                        id="edit-course-price"
                        min="0"
                        placeholder="0"
                      />
                    </div>
                  </div>
                  <div
                    className="form-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr",
                      gap: "14px",
                      marginBottom: "14px",
                    }}
                  >
                    <div className="form-field">
                      <label>{"المعلم المسؤول"}</label>
                      <select id="edit-course-teacher-select">
                        <option value="">{"-- اختر معلماً --"}</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-field" style={{ marginBottom: "14px" }}>
                    <label>{"وصف الكورس"}</label>
                    <textarea
                      id="edit-course-desc"
                      rows="3"
                      style={{
                        width: "100%",
                        padding: "10px",
                        borderRadius: "8px",
                        border: "1px solid var(--border2)",
                        background: "var(--bg3)",
                        color: "var(--txt)",
                        fontFamily: "inherit",
                        fontSize: "13px",
                        resize: "vertical",
                      }}
                    />
                  </div>
                  <div className="form-field" style={{ marginBottom: "14px" }}>
                    <label>
                      {"صورة الغلاف (اختياري - اتركه للإبقاء على الحالية)"}
                    </label>
                    <input
                      type="file"
                      id="edit-course-image"
                      accept="image/*"
                    />
                  </div>
                  <div
                    className="form-field"
                    style={{
                      marginBottom: "20px",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <label
                      className="grade-pill"
                      style={{
                        height: "fit-content",
                        padding: "10px 14px",
                        margin: "0",
                      }}
                    >
                      <input type="checkbox" id="edit-course-hidden" />
                      <span className="dot" />
                      {
                        " إخفاء الكورس عن الطلاب\n                                    "
                      }
                    </label>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      justifyContent: "flex-end",
                    }}
                  >
                    <button
                      type="submit"
                      className="edge-button edge-button--primary btn-primary"
                      style={{ padding: "10px 24px", fontWeight: "700" }}
                    >
                      <i className="ti ti-check" />
                      {" حفظ تعديلات الكورس"}
                    </button>
                    <button
                      type="button"
                      className="edge-button edge-button--secondary btn-ghost"
                      onClick={function (event) {
                        const result = function (event) {
                          closeEditCourseModal();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      {"إغلاق"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="modal-bg" id="editVideoModal">
            <div
              className="modal-box edit-video-dialog"
              style={{
                maxWidth: "780px",
                textAlign: "right",
                padding: "0",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "20px 24px",
                  background: "linear-gradient(135deg,#172a4d,#202d51)",
                  borderBottom: "1px solid var(--border2)",
                }}
              >
                <div>
                  <h3 style={{ margin: "0" }}>{"📝 تعديل بيانات المحاضرة"}</h3>
                  <p
                    style={{
                      margin: "5px 0 0",
                      color: "#b9c7e5",
                      fontSize: "12px",
                    }}
                  >
                    {"عدّل البيانات ثم احفظ التغييرات"}
                  </p>
                </div>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      closeEditModal();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    background: "rgba(255,255,255,.1)",
                    border: "1px solid rgba(255,255,255,.18)",
                    width: "34px",
                    height: "34px",
                    borderRadius: "9px",
                    color: "#fff",
                    cursor: "pointer",
                    fontSize: "1.2rem",
                  }}
                >
                  {"✕"}
                </button>
              </div>
              <form
                onSubmit={function (event) {
                  const result = function (event) {
                    handleSaveEditVideo(event);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                style={{
                  padding: "22px 24px",
                  maxHeight: "72vh",
                  overflowY: "auto",
                }}
              >
                <input type="hidden" id="edit-video-id" />
                <div className="edit-section-title">
                  <i className="ti ti-file-text" />
                  {" البيانات الأساسية"}
                </div>
                <div className="form-field" style={{ marginBottom: "15px" }}>
                  <label>{"عنوان المحاضرة *"}</label>
                  <input type="text" id="edit-video-title" required={true} />
                </div>
                <div className="edit-video-grid">
                  <div className="form-field">
                    <label>{"السعر (جنيه) *"}</label>
                    <input
                      type="number"
                      id="edit-video-price"
                      required={true}
                      min="0"
                    />
                  </div>
                  <div className="form-field">
                    <label>{"يُفتح بعد كم يوم من شراء الكورس؟"}</label>
                    <input
                      type="number"
                      id="edit-video-release-days"
                      placeholder="0"
                      min="0"
                      defaultValue="0"
                    />
                  </div>
                </div>
                <div className="form-field" style={{ marginTop: "15px" }}>
                  <label>{"الكورس التابع له (اختياري)"}</label>
                  <select id="edit-video-course-select">
                    <option value="">
                      {"-- بدون كورس (محاضرة منفردة) --"}
                    </option>
                  </select>
                </div>
                <div className="edit-section-title">
                  <i className="ti ti-player-play" />
                  {" روابط ومحتوى المحاضرة"}
                </div>
                <div className="form-field" style={{ marginBottom: "15px" }}>
                  <label>{"رابط الفيديو الخارجي"}</label>
                  <input type="text" id="edit-video-link" />
                </div>
                <div className="form-field" style={{ marginBottom: "20px" }}>
                  <label>{"رابط امتحان المحاضرة (اختياري)"}</label>
                  <input
                    type="text"
                    id="edit-video-exam-link"
                    placeholder="مثال: رابط Google Form أو Quiz"
                  />
                </div>
                <div className="edit-section-title">
                  <i className="ti ti-device-gamepad" />
                  {" أسئلة تحدي Play & Study"}
                </div>
                <div
                  style={{
                    marginBottom: "16px",
                    padding: "14px",
                    border: "1px solid var(--border2)",
                    borderRadius: "12px",
                    background: "var(--bg3)",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 12px",
                      color: "var(--txt2)",
                      fontSize: "12px",
                      lineHeight: "1.8",
                    }}
                  >
                    {
                      "\n                                    ارفع أسئلة مرتبطة بهذه المحاضرة. لازم يكون ملف PDF نصياً وفيه 5 أسئلة اختيار من متعدد على الأقل، مع سطر «الإجابة: ب» لكل سؤال، أو ارفع ملف إجابات منفصلاً بنفس ترتيب الأسئلة. مش هيتعرض للطلاب غير نص السؤال والاختيارات.\n                                "
                    }
                  </p>
                  <details
                    style={{
                      marginBottom: "12px",
                      color: "var(--txt3)",
                      fontSize: "11px",
                    }}
                  >
                    <summary style={{ cursor: "pointer", fontWeight: "800" }}>
                      {"شوف مثال تنسيق الأسئلة المدعوم"}
                    </summary>
                    <pre
                      style={{
                        whiteSpace: "pre-wrap",
                        direction: "rtl",
                        fontFamily: "inherit",
                        background: "var(--bg2)",
                        border: "1px solid var(--border2)",
                        borderRadius: "8px",
                        padding: "10px",
                        lineHeight: "1.7",
                      }}
                    >
                      {
                        "1. ما الإجابة الصحيحة؟\nأ) الاختيار الأول\nب) الاختيار الثاني\nج) الاختيار الثالث\nد) الاختيار الرابع\nالإجابة: ب"
                      }
                    </pre>
                  </details>
                  <div
                    className="edit-video-grid"
                    style={{ marginBottom: "12px" }}
                  >
                    <div className="form-field">
                      <label>{"ملف أسئلة المحاضرة (PDF)"}</label>
                      <input
                        type="file"
                        id="edit-video-quiz-questions-pdf"
                        accept="application/pdf,.pdf"
                      />
                    </div>
                    <div className="form-field">
                      <label>{"مفتاح الإجابات (اختياري PDF)"}</label>
                      <input
                        type="file"
                        id="edit-video-quiz-answers-pdf"
                        accept="application/pdf,.pdf"
                      />
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "10px",
                      flexWrap: "wrap",
                    }}
                  >
                    <small
                      id="edit-video-quiz-status"
                      style={{ color: "var(--txt3)" }}
                    >
                      {"جاري التحقق من بنك الأسئلة..."}
                    </small>
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      <button
                        type="button"
                        id="edit-video-quiz-delete"
                        onClick={function (event) {
                          const result = function (event) {
                            deletePlayStudyQuestions();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                        className="edge-button edge-button--secondary btn-ghost"
                        style={{ display: "none" }}
                      >
                        {"حذف بنك الأسئلة"}
                      </button>
                      <button
                        type="button"
                        id="edit-video-quiz-upload"
                        onClick={function (event) {
                          const result = function (event) {
                            uploadPlayStudyQuestions();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                        className="edge-button edge-button--primary btn-primary"
                      >
                        <i className="ti ti-upload" />
                        {" رفع وربط الأسئلة"}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="edit-section-title">
                  <i className="ti ti-calendar-event" />
                  {" الإتاحة والامتحانات"}
                </div>
                <div className="form-field" style={{ marginBottom: "15px" }}>
                  <label style={{ color: "var(--accent)", fontWeight: "700" }}>
                    <i className="ti ti-lock" />
                    {" الامتحان القبلي المطلوب لفتح المحاضرة (50% كحد أدنى)"}
                  </label>
                  <select
                    id="edit-video-required-exam"
                    style={{
                      background: "var(--bg2)",
                      borderColor: "var(--accent)",
                    }}
                  >
                    <option value="">
                      {"-- بدون امتحان قبلي (المحاضرة تفتح مباشرة) --"}
                    </option>
                  </select>
                </div>
                <div
                  className="edit-video-grid"
                  style={{ marginBottom: "15px" }}
                >
                  <div className="form-field">
                    <label>{"تاريخ بداية العرض"}</label>
                    <input type="datetime-local" id="edit-video-start-date" />
                  </div>
                  <div className="form-field">
                    <label>{"تاريخ نهاية العرض"}</label>
                    <input type="datetime-local" id="edit-video-end-date" />
                  </div>
                </div>
                <div
                  className="form-field"
                  style={{
                    marginBottom: "20px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <label
                    className="grade-pill"
                    style={{
                      height: "fit-content",
                      padding: "10px 14px",
                      margin: "0",
                    }}
                  >
                    <input type="checkbox" id="edit-video-hidden" />
                    <span className="dot" />
                    {
                      " إخفاء المحاضرة عن الطلاب\n                                "
                    }
                  </label>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    justifyContent: "flex-end",
                    borderTop: "1px solid var(--border)",
                    paddingTop: "18px",
                  }}
                >
                  <button
                    type="submit"
                    className="edge-button edge-button--primary btn-primary"
                  >
                    {"حفظ التغييرات"}
                  </button>
                  <button
                    type="button"
                    className="edge-button edge-button--secondary btn-ghost"
                    onClick={function (event) {
                      const result = function (event) {
                        closeEditModal();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    {"إلغاء"}
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="modal-bg" id="editTeacherModal">
            <div className="modal-box" style={{ textAlign: "right" }}>
              <div
                className="edit-teacher-header"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "30px",
                  borderBottom: "1px solid var(--border2)",
                  paddingBottom: "20px",
                }}
              >
                <div
                  className="edit-teacher-header-content"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                  }}
                >
                  <button
                    className="edit-teacher-back"
                    type="button"
                    onClick={function (event) {
                      const result = function (event) {
                        closeEditTeacherModal();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    style={{
                      background: "var(--bg3)",
                      border: "1px solid var(--border2)",
                      color: "var(--txt)",
                      padding: "10px 20px",
                      borderRadius: "8px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontFamily: "inherit",
                      fontWeight: "700",
                      transition: "background 0.2s",
                    }}
                  >
                    <i
                      className="ti ti-arrow-right"
                      style={{ fontSize: "1.15rem" }}
                    />
                    {" رجوع للوحة التحكم\n                    "}
                  </button>
                  <h2
                    className="edit-teacher-heading"
                    id="editTeacherModalTitle"
                    style={{
                      margin: "0",
                      fontSize: "1.6rem",
                      fontWeight: "800",
                      color: "var(--accent)",
                    }}
                  >
                    {"📝 تعديل ملف المدرس"}
                  </h2>
                </div>
              </div>
              <form
                onSubmit={function (event) {
                  const result = function (event) {
                    handleSaveEditTeacher(event);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <input type="hidden" id="edit-teacher-id" />
                <div
                  className="edit-teacher-grid"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "24px",
                    marginBottom: "24px",
                  }}
                >
                  <div className="form-field">
                    <label
                      style={{
                        fontWeight: "700",
                        color: "var(--txt2)",
                        marginBottom: "8px",
                        display: "block",
                      }}
                    >
                      {"اسم المعلم *"}
                    </label>
                    <input
                      type="text"
                      id="edit-teacher-name"
                      required={true}
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "8px",
                        border: "1px solid var(--border2)",
                        background: "var(--bg3)",
                        color: "var(--txt)",
                      }}
                    />
                  </div>
                  <div className="form-field">
                    <label
                      style={{
                        fontWeight: "700",
                        color: "var(--txt2)",
                        marginBottom: "8px",
                        display: "block",
                      }}
                    >
                      {"المواد الدراسية *"}
                    </label>
                    <div id="editTeacherSchoolSubjects">
                      <div
                        className="grades-grid edit-teacher-subjects"
                        id="edit-teacher-subjects-pills"
                        style={{
                          gridTemplateColumns: "repeat(2, minmax(130px, 1fr))",
                        }}
                      >
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="اللغة العربية"
                          />
                          <span className="dot" />
                          {" اللغة العربية"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="اللغة الإنجليزية"
                          />
                          <span className="dot" />
                          {" اللغة الإنجليزية"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="الرياضيات"
                          />
                          <span className="dot" />
                          {" الرياضيات"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="العلوم"
                          />
                          <span className="dot" />
                          {" العلوم"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="الفيزياء"
                          />
                          <span className="dot" />
                          {" الفيزياء"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="الكيمياء"
                          />
                          <span className="dot" />
                          {" الكيمياء"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="الأحياء"
                          />
                          <span className="dot" />
                          {" الأحياء"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="الجيولوجيا"
                          />
                          <span className="dot" />
                          {" الجيولوجيا"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="التاريخ"
                          />
                          <span className="dot" />
                          {" التاريخ"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="الجغرافيا"
                          />
                          <span className="dot" />
                          {" الجغرافيا"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="الفلسفة والمنطق"
                          />
                          <span className="dot" />
                          {" الفلسفة والمنطق"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="علم النفس والاجتماع"
                          />
                          <span className="dot" />
                          {" علم النفس والاجتماع"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="اللغة الفرنسية"
                          />
                          <span className="dot" />
                          {" اللغة الفرنسية"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="اللغة الألمانية"
                          />
                          <span className="dot" />
                          {" اللغة الألمانية"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="اللغة الإيطالية"
                          />
                          <span className="dot" />
                          {" اللغة الإيطالية"}
                        </label>
                        <label className="grade-pill">
                          <input
                            type="checkbox"
                            name="edit-teacher-subject-check"
                            defaultValue="البرمجة"
                          />
                          <span className="dot" />
                          {" البرمجة"}
                        </label>
                      </div>
                    </div>
                    <div
                      id="editTeacherProviderSubject"
                      style={{ display: "none" }}
                    >
                      <input
                        type="text"
                        id="edit-teacher-custom-subject"
                        maxLength="140"
                        placeholder="مثال: المحاسبة المالية، هندسة البرمجيات"
                        style={{
                          width: "100%",
                          padding: "12px",
                          borderRadius: "8px",
                          border: "1px solid var(--border2)",
                          background: "var(--bg3)",
                          color: "var(--txt)",
                        }}
                      />
                      <small
                        style={{
                          display: "block",
                          marginTop: "6px",
                          color: "var(--txt3)",
                        }}
                      >
                        {"اكتب التخصص الجامعي أو مجال الشركة كما سيظهر للطلاب."}
                      </small>
                    </div>
                  </div>
                </div>
                <div
                  className="edit-teacher-grid"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "24px",
                    marginBottom: "24px",
                  }}
                >
                  <div className="form-field">
                    <label
                      style={{
                        fontWeight: "700",
                        color: "var(--txt2)",
                        marginBottom: "8px",
                        display: "block",
                      }}
                    >
                      {"نبذة تعريفية (اختياري)"}
                    </label>
                    <input
                      type="text"
                      id="edit-teacher-bio"
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "8px",
                        border: "1px solid var(--border2)",
                        background: "var(--bg3)",
                        color: "var(--txt)",
                      }}
                    />
                  </div>
                  <div className="form-field">
                    <label
                      style={{
                        fontWeight: "700",
                        color: "var(--txt2)",
                        marginBottom: "8px",
                        display: "block",
                      }}
                    >
                      {"تغيير الصورة الشخصية (اختياري)"}
                    </label>
                    <input
                      type="file"
                      id="edit-teacher-image"
                      accept="image/*"
                      onChange={function (event) {
                        const result = function (event) {
                          previewEditTeacherImage(event);
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      style={{
                        width: "100%",
                        padding: "9px",
                        borderRadius: "8px",
                        border: "1px solid var(--border2)",
                        background: "var(--bg3)",
                        color: "var(--txt)",
                      }}
                    />
                    <img
                      id="editTeacherImagePreview"
                      alt="معاينة صورة المدرس"
                      style={{
                        display: "none",
                        width: "92px",
                        height: "92px",
                        marginTop: "10px",
                        objectFit: "cover",
                        borderRadius: "12px",
                        border: "1px solid var(--border2)",
                      }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    marginBottom: "24px",
                    padding: "18px",
                    border: "1px solid rgba(6,214,160,.35)",
                    borderRadius: "12px",
                    background: "rgba(6,214,160,.05)",
                  }}
                >
                  <div
                    style={{
                      fontWeight: "800",
                      color: "var(--teal)",
                      marginBottom: "5px",
                    }}
                  >
                    <i className="ti ti-user-shield" />
                    {" حساب مقدم الخدمة على المنصة"}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "var(--txt2)",
                      marginBottom: "14px",
                    }}
                  >
                    {
                      "حساب مستقل لمتابعة المحتوى والطلاب والامتحانات، منفصل عن حساب المساعد."
                    }
                  </div>
                  <div
                    className="edit-teacher-account-grid"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "12px",
                    }}
                  >
                    <div className="form-field">
                      <label
                        style={{
                          fontWeight: "700",
                          color: "var(--txt2)",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        {"رقم حساب المدرس"}
                      </label>
                      <input
                        type="tel"
                        id="edit-teacher-account-phone"
                        placeholder="01xxxxxxxxx"
                        style={{
                          width: "100%",
                          padding: "12px",
                          borderRadius: "8px",
                          border: "1px solid var(--border2)",
                          background: "var(--bg3)",
                          color: "var(--txt)",
                        }}
                      />
                    </div>
                    <div className="form-field">
                      <label
                        style={{
                          fontWeight: "700",
                          color: "var(--txt2)",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        {"كلمة المرور"}
                      </label>
                      <input
                        type="password"
                        id="edit-teacher-account-password"
                        placeholder="اتركها فارغة للإبقاء عليها"
                        style={{
                          width: "100%",
                          padding: "12px",
                          borderRadius: "8px",
                          border: "1px solid var(--border2)",
                          background: "var(--bg3)",
                          color: "var(--txt)",
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div
                  id="editTeacherCenterSchedule"
                  style={{
                    marginBottom: "30px",
                    borderTop: "1px solid var(--border2)",
                    paddingTop: "20px",
                  }}
                >
                  <div
                    className="edit-teacher-schedule-header"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "12px",
                    }}
                  >
                    <label
                      style={{
                        fontWeight: "800",
                        fontSize: "14px",
                        color: "var(--accent)",
                      }}
                    >
                      <i className="ti ti-calendar" />
                      {" 📅 مواعيد الحصص بالسناتر لهذا المعلم"}
                    </label>
                    <button
                      type="button"
                      onClick={function (event) {
                        const result = function (event) {
                          addScheduleRow();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      className="topbar-btn"
                      style={{
                        padding: "6px 14px",
                        fontSize: "12px",
                        background: "rgba(6, 214, 160, 0.15)",
                        color: "var(--green)",
                        border: "none",
                        fontWeight: "700",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      {
                        "\n                            ➕ إضافة ميعاد جديد بالسنتر\n                        "
                      }
                    </button>
                  </div>
                  <div
                    style={{
                      maxHeight: "250px",
                      overflowY: "auto",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                      padding: "16px",
                      background: "var(--bg3)",
                    }}
                  >
                    <div
                      id="schedule-rows-container"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    />
                  </div>
                </div>
                <div
                  id="editTeacherSchoolGrades"
                  className="form-field"
                  style={{ marginBottom: "30px" }}
                >
                  <label
                    style={{
                      fontWeight: "700",
                      fontSize: "14px",
                      color: "var(--txt2)",
                      marginBottom: "12px",
                      display: "block",
                    }}
                  >
                    {"الصفوف الدراسية التي يدرس لها المعلم *"}
                  </label>
                  <div
                    className="grades-grid"
                    id="edit-teacher-grades-pills"
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(180px, 1fr))",
                      gap: "12px",
                    }}
                  >
                    <label
                      className="grade-pill"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "12px",
                        border: "1px solid var(--border2)",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        name="edit-teacher-grades-check"
                        defaultValue="الصف الأول الإعدادي"
                      />
                      <span className="dot" />
                      {" أول إعدادي"}
                    </label>
                    <label
                      className="grade-pill"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "12px",
                        border: "1px solid var(--border2)",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        name="edit-teacher-grades-check"
                        defaultValue="الصف الثاني الإعدادي"
                      />
                      <span className="dot" />
                      {" ثاني إعدادي"}
                    </label>
                    <label
                      className="grade-pill"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "12px",
                        border: "1px solid var(--border2)",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        name="edit-teacher-grades-check"
                        defaultValue="الصف الثالث الإعدادي"
                      />
                      <span className="dot" />
                      {" ثالث إعدادي"}
                    </label>
                    <label
                      className="grade-pill"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "12px",
                        border: "1px solid var(--border2)",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        name="edit-teacher-grades-check"
                        defaultValue="الصف الأول الثانوي"
                      />
                      <span className="dot" />
                      {" أول ثانوي"}
                    </label>
                    <label
                      className="grade-pill"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "12px",
                        border: "1px solid var(--border2)",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        name="edit-teacher-grades-check"
                        defaultValue="الصف الثاني الثانوي"
                      />
                      <span className="dot" />
                      {" ثاني ثانوي"}
                    </label>
                    <label
                      className="grade-pill"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "12px",
                        border: "1px solid var(--border2)",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        name="edit-teacher-grades-check"
                        defaultValue="الصف الثالث الثانوي"
                      />
                      <span className="dot" />
                      {" ثالث ثانوي"}
                    </label>
                  </div>
                </div>
                <div
                  className="edit-teacher-actions"
                  style={{
                    display: "flex",
                    gap: "12px",
                    justifyContent: "flex-end",
                    borderTop: "1px solid var(--border2)",
                    paddingTop: "20px",
                  }}
                >
                  <button
                    type="submit"
                    className="edge-button edge-button--primary btn-primary"
                    style={{
                      padding: "12px 30px",
                      fontWeight: "700",
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                  >
                    {"💾 حفظ كافة التغييرات"}
                  </button>
                  <button
                    type="button"
                    className="edge-button edge-button--secondary btn-ghost"
                    onClick={function (event) {
                      const result = function (event) {
                        closeEditTeacherModal();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    style={{
                      padding: "12px 30px",
                      fontWeight: "700",
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                  >
                    {"إلغاء"}
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="modal-bg" id="videoWatchersModal">
            <div
              className="modal-box"
              style={{ maxWidth: "600px", textAlign: "right" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "15px",
                  borderBottom: "1px solid var(--border2)",
                  paddingBottom: "10px",
                }}
              >
                <h3 style={{ margin: "0" }}>
                  {"📊 الطلاب المشتركين في المحاضرة"}
                </h3>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      closeWatchersModal();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--txt2)",
                    cursor: "pointer",
                    fontSize: "1.2rem",
                  }}
                >
                  {"✕"}
                </button>
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--txt2)",
                  marginBottom: "15px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <span>
                  {"المحاضرة: "}
                  <strong
                    id="watcher-video-title"
                    style={{ color: "var(--accent)" }}
                  />
                </span>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      exportWatchersCSV();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  className="edge-button edge-button--primary btn-primary"
                  style={{
                    padding: "6px 14px",
                    fontSize: "11px",
                    cursor: "pointer",
                  }}
                >
                  {"\n                📥 تصدير القائمة CSV\n            "}
                </button>
              </div>
              <div
                className="table-toolbar"
                style={{
                  padding: "0",
                  marginBottom: "12px",
                  borderBottom: "none",
                }}
              >
                <div className="search-wrapper" style={{ width: "100%" }}>
                  <i
                    className="ti ti-search"
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--txt3)",
                    }}
                  />
                  <input
                    type="text"
                    className="search-input"
                    id="watcher-search-input"
                    placeholder="ابحث باسم الطالب أو رقم الهاتف..."
                    onInput={function (event) {
                      const result = function (event) {
                        filterWatchersTable();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    style={{ paddingRight: "36px", width: "100%" }}
                  />
                </div>
              </div>
              <div
                style={{
                  maxHeight: "300px",
                  overflowY: "auto",
                  border: "1px solid var(--border)",
                  borderRadius: "10px",
                }}
              >
                <table style={{ minWidth: "100% !important" }}>
                  <thead>
                    <tr>
                      <th style={{ padding: "10px", fontSize: "11px" }}>
                        {"اسم الطالب"}
                      </th>
                      <th style={{ padding: "10px", fontSize: "11px" }}>
                        {"رقم الهاتف"}
                      </th>
                      <th style={{ padding: "10px", fontSize: "11px" }}>
                        {"الصف الدراسي"}
                      </th>
                      <th style={{ padding: "10px", fontSize: "11px" }}>
                        {"المحافظة"}
                      </th>
                    </tr>
                  </thead>
                  <tbody id="video-watchers-table">
                    <tr>
                      <td
                        colSpan="4"
                        style={{
                          textAlign: "center",
                          padding: "20px",
                          color: "var(--txt3)",
                        }}
                      >
                        {"جاري التحميل..."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="modal-bg" id="videoQuestionsModal">
            <div
              className="modal-box"
              style={{ maxWidth: "800px", textAlign: "right" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "15px",
                  borderBottom: "1px solid var(--border2)",
                  paddingBottom: "10px",
                }}
              >
                <h3 style={{ margin: "0" }}>
                  <i className="ti ti-messages" />
                  {" أسئلة الطلاب للمحاضرة"}
                </h3>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      closeVideoQuestionsModal();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--txt2)",
                    cursor: "pointer",
                    fontSize: "1.2rem",
                  }}
                >
                  {"✕"}
                </button>
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--txt2)",
                  marginBottom: "15px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <span>
                  {"المحاضرة: "}
                  <strong
                    id="question-video-title"
                    style={{ color: "var(--accent)" }}
                  />
                </span>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      fetchVideoQuestions(currentQuestionVideoId);
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  className="edge-button edge-button--primary btn-primary"
                  style={{
                    padding: "6px 14px",
                    fontSize: "11px",
                    cursor: "pointer",
                  }}
                >
                  <i className="ti ti-refresh" />
                  {" تحديث\n            "}
                </button>
              </div>
              <div
                style={{
                  maxHeight: "400px",
                  overflowY: "auto",
                  border: "1px solid var(--border)",
                  borderRadius: "10px",
                }}
              >
                <table style={{ minWidth: "100% !important" }}>
                  <thead>
                    <tr>
                      <th style={{ padding: "10px", fontSize: "11px" }}>
                        {"الطالب"}
                      </th>
                      <th
                        style={{
                          padding: "10px",
                          fontSize: "11px",
                          width: "50%",
                        }}
                      >
                        {"السؤال"}
                      </th>
                      <th style={{ padding: "10px", fontSize: "11px" }}>
                        {"الوقت"}
                      </th>
                      <th style={{ padding: "10px", fontSize: "11px" }}>
                        {"إجراءات"}
                      </th>
                    </tr>
                  </thead>
                  <tbody id="video-questions-modal-table">
                    <tr>
                      <td
                        colSpan="4"
                        style={{
                          textAlign: "center",
                          padding: "20px",
                          color: "var(--txt3)",
                        }}
                      >
                        {"جاري التحميل..."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div id="section-add-exam" className="section">
            <div className="form-card">
              <div className="form-header">
                <h3>
                  <i className="ti ti-clipboard-plus" />
                  {" إنشاء امتحان جديد"}
                </h3>
                <p>{"أضف امتحاناً مع أسئلة اختيار متعدد أو صح وخطأ"}</p>
              </div>
              <div className="form-body">
                <div className="form-field">
                  <label>{"عنوان الامتحان *"}</label>
                  <input
                    type="text"
                    id="exam-title"
                    placeholder="مثال: امتحان الفيزياء - الباب الأول"
                    required={true}
                  />
                </div>
                <div className="form-field">
                  <label>{"وصف الامتحان"}</label>
                  <input
                    type="text"
                    id="exam-desc"
                    placeholder="وصف مختصر (اختياري)"
                  />
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>{"المعلم *"}</label>
                    <select
                      id="exam-teacher-select"
                      onChange={function (event) {
                        const result = function (event) {
                          onExamTeacherChange();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <option value="">{"-- اختر المعلم --"}</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>{"المدة (دقيقة)"}</label>
                    <input
                      type="number"
                      id="exam-duration"
                      defaultValue="30"
                      min="5"
                      max="180"
                    />
                  </div>
                </div>
                <div
                  className="form-row"
                  style={{
                    marginTop: "15px",
                    background: "rgba(22, 160, 133, 0.05)",
                    padding: "15px",
                    borderRadius: "8px",
                    border: "1px dashed var(--teal)",
                  }}
                >
                  <div className="form-field">
                    <label style={{ color: "var(--teal)", fontWeight: "700" }}>
                      <i className="ti ti-arrows-shuffle" />
                      {" تفعيل بنك الأسئلة العشوائي"}
                    </label>
                    <select
                      id="exam-random-enable"
                      onChange={function (event) {
                        const result = function (event) {
                          document.getElementById(
                            "exam-random-count-field",
                          ).style.display =
                            this.value === "true" ? "block" : "none";
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <option value="false">
                        {"تعطيل (يظهر كل الامتحان لكل الطلاب)"}
                      </option>
                      <option value="true">
                        {"تفعيل (يظهر عدد عشوائي من الأسئلة لكل طالب)"}
                      </option>
                    </select>
                  </div>
                  <div
                    className="form-field"
                    id="exam-random-count-field"
                    style={{ display: "none" }}
                  >
                    <label style={{ color: "var(--teal)", fontWeight: "700" }}>
                      {"عدد الأسئلة العشوائية المخصصة لكل طالب"}
                    </label>
                    <input
                      type="number"
                      id="exam-random-count"
                      defaultValue="10"
                      min="1"
                      max="500"
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label id="exam-grades-label">{"الصفوف الدراسية *"}</label>
                  <div className="grades-grid" id="exam-grades-pills">
                    <label className="grade-pill">
                      <input
                        type="checkbox"
                        name="exam-grades-check"
                        defaultValue="الصف الأول الإعدادي"
                      />
                      <span className="dot" />
                      {"1 إعدادي"}
                    </label>
                    <label className="grade-pill">
                      <input
                        type="checkbox"
                        name="exam-grades-check"
                        defaultValue="الصف الثاني الإعدادي"
                      />
                      <span className="dot" />
                      {"2 إعدادي"}
                    </label>
                    <label className="grade-pill">
                      <input
                        type="checkbox"
                        name="exam-grades-check"
                        defaultValue="الصف الثالث الإعدادي"
                      />
                      <span className="dot" />
                      {"3 إعدادي"}
                    </label>
                    <label className="grade-pill">
                      <input
                        type="checkbox"
                        name="exam-grades-check"
                        defaultValue="الصف الأول الثانوي"
                      />
                      <span className="dot" />
                      {"1 ثانوي"}
                    </label>
                    <label className="grade-pill">
                      <input
                        type="checkbox"
                        name="exam-grades-check"
                        defaultValue="الصف الثاني الثانوي"
                      />
                      <span className="dot" />
                      {"2 ثانوي"}
                    </label>
                    <label className="grade-pill">
                      <input
                        type="checkbox"
                        name="exam-grades-check"
                        defaultValue="الصف الثالث الثانوي"
                      />
                      <span className="dot" />
                      {"3 ثانوي"}
                    </label>
                    <label className="grade-pill">
                      <input
                        type="checkbox"
                        name="exam-grades-check"
                        defaultValue="طالب جامعي"
                      />
                      <span className="dot" />
                      {"طلاب الجامعات"}
                    </label>
                  </div>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "12px",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <label style={{ fontSize: "14px", fontWeight: "700" }}>
                      {"الأسئلة"}
                    </label>
                    <div
                      style={{
                        display: "flex",
                        gap: "6px",
                        flexWrap: "wrap",
                      }}
                    >
                      <button
                        type="button"
                        className="edge-button edge-button--secondary btn-ghost"
                        onClick={function (event) {
                          const result = function (event) {
                            addQuestion("mcq");
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                        style={{ padding: "6px 12px", fontSize: "11px" }}
                      >
                        <i className="ti ti-list-check" />
                        {
                          " اختيار متعدد\n                                        "
                        }
                      </button>
                      <button
                        type="button"
                        className="edge-button edge-button--secondary btn-ghost"
                        onClick={function (event) {
                          const result = function (event) {
                            addQuestion("truefalse");
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                        style={{ padding: "6px 12px", fontSize: "11px" }}
                      >
                        <i className="ti ti-check-box" />
                        {" صح / خطأ\n                                        "}
                      </button>
                      <button
                        type="button"
                        className="edge-button edge-button--secondary btn-ghost"
                        onClick={function (event) {
                          const result = function (event) {
                            addQuestion("essay");
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                        style={{ padding: "6px 12px", fontSize: "11px" }}
                      >
                        <i className="ti ti-message-2" />
                        {
                          " سؤال مقالي\n                                        "
                        }
                      </button>
                    </div>
                  </div>
                  <div
                    style={{
                      marginBottom: "15px",
                      border: "1px dashed var(--border2)",
                      padding: "15px",
                      borderRadius: "12px",
                      background: "rgba(0,0,0,0.2)",
                    }}
                  >
                    <h4
                      style={{
                        marginBottom: "12px",
                        fontSize: "14px",
                        color: "var(--txt)",
                      }}
                    >
                      {
                        "طريقة الاستخراج السريع للأسئلة (توليد بالذكاء الاصطناعي):"
                      }
                    </h4>
                    <div
                      style={{
                        display: "flex",
                        gap: "15px",
                        marginBottom: "15px",
                      }}
                    >
                      <label
                        style={{
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                          fontSize: "13px",
                          color: "var(--txt)",
                        }}
                      >
                        <input
                          type="radio"
                          name="exam-import-mode"
                          defaultValue="text"
                          defaultChecked={true}
                          onChange={function (event) {
                            const result = function (event) {
                              toggleExamImportMode(this.value);
                            }.call(event.currentTarget, event);
                            if (result === false) event.preventDefault();
                          }}
                        />
                        {
                          " إدخال نص مباشر (أسرع)\n                                        "
                        }
                      </label>
                      <label
                        style={{
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                          fontSize: "13px",
                          color: "var(--txt)",
                        }}
                      >
                        <input
                          type="radio"
                          name="exam-import-mode"
                          defaultValue="file"
                          onChange={function (event) {
                            const result = function (event) {
                              toggleExamImportMode(this.value);
                            }.call(event.currentTarget, event);
                            if (result === false) event.preventDefault();
                          }}
                        />
                        {
                          " استخراج من ملف (PDF/Word)\n                                        "
                        }
                      </label>
                    </div>
                    <div id="exam-import-text-mode">
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "15px",
                        }}
                      >
                        <div>
                          <label
                            style={{
                              fontSize: "12px",
                              color: "var(--txt2)",
                              marginBottom: "5px",
                              display: "block",
                            }}
                          >
                            {"نص الأسئلة *"}
                          </label>
                          <textarea
                            id="exam-text-input"
                            placeholder="انسخ الأسئلة والصقها هنا..."
                            style={{
                              width: "100%",
                              height: "120px",
                              fontFamily: "inherit",
                              padding: "10px",
                              borderRadius: "8px",
                              border: "1px solid var(--border)",
                              background: "var(--bg2)",
                              color: "var(--txt)",
                              fontSize: "12px",
                              resize: "none",
                              outline: "none",
                            }}
                          />
                        </div>
                        <div>
                          <label
                            style={{
                              fontSize: "12px",
                              color: "var(--txt2)",
                              marginBottom: "5px",
                              display: "block",
                            }}
                          >
                            {"نص الإجابات (اختياري)"}
                          </label>
                          <textarea
                            id="exam-answers-text-input"
                            placeholder="انسخ الإجابات والصقها هنا لتصحيحها تلقائياً..."
                            style={{
                              width: "100%",
                              height: "120px",
                              fontFamily: "inherit",
                              padding: "10px",
                              borderRadius: "8px",
                              border: "1px solid var(--border)",
                              background: "var(--bg2)",
                              color: "var(--txt)",
                              fontSize: "12px",
                              resize: "none",
                              outline: "none",
                            }}
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        className="edge-button edge-button--primary btn-primary"
                        onClick={function (event) {
                          const result = function (event) {
                            triggerSmartImportFromText();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                        style={{
                          marginTop: "10px",
                          width: "100%",
                          padding: "10px",
                          background: "var(--blue)",
                          color: "white",
                          border: "none",
                          cursor: "pointer",
                          fontWeight: "700",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <i className="ti ti-wand" />
                        {
                          " استخراج وتوليد الأسئلة من النص\n                                        "
                        }
                      </button>
                    </div>
                    <div id="exam-import-file-mode" style={{ display: "none" }}>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          flexWrap: "wrap",
                          marginBottom: "10px",
                        }}
                      >
                        <button
                          type="button"
                          className="edge-button edge-button--primary btn-primary"
                          onClick={function (event) {
                            const result = function (event) {
                              document
                                .getElementById("exam-file-input")
                                .click();
                            }.call(event.currentTarget, event);
                            if (result === false) event.preventDefault();
                          }}
                          style={{
                            padding: "8px 12px",
                            fontSize: "12px",
                            background: "var(--teal)",
                            color: "white",
                            border: "none",
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            flex: "1",
                            justifyContent: "center",
                          }}
                        >
                          <i className="ti ti-file" />{" "}
                          <span id="exam-file-label">
                            {"اختر ملف الأسئلة *"}
                          </span>
                        </button>
                        <input
                          type="file"
                          id="exam-file-input"
                          style={{ display: "none" }}
                          accept=".pdf,.docx"
                          onChange={function (event) {
                            const result = function (event) {
                              onExamFileSelected(event);
                            }.call(event.currentTarget, event);
                            if (result === false) event.preventDefault();
                          }}
                        />
                        <button
                          type="button"
                          className="edge-button edge-button--primary btn-primary"
                          onClick={function (event) {
                            const result = function (event) {
                              document
                                .getElementById("exam-answers-input")
                                .click();
                            }.call(event.currentTarget, event);
                            if (result === false) event.preventDefault();
                          }}
                          style={{
                            padding: "8px 12px",
                            fontSize: "12px",
                            background: "var(--gold)",
                            color: "#000",
                            border: "none",
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            flex: "1",
                            justifyContent: "center",
                          }}
                        >
                          <i className="ti ti-key" />{" "}
                          <span id="exam-answers-label">
                            {"اختر ملف الإجابات (اختياري)"}
                          </span>
                        </button>
                        <input
                          type="file"
                          id="exam-answers-input"
                          style={{ display: "none" }}
                          accept=".pdf,.docx"
                          onChange={function (event) {
                            const result = function (event) {
                              onAnswersFileSelected(event);
                            }.call(event.currentTarget, event);
                            if (result === false) event.preventDefault();
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        className="edge-button edge-button--primary btn-primary"
                        onClick={function (event) {
                          const result = function (event) {
                            triggerSmartImport();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                        style={{
                          width: "100%",
                          padding: "10px",
                          background: "var(--blue)",
                          color: "white",
                          border: "none",
                          cursor: "pointer",
                          fontWeight: "700",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <i className="ti ti-wand" />
                        {
                          " استخراج وتوليد الأسئلة من الملف\n                                        "
                        }
                      </button>
                    </div>
                  </div>
                  <div
                    id="exam-questions-container"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      maxHeight: "400px",
                      overflowY: "auto",
                      padding: "5px",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      background: "rgba(0,0,0,0.1)",
                    }}
                  >
                    <p
                      style={{
                        color: "var(--txt3)",
                        fontSize: "13px",
                        textAlign: "center",
                        padding: "20px",
                      }}
                    >
                      {
                        '\n                                        اضغط "اختيار متعدد" أو "صح / خطأ" أو "سؤال مقالي" أو "استخراج من ملف" للبدء\n                                    '
                      }
                    </p>
                  </div>
                </div>
                <div
                  style={{
                    marginTop: "16px",
                    padding: "12px",
                    background: "var(--bg3)",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "var(--txt2)" }}>
                    {"عدد الأسئلة: "}
                    <strong id="exam-q-count">{"0"}</strong>
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--txt2)" }}>
                    {"الدرجة الكلية: "}
                    <strong id="exam-total-marks">{"0"}</strong>
                  </span>
                </div>
              </div>
              <div className="form-footer">
                <button
                  className="edge-button edge-button--primary btn-primary"
                  onClick={function (event) {
                    const result = function (event) {
                      handleCreateExam();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-check" />
                  {" حفظ الامتحان\n                            "}
                </button>
                <button
                  className="edge-button edge-button--secondary btn-ghost"
                  onClick={function (event) {
                    const result = function (event) {
                      clearExamForm();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  {"مسح"}
                </button>
              </div>
            </div>
          </div>
          <div id="section-manage-exams" className="section">
            <div
              style={{
                display: "flex",
                gap: "10px",
                marginBottom: "16px",
                borderBottom: "1px solid var(--border)",
                paddingBottom: "12px",
                flexWrap: "wrap",
              }}
            >
              <button
                id="tab-btn-exams-list"
                className="edge-button edge-button--secondary edge-button--selected btn-ghost active"
                onClick={function (event) {
                  const result = function (event) {
                    switchExamManageTab("list");
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  fontWeight: "700",
                  padding: "9px 18px",
                  fontSize: "13px",
                }}
              >
                <i className="ti ti-clipboard-list" />
                {" الامتحانات المضافة\n                            "}
                <span
                  className="badge"
                  id="exams-tab-badge"
                  style={{
                    background: "rgba(0,0,0,0.15)",
                    color: "#000",
                    padding: "2px 7px",
                    borderRadius: "6px",
                    fontSize: "11px",
                    fontWeight: "800",
                  }}
                >
                  {"0"}
                </span>
              </button>
              <button
                id="tab-btn-exams-results"
                className="edge-button edge-button--secondary btn-ghost"
                onClick={function (event) {
                  const result = function (event) {
                    switchExamManageTab("results");
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  fontWeight: "700",
                  padding: "9px 18px",
                  fontSize: "13px",
                }}
              >
                <i className="ti ti-chart-bar" />
                {" لوحة نتائج الامتحانات\n                        "}
              </button>
            </div>
            <div className="table-card" id="card-exams-list">
              <div className="table-header">
                <div>
                  <h3>{"الامتحانات المضافة"}</h3>
                  <p id="exams-count-label">{"جاري التحميل..."}</p>
                </div>
                <button
                  className="topbar-btn"
                  onClick={function (event) {
                    const result = function (event) {
                      loadExamsAdmin();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-refresh" />
                  {" تحديث\n                            "}
                </button>
              </div>
              <div
                className="table-toolbar"
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  padding: "12px 20px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <div
                  className="search-wrapper"
                  style={{ flex: "1", minWidth: "200px" }}
                >
                  <i
                    className="ti ti-search"
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--txt3)",
                    }}
                  />
                  <input
                    type="text"
                    className="search-input"
                    id="admin-exams-search"
                    placeholder="ابحث باسم الامتحان أو المادة أو المعلم..."
                    onInput={function (event) {
                      const result = function (event) {
                        renderAdminExamsList();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    style={{ paddingRight: "36px", width: "100%" }}
                  />
                </div>
                <select
                  className="filter-select"
                  id="admin-exams-grade-filter"
                  onChange={function (event) {
                    const result = function (event) {
                      renderAdminExamsList();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{ minWidth: "160px" }}
                >
                  <option value="">{"كل الصفوف الدراسية"}</option>
                  <option value="الصف الأول الثانوي">
                    {"الصف الأول الثانوي"}
                  </option>
                  <option value="الصف الثاني الثانوي">
                    {"الصف الثاني الثانوي"}
                  </option>
                  <option value="الصف الثالث الثانوي">
                    {"الصف الثالث الثانوي"}
                  </option>
                  <option value="الصف الأول الإعدادي">
                    {"الصف الأول الإعدادي"}
                  </option>
                  <option value="الصف الثاني الإعدادي">
                    {"الصف الثاني الإعدادي"}
                  </option>
                  <option value="الصف الثالث الإعدادي">
                    {"الصف الثالث الإعدادي"}
                  </option>
                  <option value="طالب جامعي">{"طلاب الجامعات"}</option>
                </select>
              </div>
              <div
                id="admin-exams-list"
                style={{
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <p
                  style={{
                    color: "var(--txt3)",
                    textAlign: "center",
                    padding: "30px",
                  }}
                >
                  {"جاري التحميل..."}
                </p>
              </div>
            </div>
            <div
              className="table-card"
              id="exam-results-panel"
              style={{ display: "none" }}
            >
              <div
                style={{
                  position: "sticky",
                  top: "0",
                  zIndex: "25",
                  background: "var(--bg2)",
                  borderBottom: "1px solid var(--border)",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.07)",
                }}
              >
                <div
                  className="table-header"
                  style={{
                    borderBottom: "1px solid var(--border2)",
                    padding: "14px 22px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "10px",
                        background: "rgba(67,97,238,0.12)",
                        color: "var(--blue)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "18px",
                      }}
                    >
                      <i className="ti ti-chart-bar" />
                    </div>
                    <div>
                      <h3
                        style={{
                          margin: "0",
                          fontSize: "15px",
                          fontWeight: "700",
                        }}
                      >
                        {"لوحة نتائج وتصحيح الامتحانات"}
                      </h3>
                      <p
                        id="exam-results-title"
                        style={{
                          margin: "2px 0 0 0",
                          fontSize: "12px",
                          color: "var(--accent)",
                        }}
                      >
                        {"حدد المعلم والمرحلة والامتحان لعرض الكشف"}
                      </p>
                    </div>
                  </div>
                  <button
                    className="topbar-btn"
                    onClick={function (event) {
                      const result = function (event) {
                        switchExamManageTab("list");
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    style={{
                      fontSize: "12px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <i className="ti ti-arrow-right" />
                    {" العودة للامتحانات\n                                "}
                  </button>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                    gap: "12px",
                    padding: "14px 22px",
                    background: "var(--bg3)",
                    borderBottom: "1px solid var(--border2)",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "11px",
                        fontWeight: "700",
                        color: "var(--txt3)",
                        marginBottom: "5px",
                      }}
                    >
                      <i
                        className="ti ti-user-check"
                        style={{ color: "var(--accent)" }}
                      />
                      {" المعلم\n                                    "}
                    </label>
                    <select
                      className="filter-select"
                      id="results-filter-teacher"
                      onChange={function (event) {
                        const result = function (event) {
                          onResultsFilterChange(true);
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      style={{ width: "100%" }}
                    >
                      <option value="">{"-- كل المعلمين --"}</option>
                    </select>
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "11px",
                        fontWeight: "700",
                        color: "var(--txt3)",
                        marginBottom: "5px",
                      }}
                    >
                      <i
                        className="ti ti-school"
                        style={{ color: "var(--teal)" }}
                      />
                      {
                        " المرحلة الدراسية\n                                    "
                      }
                    </label>
                    <select
                      className="filter-select"
                      id="results-filter-grade"
                      onChange={function (event) {
                        const result = function (event) {
                          onResultsFilterChange(true);
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      style={{ width: "100%" }}
                    >
                      <option value="">{"-- كل المراحل --"}</option>
                      <option value="الصف الأول الثانوي">
                        {"الصف الأول الثانوي"}
                      </option>
                      <option value="الصف الثاني الثانوي">
                        {"الصف الثاني الثانوي"}
                      </option>
                      <option value="الصف الثالث الثانوي">
                        {"الصف الثالث الثانوي"}
                      </option>
                      <option value="الصف الأول الإعدادي">
                        {"الصف الأول الإعدادي"}
                      </option>
                      <option value="الصف الثاني الإعدادي">
                        {"الصف الثاني الإعدادي"}
                      </option>
                      <option value="الصف الثالث الإعدادي">
                        {"الصف الثالث الإعدادي"}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "11px",
                        fontWeight: "700",
                        color: "var(--txt3)",
                        marginBottom: "5px",
                      }}
                    >
                      <i
                        className="ti ti-clipboard-check"
                        style={{ color: "var(--blue)" }}
                      />
                      {" الامتحان *\n                                    "}
                    </label>
                    <select
                      className="filter-select"
                      id="results-filter-exam"
                      onChange={function (event) {
                        const result = function (event) {
                          loadExamResultsFromFilter();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      style={{
                        width: "100%",
                        fontWeight: "700",
                        color: "var(--txt)",
                      }}
                    >
                      <option value="">{"-- اختر الامتحان --"}</option>
                    </select>
                  </div>
                </div>
                <div
                  className="table-toolbar"
                  style={{
                    display: "flex",
                    gap: "12px",
                    flexWrap: "wrap",
                    padding: "10px 22px",
                  }}
                >
                  <div
                    className="search-wrapper"
                    style={{ flex: "1", minWidth: "220px" }}
                  >
                    <i
                      className="ti ti-search"
                      style={{
                        position: "absolute",
                        right: "10px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "var(--txt3)",
                      }}
                    />
                    <input
                      type="text"
                      className="search-input"
                      id="result-search-input"
                      placeholder="ابحث باسم الطالب أو رقم الهاتف..."
                      onInput={function (event) {
                        const result = function (event) {
                          filterResultsTable();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      style={{ paddingRight: "36px", width: "100%" }}
                    />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      alignItems: "center",
                    }}
                  >
                    <span
                      id="results-count-badge"
                      style={{
                        fontSize: "12px",
                        color: "var(--txt2)",
                        fontWeight: "600",
                        padding: "6px 12px",
                        background: "var(--bg2)",
                        borderRadius: "6px",
                        border: "1px solid var(--border2)",
                      }}
                    >
                      {"0 طالب"}
                    </span>
                    <button
                      className="edge-button edge-button--primary btn-primary"
                      onClick={function (event) {
                        const result = function (event) {
                          exportResultsCSV();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      style={{
                        padding: "8px 16px",
                        fontSize: "12px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <i className="ti ti-file-download" />
                      {
                        " تصدير النتيجة CSV\n                                    "
                      }
                    </button>
                  </div>
                </div>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table>
                  <thead>
                    <tr>
                      <th>{"الطالب"}</th>
                      <th>{"الهاتف"}</th>
                      <th>{"الدرجة"}</th>
                      <th>{"النسبة"}</th>
                      <th>{"الحالة"}</th>
                      <th>{"تاريخ التسليم"}</th>
                      <th>{"إجراءات"}</th>
                    </tr>
                  </thead>
                  <tbody id="exam-results-table">
                    <tr>
                      <td
                        colSpan="7"
                        style={{
                          textAlign: "center",
                          padding: "30px",
                          color: "var(--txt3)",
                        }}
                      >
                        {"يرجى اختيار الامتحان من القائمة بالأعلى لعرض نتائجه"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div
            id="section-site-appearance"
            className="section"
            style={{ padding: "28px 32px", display: "none" }}
          >
            <h2
              style={{
                fontSize: "21px",
                fontWeight: "800",
                marginBottom: "8px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                color: "var(--txt)",
              }}
            >
              <i
                className="ti ti-palette"
                style={{ color: "var(--accent)", fontSize: "26px" }}
              />
              {" هوية وشكل المنصة\n                    "}
            </h2>
            <p
              style={{
                fontSize: "13px",
                color: "var(--txt2)",
                marginBottom: "22px",
              }}
            >
              {
                "تحكم في ألوان المنصة والخط والأزرار والكروت وصور المدرسين من هنا، وشاهد المعاينة قبل الحفظ."
              }
            </p>
            <div
              className="appearance-workspace"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
                gap: "20px",
                alignItems: "start",
              }}
            >
              <div
                style={{
                  background: "var(--bg2)",
                  border: "1px solid var(--border2)",
                  borderRadius: "var(--radius)",
                  padding: "22px",
                }}
              >
                <h3
                  style={{
                    fontSize: "15px",
                    fontWeight: "800",
                    marginBottom: "16px",
                    color: "var(--txt)",
                  }}
                >
                  {"الألوان الرئيسية"}
                </h3>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                    marginBottom: "18px",
                  }}
                >
                  <button
                    type="button"
                    onClick={function (event) {
                      const result = function (event) {
                        applyAppearancePreset("edge");
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="edge-button edge-button--secondary btn-ghost"
                    style={{ padding: "7px 12px" }}
                  >
                    {"EDGE أزرق"}
                  </button>
                  <button
                    type="button"
                    onClick={function (event) {
                      const result = function (event) {
                        applyAppearancePreset("ocean");
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="edge-button edge-button--secondary btn-ghost"
                    style={{ padding: "7px 12px" }}
                  >
                    {"محيطي"}
                  </button>
                  <button
                    type="button"
                    onClick={function (event) {
                      const result = function (event) {
                        applyAppearancePreset("violet");
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="edge-button edge-button--secondary btn-ghost"
                    style={{ padding: "7px 12px" }}
                  >
                    {"بنفسجي"}
                  </button>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit,minmax(min(100%,205px),1fr))",
                    gap: "14px",
                  }}
                >
                  <label className="appearance-field">
                    {"اللون الأساسي\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-primary"
                        defaultValue="#1a6bdb"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"العناوين والروابط والإجراءات"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"اللون المساعد\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-accent"
                        defaultValue="#00b894"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"التأكيدات والتدرجات"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"خلفية الصفحات\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-background"
                        defaultValue="#f0f4ff"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"الخلفية العامة في الوضع الفاتح"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"خلفية البطاقات\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-surface"
                        defaultValue="#ffffff"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"البطاقات والنماذج"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"خلفية الكروت\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-card-background"
                        defaultValue="#ffffff"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"الكورسات والمدرسون والمواد"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"حدود الكروت\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-card-border"
                        defaultValue="#dde7f7"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"إطار الكارت"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {
                      "خلفية الكروت في الوضع الليلي\n                                    "
                    }
                    <span>
                      <input
                        type="color"
                        id="appearance-card-background-dark"
                        defaultValue="#152038"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"لون مستقل للكروت ليلاً"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {
                      "حدود الكروت في الوضع الليلي\n                                    "
                    }
                    <span>
                      <input
                        type="color"
                        id="appearance-card-border-dark"
                        defaultValue="#2a4070"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"إطار الكارت ليلاً"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"لون النص\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-text"
                        defaultValue="#1a2744"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"النص الأساسي"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"لون كتابة الأزرار\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-button-text"
                        defaultValue="#ffffff"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"النص فوق الزر الأساسي"}</small>
                    </span>
                  </label>
                </div>
                <h3
                  style={{
                    fontSize: "15px",
                    fontWeight: "800",
                    margin: "24px 0 8px",
                    color: "var(--txt)",
                  }}
                >
                  {"ألوان النافبار وخلفيات الأقسام"}
                </h3>
                <p
                  style={{
                    fontSize: "11px",
                    color: "var(--txt3)",
                    margin: "0 0 14px",
                    lineHeight: "1.8",
                  }}
                >
                  {
                    "الألوان هنا للوضع الفاتح. الوضع الداكن يظل بإعداداته الحالية."
                  }
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit,minmax(min(100%,180px),1fr))",
                    gap: "14px",
                  }}
                >
                  <label className="appearance-field">
                    {"خلفية النافبار\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-navbar-background"
                        defaultValue="#ffffff"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"الشريط الرئيسي"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"كتابة النافبار\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-navbar-text"
                        defaultValue="#1a2744"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"الروابط والقائمة"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {
                      "خلفية الواجهة الرئيسية\n                                    "
                    }
                    <span>
                      <input
                        type="color"
                        id="appearance-hero-background"
                        defaultValue="#eaf2ff"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"منطقة الترحيب"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"خلفية قسم المدرسين\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-teachers-background"
                        defaultValue="#f6f8fc"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"بطاقات المدرسين والعنوان"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"خلفية قسم المواد\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-subjects-background"
                        defaultValue="#edf4ff"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"بطاقات المواد والعنوان"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"خلفية قسم الكورسات\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-courses-background"
                        defaultValue="#ffffff"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"الكورسات المعروضة"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {
                      "خلفية الأسئلة الشائعة\n                                    "
                    }
                    <span>
                      <input
                        type="color"
                        id="appearance-faq-background"
                        defaultValue="#f6f8fc"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"قسم الأسئلة"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"خلفية قسم المميزات\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-benefits-background"
                        defaultValue="#eaf2ff"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"مميزات المنصة"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"خلفية الفوتر\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-footer-background"
                        defaultValue="#102b4e"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"آخر الصفحة"}</small>
                    </span>
                  </label>
                  <label className="appearance-field">
                    {"لون عناوين الأقسام\n                                    "}
                    <span>
                      <input
                        type="color"
                        id="appearance-section-title"
                        defaultValue="#1a2744"
                        onInput={function (event) {
                          const result = function (event) {
                            previewSiteAppearance();
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      />
                      <small>{"عناوين الصفحة الرئيسية"}</small>
                    </span>
                  </label>
                </div>
                <h3
                  style={{
                    fontSize: "15px",
                    fontWeight: "800",
                    margin: "24px 0 14px",
                    color: "var(--txt)",
                  }}
                >
                  {"الخط والأزرار والبطاقات"}
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit,minmax(min(100%,205px),1fr))",
                    gap: "14px",
                  }}
                >
                  <label className="appearance-field">
                    {"نوع الخط\n                                    "}
                    <select
                      id="appearance-font"
                      onChange={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <option value="Alexandria">
                        {"Alexandria (الإسكندرية - الافتراضي)"}
                      </option>
                      <option value="Tajawal">{"تجوال"}</option>
                      <option value="Cairo">{"القاهرة"}</option>
                      <option value="Arial">{"Arial"}</option>
                      <option
                        id="appearance-font-custom-option"
                        value="Custom"
                        hidden={true}
                      >
                        {"خط مخصص"}
                      </option>
                    </select>
                  </label>
                  <label className="appearance-field">
                    {"نمط الزر الأساسي\n                                    "}
                    <select
                      id="appearance-button-style"
                      onChange={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <option value="solid">{"ممتلئ"}</option>
                      <option value="outline">{"إطار فقط"}</option>
                    </select>
                  </label>
                  <label className="appearance-field">
                    {"الشكل العام للكروت\n                                    "}
                    <select
                      id="appearance-card-style"
                      onChange={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <option value="elevated">{"بارز بظل"}</option>
                      <option value="flat">{"بسيط"}</option>
                      <option value="outlined">{"بإطار"}</option>
                      <option value="glass">{"زجاجي"}</option>
                    </select>
                  </label>
                  <label className="appearance-field">
                    {"شكل كارت الكورس\n                                    "}
                    <select
                      id="appearance-course-style"
                      onChange={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <option value="elevated">{"بارز بظل"}</option>
                      <option value="flat">{"بسيط"}</option>
                      <option value="outlined">{"بإطار"}</option>
                      <option value="glass">{"زجاجي"}</option>
                    </select>
                  </label>
                  <label className="appearance-field">
                    {"شكل بوكس المدرس\n                                    "}
                    <select
                      id="appearance-teacher-style"
                      onChange={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <option value="elevated">{"بارز بظل"}</option>
                      <option value="flat">{"بسيط"}</option>
                      <option value="outlined">{"بإطار"}</option>
                      <option value="glass">{"زجاجي"}</option>
                    </select>
                  </label>
                  <label className="appearance-field">
                    {"نسبة صورة الكورس\n                                    "}
                    <select
                      id="appearance-course-image-ratio"
                      onChange={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <option value="16:9">{"عريضة 16:9"}</option>
                      <option value="4:3">{"متوسطة 4:3"}</option>
                      <option value="1:1">{"مربعة 1:1"}</option>
                    </select>
                  </label>
                  <label className="appearance-field">
                    {"عرض صورة المدرس\n                                    "}
                    <select
                      id="appearance-teacher-image-style"
                      onChange={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <option value="banner">{"صورة عريضة أعلى البوكس"}</option>
                      <option value="circle">{"صورة دائرية"}</option>
                    </select>
                  </label>
                  <label className="appearance-field">
                    {"ملاءمة صورة المدرس\n                                    "}
                    <select
                      id="appearance-teacher-image-fit"
                      onChange={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <option value="cover">{"ملء الإطار"}</option>
                      <option value="contain">{"الصورة كاملة"}</option>
                    </select>
                  </label>
                  <label className="appearance-field">
                    {"ارتفاع صورة المدرس: "}
                    <b id="appearance-teacher-image-height-label">{"220"}</b>
                    <input
                      type="range"
                      id="appearance-teacher-image-height"
                      min="160"
                      max="320"
                      step="10"
                      defaultValue="220"
                      onInput={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                  </label>
                  <label className="appearance-field">
                    {"حجم الخط: "}
                    <b id="appearance-font-size-label">{"16"}</b>
                    <input
                      type="range"
                      id="appearance-font-size"
                      min="14"
                      max="20"
                      step="1"
                      defaultValue="16"
                      onInput={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                  </label>
                  <label className="appearance-field">
                    {"استدارة الأزرار: "}
                    <b id="appearance-button-radius-label">{"14"}</b>
                    <input
                      type="range"
                      id="appearance-button-radius"
                      min="0"
                      max="28"
                      step="2"
                      defaultValue="14"
                      onInput={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                  </label>
                  <label className="appearance-field">
                    {"استدارة البطاقات: "}
                    <b id="appearance-card-radius-label">{"20"}</b>
                    <input
                      type="range"
                      id="appearance-card-radius"
                      min="0"
                      max="36"
                      step="2"
                      defaultValue="20"
                      onInput={function (event) {
                        const result = function (event) {
                          previewSiteAppearance();
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                  </label>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginTop: "16px",
                    padding: "14px",
                    border: "1px solid var(--border2)",
                    borderRadius: "14px",
                    background:
                      "color-mix(in srgb,var(--bg2) 92%,var(--primary))",
                  }}
                >
                  <label
                    className="appearance-field"
                    style={{ flex: "1", minWidth: "min(100%,240px)" }}
                  >
                    {"ارفع خطاً مخصصاً\n                                    "}
                    <input
                      type="file"
                      id="appearance-font-file"
                      accept=".woff2,.woff,.ttf,.otf,font/woff2,font/woff,font/ttf,font/otf"
                      onChange={function (event) {
                        const result = function (event) {
                          showSelectedSiteFont(this);
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                    <small id="appearance-font-file-name">
                      {
                        "الصيغ المدعومة: WOFF2 وWOFF وTTF وOTF — بحد أقصى 5 ميجابايت."
                      }
                    </small>
                  </label>
                  <button
                    type="button"
                    id="appearance-font-upload-btn"
                    onClick={function (event) {
                      const result = function (event) {
                        uploadSiteFont();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="edge-button edge-button--primary btn-primary"
                    style={{ padding: "10px 18px" }}
                  >
                    <i className="ti ti-upload" />
                    {" رفع وتطبيق الخط"}
                  </button>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    flexWrap: "wrap",
                    marginTop: "22px",
                  }}
                >
                  <button
                    type="button"
                    id="appearance-save-btn"
                    onClick={function (event) {
                      const result = function (event) {
                        saveSiteAppearance();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="edge-button edge-button--primary btn-primary"
                    style={{ padding: "10px 20px" }}
                  >
                    <i className="ti ti-device-floppy" />
                    {" حفظ وتطبيق على المنصة"}
                  </button>
                  <button
                    type="button"
                    onClick={function (event) {
                      const result = function (event) {
                        resetSiteAppearance();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="edge-button edge-button--secondary btn-ghost"
                    style={{ padding: "10px 18px" }}
                  >
                    <i className="ti ti-refresh" />
                    {" استعادة الشكل الافتراضي"}
                  </button>
                </div>
                <p
                  id="appearance-status"
                  role="status"
                  style={{
                    minHeight: "20px",
                    marginTop: "12px",
                    fontSize: "12px",
                    color: "var(--txt2)",
                  }}
                />
              </div>
              <div
                className="appearance-demo-panel"
                style={{
                  background: "var(--bg2)",
                  border: "1px solid var(--border2)",
                  borderRadius: "var(--radius)",
                  padding: "16px",
                  position: "sticky",
                  top: "84px",
                }}
              >
                <div className="appearance-demo-heading">
                  <div>
                    <h3
                      style={{
                        fontSize: "15px",
                        fontWeight: "800",
                        margin: "0 0 4px",
                        color: "var(--txt)",
                      }}
                    >
                      {"معاينة حية للمنصة"}
                    </h3>
                    <small style={{ color: "var(--txt3)" }}>
                      {"عدّل الألوان وشاهد النافبار والأقسام والكروت مباشرة"}
                    </small>
                  </div>
                  <div
                    className="appearance-demo-view-toggle"
                    role="group"
                    aria-label="حجم المعاينة"
                  >
                    <button
                      type="button"
                      className="active"
                      aria-pressed="true"
                      onClick={function (event) {
                        const result = function (event) {
                          setAppearancePreviewViewport("desktop", this);
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <i className="ti ti-device-desktop" />
                      {" كمبيوتر"}
                    </button>
                    <button
                      type="button"
                      aria-pressed="false"
                      onClick={function (event) {
                        const result = function (event) {
                          setAppearancePreviewViewport("mobile", this);
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    >
                      <i className="ti ti-device-mobile" />
                      {" موبايل"}
                    </button>
                  </div>
                </div>
                <div
                  className="appearance-preview-surface"
                  data-viewport="desktop"
                >
                  <div className="appearance-demo-page">
                    <header className="appearance-demo-navbar">
                      <strong className="appearance-demo-logo">
                        {"EDGE"}
                        <span>{"ACADEMY"}</span>
                      </strong>
                      <nav>
                        <a className="active">{"الرئيسية"}</a>
                        <a>{"المعلمين"}</a>
                        <a>{"المواد"}</a>
                        <a>{"الكورسات"}</a>
                      </nav>
                      <button className="appearance-demo-login">
                        {"تسجيل الدخول"}
                      </button>
                    </header>
                    <section className="appearance-demo-hero">
                      <span className="appearance-demo-kicker">
                        {"منصتك التعليمية"}
                      </span>
                      <h2>{"ابدأ رحلتك التعليمية مع EDGE"}</h2>
                      <p>
                        {"تعلم من أفضل المدرسين وتابع كورساتك من مكان واحد."}
                      </p>
                      <button className="appearance-demo-primary">
                        {"استكشف المنصة "}
                        <i className="ti ti-arrow-left" />
                      </button>
                    </section>
                    <section className="appearance-demo-section appearance-demo-teachers">
                      <div className="appearance-demo-section-head">
                        <div>
                          <small>{"خبراء في مجالاتهم"}</small>
                          <h3>{"المعلمون المتميزون"}</h3>
                        </div>
                        <a>{"عرض الكل ←"}</a>
                      </div>
                      <div className="appearance-demo-teacher-grid">
                        <article className="appearance-demo-card appearance-demo-teacher-card">
                          <div className="appearance-demo-teacher-image">
                            <span>{"01"}</span>
                            <i className="ti ti-user" />
                          </div>
                          <div>
                            <strong>{"أ. زياد محمد سعودي فرج"}</strong>
                            <small>{"البرمجة"}</small>
                          </div>
                        </article>
                        <article className="appearance-demo-card appearance-demo-teacher-card">
                          <div className="appearance-demo-teacher-image teacher-two">
                            <span>{"02"}</span>
                            <i className="ti ti-user" />
                          </div>
                          <div>
                            <strong>{"د. خالد الغبراوي"}</strong>
                            <small>{"اللغة العربية"}</small>
                          </div>
                        </article>
                      </div>
                    </section>
                    <section className="appearance-demo-section appearance-demo-subjects">
                      <div className="appearance-demo-section-head">
                        <div>
                          <small>{"اختار مجال دراستك"}</small>
                          <h3>{"المواد الدراسية"}</h3>
                        </div>
                        <a>{"عرض الكل ←"}</a>
                      </div>
                      <div className="appearance-demo-subject-grid">
                        <article className="appearance-demo-card">
                          <i className="ti ti-book-2" />
                          <strong>{"اللغة العربية"}</strong>
                          <small>{"٣ مدرسين · ١٢ كورس"}</small>
                        </article>
                        <article className="appearance-demo-card">
                          <i className="ti ti-atom-2" />
                          <strong>{"الفيزياء"}</strong>
                          <small>{"مدرسان · ٨ كورسات"}</small>
                        </article>
                        <article className="appearance-demo-card">
                          <i className="ti ti-calculator" />
                          <strong>{"الرياضيات"}</strong>
                          <small>{"٤ مدرسين · ١٠ كورسات"}</small>
                        </article>
                      </div>
                    </section>
                    <section className="appearance-demo-section appearance-demo-courses">
                      <div className="appearance-demo-section-head">
                        <div>
                          <small>{"تعلم في أي وقت"}</small>
                          <h3>{"الكورسات التعليمية المتاحة"}</h3>
                        </div>
                        <a>{"عرض الكل ←"}</a>
                      </div>
                      <div className="appearance-demo-course-grid">
                        <article className="appearance-demo-card appearance-demo-course-card">
                          <div className="appearance-demo-course-image">
                            <b>{"EDGE"}</b>
                          </div>
                          <div className="appearance-demo-course-copy">
                            <small>{"الصف الثاني الثانوي · ٢ محاضرة"}</small>
                            <strong>
                              {"شرح أساسيات المادة ومراجعة المنهج"}
                            </strong>
                            <span>{"٢٠٠ جنيه"}</span>
                            <button className="appearance-demo-primary">
                              {"الدخول للكورس"}
                            </button>
                          </div>
                        </article>
                        <article className="appearance-demo-card appearance-demo-course-card">
                          <div className="appearance-demo-course-image course-two">
                            <b>{"EDGE"}</b>
                          </div>
                          <div className="appearance-demo-course-copy">
                            <small>{"الصف الأول الثانوي · ٤ محاضرات"}</small>
                            <strong>{"مراجعة شاملة قبل الامتحان"}</strong>
                            <span>{"١٥٠ جنيه"}</span>
                            <button className="appearance-demo-primary">
                              {"الدخول للكورس"}
                            </button>
                          </div>
                        </article>
                      </div>
                    </section>
                    <section className="appearance-demo-section appearance-demo-faq">
                      <div className="appearance-demo-section-head">
                        <div>
                          <small>{"محتاج مساعدة؟"}</small>
                          <h3>{"أسئلة شائعة"}</h3>
                        </div>
                        <a>{"عرض الكل ←"}</a>
                      </div>
                      <div className="appearance-demo-faq-row">
                        <span>{"كيف أقدر أشترك في الكورسات؟"}</span>
                        <i className="ti ti-plus" />
                      </div>
                      <div className="appearance-demo-faq-row">
                        <span>{"هل أقدر أتابع المحتوى من الموبايل؟"}</span>
                        <i className="ti ti-plus" />
                      </div>
                    </section>
                    <section className="appearance-demo-section appearance-demo-benefits">
                      <div className="appearance-demo-section-head">
                        <div>
                          <small>{"كل ما تحتاجه للتفوق"}</small>
                          <h3>{"مميزات المنصة"}</h3>
                        </div>
                      </div>
                      <div className="appearance-demo-benefit-grid">
                        <span>
                          <i className="ti ti-users" />
                          {" نخبة من المدرسين"}
                        </span>
                        <span>
                          <i className="ti ti-book" />
                          {" محتوى متخصص"}
                        </span>
                        <span>
                          <i className="ti ti-device-mobile" />
                          {" تجربة سهلة"}
                        </span>
                      </div>
                    </section>
                    <footer className="appearance-demo-footer">
                      <strong>{"EDGE Academy"}</strong>
                      <span>{"رحلتك للتعلم تبدأ من هنا"}</span>
                    </footer>
                  </div>
                </div>
                <small
                  style={{
                    display: "block",
                    color: "var(--txt3)",
                    marginTop: "10px",
                    lineHeight: "1.8",
                  }}
                >
                  {
                    "المعاينة تشمل شكل الصفحة الرئيسية والأقسام الرئيسية. التغييرات لا تظهر للزوار إلا بعد الضغط على «حفظ وتطبيق»."
                  }
                </small>
              </div>
            </div>
          </div>
          <div
            id="section-ai-assistant"
            className="section"
            style={{ padding: "28px 32px", display: "none" }}
          >
            <h2
              style={{
                fontSize: "20px",
                fontWeight: "700",
                marginBottom: "20px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <i
                className="ti ti-robot"
                style={{ color: "var(--teal)", fontSize: "26px" }}
              />
              {
                "\n                        إدارة معرفة المساعد الذكي\n                    "
              }
            </h2>
            <div
              style={{
                background: "var(--bg2)",
                border: "1px solid var(--border2)",
                borderRadius: "var(--radius)",
                padding: "24px",
                marginBottom: "24px",
              }}
            >
              <h3
                id="chat-knowledge-form-title"
                style={{
                  fontSize: "15px",
                  fontWeight: "700",
                  marginBottom: "8px",
                  color: "var(--txt)",
                }}
              >
                {"✍️ أضف معلومة أو سؤال وجواب للبوت"}
              </h3>
              <p
                style={{
                  fontSize: "12px",
                  color: "var(--txt3)",
                  marginBottom: "16px",
                }}
              >
                {
                  "اكتب المعلومات هنا مباشرة. البوت سيبحث في العنوان والسؤال والكلمات المفتاحية ليستخدم الإجابة المناسبة. لا تضع بيانات شخصية أو كلمات مرور."
                }
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit,minmax(min(100%,260px),1fr))",
                  gap: "12px",
                }}
              >
                <label style={{ fontSize: "12px", color: "var(--txt2)" }}>
                  {"عنوان المعلومة *\n                                "}
                  <input
                    id="chat-knowledge-title"
                    type="text"
                    maxLength="120"
                    placeholder="مثال: التواصل مع الدعم الفني"
                    style={{
                      display: "block",
                      width: "100%",
                      marginTop: "6px",
                      padding: "11px 12px",
                      border: "1px solid var(--border2)",
                      borderRadius: "9px",
                      background: "var(--bg3)",
                      color: "var(--txt)",
                    }}
                  />
                </label>
                <label style={{ fontSize: "12px", color: "var(--txt2)" }}>
                  {"سؤال متوقع\n                                "}
                  <input
                    id="chat-knowledge-question"
                    type="text"
                    maxLength="500"
                    placeholder="مثال: ازاي أكلم الدعم؟"
                    style={{
                      display: "block",
                      width: "100%",
                      marginTop: "6px",
                      padding: "11px 12px",
                      border: "1px solid var(--border2)",
                      borderRadius: "9px",
                      background: "var(--bg3)",
                      color: "var(--txt)",
                    }}
                  />
                </label>
                <label
                  style={{
                    fontSize: "12px",
                    color: "var(--txt2)",
                    gridColumn: "1/-1",
                  }}
                >
                  {
                    "كلمات مفتاحية، افصل بينها بفاصلة\n                                "
                  }
                  <input
                    id="chat-knowledge-keywords"
                    type="text"
                    maxLength="500"
                    placeholder="دعم، مساعدة، رقم الهاتف، تواصل"
                    style={{
                      display: "block",
                      width: "100%",
                      marginTop: "6px",
                      padding: "11px 12px",
                      border: "1px solid var(--border2)",
                      borderRadius: "9px",
                      background: "var(--bg3)",
                      color: "var(--txt)",
                    }}
                  />
                </label>
                <label
                  style={{
                    fontSize: "12px",
                    color: "var(--txt2)",
                    gridColumn: "1/-1",
                  }}
                >
                  {
                    "الإجابة التي تريد أن يستخدمها البوت *\n                                "
                  }
                  <textarea
                    id="chat-knowledge-answer"
                    maxLength="4000"
                    rows="5"
                    placeholder="اكتب الإجابة بوضوح، ويمكنك إضافة خطوات أو تفاصيل مهمة."
                    style={{
                      display: "block",
                      width: "100%",
                      marginTop: "6px",
                      padding: "11px 12px",
                      border: "1px solid var(--border2)",
                      borderRadius: "9px",
                      background: "var(--bg3)",
                      color: "var(--txt)",
                      resize: "vertical",
                    }}
                  />
                </label>
              </div>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "12px",
                  color: "var(--txt2)",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                <input
                  id="chat-knowledge-active"
                  type="checkbox"
                  defaultChecked={true}
                />
                {" فعّالة ويستطيع البوت استخدامها\n                        "}
              </label>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginTop: "16px",
                }}
              >
                <button
                  id="chat-knowledge-save"
                  onClick={function (event) {
                    const result = function (event) {
                      saveChatKnowledge();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  className="edge-button edge-button--primary btn-primary"
                  style={{ padding: "10px 18px" }}
                >
                  {"حفظ المعلومة"}
                </button>
                <button
                  id="chat-knowledge-cancel"
                  onClick={function (event) {
                    const result = function (event) {
                      cancelChatKnowledgeEdit();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  className="edge-button edge-button--secondary btn-ghost"
                  style={{ display: "none", padding: "10px 18px" }}
                >
                  {"إلغاء التعديل"}
                </button>
              </div>
            </div>
            <div
              style={{
                background: "var(--bg2)",
                border: "1px solid var(--border2)",
                borderRadius: "var(--radius)",
                padding: "24px",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                  marginBottom: "14px",
                }}
              >
                <h3
                  style={{
                    fontSize: "15px",
                    fontWeight: "700",
                    color: "var(--txt)",
                  }}
                >
                  {"🧠 المعلومات المحفوظة للبوت"}
                </h3>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      loadChatKnowledge();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  className="edge-button edge-button--secondary btn-ghost"
                  style={{ padding: "7px 12px" }}
                >
                  {"تحديث القائمة"}
                </button>
              </div>
              <div id="chat-knowledge-list">
                <p
                  style={{
                    color: "var(--txt3)",
                    textAlign: "center",
                    padding: "20px",
                  }}
                >
                  {"جاري تحميل المعلومات..."}
                </p>
              </div>
            </div>
            <div
              style={{
                background: "var(--bg2)",
                border: "1px solid var(--border2)",
                borderRadius: "var(--radius)",
                padding: "24px",
                marginBottom: "24px",
              }}
            >
              <h3
                style={{
                  fontSize: "15px",
                  fontWeight: "600",
                  marginBottom: "16px",
                  color: "var(--txt)",
                }}
              >
                {
                  "\n                            📤 ملفات PDF (اختياري)\n                        "
                }
              </h3>
              <p
                style={{
                  fontSize: "12px",
                  color: "var(--txt3)",
                  marginBottom: "14px",
                }}
              >
                {
                  "\n                            لست بحاجة إلى PDF. استخدم النموذج بالأعلى لإضافة الأسئلة والإجابات مباشرة، أو ارفع ملفاً اختيارياً للمعلومات الطويلة. بيانات الكورسات والمدرسين الحالية تُقرأ تلقائياً من المنصة.\n                        "
                }
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "var(--bg3)",
                    border: "1.5px dashed var(--border2)",
                    borderRadius: "10px",
                    padding: "10px 18px",
                    cursor: "pointer",
                    color: "var(--txt2)",
                    fontSize: "13px",
                    transition: ".2s",
                  }}
                  onMouseOver={function (event) {
                    const result = function (event) {
                      this.style.borderColor = "var(--accent)";
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  onMouseOut={function (event) {
                    const result = function (event) {
                      this.style.borderColor = "var(--border2)";
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i
                    className="ti ti-file-upload"
                    style={{ fontSize: "18px", color: "var(--accent)" }}
                  />
                  {
                    "\n                                اختر ملف PDF\n                                "
                  }
                  <input
                    type="file"
                    id="rag-upload-input"
                    accept=".pdf,application/pdf"
                    style={{ display: "none" }}
                    onChange={function (event) {
                      const result = function (event) {
                        document.getElementById("rag-file-label").textContent =
                          this.files[0]?.name || "اختر ملف PDF";
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  />
                </label>
                <span
                  id="rag-file-label"
                  style={{
                    fontSize: "12px",
                    color: "var(--txt3)",
                    maxWidth: "200px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                />
                <button
                  id="rag-upload-btn"
                  onClick={function (event) {
                    const result = function (event) {
                      uploadRagPDF();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    background: "var(--teal)",
                    color: "#000",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 22px",
                    fontSize: "13px",
                    fontWeight: "700",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  {
                    "\n                                📤 رفع الملف\n                            "
                  }
                </button>
              </div>
              <div
                id="rag-upload-status"
                style={{
                  marginTop: "12px",
                  fontSize: "13px",
                  minHeight: "20px",
                }}
              />
            </div>
            <div
              style={{
                background: "var(--bg2)",
                border: "1px solid var(--border2)",
                borderRadius: "var(--radius)",
                padding: "24px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "16px",
                }}
              >
                <h3
                  style={{
                    fontSize: "15px",
                    fontWeight: "600",
                    color: "var(--txt)",
                  }}
                >
                  {
                    "\n                                📂 الملفات المرفوعة\n                            "
                  }
                </h3>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      loadRagFiles();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    background: "var(--bg3)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    padding: "6px 14px",
                    fontSize: "12px",
                    color: "var(--txt2)",
                    cursor: "pointer",
                  }}
                >
                  <i className="ti ti-refresh" />
                  {" تحديث\n                            "}
                </button>
              </div>
              <div id="rag-files-list">
                <p
                  style={{
                    color: "var(--txt3)",
                    textAlign: "center",
                    padding: "30px",
                  }}
                >
                  {'📂 اضغط "تحديث" لعرض الملفات'}
                </p>
              </div>
            </div>
            <div
              style={{
                background: "rgba(46,196,182,.08)",
                border: "1px solid rgba(46,196,182,.3)",
                borderRadius: "var(--radius-sm)",
                padding: "14px 18px",
                marginTop: "20px",
              }}
            >
              <p
                style={{
                  fontSize: "12px",
                  color: "var(--teal)",
                  margin: "0",
                }}
              >
                {"\n                                💡 "}
                <strong>{"مصادر المساعد:"}</strong>
                {
                  " المعلومات التي تضيفها هنا + بيانات المنصة الحالية + ملفات PDF الاختيارية.\n                        "
                }
              </p>
            </div>
          </div>
          <link
            rel="stylesheet"
            href="/css/pages/admin/admin-2.css?v=layout-3"
          />
          <div
            id="section-banners"
            className="section"
            style={{ padding: "28px 32px" }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "24px",
                alignItems: "start",
              }}
            >
              <div className="form-card">
                <div className="form-header">
                  <h3>
                    <i className="ti ti-photo-plus" />
                    {" رفع إعلان جديد"}
                  </h3>
                  <p>
                    {"ارفع صورة إعلانية تظهر في قسم الهيرو على الصفحة الرئيسية"}
                  </p>
                </div>
                <div className="form-body">
                  <div className="form-field">
                    <label>{"صورة الإعلان *"}</label>
                    <input
                      type="file"
                      id="banner-image-file"
                      accept="image/*"
                      required={true}
                      onChange={function (event) {
                        const result = function (event) {
                          previewBannerImage(this);
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                  </div>
                  <div
                    id="banner-preview-box"
                    style={{
                      display: "none",
                      margin: "10px 0",
                      borderRadius: "10px",
                      overflow: "hidden",
                      height: "160px",
                    }}
                  >
                    <img
                      id="banner-preview-img"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                      src=""
                      alt="معاينة"
                    />
                  </div>
                  <div className="form-field">
                    <label>{"عنوان الإعلان (اختياري)"}</label>
                    <input
                      type="text"
                      id="banner-title"
                      placeholder="مثال: تسجيل الآن للعام الدراسي 2025/2026"
                    />
                  </div>
                  <div className="form-field">
                    <label>{"رابط عند الضغط (اختياري)"}</label>
                    <input
                      type="text"
                      id="banner-link"
                      placeholder="https://..."
                    />
                  </div>
                  <div className="form-field">
                    <label>{"الترتيب"}</label>
                    <input
                      type="number"
                      id="banner-order"
                      defaultValue="0"
                      min="0"
                    />
                  </div>
                  <button
                    className="edge-button edge-button--primary btn-primary"
                    style={{ width: "100%", marginTop: "8px" }}
                    onClick={function (event) {
                      const result = function (event) {
                        uploadBanner();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    <i className="ti ti-upload" />
                    {" رفع الإعلان\n                                "}
                  </button>
                </div>
              </div>
              <div className="form-card">
                <div className="form-header">
                  <h3>
                    <i className="ti ti-photo-search" />
                    {" الإعلانات الحالية"}
                  </h3>
                  <p>{"البانرات المعروضة على الصفحة الرئيسية"}</p>
                </div>
                <div
                  className="form-body"
                  id="banners-list"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                    maxHeight: "480px",
                    overflowY: "auto",
                  }}
                >
                  <p
                    style={{
                      color: "var(--txt3)",
                      textAlign: "center",
                      padding: "30px 0",
                    }}
                  >
                    {"جاري تحميل الإعلانات..."}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div id="section-play-study" className="section">
            <div className="table-card">
              <div
                className="table-header"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "16px",
                }}
              >
                <div>
                  <h3
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <i
                      className="ti ti-device-gamepad"
                      style={{ color: "var(--accent)" }}
                    />
                    {
                      " لوحة تحكم ومراقبة Play & Study\n                                "
                    }
                  </h3>
                  <p>
                    {
                      "إدارة نقاط اللعبة بشكل مستقل عن نقاط فتح الكورسات والمحاضرات، ومراقبة المحاولات ورصيد الطاقة."
                    }
                  </p>
                </div>
                <div>
                  <button
                    onClick={function (event) {
                      const result = function (event) {
                        loadAdminPlayStudy();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="edge-button edge-button--primary btn-primary"
                    style={{
                      background: "#1a6bdb",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "9px 18px",
                    }}
                  >
                    <i className="ti ti-refresh" />
                    {" تحديث السجلات\n                                "}
                  </button>
                </div>
              </div>
              <div
                className="table-toolbar"
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                  flexWrap: "wrap",
                  padding: "14px 20px",
                }}
              >
                <div
                  className="search-wrapper"
                  style={{
                    flex: "1",
                    minWidth: "240px",
                    position: "relative",
                  }}
                >
                  <i
                    className="ti ti-search"
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--txt3)",
                    }}
                  />
                  <input
                    type="text"
                    className="search-input"
                    id="playstudy-search-input"
                    placeholder="ابحث باسم الطالب أو رقم الهاتف..."
                    onInput={function (event) {
                      const result = function (event) {
                        filterAdminPlayStudy();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    style={{ paddingRight: "38px", width: "100%" }}
                  />
                </div>
                <select
                  className="filter-select"
                  id="playstudy-filter-status"
                  onChange={function (event) {
                    const result = function (event) {
                      filterAdminPlayStudy();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{ minWidth: "180px", fontWeight: "700" }}
                >
                  <option value="ALL">{"جميع الحالات"}</option>
                  <option value="ACTIVE">{"النشطون فقط"}</option>
                  <option value="BANNED">{"المحظورون بسبب الغش"}</option>
                </select>
              </div>
              <div className="table-responsive admin-table-scroll">
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    textAlign: "right",
                  }}
                >
                  <thead>
                    <tr>
                      <th style={{ padding: "14px 18px" }}>{"الطالب"}</th>
                      <th style={{ padding: "14px 18px" }}>
                        {"المرحلة الدراسية"}
                      </th>
                      <th style={{ padding: "14px 18px" }}>{"رصيد النقاط"}</th>
                      <th style={{ padding: "14px 18px" }}>{"طاقة اليوم"}</th>
                      <th style={{ padding: "14px 18px" }}>{"الفوز الكامل"}</th>
                      <th style={{ padding: "14px 18px" }}>
                        {"الحالة والتحكم"}
                      </th>
                      <th style={{ padding: "14px 18px", textAlign: "center" }}>
                        {"إجراءات الإدارة"}
                      </th>
                    </tr>
                  </thead>
                  <tbody id="playstudy-players-tbody">
                    <tr>
                      <td
                        colSpan="7"
                        style={{
                          textAlign: "center",
                          padding: "35px",
                          color: "var(--txt3)",
                        }}
                      >
                        <i className="ti ti-loader fa-spin" />
                        {
                          " جاري تحميل بيانات الطلاب...\n                                        "
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="modal-bg" id="confirmModal">
        <div className="modal-box">
          <div className="modal-icon">{"🗑️"}</div>
          <h3 id="modal-title">{"تأكيد الحذف"}</h3>
          <p id="modal-msg">
            {"هل أنت متأكد؟ لا يمكن التراجع عن هذا الإجراء."}
          </p>
          <div className="modal-actions">
            <button
              className="edge-button edge-button--primary btn-primary"
              id="modal-confirm-btn"
            >
              {"تأكيد"}
            </button>
            <button
              className="edge-button edge-button--secondary btn-ghost"
              onClick={function (event) {
                const result = function (event) {
                  closeModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              {"إلغاء"}
            </button>
          </div>
        </div>
      </div>
      <div className="modal-bg" id="gradeEssayModal">
        <div
          className="modal-box"
          style={{ maxWidth: "600px", textAlign: "right" }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "15px",
              borderBottom: "1px solid var(--border2)",
              paddingBottom: "10px",
            }}
          >
            <h3 style={{ margin: "0" }}>{"📝 تصحيح الأسئلة المقالية"}</h3>
            <button
              onClick={function (event) {
                const result = function (event) {
                  closeGradeEssayModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              style={{
                background: "none",
                border: "none",
                color: "var(--txt2)",
                cursor: "pointer",
                fontSize: "1.2rem",
              }}
            >
              {"✕"}
            </button>
          </div>
          <div
            style={{
              fontSize: "13px",
              color: "var(--txt2)",
              marginBottom: "15px",
            }}
          >
            {"\n                    الطالب: "}
            <strong
              id="grade-student-name"
              style={{ color: "var(--accent)" }}
            />
          </div>
          <form
            onSubmit={function (event) {
              const result = function (event) {
                handleSaveEssayGrades(event);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }}
          >
            <input type="hidden" id="grade-exam-id" />
            <input type="hidden" id="grade-student-id" />
            <div
              id="essay-grading-fields"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
                maxHeight: "400px",
                overflowY: "auto",
                paddingLeft: "5px",
              }}
            />
            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: "flex-end",
                marginTop: "20px",
                borderTop: "1px solid var(--border2)",
                paddingTop: "15px",
              }}
            >
              <button
                type="submit"
                className="edge-button edge-button--primary btn-primary"
              >
                {"حفظ الدرجات"}
              </button>
              <button
                type="button"
                className="edge-button edge-button--secondary btn-ghost"
                onClick={function (event) {
                  const result = function (event) {
                    closeGradeEssayModal();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                {"إلغاء"}
              </button>
            </div>
          </form>
        </div>
      </div>
      <link rel="stylesheet" href="/css/pages/admin/admin-3.css?v=layout-3" />
      <div
        className="modal-bg"
        id="studentProfileAnalyticsModal"
        style={{
          alignItems: "center",
          justifyContent: "center",
          zIndex: "10000",
        }}
      >
        <div
          className="modal-box"
          style={{
            maxWidth: "980px",
            width: "95%",
            maxHeight: "90vh",
            display: "flex",
            flexDirection: "column",
            padding: "0",
            overflow: "hidden",
            borderRadius: "20px",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
            textAlign: "right",
            fontFamily: "'Cairo', sans-serif",
          }}
        >
          <div
            style={{
              background: "linear-gradient(135deg, #0f172a, #1e293b)",
              padding: "20px 26px",
              color: "#fff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div
                id="sp-avatar"
                className="avatar-circle"
                style={{
                  width: "52px",
                  height: "52px",
                  fontSize: "1.3rem",
                  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                  color: "#fff",
                  fontWeight: "800",
                  border: "2px solid rgba(255,255,255,0.2)",
                }}
              >
                {"؟"}
              </div>
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <h3
                    id="sp-fullname"
                    style={{
                      margin: "0",
                      fontSize: "1.25rem",
                      fontWeight: "800",
                      color: "#fff",
                    }}
                  >
                    {"اسم الطالب"}
                  </h3>
                  <span
                    id="sp-grade-badge"
                    className="badge badge-blue"
                    style={{ fontSize: "11px" }}
                  >
                    {"الصف الدراسي"}
                  </span>
                  <span
                    id="sp-section-badge"
                    className="badge"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      color: "#fff",
                      fontSize: "11px",
                    }}
                  >
                    {"الشعبة"}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#94a3b8",
                    marginTop: "4px",
                    display: "flex",
                    gap: "14px",
                    flexWrap: "wrap",
                  }}
                >
                  <span>
                    <i className="ti ti-user" />{" "}
                    <span id="sp-username">{"user"}</span>
                  </span>
                  <span>
                    <i className="ti ti-mail" />{" "}
                    <span id="sp-email">{"email@edgeacademy.edu"}</span>
                  </span>
                  <span>
                    <i className="ti ti-calendar" />
                    {" انضمام: "}
                    <span id="sp-created-at">{"—"}</span>
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={function (event) {
                const result = function (event) {
                  closeStudentProfileModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "none",
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                color: "#fff",
                cursor: "pointer",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
              }}
            >
              {"✕"}
            </button>
          </div>
          <div
            style={{
              display: "flex",
              gap: "8px",
              padding: "10px 24px",
              background: "var(--bg)",
              borderBottom: "1px solid var(--border)",
              overflowX: "auto",
              scrollbarWidth: "thin",
            }}
          >
            <button
              className="sp-tab-btn active"
              onClick={function (event) {
                const result = function (event) {
                  switchStudentTab("sp-overview", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-layout-dashboard" />
              {" نظرة عامة والبيانات"}
            </button>
            <button
              className="sp-tab-btn"
              onClick={function (event) {
                const result = function (event) {
                  switchStudentTab("sp-videos", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-video" />
              {" الكورسات والفيديوهات ("}
              <span id="sp-videos-count">{"0"}</span>
              {")"}
            </button>
            <button
              className="sp-tab-btn"
              onClick={function (event) {
                const result = function (event) {
                  switchStudentTab("sp-exams", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-file-text" />
              {" نتائج الامتحانات ("}
              <span id="sp-exams-count">{"0"}</span>
              {")"}
            </button>
            <button
              className="sp-tab-btn"
              onClick={function (event) {
                const result = function (event) {
                  switchStudentTab("sp-attendance", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-qrcode" />
              {" حضور السنتر ("}
              <span id="sp-attendance-count">{"0"}</span>
              {")"}
            </button>
            <button
              className="sp-tab-btn"
              onClick={function (event) {
                const result = function (event) {
                  switchStudentTab("sp-devices", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-device-mobile" />
              {" الأجهزة ("}
              <span id="sp-devices-count">{"0"}</span>
              {")"}
            </button>
          </div>
          <div
            style={{
              padding: "22px 26px",
              overflowY: "auto",
              flex: "1",
              maxHeight: "calc(90vh - 180px)",
            }}
          >
            <div id="sp-overview" className="sp-tab-pane active">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                  gap: "14px",
                  marginBottom: "22px",
                }}
              >
                <div
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "14px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--txt3)",
                      marginBottom: "4px",
                    }}
                  >
                    {"فيديوهات مشتركة"}
                  </div>
                  <div
                    style={{
                      fontSize: "1.4rem",
                      fontWeight: "800",
                      color: "#3b82f6",
                    }}
                    id="sp-stat-videos"
                  >
                    {"0"}
                  </div>
                </div>
                <div
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "14px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--txt3)",
                      marginBottom: "4px",
                    }}
                  >
                    {"امتحانات مكتملة"}
                  </div>
                  <div
                    style={{
                      fontSize: "1.4rem",
                      fontWeight: "800",
                      color: "#10b981",
                    }}
                    id="sp-stat-exams"
                  >
                    {"0"}
                  </div>
                </div>
                <div
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "14px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--txt3)",
                      marginBottom: "4px",
                    }}
                  >
                    {"متوسط الدرجات"}
                  </div>
                  <div
                    style={{
                      fontSize: "1.4rem",
                      fontWeight: "800",
                      color: "#f59e0b",
                    }}
                    id="sp-stat-avg"
                  >
                    {"0%"}
                  </div>
                </div>
                <div
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "14px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--txt3)",
                      marginBottom: "4px",
                    }}
                  >
                    {"رصيد المحفظة"}
                  </div>
                  <div
                    style={{
                      fontSize: "1.4rem",
                      fontWeight: "800",
                      color: "#ec4899",
                    }}
                    id="sp-stat-balance"
                  >
                    {"0 ج.م"}
                  </div>
                </div>
                <div
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "14px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--txt3)",
                      marginBottom: "4px",
                    }}
                  >
                    {"مرات حضور السنتر"}
                  </div>
                  <div
                    style={{
                      fontSize: "1.4rem",
                      fontWeight: "800",
                      color: "#8b5cf6",
                    }}
                    id="sp-stat-attend"
                  >
                    {"0"}
                  </div>
                </div>
              </div>
              <h4
                style={{
                  margin: "0 0 14px",
                  fontSize: "0.95rem",
                  fontWeight: "700",
                  color: "var(--txt)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <i className="ti ti-id" style={{ color: "#3b82f6" }} />
                {" البيانات الشخصية والتواصل\n                        "}
              </h4>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "12px",
                  marginBottom: "22px",
                }}
              >
                <div className="sp-info-box">
                  <span className="sp-lbl">{"رقم هاتف الطالب"}</span>
                  <div
                    className="sp-val"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      id="sp-phone"
                      style={{ direction: "ltr", fontFamily: "monospace" }}
                    >
                      {"-"}
                    </span>
                    <a
                      id="sp-phone-link"
                      href="#"
                      className="sp-act-link"
                      title="اتصال"
                    >
                      <i className="ti ti-phone" />
                    </a>
                  </div>
                </div>
                <div className="sp-info-box">
                  <span className="sp-lbl">{"رقم ولي الأمر"}</span>
                  <div
                    className="sp-val"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      id="sp-parent-phone"
                      style={{ direction: "ltr", fontFamily: "monospace" }}
                    >
                      {"-"}
                    </span>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <a
                        id="sp-parent-whatsapp"
                        href="#"
                        target="_blank"
                        className="sp-act-link"
                        style={{ color: "#22c55e" }}
                        title="محادثة واتساب"
                      >
                        <i className="ti ti-brand-whatsapp" />
                      </a>
                      <a
                        id="sp-parent-phone-link"
                        href="#"
                        className="sp-act-link"
                        title="اتصال"
                      >
                        <i className="ti ti-phone" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="sp-info-box">
                  <span className="sp-lbl">{"الرقم القومي (14 رقم)"}</span>
                  <div
                    className="sp-val"
                    id="sp-national-id"
                    style={{ direction: "ltr", fontFamily: "monospace" }}
                  >
                    {"-"}
                  </div>
                </div>
                <div className="sp-info-box">
                  <span className="sp-lbl">{"المحافظة"}</span>
                  <div className="sp-val" id="sp-gov">
                    {"-"}
                  </div>
                </div>
                <div className="sp-info-box">
                  <span className="sp-lbl">{"تاريخ الميلاد"}</span>
                  <div className="sp-val" id="sp-birthdate">
                    {"-"}
                  </div>
                </div>
                <div className="sp-info-box">
                  <span className="sp-lbl">{"اللغة الثانية"}</span>
                  <div className="sp-val" id="sp-lang">
                    {"-"}
                  </div>
                </div>
                <div className="sp-info-box">
                  <span className="sp-lbl">{"آخر نشاط على المنصة"}</span>
                  <div
                    className="sp-val"
                    id="sp-last-active"
                    style={{ fontSize: "12px" }}
                  >
                    {"-"}
                  </div>
                </div>
                <div className="sp-info-box">
                  <span className="sp-lbl">{"المعلمون المتابعون"}</span>
                  <div className="sp-val" id="sp-followed-count">
                    {"0 معلم"}
                  </div>
                </div>
              </div>
            </div>
            <div
              id="sp-videos"
              className="sp-tab-pane"
              style={{ display: "none" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                  marginBottom: "16px",
                }}
              >
                <p style={{ margin: "0", color: "var(--txt2)" }}>
                  {"يمكنك إيقاف وصول هذا الطالب إلى كورس أو محاضرة بعينها."}
                </p>
                <button
                  type="button"
                  className="topbar-btn"
                  onClick={function (event) {
                    const result = function (event) {
                      manageStudentContentAccess();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-lock-access" />
                  {" إدارة إتاحة المحتوى\n                            "}
                </button>
              </div>
              <div id="sp-videos-container" />
            </div>
            <div
              id="sp-exams"
              className="sp-tab-pane"
              style={{ display: "none" }}
            >
              <div id="sp-exams-container" />
            </div>
            <div
              id="sp-attendance"
              className="sp-tab-pane"
              style={{ display: "none" }}
            >
              <div id="sp-attendance-container" />
            </div>
            <div
              id="sp-devices"
              className="sp-tab-pane"
              style={{ display: "none" }}
            >
              <div id="sp-devices-container" />
            </div>
          </div>
          <div
            style={{
              padding: "12px 24px",
              background: "var(--bg)",
              borderTop: "1px solid var(--border)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: "11px", color: "var(--txt3)" }}>
              {"معرف الطالب: "}
              <code
                id="sp-userid"
                style={{
                  userSelect: "all",
                  fontSize: "11px",
                  background: "rgba(0,0,0,0.06)",
                  padding: "2px 6px",
                  borderRadius: "4px",
                }}
              >
                {"-"}
              </code>
            </span>
            <button
              className="edge-button edge-button--secondary btn-ghost"
              onClick={function (event) {
                const result = function (event) {
                  closeStudentProfileModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              style={{ padding: "6px 16px", fontSize: "13px" }}
            >
              {"إغلاق"}
            </button>
          </div>
        </div>
      </div>
      <div id="toast-container" />
    </React.Fragment>
  );
}
