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

// frontend/pages/teachers.jsx
var teachers_exports = {};
__export(teachers_exports, {
  default: () => Page
});
module.exports = __toCommonJS(teachers_exports);
var import_react4 = __toESM(require("react"));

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

// frontend/components/CatalogDirectories.jsx
var import_react3 = __toESM(require("react"));
function storedUser() {
  try {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  } catch {
    return null;
  }
}
function useCatalogue(paths) {
  const [state, setState] = (0, import_react3.useState)({ status: "loading", data: [] });
  const [revision, setRevision] = (0, import_react3.useState)(0);
  const key = paths.join("|");
  (0, import_react3.useEffect)(() => {
    const controller = new AbortController();
    setState({ status: "loading", data: [] });
    Promise.all(
      key.split("|").map(async (path) => {
        const response = await fetch(path, {
          credentials: "same-origin",
          signal: controller.signal
        });
        if (!response.ok) throw new Error("\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A");
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0645\u062A\u0648\u0642\u0639\u0629");
        return data;
      })
    ).then((data) => setState({ status: "ready", data })).catch((error) => {
      if (error.name !== "AbortError")
        setState({ status: "error", data: [] });
    });
    return () => controller.abort();
  }, [key, revision]);
  return { ...state, retry: () => setRevision((n) => n + 1) };
}
function useViewer() {
  const [user, setUser] = (0, import_react3.useState)(null);
  (0, import_react3.useEffect)(() => {
    setUser(storedUser());
  }, []);
  return user;
}
function imagePath(path, fallback) {
  return !path || /(?:^|\/)man\.webp(?:\?|$)/i.test(path) ? fallback : path;
}
function fallbackImage(event, fallback) {
  if (!event.currentTarget.src.endsWith(fallback))
    event.currentTarget.src = fallback;
}
function Status({ state, empty = "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C \u062D\u0627\u0644\u064A\u0627\u064B" }) {
  if (state.status === "loading")
    return /* @__PURE__ */ import_react3.default.createElement("p", { role: "status" }, "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A...");
  if (state.status === "error")
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "courses-empty", role: "alert" }, /* @__PURE__ */ import_react3.default.createElement("h3", null, "\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react3.default.createElement("button", { className: "edge-button", onClick: state.retry }, "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629"));
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "courses-empty", role: "status" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-search" }), /* @__PURE__ */ import_react3.default.createElement("h3", null, empty));
}
function TeacherCard({ teacher }) {
  const fallback = "/imges/teacher-placeholder.svg";
  return /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      className: "teacher-card teacher-directory-card",
      href: "teacher-profile?id=" + encodeURIComponent(teacher._id),
      "aria-label": "\u0639\u0631\u0636 \u0635\u0641\u062D\u0629 " + (teacher.name || "\u0627\u0644\u0645\u0639\u0644\u0645")
    },
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "teacher-avatar-container" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "teacher-avatar" }, /* @__PURE__ */ import_react3.default.createElement(
      "img",
      {
        src: imagePath(teacher.imagePath || teacher.image, fallback),
        alt: "",
        loading: "lazy",
        decoding: "async",
        onError: (event) => fallbackImage(event, fallback)
      }
    ))),
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "teacher-card-meta" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "teacher-card-info" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "teacher-name" }, teacher.name || "\u0645\u062F\u0631\u0633 EDGE"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "teacher-subject" }, teacher.subjectAr || "\u0645\u062F\u0631\u0633 \u0627\u0644\u0645\u0627\u062F\u0629")), /* @__PURE__ */ import_react3.default.createElement("span", { className: "teacher-directory-arrow", "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement(
      "svg",
      {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      /* @__PURE__ */ import_react3.default.createElement("path", { d: "M19 12H5m7-7-7 7 7 7" })
    )))
  );
}
function visibleTeacher(teacher, user) {
  if (user?.role !== "student") return true;
  const provider = teacher.providerType || "teacher";
  if (user.educationType === "university")
    return provider === "professor" || provider === "company";
  if (provider !== "teacher") return false;
  const grade = String(user.grade || "").trim();
  return !grade || !teacher.grades?.length || teacher.grades.some((g) => {
    const value = String(g).trim();
    return value && (value.includes(grade) || grade.includes(value));
  });
}
function TeachersDirectory() {
  (0, import_react3.useEffect)(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get("id") || params.get("teacherId");
    if (id) location.replace("teacher-profile?id=" + encodeURIComponent(id));
  }, []);
  const state = useCatalogue(["/api/teachers"]);
  const user = useViewer();
  const teachers = (state.data[0] || []).filter((t) => visibleTeacher(t, user));
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "royal-wrapper", style: { display: "block" } }, /* @__PURE__ */ import_react3.default.createElement(
    "main",
    {
      className: "royal-content teachers-directory-shell",
      style: { width: "100%" }
    },
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "glass-section-title" }, /* @__PURE__ */ import_react3.default.createElement("h3", null, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-users" }), " \u062C\u0645\u064A\u0639 \u0645\u0639\u0644\u0645\u064A \u0645\u0646\u0635\u0629 EDGE Academy")),
    state.status !== "ready" || !teachers.length ? /* @__PURE__ */ import_react3.default.createElement(Status, { state, empty: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0639\u0644\u0645\u0648\u0646 \u0645\u0636\u0627\u0641\u0648\u0646 \u062D\u0627\u0644\u064A\u0627\u064B." }) : /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: "teachers-grid",
        id: "allTeachersGrid",
        style: { display: "grid", gap: 24, marginTop: 20 }
      },
      teachers.map((t) => /* @__PURE__ */ import_react3.default.createElement(TeacherCard, { key: t._id, teacher: t }))
    )
  ));
}

// frontend/pages/teachers.jsx
function Page() {
  return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(CatalogHeader, { active: "teachers" }), /* @__PURE__ */ import_react4.default.createElement(TeachersDirectory, null), /* @__PURE__ */ import_react4.default.createElement(SiteFooter, null));
}
