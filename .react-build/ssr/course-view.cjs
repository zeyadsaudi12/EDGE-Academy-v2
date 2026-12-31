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

// frontend/pages/course-view.jsx
var course_view_exports = {};
__export(course_view_exports, {
  default: () => Page
});
module.exports = __toCommonJS(course_view_exports);
var import_react4 = __toESM(require("react"));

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

// frontend/components/SiteFooter.jsx
var import_react2 = __toESM(require("react"));
function SiteFooter() {
  return /* @__PURE__ */ import_react2.default.createElement("footer", { className: "site-footer" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "footer-container" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "footer-top" }, /* @__PURE__ */ import_react2.default.createElement("div", null), /* @__PURE__ */ import_react2.default.createElement("div", { className: "footer-social" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "\u062A\u0627\u0628\u0639\u0646\u0627 \u0639\u0644\u0649 \u0627\u0644\u0633\u0648\u0634\u064A\u0627\u0644 \u0645\u064A\u062F\u064A\u0627"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "social-icons" }, /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "https://www.tiktok.com/@edgeacademy0?is_from_webapp=1&sender_device=pc",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "\u062A\u0627\u0628\u0639 EDGE Academy \u0639\u0644\u0649 \u062A\u064A\u0643 \u062A\u0648\u0643",
      title: "\u062A\u064A\u0643 \u062A\u0648\u0643"
    },
    /* @__PURE__ */ import_react2.default.createElement("i", { className: "fab fa-tiktok", "aria-hidden": "true" })
  ), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "https://www.instagram.com/edgeacademy0?fqnt=amw2Y2s2ZGhqMmJx",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "\u062A\u0627\u0628\u0639 EDGE Academy \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u062C\u0631\u0627\u0645",
      title: "\u0625\u0646\u0633\u062A\u062C\u0631\u0627\u0645"
    },
    /* @__PURE__ */ import_react2.default.createElement("i", { className: "fab fa-instagram", "aria-hidden": "true" })
  ), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "https://www.facebook.com/profile.php?id=61594299283085&sk=grid",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "\u062A\u0627\u0628\u0639 EDGE Academy \u0639\u0644\u0649 \u0641\u064A\u0633\u0628\u0648\u0643",
      title: "\u0641\u064A\u0633\u0628\u0648\u0643"
    },
    /* @__PURE__ */ import_react2.default.createElement("i", { className: "fab fa-facebook-f", "aria-hidden": "true" })
  )))), /* @__PURE__ */ import_react2.default.createElement("hr", { className: "footer-line" }), /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      className: "footer-bottom",
      style: { justifyContent: "center", textAlign: "center" }
    },
    /* @__PURE__ */ import_react2.default.createElement("div", { className: "footer-info" }, /* @__PURE__ */ import_react2.default.createElement("p", null, "\xA9 2026 EDGE Academy. \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629. \u062A\u0637\u0648\u064A\u0631 ", /* @__PURE__ */ import_react2.default.createElement(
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

// frontend/components/CourseDetails.jsx
var import_react3 = __toESM(require("react"));
function readUser() {
  try {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  } catch {
    return null;
  }
}
function isFree(course) {
  return course.isFreeOpen === true || course.isFreeOpen == null && course.requiresCode !== true && (course.price == null || Number(course.price) === 0);
}
function image(value) {
  return value || "/imges/st.jpg";
}
function fallback(event) {
  if (!event.currentTarget.src.endsWith("/imges/st.jpg"))
    event.currentTarget.src = "/imges/st.jpg";
}
function CourseDetails() {
  const [user, setUser] = (0, import_react3.useState)(void 0);
  const [state, setState] = (0, import_react3.useState)({ status: "loading" });
  const [modal, setModal] = (0, import_react3.useState)(false);
  const [feedback, setFeedback] = (0, import_react3.useState)("");
  const [busy, setBusy] = (0, import_react3.useState)(false);
  const [revision, setRevision] = (0, import_react3.useState)(0);
  const [id, setId] = (0, import_react3.useState)("");
  (0, import_react3.useEffect)(() => {
    setUser(readUser());
    setId(new URLSearchParams(location.search).get("id") || "");
  }, []);
  (0, import_react3.useEffect)(() => {
    if (user === void 0) return;
    if (!id) {
      setState({ status: "error", message: "\u0644\u0645 \u064A\u062A\u0645 \u062A\u062D\u062F\u064A\u062F \u0643\u0648\u0631\u0633 \u0635\u0627\u0644\u062D." });
      return;
    }
    const controller = new AbortController();
    async function load() {
      setState({ status: "loading" });
      try {
        const query = user?._id ? "?userId=" + encodeURIComponent(user._id) : "";
        const response = await fetch(
          "/api/courses/" + encodeURIComponent(id) + "/videos" + query,
          {
            credentials: "same-origin",
            signal: controller.signal,
            headers: user?._id ? { "x-user-id": user._id } : {}
          }
        );
        const data = await response.json();
        if (!response.ok || !data.success)
          throw new Error(data.message || "\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0643\u0648\u0631\u0633.");
        if (controller.signal.aborted) return;
        setState({
          status: "ready",
          course: data.course,
          videos: data.videos || [],
          enrolled: Boolean(data.isEnrolled)
        });
        if (new URLSearchParams(location.search).get("activate") === "1" && !data.isEnrolled && !data.course.isFreeOpen && revision === 0 && user?._id)
          setModal(true);
      } catch (error) {
        if (!controller.signal.aborted)
          setState({ status: "error", message: error.message });
      }
    }
    load();
    return () => controller.abort();
  }, [id, user?._id, revision]);
  const course = state.course;
  (0, import_react3.useEffect)(() => {
    if (course?.title) document.title = course.title + " | EDGE Academy";
  }, [course]);
  function openModal() {
    if (!user?._id) {
      location.href = "login";
      return;
    }
    setFeedback("");
    setModal(true);
  }
  async function enroll() {
    if (!course || !user?._id || busy) return;
    const free2 = isFree(course), price2 = Number(course.price);
    if (!free2 && (!Number.isFinite(price2) || price2 <= 0)) return;
    if (!free2 && !window.confirm(
      "\u0633\u064A\u062A\u0645 \u062E\u0635\u0645 " + price2 + " \u062C\u0646\u064A\u0647 \u0645\u0646 \u0631\u0635\u064A\u062F \u0627\u0644\u0645\u062D\u0641\u0638\u0629 \u0644\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633. \u0645\u062A\u0627\u0628\u0639\u0629\u061F"
    ))
      return;
    setBusy(true);
    setFeedback("");
    try {
      const endpoint = free2 ? "/api/courses/" + encodeURIComponent(id) + "/buy" : "/api/users/" + encodeURIComponent(user._id) + "/buy-course";
      const response = await fetch(endpoint, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          free2 ? { paymentMethod: "free" } : { courseId: id }
        )
      });
      const data = await response.json();
      if (!response.ok || !data.success)
        throw new Error(data.message || "\u062A\u0639\u0630\u0631 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633.");
      const updated = {
        ...user,
        subscribedCourses: [
          ...user.subscribedCourses || [],
          {
            courseId: id,
            purchasedAt: (/* @__PURE__ */ new Date()).toISOString(),
            codeUsed: data.codeUsed || (free2 ? "FREE_OPEN" : "WALLET_BALANCE")
          }
        ]
      };
      if (data.balance != null && Number.isFinite(Number(data.balance)))
        updated.balance = Number(data.balance);
      localStorage.setItem("currentUser", JSON.stringify(updated));
      setUser(updated);
      setModal(false);
      setRevision((n) => n + 1);
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setBusy(false);
    }
  }
  if (state.status === "loading")
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-page-wrap", role: "status" }, "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0643\u0648\u0631\u0633...");
  if (state.status === "error")
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-page-wrap" }, /* @__PURE__ */ import_react3.default.createElement("p", { role: "alert" }, state.message), /* @__PURE__ */ import_react3.default.createElement("a", { href: "courses" }, "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        className: "cv-play-btn",
        onClick: () => setRevision((n) => n + 1)
      },
      "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629"
    ));
  const { videos, enrolled } = state;
  const admin = user?.role === "admin", access = enrolled || admin, free = isFree(course);
  const price = free ? "\u0645\u062C\u0627\u0646\u064A" : Number(course.price) > 0 ? course.price + " \u062C\u0646\u064A\u0647" : "\u0627\u0644\u0633\u0639\u0631 \u063A\u064A\u0631 \u0645\u062D\u062F\u062F";
  return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-page-wrap" }, /* @__PURE__ */ import_react3.default.createElement("nav", { className: "cv-breadcrumb" }, /* @__PURE__ */ import_react3.default.createElement("a", { href: "/" }, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-chevron-left" }), /* @__PURE__ */ import_react3.default.createElement("a", { href: "courses" }, "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-chevron-left" }), /* @__PURE__ */ import_react3.default.createElement("span", null, course.title)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-main-layout" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-content-col" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-header-card" }, /* @__PURE__ */ import_react3.default.createElement("h1", { className: "cv-course-title" }, course.title), course.teacherName && /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-teacher-row" }, /* @__PURE__ */ import_react3.default.createElement(
    "img",
    {
      className: "cv-teacher-avatar",
      src: image(course.teacherImage),
      alt: "",
      onError: fallback
    }
  ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      className: "cv-teacher-info-name",
      href: course.teacherId ? "teacher-profile?id=" + encodeURIComponent(
        course.teacherId?._id || course.teacherId
      ) : "teachers"
    },
    course.teacherName
  ), course.teacherSubject && /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-teacher-info-sub" }, course.teacherSubject))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-tags-bar" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "cv-badge" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-video" }), " ", videos.length, " \u0645\u062D\u0627\u0636\u0631\u0629"), (course.grades || []).map((g) => /* @__PURE__ */ import_react3.default.createElement("span", { className: "cv-badge", key: g }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-graduation-cap" }), " ", g)), free ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "cv-badge" }, "\u0645\u062C\u0627\u0646\u064A \u0628\u0639\u062F \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643") : enrolled && /* @__PURE__ */ import_react3.default.createElement("span", { className: "cv-badge badge-enrolled" }, "\u0645\u0634\u062A\u0631\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633")), course.description && /* @__PURE__ */ import_react3.default.createElement("p", { className: "cv-desc-box" }, course.description)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-lectures-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-lectures-header" }, /* @__PURE__ */ import_react3.default.createElement("h2", null, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-play-circle" }), " \u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0648\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0643\u0648\u0631\u0633"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "cv-count-pill" }, videos.length, " \u0645\u062D\u0627\u0636\u0631\u0629")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-videos-list" }, !videos.length ? /* @__PURE__ */ import_react3.default.createElement("p", null, "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0643\u0648\u0631\u0633 \u062D\u0627\u0644\u064A\u0627\u064B.") : videos.map((video, index) => {
    const unlocked = Boolean(video.isUnlocked || admin), blocked = Boolean(video.accessBlocked);
    return /* @__PURE__ */ import_react3.default.createElement(
      "article",
      {
        className: "cv-v-item" + (unlocked ? " unlocked" : ""),
        key: video._id
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-v-num" }, index + 1),
      /* @__PURE__ */ import_react3.default.createElement(
        "img",
        {
          className: "cv-v-thumbnail",
          src: image(video.imagePath || course.imagePath),
          alt: "",
          onError: fallback
        }
      ),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-v-details" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-v-title" }, video.title), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-v-meta" }, /* @__PURE__ */ import_react3.default.createElement("span", null, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-clock" }), " ", blocked ? "\u0645\u0648\u0642\u0648\u0641 \u0645\u0646 \u0627\u0644\u0625\u062F\u0627\u0631\u0629" : video.releaseAfterDays > 0 ? "\u0628\u0639\u062F " + video.releaseAfterDays + " \u064A\u0648\u0645" : "\u0645\u062A\u0627\u062D \u0641\u0648\u0631 \u0627\u0644\u062A\u0641\u0639\u064A\u0644"), !unlocked && video.daysRemaining > 0 && /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0645\u062A\u0627\u062D \u0628\u0639\u062F ", video.daysRemaining, " \u064A\u0648\u0645"))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-v-action-btn" }, blocked ? /* @__PURE__ */ import_react3.default.createElement("button", { disabled: true, className: "cv-lock-pill" }, "\u0645\u0648\u0642\u0648\u0641") : unlocked ? /* @__PURE__ */ import_react3.default.createElement(
        "a",
        {
          className: "cv-play-btn",
          href: "watch?videoId=" + encodeURIComponent(video._id) + "&code=ALREADY_SUBSCRIBED"
        },
        /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-play" }),
        " \u0645\u0634\u0627\u0647\u062F\u0629"
      ) : access ? /* @__PURE__ */ import_react3.default.createElement("button", { disabled: true, className: "cv-lock-pill" }, "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0628\u0639\u062F") : /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          className: "cv-lock-pill",
          onClick: openModal
        },
        "\u0641\u0639\u0651\u0644 \u0627\u0644\u0643\u0648\u0631\u0633"
      ))
    );
  })))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-sidebar-col" }, /* @__PURE__ */ import_react3.default.createElement("aside", { className: "cv-summary-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-summary-thumb-box" }, /* @__PURE__ */ import_react3.default.createElement(
    "img",
    {
      className: "cv-summary-thumb",
      src: image(course.imagePath),
      alt: course.title,
      onError: fallback
    }
  ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "cv-summary-price-badge" }, price)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-summary-body" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-summary-price-text" }, price), /* @__PURE__ */ import_react3.default.createElement("ul", { className: "cv-features-list" }, [
    videos.length + " \u0645\u062D\u0627\u0636\u0631\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0643\u0648\u0631\u0633",
    "\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u062D\u0633\u0628 \u0645\u0648\u0639\u062F \u0627\u0644\u0625\u062A\u0627\u062D\u0629",
    "\u0645\u0634\u0627\u0647\u062F\u0629 \u0645\u0646 \u0627\u0644\u0645\u0646\u0635\u0629 \u0641\u064A \u0623\u064A \u0648\u0642\u062A"
  ].map((text) => /* @__PURE__ */ import_react3.default.createElement("li", { key: text }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-check-circle" }), " ", text))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-summary-actions" }, access ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-enrolled-banner" }, admin ? "\u0644\u062F\u064A\u0643 \u0635\u0644\u0627\u062D\u064A\u0629 \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0643\u0648\u0631\u0633" : "\u0623\u0646\u062A \u0645\u0634\u062A\u0631\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633") : /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      className: "cv-btn-subscribe-main",
      onClick: openModal
    },
    free ? "\u0627\u0634\u062A\u0631\u0643 \u0645\u062C\u0627\u0646\u0627\u064B" : "\u0627\u0634\u062A\u0631\u0643 \u0628\u0631\u0635\u064A\u062F \u0627\u0644\u0645\u062D\u0641\u0638\u0629"
  ))))))), modal && /* @__PURE__ */ import_react3.default.createElement("div", { className: "cv-modal-backdrop active", role: "presentation" }, /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: "cv-modal-dialog",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633"
    },
    /* @__PURE__ */ import_react3.default.createElement("div", { style: { fontSize: "2.5rem" } }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-wallet" })),
    /* @__PURE__ */ import_react3.default.createElement("h3", null, "\u062A\u0641\u0639\u064A\u0644 \u0648\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633"),
    /* @__PURE__ */ import_react3.default.createElement("p", null, free ? "\u0647\u0630\u0627 \u0627\u0644\u0643\u0648\u0631\u0633 \u0645\u062C\u0627\u0646\u064A\u060C \u0627\u0634\u062A\u0631\u0643 \u0644\u0641\u062A\u062D \u0645\u062D\u0627\u0636\u0631\u0627\u062A\u0647." : "\u0633\u064A\u062A\u0645 \u062E\u0635\u0645 \u0642\u064A\u0645\u0629 \u0627\u0644\u0643\u0648\u0631\u0633 \u0645\u0646 \u0631\u0635\u064A\u062F \u0627\u0644\u0645\u062D\u0641\u0638\u0629 \u0639\u0646\u062F \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643."),
    !free && /* @__PURE__ */ import_react3.default.createElement("p", null, "\u0627\u0644\u0633\u0639\u0631: ", price, " \xB7 \u0631\u0635\u064A\u062F\u0643: ", Number(user?.balance) || 0, " \u062C\u0646\u064A\u0647"),
    feedback && /* @__PURE__ */ import_react3.default.createElement("p", { role: "alert" }, feedback),
    (free || Number(course.price) > 0) && /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        className: "cv-submit-btn",
        disabled: busy,
        onClick: enroll
      },
      free ? "\u0627\u0634\u062A\u0631\u0643 \u0645\u062C\u0627\u0646\u0627\u064B" : "\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0645\u0646 \u0627\u0644\u0645\u062D\u0641\u0638\u0629"
    ),
    /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        className: "cv-cancel-btn",
        disabled: busy,
        onClick: () => setModal(false)
      },
      "\u0625\u0644\u063A\u0627\u0621"
    )
  )));
}

// frontend/pages/course-view.jsx
function Page() {
  return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(CatalogHeader, { active: "courses" }), /* @__PURE__ */ import_react4.default.createElement(CourseDetails, null), /* @__PURE__ */ import_react4.default.createElement(SiteFooter, null));
}
