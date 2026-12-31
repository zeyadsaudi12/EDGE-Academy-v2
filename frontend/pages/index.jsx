import React from "react";
import HomeCatalogue from "../components/HomeCatalogue.jsx";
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
          <div className="header-center">
            <a href="/" className="nav-link-item active">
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
              <i className="fas fa-crown" />
              {" صفحة الادمن\n                "}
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
            {"\n                👑 صفحة الادمن\n            "}
          </a>
          <a href="/" className="mobile-nav-link active">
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
              {"🚪\n                    تسجيل خروج"}
            </button>
          </div>
        </div>
      </header>
      <section className="home-intro-hero" aria-labelledby="homeIntroTitle">
        <div className="home-ambient" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="home-intro-copy">
          <span className="home-intro-kicker">
            <i className="fas fa-sparkles" aria-hidden="true" />
            {" EDGE Academy"}
          </span>
          <h1 id="homeIntroTitle">
            {"منصة متكاملة فيها كل ما يحتاجه الطالب "}
            <span>{"ليتفوق"}</span>
          </h1>
          <p>
            {
              "ذاكر بطريقتك، اختار مدرسك، وتابع الكورسات والامتحانات في مكان واحد."
            }
          </p>
          <a className="home-intro-cta" href="register" hidden={true}>
            {"ابدأ رحلتك "}
            <i className="fas fa-arrow-left" aria-hidden="true" />
          </a>
        </div>
        <div className="home-intro-visual" aria-hidden="true">
          <div className="home-intro-orbit" />
          <div className="home-intro-feature home-intro-feature--right">
            <i className="fas fa-chalkboard-user" />
            <span>{"مدرسين متخصصين"}</span>
          </div>
          <div className="home-orbit-scene">
            <div className="home-orbit-platform">
              <span />
            </div>
            <div className="home-orbit-ring" />
            <img
              src="/imges/edge-orbit-assistant.svg"
              alt=""
              width="360"
              height="320"
              fetchpriority="high"
            />
          </div>
          <div className="home-intro-feature home-intro-feature--left">
            <i className="fas fa-book-open" />
            <span>{"كورسات وامتحانات"}</span>
          </div>
        </div>
      </section>
      <div
        id="adminHeroBadge"
        style={{
          display: "none",
          maxWidth: "1200px",
          margin: "18px auto 0 auto",
          padding: "0 20px",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #1e293b, #0f172a)",
            border: "1px solid #3b82f6",
            borderRadius: "14px",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            flexWrap: "wrap",
            gap: "14px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "rgba(59, 130, 246, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#60a5fa",
                fontSize: "1.3rem",
              }}
            >
              <i className="fas fa-user-shield" />
            </div>
            <div>
              <h4
                style={{
                  margin: "0",
                  color: "#f8fafc",
                  fontSize: "1.05rem",
                  fontWeight: "700",
                }}
              >
                {
                  "أهلاً بك في لوحة تحكم\n                        المسؤول (Admin)"
                }
              </h4>
              <p
                style={{
                  margin: "3px 0 0 0",
                  color: "#94a3b8",
                  fontSize: "0.85rem",
                }}
              >
                {
                  "يمكنك إدارة المنصة بكل سهولة،\n                        وجميع المحاضرات والامتحانات والكورسات مفتوحة لك بالكامل للمعاينة بدون أي قيود."
                }
              </p>
            </div>
          </div>
          <a
            href="admin"
            className="edge-button edge-button--primary btn-fill"
            style={{
              background: "#2563eb",
              color: "#fff",
              padding: "10px 22px",
              fontWeight: "700",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 4px 12px rgba(37,99,235,0.35)",
            }}
          >
            <i className="fas fa-tachometer-alt" />
            <span>{"صفحة الادمن"}</span>
          </a>
        </div>
      </div>
      <HomeCatalogue />
      <section
        className="home-faq-section"
        id="home-faq"
        aria-labelledby="homeFaqTitle"
      >
        <div className="home-faq-layout">
          <div className="home-faq-intro">
            <span className="home-section-kicker">
              <i className="fas fa-circle-question" aria-hidden="true" />
              {" أسئلة\n                    شائعة"}
            </span>
            <h2 id="homeFaqTitle">
              {"عندك سؤال؟"}
              <br />
              <span>{"إحنا جاوبنا عليه"}</span>
            </h2>
            <p>
              {
                "جمعنالك أهم الأسئلة عن EDGE Academy عشان تلاقي المعلومة بسهولة."
              }
            </p>
          </div>
          <div className="home-faq-list">
            <details
              className="home-faq-item"
              onPointerEnter={(e) => {
                if (
                  window.matchMedia("(hover: hover) and (pointer: fine)")
                    .matches
                )
                  e.currentTarget.open = true;
              }}
              onPointerLeave={(e) => {
                if (
                  window.matchMedia("(hover: hover) and (pointer: fine)")
                    .matches
                )
                  e.currentTarget.open = false;
              }}
            >
              <summary>{"إزاي أقدر أشترك في الكورسات؟"}</summary>
              <div className="home-faq-answer">
                <p>
                  {
                    "تقدر تشترك باستخدام كود التفعيل اللي بتستلمه من المدرس أو السنتر، أو باستخدام رصيد المحفظة."
                  }
                </p>
              </div>
            </details>
            <details
              className="home-faq-item"
              onPointerEnter={(e) => {
                if (
                  window.matchMedia("(hover: hover) and (pointer: fine)")
                    .matches
                )
                  e.currentTarget.open = true;
              }}
              onPointerLeave={(e) => {
                if (
                  window.matchMedia("(hover: hover) and (pointer: fine)")
                    .matches
                )
                  e.currentTarget.open = false;
              }}
            >
              <summary>{"هل هلاقي امتحانات لكل مادة؟"}</summary>
              <div className="home-faq-answer">
                <p>
                  {
                    "فيه امتحانات مستمرة في جميع المواد وامتحانات شهرية. وبعد مشاهدة كل محاضرة، هتلاقي لعبة أسئلة خاصة بها وتكسب منها نقاط."
                  }
                </p>
              </div>
            </details>
            <details
              className="home-faq-item"
              onPointerEnter={(e) => {
                if (
                  window.matchMedia("(hover: hover) and (pointer: fine)")
                    .matches
                )
                  e.currentTarget.open = true;
              }}
              onPointerLeave={(e) => {
                if (
                  window.matchMedia("(hover: hover) and (pointer: fine)")
                    .matches
                )
                  e.currentTarget.open = false;
              }}
            >
              <summary>{"ينفع أعيد الامتحان أو أراجع إجاباتي؟"}</summary>
              <div className="home-faq-answer">
                <p>
                  {
                    "عدد المحاولات وإمكانية مراجعة الإجابات بيتحددوا في إعدادات كل امتحان، وهتلاقي التفاصيل قبل ما\n                            تبدأ."
                  }
                </p>
              </div>
            </details>
            <details
              className="home-faq-item"
              onPointerEnter={(e) => {
                if (
                  window.matchMedia("(hover: hover) and (pointer: fine)")
                    .matches
                )
                  e.currentTarget.open = true;
              }}
              onPointerLeave={(e) => {
                if (
                  window.matchMedia("(hover: hover) and (pointer: fine)")
                    .matches
                )
                  e.currentTarget.open = false;
              }}
            >
              <summary>{"هل المنصة تجمع بين جميع المراحل الدراسية؟"}</summary>
              <div className="home-faq-answer">
                <p>
                  {
                    "أيوه، EDGE Academy بتجمع محتوى للمرحلة الإعدادية والثانوية والطلاب الجامعيين. كل طالب بيشوف الكورسات والمحاضرات والامتحانات المناسبة لمرحلته الدراسية والمتاحة لحسابه."
                  }
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
      <section
        className="edge-benefits-section"
        id="why-edge"
        aria-labelledby="edgeBenefitsTitle"
      >
        <div className="edge-benefits-shell">
          <div className="edge-benefits-copy">
            <span className="home-section-kicker">
              <i className="fas fa-star" aria-hidden="true" />
              {" مميزات المنصة"}
            </span>
            <h2 id="edgeBenefitsTitle">
              {"ليه تختار "}
              <span>{"EDGE Academy"}</span>
              {"؟"}
            </h2>
            <p className="edge-benefits-lead">
              {"كل اللي تحتاجه عشان تتابع دراستك وتوصل لمحتواك بسهولة."}
            </p>
            <div className="edge-benefits-grid">
              <article className="edge-benefit-card edge-benefit-card-primary">
                <span className="edge-benefit-icon">
                  <i className="fas fa-user-graduate" aria-hidden="true" />
                </span>
                <h3>{"نخبة المدرسين"}</h3>
                <p>
                  {"تعرّف على المدرسين وتخصصاتهم وافتح صفحة كل مدرس لمحتواه."}
                </p>
              </article>
              <article className="edge-benefit-card edge-benefit-card-navy">
                <span className="edge-benefit-icon">
                  <i className="fas fa-book-open" aria-hidden="true" />
                </span>
                <h3>{"كورسات منظمة"}</h3>
                <p>{"تصفح الكورسات والمحاضرات حسب المادة والصف الدراسي."}</p>
              </article>
              <article className="edge-benefit-card edge-benefit-card-navy">
                <span className="edge-benefit-icon">
                  <i className="fas fa-clipboard-check" aria-hidden="true" />
                </span>
                <h3>{"امتحانات ومراجعة"}</h3>
                <p>{"اعرف الامتحانات المتاحة وراجع نتيجتك من حسابك."}</p>
              </article>
              <article className="edge-benefit-card edge-benefit-card-light">
                <span className="edge-benefit-icon">
                  <i
                    className="fas fa-mobile-screen-button"
                    aria-hidden="true"
                  />
                </span>
                <h3>{"وصول سهل"}</h3>
                <p>
                  {
                    "استخدم المنصة من الموبايل أو الكمبيوتر وتابع دراستك من مكانك."
                  }
                </p>
              </article>
            </div>
          </div>
          <figure className="edge-benefits-visual">
            <img
              src="/imges/edge-orbit-assistant.svg"
              alt="مساعد EDGE Academy التعليمي"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <i className="fas fa-bolt" aria-hidden="true" />
              {" معاك خطوة بخطوة"}
            </figcaption>
          </figure>
        </div>
      </section>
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
              <p>
                {"© 2026 EDGE Academy. جميع الحقوق محفوظة. تطوير "}
                <a
                  href="https://www.facebook.com/share/19P6ZMcvw1/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--primary-red)",
                    textDecoration: "none",
                    fontWeight: "700",
                  }}
                >
                  {"ENG/Zeyad\n                            Mohamed"}
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </React.Fragment>
  );
}
