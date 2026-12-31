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

// frontend/pages/assistant.jsx
var assistant_exports = {};
__export(assistant_exports, {
  default: () => Page
});
module.exports = __toCommonJS(assistant_exports);
var import_react = __toESM(require("react"));
function Page() {
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "login-wrap", id: "loginPage" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "login-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "login-logo" }, "\u{1F393}"), /* @__PURE__ */ import_react.default.createElement("h2", null, "\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633 \u0623\u0648 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0645\u0639\u062A\u0645\u062F \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0646\u0635\u0629."), /* @__PURE__ */ import_react.default.createElement("a", { href: "login", className: "login-btn" }, "\u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 ", /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrow-left" })))), /* @__PURE__ */ import_react.default.createElement("div", { id: "dashPage", style: { display: "none" } }, /* @__PURE__ */ import_react.default.createElement("header", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "header-inner" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "header-right" }, /* @__PURE__ */ import_react.default.createElement(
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
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-center" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-dashboard", className: "nav-link-item " }, "\u{1F4CA} \u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("a", { href: "attendance", className: "nav-link-item " }, "\u{1F4F2} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631"), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "assistant",
      className: "nav-link-item active",
      style: { color: "var(--primary)", fontWeight: "800" }
    },
    "\u{1F4AC} \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-exams", className: "nav-link-item " }, "\u{1F4DD} \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-hub", className: "nav-link-item " }, "\u{1F393} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F")), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-left" }, /* @__PURE__ */ import_react.default.createElement(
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
  ), " \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629\n                    "), /* @__PURE__ */ import_react.default.createElement("a", { href: "attendance", className: "menu-item" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-scan", style: { marginLeft: "6px" } }), " \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0631\u064A\u0639\n                    "), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant", className: "menu-item" }, /* @__PURE__ */ import_react.default.createElement(
    "i",
    {
      className: "ti ti-messages",
      style: { marginLeft: "6px" }
    }
  ), " \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628\n                    "), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-exams", className: "menu-item" }, /* @__PURE__ */ import_react.default.createElement(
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
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-dashboard", className: "mobile-nav-link " }, "\u{1F4CA} \u0644\u0648\u062D\u0629 \u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("a", { href: "attendance", className: "mobile-nav-link " }, "\u{1F4F2} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0631\u064A\u0639"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant", className: "mobile-nav-link active" }, "\u{1F4AC} \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-exams", className: "mobile-nav-link " }, "\u{1F4DD} \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-hub", className: "mobile-nav-link " }, "\u{1F393} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F"), /* @__PURE__ */ import_react.default.createElement(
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
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "toolbar" }, /* @__PURE__ */ import_react.default.createElement("h2", null, /* @__PURE__ */ import_react.default.createElement(
    "i",
    {
      className: "ti ti-inbox",
      style: { color: "var(--primary, #1a6bdb)" }
    }
  ), "\n                \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0648\u0627\u0631\u062F\u0629\n                ", /* @__PURE__ */ import_react.default.createElement("span", { className: "count-badge", id: "qCount" }, "0")), /* @__PURE__ */ import_react.default.createElement("div", { className: "toolbar-actions" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "q-filter-tabs",
      role: "tablist",
      "aria-label": "\u062A\u0635\u0641\u064A\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629"
    },
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "q-filter-tab active",
        onClick: function(event) {
          const result = function(event2) {
            setStatusFilter("all", this);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      "\u0627\u0644\u0643\u0644"
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "q-filter-tab",
        onClick: function(event) {
          const result = function(event2) {
            setStatusFilter("pending", this);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      "\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0631\u062F"
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "q-filter-tab",
        onClick: function(event) {
          const result = function(event2) {
            setStatusFilter("resolved", this);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      "\u062A\u0645 \u0627\u0644\u0631\u062F"
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "refresh-btn",
      onClick: function(event) {
        const result = function(event2) {
          loadQuestions();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
    " \u062A\u062D\u062F\u064A\u062B\n                "
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "filter-bar" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      id: "searchInput",
      placeholder: "\u{1F50D}  \u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0627\u0644\u0633\u0624\u0627\u0644 \u0623\u0648 \u0627\u0633\u0645 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629...",
      onInput: function(event) {
        const result = function(event2) {
          renderGrid();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { id: "questions-grid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "spinner" }, /* @__PURE__ */ import_react.default.createElement(
    "i",
    {
      className: "ti ti-loader ti-spin",
      style: { fontSize: "2rem" }
    }
  ), /* @__PURE__ */ import_react.default.createElement("br", null), "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644...")))));
}
