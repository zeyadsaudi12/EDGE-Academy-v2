var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// frontend/pages/exams.jsx
var exams_exports = {};
__export(exams_exports, {
  default: () => Page
});
module.exports = __toCommonJS(exams_exports);
var import_react = __toESM(require("react"));
function Page() {
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("header", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "header-inner" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "header-right" }, /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "/",
      className: "header-brand",
      "aria-label": "EDGE Academy \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"
    },
    /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        src: "imges/logo-light-mode.png",
        alt: "EDGE Academy",
        className: "logo-img logo-light"
      }
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        src: "imges/logo-dark-mode.png",
        alt: "EDGE Academy",
        className: "logo-img logo-dark"
      }
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "language-switcher",
      "aria-label": "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0644\u063A\u0629",
      title: "Switch Language"
    },
    /* @__PURE__ */ import_react.default.createElement("span", null, "EN"),
    /* @__PURE__ */ import_react.default.createElement(
      "svg",
      {
        className: "lang-globe-icon",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "10" }),
      /* @__PURE__ */ import_react.default.createElement("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
      /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z" })
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-center" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "nav-link-item" }, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("a", { href: "teachers", className: "nav-link-item" }, "\u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("a", { href: "subjects", className: "nav-link-item" }, "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("a", { href: "courses", className: "nav-link-item" }, "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "exams", className: "nav-link-item active" }, "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "play-study", className: "nav-link-item play-study-nav-btn" }, "\u{1F3AE} Play & Study"), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "admin",
      className: "nav-link-item admin-portal-nav-btn",
      id: "adminPortalNavBtn",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-crown" }),
    " \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646\n            "
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-left" }, /* @__PURE__ */ import_react.default.createElement("nav", { className: "header-actions", id: "authActions" }, /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "login",
      className: "edge-button edge-button--secondary btn-outline"
    },
    "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "register",
      className: "edge-button edge-button--primary btn-fill"
    },
    "\u0633\u062C\u0644 \u0627\u0644\u0622\u0646"
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "user-dropdown-container",
      id: "userDropdownArea",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        className: "user-menu-btn",
        onClick: function(event) {
          const result = function(event2) {
            toggleUserMenu();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("span", { id: "navUserName" }, "\u062D\u0633\u0627\u0628\u064A"),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "user-icon-circle" }, "\u{1F464}")
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "user-dropdown-menu", id: "userMenu" }, /* @__PURE__ */ import_react.default.createElement(
      "a",
      {
        href: "admin",
        className: "menu-item",
        id: "adminMenuLink",
        style: {
          display: "none",
          color: "#e76f51",
          fontWeight: "800",
          borderBottom: "1px dashed var(--border)"
        }
      },
      "\n                            \u{1F451} \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646\n                        "
    ), /* @__PURE__ */ import_react.default.createElement("a", { href: "profile", className: "menu-item" }, "\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644"), /* @__PURE__ */ import_react.default.createElement("div", { className: "menu-item balance-item" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u{1F4B0} \u0627\u0644\u0631\u0635\u064A\u062F:"), /* @__PURE__ */ import_react.default.createElement("span", { id: "userPoints" }, "0"), " \u062C.\u0645\n                        "), /* @__PURE__ */ import_react.default.createElement("hr", null), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        onClick: function(event) {
          const result = function(event2) {
            handleLogout();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        className: "menu-item logout-btn"
      },
      "\u{1F6AA} \u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C"
    ))
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "theme-capsule", "aria-label": "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0645\u0638\u0647\u0631" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "theme-toggle",
      "aria-label": "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646",
      "aria-pressed": "false",
      title: "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646"
    }
  )), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "hamburger-btn",
      onClick: function(event) {
        const result = function(event2) {
          toggleMobileMenu();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      "aria-label": "\u0627\u0644\u0642\u0627\u0626\u0645\u0629"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-bars" })
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "mobile-nav-menu", id: "mobileNavMenu" }, /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "admin",
      className: "mobile-nav-link",
      id: "mobileAdminLink",
      style: {
        display: "none",
        color: "#e76f51",
        fontWeight: "800",
        background: "rgba(231,111,81,0.1)",
        borderRadius: "8px",
        margin: "4px 0"
      }
    },
    "\n            \u{1F451} \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646\n        "
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "mobile-nav-link" }, "\u{1F3E0} \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("a", { href: "teachers", className: "mobile-nav-link" }, "\u{1F468}\u200D\u{1F3EB} \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("a", { href: "subjects", className: "mobile-nav-link" }, "\u{1F4DA} \u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("a", { href: "courses", className: "mobile-nav-link" }, "\u{1F3A5} \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "exams", className: "mobile-nav-link active" }, "\u{1F4DD} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "play-study", className: "mobile-nav-link play-study-nav-btn" }, "\u{1F3AE} Play & Study"), /* @__PURE__ */ import_react.default.createElement("div", { className: "mobile-menu-auth", id: "mobileAuthGuest" }, /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "login",
      className: "edge-button edge-button--secondary btn-outline",
      style: { textAlign: "center" }
    },
    "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "register",
      className: "edge-button edge-button--primary btn-fill",
      style: { textAlign: "center" }
    },
    "\u0633\u062C\u0644 \u0627\u0644\u0622\u0646"
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "mobile-menu-auth",
      id: "mobileAuthUser",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement("a", { href: "profile", className: "mobile-nav-link" }, "\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644"),
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        onClick: function(event) {
          const result = function(event2) {
            handleLogout();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        className: "mobile-nav-link",
        style: {
          background: "none",
          border: "none",
          cursor: "pointer",
          width: "100%",
          textAlign: "right",
          color: "var(--text-dark)",
          fontFamily: "inherit"
        }
      },
      "\u{1F6AA} \u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C"
    )
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "container", id: "mainContainer" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "welcome-hero" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h2", { className: "hero-title" }, "\u{1F4DD} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0629 \u0627\u0644\u0645\u062A\u0627\u062D\u0629"), /* @__PURE__ */ import_react.default.createElement("p", { className: "hero-subtitle" }, "\u062A\u062E\u062A\u0628\u0631 \u0641\u0647\u0645\u0643 \u0648\u062A\u0645\u0646\u062D\u0643 \u062A\u0642\u064A\u064A\u0645\u0627\u064B \u0641\u0648\u0631\u064A\u0627\u064B \u0644\u0623\u062F\u0627\u0626\u0643 \u0627\u0644\u062F\u0631\u0627\u0633\u064A")), /* @__PURE__ */ import_react.default.createElement("div", { className: "student-pill" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" }), /* @__PURE__ */ import_react.default.createElement("span", { id: "student-name-display" }, "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."), /* @__PURE__ */ import_react.default.createElement("span", { id: "student-grade-display", style: { color: "var(--txt3)" } }))), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "filter-section",
      style: {
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        marginBottom: "20px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "search-box", style: { flex: "1", minWidth: "240px" } }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-search" }), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        className: "search-input",
        id: "searchExamInput",
        placeholder: "\u0627\u0628\u062D\u062B \u0639\u0646 \u0627\u0645\u062A\u062D\u0627\u0646 \u0628\u0627\u0633\u0645 \u0627\u0644\u0645\u0639\u0644\u0645 \u0623\u0648 \u0627\u0644\u0645\u0627\u062F\u0629...",
        onInput: function(event) {
          const result = function(event2) {
            filterExams();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    )),
    /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        className: "filter-select",
        id: "gradeFilter",
        onChange: function(event) {
          const result = function(event2) {
            filterExams();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: { minWidth: "170px" }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0637\u0627\u0644\u0628 \u062C\u0627\u0645\u0639\u064A" }, "\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A")
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        className: "filter-select",
        id: "teacherFilter",
        onChange: function(event) {
          const result = function(event2) {
            filterExams();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: { minWidth: "160px" }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646")
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "gradeNoticeContainer",
      style: { display: "none", marginBottom: "20px" }
    }
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "exam-grid", id: "studentExamsGrid" }, /* @__PURE__ */ import_react.default.createElement(
    "p",
    {
      style: {
        textAlign: "center",
        gridColumn: "1/-1",
        padding: "40px",
        color: "var(--txt3)"
      }
    },
    "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0644\u0635\u0641\u0643 \u0627\u0644\u062F\u0631\u0627\u0633\u064A..."
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "quiz-overlay", id: "quizOverlay" }, /* @__PURE__ */ import_react.default.createElement("header", { className: "quiz-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
    "h2",
    {
      style: { fontSize: "1.25rem", fontWeight: "800" },
      id: "quizTitle"
    },
    "\u0627\u0633\u0645 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"
  ), /* @__PURE__ */ import_react.default.createElement(
    "p",
    {
      style: { fontSize: "0.8rem", color: "var(--txt2)" },
      id: "quizTeacher"
    },
    "\u0627\u0644\u0645\u0639\u0644\u0645: -"
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "timer-badge", id: "quizTimer" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-alarm" }), /* @__PURE__ */ import_react.default.createElement("span", { id: "timerValue" }, "00:00"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "quiz-workspace" }, /* @__PURE__ */ import_react.default.createElement("aside", { className: "quiz-sidebar", "aria-label": "\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "quiz-side-heading" }, /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-list-numbers" }), " \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0644\u0644\u0623\u0633\u0626\u0644\u0629"), /* @__PURE__ */ import_react.default.createElement("span", { className: "quiz-count-chip", id: "quizAnsweredCount" }, "0 \u0645\u062C\u0627\u0628")), /* @__PURE__ */ import_react.default.createElement("div", { className: "question-nav-grid", id: "questionNavGrid" }), /* @__PURE__ */ import_react.default.createElement("hr", { className: "quiz-side-divider" }), /* @__PURE__ */ import_react.default.createElement("label", { className: "scratchpad-label", htmlFor: "quizScratchpad" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-pencil" }), " \u0645\u0633\u0648\u062F\u0629 \u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("p", { className: "scratchpad-hint" }, "\u0627\u0643\u062A\u0628 \u0645\u0644\u0627\u062D\u0638\u0627\u062A\u0643 \u0648\u062D\u0633\u0627\u0628\u0627\u062A\u0643 \u0647\u0646\u0627. \u0627\u0644\u0645\u0633\u0648\u062F\u0629 \u062E\u0627\u0635\u0629 \u0628\u0643 \u0648\u0644\u0627 \u062A\u064F\u0631\u0633\u0644 \u0636\u0645\u0646 \u0627\u0644\u0625\u062C\u0627\u0628\u0629."), /* @__PURE__ */ import_react.default.createElement(
    "textarea",
    {
      id: "quizScratchpad",
      className: "quiz-scratchpad",
      placeholder: "\u0627\u0643\u062A\u0628 \u0645\u0633\u0648\u062F\u062A\u0643 \u0647\u0646\u0627...",
      onInput: function(event) {
        const result = function(event2) {
          saveQuizScratchpad(this.value);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  )), /* @__PURE__ */ import_react.default.createElement("main", { className: "quiz-main-column" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "quiz-content" }, /* @__PURE__ */ import_react.default.createElement("div", { id: "quizQuestionsContainer" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "quiz-actions" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "btn edge-button edge-button--primary",
      style: { background: "var(--green)", color: "#000" },
      onClick: function(event) {
        const result = function(event2) {
          submitExamAnswers();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-checkbox" }),
    " \u0625\u0646\u0647\u0627\u0621 \u0648\u062A\u0642\u062F\u064A\u0645 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\n                        "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "btn secondary edge-button edge-button--secondary",
      onClick: function(event) {
        const result = function(event2) {
          confirmExitExam();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrow-right" }),
    " \u0627\u0646\u0633\u062D\u0627\u0628 \u0645\u0646 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\n                        "
  ))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "quiz-progress-dock", "aria-live": "polite" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "quiz-progress-row" }, /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-progress-check" }), " \u062A\u0642\u062F\u0651\u0645\u0643 \u0641\u064A \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"), /* @__PURE__ */ import_react.default.createElement("div", { className: "quiz-progress-track" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "quiz-progress-fill", id: "quizProgressFill" })), /* @__PURE__ */ import_react.default.createElement("span", { className: "quiz-progress-number", id: "quizProgressText" }, "0 / 0")))), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "container",
      id: "resultsContainer",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "results-box", id: "resultsBox" }, /* @__PURE__ */ import_react.default.createElement("h2", { style: { marginBottom: "20px", fontWeight: "800" } }, "\u{1F389} \u062A\u0645 \u062A\u0642\u062F\u064A\u0645 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0628\u0646\u062C\u0627\u062D"), /* @__PURE__ */ import_react.default.createElement("div", { className: "progress-circle-wrapper" }, /* @__PURE__ */ import_react.default.createElement("svg", { className: "svg-circle" }, /* @__PURE__ */ import_react.default.createElement("circle", { className: "circle-bg", cx: "80", cy: "80", r: "70" }), /* @__PURE__ */ import_react.default.createElement(
      "circle",
      {
        className: "circle-progress",
        id: "progressCircle",
        cx: "80",
        cy: "80",
        r: "70"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "circle-value", id: "percentageDisplay" }, "0%")), /* @__PURE__ */ import_react.default.createElement("div", { className: "score-info", id: "scoreDisplay" }, "\u062D\u0635\u0644\u062A \u0639\u0644\u0649 0 \u0645\u0646 0"), /* @__PURE__ */ import_react.default.createElement("p", { className: "results-desc", id: "resultsFeedback" }, "\u0623\u062F\u0627\u0621 \u0631\u0627\u0626\u0639! \u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0648\u062A\u0635\u062D\u064A\u062D\u0647\u0627 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B."), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: { display: "flex", gap: "12px", justifyContent: "center" }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          className: "btn edge-button edge-button--primary",
          onClick: function(event) {
            const result = function(event2) {
              location.reload();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
        " \u0627\u0644\u0631\u062C\u0648\u0639 \u0644\u0644\u0631\u0626\u064A\u0633\u064A\u0629"
      )
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "corrected-list", id: "correctedFeedbackList" }, /* @__PURE__ */ import_react.default.createElement(
      "h3",
      {
        style: {
          margin: "30px 0 15px",
          borderBottom: "1px solid var(--border)",
          paddingBottom: "8px"
        }
      },
      "\u{1F4CA} \u0648\u0631\u0642\u0629 \u062A\u0635\u062D\u064A\u062D \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A"
    ), /* @__PURE__ */ import_react.default.createElement("div", { id: "correctedQuestions" })))
  ), /* @__PURE__ */ import_react.default.createElement("div", { id: "toast-container" }), /* @__PURE__ */ import_react.default.createElement("footer", { className: "site-footer" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "footer-container" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "footer-top" }, /* @__PURE__ */ import_react.default.createElement("div", null), /* @__PURE__ */ import_react.default.createElement("div", { className: "footer-social" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u062A\u0627\u0628\u0639\u0646\u0627 \u0639\u0644\u0649 \u0627\u0644\u0633\u0648\u0634\u064A\u0627\u0644 \u0645\u064A\u062F\u064A\u0627"), /* @__PURE__ */ import_react.default.createElement("div", { className: "social-icons" }, /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "https://www.tiktok.com/@edgeacademy0?is_from_webapp=1&sender_device=pc",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "\u062A\u0627\u0628\u0639 EDGE Academy \u0639\u0644\u0649 \u062A\u064A\u0643 \u062A\u0648\u0643",
      title: "\u062A\u064A\u0643 \u062A\u0648\u0643"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "fab fa-tiktok", "aria-hidden": "true" })
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "https://www.instagram.com/edgeacademy0?fqnt=amw2Y2s2ZGhqMmJx",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "\u062A\u0627\u0628\u0639 EDGE Academy \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u062C\u0631\u0627\u0645",
      title: "\u0625\u0646\u0633\u062A\u062C\u0631\u0627\u0645"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "fab fa-instagram", "aria-hidden": "true" })
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "https://www.facebook.com/profile.php?id=61594299283085&sk=grid",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "\u062A\u0627\u0628\u0639 EDGE Academy \u0639\u0644\u0649 \u0641\u064A\u0633\u0628\u0648\u0643",
      title: "\u0641\u064A\u0633\u0628\u0648\u0643"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "fab fa-facebook-f", "aria-hidden": "true" })
  )))), /* @__PURE__ */ import_react.default.createElement("hr", { className: "footer-line" }), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "footer-bottom",
      style: { justifyContent: "center", textAlign: "center" }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "footer-info" }, /* @__PURE__ */ import_react.default.createElement("p", null, "\xA9 2026 EDGE Academy. \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629."))
  ))));
}
