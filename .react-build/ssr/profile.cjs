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

// frontend/pages/profile.jsx
var profile_exports = {};
__export(profile_exports, {
  default: () => Page
});
module.exports = __toCommonJS(profile_exports);
var import_react3 = __toESM(require("react"));

// frontend/components/SiteFooter.jsx
var import_react = __toESM(require("react"));
function SiteFooter() {
  return /* @__PURE__ */ import_react.default.createElement("footer", { className: "site-footer" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "footer-container" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "footer-top" }, /* @__PURE__ */ import_react.default.createElement("div", null), /* @__PURE__ */ import_react.default.createElement("div", { className: "footer-social" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u062A\u0627\u0628\u0639\u0646\u0627 \u0639\u0644\u0649 \u0627\u0644\u0633\u0648\u0634\u064A\u0627\u0644 \u0645\u064A\u062F\u064A\u0627"), /* @__PURE__ */ import_react.default.createElement("div", { className: "social-icons" }, /* @__PURE__ */ import_react.default.createElement(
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
    /* @__PURE__ */ import_react.default.createElement("div", { className: "footer-info" }, /* @__PURE__ */ import_react.default.createElement("p", null, "\xA9 2026 EDGE Academy. \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629. \u062A\u0637\u0648\u064A\u0631 ", /* @__PURE__ */ import_react.default.createElement(
      "a",
      {
        href: "https://www.facebook.com/share/19P6ZMcvw1/?mibextid=wwXIfr",
        target: "_blank",
        rel: "noopener noreferrer",
        style: {
          color: "var(--primary-red)",
          textDecoration: "none",
          fontWeight: "700"
        }
      },
      "ENG/Zeyad Mohamed"
    )))
  )));
}

// frontend/components/CatalogHeader.jsx
var import_react2 = __toESM(require("react"));
function navClass(base, href, active) {
  return base + (href === active ? " active" : "");
}
function CatalogHeader({ active }) {
  return /* @__PURE__ */ import_react2.default.createElement("header", null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "header-inner" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "header-right" }, /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "/",
      className: "header-brand",
      "aria-label": "EDGE Academy \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"
    },
    /* @__PURE__ */ import_react2.default.createElement(
      "img",
      {
        src: "imges/logo-light-mode.png",
        alt: "EDGE Academy",
        className: "logo-img logo-light"
      }
    ),
    /* @__PURE__ */ import_react2.default.createElement(
      "img",
      {
        src: "imges/logo-dark-mode.png",
        alt: "EDGE Academy",
        className: "logo-img logo-dark"
      }
    )
  ), /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      type: "button",
      className: "language-switcher",
      "aria-label": "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0644\u063A\u0629",
      title: "Switch Language"
    },
    /* @__PURE__ */ import_react2.default.createElement("span", null, "EN"),
    /* @__PURE__ */ import_react2.default.createElement(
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
      /* @__PURE__ */ import_react2.default.createElement("circle", { cx: "12", cy: "12", r: "10" }),
      /* @__PURE__ */ import_react2.default.createElement("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
      /* @__PURE__ */ import_react2.default.createElement("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
    )
  )), /* @__PURE__ */ import_react2.default.createElement("div", { className: "header-center" }, /* @__PURE__ */ import_react2.default.createElement("a", { href: "/", className: navClass("nav-link-item", "/", active) }, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "teachers",
      className: navClass("nav-link-item", "teachers", active)
    },
    "\u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "subjects",
      className: navClass("nav-link-item", "subjects", active)
    },
    "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "courses",
      className: navClass("nav-link-item", "courses", active)
    },
    "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "exams",
      className: navClass("nav-link-item", "exams", active)
    },
    "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"
  ), /* @__PURE__ */ import_react2.default.createElement(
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
  ), /* @__PURE__ */ import_react2.default.createElement(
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
    /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-crown" }),
    " \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646\n            "
  )), /* @__PURE__ */ import_react2.default.createElement("div", { className: "header-left" }, /* @__PURE__ */ import_react2.default.createElement("nav", { className: "header-actions", id: "authActions" }, /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "login",
      className: "edge-button edge-button--secondary btn-outline"
    },
    "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "register",
      className: "edge-button edge-button--primary btn-fill"
    },
    "\u0633\u062C\u0644 \u0627\u0644\u0622\u0646"
  )), /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      className: "user-dropdown-container",
      id: "userDropdownArea",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react2.default.createElement(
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
      /* @__PURE__ */ import_react2.default.createElement("span", { id: "navUserName" }, "\u0627\u0644\u0637\u0627\u0644\u0628"),
      /* @__PURE__ */ import_react2.default.createElement("div", { className: "user-icon-circle" }, "\u{1F464}")
    ),
    /* @__PURE__ */ import_react2.default.createElement("div", { className: "user-dropdown-menu", id: "userMenu" }, /* @__PURE__ */ import_react2.default.createElement(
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
    ), /* @__PURE__ */ import_react2.default.createElement("a", { href: "profile", className: "menu-item" }, "\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "menu-item balance-item" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u{1F4B0} \u0627\u0644\u0631\u0635\u064A\u062F:"), /* @__PURE__ */ import_react2.default.createElement("span", { id: "userPoints" }, "0"), " \u062C.\u0645\n                    "), /* @__PURE__ */ import_react2.default.createElement("hr", null), /* @__PURE__ */ import_react2.default.createElement(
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
  ), /* @__PURE__ */ import_react2.default.createElement("div", { className: "theme-capsule", "aria-label": "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0645\u0638\u0647\u0631" }, /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      type: "button",
      className: "theme-toggle",
      "aria-label": "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646",
      "aria-pressed": "false",
      title: "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646"
    }
  )), /* @__PURE__ */ import_react2.default.createElement(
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
    /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-bars" })
  ))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "mobile-nav-menu", id: "mobileNavMenu" }, /* @__PURE__ */ import_react2.default.createElement(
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
  ), /* @__PURE__ */ import_react2.default.createElement("a", { href: "/", className: navClass("mobile-nav-link", "/", active) }, "\u{1F3E0} \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "teachers",
      className: navClass("mobile-nav-link", "teachers", active)
    },
    "\u{1F468}\u200D\u{1F3EB} \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "subjects",
      className: navClass("mobile-nav-link", "subjects", active)
    },
    "\u{1F4DA} \u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "courses",
      className: navClass("mobile-nav-link", "courses", active)
    },
    "\u{1F3A5} \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "exams",
      className: navClass("mobile-nav-link", "exams", active)
    },
    "\u{1F4DD} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"
  ), /* @__PURE__ */ import_react2.default.createElement(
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
  ), /* @__PURE__ */ import_react2.default.createElement("div", { className: "mobile-menu-auth", id: "mobileAuthGuest" }, /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "login",
      className: "edge-button edge-button--secondary btn-outline",
      style: { textAlign: "center" }
    },
    "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
  ), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "register",
      className: "edge-button edge-button--primary btn-fill",
      style: { textAlign: "center" }
    },
    "\u0633\u062C\u0644 \u0627\u0644\u0622\u0646"
  )), /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      className: "mobile-menu-auth",
      id: "mobileAuthUser",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react2.default.createElement(
      "a",
      {
        href: "profile",
        className: navClass("mobile-nav-link", "profile", active)
      },
      "\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644"
    ),
    /* @__PURE__ */ import_react2.default.createElement(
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

// frontend/pages/profile.jsx
function Page() {
  return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(CatalogHeader, { active: "profile" }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "royal-wrapper" }, /* @__PURE__ */ import_react3.default.createElement("aside", { className: "royal-sidebar", id: "royalSidebar" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "sidebar-drawer-top-bar" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "sidebar-drawer-title" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-list-ul", "aria-hidden": "true" }), /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0642\u0627\u0626\u0645\u0629 \u062D\u0633\u0627\u0628\u064A")), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      className: "sidebar-close-btn",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          toggleProfileSidebar(false);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      "aria-label": "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629"
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-times", "aria-hidden": "true" })
  )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "sidebar-user-header" }, /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: "avatar-container",
      onClick: function(event) {
        const result = function(event2) {
          document.getElementById("avatarInput").click();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      style: { cursor: "pointer" },
      title: "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0634\u062E\u0635\u064A\u0629"
    },
    /* @__PURE__ */ import_react3.default.createElement(
      "img",
      {
        src: "imges/man.webp",
        id: "profileImg",
        className: "sidebar-avatar",
        alt: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0634\u062E\u0635\u064A\u0629"
      }
    ),
    /* @__PURE__ */ import_react3.default.createElement("span", { className: "online-pulse" }),
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "avatar-hover-overlay", "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-camera" })),
    /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        type: "file",
        id: "avatarInput",
        accept: "image/*",
        style: { display: "none" }
      }
    )
  ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "sidebar-user-copy" }, /* @__PURE__ */ import_react3.default.createElement("h4", { id: "sideUserName" }, "\u0637\u0627\u0644\u0628 EDGE Academy"), /* @__PURE__ */ import_react3.default.createElement("p", { id: "sideUserGrade" }, "-"))), /* @__PURE__ */ import_react3.default.createElement("nav", { className: "sidebar-nav", "aria-label": "\u0623\u0642\u0633\u0627\u0645 \u062D\u0633\u0627\u0628 \u0627\u0644\u0637\u0627\u0644\u0628" }, /* @__PURE__ */ import_react3.default.createElement("a", { className: "side-item", href: "student-dashboard" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-table-columns", "aria-hidden": "true" }), /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0644\u0648\u062D\u0629 \u0627\u0644\u0637\u0627\u0644\u0628")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "sidebar-category-header" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u062D\u0633\u0627\u0628\u064A")), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      className: "side-item active",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          switchTab("tab-user", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-user-circle", "aria-hidden": "true" }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0645\u0644\u0641 \u0627\u0644\u0637\u0627\u0644\u0628")
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      className: "side-item",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          switchTab("tab-qr-card", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-id-card", "aria-hidden": "true" }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0643\u0627\u0631\u062A \u0627\u0644\u062D\u0636\u0648\u0631")
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      className: "side-item",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          switchTab("tab-wallet", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-wallet", "aria-hidden": "true" }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0631\u0635\u064A\u062F \u0627\u0644\u0645\u062D\u0641\u0638\u0629")
  ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "sidebar-category-header" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0648\u0627\u0644\u0645\u062F\u0641\u0648\u0639\u0627\u062A")), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      className: "side-item",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          switchTab("tab-recharge", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-money-bill-wave", "aria-hidden": "true" }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0634\u062D\u0646 \u0643\u0648\u062F \u0627\u0644\u0633\u0646\u062A\u0631")
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      className: "side-item",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          switchTab("tab-invoices", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-file-invoice-dollar", "aria-hidden": "true" }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0633\u062C\u0644 \u0627\u0644\u0641\u0648\u0627\u062A\u064A\u0631")
  ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "sidebar-category-header" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629")), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      className: "side-item",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          switchTab("tab-support", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-headset", "aria-hidden": "true" }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A \u0648\u0627\u0644\u062A\u0630\u0627\u0643\u0631")
  ))), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      className: "sidebar-mobile-toggle",
      id: "profileSidebarToggleBtn",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          toggleProfileSidebar();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      "aria-controls": "royalSidebar",
      "aria-expanded": "false",
      "aria-label": "\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629"
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-bars", "aria-hidden": "true" }),
    /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629")
  ), /* @__PURE__ */ import_react3.default.createElement("main", { className: "royal-content" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mobile-section-header-card", "aria-label": "\u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u062D\u0627\u0644\u064A" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mobile-section-info" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "mobile-section-label" }, "\u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0645\u0639\u0631\u0648\u0636:"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "mobile-section-current" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-user-circle", id: "mobileActiveTabIcon" }), /* @__PURE__ */ import_react3.default.createElement("span", { id: "mobileActiveTabTitle" }, "\u0645\u0644\u0641 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645")))), /* @__PURE__ */ import_react3.default.createElement("div", { id: "tab-user", className: "profile-pane active" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "glass-section-title" }, /* @__PURE__ */ import_react3.default.createElement("h3", null, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-id-card" }), " \u0645\u0644\u0641 \u0627\u0644\u0637\u0627\u0644\u0628")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "user-info-display" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "info-item" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0644\u0627\u0633\u0645:"), " ", /* @__PURE__ */ import_react3.default.createElement("b", { id: "u-name" }, "-")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "info-item" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0644\u0647\u0627\u062A\u0641:"), " ", /* @__PURE__ */ import_react3.default.createElement("b", { id: "u-phone" }, "-")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "info-item" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0644\u0628\u0631\u064A\u062F:"), " ", /* @__PURE__ */ import_react3.default.createElement("b", { id: "u-email" }, "-")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "info-item" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629:"), " ", /* @__PURE__ */ import_react3.default.createElement("b", { id: "u-grade" }, "-")))), /* @__PURE__ */ import_react3.default.createElement("div", { id: "tab-wallet", className: "profile-pane" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "glass-section-title" }, /* @__PURE__ */ import_react3.default.createElement("h3", null, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-wallet", "aria-hidden": "true" }), " \u0631\u0635\u064A\u062F \u0627\u0644\u0645\u062D\u0641\u0638\u0629")), /* @__PURE__ */ import_react3.default.createElement("section", { className: "wallet-summary", "aria-label": "\u0645\u0644\u062E\u0635 \u0627\u0644\u0645\u062D\u0641\u0638\u0629" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "wallet-summary-label" }, "\u0627\u0644\u0631\u0635\u064A\u062F \u0627\u0644\u0645\u062A\u0627\u062D"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "wallet-summary-balance" }, /* @__PURE__ */ import_react3.default.createElement("span", { id: "wallet-balance" }, "\u2014"), /* @__PURE__ */ import_react3.default.createElement("small", null, "\u062C.\u0645"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "wallet-pending" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "wallet-pending-label" }, "\u0637\u0644\u0628\u0627\u062A \u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629"), /* @__PURE__ */ import_react3.default.createElement("strong", { id: "wallet-pending-count" }, "\u2014"))), /* @__PURE__ */ import_react3.default.createElement(
    "section",
    {
      className: "wallet-payment-section",
      "aria-labelledby": "walletPaymentTitle"
    },
    /* @__PURE__ */ import_react3.default.createElement("h4", { className: "wallet-section-title", id: "walletPaymentTitle" }, "\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u062D\u0648\u064A\u0644"),
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "wallet-payment-methods" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "wallet-payment-method" }, /* @__PURE__ */ import_react3.default.createElement("strong", null, "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629"), /* @__PURE__ */ import_react3.default.createElement("span", { id: "wallet-phone-number" }, "01556448880"), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        onClick: function(event) {
          const result = function(event2) {
            copyWalletValue("01556448880");
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      "\u0646\u0633\u062E \u0627\u0644\u0631\u0642\u0645"
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "wallet-payment-method" }, /* @__PURE__ */ import_react3.default.createElement("strong", null, "InstaPay"), /* @__PURE__ */ import_react3.default.createElement("span", { id: "wallet-instapay-account" }, "zeyadmhmd1@instapay"), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        onClick: function(event) {
          const result = function(event2) {
            copyWalletValue("zeyadmhmd1@instapay");
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      "\u0646\u0633\u062E \u0627\u0644\u062D\u0633\u0627\u0628"
    ))),
    /* @__PURE__ */ import_react3.default.createElement("p", { className: "wallet-notice" }, "\u062D\u0648\u0651\u0644 \u0627\u0644\u0645\u0628\u0644\u063A \u0625\u0644\u0649 \u0625\u062D\u062F\u0649 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0623\u0639\u0644\u0627\u0647\u060C \u062B\u0645 \u0623\u0631\u0633\u0644 \u0635\u0648\u0631\u0629 \u0627\u0644\u0625\u064A\u0635\u0627\u0644. \u064A\u064F\u0636\u0627\u0641 \u0627\u0644\u0631\u0635\u064A\u062F \u0628\u0639\u062F \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0641\u0642\u0637.")
  ), /* @__PURE__ */ import_react3.default.createElement("form", { className: "wallet-deposit-form", id: "wallet-deposit-form" }, /* @__PURE__ */ import_react3.default.createElement("h4", null, "\u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u0634\u062D\u0646"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "wallet-form-grid" }, /* @__PURE__ */ import_react3.default.createElement("label", { className: "wallet-field" }, "\n                        \u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644\n                        ", /* @__PURE__ */ import_react3.default.createElement("select", { name: "method", required: true }, /* @__PURE__ */ import_react3.default.createElement("option", { value: "wallet" }, "\u0645\u062D\u0641\u0638\u0629 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629"), /* @__PURE__ */ import_react3.default.createElement("option", { value: "instapay" }, "InstaPay"))), /* @__PURE__ */ import_react3.default.createElement("label", { className: "wallet-field" }, "\n                        \u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0645\u062D\u0648\u0651\u0644 (\u062C.\u0645)\n                        ", /* @__PURE__ */ import_react3.default.createElement(
    "input",
    {
      name: "amount",
      type: "number",
      min: "0.01",
      step: "0.01",
      inputMode: "decimal",
      required: true
    }
  )), /* @__PURE__ */ import_react3.default.createElement("label", { className: "wallet-field" }, "\n                        \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 \u0627\u0644\u0630\u064A \u062A\u0645 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0645\u0646\u0647\n                        ", /* @__PURE__ */ import_react3.default.createElement(
    "input",
    {
      name: "senderPhone",
      type: "tel",
      inputMode: "tel",
      autoComplete: "tel",
      maxLength: "20",
      required: true
    }
  )), /* @__PURE__ */ import_react3.default.createElement("label", { className: "wallet-field" }, "\n                        \u0635\u0648\u0631\u0629 \u0625\u064A\u0635\u0627\u0644 \u0627\u0644\u062A\u062D\u0648\u064A\u0644\n                        ", /* @__PURE__ */ import_react3.default.createElement(
    "input",
    {
      name: "proof",
      type: "file",
      accept: "image/jpeg,image/png,image/webp",
      required: true
    }
  ))), /* @__PURE__ */ import_react3.default.createElement("button", { className: "wallet-submit", type: "submit" }, "\u0625\u0631\u0633\u0627\u0644 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629"), /* @__PURE__ */ import_react3.default.createElement(
    "p",
    {
      className: "wallet-message",
      id: "wallet-message",
      role: "status",
      "aria-live": "polite"
    }
  ), /* @__PURE__ */ import_react3.default.createElement("p", { className: "wallet-notice" }, "\u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629 JPG \u0648PNG \u0648WEBP\u060C \u0628\u062D\u062F \u0623\u0642\u0635\u0649 3 \u0645\u064A\u062C\u0627\u0628\u0627\u064A\u062A.")), /* @__PURE__ */ import_react3.default.createElement(
    "section",
    {
      className: "wallet-history-section",
      "aria-labelledby": "walletHistoryTitle"
    },
    /* @__PURE__ */ import_react3.default.createElement("h4", { className: "wallet-section-title", id: "walletHistoryTitle" }, "\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0634\u062D\u0646 \u0627\u0644\u0633\u0627\u0628\u0642\u0629"),
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "table-responsive" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "wallet-history-table" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", null, /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u0645\u0628\u0644\u063A"), /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u0637\u0631\u064A\u0642\u0629"), /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u062D\u0627\u0644\u0629"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { id: "wallet-deposits-list" }, /* @__PURE__ */ import_react3.default.createElement("tr", null, /* @__PURE__ */ import_react3.default.createElement("td", { colSpan: "4" }, "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A..."))))),
    /* @__PURE__ */ import_react3.default.createElement(
      "h4",
      {
        className: "wallet-section-title",
        style: { marginTop: "24px" }
      },
      "\u062D\u0631\u0643\u0629 \u0627\u0644\u0645\u062D\u0641\u0638\u0629"
    ),
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "table-responsive" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "wallet-history-table" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", null, /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u0628\u064A\u0627\u0646"), /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u0645\u0628\u0644\u063A"), /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u0631\u0635\u064A\u062F \u0628\u0639\u062F \u0627\u0644\u0639\u0645\u0644\u064A\u0629"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { id: "wallet-transactions-list" }, /* @__PURE__ */ import_react3.default.createElement("tr", null, /* @__PURE__ */ import_react3.default.createElement("td", { colSpan: "4" }, "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0631\u0643\u0629...")))))
  )), /* @__PURE__ */ import_react3.default.createElement("div", { id: "tab-recharge", className: "profile-pane" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "glass-section-title" }, /* @__PURE__ */ import_react3.default.createElement("h3", null, "\u0634\u062D\u0646 \u0643\u0648\u062F \u0627\u0644\u0633\u0646\u062A\u0631")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "recharge-container" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "input-glow-row" }, /* @__PURE__ */ import_react3.default.createElement(
    "input",
    {
      type: "text",
      id: "centerCode",
      placeholder: "\u0623\u062F\u062E\u0644 \u0627\u0644\u0643\u0648\u062F \u0627\u0644\u0645\u0643\u0648\u0646 \u0645\u0646 12 \u0631\u0642\u0645"
    }
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      onClick: function(event) {
        const result = function(event2) {
          checkCenterCode();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "edge-button edge-button--primary btn-royal-action"
    },
    "\u062A\u062D\u0642\u0642"
  )), /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      id: "codePreview",
      className: "code-preview-card",
      style: { display: "none" }
    }
  ))), /* @__PURE__ */ import_react3.default.createElement("div", { id: "tab-invoices", className: "profile-pane" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "glass-section-title" }, /* @__PURE__ */ import_react3.default.createElement("h3", null, "\u0633\u062C\u0644 \u0627\u0644\u0641\u0648\u0627\u062A\u064A\u0631")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "table-responsive" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "royal-table" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", null, /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u0628\u064A\u0627\u0646"), /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u0645\u0628\u0644\u063A"), /* @__PURE__ */ import_react3.default.createElement("th", null, "\u0627\u0644\u062D\u0627\u0644\u0629"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { id: "student-invoices-list" }, /* @__PURE__ */ import_react3.default.createElement("tr", null, /* @__PURE__ */ import_react3.default.createElement(
    "td",
    {
      colSpan: "4",
      style: { textAlign: "center", padding: "30px" }
    },
    "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0641\u0648\u0627\u062A\u064A\u0631..."
  )))))), /* @__PURE__ */ import_react3.default.createElement("div", { id: "tab-support", className: "profile-pane" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "glass-section-title" }, /* @__PURE__ */ import_react3.default.createElement("h3", null, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-headset" }), " \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A \u0648\u0627\u0644\u062A\u0630\u0627\u0643\u0631")), /* @__PURE__ */ import_react3.default.createElement(
    "iframe",
    {
      id: "profileSupportFrame",
      "data-src": "support?embed=1",
      title: "\u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A \u0648\u0627\u0644\u062A\u0630\u0627\u0643\u0631",
      style: {
        width: "100%",
        height: "min(78vh, 720px)",
        minHeight: "600px",
        border: "0",
        borderRadius: "20px",
        background: "transparent"
      }
    }
  )), /* @__PURE__ */ import_react3.default.createElement("div", { id: "tab-qr-card", className: "profile-pane" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "glass-section-title" }, /* @__PURE__ */ import_react3.default.createElement("h3", null, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-qrcode" }), " \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0630\u0643\u064A\u0629 \u0644\u0644\u0637\u0627\u0644\u0628")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "student-id-pass-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "id-pass-header" }, /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "12px"
      }
    },
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "id-pass-logo" }, "EDGE"),
    /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement(
      "h4",
      {
        style: {
          margin: "0",
          fontSize: "1.15rem",
          fontWeight: "900",
          color: "#fff"
        }
      },
      "EDGE Academy"
    ), /* @__PURE__ */ import_react3.default.createElement("span", { style: { fontSize: "0.75rem", color: "#fca5a5" } }, "Student Attendance Pass"))
  ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "id-pass-status" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-check-circle" }), " \u062D\u0633\u0627\u0628 \u0646\u0634\u0637")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "id-pass-body" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "id-pass-qr-frame" }, /* @__PURE__ */ import_react3.default.createElement(
    "img",
    {
      id: "student-qr-img-tab",
      src: "",
      alt: "\u0631\u0645\u0632 QR",
      className: "student-qr-image",
      style: { width: "200px", height: "200px" },
      onError: function(event) {
        const result = function(event2) {
          this.src = "imges/man.webp";
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "id-pass-details" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "id-detail-row" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628:"), /* @__PURE__ */ import_react3.default.createElement("strong", { id: "id-card-student-name" }, "-")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "id-detail-row" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629:"), /* @__PURE__ */ import_react3.default.createElement("strong", { id: "id-card-student-grade" }, "-")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "id-detail-row" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641:"), /* @__PURE__ */ import_react3.default.createElement("strong", { id: "id-card-student-phone" }, "-")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "id-detail-row" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0644\u0644\u0633\u0646\u062A\u0631:"), /* @__PURE__ */ import_react3.default.createElement(
    "strong",
    {
      id: "student-qr-code-val-tab",
      style: {
        color: "var(--primary-red)",
        fontFamily: "monospace"
      }
    },
    "-"
  )))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "id-pass-footer" }, /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      onClick: function(event) {
        const result = function(event2) {
          downloadStudentQR();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "btn-qr-download",
      type: "button"
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-download" }),
    " \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0628\u0637\u0627\u0642\u0629 (\u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629)\n                    "
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      onClick: function(event) {
        const result = function(event2) {
          window.print();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "btn-qr-download",
      style: { background: "#475569" },
      type: "button"
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-print" }),
    " \u0637\u0628\u0627\u0639\u0629 \u0627\u0644\u0643\u0627\u0631\u062A\n                    "
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      onClick: function(event) {
        const result = function(event2) {
          openQRModal();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "btn-qr-download",
      style: { background: "#2563eb" },
      type: "button"
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-expand" }),
    " \u062A\u0643\u0628\u064A\u0631 \u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062F\n                    "
  )))))), /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      id: "qrEnlargeModal",
      style: {
        display: "none",
        position: "fixed",
        inset: "0",
        background: "rgba(0,0,0,0.85)",
        zIndex: "9999",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(8px)"
      }
    },
    /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        style: {
          background: "#fff",
          borderRadius: "24px",
          padding: "35px 30px",
          textAlign: "center",
          maxWidth: "380px",
          width: "90%",
          boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
          position: "relative",
          animation: "popupZoom 0.25s ease"
        }
      },
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: function(event) {
            const result = function(event2) {
              closeQRModal();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            position: "absolute",
            top: "15px",
            left: "15px",
            background: "#f1f5f9",
            border: "none",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            fontSize: "1.1rem",
            cursor: "pointer",
            color: "#475569"
          }
        },
        "\u2715"
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        "h3",
        {
          style: {
            marginTop: "0",
            color: "#111827",
            fontWeight: "800",
            fontSize: "1.3rem"
          }
        },
        "\u0631\u0645\u0632 \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0641\u0648\u0631\u064A"
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        "p",
        {
          style: {
            color: "#6b7280",
            fontSize: "0.88rem",
            marginBottom: "20px"
          }
        },
        "\u0648\u062C\u0651\u0647 \u0647\u0630\u0627 \u0627\u0644\u0631\u0645\u0632 \u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0644\u062A\u0633\u062C\u064A\u0644 \u062D\u0636\u0648\u0631\u0643 \u0641\u064A \u0627\u0644\u062D\u0635\u0629"
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          style: {
            background: "#f8fafc",
            padding: "15px",
            borderRadius: "18px",
            border: "2px dashed #cbd5e1",
            display: "inline-block",
            marginBottom: "15px"
          }
        },
        /* @__PURE__ */ import_react3.default.createElement(
          "img",
          {
            id: "modal-qr-img",
            src: "",
            alt: "\u0643\u0648\u062F \u0627\u0644\u062D\u0636\u0648\u0631",
            style: {
              width: "220px",
              height: "220px",
              display: "block",
              borderRadius: "10px"
            }
          }
        )
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          style: {
            fontFamily: "monospace",
            fontWeight: "700",
            color: "var(--primary-red)",
            fontSize: "1.05rem"
          },
          id: "modal-qr-code-val"
        },
        "-"
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: function(event) {
            const result = function(event2) {
              downloadStudentQR();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          className: "btn-qr-download",
          style: {
            width: "100%",
            marginTop: "20px",
            justifyContent: "center"
          },
          type: "button"
        },
        /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-download" }),
        " \u062D\u0641\u0638 \u0627\u0644\u0631\u0645\u0632 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632\n        "
      )
    )
  ), /* @__PURE__ */ import_react3.default.createElement(SiteFooter, null), /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: "sidebar-backdrop",
      id: "sidebarBackdrop",
      onClick: function(event) {
        const result = function(event2) {
          toggleProfileSidebar(false);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  ));
}
