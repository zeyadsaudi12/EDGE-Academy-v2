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
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </button>
          </div>
          <nav className="header-center" aria-label="التنقل الرئيسي">
            <a href="/" className="nav-link-item">
              {"الرئيسية"}
            </a>
            <a href="teachers" className="nav-link-item">
              {"المعلمين"}
            </a>
            <a href="subjects" className="nav-link-item">
              {"المواد الدراسية"}
            </a>
            <a href="courses" className="nav-link-item active">
              {"الكورسات"}
            </a>
            <a href="exams" className="nav-link-item">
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
              <i className="fas fa-crown" aria-hidden="true" />
              {" صفحة الادمن\n            "}
            </a>
          </nav>
          <div className="header-left">
            <nav
              className="header-actions"
              id="authActions"
              aria-label="حساب الزائر"
            >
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
                <span id="navUserName">{"الطالب"}</span>
                <span className="user-icon-circle">{"👤"}</span>
              </button>
              <div className="user-dropdown-menu" id="userMenu">
                <a
                  href="admin"
                  className="menu-item"
                  id="adminMenuLink"
                  style={{ display: "none" }}
                >
                  {"👑 صفحة الادمن"}
                </a>
                <a href="profile" className="menu-item">
                  {"👤 البروفايل"}
                </a>
                <div className="menu-item balance-item">
                  <span>{"💰 الرصيد:"}</span> <span id="userPoints">{"0"}</span>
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
              className="hamburger-btn"
              onClick={function (event) {
                const result = function (event) {
                  toggleMobileMenu();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              aria-label="القائمة"
            >
              <i className="fas fa-bars" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="mobile-nav-menu" id="mobileNavMenu">
          <a
            href="admin"
            className="mobile-nav-link"
            id="mobileAdminLink"
            style={{ display: "none" }}
          >
            {"👑 صفحة الادمن"}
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
          <a href="courses" className="mobile-nav-link active">
            {"🎥 الكورسات"}
          </a>
          <a href="exams" className="mobile-nav-link">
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
      <div className="watch-page-root">
        <div className="watch-left-col">
          <div className="watch-top-bar">
            <button
              type="button"
              className="watch-back-btn"
              id="watchBackBtn"
              onClick={function (event) {
                const result = function (event) {
                  goBackFromWatch();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              aria-label="الرجوع للصفحة السابقة"
            >
              <i className="fas fa-arrow-right" aria-hidden="true" />
              <span>{"رجوع"}</span>
            </button>
          </div>
          <div className="video-theater">
            <div className="video-secure-container" id="videoContainer">
              <video
                id="secureVideo"
                preload="metadata"
                playsInline=""
                xWebkitAirplay="deny"
                disablePictureInPicture=""
                disableRemotePlayback=""
                controlsList="nodownload nofullscreen noremoteplayback"
              />
              <div className="video-watermark" id="videoWatermark" />
              <div
                id="examPrerequisiteOverlay"
                style={{
                  display: "none",
                  position: "absolute",
                  inset: "0",
                  zIndex: "9999",
                  background: "rgba(11, 12, 16, 0.97)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "inherit",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  padding: "30px 24px",
                  color: "#fff",
                }}
              >
                <div
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    background: "rgba(221, 168, 82, 0.15)",
                    border: "2px solid #dda852",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "2rem",
                    marginBottom: "16px",
                    color: "#dda852",
                  }}
                >
                  {"\n                        🔒\n                    "}
                </div>
                <h2
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: "800",
                    marginBottom: "8px",
                    color: "#fff",
                  }}
                >
                  {"المحاضرة مقفولة باشتراط امتحان قبلي"}
                </h2>
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "#a2a8c3",
                    maxWidth: "480px",
                    marginBottom: "16px",
                    lineHeight: "1.6",
                  }}
                >
                  {
                    "\n                        لا يمكنك مشاهدة هذه المحاضرة إلا بعد اجتياز الامتحان القبلي أولاً بنسبة "
                  }
                  <strong>{"50% على الأقل"}</strong>
                  {" لضمان استيعابك للمحتوى.\n                    "}
                </p>
                <div
                  id="examPrerequisiteStatus"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    padding: "12px 20px",
                    marginBottom: "22px",
                    fontSize: "0.9rem",
                    color: "#f1f3f9",
                  }}
                >
                  {
                    "\n                        جاري فحص حالة الامتحان...\n                    "
                  }
                </div>
                <a
                  id="examPrerequisiteBtn"
                  href="exams"
                  style={{
                    background: "#FF5A1F",
                    color: "#ffffff",
                    fontWeight: "800",
                    padding: "14px 32px",
                    borderRadius: "50px",
                    textDecoration: "none",
                    fontSize: "1rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    boxShadow: "0 8px 24px rgba(221, 168, 82, 0.35)",
                    transition: "transform 0.2s",
                  }}
                >
                  <span>{"ابدأ الامتحان الآن"}</span>
                  <i className="fas fa-arrow-left" />
                </a>
              </div>
              <div className="video-loading-overlay" id="loadingOverlay">
                <div className="loading-spinner" />
                <p className="loading-text">{"جاري تحميل المحاضرة..."}</p>
              </div>
              <div className="custom-video-controls">
                <div className="video-progress-wrapper">
                  <div className="video-progress-fill" id="progressFill" />
                </div>
                <div className="controls-row">
                  <div className="controls-left">
                    <button className="ctrl-btn play-btn" id="playBtn">
                      {"▶"}
                    </button>
                    <div className="volume-wrapper">
                      <button className="ctrl-btn" id="volumeBtn">
                        {"🔊"}
                      </button>
                      <input
                        type="range"
                        className="volume-slider"
                        id="volumeSlider"
                        min="0"
                        max="1"
                        step="0.05"
                        defaultValue="1"
                      />
                    </div>
                    <span className="time-display" id="timeDisplay">
                      {"00:00 / 00:00"}
                    </span>
                  </div>
                  <div className="controls-right">
                    <div style={{ position: "relative" }}>
                      <button className="quality-badge" id="speedBtn">
                        {"1x"}
                      </button>
                      <div className="quality-menu" id="speedMenu">
                        <button className="quality-option" data-speed="0.75">
                          {"0.75x"}
                        </button>
                        <button
                          className="quality-option active"
                          data-speed="1"
                        >
                          {"1x عادي"}
                        </button>
                        <button className="quality-option" data-speed="1.25">
                          {"1.25x"}
                        </button>
                        <button className="quality-option" data-speed="1.5">
                          {"1.5x"}
                        </button>
                        <button className="quality-option" data-speed="2">
                          {"2x"}
                        </button>
                      </div>
                    </div>
                    <button
                      className="ctrl-btn"
                      id="fullscreenBtn"
                      title="ملء الشاشة"
                    >
                      {"⛶"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="watch-details-area">
            <div className="watch-info-cards">
              <div className="info-card ic-views">
                <div className="ic-icon">{"👁"}</div>
                <div className="ic-text">
                  <h5>{"المشاهدات المتبقية"}</h5>
                  <strong id="remainingViews">{"3"}</strong>
                  {" مشاهدة\n                    "}
                </div>
              </div>
              <div className="info-card ic-rules">
                <div className="ic-icon">{"🚫"}</div>
                <div className="ic-text">
                  <h5>{"قيود"}</h5>
                  <strong>{"تصوير  • حفظ"}</strong>
                </div>
              </div>
              <div className="info-card ic-secure">
                <div className="ic-icon">{"🛡"}</div>
                <div className="ic-text">
                  <h5>{"الحماية"}</h5>
                  <strong>{"مفعّلة - v3"}</strong>
                </div>
              </div>
            </div>
            <div className="watch-title-block">
              <h1 className="watch-video-title" id="videoTitle">
                {"جاري التحميل..."}
              </h1>
              <div className="watch-meta-bar">
                <div className="watch-teacher-info">
                  <img
                    src="imges/man.webp"
                    id="teacherAvatar"
                    className="watch-teacher-avatar"
                    alt="المدرس"
                    onError={function (event) {
                      const result = function (event) {
                        this.onerror = null;
                        this.src = "imges/man.webp";
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  />
                  <div className="watch-teacher-text">
                    <h4 id="teacherName">{"-"}</h4>
                    <span id="teacherSubject">{"-"}</span>
                  </div>
                  <button
                    id="followBtn"
                    onClick={function (event) {
                      const result = function (event) {
                        toggleFollow();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="watch-follow-btn"
                  >
                    {"متابعة"}
                  </button>
                </div>
                <div className="watch-action-btns">
                  <button
                    id="likeBtn"
                    onClick={function (event) {
                      const result = function (event) {
                        toggleLike();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    className="watch-like-btn"
                  >
                    <i className="far fa-thumbs-up" id="likeIcon" />
                    <span id="likesCount">{"0"}</span>
                  </button>
                </div>
              </div>
            </div>
            <div
              className="watch-ask-question-block"
              style={{
                marginTop: "25px",
                background: "var(--surface-alt)",
                padding: "20px",
                borderRadius: "16px",
                border: "1px solid var(--border)",
              }}
            >
              <h3
                style={{
                  fontSize: "1.15rem",
                  marginBottom: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <i
                  className="fas fa-question-circle"
                  style={{ color: "var(--primary)" }}
                />
                {
                  "\n                    هل لديك سؤال حول هذه المحاضرة؟\n                "
                }
              </h3>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--gray)",
                  marginBottom: "15px",
                }}
              >
                {
                  "\n                    اكتب سؤالك وسيتم إرساله للمنصة، وسيقوم المدرس بالرد عليك عبر الواتساب لاحقاً بشكل خاص.\n                "
                }
              </p>
              <textarea
                id="studentQuestionText"
                rows="3"
                placeholder="اكتب سؤالك هنا بوضوح..."
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  background: "var(--surface)",
                  color: "var(--text-dark)",
                  fontFamily: "inherit",
                  fontSize: "0.95rem",
                  resize: "vertical",
                  marginBottom: "15px",
                  outline: "none",
                }}
              />
              <button
                onClick={function (event) {
                  const result = function (event) {
                    submitVideoQuestion();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                id="submitQuestionBtn"
                style={{
                  background: "var(--primary)",
                  color: "#fff",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  fontSize: "0.95rem",
                  fontWeight: "700",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.3s",
                }}
              >
                <i className="fas fa-paper-plane" />
                {" إرسال السؤال للمدرس\n                "}
              </button>
            </div>
            <div
              className="watch-attachments-block"
              id="watchAttachmentsBlock"
              style={{
                marginTop: "25px",
                background: "var(--surface-alt)",
                padding: "22px",
                borderRadius: "18px",
                border: "1.5px solid var(--border)",
                display: "none",
              }}
            >
              <h3
                style={{
                  fontSize: "1.15rem",
                  marginBottom: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "var(--text-dark)",
                }}
              >
                <i
                  className="fas fa-folder-open"
                  style={{ color: "#dda852" }}
                />
                {
                  "\n                    مرفقات ومصادر المحاضرة للتحميل\n                "
                }
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div id="bookletFilesContainer" style={{ display: "none" }}>
                  <h5
                    style={{
                      fontSize: "0.92rem",
                      color: "#2ec4b6",
                      marginBottom: "8px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <i className="fas fa-book" />
                    {" المذكرة والشروحات:\n                        "}
                  </h5>
                  <div
                    id="bookletFilesList"
                    style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}
                  />
                </div>
                <div id="homeworkFilesContainer" style={{ display: "none" }}>
                  <h5
                    style={{
                      fontSize: "0.92rem",
                      color: "#f4a261",
                      marginBottom: "8px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <i className="fas fa-tasks" />
                    {" الواجب والتدريبات:\n                        "}
                  </h5>
                  <div
                    id="homeworkFilesList"
                    style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}
                  />
                </div>
              </div>
            </div>
            <br />
            <div
              id="examBtnContainer"
              style={{ display: "none", marginBottom: "20px" }}
            >
              <button
                onClick={function (event) {
                  const result = function (event) {
                    goToSecureExam();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                className="secure-exam-btn"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  width: "100%",
                  padding: "16px",
                  background: "#1A6BDB",
                  color: "#fff",
                  border: "none",
                  borderRadius: "14px",
                  fontSize: "1.1rem",
                  fontWeight: "800",
                  cursor: "pointer",
                  boxShadow: "0 8px 24px rgba(221, 168, 82, 0.35)",
                  transition: "all 0.3s ease",
                  fontFamily: "inherit",
                }}
              >
                <span style={{ fontSize: "1.3rem" }}>{"📝"}</span>
                {" دخول الامتحان المؤمن للمحاضرة\n                "}
              </button>
            </div>
            <div className="watch-rules-banner">
              <div className="rules-label">
                <i className="fas fa-shield-alt" />
                {"\n                    قواعد المشاهدة:\n                "}
              </div>
              <div className="rules-tags">
                <span className="rule-tag">
                  <i className="fas fa-ban" />
                  {" ممنوع التصوير"}
                </span>
                <span className="rule-tag">
                  <i className="fas fa-download" />
                  {" ممنوع التحميل"}
                </span>
                <span className="rule-tag">
                  <i className="fas fa-share-square" />
                  {" ممنوع المشاركة"}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="watch-right-col" id="rightColumn">
          <div className="right-col-header">
            <h3>
              <i className="fas fa-list" style={{ color: "#dda852" }} />
              <span id="playlistTitle">{"قائمة التشغيل"}</span>
            </h3>
            <div className="col-subtitle" id="playlistCount">
              {"جاري التحميل..."}
            </div>
          </div>
          <div className="playlist-scroll-area" id="playlistVideos">
            <div className="watch-empty-col">
              <div
                className="loading-spinner"
                style={{ width: "34px", height: "34px", borderWidth: "3px" }}
              />
              <span>{"جاري التحميل..."}</span>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}
