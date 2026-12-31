import React from "react";
function navClass(base, href, active) {
  return base + (href === active ? " active" : "");
}
export default function CatalogHeader({ active }) {
  return (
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
        <div className="header-center">
          <a href="/" className={navClass("nav-link-item", "/", active)}>
            {"الرئيسية"}
          </a>
          <a
            href="teachers"
            className={navClass("nav-link-item", "teachers", active)}
          >
            {"المعلمين"}
          </a>
          <a
            href="subjects"
            className={navClass("nav-link-item", "subjects", active)}
          >
            {"المواد الدراسية"}
          </a>
          <a
            href="courses"
            className={navClass("nav-link-item", "courses", active)}
          >
            {"الكورسات"}
          </a>
          <a
            href="exams"
            className={navClass("nav-link-item", "exams", active)}
          >
            {"الامتحانات"}
          </a>
          <a
            href="play-study"
            className={navClass(
              "nav-link-item play-study-nav-btn",
              "play-study",
              active,
            )}
          >
            {"🎮 Play & Study"}
          </a>
          <a
            href="admin"
            className={navClass(
              "nav-link-item admin-portal-nav-btn",
              "admin",
              active,
            )}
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
              <span id="navUserName">{"الطالب"}</span>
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
                  "\n                        👑 صفحة الادمن\n                    "
                }
              </a>
              <a href="profile" className="menu-item">
                {"👤 البروفايل"}
              </a>
              <div className="menu-item balance-item">
                <span>{"💰 الرصيد:"}</span>
                <span id="userPoints">{"0"}</span>
                {" ج.م\n                    "}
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
          className={navClass("mobile-nav-link", "admin", active)}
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
        <a href="/" className={navClass("mobile-nav-link", "/", active)}>
          {"🏠 الرئيسية"}
        </a>
        <a
          href="teachers"
          className={navClass("mobile-nav-link", "teachers", active)}
        >
          {"👨‍🏫 المعلمين"}
        </a>
        <a
          href="subjects"
          className={navClass("mobile-nav-link", "subjects", active)}
        >
          {"📚 المواد الدراسية"}
        </a>
        <a
          href="courses"
          className={navClass("mobile-nav-link", "courses", active)}
        >
          {"🎥 الكورسات"}
        </a>
        <a
          href="exams"
          className={navClass("mobile-nav-link", "exams", active)}
        >
          {"📝 الامتحانات"}
        </a>
        <a
          href="play-study"
          className={navClass(
            "mobile-nav-link play-study-nav-btn",
            "play-study",
            active,
          )}
        >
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
          <a
            href="profile"
            className={navClass("mobile-nav-link", "profile", active)}
          >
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
  );
}
