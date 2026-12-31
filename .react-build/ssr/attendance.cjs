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

// frontend/pages/attendance.jsx
var attendance_exports = {};
__export(attendance_exports, {
  default: () => Page
});
module.exports = __toCommonJS(attendance_exports);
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
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-center" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-dashboard", className: "nav-link-item " }, "\u{1F4CA} \u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "attendance",
      className: "nav-link-item active",
      style: { color: "var(--primary)", fontWeight: "800" }
    },
    "\u{1F4F2} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631"
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant", className: "nav-link-item " }, "\u{1F4AC} \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-exams", className: "nav-link-item " }, "\u{1F4DD} \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-hub", className: "nav-link-item " }, "\u{1F393} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F")), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-left" }, /* @__PURE__ */ import_react.default.createElement(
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
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-dashboard", className: "mobile-nav-link " }, "\u{1F4CA} \u0644\u0648\u062D\u0629 \u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("a", { href: "attendance", className: "mobile-nav-link active" }, "\u{1F4F2} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0631\u064A\u0639"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant", className: "mobile-nav-link " }, "\u{1F4AC} \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-exams", className: "mobile-nav-link " }, "\u{1F4DD} \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-hub", className: "mobile-nav-link " }, "\u{1F393} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F"), /* @__PURE__ */ import_react.default.createElement(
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
  ))), /* @__PURE__ */ import_react.default.createElement("div", { id: "alert-box" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "attendance-page-container" }, /* @__PURE__ */ import_react.default.createElement("div", { id: "networkStatusBanner", className: "network-status-banner online" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "network-status-left" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "status-indicator-dot" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "status-texts" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "status-title", id: "networkStatusTitle" }, "\u{1F7E2} \u0645\u062A\u0635\u0644 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A (\u0648\u0636\u0639 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631)"), /* @__PURE__ */ import_react.default.createElement("span", { className: "status-subtitle", id: "networkStatusDesc" }, "\u064A\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062D\u0636\u0648\u0631 \u0648\u0631\u0641\u0639\u0647 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0644\u0644\u0645\u0648\u0642\u0639 \u0641\u0648\u0631\u0627\u064B. \u0641\u064A \u062D\u0627\u0644 \u0627\u0646\u0642\u0637\u0627\u0639 \u0627\u0644\u0646\u062A \u0633\u064A\u0639\u0645\u0644 \u0627\u0644\u0646\u0638\u0627\u0645 \u0623\u0648\u0641\u0644\u0627\u064A\u0646 \u062F\u0648\u0646 \u062A\u0648\u0642\u0641!"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "network-status-actions" }, /* @__PURE__ */ import_react.default.createElement("div", { id: "offlineQueueBadge", className: "offline-queue-badge hidden" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-clock" }), " ", /* @__PURE__ */ import_react.default.createElement("span", { id: "offlineQueueCount" }, "0"), " \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629\n            "), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      id: "manualSyncBtn",
      onClick: function(event) {
        const result = function(event2) {
          triggerManualSync();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "btn-manual-sync hidden",
      title: "\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u062A\u0633\u062C\u064A\u0644\u0627\u062A \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629 \u0645\u0639 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0622\u0646"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
    " \u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0622\u0646 \u0644\u0644\u0645\u0648\u0642\u0639\n            "
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "panel-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "card-hero-head" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "hero-icon-box" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-scan" })), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h2", null, "\u062C\u0644\u0633\u0629 \u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0646\u062A\u0631 \u0627\u0644\u0630\u0643\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0627\u062E\u062A\u0631 \u0627\u0644\u0633\u0646\u062A\u0631 \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0644\u0628\u062F\u0621 \u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A \u0628\u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u0623\u0648 \u0625\u062F\u062E\u0627\u0644 \u0643\u0648\u062F \u0627\u0644\u0637\u0627\u0644\u0628"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-building-community" }), " \u0628\u064A\u0627\u0646\u0627\u062A \u062D\u0635\u0629 \u0627\u0644\u0633\u0646\u062A\u0631 \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 *"), /* @__PURE__ */ import_react.default.createElement("div", { className: "schedule-grid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "schedule-choice" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "setup-center" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-building" }), " \u0627\u0644\u0633\u0646\u062A\u0631"), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      id: "setup-center",
      className: "form-control",
      onChange: function(event) {
        const result = function(event2) {
          onCenterChange();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0627\u0644\u0633\u0646\u062A\u0631 --")
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "schedule-choice" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "setup-grade" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" }), " \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      id: "setup-grade",
      className: "form-control",
      onChange: function(event) {
        const result = function(event2) {
          onGradeChange();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      disabled: true
    },
    /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0627\u0644\u0635\u0641 --")
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "schedule-choice" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "setup-day" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-calendar" }), " \u0627\u0644\u064A\u0648\u0645"), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      id: "setup-day",
      className: "form-control",
      onChange: function(event) {
        const result = function(event2) {
          onDayChange();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      disabled: true
    },
    /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0627\u0644\u064A\u0648\u0645 --")
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "schedule-choice" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "setup-time" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-clock" }), " \u0627\u0644\u0633\u0627\u0639\u0629 / \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629"), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      id: "setup-time",
      className: "form-control",
      onChange: function(event) {
        const result = function(event2) {
          onTimeChange();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      disabled: true
    },
    /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0627\u0644\u0633\u0627\u0639\u0629 --")
  ))), /* @__PURE__ */ import_react.default.createElement("small", { id: "schedule-help", className: "help-pill" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-info-circle" }), " \u0627\u062E\u062A\u0631 \u0627\u0644\u0633\u0646\u062A\u0631 \u0623\u0648\u0644\u0627\u064B\u060C \u062B\u0645 \u0623\u0643\u0645\u0644 \u0628\u0627\u0642\u064A \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628.\n            ")), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-adjustments-horizontal" }), " \u0646\u0648\u0639 \u062C\u0644\u0633\u0629 \u0627\u0644\u062A\u062D\u0636\u064A\u0631 *"), /* @__PURE__ */ import_react.default.createElement("div", { className: "mode-cards-grid" }, /* @__PURE__ */ import_react.default.createElement("label", { className: "mode-card active", id: "label-mode-regular" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "radio",
      name: "attendMode",
      defaultValue: "regular",
      id: "mode-regular",
      defaultChecked: true,
      onChange: function(event) {
        const result = function(event2) {
          onAttendModeChange();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "mode-card-title" }, /* @__PURE__ */ import_react.default.createElement(
    "i",
    {
      className: "ti ti-user-check",
      style: { color: "#00b894" }
    }
  ), " \u062A\u062D\u0636\u064A\u0631 \u0633\u0646\u062A\u0631 \u0639\u0627\u062F\u064A"), /* @__PURE__ */ import_react.default.createElement("span", { className: "mode-card-sub" }, "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062D\u0636\u0648\u0631 \u0628\u0627\u0644\u0633\u0646\u062A\u0631 \u0641\u0642\u0637 \u0628\u062F\u0648\u0646 \u0631\u0628\u0637 \u0628\u0641\u064A\u062F\u064A\u0648"))), /* @__PURE__ */ import_react.default.createElement("label", { className: "mode-card", id: "label-mode-video" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "radio",
      name: "attendMode",
      defaultValue: "video",
      id: "mode-video",
      onChange: function(event) {
        const result = function(event2) {
          onAttendModeChange();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "mode-card-title" }, /* @__PURE__ */ import_react.default.createElement(
    "i",
    {
      className: "ti ti-video",
      style: { color: "var(--primary)" }
    }
  ), " \u062A\u062D\u0636\u064A\u0631 \u0645\u0639 \u0645\u062D\u0627\u0636\u0631\u0629 \u0623\u0648\u0646\u0644\u0627\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("span", { className: "mode-card-sub" }, "\u0641\u062A\u062D \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0641\u064A \u062D\u0633\u0627\u0628 \u0627\u0644\u0637\u0627\u0644\u0628 \u0641\u0648\u0631 \u062A\u062D\u0636\u064A\u0631\u0647"))))), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "form-field",
      id: "video-select-group",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-player-play" }), " \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0627\u0644\u0623\u0648\u0646\u0644\u0627\u064A\u0646 \u0627\u0644\u0645\u0631\u0627\u062F \u062A\u0641\u0639\u064A\u0644\u0647\u0627 \u0644\u0644\u0637\u0644\u0627\u0628 *"),
    /* @__PURE__ */ import_react.default.createElement("select", { id: "setup-video", className: "form-control" }, /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0623\u0643\u0645\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u062D\u0635\u0629 \u0627\u0644\u0633\u0646\u062A\u0631 \u0623\u0648\u0644\u0627\u064B --"))
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "manual-box" }, /* @__PURE__ */ import_react.default.createElement(
    "label",
    {
      style: {
        fontSize: "0.86rem",
        fontWeight: "800",
        color: "var(--text-dark)",
        display: "flex",
        alignItems: "center",
        gap: "6px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "i",
      {
        className: "ti ti-keyboard",
        style: { color: "var(--primary)" }
      }
    ),
    " \u0623\u0648 \u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0627\u0644\u0633\u0631\u064A\u0639 \u0628\u0643\u062A\u0627\u0628\u0629 \u0628\u0631\u064A\u062F / \u0643\u0648\u062F \u0627\u0644\u0637\u0627\u0644\u0628 \u064A\u062F\u0648\u064A\u0627\u064B\n            "
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "manual-input-row" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      id: "manual-student-id",
      placeholder: "\u0627\u0643\u062A\u0628 \u0628\u0631\u064A\u062F \u0627\u0644\u0637\u0627\u0644\u0628 (\u0645\u062B\u0627\u0644: ahmed) \u0623\u0648 \u0631\u0642\u0645\u0647...",
      onKeyDown: function(event) {
        const result = function(event2) {
          if (event2.key === "Enter") submitManualAttendance();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      id: "manual-attendance-btn",
      onClick: function(event) {
        const result = function(event2) {
          submitManualAttendance();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "btn-manual-submit"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-check" }),
    " \u062A\u062D\u0636\u064A\u0631 \u064A\u062F\u0648\u064A\u0627\u064B\n                "
  ))), /* @__PURE__ */ import_react.default.createElement("div", { id: "qr-reader-container" }, /* @__PURE__ */ import_react.default.createElement("div", { id: "qr-reader", style: { width: "100%" } })), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      id: "action-btn",
      onClick: function(event) {
        const result = function(event2) {
          toggleSession();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "btn-action-start"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-scan" }),
    " \u0628\u062F\u0621 \u062C\u0644\u0633\u0629 \u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0648\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627\n        "
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "logs-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "logs-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement(
    "i",
    {
      className: "ti ti-users-group",
      style: { color: "var(--primary)" }
    }
  ), " \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062D\u0627\u0636\u0631\u064A\u0646 \u0627\u0644\u064A\u0648\u0645"), /* @__PURE__ */ import_react.default.createElement("span", { className: "logs-count", id: "live-count" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-check" }), " 0")), /* @__PURE__ */ import_react.default.createElement("div", { className: "logs-table-wrapper" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "logs-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", { style: { width: "45px", textAlign: "center" } }, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0633\u0646\u062A\u0631 \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u062A\u062D\u0636\u064A\u0631"), /* @__PURE__ */ import_react.default.createElement("th", { style: { textAlign: "center" } }, "\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "logs-tbody" }, /* @__PURE__ */ import_react.default.createElement("tr", { id: "empty-row" }, /* @__PURE__ */ import_react.default.createElement(
    "td",
    {
      colSpan: "5",
      style: {
        textAlign: "center",
        color: "var(--gray)",
        padding: "32px 14px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "i",
      {
        className: "ti ti-scan",
        style: {
          fontSize: "2.2rem",
          display: "block",
          marginBottom: "8px",
          opacity: "0.4"
        }
      }
    ),
    "\n                            \u0644\u0645 \u064A\u062A\u0645 \u0645\u0633\u062D \u0623\u064A \u0637\u0627\u0644\u0628 \u0628\u0639\u062F \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u062C\u0644\u0633\u0629.\n                        "
  ))))))));
}
