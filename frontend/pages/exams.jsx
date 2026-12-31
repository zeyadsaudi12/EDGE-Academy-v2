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
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </button>
          </div>
          <div className="header-center">
            <a href="/" className="nav-link-item">
              {"الرئيسية"}
            </a>
            <a href="teachers" className="nav-link-item">
              {"المعلمين"}
            </a>
            <a href="subjects" className="nav-link-item">
              {"المواد الدراسية"}
            </a>
            <a href="courses" className="nav-link-item">
              {"الكورسات"}
            </a>
            <a href="exams" className="nav-link-item active">
              {"الامتحانات"}
            </a>
            <a href="play-study" className="nav-link-item play-study-nav-btn">
              {"🎮 Play & Study"}
            </a>
            <a
              href="admin"
              className="nav-link-item admin-portal-nav-btn"
              id="adminPortalNavBtn"
              style={{ display: "none" }}
            >
              <i className="fas fa-crown" />
              {" صفحة الادمن\n            "}
            </a>
          </div>
          <div className="header-left">
            <nav className="header-actions" id="authActions">
              <a
                href="login"
                className="edge-button edge-button--secondary btn-outline"
              >
                {"تسجيل الدخول"}
              </a>
              <a
                href="register"
                className="edge-button edge-button--primary btn-fill"
              >
                {"سجل الآن"}
              </a>
            </nav>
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
                <span id="navUserName">{"حسابي"}</span>
                <div className="user-icon-circle">{"👤"}</div>
              </button>
              <div className="user-dropdown-menu" id="userMenu">
                <a
                  href="admin"
                  className="menu-item"
                  id="adminMenuLink"
                  style={{
                    display: "none",
                    color: "#e76f51",
                    fontWeight: "800",
                    borderBottom: "1px dashed var(--border)",
                  }}
                >
                  {
                    "\n                            👑 صفحة الادمن\n                        "
                  }
                </a>
                <a href="profile" className="menu-item">
                  {"👤 البروفايل"}
                </a>
                <div className="menu-item balance-item">
                  <span>{"💰 الرصيد:"}</span>
                  <span id="userPoints">{"0"}</span>
                  {" ج.م\n                        "}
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
            href="admin"
            className="mobile-nav-link"
            id="mobileAdminLink"
            style={{
              display: "none",
              color: "#e76f51",
              fontWeight: "800",
              background: "rgba(231,111,81,0.1)",
              borderRadius: "8px",
              margin: "4px 0",
            }}
          >
            {"\n            👑 صفحة الادمن\n        "}
          </a>
          <a href="/" className="mobile-nav-link">
            {"🏠 الرئيسية"}
          </a>
          <a href="teachers" className="mobile-nav-link">
            {"👨‍🏫 المعلمين"}
          </a>
          <a href="subjects" className="mobile-nav-link">
            {"📚 المواد الدراسية"}
          </a>
          <a href="courses" className="mobile-nav-link">
            {"🎥 الكورسات"}
          </a>
          <a href="exams" className="mobile-nav-link active">
            {"📝 الامتحانات"}
          </a>
          <a href="play-study" className="mobile-nav-link play-study-nav-btn">
            {"🎮 Play & Study"}
          </a>
          <div className="mobile-menu-auth" id="mobileAuthGuest">
            <a
              href="login"
              className="edge-button edge-button--secondary btn-outline"
              style={{ textAlign: "center" }}
            >
              {"تسجيل الدخول"}
            </a>
            <a
              href="register"
              className="edge-button edge-button--primary btn-fill"
              style={{ textAlign: "center" }}
            >
              {"سجل الآن"}
            </a>
          </div>
          <div
            className="mobile-menu-auth"
            id="mobileAuthUser"
            style={{ display: "none" }}
          >
            <a href="profile" className="mobile-nav-link">
              {"👤 البروفايل"}
            </a>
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
                color: "var(--text-dark)",
                fontFamily: "inherit",
              }}
            >
              {"🚪 تسجيل خروج"}
            </button>
          </div>
        </div>
      </header>
      <div className="container" id="mainContainer">
        <div className="welcome-hero">
          <div>
            <h2 className="hero-title">{"📝 الامتحانات المدرسية المتاحة"}</h2>
            <p className="hero-subtitle">
              {"تختبر فهمك وتمنحك تقييماً فورياً لأدائك الدراسي"}
            </p>
          </div>
          <div className="student-pill">
            <i className="ti ti-school" />
            <span id="student-name-display">{"جاري التحميل..."}</span>
            <span id="student-grade-display" style={{ color: "var(--txt3)" }} />
          </div>
        </div>
        <div
          className="filter-section"
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          <div className="search-box" style={{ flex: "1", minWidth: "240px" }}>
            <i className="ti ti-search" />
            <input
              type="text"
              className="search-input"
              id="searchExamInput"
              placeholder="ابحث عن امتحان باسم المعلم أو المادة..."
              onInput={function (event) {
                const result = function (event) {
                  filterExams();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            />
          </div>
          <select
            className="filter-select"
            id="gradeFilter"
            onChange={function (event) {
              const result = function (event) {
                filterExams();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }}
            style={{ minWidth: "170px" }}
          >
            <option value="">{"كل الصفوف الدراسية"}</option>
            <option value="الصف الأول الثانوي">{"الصف الأول الثانوي"}</option>
            <option value="الصف الثاني الثانوي">{"الصف الثاني الثانوي"}</option>
            <option value="الصف الثالث الثانوي">{"الصف الثالث الثانوي"}</option>
            <option value="الصف الأول الإعدادي">{"الصف الأول الإعدادي"}</option>
            <option value="الصف الثاني الإعدادي">
              {"الصف الثاني الإعدادي"}
            </option>
            <option value="الصف الثالث الإعدادي">
              {"الصف الثالث الإعدادي"}
            </option>
            <option value="طالب جامعي">{"طلاب الجامعات"}</option>
          </select>
          <select
            className="filter-select"
            id="teacherFilter"
            onChange={function (event) {
              const result = function (event) {
                filterExams();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }}
            style={{ minWidth: "160px" }}
          >
            <option value="">{"كل المعلمين"}</option>
          </select>
        </div>
        <div
          id="gradeNoticeContainer"
          style={{ display: "none", marginBottom: "20px" }}
        />
        <div className="exam-grid" id="studentExamsGrid">
          <p
            style={{
              textAlign: "center",
              gridColumn: "1/-1",
              padding: "40px",
              color: "var(--txt3)",
            }}
          >
            {"جاري تحميل الامتحانات المتاحة لصفك الدراسي..."}
          </p>
        </div>
      </div>
      <div className="quiz-overlay" id="quizOverlay">
        <header className="quiz-header">
          <div>
            <h2
              style={{ fontSize: "1.25rem", fontWeight: "800" }}
              id="quizTitle"
            >
              {"اسم الامتحان"}
            </h2>
            <p
              style={{ fontSize: "0.8rem", color: "var(--txt2)" }}
              id="quizTeacher"
            >
              {"المعلم: -"}
            </p>
          </div>
          <div className="timer-badge" id="quizTimer">
            <i className="ti ti-alarm" />
            <span id="timerValue">{"00:00"}</span>
          </div>
        </header>
        <div className="quiz-workspace">
          <aside className="quiz-sidebar" aria-label="أدوات الامتحان">
            <div className="quiz-side-heading">
              <span>
                <i className="ti ti-list-numbers" />
                {" الانتقال للأسئلة"}
              </span>
              <span className="quiz-count-chip" id="quizAnsweredCount">
                {"0 مجاب"}
              </span>
            </div>
            <div className="question-nav-grid" id="questionNavGrid" />
            <hr className="quiz-side-divider" />
            <label className="scratchpad-label" htmlFor="quizScratchpad">
              <i className="ti ti-pencil" />
              {" مسودة الطالب"}
            </label>
            <p className="scratchpad-hint">
              {
                "اكتب ملاحظاتك وحساباتك هنا. المسودة خاصة بك ولا تُرسل ضمن الإجابة."
              }
            </p>
            <textarea
              id="quizScratchpad"
              className="quiz-scratchpad"
              placeholder="اكتب مسودتك هنا..."
              onInput={function (event) {
                const result = function (event) {
                  saveQuizScratchpad(this.value);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            />
          </aside>
          <main className="quiz-main-column">
            <div className="quiz-content">
              <div id="quizQuestionsContainer" />
              <div className="quiz-actions">
                <button
                  className="btn edge-button edge-button--primary"
                  style={{ background: "var(--green)", color: "#000" }}
                  onClick={function (event) {
                    const result = function (event) {
                      submitExamAnswers();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-checkbox" />
                  {" إنهاء وتقديم الامتحان\n                        "}
                </button>
                <button
                  className="btn secondary edge-button edge-button--secondary"
                  onClick={function (event) {
                    const result = function (event) {
                      confirmExitExam();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  <i className="ti ti-arrow-right" />
                  {" انسحاب من الامتحان\n                        "}
                </button>
              </div>
            </div>
          </main>
        </div>
        <div className="quiz-progress-dock" aria-live="polite">
          <div className="quiz-progress-row">
            <span>
              <i className="ti ti-progress-check" />
              {" تقدّمك في الامتحان"}
            </span>
            <div className="quiz-progress-track">
              <div className="quiz-progress-fill" id="quizProgressFill" />
            </div>
            <span className="quiz-progress-number" id="quizProgressText">
              {"0 / 0"}
            </span>
          </div>
        </div>
      </div>
      <div
        className="container"
        id="resultsContainer"
        style={{ display: "none" }}
      >
        <div className="results-box" id="resultsBox">
          <h2 style={{ marginBottom: "20px", fontWeight: "800" }}>
            {"🎉 تم تقديم الامتحان بنجاح"}
          </h2>
          <div className="progress-circle-wrapper">
            <svg className="svg-circle">
              <circle className="circle-bg" cx="80" cy="80" r="70" />
              <circle
                className="circle-progress"
                id="progressCircle"
                cx="80"
                cy="80"
                r="70"
              />
            </svg>
            <div className="circle-value" id="percentageDisplay">
              {"0%"}
            </div>
          </div>
          <div className="score-info" id="scoreDisplay">
            {"حصلت على 0 من 0"}
          </div>
          <p className="results-desc" id="resultsFeedback">
            {"أداء رائع! تم حفظ النتيجة وتصحيحها تلقائياً."}
          </p>
          <div
            style={{ display: "flex", gap: "12px", justifyContent: "center" }}
          >
            <button
              className="btn edge-button edge-button--primary"
              onClick={function (event) {
                const result = function (event) {
                  location.reload();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="ti ti-refresh" />
              {" الرجوع للرئيسية"}
            </button>
          </div>
          <div className="corrected-list" id="correctedFeedbackList">
            <h3
              style={{
                margin: "30px 0 15px",
                borderBottom: "1px solid var(--border)",
                paddingBottom: "8px",
              }}
            >
              {"📊 ورقة تصحيح الإجابات"}
            </h3>
            <div id="correctedQuestions" />
          </div>
        </div>
      </div>
      <div id="toast-container" />
      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-top">
            <div />
            <div className="footer-social">
              <span>{"تابعنا على السوشيال ميديا"}</span>
              <div className="social-icons">
                <a
                  href="https://www.tiktok.com/@edgeacademy0?is_from_webapp=1&amp;sender_device=pc"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تابع EDGE Academy على تيك توك"
                  title="تيك توك"
                >
                  <i className="fab fa-tiktok" aria-hidden="true" />
                </a>
                <a
                  href="https://www.instagram.com/edgeacademy0?fqnt=amw2Y2s2ZGhqMmJx"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تابع EDGE Academy على إنستجرام"
                  title="إنستجرام"
                >
                  <i className="fab fa-instagram" aria-hidden="true" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61594299283085&amp;sk=grid"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تابع EDGE Academy على فيسبوك"
                  title="فيسبوك"
                >
                  <i className="fab fa-facebook-f" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <hr className="footer-line" />
          <div
            className="footer-bottom"
            style={{ justifyContent: "center", textAlign: "center" }}
          >
            <div className="footer-info">
              <p>{"© 2026 EDGE Academy. جميع الحقوق محفوظة."}</p>
            </div>
          </div>
        </div>
      </footer>
    </React.Fragment>
  );
}
