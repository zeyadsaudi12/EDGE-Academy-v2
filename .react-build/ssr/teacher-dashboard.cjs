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

// frontend/pages/teacher-dashboard.jsx
var teacher_dashboard_exports = {};
__export(teacher_dashboard_exports, {
  default: () => Page
});
module.exports = __toCommonJS(teacher_dashboard_exports);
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
      href: "teacher-dashboard",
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
  )), /* @__PURE__ */ import_react.default.createElement("nav", { className: "header-center" }, /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "teacher-dashboard",
      className: "nav-link-item active",
      "aria-current": "page"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-layout-dashboard" }),
    /* @__PURE__ */ import_react.default.createElement("span", null, "\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0645")
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-dashboard", className: "nav-link-item" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-users" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0627\u0628")), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "attendance",
      className: "nav-link-item",
      "data-school-only": "true"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-calendar-check" }),
    /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u062D\u0636\u0648\u0631")
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant", className: "nav-link-item" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-message-circle-question" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-left" }, /* @__PURE__ */ import_react.default.createElement(
    "nav",
    {
      className: "header-actions",
      id: "authActions",
      style: { display: "none" }
    }
  ), /* @__PURE__ */ import_react.default.createElement(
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
      /* @__PURE__ */ import_react.default.createElement("span", { id: "navUserName" }, "\u0627\u0644\u0645\u0639\u0644\u0645"),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "user-icon-circle" }, "\u{1F464}")
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "user-dropdown-menu", id: "userMenu" }, /* @__PURE__ */ import_react.default.createElement(
      "a",
      {
        href: "teacher-dashboard",
        className: "menu-item",
        style: { color: "var(--dash-primary)", fontWeight: "800" }
      },
      "\u{1F4CA} \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0645"
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "menu-item balance-item" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u{1F4B0} \u0627\u0644\u0631\u0635\u064A\u062F:"), /* @__PURE__ */ import_react.default.createElement("span", { id: "userPoints" }, "0"), " \u062C.\u0645"), /* @__PURE__ */ import_react.default.createElement("hr", null), /* @__PURE__ */ import_react.default.createElement(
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
      type: "button",
      className: "edge-button edge-button--primary btn-fill",
      onClick: function(event) {
        const result = function(event2) {
          handleLogout ? handleLogout() : logout();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      style: { padding: "8px 18px", fontSize: "0.88rem" }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-logout", style: { marginLeft: "4px" } }),
    " \u062E\u0631\u0648\u062C\n                "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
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
      href: "teacher-dashboard",
      className: "mobile-nav-link active",
      "aria-current": "page"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-layout-dashboard" }),
    /* @__PURE__ */ import_react.default.createElement("span", null, "\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0645")
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-dashboard", className: "mobile-nav-link" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-users" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0637\u0644\u0627\u0628")), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "attendance",
      className: "mobile-nav-link",
      "data-school-only": "true"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-calendar-check" }),
    /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u062D\u0636\u0648\u0631")
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant", className: "mobile-nav-link" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-message-circle-question" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628")), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "mobile-menu-auth",
      id: "mobileAuthGuest",
      style: { display: "none" }
    }
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "mobile-menu-auth",
      id: "mobileAuthUser",
      style: { display: "flex" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        onClick: function(event) {
          const result = function(event2) {
            handleLogout ? handleLogout() : logout();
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
          color: "#dc2626",
          fontFamily: "inherit",
          fontWeight: "800"
        }
      },
      "\u{1F6AA} \u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C"
    )
  ))), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "dash-sidebar-backdrop",
      id: "dashSidebarBackdrop",
      onClick: function(event) {
        const result = function(event2) {
          toggleSidebar(false);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sidebar-mobile-toggle",
      onClick: function(event) {
        const result = function(event2) {
          toggleSidebar();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      "aria-controls": "dashSidebar",
      "aria-expanded": "false",
      "aria-label": "\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-layout-sidebar-right" }),
    /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629")
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-layout" }, /* @__PURE__ */ import_react.default.createElement("aside", { className: "dash-sidebar", id: "dashSidebar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-sidebar-top-controls" }, /* @__PURE__ */ import_react.default.createElement(
    "span",
    {
      style: {
        fontSize: "0.85rem",
        fontWeight: "800",
        color: "var(--dash-muted)"
      }
    },
    "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0639\u0644\u0645"
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "dash-sidebar-close",
      onClick: function(event) {
        const result = function(event2) {
          toggleSidebar(false);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      "aria-label": "\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629"
    },
    "\u2715"
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-teacher-card" }, /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      id: "sidebarAvatarImg",
      className: "sidebar-avatar",
      src: "",
      alt: "\u0627\u0644\u0645\u062F\u0631\u0633",
      style: { display: "none" },
      onError: function(event) {
        const result = function(event2) {
          this.onerror = null;
          this.src = "imges/edge-square.jpg";
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  ), /* @__PURE__ */ import_react.default.createElement("div", { id: "sidebarAvatarFallback", className: "sidebar-avatar" }, "\u0645"), /* @__PURE__ */ import_react.default.createElement("div", { style: { minWidth: "0", flex: "1" } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-teacher-name", id: "sidebarTeacherName" }, "\u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0639\u0644\u0645"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sidebar-teacher-sub", id: "sidebarTeacherSubject" }, "\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-menu" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-section-title" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0627\u0644\u0645\u0627\u0644\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sidebar-link active",
      onClick: function(event) {
        const result = function(event2) {
          activateTab("overview", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-link-content" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-layout-dashboard" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0648\u0627\u0644\u0646\u0633\u0628"))
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sidebar-link",
      onClick: function(event) {
        const result = function(event2) {
          activateTab("sales", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-link-content" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chart-line" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A \u0648\u0627\u0644\u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A")),
    /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "sidebar-badge badge-currency",
        id: "sideBadgeSales"
      },
      "0 \u062C"
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-section-title" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sidebar-link",
      onClick: function(event) {
        const result = function(event2) {
          activateTab("videos", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-link-content" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0648\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A")),
    /* @__PURE__ */ import_react.default.createElement("span", { className: "sidebar-badge", id: "sideBadgeVideos" }, "0")
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sidebar-link",
      onClick: function(event) {
        const result = function(event2) {
          activateTab("exams", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-link-content" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-file-certificate" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u062F\u0631\u062C\u0627\u062A")),
    /* @__PURE__ */ import_react.default.createElement("span", { className: "sidebar-badge", id: "sideBadgeExams" }, "0")
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sidebar-link",
      onClick: function(event) {
        const result = function(event2) {
          activateTab("questions", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-link-content" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-messages" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0633\u062A\u0641\u0633\u0627\u0631\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628")),
    /* @__PURE__ */ import_react.default.createElement("span", { className: "sidebar-badge", id: "sideBadgeQuestions" }, "0")
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-section-title" }, /* @__PURE__ */ import_react.default.createElement("span", { id: "sideTeacherStudentSectionTitle" }, "\u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u0627\u0644\u0633\u0646\u0627\u062A\u0631")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sidebar-link",
      "data-school-only": "true",
      onClick: function(event) {
        const result = function(event2) {
          activateTab("centers", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-link-content" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-map-pin" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0623\u0645\u0627\u0643\u0646 \u0648\u0633\u0646\u0627\u062A\u0631 \u0627\u0644\u0637\u0644\u0627\u0628")),
    /* @__PURE__ */ import_react.default.createElement("span", { className: "sidebar-badge", id: "sideBadgeCenters" }, "0")
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "assistant-dashboard",
      target: "_blank",
      className: "sidebar-link",
      style: { textDecoration: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-link-content" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-layout-dashboard" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0644\u0648\u062D\u0629 \u0648\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u0633\u0627\u0639\u062F")),
    /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "sidebar-badge",
        style: {
          background: "var(--dash-primary)",
          color: "#fff",
          fontWeight: "800"
        }
      },
      "\u062C\u062F\u064A\u062F"
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sidebar-link",
      onClick: function(event) {
        const result = function(event2) {
          activateTab("students", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-link-content" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user-x" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u0637\u0644\u0628\u0629 \u063A\u064A\u0631 \u0627\u0644\u0645\u0641\u0639\u0644\u064A\u0646")),
    /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "sidebar-badge badge-warning",
        id: "sideBadgeInactive"
      },
      "0"
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-footer" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "sidebar-footer-link", title: "\u0627\u0644\u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-home" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sidebar-logout-btn",
      onClick: function(event) {
        const result = function(event2) {
          logout();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-logout" }),
    /* @__PURE__ */ import_react.default.createElement("span", null, "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C")
  ))), /* @__PURE__ */ import_react.default.createElement("main", { className: "dash-main" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "dashLoader",
      style: { textAlign: "center", padding: "100px 20px" }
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
    /* @__PURE__ */ import_react.default.createElement("h3", { style: { fontSize: "1.15rem", fontWeight: "800" } }, "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062A \u0648\u0627\u0644\u0633\u0646\u0627\u062A\u0631...")
  ), /* @__PURE__ */ import_react.default.createElement("div", { id: "dashContent", style: { display: "none" } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-hero-banner" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h1", { className: "hero-welcome-h1", id: "heroGreeting" }, "\u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643 \u0623\u0633\u062A\u0627\u0630\u0646\u0627 \u2728"), /* @__PURE__ */ import_react.default.createElement("p", { className: "hero-welcome-p", id: "heroSubjectText" }, "\u0645\u062A\u0627\u0628\u0639\u0629 \u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u0627\u0644\u0633\u0646\u0627\u062A\u0631 \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        flexWrap: "wrap",
        marginTop: "12px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { id: "heroProfileLinkWrap" }),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        id: "adminTeacherSwitcherArea",
        style: {
          display: "none",
          background: "rgba(0,0,0,0.2)",
          padding: "6px 14px",
          borderRadius: "50px",
          border: "1px solid rgba(255,255,255,0.2)"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "span",
        {
          style: {
            fontSize: "0.85rem",
            fontWeight: "800",
            color: "#cbd5e1",
            marginLeft: "6px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-switch-horizontal" }),
        " \u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0645\u0639\u0644\u0645:"
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          id: "adminTeacherSelect",
          onChange: function(event) {
            const result = function(event2) {
              location.href = "teacher-dashboard?teacherId=" + this.value;
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            background: "#1e293b",
            color: "#fff",
            border: "1px solid #475569",
            padding: "4px 10px",
            borderRadius: "8px",
            fontWeight: "700",
            fontFamily: "inherit",
            outline: "none",
            cursor: "pointer"
          }
        }
      )
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "hero-stat-badge" }, /* @__PURE__ */ import_react.default.createElement(
    "i",
    {
      className: "ti ti-activity",
      style: { fontSize: "1.8rem", color: "#38bdf8" }
    }
  ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      style: {
        fontSize: "0.78rem",
        color: "#bfdbfe",
        fontWeight: "700"
      }
    },
    "\u0645\u0639\u062F\u0644 \u0646\u0634\u0627\u0637 \u0627\u0644\u0637\u0644\u0627\u0628"
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      style: {
        fontFamily: "'Outfit'",
        fontSize: "1.35rem",
        fontWeight: "900"
      },
      id: "heroActiveRate"
    },
    "0%"
  )))), /* @__PURE__ */ import_react.default.createElement("div", { className: "metrics-grid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-top" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-icon-wrap blue" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-users-group" })), /* @__PURE__ */ import_react.default.createElement("span", { className: "pct-pill good", id: "metricActivePct" }, "0% \u0646\u0634\u0627\u0637")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-main-val", id: "metricActiveCount" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-title" }, "\u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0641\u0639\u0651\u0627\u0644\u064A\u0646 (\u0627\u0644\u0645\u062A\u0641\u0627\u0639\u0644\u064A\u0646)"), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-progress-track" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "metric-progress-bar bar-blue",
      id: "metricActiveBar",
      style: { width: "0%" }
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-subtext" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0633\u062C\u0644\u064A\u0646: ", /* @__PURE__ */ import_react.default.createElement("b", { id: "metricTotalRegistered" }, "0")), /* @__PURE__ */ import_react.default.createElement("span", { id: "metricActiveRatioText" }, "0 / 0")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-top" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-icon-wrap emerald" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-qrcode" })), /* @__PURE__ */ import_react.default.createElement("span", { className: "pct-pill good", id: "metricAttendPct" }, "0% \u062D\u0636\u0648\u0631")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-main-val", id: "metricAttendCount" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-title", id: "metricAttendTitle" }, "\u0645\u0631\u0627\u062A \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0645\u0633\u062C\u0644\u0629 \u0628\u0627\u0644\u0633\u0646\u0627\u062A\u0631"), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-progress-track" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "metric-progress-bar bar-emerald",
      id: "metricAttendBar",
      style: { width: "0%" }
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-subtext" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u0646\u0633\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u062A\u0642\u062F\u064A\u0631\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("span", { id: "metricAttendSub" }, "0 \u0637\u0627\u0644\u0628")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-top" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-icon-wrap purple" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-award" })), /* @__PURE__ */ import_react.default.createElement("span", { className: "pct-pill info", id: "metricPassRate" }, "0% \u0646\u062C\u0627\u062D")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-main-val", id: "metricExamResultsCount" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-title" }, "\u0625\u062C\u0645\u0627\u0644\u064A \u0646\u062A\u0627\u0626\u062C \u0648\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-progress-track" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "metric-progress-bar bar-purple",
      id: "metricPassBar",
      style: { width: "0%" }
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-subtext" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u0645\u062A\u0648\u0633\u0637 \u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("span", { id: "metricAvgScore" }, "0%")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-top" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-icon-wrap orange" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-player-play" })), /* @__PURE__ */ import_react.default.createElement("span", { className: "pct-pill warning", id: "metricInquiriesCount" }, "0 \u0633\u0624\u0627\u0644")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-main-val", id: "metricTotalViews" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-title" }, "\u0625\u062C\u0645\u0627\u0644\u064A \u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0627\u0644\u062D\u0635\u0635 \u0648\u0627\u0644\u062F\u0631\u0648\u0633"), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-progress-track" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "metric-progress-bar bar-orange",
      id: "metricViewsBar",
      style: { width: "0%" }
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "metric-subtext" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u0639\u062F\u062F \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0627\u0644\u0645\u0631\u0641\u0648\u0639\u0629"), /* @__PURE__ */ import_react.default.createElement("span", { id: "metricVideosCount" }, "0 \u0641\u064A\u062F\u064A\u0648"))))), /* @__PURE__ */ import_react.default.createElement("div", { id: "tab-overview", className: "tab-content-area active" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "dash-charts-grid-2",
      style: { marginBottom: "24px" }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-widget-box" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chart-pie" }), " \u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629")), /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-body" }, /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "platform-donut-wrap",
        style: { height: "200px" }
      },
      /* @__PURE__ */ import_react.default.createElement("canvas", { id: "chartPlatformOverview" })
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "platform-donut-legend" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "p-legend-item" }, /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "p-dot",
        style: { background: "#6366f1" }
      }
    ), "\u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("span", { className: "p-legend-item" }, /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "p-dot",
        style: { background: "#f87171" }
      }
    ), "\u0627\u0644\u0637\u0644\u0628\u0629"), /* @__PURE__ */ import_react.default.createElement("span", { className: "p-legend-item" }, /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "p-dot",
        style: { background: "#14b8a6" }
      }
    ), "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("span", { className: "p-legend-item" }, /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "p-dot",
        style: { background: "#f59e0b" }
      }
    ), "\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A")))),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-widget-box" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user-check" }), " \u0646\u0633\u0628\u0629 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0641\u0639\u0651\u0627\u0644\u064A\u0646 \u0645\u0642\u0627\u0628\u0644 \u063A\u064A\u0631 \u0627\u0644\u0641\u0639\u0651\u0627\u0644\u064A\u0646")), /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-body" }, /* @__PURE__ */ import_react.default.createElement("div", { style: { position: "relative", height: "200px" } }, /* @__PURE__ */ import_react.default.createElement("canvas", { id: "chartActiveVsInactive" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "active-students-pills-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "active-pill-box" }, /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "active-num-badge teal",
        id: "badgeActiveCount"
      },
      "0"
    ), /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        style: {
          fontSize: "0.8rem",
          fontWeight: "700",
          color: "var(--dash-muted)"
        }
      },
      "\u0627\u0634\u062A\u0631\u0648\u0627 \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A"
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "active-pill-box" }, /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "active-num-badge",
        style: {
          background: "rgba(148,163,184,0.2)",
          color: "var(--dash-text)"
        },
        id: "badgeInactiveCount"
      },
      "0"
    ), /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        style: {
          fontSize: "0.8rem",
          fontWeight: "700",
          color: "var(--dash-muted)"
        }
      },
      "\u0645\u0633\u062C\u0644\u064A\u0646 \u0641\u0642\u0637"
    )))))
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "centers-attendance-section",
      style: { padding: "24px", marginBottom: "24px" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "section-header-flex",
        style: { marginBottom: "16px" }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "section-title-wrap" }, /* @__PURE__ */ import_react.default.createElement("h2", null, /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-trophy",
          style: { color: "#eab308" }
        }
      ), "\n                                    \u0644\u0648\u062D\u0629 \u0634\u0631\u0641 \u0627\u0644\u0623\u0648\u0627\u0626\u0644 (\u0627\u0644\u0645\u062A\u0641\u0648\u0642\u064A\u0646 \u062F\u0631\u0627\u0633\u064A\u0627\u064B)\n                                "), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0623\u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062D\u0627\u0635\u0644\u064A\u0646 \u0639\u0644\u0649 \u062F\u0631\u062C\u0627\u062A \u0645\u062A\u0641\u0648\u0642\u0629 \u0645\u0639 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u062A\u0647\u0646\u0626\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629"))
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        id: "topStudentsListWrap",
        className: "centers-breakdown-list"
      }
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "dash-charts-grid-2",
      style: { marginBottom: "24px" }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-widget-box", "data-school-only": "true" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" }), " \u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 (Top 3)")), /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-body" }, /* @__PURE__ */ import_react.default.createElement("div", { style: { height: "180px" } }, /* @__PURE__ */ import_react.default.createElement("canvas", { id: "chartTopGrades" })), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        id: "gradesLegendContainer",
        style: {
          marginTop: "12px",
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          padding: "0 8px"
        }
      }
    ))),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-widget-box" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-map-pins" }), " \u0623\u0639\u0644\u0649 10 \u0645\u062D\u0627\u0641\u0638\u0627\u062A \u062A\u0633\u062C\u064A\u0644\u0627\u064B")), /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-body", style: { height: "280px" } }, /* @__PURE__ */ import_react.default.createElement("canvas", { id: "chartTopGovs" })))
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-charts-grid-2" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-widget-box" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video" }), " \u0622\u062E\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0645\u0636\u0627\u0641\u0629"), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "#",
      onClick: function(event) {
        const result = function(event2) {
          activateTab("videos");
          return false;
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "widget-header-link"
    },
    "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644"
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-body", style: { padding: "12px 16px" } }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "recent-items-list",
      id: "recentLecturesList"
    }
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-widget-box" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user-plus" }), " \u0622\u062E\u0631 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u0633\u062C\u0644\u064A\u0646")), /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-body", style: { padding: "12px 16px" } }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "recent-items-list",
      id: "recentStudentsList"
    }
  ))))), /* @__PURE__ */ import_react.default.createElement("div", { id: "tab-sales", className: "tab-content-area" }, /* @__PURE__ */ import_react.default.createElement("div", { id: "salesSummaryWrap", style: { marginBottom: "24px" } }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "dash-widget-box",
      style: { marginBottom: "24px", padding: "24px" }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "sales-grand-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "grand-card-label" }, "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A \u0627\u0644\u0645\u062D\u0642\u0642\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "grand-card-val", id: "salesGrandVal" }, "0 \u062C")),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "sales-sub-grid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sales-sub-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-title" }, "\u0645\u0628\u064A\u0639\u0627\u062A \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-val", id: "subSalesCoursesVal" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-ops", id: "subSalesCoursesOps" }, "0 \u0639\u0645\u0644\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement("div", { className: "sales-sub-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-title" }, "\u0645\u0628\u064A\u0639\u0627\u062A \u0627\u0644\u0628\u0627\u0643\u062F\u062C\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-val", id: "subSalesPackagesVal" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-ops", id: "subSalesPackagesOps" }, "0 \u0639\u0645\u0644\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement("div", { className: "sales-sub-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-title" }, "\u0645\u0628\u064A\u0639\u0627\u062A \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-val", id: "subSalesLecturesVal" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-ops", id: "subSalesLecturesOps" }, "0 \u0639\u0645\u0644\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement("div", { className: "sales-sub-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-title" }, "\u0645\u0628\u064A\u0639\u0627\u062A \u0627\u0644\u0633\u0646\u0627\u062A\u0631"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-val", id: "subSalesCentersVal" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sub-card-ops", id: "subSalesCentersOps" }, "0 \u0639\u0645\u0644\u064A\u0629")))
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "dash-widget-box",
      style: { marginBottom: "24px" }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chart-line" }), " \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A \u0627\u0644\u0634\u0647\u0631\u064A\u0629 \u0648\u062A\u0633\u062C\u064A\u0644\u0627\u062A \u0627\u0644\u0637\u0644\u0628\u0629")),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-body", style: { height: "320px" } }, /* @__PURE__ */ import_react.default.createElement("canvas", { id: "chartMonthlySales" }))
  ))), /* @__PURE__ */ import_react.default.createElement("div", { id: "tab-videos", className: "tab-content-area" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-filter-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "search-box-input" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-search" }), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      id: "searchVideosInput",
      placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0623\u0648 \u0627\u0644\u062D\u0635\u0629...",
      onInput: function(event) {
        const result = function(event2) {
          filterVideosTab();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      style: {
        fontWeight: "800",
        color: "var(--dash-muted)",
        fontSize: "0.92rem"
      }
    },
    "\n                            \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A: ",
    /* @__PURE__ */ import_react.default.createElement("b", { id: "tabVideosCount" }, "0")
  )), /* @__PURE__ */ import_react.default.createElement("div", { id: "videosAccordionWrap" })), /* @__PURE__ */ import_react.default.createElement("div", { id: "tab-exams", className: "tab-content-area" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-filter-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "search-box-input" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-search" }), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      id: "searchExamsInput",
      placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641...",
      onInput: function(event) {
        const result = function(event2) {
          filterExamsTable();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "10px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        id: "selectExamFilter",
        onChange: function(event) {
          const result = function(event2) {
            filterExamsTable();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: {
          padding: "9px 14px",
          borderRadius: "10px",
          border: "1px solid var(--dash-border)",
          fontFamily: "inherit",
          fontWeight: "700",
          background: "var(--dash-card)",
          color: "var(--dash-text)"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "ALL" }, "\u062C\u0645\u064A\u0639 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A")
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        onClick: function(event) {
          const result = function(event2) {
            exportExamsCSV();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: {
          padding: "9px 16px",
          borderRadius: "10px",
          background: "#f0fdf4",
          border: "1px solid #86efac",
          color: "#166534",
          fontFamily: "inherit",
          fontWeight: "800",
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: "6px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-file-spreadsheet" }),
      " \u062A\u0635\u062F\u064A\u0631 Excel\n                            "
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-table-wrap" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "dash-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0626\u0648\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062A\u0642\u062F\u064A\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0647\u0627\u062A\u0641"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0645\u0631\u0627\u0633\u0644\u0629"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "examResultsTbody" })))), /* @__PURE__ */ import_react.default.createElement("div", { id: "tab-questions", className: "tab-content-area" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-filter-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "search-box-input" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-search" }), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      id: "searchQuestionsInput",
      placeholder: "\u0627\u0628\u062D\u062B \u0641\u064A \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628...",
      onInput: function(event) {
        const result = function(event2) {
          filterQuestionsTab();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      style: {
        fontWeight: "800",
        color: "var(--dash-muted)",
        fontSize: "0.92rem"
      }
    },
    "\n                            \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0648\u0627\u0631\u062F\u0629: ",
    /* @__PURE__ */ import_react.default.createElement("b", { id: "tabQuestionsCount" }, "0")
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "questionsCardsGrid",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "16px"
      }
    }
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "tab-centers",
      className: "tab-content-area",
      "data-school-only": "true"
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "centers-attendance-section",
        style: { marginBottom: "24px" }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "section-header-flex" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "section-title-wrap" }, /* @__PURE__ */ import_react.default.createElement("h2", null, /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-chart-donut-filled",
          style: { color: "var(--dash-primary)" }
        }
      ), "\n                                    \u0645\u0624\u0634\u0631 \u062A\u0648\u0632\u064A\u0639 \u0648\u0646\u0633\u0628 \u062D\u0636\u0648\u0631 \u0627\u0644\u0637\u0644\u0627\u0628 \u0628\u0627\u0644\u0623\u0645\u0627\u0643\u0646 \u0648\u0627\u0644\u0633\u0646\u0627\u062A\u0631\n                                "), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0645\u062E\u0637\u0637 \u062F\u0627\u0626\u0631\u064A \u064A\u0648\u0636\u062D \u0646\u0633\u0628\u0629 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062D\u0627\u0636\u0631\u064A\u0646 \u0641\u064A \u0643\u0644 \u0633\u0646\u062A\u0631 \u0648\u0645\u062D\u0627\u0641\u0638\u0629 \u0628\u0644\u0648\u0646 \u0645\u0645\u064A\u0632")), /* @__PURE__ */ import_react.default.createElement("div", { className: "toggle-group" }, /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          className: "toggle-btn active",
          id: "btnToggleCenters",
          onClick: function(event) {
            const result = function(event2) {
              setAttendanceViewMode("centers");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        "\u062D\u0633\u0628 \u0627\u0644\u0633\u0646\u0627\u062A\u0631"
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          className: "toggle-btn",
          id: "btnToggleGovs",
          onClick: function(event) {
            const result = function(event2) {
              setAttendanceViewMode("govs");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        "\u062D\u0633\u0628 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0627\u062A"
      ))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "centers-grid-layout" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "center-chart-box" }, /* @__PURE__ */ import_react.default.createElement("canvas", { id: "chartCentersDonut" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "chart-center-cutout" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "cutout-number", id: "cutoutTotalCount" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "cutout-label", id: "cutoutLabelText" }, "\u0637\u0627\u0644\u0628 \u0645\u0633\u062C\u0644"))), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "centers-breakdown-list",
          id: "centersBreakdownGrid"
        }
      ))
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-filter-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "search-box-input" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-search" }), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        id: "attendanceSearchInput",
        placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0627\u0644\u0633\u0646\u062A\u0631...",
        onInput: function(event) {
          const result = function(event2) {
            filterAttendanceLogs();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    )), /* @__PURE__ */ import_react.default.createElement(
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
        "a",
        {
          href: "assistant-dashboard",
          target: "_blank",
          style: {
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "var(--dash-primary)",
            color: "#fff",
            padding: "7px 14px",
            borderRadius: "10px",
            fontWeight: "800",
            fontSize: "0.85rem",
            boxShadow: "0 3px 10px rgba(26,107,219,0.2)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-layout-dashboard" }),
        " \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0648\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628\n                            "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            fontWeight: "800",
            color: "var(--dash-muted)",
            fontSize: "0.92rem"
          }
        },
        "\n                                \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0633\u062C\u0644\u064A\u0646 \u0628\u0627\u0644\u062D\u0636\u0648\u0631: ",
        /* @__PURE__ */ import_react.default.createElement("b", { id: "totalAttendRecords" }, "0")
      )
    )),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-table-wrap" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "dash-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0633\u0646\u062A\u0631 / \u0627\u0644\u0645\u0642\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u064A\u0648\u0645"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u064A\u0639\u0627\u062F"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0648\u0642\u062A \u0627\u0644\u062A\u0633\u062C\u064A\u0644"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0647\u0627\u062A\u0641 \u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u062A\u0648\u0627\u0635\u0644 \u0648\u0627\u062A\u0633\u0627\u0628"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "attendanceTableBody" })))
  ), /* @__PURE__ */ import_react.default.createElement("div", { id: "tab-students", className: "tab-content-area" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-widget-box", style: { marginBottom: "24px" } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-flame" }), " \u0623\u0643\u062B\u0631 \u0627\u0644\u0637\u0644\u0627\u0628 \u062A\u0641\u0627\u0639\u0644\u0627\u064B (\u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A)")), /* @__PURE__ */ import_react.default.createElement("div", { className: "widget-body", style: { height: "260px" } }, /* @__PURE__ */ import_react.default.createElement("canvas", { id: "chartTopInteractiveStudents" }))), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "dash-widget-box",
      id: "tableInactiveStudentsWrap",
      style: { marginBottom: "28px" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "widget-header",
        style: {
          padding: "18px 24px",
          borderBottom: "1px solid var(--dash-border)",
          flexWrap: "wrap",
          gap: "12px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "h3",
        {
          style: {
            fontSize: "1.15rem",
            fontWeight: "800",
            color: "var(--dash-text)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user-x" }),
        " \u0627\u0644\u0637\u0644\u0628\u0629 \u063A\u064A\u0631 \u0627\u0644\u0645\u0641\u0639\u0644\u064A\u0646 (\u0645\u0633\u062C\u0644\u064A\u0646 \u062F\u0648\u0646 \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A)"
      ),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "table-search-box" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-search" }), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          id: "inactiveSearchInput",
          placeholder: "\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0627\u0644\u0647\u0627\u062A\u0641...",
          onInput: function(event) {
            const result = function(event2) {
              filterInactiveStudentsTable();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        }
      ))
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "dash-table-wrap",
        style: { border: "none", borderRadius: "0" }
      },
      /* @__PURE__ */ import_react.default.createElement("table", { className: "dash-table inactive-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", { style: { width: "50px", textAlign: "center" } }, "\u0645"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0627\u0633\u0645"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0627\u0646\u0634\u0627\u0621"), /* @__PURE__ */ import_react.default.createElement("th", { style: { textAlign: "center" } }, "\u0627\u0644\u062D\u0627\u0644\u0629"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "inactiveStudentsTbody" }))
    )
  ))))), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "tdStudentModalOverlay",
      style: {
        position: "fixed",
        inset: "0",
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(6px)",
        zIndex: "99999",
        display: "none",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          background: "var(--dash-card)",
          border: "1px solid var(--dash-border)",
          borderRadius: "20px",
          width: "100%",
          maxWidth: "920px",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
          display: "flex",
          flexDirection: "column"
        },
        onClick: function(event) {
          const result = function(event2) {
            event2.stopPropagation();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            padding: "18px 24px",
            borderBottom: "1px solid var(--dash-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "sticky",
            top: "0",
            background: "var(--dash-card)",
            zIndex: "10"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: "14px" } }, /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "tdModalAvatar",
            style: {
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, var(--dash-primary), #00b894)",
              color: "#fff",
              display: "grid",
              placeItems: "center",
              fontSize: "1.4rem",
              fontWeight: "900"
            }
          },
          "\u0637"
        ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
          "h2",
          {
            id: "tdModalStudentName",
            style: {
              fontSize: "1.2rem",
              fontWeight: "900",
              margin: "0"
            }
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
          /* @__PURE__ */ import_react.default.createElement(
            "span",
            {
              id: "tdModalStudentCode",
              style: {
                fontFamily: "'Outfit'",
                fontWeight: "800",
                fontSize: "0.75rem",
                background: "var(--dash-primary-light)",
                color: "var(--dash-primary)",
                padding: "2px 8px",
                borderRadius: "6px"
              }
            },
            "STD-000"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "span",
            {
              id: "tdModalStudentGrade",
              style: {
                fontSize: "0.84rem",
                color: "var(--dash-muted)",
                fontWeight: "700"
              }
            },
            "\u0627\u0644\u0635\u0641"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "span",
            {
              style: {
                fontSize: "0.84rem",
                color: "var(--dash-muted)",
                fontWeight: "700"
              }
            },
            "\u2022"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "span",
            {
              id: "tdModalStudentGov",
              style: {
                fontSize: "0.84rem",
                color: "var(--dash-muted)",
                fontWeight: "700"
              }
            },
            "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"
          )
        ))),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            onClick: function(event) {
              const result = function(event2) {
                closeTeacherStudentModal();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            style: {
              background: "var(--dash-bg)",
              border: "1px solid var(--dash-border)",
              color: "var(--dash-text)",
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "1.2rem"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-x" })
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            padding: "22px",
            display: "flex",
            flexDirection: "column",
            gap: "18px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              gap: "12px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                background: "var(--dash-bg)",
                border: "1px solid var(--dash-border)",
                borderRadius: "10px",
                padding: "12px",
                textAlign: "center"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "0.78rem",
                  color: "var(--dash-muted)",
                  fontWeight: "800",
                  marginBottom: "4px"
                }
              },
              "\u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0646\u0627\u062A\u0631"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                id: "tdModalAttendCount",
                style: {
                  fontFamily: "'Outfit'",
                  fontSize: "1.35rem",
                  fontWeight: "900",
                  color: "#059669"
                }
              },
              "0"
            )
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                background: "var(--dash-bg)",
                border: "1px solid var(--dash-border)",
                borderRadius: "10px",
                padding: "12px",
                textAlign: "center"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "0.78rem",
                  color: "var(--dash-muted)",
                  fontWeight: "800",
                  marginBottom: "4px"
                }
              },
              "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0624\u062F\u0627\u0629"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                id: "tdModalExamsCount",
                style: {
                  fontFamily: "'Outfit'",
                  fontSize: "1.35rem",
                  fontWeight: "900",
                  color: "var(--dash-primary)"
                }
              },
              "0"
            )
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                background: "var(--dash-bg)",
                border: "1px solid var(--dash-border)",
                borderRadius: "10px",
                padding: "12px",
                textAlign: "center"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "0.78rem",
                  color: "var(--dash-muted)",
                  fontWeight: "800",
                  marginBottom: "4px"
                }
              },
              "\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062F\u0631\u062C\u0627\u062A"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                id: "tdModalAvgScore",
                style: {
                  fontFamily: "'Outfit'",
                  fontSize: "1.35rem",
                  fontWeight: "900",
                  color: "#d97706"
                }
              },
              "0%"
            )
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                background: "var(--dash-bg)",
                border: "1px solid var(--dash-border)",
                borderRadius: "10px",
                padding: "12px",
                textAlign: "center"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "0.78rem",
                  color: "var(--dash-muted)",
                  fontWeight: "800",
                  marginBottom: "4px"
                }
              },
              "\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                id: "tdModalWatchedCount",
                style: {
                  fontFamily: "'Outfit'",
                  fontSize: "1.35rem",
                  fontWeight: "900",
                  color: "var(--dash-text)"
                }
              },
              "0"
            )
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "flex",
              gap: "8px",
              borderBottom: "2px solid var(--dash-border)",
              paddingBottom: "4px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              className: "td-m-btn active",
              onClick: function(event) {
                const result = function(event2) {
                  switchTdModalTab("attendances", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              style: {
                background: "var(--dash-primary)",
                color: "#fff",
                border: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                fontWeight: "800",
                cursor: "pointer"
              }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-map-pin" }),
            " \u0633\u062C\u0644 \u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0646\u0627\u062A\u0631 (",
            /* @__PURE__ */ import_react.default.createElement("span", { id: "tdModalBadgeAttend" }, "0"),
            ")"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              className: "td-m-btn",
              onClick: function(event) {
                const result = function(event2) {
                  switchTdModalTab("exams", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              style: {
                background: "transparent",
                color: "var(--dash-muted)",
                border: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                fontWeight: "800",
                cursor: "pointer"
              }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-checklist" }),
            " \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A (",
            /* @__PURE__ */ import_react.default.createElement("span", { id: "tdModalBadgeExams" }, "0"),
            ")"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              className: "td-m-btn",
              onClick: function(event) {
                const result = function(event2) {
                  switchTdModalTab("videos", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              style: {
                background: "transparent",
                color: "var(--dash-muted)",
                border: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                fontWeight: "800",
                cursor: "pointer"
              }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video" }),
            " \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0648\u0627\u0644\u062A\u0641\u0627\u0639\u0644 (",
            /* @__PURE__ */ import_react.default.createElement("span", { id: "tdModalBadgeVideos" }, "0"),
            ")"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              className: "td-m-btn",
              onClick: function(event) {
                const result = function(event2) {
                  switchTdModalTab("purchases", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              style: {
                background: "transparent",
                color: "var(--dash-muted)",
                border: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                fontWeight: "800",
                cursor: "pointer"
              }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-shopping-bag" }),
            " \u0627\u0644\u0645\u0634\u062A\u0631\u064A\u0627\u062A (",
            /* @__PURE__ */ import_react.default.createElement("span", { id: "tdModalBadgePurchases" }, "0"),
            ")"
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "tdPane-attendances",
            className: "td-pane",
            style: { display: "block" }
          },
          /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-table-wrap" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "dash-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0633\u0646\u062A\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u064A\u0648\u0645"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u064A\u0639\u0627\u062F"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0635\u0641"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u062A\u0627\u0631\u064A\u062E \u0648\u0648\u0642\u062A \u0627\u0644\u062A\u062D\u0636\u064A\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0646\u0648\u0639"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "tdModalAttendTbody" })))
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "tdPane-exams",
            className: "td-pane",
            style: { display: "none" }
          },
          /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-table-wrap" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "dash-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062F\u0631\u062C\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0646\u0633\u0628\u0629 %"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062A\u0642\u062F\u064A\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u062D\u0644"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "tdModalExamsTbody" })))
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "tdPane-videos",
            className: "td-pane",
            style: { display: "none" }
          },
          /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-table-wrap" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "dash-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0643\u0648\u0631\u0633"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062D\u0627\u0644\u0629"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "tdModalVideosTbody" })))
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "tdPane-purchases",
            className: "td-pane",
            style: { display: "none" }
          },
          /* @__PURE__ */ import_react.default.createElement("div", { className: "dash-table-wrap" }, /* @__PURE__ */ import_react.default.createElement("table", { className: "dash-table" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "#"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0646\u0648\u0639"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u062D\u062A\u0648\u0649"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0633\u0639\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0634\u0631\u0627\u0621"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u0641\u0639\u064A\u0644"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "tdModalPurchasesTbody" })))
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            padding: "16px 24px",
            borderTop: "1px solid var(--dash-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "var(--dash-bg)",
            borderRadius: "0 0 20px 20px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: "10px" } }, /* @__PURE__ */ import_react.default.createElement("span", { style: { fontWeight: "800", fontSize: "0.86rem" } }, "\u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631: ", /* @__PURE__ */ import_react.default.createElement(
          "b",
          {
            id: "tdModalParentPhone",
            style: {
              fontFamily: "'Outfit'",
              direction: "ltr",
              display: "inline-block"
            }
          },
          "\u2014"
        )), /* @__PURE__ */ import_react.default.createElement(
          "a",
          {
            id: "tdModalWhatsAppBtn",
            href: "#",
            target: "_blank",
            className: "btn-wa-action",
            style: {
              padding: "6px 14px",
              borderRadius: "8px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-brand-whatsapp" }),
          " \u0645\u0631\u0627\u0633\u0644\u0629 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631"
        )),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            onClick: function(event) {
              const result = function(event2) {
                closeTeacherStudentModal();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            style: {
              padding: "8px 16px",
              borderRadius: "8px",
              border: "1px solid var(--dash-border)",
              background: "var(--dash-card)",
              color: "var(--dash-text)",
              fontWeight: "800",
              cursor: "pointer"
            }
          },
          "\u0625\u063A\u0644\u0627\u0642"
        )
      )
    )
  ));
}
