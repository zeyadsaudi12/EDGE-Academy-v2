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

// frontend/pages/watch.jsx
var watch_exports = {};
__export(watch_exports, {
  default: () => Page
});
module.exports = __toCommonJS(watch_exports);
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
        strokeLinejoin: "round",
        "aria-hidden": "true"
      },
      /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "10" }),
      /* @__PURE__ */ import_react.default.createElement("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
      /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
    )
  )), /* @__PURE__ */ import_react.default.createElement("nav", { className: "header-center", "aria-label": "\u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u0631\u0626\u064A\u0633\u064A" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "nav-link-item" }, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("a", { href: "teachers", className: "nav-link-item" }, "\u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("a", { href: "subjects", className: "nav-link-item" }, "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("a", { href: "courses", className: "nav-link-item active" }, "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "exams", className: "nav-link-item" }, "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "play-study", className: "nav-link-item play-study-nav-btn" }, "\u{1F3AE} Play & Study"), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "admin",
      className: "nav-link-item admin-portal-nav-btn",
      id: "adminPortalNavBtn",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-crown", "aria-hidden": "true" }),
    " \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646\n            "
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-left" }, /* @__PURE__ */ import_react.default.createElement(
    "nav",
    {
      className: "header-actions",
      id: "authActions",
      "aria-label": "\u062D\u0633\u0627\u0628 \u0627\u0644\u0632\u0627\u0626\u0631"
    },
    /* @__PURE__ */ import_react.default.createElement(
      "a",
      {
        href: "login",
        className: "edge-button edge-button--secondary btn-outline"
      },
      "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "a",
      {
        href: "register",
        className: "edge-button edge-button--primary btn-fill"
      },
      "\u0633\u062C\u0644 \u0627\u0644\u0622\u0646"
    )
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
      /* @__PURE__ */ import_react.default.createElement("span", { id: "navUserName" }, "\u0627\u0644\u0637\u0627\u0644\u0628"),
      /* @__PURE__ */ import_react.default.createElement("span", { className: "user-icon-circle" }, "\u{1F464}")
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "user-dropdown-menu", id: "userMenu" }, /* @__PURE__ */ import_react.default.createElement(
      "a",
      {
        href: "admin",
        className: "menu-item",
        id: "adminMenuLink",
        style: { display: "none" }
      },
      "\u{1F451} \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646"
    ), /* @__PURE__ */ import_react.default.createElement("a", { href: "profile", className: "menu-item" }, "\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644"), /* @__PURE__ */ import_react.default.createElement("div", { className: "menu-item balance-item" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u{1F4B0} \u0627\u0644\u0631\u0635\u064A\u062F:"), " ", /* @__PURE__ */ import_react.default.createElement("span", { id: "userPoints" }, "0"), " \u062C.\u0645"), /* @__PURE__ */ import_react.default.createElement("hr", null), /* @__PURE__ */ import_react.default.createElement(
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
    /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-bars", "aria-hidden": "true" })
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "mobile-nav-menu", id: "mobileNavMenu" }, /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "admin",
      className: "mobile-nav-link",
      id: "mobileAdminLink",
      style: { display: "none" }
    },
    "\u{1F451} \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646"
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "mobile-nav-link" }, "\u{1F3E0} \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("a", { href: "teachers", className: "mobile-nav-link" }, "\u{1F468}\u200D\u{1F3EB} \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("a", { href: "subjects", className: "mobile-nav-link" }, "\u{1F4DA} \u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("a", { href: "courses", className: "mobile-nav-link active" }, "\u{1F3A5} \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "exams", className: "mobile-nav-link" }, "\u{1F4DD} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("a", { href: "play-study", className: "mobile-nav-link play-study-nav-btn" }, "\u{1F3AE} Play & Study"), /* @__PURE__ */ import_react.default.createElement("div", { className: "mobile-menu-auth", id: "mobileAuthGuest" }, /* @__PURE__ */ import_react.default.createElement(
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
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-page-root" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-left-col" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-top-bar" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "watch-back-btn",
      id: "watchBackBtn",
      onClick: function(event) {
        const result = function(event2) {
          goBackFromWatch();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      "aria-label": "\u0627\u0644\u0631\u062C\u0648\u0639 \u0644\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-arrow-right", "aria-hidden": "true" }),
    /* @__PURE__ */ import_react.default.createElement("span", null, "\u0631\u062C\u0648\u0639")
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "video-theater" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "video-secure-container", id: "videoContainer" }, /* @__PURE__ */ import_react.default.createElement(
    "video",
    {
      id: "secureVideo",
      preload: "metadata",
      playsInline: "",
      xWebkitAirplay: "deny",
      disablePictureInPicture: "",
      disableRemotePlayback: "",
      controlsList: "nodownload nofullscreen noremoteplayback"
    }
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "video-watermark", id: "videoWatermark" }), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "examPrerequisiteOverlay",
      style: {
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
        color: "#fff"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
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
          color: "#dda852"
        }
      },
      "\n                        \u{1F512}\n                    "
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "h2",
      {
        style: {
          fontSize: "1.4rem",
          fontWeight: "800",
          marginBottom: "8px",
          color: "#fff"
        }
      },
      "\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0645\u0642\u0641\u0648\u0644\u0629 \u0628\u0627\u0634\u062A\u0631\u0627\u0637 \u0627\u0645\u062A\u062D\u0627\u0646 \u0642\u0628\u0644\u064A"
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "p",
      {
        style: {
          fontSize: "0.95rem",
          color: "#a2a8c3",
          maxWidth: "480px",
          marginBottom: "16px",
          lineHeight: "1.6"
        }
      },
      "\n                        \u0644\u0627 \u064A\u0645\u0643\u0646\u0643 \u0645\u0634\u0627\u0647\u062F\u0629 \u0647\u0630\u0647 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0625\u0644\u0627 \u0628\u0639\u062F \u0627\u062C\u062A\u064A\u0627\u0632 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0642\u0628\u0644\u064A \u0623\u0648\u0644\u0627\u064B \u0628\u0646\u0633\u0628\u0629 ",
      /* @__PURE__ */ import_react.default.createElement("strong", null, "50% \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644"),
      " \u0644\u0636\u0645\u0627\u0646 \u0627\u0633\u062A\u064A\u0639\u0627\u0628\u0643 \u0644\u0644\u0645\u062D\u062A\u0648\u0649.\n                    "
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        id: "examPrerequisiteStatus",
        style: {
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "12px",
          padding: "12px 20px",
          marginBottom: "22px",
          fontSize: "0.9rem",
          color: "#f1f3f9"
        }
      },
      "\n                        \u062C\u0627\u0631\u064A \u0641\u062D\u0635 \u062D\u0627\u0644\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646...\n                    "
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "a",
      {
        id: "examPrerequisiteBtn",
        href: "exams",
        style: {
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
          transition: "transform 0.2s"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0628\u062F\u0623 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0622\u0646"),
      /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-arrow-left" })
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "video-loading-overlay", id: "loadingOverlay" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "loading-spinner" }), /* @__PURE__ */ import_react.default.createElement("p", { className: "loading-text" }, "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629...")), /* @__PURE__ */ import_react.default.createElement("div", { className: "custom-video-controls" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "video-progress-wrapper" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "video-progress-fill", id: "progressFill" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "controls-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "controls-left" }, /* @__PURE__ */ import_react.default.createElement("button", { className: "ctrl-btn play-btn", id: "playBtn" }, "\u25B6"), /* @__PURE__ */ import_react.default.createElement("div", { className: "volume-wrapper" }, /* @__PURE__ */ import_react.default.createElement("button", { className: "ctrl-btn", id: "volumeBtn" }, "\u{1F50A}"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "range",
      className: "volume-slider",
      id: "volumeSlider",
      min: "0",
      max: "1",
      step: "0.05",
      defaultValue: "1"
    }
  )), /* @__PURE__ */ import_react.default.createElement("span", { className: "time-display", id: "timeDisplay" }, "00:00 / 00:00")), /* @__PURE__ */ import_react.default.createElement("div", { className: "controls-right" }, /* @__PURE__ */ import_react.default.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ import_react.default.createElement("button", { className: "quality-badge", id: "speedBtn" }, "1x"), /* @__PURE__ */ import_react.default.createElement("div", { className: "quality-menu", id: "speedMenu" }, /* @__PURE__ */ import_react.default.createElement("button", { className: "quality-option", "data-speed": "0.75" }, "0.75x"), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "quality-option active",
      "data-speed": "1"
    },
    "1x \u0639\u0627\u062F\u064A"
  ), /* @__PURE__ */ import_react.default.createElement("button", { className: "quality-option", "data-speed": "1.25" }, "1.25x"), /* @__PURE__ */ import_react.default.createElement("button", { className: "quality-option", "data-speed": "1.5" }, "1.5x"), /* @__PURE__ */ import_react.default.createElement("button", { className: "quality-option", "data-speed": "2" }, "2x"))), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "ctrl-btn",
      id: "fullscreenBtn",
      title: "\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629"
    },
    "\u26F6"
  )))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-details-area" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-info-cards" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "info-card ic-views" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "ic-icon" }, "\u{1F441}"), /* @__PURE__ */ import_react.default.createElement("div", { className: "ic-text" }, /* @__PURE__ */ import_react.default.createElement("h5", null, "\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u0628\u0642\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("strong", { id: "remainingViews" }, "3"), " \u0645\u0634\u0627\u0647\u062F\u0629\n                    ")), /* @__PURE__ */ import_react.default.createElement("div", { className: "info-card ic-rules" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "ic-icon" }, "\u{1F6AB}"), /* @__PURE__ */ import_react.default.createElement("div", { className: "ic-text" }, /* @__PURE__ */ import_react.default.createElement("h5", null, "\u0642\u064A\u0648\u062F"), /* @__PURE__ */ import_react.default.createElement("strong", null, "\u062A\u0635\u0648\u064A\u0631  \u2022 \u062D\u0641\u0638"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "info-card ic-secure" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "ic-icon" }, "\u{1F6E1}"), /* @__PURE__ */ import_react.default.createElement("div", { className: "ic-text" }, /* @__PURE__ */ import_react.default.createElement("h5", null, "\u0627\u0644\u062D\u0645\u0627\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0645\u0641\u0639\u0651\u0644\u0629 - v3")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-title-block" }, /* @__PURE__ */ import_react.default.createElement("h1", { className: "watch-video-title", id: "videoTitle" }, "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."), /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-meta-bar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-teacher-info" }, /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      src: "imges/man.webp",
      id: "teacherAvatar",
      className: "watch-teacher-avatar",
      alt: "\u0627\u0644\u0645\u062F\u0631\u0633",
      onError: function(event) {
        const result = function(event2) {
          this.onerror = null;
          this.src = "imges/man.webp";
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-teacher-text" }, /* @__PURE__ */ import_react.default.createElement("h4", { id: "teacherName" }, "-"), /* @__PURE__ */ import_react.default.createElement("span", { id: "teacherSubject" }, "-")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      id: "followBtn",
      onClick: function(event) {
        const result = function(event2) {
          toggleFollow();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "watch-follow-btn"
    },
    "\u0645\u062A\u0627\u0628\u0639\u0629"
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-action-btns" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      id: "likeBtn",
      onClick: function(event) {
        const result = function(event2) {
          toggleLike();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      className: "watch-like-btn"
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "far fa-thumbs-up", id: "likeIcon" }),
    /* @__PURE__ */ import_react.default.createElement("span", { id: "likesCount" }, "0")
  )))), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "watch-ask-question-block",
      style: {
        marginTop: "25px",
        background: "var(--surface-alt)",
        padding: "20px",
        borderRadius: "16px",
        border: "1px solid var(--border)"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "h3",
      {
        style: {
          fontSize: "1.15rem",
          marginBottom: "12px",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "fas fa-question-circle",
          style: { color: "var(--primary)" }
        }
      ),
      "\n                    \u0647\u0644 \u0644\u062F\u064A\u0643 \u0633\u0624\u0627\u0644 \u062D\u0648\u0644 \u0647\u0630\u0647 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629\u061F\n                "
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "p",
      {
        style: {
          fontSize: "0.9rem",
          color: "var(--gray)",
          marginBottom: "15px"
        }
      },
      "\n                    \u0627\u0643\u062A\u0628 \u0633\u0624\u0627\u0644\u0643 \u0648\u0633\u064A\u062A\u0645 \u0625\u0631\u0633\u0627\u0644\u0647 \u0644\u0644\u0645\u0646\u0635\u0629\u060C \u0648\u0633\u064A\u0642\u0648\u0645 \u0627\u0644\u0645\u062F\u0631\u0633 \u0628\u0627\u0644\u0631\u062F \u0639\u0644\u064A\u0643 \u0639\u0628\u0631 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0644\u0627\u062D\u0642\u0627\u064B \u0628\u0634\u0643\u0644 \u062E\u0627\u0635.\n                "
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "textarea",
      {
        id: "studentQuestionText",
        rows: "3",
        placeholder: "\u0627\u0643\u062A\u0628 \u0633\u0624\u0627\u0644\u0643 \u0647\u0646\u0627 \u0628\u0648\u0636\u0648\u062D...",
        style: {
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
          outline: "none"
        }
      }
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        onClick: function(event) {
          const result = function(event2) {
            submitVideoQuestion();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        id: "submitQuestionBtn",
        style: {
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
          transition: "all 0.3s"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-paper-plane" }),
      " \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0633\u0624\u0627\u0644 \u0644\u0644\u0645\u062F\u0631\u0633\n                "
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "watch-attachments-block",
      id: "watchAttachmentsBlock",
      style: {
        marginTop: "25px",
        background: "var(--surface-alt)",
        padding: "22px",
        borderRadius: "18px",
        border: "1.5px solid var(--border)",
        display: "none"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "h3",
      {
        style: {
          fontSize: "1.15rem",
          marginBottom: "14px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "var(--text-dark)"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "fas fa-folder-open",
          style: { color: "#dda852" }
        }
      ),
      "\n                    \u0645\u0631\u0641\u0642\u0627\u062A \u0648\u0645\u0635\u0627\u062F\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0644\u0644\u062A\u062D\u0645\u064A\u0644\n                "
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "14px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { id: "bookletFilesContainer", style: { display: "none" } }, /* @__PURE__ */ import_react.default.createElement(
        "h5",
        {
          style: {
            fontSize: "0.92rem",
            color: "#2ec4b6",
            marginBottom: "8px",
            fontWeight: "700",
            display: "flex",
            alignItems: "center",
            gap: "6px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-book" }),
        " \u0627\u0644\u0645\u0630\u0643\u0631\u0629 \u0648\u0627\u0644\u0634\u0631\u0648\u062D\u0627\u062A:\n                        "
      ), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "bookletFilesList",
          style: { display: "flex", flexWrap: "wrap", gap: "10px" }
        }
      )),
      /* @__PURE__ */ import_react.default.createElement("div", { id: "homeworkFilesContainer", style: { display: "none" } }, /* @__PURE__ */ import_react.default.createElement(
        "h5",
        {
          style: {
            fontSize: "0.92rem",
            color: "#f4a261",
            marginBottom: "8px",
            fontWeight: "700",
            display: "flex",
            alignItems: "center",
            gap: "6px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-tasks" }),
        " \u0627\u0644\u0648\u0627\u062C\u0628 \u0648\u0627\u0644\u062A\u062F\u0631\u064A\u0628\u0627\u062A:\n                        "
      ), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "homeworkFilesList",
          style: { display: "flex", flexWrap: "wrap", gap: "10px" }
        }
      ))
    )
  ), /* @__PURE__ */ import_react.default.createElement("br", null), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "examBtnContainer",
      style: { display: "none", marginBottom: "20px" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        onClick: function(event) {
          const result = function(event2) {
            goToSecureExam();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        className: "secure-exam-btn",
        style: {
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
          fontFamily: "inherit"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("span", { style: { fontSize: "1.3rem" } }, "\u{1F4DD}"),
      " \u062F\u062E\u0648\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0645\u0624\u0645\u0646 \u0644\u0644\u0645\u062D\u0627\u0636\u0631\u0629\n                "
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-rules-banner" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "rules-label" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-shield-alt" }), "\n                    \u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629:\n                "), /* @__PURE__ */ import_react.default.createElement("div", { className: "rules-tags" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "rule-tag" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-ban" }), " \u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u062A\u0635\u0648\u064A\u0631"), /* @__PURE__ */ import_react.default.createElement("span", { className: "rule-tag" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-download" }), " \u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u062A\u062D\u0645\u064A\u0644"), /* @__PURE__ */ import_react.default.createElement("span", { className: "rule-tag" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-share-square" }), " \u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629"))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-right-col", id: "rightColumn" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "right-col-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-list", style: { color: "#dda852" } }), /* @__PURE__ */ import_react.default.createElement("span", { id: "playlistTitle" }, "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644")), /* @__PURE__ */ import_react.default.createElement("div", { className: "col-subtitle", id: "playlistCount" }, "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644...")), /* @__PURE__ */ import_react.default.createElement("div", { className: "playlist-scroll-area", id: "playlistVideos" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "watch-empty-col" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "loading-spinner",
      style: { width: "34px", height: "34px", borderWidth: "3px" }
    }
  ), /* @__PURE__ */ import_react.default.createElement("span", null, "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."))))));
}
