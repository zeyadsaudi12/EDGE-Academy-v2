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

// frontend/pages/assistant-dashboard.jsx
var assistant_dashboard_exports = {};
__export(assistant_dashboard_exports, {
  default: () => Page
});
module.exports = __toCommonJS(assistant_dashboard_exports);
var import_react = __toESM(require("react"));
function Page() {
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("header", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "header-inner" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "header-right" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "nav-back-btn",
      onClick: function(event) {
        const result = function(event2) {
          goBack();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      title: "\u0631\u062C\u0648\u0639 \u0644\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrow-right" }),
    /* @__PURE__ */ import_react.default.createElement("span", null, "\u0631\u062C\u0648\u0639")
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "assistant-hub",
      className: "header-brand",
      "aria-label": "EDGE Academy"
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
      /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-center" }, /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "assistant-dashboard",
      className: "nav-link-item active",
      style: { color: "var(--primary)", fontWeight: "800" }
    },
    "\u{1F4CA} \u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "attendance", className: "nav-link-item " }, "\u{1F4F2} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant", className: "nav-link-item " }, "\u{1F4AC} \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-exams", className: "nav-link-item " }, "\u{1F4DD} \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-hub", className: "nav-link-item " }, "\u{1F393} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F")), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-left" }, /* @__PURE__ */ import_react.default.createElement(
    "nav",
    {
      className: "header-actions",
      id: "authActions",
      style: { display: "none" }
    }
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "user-dropdown-container", id: "userDropdownArea" }, /* @__PURE__ */ import_react.default.createElement(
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
    /* @__PURE__ */ import_react.default.createElement("span", { id: "navUserName" }, "\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0645\u0639\u0644\u0645"),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "user-icon-circle" }, "\u{1F464}")
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "user-dropdown-menu", id: "userMenu" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-dashboard", className: "menu-item" }, /* @__PURE__ */ import_react.default.createElement(
    "i",
    {
      className: "ti ti-layout-dashboard",
      style: { marginLeft: "6px" }
    }
  ), " \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629\n                    "), /* @__PURE__ */ import_react.default.createElement("a", { href: "attendance", className: "menu-item" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-scan", style: { marginLeft: "6px" } }), " \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0631\u064A\u0639\n                    "), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant", className: "menu-item" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-messages", style: { marginLeft: "6px" } }), " \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628\n                    "), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-exams", className: "menu-item" }, /* @__PURE__ */ import_react.default.createElement(
    "i",
    {
      className: "ti ti-clipboard-check",
      style: { marginLeft: "6px" }
    }
  ), " \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\n                    "), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-hub", className: "menu-item" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-home", style: { marginLeft: "6px" } }), " \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\n                    "), /* @__PURE__ */ import_react.default.createElement("hr", null), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      onClick: function(event) {
        const result = function(event2) {
          handleLogout();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "menu-item logout-btn",
      style: {
        width: "100%",
        textAlign: "right",
        border: "none",
        background: "none",
        cursor: "pointer"
      }
    },
    "\n                        \u{1F6AA} \u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C\n                    "
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "theme-capsule", "aria-label": "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0645\u0638\u0647\u0631" }, /* @__PURE__ */ import_react.default.createElement(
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
      href: "javascript:void(0)",
      onClick: function(event) {
        const result = function(event2) {
          goBack();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "mobile-nav-link",
      style: {
        color: "var(--primary)",
        fontWeight: "900",
        background: "rgba(26,107,219,0.1)",
        borderRadius: "12px",
        marginBottom: "8px",
        display: "flex",
        alignItems: "center",
        gap: "8px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrow-right" }),
    " \u21A9\uFE0F \u0631\u062C\u0648\u0639 \u0644\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629\n        "
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-dashboard", className: "mobile-nav-link active" }, "\u{1F4CA} \u0644\u0648\u062D\u0629 \u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("a", { href: "attendance", className: "mobile-nav-link " }, "\u{1F4F2} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0631\u064A\u0639"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant", className: "mobile-nav-link " }, "\u{1F4AC} \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-exams", className: "mobile-nav-link " }, "\u{1F4DD} \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-hub", className: "mobile-nav-link " }, "\u{1F393} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F"), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "mobile-menu-auth",
      style: {
        borderTop: "1px solid var(--border)",
        paddingTop: "10px",
        marginTop: "8px"
      }
    },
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
          color: "#e74c3c",
          fontFamily: "inherit",
          fontWeight: "800",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }
      },
      "\n                \u{1F6AA} \u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C\n            "
    )
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-container" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "loaderArea",
      style: { textAlign: "center", padding: "80px 20px" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          width: "48px",
          height: "48px",
          border: "4px solid rgba(26,107,219,0.2)",
          borderTopColor: "#1a6bdb",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
          margin: "0 auto 16px"
        }
      }
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "h3",
      {
        style: {
          fontWeight: "800",
          fontSize: "1.1rem",
          color: "var(--text)"
        }
      },
      "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0648\u0627\u0644\u0637\u0644\u0627\u0628..."
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "mainContent",
      style: { display: "none", flexDirection: "column", gap: "22px" }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-hero-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-hero-info" }, /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        id: "teacherAvatar",
        className: "teacher-avatar-big",
        src: "imges/edge-square.jpg",
        alt: "\u0627\u0644\u0645\u0639\u0644\u0645"
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-hero-text" }, /* @__PURE__ */ import_react.default.createElement("h1", { id: "teacherName" }, "\u0623. \u0627\u0644\u0645\u0639\u0644\u0645"), /* @__PURE__ */ import_react.default.createElement("p", { id: "teacherSubject" }, "\u0644\u0648\u062D\u0629 \u0645\u062A\u0627\u0628\u0639\u0629 \u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u0627\u062F\u0629 \u0648\u0627\u0644\u0633\u0646\u0627\u062A\u0631 \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A")))),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "scope-selector-card",
        id: "scopeSelectorCard",
        "data-school-only": "true"
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "scope-header" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "scope-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-filter" })), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u062A\u062D\u062F\u064A\u062F \u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u0627\u0644\u0633\u0646\u062A\u0631"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u062D\u062F\u062F \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0648\u0627\u0644\u0633\u0646\u062A\u0631 \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0644\u0625\u0638\u0647\u0627\u0631 \u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0643\u0634\u0641 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062E\u0627\u0635 \u0628\u0647\u0645"))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "scope-grid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "scope-field" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "selectGrade" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" }), " 1. \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A *"), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          id: "selectGrade",
          className: "scope-select",
          onChange: function(event) {
            const result = function(event2) {
              onScopeGradeChange();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A --")
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "scope-field" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "selectCenter" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-building" }), " 2. \u0627\u0644\u0633\u0646\u062A\u0631 *"), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          id: "selectCenter",
          className: "scope-select",
          onChange: function(event) {
            const result = function(event2) {
              onScopeCenterChange();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          disabled: true
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0627\u0644\u0633\u0646\u062A\u0631 --")
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "scope-field" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "selectGroup" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-users-group" }), " 3. \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 (\u0627\u0644\u0645\u064A\u0639\u0627\u062F) *"), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          id: "selectGroup",
          className: "scope-select",
          onChange: function(event) {
            const result = function(event2) {
              onScopeGroupChange();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          disabled: true
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 --")
      )))
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        id: "selectionPromptArea",
        className: "selection-prompt-card",
        "data-school-only": "true"
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "prompt-icon-box" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-hand-click" })),
      /* @__PURE__ */ import_react.default.createElement("h3", null, "\u064A\u0631\u062C\u0649 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0648\u0627\u0644\u0633\u0646\u062A\u0631 \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0623\u0648\u0644\u0627\u064B"),
      /* @__PURE__ */ import_react.default.createElement("p", null, "\u0644\u0646 \u064A\u062A\u0645 \u0639\u0631\u0636 \u0623\u064A \u0628\u064A\u0627\u0646\u0627\u062A \u0623\u0648 \u0633\u062C\u0644\u0627\u062A \u0644\u0644\u0637\u0644\u0627\u0628 \u0625\u0644\u0627 \u0628\u0639\u062F \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u062B\u0644\u0627\u062B\u0629 \u0628\u0627\u0644\u0623\u0639\u0644\u0649")
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "metrics-grid",
        id: "metricsGrid",
        style: { display: "none" }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-card metric-total" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-content" }, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0625\u062C\u0645\u0627\u0644\u064A \u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633"), /* @__PURE__ */ import_react.default.createElement("div", { className: "num", id: "metricTotalStudents" }, "0")), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-icon-wrap" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-users" }))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-card metric-attend" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-content" }, /* @__PURE__ */ import_react.default.createElement("h4", { id: "metricAttendancesTitle" }, "\u062A\u0633\u062C\u064A\u0644\u0627\u062A \u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0646\u0627\u062A\u0631"), /* @__PURE__ */ import_react.default.createElement("div", { className: "num", id: "metricAttendances" }, "0")), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-icon-wrap" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-map-pin" }))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-card metric-exams" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-content" }, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u062D\u0644\u0648\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0633\u062C\u0644\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "num", id: "metricExamsDone" }, "0")), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-icon-wrap" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-checklist" }))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-card metric-views" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-content" }, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("div", { className: "num", id: "metricVideoViews" }, "0")), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-icon-wrap" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-player-play" })))
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "roster-card",
        id: "rosterCard",
        style: { display: "none" }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "roster-header" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "roster-title" }, /* @__PURE__ */ import_react.default.createElement("h2", null, /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-user-check",
          style: { color: "var(--primary)" }
        }
      ), " \u0643\u0634\u0641 \u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633 \u0648\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0627\u0633\u062A\u0639\u0631\u0627\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u0633\u062C\u0644\u064A\u0646 \u0645\u0639 \u0627\u0644\u0645\u062F\u0631\u0633\u060C \u0627\u0644\u062D\u0636\u0648\u0631 \u0641\u064A \u0627\u0644\u0633\u0646\u0627\u062A\u0631\u060C \u0648\u0627\u0644\u062A\u0641\u0627\u0639\u0644 \u0627\u0644\u0644\u062D\u0638\u064A \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629")), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            fontWeight: "800",
            fontSize: "0.92rem",
            color: "var(--text-muted)"
          }
        },
        "\n                        \u0639\u062F\u062F \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u064A\u0646: ",
        /* @__PURE__ */ import_react.default.createElement(
          "b",
          {
            id: "displayedStudentsCount",
            style: { color: "var(--primary)", fontFamily: "'Outfit'" }
          },
          "0"
        )
      )),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "filter-toolbar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "search-box" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-search" }), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          id: "searchInput",
          placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628\u060C \u0627\u0644\u0647\u0627\u062A\u0641\u060C \u0631\u0642\u0645 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631...",
          onInput: function(event) {
            const result = function(event2) {
              applyFilters();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        }
      )), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          id: "statusFilter",
          className: "filter-select",
          onChange: function(event) {
            const result = function(event2) {
              applyFilters();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "ALL" }, "\u062C\u0645\u064A\u0639 \u062D\u0627\u0644\u0627\u062A \u0627\u0644\u062A\u0641\u0627\u0639\u0644"),
        /* @__PURE__ */ import_react.default.createElement("option", { value: "active" }, "\u0645\u0634\u062A\u0631\u0643 \u0648\u0645\u0641\u0639\u0644 \u0641\u0642\u0637"),
        /* @__PURE__ */ import_react.default.createElement("option", { value: "inactive" }, "\u0644\u0645 \u064A\u0634\u062A\u0631\u0643 \u0628\u0639\u062F")
      ), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          id: "attendFilter",
          className: "filter-select",
          onChange: function(event) {
            const result = function(event2) {
              applyFilters();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "ALL" }, "\u062C\u0645\u064A\u0639 \u062D\u0627\u0644\u0627\u062A \u0627\u0644\u062D\u0636\u0648\u0631"),
        /* @__PURE__ */ import_react.default.createElement("option", { value: "attended" }, "\u062D\u0636\u0631 \u0628\u0627\u0644\u0633\u0646\u062A\u0631"),
        /* @__PURE__ */ import_react.default.createElement("option", { value: "not_attended" }, "\u0644\u0645 \u064A\u062D\u0636\u0631 \u0628\u0639\u062F")
      )),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "mobile-table-hint" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrows-left-right" }), " \u0627\u0633\u062D\u0628 \u0627\u0644\u062C\u062F\u0648\u0644 \u064A\u0645\u064A\u0646\u0627\u064B \u0648\u064A\u0633\u0627\u0631\u0627\u064B \u0623\u0648 \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0644\u0639\u0631\u0636 \u0627\u0644\u0633\u062C\u0644\n                "),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "table-responsive" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "student-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", { style: { width: "45px", textAlign: "center" } }, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0635\u0641 \u0648\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0647\u0627\u062A\u0641 \u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631"), /* @__PURE__ */ import_react.default.createElement(
        "th",
        {
          style: { textAlign: "center" },
          id: "attendanceColumnTitle"
        },
        "\u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0646\u0627\u062A\u0631"
      ), /* @__PURE__ */ import_react.default.createElement("th", { style: { textAlign: "center" } }, "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("th", { style: { textAlign: "center" } }, "\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("th", { style: { textAlign: "center" } }, "\u0627\u0644\u062D\u0627\u0644\u0629"), /* @__PURE__ */ import_react.default.createElement("th", { style: { textAlign: "center" } }, "\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0643\u0627\u0645\u0644"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "studentsTbody" })))
    )
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "studentModalOverlay",
      className: "modal-overlay",
      onClick: function(event) {
        const result = function(event2) {
          closeStudentModal(event2);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "modal-card",
        onClick: function(event) {
          const result = function(event2) {
            event2.stopPropagation();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-header" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-header-info" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-avatar-big", id: "modalAvatar" }, "\u0637"), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
        "h2",
        {
          id: "modalStudentName",
          style: { fontSize: "1.25rem", fontWeight: "900" }
        },
        "\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628"
      ), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "3px",
            flexWrap: "wrap"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("span", { className: "student-code-badge", id: "modalStudentCode" }, "STD-000"),
        /* @__PURE__ */ import_react.default.createElement(
          "span",
          {
            style: {
              fontSize: "0.84rem",
              color: "var(--text-muted)",
              fontWeight: "700"
            },
            id: "modalStudentGrade"
          },
          "\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "span",
          {
            style: {
              fontSize: "0.84rem",
              color: "var(--text-muted)",
              fontWeight: "700"
            }
          },
          "\u2022"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "span",
          {
            style: {
              fontSize: "0.84rem",
              color: "var(--text-muted)",
              fontWeight: "700"
            },
            id: "modalStudentGov"
          },
          "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"
        )
      ))), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "btn-close-modal",
          onClick: function(event) {
            const result = function(event2) {
              closeStudentModal();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-x" })
      )),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-body" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-stats-strip" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-stat-box" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "title" }, "\u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0646\u0627\u062A\u0631"), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "value",
          id: "modalAttendCount",
          style: { color: "var(--accent-green)" }
        },
        "0"
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-stat-box" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "title" }, "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0624\u062F\u0627\u0629"), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "value",
          id: "modalExamsCount",
          style: { color: "var(--primary)" }
        },
        "0"
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-stat-box" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "title" }, "\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062F\u0631\u062C\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "value",
          id: "modalAvgScore",
          style: { color: "var(--accent-gold)" }
        },
        "0%"
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-stat-box" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "title" }, "\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "value", id: "modalWatchedCount" }, "0"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-tabs-nav" }, /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "modal-tab-btn active",
          onClick: function(event) {
            const result = function(event2) {
              switchModalTab("attendances", this);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-map-pin" }),
        " \u0633\u062C\u0644 \u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0646\u0627\u062A\u0631 (",
        /* @__PURE__ */ import_react.default.createElement("span", { id: "modalTabAttendCount" }, "0"),
        ")\n                    "
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "modal-tab-btn",
          onClick: function(event) {
            const result = function(event2) {
              switchModalTab("exams", this);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-checklist" }),
        " \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A (",
        /* @__PURE__ */ import_react.default.createElement("span", { id: "modalTabExamCount" }, "0"),
        ")\n                    "
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "modal-tab-btn",
          onClick: function(event) {
            const result = function(event2) {
              switchModalTab("videos", this);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video" }),
        " \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0648\u0627\u0644\u062A\u0641\u0627\u0639\u0644 (",
        /* @__PURE__ */ import_react.default.createElement("span", { id: "modalTabVideoCount" }, "0"),
        ")\n                    "
      )), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "modalTabContent-attendances",
          className: "modal-tab-pane active"
        },
        /* @__PURE__ */ import_react.default.createElement("div", { className: "table-responsive" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "student-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0633\u0646\u062A\u0631 / \u0627\u0644\u0645\u0642\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u064A\u0648\u0645"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u064A\u0639\u0627\u062F"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u062A\u0627\u0631\u064A\u062E \u0648\u0648\u0642\u062A \u0627\u0644\u062A\u062D\u0636\u064A\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0646\u0648\u0639 \u0627\u0644\u062D\u0636\u0648\u0631"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "modalAttendTbody" })))
      ), /* @__PURE__ */ import_react.default.createElement("div", { id: "modalTabContent-exams", className: "modal-tab-pane" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-responsive" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "student-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0633\u0645 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062F\u0631\u062C\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0626\u0648\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062A\u0642\u062F\u064A\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u062D\u0644"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "modalExamsTbody" })))), /* @__PURE__ */ import_react.default.createElement("div", { id: "modalTabContent-videos", className: "modal-tab-pane" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-responsive" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "student-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0633\u0645 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0643\u0648\u0631\u0633 / \u0627\u0644\u0642\u0633\u0645"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0639\u062F\u062F \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062D\u0627\u0644\u0629"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "modalVideosTbody" }))))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-footer" }, /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "span",
          {
            style: {
              fontSize: "0.88rem",
              fontWeight: "800",
              color: "var(--text)"
            }
          },
          "\u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631: ",
          /* @__PURE__ */ import_react.default.createElement(
            "b",
            {
              id: "modalParentPhone",
              style: {
                fontFamily: "'Outfit'",
                direction: "ltr",
                display: "inline-block"
              }
            },
            "\u2014"
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "a",
          {
            id: "modalWhatsAppBtn",
            href: "#",
            target: "_blank",
            className: "btn-wa-icon",
            style: { padding: "8px 16px", fontSize: "0.85rem" }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-brand-whatsapp" }),
          " \u0625\u0631\u0633\u0627\u0644 \u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0644\u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631\n                    "
        )
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "theme-btn",
          onClick: function(event) {
            const result = function(event2) {
              closeStudentModal();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0646\u0627\u0641\u0630\u0629"
      ))
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "link",
    {
      rel: "stylesheet",
      href: "/css/pages/assistant/assistant-dashboard-2.css?v=layout-3"
    }
  ));
}
