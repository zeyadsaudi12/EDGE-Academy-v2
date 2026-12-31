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

// frontend/pages/play-study.jsx
var play_study_exports = {};
__export(play_study_exports, {
  default: () => Page
});
module.exports = __toCommonJS(play_study_exports);
var import_react2 = __toESM(require("react"));

// frontend/components/CatalogHeader.jsx
var import_react = __toESM(require("react"));
function navClass(base, href, active) {
  return base + (href === active ? " active" : "");
}
function CatalogHeader({ active }) {
  return /* @__PURE__ */ import_react.default.createElement("header", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "header-inner" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "header-right" }, /* @__PURE__ */ import_react.default.createElement(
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
      /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-center" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: navClass("nav-link-item", "/", active) }, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "teachers",
      className: navClass("nav-link-item", "teachers", active)
    },
    "\u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "subjects",
      className: navClass("nav-link-item", "subjects", active)
    },
    "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "courses",
      className: navClass("nav-link-item", "courses", active)
    },
    "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "exams",
      className: navClass("nav-link-item", "exams", active)
    },
    "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "play-study",
      className: navClass(
        "nav-link-item play-study-nav-btn",
        "play-study",
        active
      )
    },
    "\u{1F3AE} Play & Study"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "admin",
      className: navClass(
        "nav-link-item admin-portal-nav-btn",
        "admin",
        active
      ),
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
      /* @__PURE__ */ import_react.default.createElement("span", { id: "navUserName" }, "\u0627\u0644\u0637\u0627\u0644\u0628"),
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
      "\n                        \u{1F451} \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646\n                    "
    ), /* @__PURE__ */ import_react.default.createElement("a", { href: "profile", className: "menu-item" }, "\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644"), /* @__PURE__ */ import_react.default.createElement("div", { className: "menu-item balance-item" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u{1F4B0} \u0627\u0644\u0631\u0635\u064A\u062F:"), /* @__PURE__ */ import_react.default.createElement("span", { id: "userPoints" }, "0"), " \u062C.\u0645\n                    "), /* @__PURE__ */ import_react.default.createElement("hr", null), /* @__PURE__ */ import_react.default.createElement(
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
      className: navClass("mobile-nav-link", "admin", active),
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
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: navClass("mobile-nav-link", "/", active) }, "\u{1F3E0} \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "teachers",
      className: navClass("mobile-nav-link", "teachers", active)
    },
    "\u{1F468}\u200D\u{1F3EB} \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "subjects",
      className: navClass("mobile-nav-link", "subjects", active)
    },
    "\u{1F4DA} \u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "courses",
      className: navClass("mobile-nav-link", "courses", active)
    },
    "\u{1F3A5} \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "exams",
      className: navClass("mobile-nav-link", "exams", active)
    },
    "\u{1F4DD} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "play-study",
      className: navClass(
        "mobile-nav-link play-study-nav-btn",
        "play-study",
        active
      )
    },
    "\u{1F3AE} Play & Study"
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "mobile-menu-auth", id: "mobileAuthGuest" }, /* @__PURE__ */ import_react.default.createElement(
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
    /* @__PURE__ */ import_react.default.createElement(
      "a",
      {
        href: "profile",
        className: navClass("mobile-nav-link", "profile", active)
      },
      "\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644"
    ),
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
  )));
}

// frontend/pages/play-study.jsx
function Page() {
  return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement(CatalogHeader, { active: "play-study" }), /* @__PURE__ */ import_react2.default.createElement("main", { style: { maxWidth: "1280px", margin: "0 auto", padding: "0 16px" } }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "ps-hero-banner" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "ps-title-wrap" }, /* @__PURE__ */ import_react2.default.createElement("h1", null, "\u{1F3AE} Play & Study | \u0627\u0644\u0639\u0628\u060C \u0627\u062A\u0639\u0644\u0645 \u0648\u0627\u0643\u0633\u0628"), /* @__PURE__ */ import_react2.default.createElement("p", null, "\u0627\u062E\u062A\u0628\u0631 \u0641\u0647\u0645\u0643 \u0628\u062E\u0645\u0633\u0629 \u0623\u0633\u0626\u0644\u0629 \u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0628\u0639\u062F \u0645\u0634\u0627\u0647\u062F\u062A\u0647\u0627\u060C \u0648\u0627\u062C\u0645\u0639 \u0627\u0644\u0646\u0642\u0627\u0637 \u064A\u0648\u0645\u064A\u0627\u064B \u0648\u062D\u0648\u0651\u0644 \u0643\u0644 \u0646\u0642\u0637\u062A\u064A\u0646 \u0625\u0644\u0649 \u062C\u0646\u064A\u0647 \u0641\u064A \u0645\u062D\u0641\u0638\u062A\u0643\u060C \u0628\u062D\u062F \u0623\u0642\u0635\u0649 1000 \u0646\u0642\u0637\u0629 \u0644\u0643\u0644 \u0639\u0645\u0644\u064A\u0629.")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "ps-hud-cards" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "hud-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "hud-icon gold" }, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-coins" })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "hud-info" }, /* @__PURE__ */ import_react2.default.createElement("small", null, "\u0631\u0635\u064A\u062F \u0627\u0644\u0646\u0642\u0627\u0637"), /* @__PURE__ */ import_react2.default.createElement("strong", { id: "hudPoints" }, "0"))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "hud-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "hud-icon energy" }, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-bolt" })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "hud-info" }, /* @__PURE__ */ import_react2.default.createElement("small", null, "\u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0627\u0644\u064A\u0648\u0645\u064A\u0629"), /* @__PURE__ */ import_react2.default.createElement("strong", { id: "hudEnergy" }, "4 / 4"))))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "ps-container" }, /* @__PURE__ */ import_react2.default.createElement("section", { className: "ps-arena-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { id: "quizLobbyView" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "arena-header" }, /* @__PURE__ */ import_react2.default.createElement("h2", null, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-gamepad", style: { color: "#1a6bdb" } }), " \u0633\u0627\u062D\u0629 \u0627\u0644\u062A\u062D\u062F\u064A \u0627\u0644\u0633\u0631\u064A\u0639"), /* @__PURE__ */ import_react2.default.createElement(
    "span",
    {
      style: {
        fontWeight: "800",
        fontSize: "0.88rem",
        color: "var(--ps-muted)"
      }
    },
    "5 \u0623\u0633\u0626\u0644\u0629 \u0645\u0646 \u0645\u0644\u0641 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u2022 \u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0646 \u0645\u062A\u0639\u062F\u062F"
  )), /* @__PURE__ */ import_react2.default.createElement("div", { className: "rules-badge-row" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "rule-pill highlight" }, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-crown" }), " 100% \u0627\u0644\u062F\u0631\u062C\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 = ", /* @__PURE__ */ import_react2.default.createElement("b", null, "+10 \u0646\u0642\u0627\u0637")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "rule-pill" }, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-star-half-alt" }), " \u0645\u0646 70% \u0625\u0644\u0649 99% = ", /* @__PURE__ */ import_react2.default.createElement("b", null, "+5 \u0646\u0642\u0627\u0637")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "rule-pill" }, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-times-circle" }), " \u0623\u0642\u0644 \u0645\u0646 70% = 0 \u0646\u0642\u0637\u0629"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "rule-pill" }, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-battery-half" }), " 4 \u0645\u062D\u0627\u0648\u0644\u0627\u062A \u064A\u0648\u0645\u064A\u0627\u064B")), /* @__PURE__ */ import_react2.default.createElement("div", { style: { marginBottom: "24px" } }, /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "14px",
        flexWrap: "wrap",
        gap: "8px"
      }
    },
    /* @__PURE__ */ import_react2.default.createElement(
      "h3",
      {
        style: {
          margin: "0",
          fontSize: "1.15rem",
          fontWeight: "900",
          color: "var(--ps-text)",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }
      },
      /* @__PURE__ */ import_react2.default.createElement(
        "i",
        {
          className: "fas fa-play-circle",
          style: { color: "#10b981" }
        }
      ),
      " \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u062A\u064A \u0634\u0627\u0647\u062F\u062A\u0647\u0627:\n                        "
    ),
    /* @__PURE__ */ import_react2.default.createElement(
      "span",
      {
        style: {
          fontSize: "0.8rem",
          fontWeight: "800",
          color: "var(--ps-muted)",
          background: "var(--ps-card-alt)",
          padding: "4px 12px",
          borderRadius: "50px"
        }
      },
      "\n                            \u0627\u0644\u0623\u062E\u0636\u0631 \u062C\u0627\u0647\u0632 \u0644\u0644\u062A\u062D\u062F\u064A \u2022 \u0627\u0644\u0631\u0645\u0627\u062F\u064A \u0642\u064A\u062F \u0625\u0639\u062F\u0627\u062F \u0627\u0644\u0623\u0633\u0626\u0644\u0629\n                        "
    )
  ), /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      id: "watchedLecturesGrid",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "14px",
        marginBottom: "18px"
      }
    },
    /* @__PURE__ */ import_react2.default.createElement(
      "div",
      {
        style: {
          textAlign: "center",
          padding: "30px",
          gridColumn: "1/-1",
          color: "var(--ps-muted)",
          fontSize: "0.9rem",
          fontWeight: "700"
        }
      },
      /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-spinner fa-spin" }),
      " \u062C\u0627\u0631\u064A \u062C\u0644\u0628 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u062A\u064A \u0634\u0627\u0647\u062F\u062A\u0647\u0627...\n                        "
    )
  )), /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      className: "btn-launch-quiz",
      id: "btnLaunchQuiz",
      onClick: function(event) {
        const result = function(event2) {
          startPlayStudyQuiz();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      disabled: true,
      style: {
        background: "#94a3b8",
        cursor: "not-allowed",
        opacity: "0.85"
      }
    },
    /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-lock", id: "btnLaunchIcon" }),
    " ",
    /* @__PURE__ */ import_react2.default.createElement("span", { id: "btnLaunchText" }, "\u062D\u062F\u062F \u0645\u062D\u0627\u0636\u0631\u0629 \u0634\u0627\u0647\u062F\u062A\u0647\u0627 \u0644\u0628\u062F\u0621 \u0627\u0644\u062A\u062D\u062F\u064A")
  )), /* @__PURE__ */ import_react2.default.createElement("div", { id: "quizPlayView" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "arena-header" }, /* @__PURE__ */ import_react2.default.createElement("h2", null, /* @__PURE__ */ import_react2.default.createElement(
    "i",
    {
      className: "fas fa-question-circle",
      style: { color: "#00b894" }
    }
  ), " \u0627\u0644\u0633\u0624\u0627\u0644 ", /* @__PURE__ */ import_react2.default.createElement("span", { id: "qCurrentIndex" }, "1"), " \u0645\u0646 ", /* @__PURE__ */ import_react2.default.createElement("span", { id: "quizTotalCount" }, "5")), /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "16px"
      }
    },
    /* @__PURE__ */ import_react2.default.createElement(
      "div",
      {
        id: "quizTimer",
        style: {
          fontWeight: "900",
          color: "#e11d48",
          fontSize: "1.1rem"
        }
      },
      /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-stopwatch" }),
      " ",
      /* @__PURE__ */ import_react2.default.createElement("span", { id: "timerVal" }, "25"),
      " \u062B"
    ),
    /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        onClick: function(event) {
          const result = function(event2) {
            confirmExitQuiz();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        type: "button",
        style: {
          background: "#fee2e2",
          color: "#dc2626",
          border: "1px solid #fca5a5",
          padding: "6px 14px",
          borderRadius: "10px",
          fontWeight: "800",
          fontSize: "0.82rem",
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: "6px"
        }
      },
      /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-sign-out-alt" }),
      " \u0627\u0646\u0633\u062D\u0627\u0628 \u0648\u062E\u0631\u0648\u062C\n                        "
    )
  )), /* @__PURE__ */ import_react2.default.createElement("div", { className: "quiz-progress-bar-wrap" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "quiz-progress-bar-fill", id: "quizProgressFill" })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "quiz-question-box" }, /* @__PURE__ */ import_react2.default.createElement("h3", { className: "quiz-question-title", id: "qTitle" }, "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0633\u0624\u0627\u0644..."), /* @__PURE__ */ import_react2.default.createElement("div", { className: "options-list", id: "qOptionsList" })), /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }
    },
    /* @__PURE__ */ import_react2.default.createElement(
      "span",
      {
        style: {
          fontSize: "0.85rem",
          color: "var(--ps-muted)",
          fontWeight: "700"
        },
        id: "quizSubjectLabel"
      },
      "\u0645\u0627\u062F\u0629: \u0639\u0627\u0645"
    ),
    /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        id: "btnNextQuestion",
        onClick: function(event) {
          const result = function(event2) {
            nextQuestion();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: {
          background: "#1a6bdb",
          color: "#fff",
          border: "none",
          padding: "12px 28px",
          borderRadius: "12px",
          fontWeight: "800",
          fontSize: "1rem",
          cursor: "pointer"
        },
        disabled: true
      },
      "\n                        \u0627\u0644\u062A\u0627\u0644\u064A ",
      /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-arrow-left" })
    )
  )), /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      id: "quizResultView",
      style: {
        display: "none",
        textAlign: "center",
        padding: "20px 0"
      }
    },
    /* @__PURE__ */ import_react2.default.createElement(
      "div",
      {
        id: "resultIcon",
        style: { fontSize: "4rem", marginBottom: "12px" }
      },
      "\u{1F389}"
    ),
    /* @__PURE__ */ import_react2.default.createElement(
      "h2",
      {
        id: "resultHeading",
        style: { margin: "0 0 8px", fontWeight: "900" }
      },
      "\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u062A\u062D\u062F\u064A"
    ),
    /* @__PURE__ */ import_react2.default.createElement(
      "p",
      {
        id: "resultMsg",
        style: {
          fontSize: "1.05rem",
          color: "var(--ps-muted)",
          fontWeight: "700",
          margin: "0 0 20px"
        }
      },
      "\u0644\u0642\u062F \u062D\u0635\u0644\u062A \u0639\u0644\u0649 5 \u0645\u0646 5"
    ),
    /* @__PURE__ */ import_react2.default.createElement(
      "div",
      {
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "20px",
          background: "var(--ps-card-alt)",
          padding: "16px 30px",
          borderRadius: "20px",
          marginBottom: "24px"
        }
      },
      /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement(
        "small",
        {
          style: {
            display: "block",
            color: "var(--ps-muted)",
            fontWeight: "800"
          }
        },
        "\u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0626\u0648\u064A\u0629"
      ), /* @__PURE__ */ import_react2.default.createElement(
        "strong",
        {
          id: "resPercentage",
          style: { fontSize: "1.4rem", color: "#1a6bdb" }
        },
        "100%"
      )),
      /* @__PURE__ */ import_react2.default.createElement(
        "div",
        {
          style: {
            width: "1px",
            height: "36px",
            background: "var(--ps-border)"
          }
        }
      ),
      /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement(
        "small",
        {
          style: {
            display: "block",
            color: "var(--ps-muted)",
            fontWeight: "800"
          }
        },
        "\u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u0643\u062A\u0633\u0628\u0629"
      ), /* @__PURE__ */ import_react2.default.createElement(
        "strong",
        {
          id: "resEarnedPoints",
          style: { fontSize: "1.4rem", color: "#f59e0b" }
        },
        "+10 \u0646\u0642\u0627\u0637"
      ))
    ),
    /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        onClick: function(event) {
          const result = function(event2) {
            returnToLobby();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: {
          background: "#1a6bdb",
          color: "#fff",
          border: "none",
          padding: "12px 30px",
          borderRadius: "50px",
          fontWeight: "800",
          fontSize: "1rem",
          cursor: "pointer"
        }
      },
      /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-redo" }),
      " \u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0633\u0627\u062D\u0629\n                    "
    ))
  )), /* @__PURE__ */ import_react2.default.createElement("aside", { className: "ps-side-col" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "side-widget-card" }, /* @__PURE__ */ import_react2.default.createElement("h3", { className: "widget-title" }, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-wallet", style: { color: "#1a6bdb" } }), " \u062A\u062D\u0648\u064A\u0644 \u0646\u0642\u0627\u0637 \u0627\u0644\u0644\u0639\u0628\u0629"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "redeem-box" }, /* @__PURE__ */ import_react2.default.createElement("h4", null, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-wallet", style: { color: "#1a6bdb" } }), " \u062D\u0648\u0651\u0644 \u0646\u0642\u0627\u0637\u0643 \u0625\u0644\u0649 \u0631\u0635\u064A\u062F \u0627\u0644\u0645\u062D\u0641\u0638\u0629"), /* @__PURE__ */ import_react2.default.createElement(
    "p",
    {
      id: "walletBalanceInfo",
      style: {
        margin: "0",
        fontSize: "0.84rem",
        color: "var(--ps-muted)",
        fontWeight: "700"
      }
    },
    "\u0643\u0644 \u0646\u0642\u0637\u062A\u064A\u0646 = 1 \u062C\u0646\u064A\u0647. \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0641\u064A \u0627\u0644\u0639\u0645\u0644\u064A\u0629 \u0627\u0644\u0648\u0627\u062D\u062F\u0629 1000 \u0646\u0642\u0637\u0629 (500 \u062C\u0646\u064A\u0647)."
  ), /* @__PURE__ */ import_react2.default.createElement(
    "label",
    {
      htmlFor: "walletPointsInput",
      style: {
        display: "block",
        margin: "12px 0 6px",
        fontSize: ".82rem",
        fontWeight: "800"
      }
    },
    "\u0639\u062F\u062F \u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u0631\u0627\u062F \u062A\u062D\u0648\u064A\u0644\u0647\u0627"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "input",
    {
      id: "walletPointsInput",
      type: "number",
      min: "2",
      max: "1000",
      step: "2",
      inputMode: "numeric",
      "aria-describedby": "walletConversionPreview",
      placeholder: "\u0645\u0646 2 \u0625\u0644\u0649 1000 \u0646\u0642\u0637\u0629",
      style: {
        width: "100%",
        padding: "10px 12px",
        border: "1px solid var(--ps-border)",
        borderRadius: "10px",
        background: "var(--ps-card)",
        color: "var(--ps-text)",
        font: "inherit"
      }
    }
  ), /* @__PURE__ */ import_react2.default.createElement("div", { className: "redeem-progress-bar" }, /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      className: "redeem-progress-fill",
      id: "redeemFill",
      style: { width: "0%" }
    }
  )), /* @__PURE__ */ import_react2.default.createElement(
    "small",
    {
      style: {
        fontWeight: "800",
        color: "var(--ps-muted)",
        fontSize: "0.78rem"
      },
      id: "redeemText"
    },
    "\u062D\u062F \u0627\u0644\u062A\u062D\u0648\u064A\u0644: 1000 \u0646\u0642\u0637\u0629 = 500 \u062C\u0646\u064A\u0647"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "small",
    {
      id: "walletConversionPreview",
      "aria-live": "polite",
      style: {
        display: "block",
        marginTop: "8px",
        fontWeight: "800",
        color: "var(--ps-muted)"
      }
    },
    "\u0643\u0644 \u0646\u0642\u0637\u062A\u064A\u0646 = 1 \u062C\u0646\u064A\u0647."
  )), /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      className: "btn-redeem",
      id: "btnConvertWallet",
      onClick: function(event) {
        const result = function(event2) {
          redeemPointsToWallet();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      disabled: true
    },
    /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-wallet" }),
    " \u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0646\u0642\u0627\u0637 \u0625\u0644\u0649 \u0631\u0635\u064A\u062F\n                "
  ), /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      id: "myCouponsList",
      style: { marginTop: "16px", display: "none" }
    },
    /* @__PURE__ */ import_react2.default.createElement(
      "h5",
      {
        style: {
          margin: "0 0 8px",
          fontSize: "0.85rem",
          fontWeight: "800",
          color: "var(--ps-muted)"
        }
      },
      "\u0623\u0643\u0648\u0627\u062F \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0633\u0627\u0628\u0642\u0629:"
    ),
    /* @__PURE__ */ import_react2.default.createElement(
      "div",
      {
        id: "couponsContainer",
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "8px"
        }
      }
    )
  )), /* @__PURE__ */ import_react2.default.createElement("div", { className: "side-widget-card" }, /* @__PURE__ */ import_react2.default.createElement("h3", { className: "widget-title" }, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-trophy", style: { color: "#f59e0b" } }), " \u0623\u0628\u0637\u0627\u0644 \u0627\u0644\u062A\u062D\u062F\u064A (\u0627\u0644\u0645\u062A\u0635\u062F\u0631\u0648\u0646)"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "leaderboard-list", id: "leaderboardList" }, /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      style: {
        textAlign: "center",
        padding: "15px",
        color: "var(--ps-muted)",
        fontSize: "0.85rem",
        fontWeight: "700"
      }
    },
    "\n                        \u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0644\u0648\u062D\u0629 \u0627\u0644\u0634\u0631\u0641...\n                    "
  )))))));
}
