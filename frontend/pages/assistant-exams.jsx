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
            <a href="attendance" className="nav-link-item ">
              {"📲 بوابة الحضور"}
            </a>
            <a href="assistant" className="nav-link-item ">
              {"💬 أسئلة الطلاب"}
            </a>
            <a
              href="assistant-exams"
              className="nav-link-item active"
              style={{ color: "var(--primary)", fontWeight: "800" }}
            >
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
          <a href="attendance" className="mobile-nav-link ">
            {"📲 بوابة الحضور السريع"}
          </a>
          <a href="assistant" className="mobile-nav-link ">
            {"💬 أسئلة الطلاب"}
          </a>
          <a href="assistant-exams" className="mobile-nav-link active">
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
      <main className="container">
        <section id="examsSection">
          <div className="filter-panel">
            <div className="filter-group">
              <div className="filter-label">
                <i className="ti ti-filter" />
                {" المرحلة / الصف:\n                "}
              </div>
              <select
                id="gradeSelect"
                className="select-input"
                onChange={function (event) {
                  const result = function (event) {
                    applyFilters();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <option value="all">{"كل المراحل"}</option>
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
              <input
                type="text"
                id="searchInput"
                className="text-input"
                placeholder="بحث باسم الامتحان أو المادة..."
                onInput={function (event) {
                  const result = function (event) {
                    applyFilters();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              />
            </div>
            <div className="stats-strip">
              <div className="stat-chip">
                <span>{"عدد الامتحانات:"}</span>
                <strong id="examsCount">{"0"}</strong>
              </div>
              <div className="stat-chip">
                <span>{"إجمالي الإجابات:"}</span>
                <strong id="totalResultsCount">{"0"}</strong>
              </div>
              <button
                className="back-to-exams-btn"
                onClick={function (event) {
                  const result = function (event) {
                    loadExams();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                title="تحديث"
              >
                <i className="ti ti-refresh" />
                {" تحديث\n                "}
              </button>
            </div>
          </div>
          <div id="examsGrid" className="exams-grid">
            <div className="empty-state">
              <i className="ti ti-loader-2 ti-spin" />
              <h3>{"جاري تحميل الامتحانات..."}</h3>
            </div>
          </div>
        </section>
        <section id="resultsSection" className="results-section">
          <div className="results-header-card">
            <div className="results-header-info">
              <h2 id="activeExamTitle">
                <i className="ti ti-file-text" />
                {" نتائج الامتحان\n                "}
              </h2>
              <div className="exam-meta-row" id="activeExamMeta" />
            </div>
            <div className="results-toolbar">
              <button
                className="export-btn"
                onClick={function (event) {
                  const result = function (event) {
                    exportResultsCSV();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <i className="ti ti-file-spreadsheet" />
                {" تصدير إكسيل\n                "}
              </button>
              <button
                className="back-to-exams-btn"
                onClick={function (event) {
                  const result = function (event) {
                    showExamsList();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <i className="ti ti-arrow-right" />
                {" الرجوع لقائمة الامتحانات\n                "}
              </button>
            </div>
          </div>
          <div className="filter-panel" style={{ marginBottom: "16px" }}>
            <div className="filter-group">
              <input
                type="text"
                id="studentSearchInput"
                className="text-input"
                placeholder="بحث باسم الطالب أو الهاتف..."
                onInput={function (event) {
                  const result = function (event) {
                    filterResultsTable();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              />
              <select
                id="statusFilterSelect"
                className="select-input"
                onChange={function (event) {
                  const result = function (event) {
                    filterResultsTable();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <option value="all">{"كل الحالات"}</option>
                <option value="pending">{"بانتظار تصحيح المقالي"}</option>
                <option value="graded">{"تم التصحيح بالكامل"}</option>
              </select>
            </div>
            <div className="stats-strip">
              <div className="stat-chip">
                <span>{"الطلاب الممتحنين:"}</span>
                <strong id="studentsCount">{"0"}</strong>
              </div>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{"#"}</th>
                  <th>{"الطالب"}</th>
                  <th>{"رقم الهاتف"}</th>
                  <th>{"الدرجة"}</th>
                  <th>{"النسبة"}</th>
                  <th>{"حالة التصحيح"}</th>
                  <th>{"تاريخ التسليم"}</th>
                  <th style={{ textAlign: "center" }}>{"الإجراءات"}</th>
                </tr>
              </thead>
              <tbody id="resultsTableBody" />
            </table>
          </div>
        </section>
      </main>
      <div className="modal-overlay" id="gradeEssayModal">
        <div className="modal-card">
          <div className="modal-header">
            <h3>
              <i
                className="ti ti-checklist"
                style={{ color: "var(--primary)" }}
              />
              {" تصحيح الأسئلة المقالية"}
            </h3>
            <button
              className="modal-close-btn"
              onClick={function (event) {
                const result = function (event) {
                  closeGradeModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              {"×"}
            </button>
          </div>
          <div className="modal-body">
            <div
              style={{
                background: "var(--surface2)",
                padding: "10px 14px",
                borderRadius: "10px",
                marginBottom: "16px",
                fontSize: "0.9rem",
              }}
            >
              {"\n                طالب: "}
              <strong
                id="modalStudentName"
                style={{ color: "var(--primary)" }}
              />
            </div>
            <div id="essayGradingFields" />
          </div>
          <div className="modal-footer">
            <button
              className="back-to-exams-btn"
              onClick={function (event) {
                const result = function (event) {
                  closeGradeModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              {"إلغاء"}
            </button>
            <button
              className="view-results-btn"
              onClick={function (event) {
                const result = function (event) {
                  saveEssayGrades();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-device-floppy" />
              {" حفظ الدرجات واعتماد النتيجة\n            "}
            </button>
          </div>
        </div>
      </div>
      <div className="modal-overlay" id="confirmModal">
        <div className="modal-card" style={{ maxWidth: "440px" }}>
          <div className="modal-header">
            <h3 id="confirmTitle" style={{ color: "var(--red)" }}>
              {"تأكيد الإجراء"}
            </h3>
            <button
              className="modal-close-btn"
              onClick={function (event) {
                const result = function (event) {
                  closeConfirmModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              {"×"}
            </button>
          </div>
          <div className="modal-body">
            <p
              id="confirmMessage"
              style={{
                color: "var(--txt)",
                lineHeight: "1.6",
                fontSize: "0.95rem",
              }}
            />
          </div>
          <div className="modal-footer">
            <button
              className="back-to-exams-btn"
              onClick={function (event) {
                const result = function (event) {
                  closeConfirmModal();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              {"تراجع"}
            </button>
            <button
              className="btn-action btn-reset"
              id="confirmActionBtn"
              style={{ padding: "9px 18px" }}
            >
              {"\n                تأكيد\n            "}
            </button>
          </div>
        </div>
      </div>
      <div className="toast-container" id="toastContainer" />
    </React.Fragment>
  );
}
