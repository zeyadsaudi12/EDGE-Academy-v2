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

// frontend/pages/admin.jsx
var admin_exports = {};
__export(admin_exports, {
  default: () => Page
});
module.exports = __toCommonJS(admin_exports);
var import_react = __toESM(require("react"));
function Page() {
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("nav", { className: "masar-navbar", id: "adminNavbar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "masar-nav-inner" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "masar-logo",
      style: { display: "flex", alignItems: "center", gap: "12px" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        className: "sidebar-toggle-btn",
        onClick: function(event) {
          const result = function(event2) {
            toggleSidebar();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        "aria-label": "\u0641\u062A\u062D \u0627\u0644\u0642\u0627\u0626\u0645\u0629"
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-menu-2" })
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "a",
      {
        href: "/",
        target: "_blank",
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          textDecoration: "none"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "img",
        {
          src: "imges/logo-dark-mode.png",
          alt: "EDGE Academy",
          className: "admin-nav-logo-dark",
          style: { height: "32px", width: "auto", display: "block" }
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "img",
        {
          src: "imges/logo-light-mode.png",
          alt: "EDGE Academy",
          className: "admin-nav-logo-light",
          style: { height: "32px", width: "auto", display: "none" }
        }
      )
    ),
    /* @__PURE__ */ import_react.default.createElement("span", { className: "masar-badge" }, "\u{1F451} \u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629")
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "masar-nav-links", "aria-label": "\u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u0631\u0626\u064A\u0633\u064A" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "masar-link", target: "_blank" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-home" }), " \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\n                    ")), /* @__PURE__ */ import_react.default.createElement("div", { className: "masar-nav-actions" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "masar-theme-toggle",
      id: "themeToggle",
      onClick: function(event) {
        const result = function(event2) {
          toggleAdminTheme();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      title: "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0648\u0636\u0639"
    },
    /* @__PURE__ */ import_react.default.createElement("span", { className: "theme-icon sun" }, "\u2600\uFE0F"),
    /* @__PURE__ */ import_react.default.createElement("span", { className: "toggle-track" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "toggle-thumb" })),
    /* @__PURE__ */ import_react.default.createElement("span", { className: "theme-icon moon" }, "\u{1F319}")
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "masar-admin-info" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "admin-avatar" }, "\u{1F451}"), /* @__PURE__ */ import_react.default.createElement("span", { className: "admin-name" }, "\u0627\u0644\u0625\u062F\u0627\u0631\u0629")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "masar-logout-btn",
      onClick: function(event) {
        const result = function(event2) {
          adminLogout();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-logout" }),
    /* @__PURE__ */ import_react.default.createElement("span", null, "\u062E\u0631\u0648\u062C")
  )))), /* @__PURE__ */ import_react.default.createElement("aside", { className: "sidebar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-logo" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "brand" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "brand-name" }, "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645"), /* @__PURE__ */ import_react.default.createElement("div", { className: "brand-sub" }, "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u0635\u0629")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-stats" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "mini-stat" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "val", id: "sb-users" }, "\u2014"), /* @__PURE__ */ import_react.default.createElement("div", { className: "lbl" }, "\u0637\u0627\u0644\u0628")), /* @__PURE__ */ import_react.default.createElement("div", { className: "mini-stat" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "val", id: "sb-codes" }, "\u2014"), /* @__PURE__ */ import_react.default.createElement("div", { className: "lbl" }, "\u0643\u0648\u062F")), /* @__PURE__ */ import_react.default.createElement("div", { className: "mini-stat" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "val", id: "sb-videos" }, "\u2014"), /* @__PURE__ */ import_react.default.createElement("div", { className: "lbl" }, "\u0641\u064A\u062F\u064A\u0648")), /* @__PURE__ */ import_react.default.createElement("div", { className: "mini-stat" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "val", id: "sb-teachers" }, "\u2014"), /* @__PURE__ */ import_react.default.createElement("div", { className: "lbl" }, "\u0645\u0639\u0644\u0645"))), /* @__PURE__ */ import_react.default.createElement("nav", { className: "sidebar-nav", "aria-label": "\u0623\u0642\u0633\u0627\u0645 \u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "nav-group-title" }, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item active",
      onClick: function(event) {
        const result = function(event2) {
          showSection("overview", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-layout-dashboard" }),
    " \u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629\n                "
  ), /* @__PURE__ */ import_react.default.createElement("details", { className: "admin-nav-group", open: true }, /* @__PURE__ */ import_react.default.createElement("summary", { className: "nav-group-title" }, "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item nav-users",
      onClick: function(event) {
        const result = function(event2) {
          showSection("users", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-users" }),
    " \u0627\u0644\u0637\u0644\u0627\u0628\n                    ",
    /* @__PURE__ */ import_react.default.createElement("span", { className: "nav-badge", id: "nav-users-count" }, "0")
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("online", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-wifi" }),
    " \u0627\u0644\u0645\u062A\u0635\u0644\u0648\u0646 \u0627\u0644\u0622\u0646\n                    ",
    /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "nav-badge",
        id: "nav-online-count",
        style: { background: "var(--green)" }
      },
      "0"
    )
  )), /* @__PURE__ */ import_react.default.createElement("details", { className: "admin-nav-group", open: true }, /* @__PURE__ */ import_react.default.createElement("summary", { className: "nav-group-title" }, "\u0627\u0644\u0645\u0627\u0644\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("wallet-deposits", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-wallet" }),
    " \u0637\u0644\u0628\u0627\u062A \u0634\u062D\u0646 \u0627\u0644\u0645\u062D\u0641\u0638\u0629\n                    ",
    /* @__PURE__ */ import_react.default.createElement("span", { className: "nav-badge", id: "nav-wallet-pending-count" }, "0")
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          showSection("support", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-headset" }),
    " \u0645\u0631\u0643\u0632 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A\n                    ",
    /* @__PURE__ */ import_react.default.createElement("span", { className: "nav-badge", id: "nav-support-open-count" }, "0")
  )), /* @__PURE__ */ import_react.default.createElement("details", { className: "admin-nav-group" }, /* @__PURE__ */ import_react.default.createElement("summary", { className: "nav-group-title" }, "\u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A"), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item nav-add-video",
      onClick: function(event) {
        const result = function(event2) {
          showSection("add-video", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video-plus" }),
    " \u0625\u0636\u0627\u0641\u0629 \u0641\u064A\u062F\u064A\u0648\n                "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("manage-videos", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video-off" }),
    " \u0627\u0644\u062A\u062D\u0643\u0645 \u0628\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A\n                "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item nav-add-course",
      onClick: function(event) {
        const result = function(event2) {
          showSection("add-course", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-book-upload" }),
    " \u0625\u0636\u0627\u0641\u0629 \u0643\u0648\u0631\u0633\n                "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("manage-courses", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-books" }),
    " \u0639\u0631\u0636 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A\n                    ",
    /* @__PURE__ */ import_react.default.createElement("span", { className: "nav-badge", id: "nav-courses-count" }, "0")
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "nav-dropdown", id: "nav-teachers-dropdown" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-dropdown-toggle",
      onClick: function(event) {
        const result = function(event2) {
          toggleTeachersDropdown();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" }),
    " \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646\n                        ",
    /* @__PURE__ */ import_react.default.createElement("span", { className: "arrow" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chevron-down" }))
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "nav-dropdown-menu" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-sub-item",
      id: "nav-sub-add-teacher",
      onClick: function(event) {
        const result = function(event2) {
          showTeacherSubSection("add-teacher", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user-plus" }),
    " \u0625\u0636\u0627\u0641\u0629 \u0645\u0639\u0644\u0645\u064A\u0646\n                        "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-sub-item",
      id: "nav-sub-edit-teachers",
      onClick: function(event) {
        const result = function(event2) {
          showTeacherSubSection("edit-teachers", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-users" }),
    " \u062A\u0639\u062F\u064A\u0644 \u0645\u0639\u0644\u0645\u064A\u0646\n                        "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-sub-item",
      id: "nav-sub-teacher-applications",
      onClick: function(event) {
        const result = function(event2) {
          showTeacherSubSection("teacher-applications", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-hourglass" }),
    " \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645\n                            ",
    /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "nav-badge",
        id: "nav-teacher-applications-count"
      },
      "0"
    )
  )))), /* @__PURE__ */ import_react.default.createElement("details", { className: "admin-nav-group" }, /* @__PURE__ */ import_react.default.createElement("summary", { className: "nav-group-title" }, "\u0627\u0644\u0623\u0643\u0648\u0627\u062F \u0648\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("codes", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-ticket" }),
    " \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0623\u0643\u0648\u0627\u062F\n                    ",
    /* @__PURE__ */ import_react.default.createElement("span", { className: "nav-badge", id: "nav-codes-count" }, "0")
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("generate-codes", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-qrcode" }),
    " \u062A\u0648\u0644\u064A\u062F \u0623\u0643\u0648\u0627\u062F\n                "
  )), /* @__PURE__ */ import_react.default.createElement("details", { className: "admin-nav-group" }, /* @__PURE__ */ import_react.default.createElement("summary", { className: "nav-group-title" }, "\u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0623\u0646\u0634\u0637\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "nav-dropdown", id: "nav-exams-dropdown" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-dropdown-toggle",
      onClick: function(event) {
        const result = function(event2) {
          toggleExamsDropdown();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-clipboard-check" }),
    " \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\n                        ",
    /* @__PURE__ */ import_react.default.createElement("span", { className: "arrow" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chevron-down" }))
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "nav-dropdown-menu" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-sub-item",
      id: "nav-sub-add-exam",
      onClick: function(event) {
        const result = function(event2) {
          showExamSubSection("add-exam", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-clipboard-plus" }),
    " \u0625\u0636\u0627\u0641\u0629 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\n                        "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-sub-item",
      id: "nav-sub-manage-exams",
      onClick: function(event) {
        const result = function(event2) {
          showExamSubSection("manage-exams", this);
          if (typeof switchExamManageTab === "function")
            switchExamManageTab("list");
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-clipboard-list" }),
    " \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\n                            ",
    /* @__PURE__ */ import_react.default.createElement("span", { className: "nav-badge", id: "nav-exams-count" }, "0")
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-sub-item",
      id: "nav-sub-exam-results",
      onClick: function(event) {
        const result = function(event2) {
          showExamSubSection("manage-exams", this);
          if (typeof switchExamManageTab === "function")
            switchExamManageTab("results");
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chart-bar" }),
    " \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\n                        "
  ))), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("play-study", this);
          loadAdminPlayStudy();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-device-gamepad" }),
    " \u0625\u062F\u0627\u0631\u0629 Play & Study\n                "
  )), /* @__PURE__ */ import_react.default.createElement("details", { className: "admin-nav-group" }, /* @__PURE__ */ import_react.default.createElement("summary", { className: "nav-group-title" }, "\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u0646\u0635\u0629"), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("site-appearance", this);
          loadSiteAppearanceSettings();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-palette" }),
    " \u0647\u0648\u064A\u0629 \u0648\u0634\u0643\u0644 \u0627\u0644\u0645\u0646\u0635\u0629\n                "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("banners", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-photo" }),
    " \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u0647\u064A\u0631\u0648\n                "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("ai-assistant", this);
          loadChatKnowledge();
          loadRagFiles();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-robot" }),
    " \u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u064A\n                "
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "nav-group-title" }, "\u0627\u0644\u062D\u0645\u0627\u064A\u0629 \u0648\u0627\u0644\u0631\u0642\u0627\u0628\u0629"), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "nav-item",
      onClick: function(event) {
        const result = function(event2) {
          showSection("violations", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-shield-alert" }),
    " \u0633\u062C\u0644 \u0627\u0644\u0627\u062E\u062A\u0631\u0627\u0642\u0627\u062A\n                    ",
    /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "nav-badge",
        id: "nav-violations-count",
        style: { background: "var(--accent2)" }
      },
      "0"
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "sidebar-footer" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "logout-btn",
      onClick: function(event) {
        const result = function(event2) {
          window.location.href = "/";
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-logout" }),
    "\n                    \u062E\u0631\u0648\u062C \u0645\u0646 \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645\n                "
  ))), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sidebar-backdrop",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          toggleSidebar();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      "aria-label": "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629"
    }
  ), /* @__PURE__ */ import_react.default.createElement("main", { className: "main" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "topbar", id: "topbar" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { className: "topbar-title", id: "topbar-title" }, "\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "topbar-subtitle", id: "topbar-sub" }, "\u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643 \u0641\u064A \u0644\u0648\u062D\u0629 \u062A\u062D\u0643\u0645 EDGE Academy")), /* @__PURE__ */ import_react.default.createElement("div", { className: "topbar-actions" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "topbar-btn",
      onClick: function(event) {
        const result = function(event2) {
          refreshData();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
    "\n                        \u062A\u062D\u062F\u064A\u062B\n                    "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "topbar-btn primary",
      id: "topbar-action-btn",
      style: { display: "none" }
    }
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "content" }, /* @__PURE__ */ import_react.default.createElement("div", { id: "section-overview", className: "section active" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "overview-heading" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "overview-eyebrow" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-sparkles" }), " \u0645\u0633\u0627\u062D\u0629 \u0625\u062F\u0627\u0631\u0629 EDGE Academy"), /* @__PURE__ */ import_react.default.createElement("h2", null, "\u0645\u0644\u062E\u0635 \u0627\u0644\u0645\u0646\u0635\u0629"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u062A\u0627\u0628\u0639 \u0627\u0644\u0646\u0634\u0627\u0637 \u0627\u0644\u064A\u0648\u0645\u064A\u060C \u0648\u0627\u062F\u062E\u0644 \u0628\u0633\u0631\u0639\u0629 \u0625\u0644\u0649 \u0623\u0647\u0645 \u0645\u0647\u0627\u0645 \u0627\u0644\u0625\u062F\u0627\u0631\u0629.")), /* @__PURE__ */ import_react.default.createElement("div", { className: "overview-heading-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-layout-dashboard" }))), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-grid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-card red" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-users" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-val", id: "kpi-users" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-lbl" }, "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-change up" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-trending-up" }), " \u0646\u0634\u0637")), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-card gold" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-ticket" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-val", id: "kpi-codes" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-lbl" }, "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0623\u0643\u0648\u0627\u062F"), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "kpi-change",
      id: "kpi-codes-sub",
      style: { color: "var(--txt3)" }
    },
    "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-card teal" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-val", id: "kpi-videos" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-lbl" }, "\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0627\u0644\u0645\u0631\u0641\u0648\u0639\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-change up" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-check" }), " \u0645\u062A\u0627\u062D\u0629")), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-card blue" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-val", id: "kpi-teachers" }, "0"), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-lbl" }, "\u0627\u0644\u0645\u0639\u0644\u0645\u0648\u0646"), /* @__PURE__ */ import_react.default.createElement("div", { className: "kpi-change up" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-check" }), " \u0646\u0634\u0637\u0648\u0646"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "overview-layout" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card overview-recent-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0622\u062E\u0631 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u0633\u062C\u0644\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0623\u062D\u062F\u062B 5 \u0637\u0644\u0627\u0628 \u0627\u0646\u0636\u0645\u0648\u0627 \u0644\u0644\u0645\u0646\u0635\u0629")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "topbar-btn",
      onClick: function(event) {
        const result = function(event2) {
          showSection(
            "users",
            document.querySelector(".nav-users")
          );
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrow-left" }),
    " \u0639\u0631\u0636 \u0627\u0644\u0643\u0644\n                                "
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-responsive overview-table-scroll" }, /* @__PURE__ */ import_react.default.createElement("table", null, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0635\u0641"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "overview-users-table" }, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement(
    "td",
    {
      colSpan: "4",
      style: {
        textAlign: "center",
        padding: "30px",
        color: "var(--txt3)"
      }
    },
    "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."
  )))))), /* @__PURE__ */ import_react.default.createElement("aside", { className: "overview-actions-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "overview-actions-heading" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "overview-eyebrow" }, "\u0627\u0628\u062F\u0623 \u0628\u0633\u0631\u0639\u0629"), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0627\u062E\u062A\u0635\u0627\u0631\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0627\u0644\u0645\u0647\u0627\u0645 \u0627\u0644\u0623\u0643\u062B\u0631 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0627\u064B \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F.")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "overview-action",
      onClick: function(event) {
        const result = function(event2) {
          showSection(
            "add-video",
            document.querySelector(".nav-add-video")
          );
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("span", { className: "overview-action-icon blue" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video-plus" })),
    /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0625\u0636\u0627\u0641\u0629 \u0641\u064A\u062F\u064A\u0648"), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0631\u0641\u0639 \u0645\u062D\u0627\u0636\u0631\u0629 \u062C\u062F\u064A\u062F\u0629")),
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrow-left overview-action-arrow" })
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "overview-action",
      onClick: function(event) {
        const result = function(event2) {
          showSection(
            "add-course",
            document.querySelector(".nav-add-course")
          );
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("span", { className: "overview-action-icon teal" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-book-upload" })),
    /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0625\u0646\u0634\u0627\u0621 \u0643\u0648\u0631\u0633"), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0623\u0636\u0641 \u0643\u0648\u0631\u0633\u0627\u064B \u0644\u0644\u0645\u0646\u0635\u0629")),
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrow-left overview-action-arrow" })
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "overview-action",
      onClick: function(event) {
        const result = function(event2) {
          showTeacherSubSection(
            "teacher-applications",
            document.getElementById("nav-sub-teacher-applications")
          );
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("span", { className: "overview-action-icon gold" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user-check" })),
    /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0631\u0627\u062C\u0639 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645")),
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrow-left overview-action-arrow" })
  )))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-violations", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card", id: "violations-list" })), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-users", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("p", { id: "users-count-label" }, "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."))), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-toolbar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "search-wrapper" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-search" }), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      className: "search-input",
      placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641...",
      onInput: function(event) {
        const result = function(event2) {
          filterUsers(this.value);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  )), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      className: "filter-select",
      onChange: function(event) {
        const result = function(event2) {
          filterUsersByGrade(this.value);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0635\u0641\u0648\u0641"),
    /* @__PURE__ */ import_react.default.createElement("option", { value: "__university__" }, "\u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u064A\u0648\u0646"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A")
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-responsive admin-table-scroll" }, /* @__PURE__ */ import_react.default.createElement("table", null, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 / \u0627\u0644\u062C\u0627\u0645\u0639\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0634\u0639\u0628\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0625\u062C\u0631\u0627\u0621\u0627\u062A"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "users-table-body" }, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement(
    "td",
    {
      colSpan: "6",
      style: {
        textAlign: "center",
        padding: "40px",
        color: "var(--txt3)"
      }
    },
    "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."
  ))))))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-support", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card", style: { padding: "18px" } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header", style: { marginBottom: "14px" } }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0645\u0631\u0643\u0632 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A \u0648\u062A\u0630\u0627\u0643\u0631 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u062A\u0627\u0628\u0639 \u062A\u0630\u0627\u0643\u0631 \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u0631\u062F \u0639\u0644\u064A\u0647\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0639 \u0625\u0631\u0633\u0627\u0644 \u0625\u0634\u0639\u0627\u0631 \u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0637\u0627\u0644\u0628 \u0639\u0646\u062F \u0623\u0648\u0644 \u0631\u062F.")), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "topbar-btn",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          reloadAdminSupportFrame();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
    " \u062A\u062D\u062F\u064A\u062B\n                                "
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      className: "topbar-btn",
      href: "support",
      target: "_blank",
      rel: "noopener",
      style: { textDecoration: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-external-link" }),
    " \u0641\u062A\u062D \u0641\u064A \u0646\u0627\u0641\u0630\u0629 \u0645\u0633\u062A\u0642\u0644\u0629\n                                "
  ))), /* @__PURE__ */ import_react.default.createElement(
    "iframe",
    {
      id: "adminSupportFrame",
      "data-src": "support?embed=1&v=20261229-v9",
      title: "\u0645\u0631\u0643\u0632 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A",
      style: {
        width: "100%",
        height: "min(78vh, 720px)",
        minHeight: "560px",
        border: "0",
        borderRadius: "18px",
        background: "transparent"
      }
    }
  ))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-wallet-deposits", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0637\u0644\u0628\u0627\u062A \u0634\u062D\u0646 \u0627\u0644\u0645\u062D\u0641\u0638\u0629"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0631\u0627\u062C\u0639 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0648\u0627\u0644\u0625\u064A\u0635\u0627\u0644 \u0642\u0628\u0644 \u0627\u0639\u062A\u0645\u0627\u062F \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0631\u0635\u064A\u062F.")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "topbar-btn",
      type: "button",
      onClick: function(event) {
        const result = function(event2) {
          loadWalletDeposits();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
    " \u062A\u062D\u062F\u064A\u062B\n                            "
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-toolbar" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "wallet-deposit-status-filter" }, "\u062D\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      className: "filter-select",
      id: "wallet-deposit-status-filter",
      onChange: function(event) {
        const result = function(event2) {
          setWalletDepositStatus(this.value);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("option", { value: "pending" }, "\u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629"),
    /* @__PURE__ */ import_react.default.createElement("option", { value: "approved" }, "\u0645\u0642\u0628\u0648\u0644"),
    /* @__PURE__ */ import_react.default.createElement("option", { value: "rejected" }, "\u0645\u0631\u0641\u0648\u0636"),
    /* @__PURE__ */ import_react.default.createElement("option", { value: "all" }, "\u0643\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A")
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-responsive admin-table-scroll" }, /* @__PURE__ */ import_react.default.createElement("table", null, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u0628\u0644\u063A"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0625\u064A\u0635\u0627\u0644"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062D\u0627\u0644\u0629 / \u0627\u0644\u0633\u0628\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0625\u062C\u0631\u0627\u0621"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "wallet-deposits-table-body" }, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement(
    "td",
    {
      colSpan: "7",
      style: {
        textAlign: "center",
        padding: "30px",
        color: "var(--txt3)"
      }
    },
    "\u0627\u0641\u062A\u062D \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645 \u0644\u0639\u0631\u0636 \u0627\u0644\u0637\u0644\u0628\u0627\u062A."
  ))))))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-codes", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0625\u062F\u0627\u0631\u0629 \u0623\u0643\u0648\u0627\u062F \u0627\u0644\u0634\u062D\u0646"), /* @__PURE__ */ import_react.default.createElement("p", { id: "codes-count-label" }, "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644...")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "topbar-btn",
      onClick: function(event) {
        const result = function(event2) {
          confirmClearCodes();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      style: {
        borderColor: "rgba(230,57,70,0.4)",
        color: "var(--accent2)"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-trash" }),
    " \u0645\u0633\u062D \u0627\u0644\u0643\u0644\n                            "
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "table-toolbar",
      style: {
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        padding: "12px 22px",
        borderBottom: "1px solid var(--border)"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        className: "filter-select",
        id: "code-filter-teacher",
        onChange: function(event) {
          const result = function(event2) {
            filterCodes();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646")
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        className: "filter-select",
        id: "code-filter-grade",
        onChange: function(event) {
          const result = function(event2) {
            filterCodes();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A")
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        className: "filter-select",
        id: "code-filter-video",
        onChange: function(event) {
          const result = function(event2) {
            filterCodes();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A")
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "codes-tabs" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "code-tab active",
      onClick: function(event) {
        const result = function(event2) {
          switchCodeTab("active", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    "\u0627\u0644\u0645\u0641\u0639\u0651\u0644\u0629"
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "code-tab",
      onClick: function(event) {
        const result = function(event2) {
          switchCodeTab("inactive", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    "\u063A\u064A\u0631 \u0627\u0644\u0645\u0641\u0639\u0651\u0644\u0629"
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "code-tab",
      onClick: function(event) {
        const result = function(event2) {
          switchCodeTab("all", this);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    "\u0627\u0644\u0643\u0644"
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "codes-panel active", id: "codes-panel-active" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "codes-panel", id: "codes-panel-inactive" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "codes-panel", id: "codes-panel-all" }))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-online", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0627\u0644\u0645\u062A\u0635\u0644\u0648\u0646 \u0627\u0644\u0622\u0646 ", /* @__PURE__ */ import_react.default.createElement(
    "span",
    {
      id: "online-count-badge",
      style: {
        display: "none",
        background: "var(--teal,#2ca772)",
        color: "#fff",
        fontSize: "12px",
        padding: "2px 10px",
        borderRadius: "20px",
        marginRight: "8px",
        fontWeight: "700"
      }
    },
    "0"
  )), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0646\u0634\u0637\u0648\u0646 \u0641\u064A \u0622\u062E\u0631 \u062F\u0642\u064A\u0642\u062A\u064A\u0646")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "topbar-btn",
      onClick: function(event) {
        const result = function(event2) {
          loadOnlineUsers();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
    " \u062A\u062D\u062F\u064A\u062B\n                            "
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "online-users-loading",
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "50px",
        gap: "14px",
        color: "var(--txt3)"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "loading-spinner",
        style: {
          width: "36px",
          height: "36px",
          borderWidth: "3px"
        }
      }
    ),
    /* @__PURE__ */ import_react.default.createElement("p", { style: { fontSize: "14px" } }, "\u062C\u0627\u0631\u064A \u062C\u0644\u0628 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A...")
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "table-wrapper",
      id: "online-users-table-wrapper",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement("table", null, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0622\u062E\u0631 \u0646\u0634\u0627\u0637"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062D\u0627\u0644\u0629"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "online-users-tbody" }))
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "online-empty",
      id: "online-users-empty",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-wifi-off" }),
    /* @__PURE__ */ import_react.default.createElement("p", null, "\u0644\u0627 \u064A\u0648\u062C\u062F \u0637\u0644\u0627\u0628 \u0645\u062A\u0635\u0644\u0648\u0646 \u062D\u0627\u0644\u064A\u0627\u064B"),
    /* @__PURE__ */ import_react.default.createElement(
      "p",
      {
        style: {
          fontSize: "12px",
          marginTop: "8px",
          color: "var(--txt3)"
        }
      },
      "\u0633\u062A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0627\u0644\u0645\u0628\u0627\u0634\u0631"
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "online-users-error",
      style: {
        display: "none",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        gap: "10px",
        color: "#e74c3c",
        textAlign: "center"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-wifi-off", style: { fontSize: "2rem" } }),
    /* @__PURE__ */ import_react.default.createElement("p", { style: { fontWeight: "700" } }, "\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A"),
    /* @__PURE__ */ import_react.default.createElement("p", { style: { fontSize: "12px", color: "var(--txt3)" } }, "\u062A\u0623\u0643\u062F \u0645\u0646 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0633\u064A\u0631\u0641\u0631 \u0648\u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A"),
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        className: "topbar-btn",
        onClick: function(event) {
          const result = function(event2) {
            loadOnlineUsers();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: { marginTop: "8px" }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
      " \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629"
    )
  ))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-add-video", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "add-video-container" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-header-banner" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-header-info" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-header-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video-plus" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "av-header-text" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0625\u0636\u0627\u0641\u0629 \u0645\u062D\u0627\u0636\u0631\u0629 / \u0641\u064A\u062F\u064A\u0648 \u062C\u062F\u064A\u062F"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0623\u062F\u062E\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629\u060C \u0627\u062E\u062A\u0631 \u0648\u0633\u0627\u0626\u0637 \u0627\u0644\u0639\u0631\u0636\u060C \u0648\u0627\u0631\u0628\u0637\u0647\u0627 \u0628\u0627\u0644\u0645\u0639\u0644\u0645 \u0648\u0627\u0644\u0635\u0641\u0648\u0641 \u0648\u0627\u0644\u0633\u0646\u062A\u0631 \u0628\u0633\u0647\u0648\u0644\u0629"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "av-header-badges" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "av-badge active" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-shield-check" }), " \u0645\u062D\u0645\u064A \u0628\u0646\u0638\u0627\u0645 DRM"), /* @__PURE__ */ import_react.default.createElement("span", { className: "av-badge" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-device-tv" }), " \u062F\u0639\u0645 \u0627\u0644\u0628\u0644\u0627\u064A \u0644\u064A\u0633\u062A"), /* @__PURE__ */ import_react.default.createElement("span", { className: "av-badge" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-qrcode" }), " \u0631\u0628\u0637 \u0641\u0648\u0631\u064A \u0628\u0627\u0644\u0633\u0646\u062A\u0631"))), /* @__PURE__ */ import_react.default.createElement(
    "form",
    {
      id: "admin-add-video-form",
      onSubmit: function(event) {
        const result = function(event2) {
          handleAdminAddVideo(event2);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "add-video-grid" }, /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "av-form-column av-form-column-main",
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "24px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title-left" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-info-circle" })), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0644\u0644\u0645\u062D\u0627\u0636\u0631\u0629"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sub" }, "\u062D\u062F\u062F \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0648\u0627\u0644\u0645\u0639\u0644\u0645 \u0648\u0627\u0644\u062A\u0633\u0639\u064A\u0631")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0623\u0648 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 *"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          name: "title",
          id: "av-title-input",
          placeholder: "\u0645\u062B\u0627\u0644: \u0634\u0631\u062D \u0627\u0644\u0628\u0627\u0628 \u0627\u0644\u0623\u0648\u0644 - \u0645\u0642\u062F\u0645\u0629 \u0627\u0644\u0643\u064A\u0645\u064A\u0627\u0621 \u0627\u0644\u0639\u0636\u0648\u064A\u0629",
          required: true,
          onInput: function(event) {
            const result = function(event2) {
              updateLiveVideoSummary();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        }
      ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0646\u0648\u0639 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641 *"), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          name: "audienceType",
          id: "av-audience-type",
          required: true,
          onChange: function(event) {
            const result = function(event2) {
              onAudienceTypeChange("av");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0646\u0648\u0639 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0623\u0648\u0644\u0627\u064B --"),
        /* @__PURE__ */ import_react.default.createElement("option", { value: "school" }, "\u0645\u062F\u0627\u0631\u0633"),
        /* @__PURE__ */ import_react.default.createElement("option", { value: "university" }, "\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A"),
        /* @__PURE__ */ import_react.default.createElement("option", { value: "professional" }, "\u062A\u062F\u0631\u064A\u0628 \u0645\u0647\u0646\u064A / \u0634\u0631\u0643\u0627\u062A")
      ))), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "av-university-fields",
          className: "form-row audience-context",
          style: { display: "none" }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "audience-guidance" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0633\u064A\u0638\u0647\u0631 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0644\u0643\u0644 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u064A\u064A\u0646\u060C \u0628\u062F\u0648\u0646 \u062A\u062D\u062F\u064A\u062F \u062C\u0627\u0645\u0639\u0629 \u0628\u0639\u064A\u0646\u0647\u0627.")))
      ), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "av-professional-fields",
          className: "form-row audience-context",
          style: { display: "none" }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "audience-guidance" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-building-community" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u062E\u062A\u0631 \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0633\u062C\u0644\u0629 \u0623\u062F\u0646\u0627\u0647\u061B \u0627\u0633\u0645\u0647\u0627 \u064A\u064F\u0636\u0627\u0641 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B\u060C \u0648\u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0645\u062A\u0627\u062D \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u064A\u064A\u0646."))),
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0645\u062C\u0627\u0644 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            name: "specialty",
            id: "av-specialty",
            type: "text",
            placeholder: "\u0645\u062B\u0627\u0644: \u0645\u0647\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u0639\u0645\u0627\u0644"
          }
        ))
      ), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0645\u062F\u0631\u0633 / \u0627\u0644\u0645\u062D\u0627\u0636\u0631 / \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0633\u0624\u0648\u0644\u0629 *"), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          name: "teacherId",
          id: "av-teacher-select",
          required: true,
          disabled: true,
          onChange: function(event) {
            const result = function(event2) {
              onAdminVideoTeacherChange(this);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0627\u062E\u062A\u0631 \u0646\u0648\u0639 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0623\u0648\u0644\u0627\u064B")
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0643\u0648\u0631\u0633 \u0627\u0644\u062A\u0627\u0628\u0639 \u0644\u0647 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          name: "courseId",
          id: "add-video-course-select",
          onChange: function(event) {
            const result = function(event2) {
              onAddVideoCourseChange(this);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0628\u062F\u0648\u0646 \u0643\u0648\u0631\u0633 (\u0645\u062D\u0627\u0636\u0631\u0629 \u0645\u0646\u0641\u0631\u062F\u0629) --")
      ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0633\u0645 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 / \u0627\u0644\u0633\u0644\u0633\u0644\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          name: "playlistName",
          placeholder: "\u0645\u062B\u0627\u0644: \u0645\u0631\u0627\u062C\u0639\u0629 \u0644\u064A\u0644\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 2026"
        }
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0633\u0639\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 (\u062C\u0646\u064A\u0647) ", /* @__PURE__ */ import_react.default.createElement(
        "span",
        {
          id: "price-course-tag",
          style: {
            display: "none",
            fontSize: "11px",
            color: "var(--teal)",
            fontWeight: "700"
          }
        },
        "(\u0645\u0634\u0645\u0648\u0644 \u0628\u0627\u0644\u0643\u0648\u0631\u0633)"
      )), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "number",
          name: "price",
          id: "av-price-input",
          placeholder: "\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0644\u0645\u062C\u0627\u0646\u064A",
          min: "0",
          onInput: function(event) {
            const result = function(event2) {
              updateLiveVideoSummary();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        }
      ), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "course-price-notice",
          style: {
            display: "none",
            background: "rgba(0,184,148,0.12)",
            border: "1px solid rgba(0,184,148,0.25)",
            borderRadius: "8px",
            padding: "8px 12px",
            marginTop: "8px",
            color: "var(--teal)",
            fontSize: "12px",
            fontWeight: "700"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-check" }),
        " \u0647\u0630\u0627 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u062A\u0627\u0628\u0639 \u0644\u0643\u0648\u0631\u0633 \u2014 \u0633\u064A\u0643\u0648\u0646 \u0645\u062A\u0627\u062D\u0627\u064B \u0645\u062C\u0627\u0646\u0627\u064B \u0648\u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0644\u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0634\u062A\u0631\u0643\u064A\u0646 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633 \u0628\u062F\u0648\u0646 \u0627\u0644\u062D\u0627\u062C\u0629 \u0644\u062A\u0633\u0639\u064A\u0631\u0647 \u0645\u0646\u0641\u0635\u0644\u0627\u064B.\n                                                "
      ), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "price-preset-group",
          id: "video-price-preset-group"
        },
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "price-preset-btn",
            onClick: function(event) {
              const result = function(event2) {
                setPricePreset("");
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          "\u0645\u062C\u0627\u0646\u064A \u0628\u062F\u0648\u0646 \u0643\u0648\u062F"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "price-preset-btn",
            onClick: function(event) {
              const result = function(event2) {
                setPricePreset("0");
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          "\u0645\u062C\u0627\u0646\u064A \u0628\u0643\u0648\u062F (0)"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "price-preset-btn",
            onClick: function(event) {
              const result = function(event2) {
                setPricePreset("50");
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          "50 \u062C"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "price-preset-btn",
            onClick: function(event) {
              const result = function(event2) {
                setPricePreset("100");
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          "100 \u062C"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "price-preset-btn",
            onClick: function(event) {
              const result = function(event2) {
                setPricePreset("150");
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          "150 \u062C"
        )
      )))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title-left" }, /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "av-card-icon",
          style: { color: "var(--teal)" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-player-play" })
      ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0648\u0633\u0627\u0626\u0637 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0648\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sub" }, "\u0636\u0639 \u0631\u0627\u0628\u0637 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0645\u0628\u0627\u0634\u0631 \u0644\u0644\u0645\u0634\u0627\u0647\u062F\u0629")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0631\u0627\u0628\u0637 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0623\u0633\u0627\u0633\u064A (YouTube / Vimeo / MP4 / Google Drive / iframe)"), /* @__PURE__ */ import_react.default.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          name: "link",
          id: "av-video-link",
          placeholder: "https://...",
          style: { paddingLeft: "40px" }
        }
      ), /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-link",
          style: {
            position: "absolute",
            left: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--txt3)"
          }
        }
      )))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u064A\u064F\u0641\u062A\u062D \u0628\u0639\u062F \u0643\u0645 \u064A\u0648\u0645 \u0645\u0646 \u0634\u0631\u0627\u0621 \u0627\u0644\u0643\u0648\u0631\u0633\u061F"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "number",
          name: "releaseAfterDays",
          placeholder: "0",
          min: "0",
          defaultValue: "0"
        }
      ))), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            borderTop: "1px dashed var(--border2)",
            paddingTop: "14px",
            marginTop: "6px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "10px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
            "span",
            {
              style: {
                fontSize: "13px",
                fontWeight: "700",
                color: "var(--txt)",
                display: "flex",
                alignItems: "center",
                gap: "6px"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "i",
              {
                className: "ti ti-playlist",
                style: { color: "var(--teal)" }
              }
            ),
            " \u0623\u062C\u0632\u0627\u0621 \u0625\u0636\u0627\u0641\u064A\u0629 \u0644\u0644\u0645\u062D\u0627\u0636\u0631\u0629 (\u0628\u0644\u0627\u064A \u0644\u064A\u0633\u062A)\n                                                    "
          ), /* @__PURE__ */ import_react.default.createElement(
            "p",
            {
              style: {
                fontSize: "11px",
                color: "var(--txt3)",
                marginTop: "2px"
              }
            },
            "\u0645\u062B\u0627\u0644: \u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0623\u0648\u0644 (\u0634\u0631\u062D) + \u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u062B\u0627\u0646\u064A (\u062D\u0644 \u0627\u0644\u062A\u0645\u0627\u0631\u064A\u0646)"
          )),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              onClick: function(event) {
                const result = function(event2) {
                  addModernVideoPart();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              style: {
                background: "rgba(46,196,182,0.12)",
                border: "1px solid rgba(46,196,182,0.3)",
                color: "var(--teal)",
                padding: "6px 14px",
                borderRadius: "8px",
                fontFamily: "inherit",
                fontSize: "12px",
                fontWeight: "600",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "all 0.2s"
              }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-plus" }),
            " \u0625\u0636\u0627\u0641\u0629 \u062C\u0632\u0621\n                                                "
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "video-parts-list",
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "10px"
            }
          }
        )
      )),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title-left" }, /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "av-card-icon",
          style: { color: "var(--purple)" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-calendar-event" })
      ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0627\u0644\u062C\u062F\u0648\u0644\u0629\u060C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u060C \u0648\u0631\u0628\u0637 \u0627\u0644\u0633\u0646\u062A\u0631"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sub" }, "\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0639\u0631\u0636\u060C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0645\u0631\u0641\u0642\u060C \u0648\u0631\u0628\u0637 \u062D\u0635\u0635 \u0627\u0644\u0633\u0646\u062A\u0631 \u0627\u0644\u0645\u0639\u0644\u0642\u0629")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0631\u0627\u0628\u0637 \u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 (Google Form \u0623\u0648 \u0645\u0646\u0635\u0629 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0645\u064E\u0633\u0627\u0631)"), /* @__PURE__ */ import_react.default.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          name: "examLink",
          placeholder: "https://... \u0623\u0648 \u0645\u0633\u0627\u0631 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"
        }
      ), /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-certificate",
          style: {
            position: "absolute",
            left: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--txt3)"
          }
        }
      )))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            color: "var(--accent)",
            fontWeight: "700",
            display: "flex",
            alignItems: "center",
            gap: "6px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-lock" }),
        " \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0642\u0628\u0644\u064A \u0627\u0644\u0625\u062C\u0628\u0627\u0631\u064A \u0644\u0641\u062A\u062D \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 (\u0627\u062C\u062A\u064A\u0627\u0632 50% \u0643\u062D\u062F \u0623\u062F\u0646\u0649)\n                                                "
      ), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          name: "requiredExamId",
          id: "add-video-required-exam",
          style: {
            background: "var(--bg2)",
            borderColor: "var(--accent)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0628\u062F\u0648\u0646 \u0627\u0645\u062A\u062D\u0627\u0646 \u0642\u0628\u0644\u064A (\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u062A\u0641\u062A\u062D \u0645\u0628\u0627\u0634\u0631\u0629) --")
      ), /* @__PURE__ */ import_react.default.createElement(
        "small",
        {
          style: {
            color: "var(--txt3)",
            fontSize: "11px",
            marginTop: "4px",
            display: "block"
          }
        },
        "\n                                                    \u0639\u0646\u062F \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0645\u062A\u062D\u0627\u0646\u060C \u0644\u0646 \u062A\u0641\u062A\u062D \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0644\u0644\u0637\u0627\u0644\u0628 \u0625\u0644\u0627 \u0628\u0639\u062F \u0623\u062F\u0627\u0621 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0648\u0627\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 50% \u0645\u0646 \u0627\u0644\u062F\u0631\u062C\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.\n                                                "
      ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u062A\u0627\u0631\u064A\u062E \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement("input", { type: "datetime-local", name: "startDate" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u062A\u0627\u0631\u064A\u062E \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement("input", { type: "datetime-local", name: "endDate" }))), /* @__PURE__ */ import_react.default.createElement("div", { style: { marginTop: "10px" } }, /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          className: "grade-pill",
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
            padding: "10px 16px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", name: "hidden" }),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
        " \u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0645\u0624\u0642\u062A\u0627\u064B \u0639\u0646 \u0627\u0644\u0637\u0644\u0627\u0628\n                                            "
      ))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title-left" }, /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "av-card-icon",
          style: { color: "var(--teal)" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-files" })
      ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0645\u0644\u0641\u0627\u062A \u0648\u0645\u0631\u0641\u0642\u0627\u062A \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 (\u0627\u0644\u0645\u0630\u0643\u0631\u0629 \u0648\u0627\u0644\u0648\u0627\u062C\u0628)"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sub" }, "\u0631\u0641\u0639 \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u0630\u0643\u0631\u0627\u062A \u0648\u0627\u0644\u0648\u0627\u062C\u0628 \u0644\u064A\u062A\u0645\u0643\u0646 \u0627\u0644\u0637\u0644\u0627\u0628 \u0645\u0646 \u062A\u062D\u0645\u064A\u0644\u0647\u0627")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", { style: { fontWeight: "700" } }, /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-file-text",
          style: { color: "var(--teal)" }
        }
      ), " \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u0630\u0643\u0631\u0629 (PDF / \u0645\u0633\u062A\u0646\u062F\u0627\u062A - \u064A\u0645\u0643\u0646 \u0627\u062E\u062A\u064A\u0627\u0631 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0645\u0644\u0641)"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "file",
          name: "bookletFiles[]",
          id: "add-video-booklet-files",
          multiple: true,
          accept: ".pdf,.doc,.docx,.ppt,.pptx,.zip,.rar,image/*"
        }
      ), /* @__PURE__ */ import_react.default.createElement(
        "small",
        {
          style: {
            color: "var(--txt3)",
            fontSize: "11px",
            marginTop: "4px",
            display: "block"
          }
        },
        "\u064A\u0645\u0643\u0646\u0643 \u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0644\u0641 \u0623\u0648 \u0623\u0643\u062B\u0631 \u0644\u0644\u0645\u0630\u0643\u0631\u0629 \u0644\u062A\u062D\u0645\u064A\u0644\u0647\u0627 \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629."
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", { style: { fontWeight: "700" } }, /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-checklist",
          style: { color: "var(--gold)" }
        }
      ), " \u0645\u0644\u0641 \u0627\u0644\u0648\u0627\u062C\u0628 \u0627\u0644\u0645\u0646\u0632\u0644\u064A (PDF / \u0645\u0633\u062A\u0646\u062F\u0627\u062A)"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "file",
          name: "homeworkFiles[]",
          id: "add-video-homework-files",
          multiple: true,
          accept: ".pdf,.doc,.docx,.ppt,.pptx,.zip,.rar,image/*"
        }
      ), /* @__PURE__ */ import_react.default.createElement(
        "small",
        {
          style: {
            color: "var(--txt3)",
            fontSize: "11px",
            marginTop: "4px",
            display: "block"
          }
        },
        "\u0645\u0644\u0641 \u0627\u0644\u0648\u0627\u062C\u0628 \u0648\u0627\u0644\u062A\u062F\u0631\u064A\u0628\u0627\u062A \u0627\u0644\u0645\u0631\u0641\u0642 \u0645\u0639 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629."
      ))))
    ), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "av-form-column av-form-column-side",
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          position: "sticky",
          top: "84px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title-left" }, /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "av-card-icon",
          style: { color: "var(--gold)" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-photo" })
      ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0635\u0648\u0631\u0629 \u063A\u0644\u0627\u0641 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 *"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sub" }, "\u0627\u0644\u0645\u0642\u0627\u0633 \u0627\u0644\u0645\u0648\u0635\u0649 \u0628\u0647: 16:9 (1280x720)")))), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "file",
          name: "image",
          id: "av-cover-file-input",
          accept: "image/*",
          required: true,
          style: { display: "none" },
          onChange: function(event) {
            const result = function(event2) {
              handleCoverFileSelect(event2);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        }
      ), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "cover-dropzone-box",
          id: "av-cover-dropzone",
          onClick: function(event) {
            const result = function(event2) {
              document.getElementById("av-cover-file-input").click();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "img",
          {
            id: "av-cover-preview",
            className: "cover-preview-img",
            alt: "Cover Preview"
          }
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            className: "cover-dropzone-content",
            id: "av-dropzone-placeholder"
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-cloud-upload" }),
          /* @__PURE__ */ import_react.default.createElement(
            "span",
            {
              style: {
                fontWeight: "700",
                fontSize: "14px",
                color: "var(--txt)"
              }
            },
            "\u0627\u0636\u063A\u0637 \u0647\u0646\u0627 \u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0635\u0648\u0631\u0629 \u0627\u0644\u063A\u0644\u0627\u0641"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "span",
            {
              style: { fontSize: "11px", color: "var(--txt3)" }
            },
            "\u0623\u0648 \u0627\u0633\u062D\u0628 \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0623\u0641\u0644\u062A\u0647\u0627 \u0647\u0646\u0627 (PNG, JPG, WEBP)"
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            className: "cover-overlay-actions",
            id: "av-cover-overlay"
          },
          /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "i",
            {
              className: "ti ti-check",
              style: { color: "var(--green)" }
            }
          ), " \u062A\u0645 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u063A\u0644\u0627\u0641"),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              onClick: function(event) {
                const result = function(event2) {
                  event2.stopPropagation();
                  removeCoverPreview();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              style: {
                background: "rgba(230,57,70,0.8)",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "3px 8px",
                fontSize: "11px",
                cursor: "pointer"
              }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-trash" }),
            " \u062D\u0630\u0641\n                                                "
          )
        )
      )),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card", id: "video-school-grades-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title-left" }, /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "av-card-icon",
          style: { color: "var(--green)" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" })
      ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641\u0629 *"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sub" }, "\u0645\u0646 \u0647\u0645 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u0635\u0631\u062D \u0644\u0647\u0645 \u0628\u0631\u0624\u064A\u0629 \u0647\u0630\u0627 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u061F")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "grade-batch-bar" }, /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            gap: "4px",
            flexWrap: "wrap"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "batch-btn",
            onClick: function(event) {
              const result = function(event2) {
                selectGradesGroup("prep");
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          "\u0643\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "batch-btn",
            onClick: function(event) {
              const result = function(event2) {
                selectGradesGroup("sec");
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          "\u0643\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
        )
      ), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: "4px" } }, /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "batch-btn",
          onClick: function(event) {
            const result = function(event2) {
              selectGradesGroup("all");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        "\u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0643\u0644"
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "batch-btn",
          onClick: function(event) {
            const result = function(event2) {
              selectGradesGroup("none");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        "\u0625\u0644\u063A\u0627\u0621"
      ))), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "grades-grid",
          id: "video-grades-pills",
          style: { gridTemplateColumns: "1fr 1fr" }
        },
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill", "data-group": "prep" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "video-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A",
            onChange: function(event) {
              const result = function(event2) {
                updateLiveVideoSummary();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0623\u0648\u0644 \u0625\u0639\u062F\u0627\u062F\u064A"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill", "data-group": "prep" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "video-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A",
            onChange: function(event) {
              const result = function(event2) {
                updateLiveVideoSummary();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u062B\u0627\u0646\u064A \u0625\u0639\u062F\u0627\u062F\u064A"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill", "data-group": "prep" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "video-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A",
            onChange: function(event) {
              const result = function(event2) {
                updateLiveVideoSummary();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u062B\u0627\u0644\u062B \u0625\u0639\u062F\u0627\u062F\u064A"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill", "data-group": "sec" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "video-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A",
            onChange: function(event) {
              const result = function(event2) {
                updateLiveVideoSummary();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0623\u0648\u0644 \u062B\u0627\u0646\u0648\u064A"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill", "data-group": "sec" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "video-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A",
            onChange: function(event) {
              const result = function(event2) {
                updateLiveVideoSummary();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u062B\u0627\u0646\u064A \u062B\u0627\u0646\u0648\u064A"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill", "data-group": "sec" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "video-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A",
            onChange: function(event) {
              const result = function(event2) {
                updateLiveVideoSummary();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u062B\u0627\u0644\u062B \u062B\u0627\u0646\u0648\u064A")
      ))
    )),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "av-sticky-footer", style: { marginTop: "24px" } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-live-summary" }, /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
      "i",
      {
        className: "ti ti-user",
        style: { color: "var(--accent)" }
      }
    ), " \u0627\u0644\u0645\u0639\u0644\u0645: ", /* @__PURE__ */ import_react.default.createElement("strong", { id: "summary-teacher" }, "\u063A\u064A\u0631 \u0645\u062D\u062F\u062F")), /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
      "i",
      {
        className: "ti ti-coin",
        style: { color: "var(--gold)" }
      }
    ), " \u0627\u0644\u0633\u0639\u0631: ", /* @__PURE__ */ import_react.default.createElement("strong", { id: "summary-price" }, "\u0645\u062C\u0627\u0646\u064A")), /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
      "i",
      {
        className: "ti ti-school",
        style: { color: "var(--teal)" }
      }
    ), " \u0627\u0644\u0635\u0641\u0648\u0641: ", /* @__PURE__ */ import_react.default.createElement("strong", { id: "summary-grades" }, "0 \u0635\u0641\u0648\u0641"))), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "reset",
          className: "edge-button edge-button--secondary btn-ghost",
          onClick: function(event) {
            const result = function(event2) {
              resetModernVideoForm();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: { padding: "10px 18px" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-rotate-clockwise" }),
        " \u062A\u0641\u0631\u064A\u063A \u0627\u0644\u062D\u0642\u0648\u0644\n                                    "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "submit",
          className: "edge-button edge-button--primary btn-primary",
          id: "av-submit-btn",
          style: {
            padding: "10px 28px",
            fontSize: "15px",
            fontWeight: "700",
            boxShadow: "0 6px 20px rgba(221,168,82,0.35)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-upload" }),
        " \u0631\u0641\u0639 \u0648\u0646\u0634\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629\n                                    "
      )
    ))
  ))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-generate-codes", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-panel" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-panel-header" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-panel-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-qrcode" })), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u062A\u0648\u0644\u064A\u062F \u0623\u0643\u0648\u0627\u062F \u0634\u062D\u0646"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0623\u0646\u0634\u0626 \u0623\u0643\u0648\u0627\u062F\u0627\u064B \u062C\u062F\u064A\u062F\u0629 \u0648\u0635\u062F\u0651\u0631\u0647\u0627 \u0628\u0635\u064A\u063A\u0629 CSV"))), /* @__PURE__ */ import_react.default.createElement(
    "form",
    {
      onSubmit: function(event) {
        const result = function(event2) {
          handleGenerateCodes(event2);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-body" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u062E\u062A\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 *"), /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        name: "videoSelect",
        required: true,
        onChange: function(event) {
          const result = function(event2) {
            setPrice(this.value);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0641\u064A\u062F\u064A\u0648 --")
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0642\u064A\u0645\u0629 \u0627\u0644\u0643\u0648\u062F (\u062C\u0646\u064A\u0647) *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "number",
        id: "code-price",
        name: "price",
        placeholder: "0",
        required: true,
        min: "1"
      }
    ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row full" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0639\u062F\u062F \u0627\u0644\u0623\u0643\u0648\u0627\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "number",
        name: "count",
        placeholder: "\u0645\u062B\u0627\u0644: 50",
        required: true,
        min: "1",
        max: "500"
      }
    )))),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-footer" }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "submit",
        className: "edge-button edge-button--primary btn-primary"
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-file-download" }),
      " \u062A\u0641\u0639\u064A\u0644 \u0648\u062A\u0635\u062F\u064A\u0631\n                                    CSV"
    ))
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "gen-result",
      id: "gen-result",
      style: {
        display: "none",
        maxWidth: "720px",
        marginTop: "20px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "12px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("h4", { style: { fontSize: "14px", fontWeight: "600" } }, "\u0627\u0644\u0623\u0643\u0648\u0627\u062F \u0627\u0644\u0645\u064F\u0646\u0634\u0623\u0629 (", /* @__PURE__ */ import_react.default.createElement("span", { id: "gen-count" }, "0"), ")\n                            "),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          className: "edge-button edge-button--secondary btn-ghost",
          onClick: function(event) {
            const result = function(event2) {
              copyAllCodes();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: { fontSize: "12px", padding: "6px 12px" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-copy" }),
        " \u0646\u0633\u062E \u0627\u0644\u0643\u0644\n                            "
      )
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "gen-codes-grid", id: "gen-codes-display" })
  )), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-add-teacher", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-panel teacher-add-panel" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-panel-header" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-panel-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user-plus" })), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", { id: "teacher-add-title" }, "\u0625\u0636\u0627\u0641\u0629 \u0645\u062F\u0631\u0633 \u0645\u062F\u0627\u0631\u0633"), /* @__PURE__ */ import_react.default.createElement("p", { id: "teacher-add-description" }, "\u0623\u062F\u062E\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633 \u0648\u062D\u062F\u062F \u0645\u0648\u0627\u062F\u0647 \u0648\u0635\u0641\u0648\u0641\u0647 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"))), /* @__PURE__ */ import_react.default.createElement(
    "form",
    {
      className: "teacher-add-form",
      "data-provider-type": "teacher",
      onSubmit: function(event) {
        const result = function(event2) {
          handleAdminAddTeacher(event2);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      onReset: function(event) {
        const result = function(event2) {
          setTimeout(toggleAdminAddTeacherType, 0);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-body teacher-add-body" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row full teacher-add-kind" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "teacher-provider-type" }, "\u0646\u0648\u0639 \u0627\u0644\u0625\u0636\u0627\u0641\u0629 *"), /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        id: "teacher-provider-type",
        required: true,
        onChange: function(event) {
          const result = function(event2) {
            toggleAdminAddTeacherType();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "teacher" }, "\u0645\u062F\u0631\u0633 \u0645\u062F\u0627\u0631\u0633"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "professor" }, "\u0645\u062D\u0627\u0636\u0631 \u062C\u0627\u0645\u0639\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "company" }, "\u0634\u0631\u0643\u0629 / \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629")
    ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row full teacher-add-name" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", { id: "teacher-name-label", htmlFor: "teacher-name" }, "\u0627\u0633\u0645 \u0627\u0644\u0645\u062F\u0631\u0633 *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        id: "teacher-name",
        placeholder: "\u0645\u062B\u0627\u0644: \u0623. \u0645\u062D\u0645\u062F \u0623\u062D\u0645\u062F",
        required: true
      }
    ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row full teacher-add-subjects" }, /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "form-field teacher-selection-block",
        id: "teacher-school-subjects"
      },
      /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 *"),
      /* @__PURE__ */ import_react.default.createElement("small", { className: "teacher-selection-help" }, "\u0627\u062E\u062A\u0627\u0631 \u0645\u0627\u062F\u0629 \u0623\u0648 \u0623\u0643\u062B\u0631 \u0644\u062A\u0638\u0647\u0631 \u0644\u0644\u0637\u0644\u0627\u0628 \u062A\u062D\u062A \u062A\u0635\u0646\u064A\u0641\u0627\u062A\u0647\u0627"),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "grades-grid", id: "teacher-subjects-pills" }, /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0639\u0644\u0648\u0645"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0639\u0644\u0648\u0645"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0641\u064A\u0632\u064A\u0627\u0621"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0641\u064A\u0632\u064A\u0627\u0621"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0643\u064A\u0645\u064A\u0627\u0621"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0643\u064A\u0645\u064A\u0627\u0621"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0623\u062D\u064A\u0627\u0621"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0623\u062D\u064A\u0627\u0621"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u062C\u064A\u0648\u0644\u0648\u062C\u064A\u0627"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u062C\u064A\u0648\u0644\u0648\u062C\u064A\u0627"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u062A\u0627\u0631\u064A\u062E"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u062C\u063A\u0631\u0627\u0641\u064A\u0627"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u062C\u063A\u0631\u0627\u0641\u064A\u0627"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0641\u0644\u0633\u0641\u0629 \u0648\u0627\u0644\u0645\u0646\u0637\u0642"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0641\u0644\u0633\u0641\u0629 \u0648\u0627\u0644\u0645\u0646\u0637\u0642"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0639\u0644\u0645 \u0627\u0644\u0646\u0641\u0633 \u0648\u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0639\u0644\u0645 \u0627\u0644\u0646\u0641\u0633 \u0648\u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "checkbox",
          name: "teacher-subject-check",
          defaultValue: "\u0627\u0644\u0628\u0631\u0645\u062C\u0629"
        }
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0628\u0631\u0645\u062C\u0629"))
    ), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "form-field teacher-selection-block",
        id: "teacher-provider-subject-field",
        style: { display: "none" }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          id: "teacher-provider-subject-label",
          htmlFor: "teacher-provider-subject"
        },
        "\u0627\u0644\u0645\u0627\u062F\u0629 \u0623\u0648 \u0627\u0644\u062A\u062E\u0635\u0635 *"
      ),
      /* @__PURE__ */ import_react.default.createElement("small", { className: "teacher-selection-help" }, "\u0627\u0643\u062A\u0628 \u0627\u0644\u062A\u062E\u0635\u0635 \u0623\u0648 \u0645\u062C\u0627\u0644\u0627\u062A \u0627\u0644\u0634\u0631\u0643\u0629\u060C \u0648\u0627\u0641\u0635\u0644 \u0628\u064A\u0646 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0645\u062C\u0627\u0644 \u0628\u0639\u0644\u0627\u0645\u0629 |"),
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          id: "teacher-provider-subject",
          placeholder: "\u0645\u062B\u0627\u0644: \u0647\u0646\u062F\u0633\u0629 \u0627\u0644\u0628\u0631\u0645\u062C\u064A\u0627\u062A | \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",
          maxLength: "500"
        }
      )
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row full teacher-add-bio" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", { id: "teacher-bio-label", htmlFor: "teacher-bio" }, "\u0646\u0628\u0630\u0629 \u0639\u0646 \u0627\u0644\u0645\u062F\u0631\u0633 *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        id: "teacher-bio",
        placeholder: "\u062E\u0628\u0631\u0629 10 \u0633\u0646\u0648\u0627\u062A...",
        required: true
      }
    ))), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "form-row full teacher-add-details",
        id: "teacher-provider-details",
        style: { display: "none" }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-provider-details-grid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          id: "teacher-organization-label",
          htmlFor: "teacher-organization"
        },
        "\u0627\u0644\u062C\u0627\u0645\u0639\u0629 / \u0627\u0644\u062C\u0647\u0629"
      ), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          id: "teacher-organization",
          placeholder: "\u0627\u0633\u0645 \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0623\u0648 \u0627\u0644\u062C\u0647\u0629"
        }
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "teacher-website" }, "\u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "url",
          id: "teacher-website",
          placeholder: "https://example.com"
        }
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "teacher-title" }, "\u0627\u0644\u0645\u0633\u0645\u0649 \u0627\u0644\u0638\u0627\u0647\u0631"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          id: "teacher-title",
          defaultValue: "\u0623\u0633\u062A\u0627\u0630",
          "data-default-title": "\u0623\u0633\u062A\u0627\u0630",
          maxLength: "80"
        }
      )))
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row full teacher-add-image" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field teacher-image-field" }, /* @__PURE__ */ import_react.default.createElement("label", { id: "teacher-image-label", htmlFor: "teacher-image" }, "\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u062F\u0631\u0633 *"), /* @__PURE__ */ import_react.default.createElement(
      "small",
      {
        id: "teacher-image-help",
        className: "teacher-selection-help"
      },
      "\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0648\u0627\u0636\u062D\u0629 \u0644\u0644\u0645\u0644\u0641 \u0627\u0644\u062A\u0639\u0631\u064A\u0641\u064A \u0644\u0644\u0645\u062F\u0631\u0633"
    ), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "teacher-image-input",
        type: "file",
        id: "teacher-image",
        accept: "image/*",
        required: true
      }
    ))), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "form-row full teacher-add-grades",
        id: "teacher-add-grades-row"
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "form-field teacher-selection-block",
          id: "teacher-school-grades"
        },
        /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 *"),
        /* @__PURE__ */ import_react.default.createElement("small", { className: "teacher-selection-help" }, "\u062D\u062F\u062F \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062A\u064A \u064A\u062F\u0631\u0651\u0633 \u0644\u0647\u0627 \u0647\u0630\u0627 \u0627\u0644\u0645\u0639\u0644\u0645"),
        /* @__PURE__ */ import_react.default.createElement("div", { className: "grades-grid", id: "teacher-grades-pills" }, /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "teacher-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0623\u0648\u0644 \u0625\u0639\u062F\u0627\u062F\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "teacher-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u062B\u0627\u0646\u064A \u0625\u0639\u062F\u0627\u062F\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "teacher-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u062B\u0627\u0644\u062B \u0625\u0639\u062F\u0627\u062F\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "teacher-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0623\u0648\u0644 \u062B\u0627\u0646\u0648\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "teacher-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u062B\u0627\u0646\u064A \u062B\u0627\u0646\u0648\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "teacher-grades-check",
            defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u062B\u0627\u0644\u062B \u062B\u0627\u0646\u0648\u064A"))
      )
    )),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-footer" }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "submit",
        className: "edge-button edge-button--primary btn-primary"
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-plus" }),
      " \u0625\u0636\u0627\u0641\u0629 \u0645\u0639\u0644\u0645"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "reset",
        className: "edge-button edge-button--secondary btn-ghost",
        onClick: function(event) {
          const result = function(event2) {
            resetPills("teacher-grades-pills");
            resetPills("teacher-subjects-pills");
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-x" }),
      " \u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646"
    ))
  ))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-edit-teachers", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("p", { id: "teachers-count-label" }, "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."))), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-toolbar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "search-wrapper" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-search" }), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      className: "search-input",
      placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0645\u0639\u0644\u0645 \u0623\u0648 \u0627\u0644\u0645\u0627\u062F\u0629...",
      onInput: function(event) {
        const result = function(event2) {
          filterTeachersAdmin(this.value);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    }
  ))), /* @__PURE__ */ import_react.default.createElement("div", { id: "teachers-list-admin" }))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-teacher-applications", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0637\u0644\u0628\u0627\u062A \u0627\u0646\u0636\u0645\u0627\u0645 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0631\u0627\u062C\u0639 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0642\u062F\u0645 \u062B\u0645 \u0627\u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628 \u0644\u0625\u0636\u0627\u0641\u0629 \u0645\u0644\u0641 \u0627\u0644\u0645\u062F\u0631\u0633 \u0644\u0644\u0645\u0646\u0635\u0629.")), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      id: "teacher-application-status",
      className: "filter-select",
      onChange: function(event) {
        const result = function(event2) {
          renderTeacherApplications();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("option", { value: "pending" }, "\u0642\u064A\u062F \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631"),
    /* @__PURE__ */ import_react.default.createElement("option", { value: "all" }, "\u0643\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A"),
    /* @__PURE__ */ import_react.default.createElement("option", { value: "approved" }, "\u0627\u0644\u0645\u0642\u0628\u0648\u0644\u0629"),
    /* @__PURE__ */ import_react.default.createElement("option", { value: "rejected" }, "\u0627\u0644\u0645\u0631\u0641\u0648\u0636\u0629")
  )), /* @__PURE__ */ import_react.default.createElement("div", { id: "teacher-applications-list" }))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-manage-videos", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0627\u0644\u062A\u062D\u0643\u0645 \u0628\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0642\u0641\u0644\u060C \u0641\u062A\u062D\u060C \u062A\u0639\u062F\u064A\u0644\u060C \u0623\u0648 \u062D\u0630\u0641 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0645\u0631\u0641\u0648\u0639\u0629"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-toolbar" }, /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      className: "filter-select",
      id: "manage-teacher-select",
      onChange: function(event) {
        const result = function(event2) {
          filterManageVideos();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646")
  ), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      className: "filter-select",
      id: "manage-grade-select",
      onChange: function(event) {
        const result = function(event2) {
          filterManageVideos();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
    /* @__PURE__ */ import_react.default.createElement("option", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A")
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-responsive" }, /* @__PURE__ */ import_react.default.createElement("table", null, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u0639\u0644\u0645"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0633\u0639\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0641\u0626\u0629 \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062D\u0627\u0644\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0625\u062C\u0631\u0627\u0621\u0627\u062A"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "manage-videos-table-body" }, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement(
    "td",
    {
      colSpan: "6",
      style: {
        textAlign: "center",
        padding: "40px",
        color: "var(--txt3)"
      }
    },
    "\u064A\u0631\u062C\u0649\n                                            \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u0639\u0644\u0645 \u0623\u0648 \u0627\u0644\u0645\u0631\u062D\u0644\u0629..."
  ))))))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-add-course", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "add-video-container" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-header-banner ac-header-banner" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-header-info" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "av-header-icon",
      style: {
        background: "linear-gradient(135deg,#1a6bdb,#00b894)"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-book-upload" })
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "av-header-text" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0625\u0636\u0627\u0641\u0629 \u0643\u0648\u0631\u0633 \u062C\u062F\u064A\u062F"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0623\u062F\u062E\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0643\u0648\u0631\u0633 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u062B\u0645 \u0642\u0645 \u0628\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0625\u0644\u064A\u0647 \u0644\u0627\u062D\u0642\u0627\u064B \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645 \u0628\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A")))), /* @__PURE__ */ import_react.default.createElement(
    "form",
    {
      id: "admin-add-course-form",
      onSubmit: function(event) {
        const result = function(event2) {
          handleAdminAddCourse(event2);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      },
      encType: "multipart/form-data"
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "add-video-grid" }, /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "av-form-column av-form-column-main",
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "24px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title-left" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-info-circle" })), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0644\u0644\u0643\u0648\u0631\u0633"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sub" }, "\u0627\u0633\u0645 \u0627\u0644\u0643\u0648\u0631\u0633 \u0648\u0627\u0644\u0645\u0639\u0644\u0645 \u0648\u0627\u0644\u0633\u0639\u0631")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0648\u0631\u0633 *"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          name: "title",
          id: "ac-title",
          placeholder: "\u0645\u062B\u0627\u0644: \u0643\u0648\u0631\u0633 \u0627\u0644\u0641\u064A\u0632\u064A\u0627\u0621 \u0627\u0644\u0634\u0627\u0645\u0644 - \u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A",
          required: true
        }
      ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0646\u0648\u0639 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641 *"), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          name: "audienceType",
          id: "ac-audience-type",
          required: true,
          onChange: function(event) {
            const result = function(event2) {
              onAudienceTypeChange("ac");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0646\u0648\u0639 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0623\u0648\u0644\u0627\u064B --"),
        /* @__PURE__ */ import_react.default.createElement("option", { value: "school" }, "\u0645\u062F\u0627\u0631\u0633"),
        /* @__PURE__ */ import_react.default.createElement("option", { value: "university" }, "\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A"),
        /* @__PURE__ */ import_react.default.createElement("option", { value: "professional" }, "\u062A\u062F\u0631\u064A\u0628 \u0645\u0647\u0646\u064A / \u0634\u0631\u0643\u0627\u062A")
      ))), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "ac-university-fields",
          className: "form-row audience-context",
          style: { display: "none" }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "audience-guidance" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0633\u064A\u0638\u0647\u0631 \u0627\u0644\u0643\u0648\u0631\u0633 \u0644\u0643\u0644 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u064A\u064A\u0646\u060C \u0628\u062F\u0648\u0646 \u062A\u062D\u062F\u064A\u062F \u062C\u0627\u0645\u0639\u0629 \u0628\u0639\u064A\u0646\u0647\u0627.")))
      ), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "ac-professional-fields",
          className: "form-row audience-context",
          style: { display: "none" }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "audience-guidance" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-building-community" }), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u062E\u062A\u0631 \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0633\u062C\u0644\u0629 \u0623\u062F\u0646\u0627\u0647\u061B \u0627\u0633\u0645\u0647\u0627 \u064A\u064F\u0636\u0627\u0641 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B\u060C \u0648\u0627\u0644\u0643\u0648\u0631\u0633 \u0645\u062A\u0627\u062D \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u064A\u064A\u0646."))),
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0645\u062C\u0627\u0644 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            name: "specialty",
            id: "ac-specialty",
            type: "text",
            placeholder: "\u0645\u062B\u0627\u0644: \u0645\u0647\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u0639\u0645\u0627\u0644"
          }
        ))
      ), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0645\u062F\u0631\u0633 / \u0627\u0644\u0645\u062D\u0627\u0636\u0631 / \u0627\u0644\u0634\u0631\u0643\u0629 \u0627\u0644\u0645\u0633\u0624\u0648\u0644\u0629 *"), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          name: "teacherId",
          id: "ac-teacher-select",
          required: true,
          disabled: true,
          onChange: function(event) {
            const result = function(event2) {
              onAdminCourseTeacherChange(this);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0627\u062E\u062A\u0631 \u0646\u0648\u0639 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0623\u0648\u0644\u0627\u064B")
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0633\u0639\u0631 \u0627\u0644\u0643\u0648\u0631\u0633 (\u062C\u0646\u064A\u0647)"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "number",
          name: "price",
          id: "ac-price",
          placeholder: "\u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0644\u0643\u0648\u0631\u0633 \u0627\u0644\u0645\u0641\u062A\u0648\u062D",
          min: "0"
        }
      ), /* @__PURE__ */ import_react.default.createElement(
        "small",
        {
          style: {
            display: "block",
            marginTop: "6px",
            color: "var(--txt3)"
          }
        },
        "\u0627\u062A\u0631\u0643 \u0627\u0644\u0633\u0639\u0631 \u0641\u0627\u0631\u063A\u064B\u0627 \u0644\u0641\u062A\u062D \u0627\u0644\u0643\u0648\u0631\u0633 \u0644\u0644\u062C\u0645\u064A\u0639\u060C \u0648\u0627\u062E\u062A\u0631 \xAB\u0628\u0643\u0648\u062F (0)\xBB \u0641\u0642\u0637 \u0625\u0630\u0627 \u0623\u0631\u062F\u062A \u062A\u0641\u0639\u064A\u0644\u064B\u0627 \u0628\u0643\u0648\u062F."
      ), /* @__PURE__ */ import_react.default.createElement("div", { className: "price-preset-group" }, /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "price-preset-btn",
          onClick: function(event) {
            const result = function(event2) {
              document.getElementById("ac-price").value = "";
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        "\u0645\u062C\u0627\u0646\u064A"
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "price-preset-btn",
          onClick: function(event) {
            const result = function(event2) {
              document.getElementById("ac-price").value = "0";
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        "\u0628\u0643\u0648\u062F (0)"
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "price-preset-btn",
          onClick: function(event) {
            const result = function(event2) {
              document.getElementById("ac-price").value = "100";
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        "100 \u062C"
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "price-preset-btn",
          onClick: function(event) {
            const result = function(event2) {
              document.getElementById("ac-price").value = "150";
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        "150 \u062C"
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "price-preset-btn",
          onClick: function(event) {
            const result = function(event2) {
              document.getElementById("ac-price").value = "200";
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        "200 \u062C"
      )))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0648\u0635\u0641 \u0627\u0644\u0643\u0648\u0631\u0633 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement(
        "textarea",
        {
          name: "description",
          id: "ac-desc",
          rows: "3",
          placeholder: "\u0627\u0643\u062A\u0628 \u0648\u0635\u0641\u0627\u064B \u0645\u062E\u062A\u0635\u0631\u0627\u064B \u0639\u0646 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0643\u0648\u0631\u0633 \u0648\u0645\u0627 \u0633\u064A\u062A\u0639\u0644\u0645\u0647 \u0627\u0644\u0637\u0627\u0644\u0628...",
          style: {
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid var(--border2)",
            background: "var(--bg3)",
            color: "var(--txt)",
            fontFamily: "inherit",
            fontSize: "13px",
            resize: "vertical"
          }
        }
      )))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title-left" }, /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "av-card-icon",
          style: { color: "var(--teal)" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-photo" })
      ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0635\u0648\u0631\u0629 \u0627\u0644\u063A\u0644\u0627\u0641"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sub" }, "\u0635\u0648\u0631\u0629 \u0645\u0645\u064A\u0632\u0629 \u062A\u0638\u0647\u0631 \u0639\u0644\u0649 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0643\u0648\u0631\u0633")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field full" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u063A\u0644\u0627\u0641 *"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "file",
          name: "image",
          id: "ac-image",
          accept: "image/*",
          onChange: function(event) {
            const result = function(event2) {
              previewCourseImage(this);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          required: true
        }
      ), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "ac-image-preview",
          style: { marginTop: "12px", display: "none" }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "img",
          {
            id: "ac-preview-img",
            src: "",
            alt: "\u0645\u0639\u0627\u064A\u0646\u0629",
            style: {
              width: "100%",
              maxHeight: "180px",
              objectFit: "cover",
              borderRadius: "12px",
              border: "1px solid var(--border2)"
            }
          }
        )
      ))))
    ), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "av-form-column av-form-column-side",
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "24px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card", id: "ac-school-grades-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "av-card-title-left" }, /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "av-card-icon",
          style: { color: "var(--gold)" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" })
      ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h4", null, "\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sub" }, "\u062D\u062F\u062F \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062A\u064A \u064A\u0633\u062A\u0647\u062F\u0641\u0647\u0627 \u0627\u0644\u0643\u0648\u0631\u0633")))), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "grades-grid",
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "grades",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u0623\u0648\u0644 \u0625\u0639\u062F\u0627\u062F\u064A\n                                            "
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "grades",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u062B\u0627\u0646\u064A \u0625\u0639\u062F\u0627\u062F\u064A\n                                            "
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "grades",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u062B\u0627\u0644\u062B \u0625\u0639\u062F\u0627\u062F\u064A\n                                            "
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "grades",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u0623\u0648\u0644 \u062B\u0627\u0646\u0648\u064A\n                                            "
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "grades",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u062B\u0627\u0646\u064A \u062B\u0627\u0646\u0648\u064A\n                                            "
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "grades",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u062B\u0627\u0644\u062B \u062B\u0627\u0646\u0648\u064A\n                                            "
        )
      )),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "av-card",
          style: {
            background: "rgba(26,107,219,0.06)",
            borderColor: "rgba(26,107,219,0.2)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              fontSize: "13px",
              color: "var(--txt2)",
              lineHeight: "1.7"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "p",
            {
              style: {
                fontWeight: "700",
                color: "var(--txt)",
                marginBottom: "8px"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "i",
              {
                className: "ti ti-info-circle",
                style: { color: "#1a6bdb" }
              }
            ),
            " \u0645\u0644\u0627\u062D\u0638\u0629:"
          ),
          /* @__PURE__ */ import_react.default.createElement("p", null, "\u0628\u0639\u062F \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0643\u0648\u0631\u0633\u060C \u064A\u0645\u0643\u0646\u0643 \u0631\u0628\u0637 \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0628\u0647 \u0645\u0646 \u0642\u0633\u0645 ", /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0627\u0644\u062A\u062D\u0643\u0645 \u0628\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A"), ' \u0639\u0646 \u0637\u0631\u064A\u0642 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0643\u0648\u0631\u0633 \u0641\u064A \u062D\u0642\u0644 "\u0627\u0644\u0643\u0648\u0631\u0633 \u0627\u0644\u062A\u0627\u0628\u0639 \u0644\u0647".')
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          className: "grade-pill",
          style: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 12px",
            border: "1px solid rgba(230,57,70,0.35)",
            borderRadius: "8px",
            cursor: "pointer"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", id: "ac-hidden" }),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
        " \u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0643\u0648\u0631\u0633 \u0639\u0646 \u0627\u0644\u0637\u0644\u0627\u0628 (\u0645\u0624\u0642\u062A\u0627\u064B)\n                                    "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "ac-form-actions",
          style: { display: "flex", gap: "12px" }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "submit",
            className: "edge-button edge-button--primary btn-primary",
            style: {
              flex: "1",
              padding: "13px",
              fontSize: "15px",
              fontWeight: "800",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-plus" }),
          " \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0643\u0648\u0631\u0633\n                                        "
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "reset",
            className: "edge-button edge-button--secondary btn-ghost",
            style: { padding: "13px 18px", cursor: "pointer" }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
          " \u0645\u0633\u062D\n                                        "
        )
      )
    ))
  ))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-manage-courses", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("p", { id: "manage-courses-count-label" }, "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644...")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "topbar-btn",
      onClick: function(event) {
        const result = function(event2) {
          loadAdminCourses();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
    " \u062A\u062D\u062F\u064A\u062B\n                            "
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "table-toolbar",
      style: {
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        padding: "12px 22px",
        borderBottom: "1px solid var(--border)"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "search-wrapper" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-search" }), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        className: "search-input",
        id: "courses-search-input",
        placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0643\u0648\u0631\u0633...",
        onInput: function(event) {
          const result = function(event2) {
            filterAdminCourses(this.value);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    )),
    /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        className: "filter-select",
        id: "courses-filter-teacher",
        onChange: function(event) {
          const result = function(event2) {
            filterAdminCourses();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646")
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-wrapper" }, /* @__PURE__ */ import_react.default.createElement("table", null, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0643\u0648\u0631\u0633"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0645\u0639\u0644\u0645"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0633\u0639\u0631"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0635\u0641\u0648\u0641"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062D\u0627\u0644\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0625\u062C\u0631\u0627\u0621\u0627\u062A"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "manage-courses-table-body" }, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement(
    "td",
    {
      colSpan: "7",
      style: {
        textAlign: "center",
        padding: "40px",
        color: "var(--txt3)"
      }
    },
    "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."
  ))))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-bg", id: "editCourseModal" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "modal-box",
      style: { maxWidth: "860px", width: "95%", textAlign: "right" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
          borderBottom: "1px solid var(--border2)",
          paddingBottom: "12px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
        "h3",
        {
          style: {
            margin: "0",
            fontSize: "1.2rem",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "i",
          {
            className: "ti ti-books",
            style: { color: "var(--accent)" }
          }
        ),
        /* @__PURE__ */ import_react.default.createElement("span", null, "\u0625\u062F\u0627\u0631\u0629 \u0648\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0643\u0648\u0631\u0633:"),
        /* @__PURE__ */ import_react.default.createElement(
          "span",
          {
            id: "edit-course-modal-title-header",
            style: { color: "var(--teal)", fontWeight: "800" }
          }
        )
      ), /* @__PURE__ */ import_react.default.createElement(
        "p",
        {
          style: {
            fontSize: "11px",
            color: "var(--txt3)",
            margin: "4px 0 0"
          }
        },
        "\u0627\u0633\u062A\u0639\u0631\u0636 \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0648\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0643\u0648\u0631\u0633\u060C \u0623\u0636\u0641 \u0623\u0648 \u0627\u0641\u0635\u0644 \u0645\u062D\u0627\u0636\u0631\u0627\u062A\u060C \u0648\u0639\u062F\u0651\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0643\u0648\u0631\u0633 \u0628\u0633\u0647\u0648\u0644\u0629"
      )),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          onClick: function(event) {
            const result = function(event2) {
              closeEditCourseModal();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            background: "none",
            border: "none",
            color: "var(--txt2)",
            cursor: "pointer",
            fontSize: "1.3rem"
          }
        },
        "\u2715"
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          gap: "10px",
          borderBottom: "1px solid var(--border2)",
          marginBottom: "16px",
          paddingBottom: "6px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          id: "course-tab-btn-videos",
          className: "course-modal-tab-btn active",
          onClick: function(event) {
            const result = function(event2) {
              switchCourseModalTab("videos");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            background: "rgba(46,196,182,0.15)",
            color: "var(--teal)",
            border: "1px solid rgba(46,196,182,0.3)",
            padding: "8px 18px",
            borderRadius: "8px",
            fontFamily: "inherit",
            fontWeight: "700",
            fontSize: "13px",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video" }),
        " \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0648\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0643\u0648\u0631\u0633 (",
        /* @__PURE__ */ import_react.default.createElement("span", { id: "edit-course-videos-badge" }, "0"),
        ")\n                            "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          id: "course-tab-btn-details",
          className: "course-modal-tab-btn",
          onClick: function(event) {
            const result = function(event2) {
              switchCourseModalTab("details");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            background: "transparent",
            color: "var(--txt2)",
            border: "1px solid transparent",
            padding: "8px 18px",
            borderRadius: "8px",
            fontFamily: "inherit",
            fontWeight: "700",
            fontSize: "13px",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-settings" }),
        " \u0628\u064A\u0627\u0646\u0627\u062A \u0648\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0643\u0648\u0631\u0633\n                            "
      )
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { id: "course-tab-content-videos" }, /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          background: "var(--bg3)",
          border: "1px solid var(--border2)",
          borderRadius: "10px",
          padding: "12px 16px",
          marginBottom: "14px",
          display: "flex",
          gap: "10px",
          alignItems: "center",
          flexWrap: "wrap"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            fontSize: "12px",
            fontWeight: "700",
            color: "var(--txt)",
            margin: "0",
            display: "flex",
            alignItems: "center",
            gap: "6px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "i",
          {
            className: "ti ti-circle-plus",
            style: { color: "var(--teal)", fontSize: "1.1rem" }
          }
        ),
        " \u0636\u0645 \u0645\u062D\u0627\u0636\u0631\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0643\u0648\u0631\u0633:\n                                "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          id: "link-video-to-course-select",
          style: {
            flex: "1",
            minWidth: "240px",
            padding: "8px 12px",
            borderRadius: "8px",
            border: "1px solid var(--border2)",
            background: "var(--bg2)",
            color: "var(--txt)",
            fontFamily: "inherit",
            fontSize: "12px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0645\u062D\u0627\u0636\u0631\u0629 \u0644\u0636\u0645\u0647\u0627 \u0644\u0647\u0630\u0627 \u0627\u0644\u0643\u0648\u0631\u0633 --")
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          onClick: function(event) {
            const result = function(event2) {
              handleLinkVideoToCourse();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          className: "topbar-btn",
          style: {
            background: "var(--teal)",
            color: "#fff",
            fontWeight: "700",
            border: "none",
            padding: "8px 16px",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-link" }),
        " \u0636\u0645 \u0644\u0644\u0643\u0648\u0631\u0633\n                                "
      )
    ), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        id: "edit-course-videos-container",
        style: { maxHeight: "380px", overflowY: "auto" }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            textAlign: "center",
            padding: "30px",
            color: "var(--txt3)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "i",
          {
            className: "ti ti-loader ti-spin",
            style: {
              fontSize: "2rem",
              display: "block",
              marginBottom: "8px"
            }
          }
        ),
        "\n                                    \u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0627\u0644\u0643\u0648\u0631\u0633...\n                                "
      )
    )),
    /* @__PURE__ */ import_react.default.createElement("div", { id: "course-tab-content-details", style: { display: "none" } }, /* @__PURE__ */ import_react.default.createElement(
      "form",
      {
        onSubmit: function(event) {
          const result = function(event2) {
            handleSaveEditCourse(event2);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("input", { type: "hidden", id: "edit-course-id" }),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "form-row",
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "14px",
            marginBottom: "14px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u0648\u0631\u0633 *"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            id: "edit-course-title",
            required: true
          }
        )),
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0633\u0639\u0631 (\u062C\u0646\u064A\u0647 - 0 \u062A\u0639\u0646\u064A \u0645\u062C\u0627\u0646\u064A)"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "number",
            id: "edit-course-price",
            min: "0",
            placeholder: "0"
          }
        ))
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "form-row",
          style: {
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "14px",
            marginBottom: "14px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0645\u0639\u0644\u0645 \u0627\u0644\u0645\u0633\u0624\u0648\u0644"), /* @__PURE__ */ import_react.default.createElement("select", { id: "edit-course-teacher-select" }, /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0645\u0639\u0644\u0645\u0627\u064B --")))
      ),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field", style: { marginBottom: "14px" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0648\u0635\u0641 \u0627\u0644\u0643\u0648\u0631\u0633"), /* @__PURE__ */ import_react.default.createElement(
        "textarea",
        {
          id: "edit-course-desc",
          rows: "3",
          style: {
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid var(--border2)",
            background: "var(--bg3)",
            color: "var(--txt)",
            fontFamily: "inherit",
            fontSize: "13px",
            resize: "vertical"
          }
        }
      )),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field", style: { marginBottom: "14px" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0635\u0648\u0631\u0629 \u0627\u0644\u063A\u0644\u0627\u0641 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A - \u0627\u062A\u0631\u0643\u0647 \u0644\u0644\u0625\u0628\u0642\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u062D\u0627\u0644\u064A\u0629)"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "file",
          id: "edit-course-image",
          accept: "image/*"
        }
      )),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "form-field",
          style: {
            marginBottom: "20px",
            display: "flex",
            alignItems: "center"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              height: "fit-content",
              padding: "10px 14px",
              margin: "0"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", id: "edit-course-hidden" }),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0643\u0648\u0631\u0633 \u0639\u0646 \u0627\u0644\u0637\u0644\u0627\u0628\n                                    "
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            gap: "10px",
            justifyContent: "flex-end"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "submit",
            className: "edge-button edge-button--primary btn-primary",
            style: { padding: "10px 24px", fontWeight: "700" }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-check" }),
          " \u062D\u0641\u0638 \u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0627\u0644\u0643\u0648\u0631\u0633"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "edge-button edge-button--secondary btn-ghost",
            onClick: function(event) {
              const result = function(event2) {
                closeEditCourseModal();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          "\u0625\u063A\u0644\u0627\u0642"
        )
      )
    ))
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-bg", id: "editVideoModal" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "modal-box edit-video-dialog",
      style: {
        maxWidth: "780px",
        textAlign: "right",
        padding: "0",
        overflow: "hidden"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 24px",
          background: "linear-gradient(135deg,#172a4d,#202d51)",
          borderBottom: "1px solid var(--border2)"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", { style: { margin: "0" } }, "\u{1F4DD} \u062A\u0639\u062F\u064A\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629"), /* @__PURE__ */ import_react.default.createElement(
        "p",
        {
          style: {
            margin: "5px 0 0",
            color: "#b9c7e5",
            fontSize: "12px"
          }
        },
        "\u0639\u062F\u0651\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u062B\u0645 \u0627\u062D\u0641\u0638 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A"
      )),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          onClick: function(event) {
            const result = function(event2) {
              closeEditModal();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            background: "rgba(255,255,255,.1)",
            border: "1px solid rgba(255,255,255,.18)",
            width: "34px",
            height: "34px",
            borderRadius: "9px",
            color: "#fff",
            cursor: "pointer",
            fontSize: "1.2rem"
          }
        },
        "\u2715"
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "form",
      {
        onSubmit: function(event) {
          const result = function(event2) {
            handleSaveEditVideo(event2);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: {
          padding: "22px 24px",
          maxHeight: "72vh",
          overflowY: "auto"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("input", { type: "hidden", id: "edit-video-id" }),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "edit-section-title" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-file-text" }), " \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field", style: { marginBottom: "15px" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 *"), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", id: "edit-video-title", required: true })),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "edit-video-grid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0633\u0639\u0631 (\u062C\u0646\u064A\u0647) *"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "number",
          id: "edit-video-price",
          required: true,
          min: "0"
        }
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u064A\u064F\u0641\u062A\u062D \u0628\u0639\u062F \u0643\u0645 \u064A\u0648\u0645 \u0645\u0646 \u0634\u0631\u0627\u0621 \u0627\u0644\u0643\u0648\u0631\u0633\u061F"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "number",
          id: "edit-video-release-days",
          placeholder: "0",
          min: "0",
          defaultValue: "0"
        }
      ))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field", style: { marginTop: "15px" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0643\u0648\u0631\u0633 \u0627\u0644\u062A\u0627\u0628\u0639 \u0644\u0647 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement("select", { id: "edit-video-course-select" }, /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0628\u062F\u0648\u0646 \u0643\u0648\u0631\u0633 (\u0645\u062D\u0627\u0636\u0631\u0629 \u0645\u0646\u0641\u0631\u062F\u0629) --"))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "edit-section-title" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-player-play" }), " \u0631\u0648\u0627\u0628\u0637 \u0648\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629"),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field", style: { marginBottom: "15px" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0631\u0627\u0628\u0637 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062E\u0627\u0631\u062C\u064A"), /* @__PURE__ */ import_react.default.createElement("input", { type: "text", id: "edit-video-link" })),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field", style: { marginBottom: "20px" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0631\u0627\u0628\u0637 \u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          id: "edit-video-exam-link",
          placeholder: "\u0645\u062B\u0627\u0644: \u0631\u0627\u0628\u0637 Google Form \u0623\u0648 Quiz"
        }
      )),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "edit-section-title" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-device-gamepad" }), " \u0623\u0633\u0626\u0644\u0629 \u062A\u062D\u062F\u064A Play & Study"),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            marginBottom: "16px",
            padding: "14px",
            border: "1px solid var(--border2)",
            borderRadius: "12px",
            background: "var(--bg3)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "p",
          {
            style: {
              margin: "0 0 12px",
              color: "var(--txt2)",
              fontSize: "12px",
              lineHeight: "1.8"
            }
          },
          "\n                                    \u0627\u0631\u0641\u0639 \u0623\u0633\u0626\u0644\u0629 \u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629. \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0645\u0644\u0641 PDF \u0646\u0635\u064A\u0627\u064B \u0648\u0641\u064A\u0647 5 \u0623\u0633\u0626\u0644\u0629 \u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0646 \u0645\u062A\u0639\u062F\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0645\u0639 \u0633\u0637\u0631 \xAB\u0627\u0644\u0625\u062C\u0627\u0628\u0629: \u0628\xBB \u0644\u0643\u0644 \u0633\u0624\u0627\u0644\u060C \u0623\u0648 \u0627\u0631\u0641\u0639 \u0645\u0644\u0641 \u0625\u062C\u0627\u0628\u0627\u062A \u0645\u0646\u0641\u0635\u0644\u0627\u064B \u0628\u0646\u0641\u0633 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0623\u0633\u0626\u0644\u0629. \u0645\u0634 \u0647\u064A\u062A\u0639\u0631\u0636 \u0644\u0644\u0637\u0644\u0627\u0628 \u063A\u064A\u0631 \u0646\u0635 \u0627\u0644\u0633\u0624\u0627\u0644 \u0648\u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A.\n                                "
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "details",
          {
            style: {
              marginBottom: "12px",
              color: "var(--txt3)",
              fontSize: "11px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("summary", { style: { cursor: "pointer", fontWeight: "800" } }, "\u0634\u0648\u0641 \u0645\u062B\u0627\u0644 \u062A\u0646\u0633\u064A\u0642 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u062F\u0639\u0648\u0645"),
          /* @__PURE__ */ import_react.default.createElement(
            "pre",
            {
              style: {
                whiteSpace: "pre-wrap",
                direction: "rtl",
                fontFamily: "inherit",
                background: "var(--bg2)",
                border: "1px solid var(--border2)",
                borderRadius: "8px",
                padding: "10px",
                lineHeight: "1.7"
              }
            },
            "1. \u0645\u0627 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629\u061F\n\u0623) \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0623\u0648\u0644\n\u0628) \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062B\u0627\u0646\u064A\n\u062C) \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062B\u0627\u0644\u062B\n\u062F) \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0631\u0627\u0628\u0639\n\u0627\u0644\u0625\u062C\u0627\u0628\u0629: \u0628"
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            className: "edit-video-grid",
            style: { marginBottom: "12px" }
          },
          /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0645\u0644\u0641 \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 (PDF)"), /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "file",
              id: "edit-video-quiz-questions-pdf",
              accept: "application/pdf,.pdf"
            }
          )),
          /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0645\u0641\u062A\u0627\u062D \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A PDF)"), /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "file",
              id: "edit-video-quiz-answers-pdf",
              accept: "application/pdf,.pdf"
            }
          ))
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "10px",
              flexWrap: "wrap"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "small",
            {
              id: "edit-video-quiz-status",
              style: { color: "var(--txt3)" }
            },
            "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629..."
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                display: "flex",
                gap: "8px",
                flexWrap: "wrap"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "button",
              {
                type: "button",
                id: "edit-video-quiz-delete",
                onClick: function(event) {
                  const result = function(event2) {
                    deletePlayStudyQuestions();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                },
                className: "edge-button edge-button--secondary btn-ghost",
                style: { display: "none" }
              },
              "\u062D\u0630\u0641 \u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "button",
              {
                type: "button",
                id: "edit-video-quiz-upload",
                onClick: function(event) {
                  const result = function(event2) {
                    uploadPlayStudyQuestions();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                },
                className: "edge-button edge-button--primary btn-primary"
              },
              /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-upload" }),
              " \u0631\u0641\u0639 \u0648\u0631\u0628\u0637 \u0627\u0644\u0623\u0633\u0626\u0644\u0629"
            )
          )
        )
      ),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "edit-section-title" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-calendar-event" }), " \u0627\u0644\u0625\u062A\u0627\u062D\u0629 \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field", style: { marginBottom: "15px" } }, /* @__PURE__ */ import_react.default.createElement("label", { style: { color: "var(--accent)", fontWeight: "700" } }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-lock" }), " \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0642\u0628\u0644\u064A \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0644\u0641\u062A\u062D \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 (50% \u0643\u062D\u062F \u0623\u062F\u0646\u0649)"), /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          id: "edit-video-required-exam",
          style: {
            background: "var(--bg2)",
            borderColor: "var(--accent)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0628\u062F\u0648\u0646 \u0627\u0645\u062A\u062D\u0627\u0646 \u0642\u0628\u0644\u064A (\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u062A\u0641\u062A\u062D \u0645\u0628\u0627\u0634\u0631\u0629) --")
      )),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "edit-video-grid",
          style: { marginBottom: "15px" }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u062A\u0627\u0631\u064A\u062E \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636"), /* @__PURE__ */ import_react.default.createElement("input", { type: "datetime-local", id: "edit-video-start-date" })),
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u062A\u0627\u0631\u064A\u062E \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0639\u0631\u0636"), /* @__PURE__ */ import_react.default.createElement("input", { type: "datetime-local", id: "edit-video-end-date" }))
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "form-field",
          style: {
            marginBottom: "20px",
            display: "flex",
            alignItems: "center"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              height: "fit-content",
              padding: "10px 14px",
              margin: "0"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", id: "edit-video-hidden" }),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0639\u0646 \u0627\u0644\u0637\u0644\u0627\u0628\n                                "
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            gap: "10px",
            justifyContent: "flex-end",
            borderTop: "1px solid var(--border)",
            paddingTop: "18px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "submit",
            className: "edge-button edge-button--primary btn-primary"
          },
          "\u062D\u0641\u0638 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "edge-button edge-button--secondary btn-ghost",
            onClick: function(event) {
              const result = function(event2) {
                closeEditModal();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          "\u0625\u0644\u063A\u0627\u0621"
        )
      )
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-bg", id: "editTeacherModal" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-box", style: { textAlign: "right" } }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "edit-teacher-header",
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "30px",
        borderBottom: "1px solid var(--border2)",
        paddingBottom: "20px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "edit-teacher-header-content",
        style: {
          display: "flex",
          alignItems: "center",
          gap: "16px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          className: "edit-teacher-back",
          type: "button",
          onClick: function(event) {
            const result = function(event2) {
              closeEditTeacherModal();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            background: "var(--bg3)",
            border: "1px solid var(--border2)",
            color: "var(--txt)",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontFamily: "inherit",
            fontWeight: "700",
            transition: "background 0.2s"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "i",
          {
            className: "ti ti-arrow-right",
            style: { fontSize: "1.15rem" }
          }
        ),
        " \u0631\u062C\u0648\u0639 \u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645\n                    "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "h2",
        {
          className: "edit-teacher-heading",
          id: "editTeacherModalTitle",
          style: {
            margin: "0",
            fontSize: "1.6rem",
            fontWeight: "800",
            color: "var(--accent)"
          }
        },
        "\u{1F4DD} \u062A\u0639\u062F\u064A\u0644 \u0645\u0644\u0641 \u0627\u0644\u0645\u062F\u0631\u0633"
      )
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "form",
    {
      onSubmit: function(event) {
        const result = function(event2) {
          handleSaveEditTeacher(event2);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("input", { type: "hidden", id: "edit-teacher-id" }),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "edit-teacher-grid",
        style: {
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          marginBottom: "24px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            fontWeight: "700",
            color: "var(--txt2)",
            marginBottom: "8px",
            display: "block"
          }
        },
        "\u0627\u0633\u0645 \u0627\u0644\u0645\u0639\u0644\u0645 *"
      ), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          id: "edit-teacher-name",
          required: true,
          style: {
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid var(--border2)",
            background: "var(--bg3)",
            color: "var(--txt)"
          }
        }
      )),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            fontWeight: "700",
            color: "var(--txt2)",
            marginBottom: "8px",
            display: "block"
          }
        },
        "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 *"
      ), /* @__PURE__ */ import_react.default.createElement("div", { id: "editTeacherSchoolSubjects" }, /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "grades-grid edit-teacher-subjects",
          id: "edit-teacher-subjects-pills",
          style: {
            gridTemplateColumns: "repeat(2, minmax(130px, 1fr))"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0639\u0644\u0648\u0645"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0639\u0644\u0648\u0645"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0641\u064A\u0632\u064A\u0627\u0621"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0641\u064A\u0632\u064A\u0627\u0621"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0643\u064A\u0645\u064A\u0627\u0621"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0643\u064A\u0645\u064A\u0627\u0621"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0623\u062D\u064A\u0627\u0621"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0623\u062D\u064A\u0627\u0621"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u062C\u064A\u0648\u0644\u0648\u062C\u064A\u0627"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u062C\u064A\u0648\u0644\u0648\u062C\u064A\u0627"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u062A\u0627\u0631\u064A\u062E"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u062C\u063A\u0631\u0627\u0641\u064A\u0627"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u062C\u063A\u0631\u0627\u0641\u064A\u0627"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0641\u0644\u0633\u0641\u0629 \u0648\u0627\u0644\u0645\u0646\u0637\u0642"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0641\u0644\u0633\u0641\u0629 \u0648\u0627\u0644\u0645\u0646\u0637\u0642"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0639\u0644\u0645 \u0627\u0644\u0646\u0641\u0633 \u0648\u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0639\u0644\u0645 \u0627\u0644\u0646\u0641\u0633 \u0648\u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629"),
        /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "checkbox",
            name: "edit-teacher-subject-check",
            defaultValue: "\u0627\u0644\u0628\u0631\u0645\u062C\u0629"
          }
        ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), " \u0627\u0644\u0628\u0631\u0645\u062C\u0629")
      )), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "editTeacherProviderSubject",
          style: { display: "none" }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            id: "edit-teacher-custom-subject",
            maxLength: "140",
            placeholder: "\u0645\u062B\u0627\u0644: \u0627\u0644\u0645\u062D\u0627\u0633\u0628\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629\u060C \u0647\u0646\u062F\u0633\u0629 \u0627\u0644\u0628\u0631\u0645\u062C\u064A\u0627\u062A",
            style: {
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid var(--border2)",
              background: "var(--bg3)",
              color: "var(--txt)"
            }
          }
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "small",
          {
            style: {
              display: "block",
              marginTop: "6px",
              color: "var(--txt3)"
            }
          },
          "\u0627\u0643\u062A\u0628 \u0627\u0644\u062A\u062E\u0635\u0635 \u0627\u0644\u062C\u0627\u0645\u0639\u064A \u0623\u0648 \u0645\u062C\u0627\u0644 \u0627\u0644\u0634\u0631\u0643\u0629 \u0643\u0645\u0627 \u0633\u064A\u0638\u0647\u0631 \u0644\u0644\u0637\u0644\u0627\u0628."
        )
      ))
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "edit-teacher-grid",
        style: {
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          marginBottom: "24px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            fontWeight: "700",
            color: "var(--txt2)",
            marginBottom: "8px",
            display: "block"
          }
        },
        "\u0646\u0628\u0630\u0629 \u062A\u0639\u0631\u064A\u0641\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"
      ), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          id: "edit-teacher-bio",
          style: {
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid var(--border2)",
            background: "var(--bg3)",
            color: "var(--txt)"
          }
        }
      )),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            fontWeight: "700",
            color: "var(--txt2)",
            marginBottom: "8px",
            display: "block"
          }
        },
        "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0634\u062E\u0635\u064A\u0629 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"
      ), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "file",
          id: "edit-teacher-image",
          accept: "image/*",
          onChange: function(event) {
            const result = function(event2) {
              previewEditTeacherImage(event2);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            width: "100%",
            padding: "9px",
            borderRadius: "8px",
            border: "1px solid var(--border2)",
            background: "var(--bg3)",
            color: "var(--txt)"
          }
        }
      ), /* @__PURE__ */ import_react.default.createElement(
        "img",
        {
          id: "editTeacherImagePreview",
          alt: "\u0645\u0639\u0627\u064A\u0646\u0629 \u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u062F\u0631\u0633",
          style: {
            display: "none",
            width: "92px",
            height: "92px",
            marginTop: "10px",
            objectFit: "cover",
            borderRadius: "12px",
            border: "1px solid var(--border2)"
          }
        }
      ))
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          marginBottom: "24px",
          padding: "18px",
          border: "1px solid rgba(6,214,160,.35)",
          borderRadius: "12px",
          background: "rgba(6,214,160,.05)"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            fontWeight: "800",
            color: "var(--teal)",
            marginBottom: "5px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user-shield" }),
        " \u062D\u0633\u0627\u0628 \u0645\u0642\u062F\u0645 \u0627\u0644\u062E\u062F\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629"
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            fontSize: "12px",
            color: "var(--txt2)",
            marginBottom: "14px"
          }
        },
        "\u062D\u0633\u0627\u0628 \u0645\u0633\u062A\u0642\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0648\u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\u060C \u0645\u0646\u0641\u0635\u0644 \u0639\u0646 \u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0633\u0627\u0639\u062F."
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "edit-teacher-account-grid",
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            style: {
              fontWeight: "700",
              color: "var(--txt2)",
              marginBottom: "8px",
              display: "block"
            }
          },
          "\u0631\u0642\u0645 \u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633"
        ), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "tel",
            id: "edit-teacher-account-phone",
            placeholder: "01xxxxxxxxx",
            style: {
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid var(--border2)",
              background: "var(--bg3)",
              color: "var(--txt)"
            }
          }
        )),
        /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            style: {
              fontWeight: "700",
              color: "var(--txt2)",
              marginBottom: "8px",
              display: "block"
            }
          },
          "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631"
        ), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "password",
            id: "edit-teacher-account-password",
            placeholder: "\u0627\u062A\u0631\u0643\u0647\u0627 \u0641\u0627\u0631\u063A\u0629 \u0644\u0644\u0625\u0628\u0642\u0627\u0621 \u0639\u0644\u064A\u0647\u0627",
            style: {
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid var(--border2)",
              background: "var(--bg3)",
              color: "var(--txt)"
            }
          }
        ))
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        id: "editTeacherCenterSchedule",
        style: {
          marginBottom: "30px",
          borderTop: "1px solid var(--border2)",
          paddingTop: "20px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "edit-teacher-schedule-header",
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            style: {
              fontWeight: "800",
              fontSize: "14px",
              color: "var(--accent)"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-calendar" }),
          " \u{1F4C5} \u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u062D\u0635\u0635 \u0628\u0627\u0644\u0633\u0646\u0627\u062A\u0631 \u0644\u0647\u0630\u0627 \u0627\u0644\u0645\u0639\u0644\u0645"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            onClick: function(event) {
              const result = function(event2) {
                addScheduleRow();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            className: "topbar-btn",
            style: {
              padding: "6px 14px",
              fontSize: "12px",
              background: "rgba(6, 214, 160, 0.15)",
              color: "var(--green)",
              border: "none",
              fontWeight: "700",
              borderRadius: "6px",
              cursor: "pointer"
            }
          },
          "\n                            \u2795 \u0625\u0636\u0627\u0641\u0629 \u0645\u064A\u0639\u0627\u062F \u062C\u062F\u064A\u062F \u0628\u0627\u0644\u0633\u0646\u062A\u0631\n                        "
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            maxHeight: "250px",
            overflowY: "auto",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            padding: "16px",
            background: "var(--bg3)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "schedule-rows-container",
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "10px"
            }
          }
        )
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        id: "editTeacherSchoolGrades",
        className: "form-field",
        style: { marginBottom: "30px" }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            fontWeight: "700",
            fontSize: "14px",
            color: "var(--txt2)",
            marginBottom: "12px",
            display: "block"
          }
        },
        "\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u062A\u064A \u064A\u062F\u0631\u0633 \u0644\u0647\u0627 \u0627\u0644\u0645\u0639\u0644\u0645 *"
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "grades-grid",
          id: "edit-teacher-grades-pills",
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "12px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "edit-teacher-grades-check",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u0623\u0648\u0644 \u0625\u0639\u062F\u0627\u062F\u064A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "edit-teacher-grades-check",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u062B\u0627\u0646\u064A \u0625\u0639\u062F\u0627\u062F\u064A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "edit-teacher-grades-check",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u062B\u0627\u0644\u062B \u0625\u0639\u062F\u0627\u062F\u064A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "edit-teacher-grades-check",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u0623\u0648\u0644 \u062B\u0627\u0646\u0648\u064A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "edit-teacher-grades-check",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u062B\u0627\u0646\u064A \u062B\u0627\u0646\u0648\u064A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            className: "grade-pill",
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px",
              border: "1px solid var(--border2)",
              borderRadius: "8px",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "checkbox",
              name: "edit-teacher-grades-check",
              defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
            }
          ),
          /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }),
          " \u062B\u0627\u0644\u062B \u062B\u0627\u0646\u0648\u064A"
        )
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "edit-teacher-actions",
        style: {
          display: "flex",
          gap: "12px",
          justifyContent: "flex-end",
          borderTop: "1px solid var(--border2)",
          paddingTop: "20px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "submit",
          className: "edge-button edge-button--primary btn-primary",
          style: {
            padding: "12px 30px",
            fontWeight: "700",
            fontSize: "14px",
            cursor: "pointer"
          }
        },
        "\u{1F4BE} \u062D\u0641\u0638 \u0643\u0627\u0641\u0629 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A"
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "edge-button edge-button--secondary btn-ghost",
          onClick: function(event) {
            const result = function(event2) {
              closeEditTeacherModal();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            padding: "12px 30px",
            fontWeight: "700",
            fontSize: "14px",
            cursor: "pointer"
          }
        },
        "\u0625\u0644\u063A\u0627\u0621"
      )
    )
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-bg", id: "videoWatchersModal" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "modal-box",
      style: { maxWidth: "600px", textAlign: "right" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
          borderBottom: "1px solid var(--border2)",
          paddingBottom: "10px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("h3", { style: { margin: "0" } }, "\u{1F4CA} \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u0634\u062A\u0631\u0643\u064A\u0646 \u0641\u064A \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629"),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          onClick: function(event) {
            const result = function(event2) {
              closeWatchersModal();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            background: "none",
            border: "none",
            color: "var(--txt2)",
            cursor: "pointer",
            fontSize: "1.2rem"
          }
        },
        "\u2715"
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          fontSize: "13px",
          color: "var(--txt2)",
          marginBottom: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629: ", /* @__PURE__ */ import_react.default.createElement(
        "strong",
        {
          id: "watcher-video-title",
          style: { color: "var(--accent)" }
        }
      )),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          onClick: function(event) {
            const result = function(event2) {
              exportWatchersCSV();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          className: "edge-button edge-button--primary btn-primary",
          style: {
            padding: "6px 14px",
            fontSize: "11px",
            cursor: "pointer"
          }
        },
        "\n                \u{1F4E5} \u062A\u0635\u062F\u064A\u0631 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 CSV\n            "
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "table-toolbar",
        style: {
          padding: "0",
          marginBottom: "12px",
          borderBottom: "none"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "search-wrapper", style: { width: "100%" } }, /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-search",
          style: {
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--txt3)"
          }
        }
      ), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          className: "search-input",
          id: "watcher-search-input",
          placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641...",
          onInput: function(event) {
            const result = function(event2) {
              filterWatchersTable();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: { paddingRight: "36px", width: "100%" }
        }
      ))
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          maxHeight: "300px",
          overflowY: "auto",
          border: "1px solid var(--border)",
          borderRadius: "10px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("table", { style: { minWidth: "100% !important" } }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "10px", fontSize: "11px" } }, "\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "10px", fontSize: "11px" } }, "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641"), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "10px", fontSize: "11px" } }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "10px", fontSize: "11px" } }, "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "video-watchers-table" }, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement(
        "td",
        {
          colSpan: "4",
          style: {
            textAlign: "center",
            padding: "20px",
            color: "var(--txt3)"
          }
        },
        "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."
      ))))
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-bg", id: "videoQuestionsModal" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "modal-box",
      style: { maxWidth: "800px", textAlign: "right" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
          borderBottom: "1px solid var(--border2)",
          paddingBottom: "10px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("h3", { style: { margin: "0" } }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-messages" }), " \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628 \u0644\u0644\u0645\u062D\u0627\u0636\u0631\u0629"),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          onClick: function(event) {
            const result = function(event2) {
              closeVideoQuestionsModal();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            background: "none",
            border: "none",
            color: "var(--txt2)",
            cursor: "pointer",
            fontSize: "1.2rem"
          }
        },
        "\u2715"
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          fontSize: "13px",
          color: "var(--txt2)",
          marginBottom: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629: ", /* @__PURE__ */ import_react.default.createElement(
        "strong",
        {
          id: "question-video-title",
          style: { color: "var(--accent)" }
        }
      )),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          onClick: function(event) {
            const result = function(event2) {
              fetchVideoQuestions(currentQuestionVideoId);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          className: "edge-button edge-button--primary btn-primary",
          style: {
            padding: "6px 14px",
            fontSize: "11px",
            cursor: "pointer"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
        " \u062A\u062D\u062F\u064A\u062B\n            "
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          maxHeight: "400px",
          overflowY: "auto",
          border: "1px solid var(--border)",
          borderRadius: "10px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("table", { style: { minWidth: "100% !important" } }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "10px", fontSize: "11px" } }, "\u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement(
        "th",
        {
          style: {
            padding: "10px",
            fontSize: "11px",
            width: "50%"
          }
        },
        "\u0627\u0644\u0633\u0624\u0627\u0644"
      ), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "10px", fontSize: "11px" } }, "\u0627\u0644\u0648\u0642\u062A"), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "10px", fontSize: "11px" } }, "\u0625\u062C\u0631\u0627\u0621\u0627\u062A"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "video-questions-modal-table" }, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement(
        "td",
        {
          colSpan: "4",
          style: {
            textAlign: "center",
            padding: "20px",
            color: "var(--txt3)"
          }
        },
        "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."
      ))))
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-add-exam", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-clipboard-plus" }), " \u0625\u0646\u0634\u0627\u0621 \u0627\u0645\u062A\u062D\u0627\u0646 \u062C\u062F\u064A\u062F"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0623\u0636\u0641 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u064B \u0645\u0639 \u0623\u0633\u0626\u0644\u0629 \u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u062A\u0639\u062F\u062F \u0623\u0648 \u0635\u062D \u0648\u062E\u0637\u0623")), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-body" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 *"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      id: "exam-title",
      placeholder: "\u0645\u062B\u0627\u0644: \u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0641\u064A\u0632\u064A\u0627\u0621 - \u0627\u0644\u0628\u0627\u0628 \u0627\u0644\u0623\u0648\u0644",
      required: true
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0648\u0635\u0641 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      id: "exam-desc",
      placeholder: "\u0648\u0635\u0641 \u0645\u062E\u062A\u0635\u0631 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0645\u0639\u0644\u0645 *"), /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      id: "exam-teacher-select",
      onChange: function(event) {
        const result = function(event2) {
          onExamTeacherChange();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0639\u0644\u0645 --")
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0645\u062F\u0629 (\u062F\u0642\u064A\u0642\u0629)"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "number",
      id: "exam-duration",
      defaultValue: "30",
      min: "5",
      max: "180"
    }
  ))), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "form-row",
      style: {
        marginTop: "15px",
        background: "rgba(22, 160, 133, 0.05)",
        padding: "15px",
        borderRadius: "8px",
        border: "1px dashed var(--teal)"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", { style: { color: "var(--teal)", fontWeight: "700" } }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrows-shuffle" }), " \u062A\u0641\u0639\u064A\u0644 \u0628\u0646\u0643 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0639\u0634\u0648\u0627\u0626\u064A"), /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        id: "exam-random-enable",
        onChange: function(event) {
          const result = function(event2) {
            document.getElementById(
              "exam-random-count-field"
            ).style.display = this.value === "true" ? "block" : "none";
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "false" }, "\u062A\u0639\u0637\u064A\u0644 (\u064A\u0638\u0647\u0631 \u0643\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0644\u0643\u0644 \u0627\u0644\u0637\u0644\u0627\u0628)"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "true" }, "\u062A\u0641\u0639\u064A\u0644 (\u064A\u0638\u0647\u0631 \u0639\u062F\u062F \u0639\u0634\u0648\u0627\u0626\u064A \u0645\u0646 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0644\u0643\u0644 \u0637\u0627\u0644\u0628)")
    )),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "form-field",
        id: "exam-random-count-field",
        style: { display: "none" }
      },
      /* @__PURE__ */ import_react.default.createElement("label", { style: { color: "var(--teal)", fontWeight: "700" } }, "\u0639\u062F\u062F \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0639\u0634\u0648\u0627\u0626\u064A\u0629 \u0627\u0644\u0645\u062E\u0635\u0635\u0629 \u0644\u0643\u0644 \u0637\u0627\u0644\u0628"),
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "number",
          id: "exam-random-count",
          defaultValue: "10",
          min: "1",
          max: "500"
        }
      )
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", { id: "exam-grades-label" }, "\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 *"), /* @__PURE__ */ import_react.default.createElement("div", { className: "grades-grid", id: "exam-grades-pills" }, /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "checkbox",
      name: "exam-grades-check",
      defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
    }
  ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), "1 \u0625\u0639\u062F\u0627\u062F\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "checkbox",
      name: "exam-grades-check",
      defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
    }
  ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), "2 \u0625\u0639\u062F\u0627\u062F\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "checkbox",
      name: "exam-grades-check",
      defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"
    }
  ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), "3 \u0625\u0639\u062F\u0627\u062F\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "checkbox",
      name: "exam-grades-check",
      defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
    }
  ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), "1 \u062B\u0627\u0646\u0648\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "checkbox",
      name: "exam-grades-check",
      defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
    }
  ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), "2 \u062B\u0627\u0646\u0648\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "checkbox",
      name: "exam-grades-check",
      defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
    }
  ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), "3 \u062B\u0627\u0646\u0648\u064A"), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-pill" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "checkbox",
      name: "exam-grades-check",
      defaultValue: "\u0637\u0627\u0644\u0628 \u062C\u0627\u0645\u0639\u064A"
    }
  ), /* @__PURE__ */ import_react.default.createElement("span", { className: "dot" }), "\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A"))), /* @__PURE__ */ import_react.default.createElement("div", { style: { marginTop: "20px" } }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "12px",
        flexWrap: "wrap",
        gap: "8px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("label", { style: { fontSize: "14px", fontWeight: "700" } }, "\u0627\u0644\u0623\u0633\u0626\u0644\u0629"),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          gap: "6px",
          flexWrap: "wrap"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "edge-button edge-button--secondary btn-ghost",
          onClick: function(event) {
            const result = function(event2) {
              addQuestion("mcq");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: { padding: "6px 12px", fontSize: "11px" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-list-check" }),
        " \u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u062A\u0639\u062F\u062F\n                                        "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "edge-button edge-button--secondary btn-ghost",
          onClick: function(event) {
            const result = function(event2) {
              addQuestion("truefalse");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: { padding: "6px 12px", fontSize: "11px" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-check-box" }),
        " \u0635\u062D / \u062E\u0637\u0623\n                                        "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "edge-button edge-button--secondary btn-ghost",
          onClick: function(event) {
            const result = function(event2) {
              addQuestion("essay");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: { padding: "6px 12px", fontSize: "11px" }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-message-2" }),
        " \u0633\u0624\u0627\u0644 \u0645\u0642\u0627\u0644\u064A\n                                        "
      )
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      style: {
        marginBottom: "15px",
        border: "1px dashed var(--border2)",
        padding: "15px",
        borderRadius: "12px",
        background: "rgba(0,0,0,0.2)"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "h4",
      {
        style: {
          marginBottom: "12px",
          fontSize: "14px",
          color: "var(--txt)"
        }
      },
      "\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0627\u0644\u0633\u0631\u064A\u0639 \u0644\u0644\u0623\u0633\u0626\u0644\u0629 (\u062A\u0648\u0644\u064A\u062F \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A):"
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          gap: "15px",
          marginBottom: "15px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            fontSize: "13px",
            color: "var(--txt)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "radio",
            name: "exam-import-mode",
            defaultValue: "text",
            defaultChecked: true,
            onChange: function(event) {
              const result = function(event2) {
                toggleExamImportMode(this.value);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          }
        ),
        " \u0625\u062F\u062E\u0627\u0644 \u0646\u0635 \u0645\u0628\u0627\u0634\u0631 (\u0623\u0633\u0631\u0639)\n                                        "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            fontSize: "13px",
            color: "var(--txt)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "radio",
            name: "exam-import-mode",
            defaultValue: "file",
            onChange: function(event) {
              const result = function(event2) {
                toggleExamImportMode(this.value);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          }
        ),
        " \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0645\u0646 \u0645\u0644\u0641 (PDF/Word)\n                                        "
      )
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { id: "exam-import-text-mode" }, /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "15px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            fontSize: "12px",
            color: "var(--txt2)",
            marginBottom: "5px",
            display: "block"
          }
        },
        "\u0646\u0635 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 *"
      ), /* @__PURE__ */ import_react.default.createElement(
        "textarea",
        {
          id: "exam-text-input",
          placeholder: "\u0627\u0646\u0633\u062E \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0644\u0635\u0642\u0647\u0627 \u0647\u0646\u0627...",
          style: {
            width: "100%",
            height: "120px",
            fontFamily: "inherit",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--bg2)",
            color: "var(--txt)",
            fontSize: "12px",
            resize: "none",
            outline: "none"
          }
        }
      )),
      /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            fontSize: "12px",
            color: "var(--txt2)",
            marginBottom: "5px",
            display: "block"
          }
        },
        "\u0646\u0635 \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"
      ), /* @__PURE__ */ import_react.default.createElement(
        "textarea",
        {
          id: "exam-answers-text-input",
          placeholder: "\u0627\u0646\u0633\u062E \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A \u0648\u0627\u0644\u0635\u0642\u0647\u0627 \u0647\u0646\u0627 \u0644\u062A\u0635\u062D\u064A\u062D\u0647\u0627 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B...",
          style: {
            width: "100%",
            height: "120px",
            fontFamily: "inherit",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--bg2)",
            color: "var(--txt)",
            fontSize: "12px",
            resize: "none",
            outline: "none"
          }
        }
      ))
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "edge-button edge-button--primary btn-primary",
        onClick: function(event) {
          const result = function(event2) {
            triggerSmartImportFromText();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: {
          marginTop: "10px",
          width: "100%",
          padding: "10px",
          background: "var(--blue)",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontWeight: "700",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "5px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-wand" }),
      " \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0648\u062A\u0648\u0644\u064A\u062F \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0645\u0646 \u0627\u0644\u0646\u0635\n                                        "
    )),
    /* @__PURE__ */ import_react.default.createElement("div", { id: "exam-import-file-mode", style: { display: "none" } }, /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "10px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "edge-button edge-button--primary btn-primary",
          onClick: function(event) {
            const result = function(event2) {
              document.getElementById("exam-file-input").click();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            padding: "8px 12px",
            fontSize: "12px",
            background: "var(--teal)",
            color: "white",
            border: "none",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            flex: "1",
            justifyContent: "center"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-file" }),
        " ",
        /* @__PURE__ */ import_react.default.createElement("span", { id: "exam-file-label" }, "\u0627\u062E\u062A\u0631 \u0645\u0644\u0641 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 *")
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "file",
          id: "exam-file-input",
          style: { display: "none" },
          accept: ".pdf,.docx",
          onChange: function(event) {
            const result = function(event2) {
              onExamFileSelected(event2);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "edge-button edge-button--primary btn-primary",
          onClick: function(event) {
            const result = function(event2) {
              document.getElementById("exam-answers-input").click();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            padding: "8px 12px",
            fontSize: "12px",
            background: "var(--gold)",
            color: "#000",
            border: "none",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            flex: "1",
            justifyContent: "center"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-key" }),
        " ",
        /* @__PURE__ */ import_react.default.createElement("span", { id: "exam-answers-label" }, "\u0627\u062E\u062A\u0631 \u0645\u0644\u0641 \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)")
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "file",
          id: "exam-answers-input",
          style: { display: "none" },
          accept: ".pdf,.docx",
          onChange: function(event) {
            const result = function(event2) {
              onAnswersFileSelected(event2);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        }
      )
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "edge-button edge-button--primary btn-primary",
        onClick: function(event) {
          const result = function(event2) {
            triggerSmartImport();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: {
          width: "100%",
          padding: "10px",
          background: "var(--blue)",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontWeight: "700",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "5px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-wand" }),
      " \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0648\u062A\u0648\u0644\u064A\u062F \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0644\u0641\n                                        "
    ))
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "exam-questions-container",
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        maxHeight: "400px",
        overflowY: "auto",
        padding: "5px",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        background: "rgba(0,0,0,0.1)"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "p",
      {
        style: {
          color: "var(--txt3)",
          fontSize: "13px",
          textAlign: "center",
          padding: "20px"
        }
      },
      '\n                                        \u0627\u0636\u063A\u0637 "\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u062A\u0639\u062F\u062F" \u0623\u0648 "\u0635\u062D / \u062E\u0637\u0623" \u0623\u0648 "\u0633\u0624\u0627\u0644 \u0645\u0642\u0627\u0644\u064A" \u0623\u0648 "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0645\u0646 \u0645\u0644\u0641" \u0644\u0644\u0628\u062F\u0621\n                                    '
    )
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      style: {
        marginTop: "16px",
        padding: "12px",
        background: "var(--bg3)",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("span", { style: { fontSize: "13px", color: "var(--txt2)" } }, "\u0639\u062F\u062F \u0627\u0644\u0623\u0633\u0626\u0644\u0629: ", /* @__PURE__ */ import_react.default.createElement("strong", { id: "exam-q-count" }, "0")),
    /* @__PURE__ */ import_react.default.createElement("span", { style: { fontSize: "13px", color: "var(--txt2)" } }, "\u0627\u0644\u062F\u0631\u062C\u0629 \u0627\u0644\u0643\u0644\u064A\u0629: ", /* @__PURE__ */ import_react.default.createElement("strong", { id: "exam-total-marks" }, "0"))
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-footer" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "edge-button edge-button--primary btn-primary",
      onClick: function(event) {
        const result = function(event2) {
          handleCreateExam();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-check" }),
    " \u062D\u0641\u0638 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\n                            "
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "edge-button edge-button--secondary btn-ghost",
      onClick: function(event) {
        const result = function(event2) {
          clearExamForm();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    "\u0645\u0633\u062D"
  )))), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-manage-exams", className: "section" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      style: {
        display: "flex",
        gap: "10px",
        marginBottom: "16px",
        borderBottom: "1px solid var(--border)",
        paddingBottom: "12px",
        flexWrap: "wrap"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        id: "tab-btn-exams-list",
        className: "edge-button edge-button--secondary edge-button--selected btn-ghost active",
        onClick: function(event) {
          const result = function(event2) {
            switchExamManageTab("list");
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontWeight: "700",
          padding: "9px 18px",
          fontSize: "13px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-clipboard-list" }),
      " \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0636\u0627\u0641\u0629\n                            ",
      /* @__PURE__ */ import_react.default.createElement(
        "span",
        {
          className: "badge",
          id: "exams-tab-badge",
          style: {
            background: "rgba(0,0,0,0.15)",
            color: "#000",
            padding: "2px 7px",
            borderRadius: "6px",
            fontSize: "11px",
            fontWeight: "800"
          }
        },
        "0"
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        id: "tab-btn-exams-results",
        className: "edge-button edge-button--secondary btn-ghost",
        onClick: function(event) {
          const result = function(event2) {
            switchExamManageTab("results");
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontWeight: "700",
          padding: "9px 18px",
          fontSize: "13px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chart-bar" }),
      " \u0644\u0648\u062D\u0629 \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\n                        "
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card", id: "card-exams-list" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-header" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0636\u0627\u0641\u0629"), /* @__PURE__ */ import_react.default.createElement("p", { id: "exams-count-label" }, "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644...")), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "topbar-btn",
      onClick: function(event) {
        const result = function(event2) {
          loadExamsAdmin();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
    " \u062A\u062D\u062F\u064A\u062B\n                            "
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "table-toolbar",
      style: {
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        padding: "12px 20px",
        borderBottom: "1px solid var(--border)"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "search-wrapper",
        style: { flex: "1", minWidth: "200px" }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-search",
          style: {
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--txt3)"
          }
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          className: "search-input",
          id: "admin-exams-search",
          placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0623\u0648 \u0627\u0644\u0645\u0627\u062F\u0629 \u0623\u0648 \u0627\u0644\u0645\u0639\u0644\u0645...",
          onInput: function(event) {
            const result = function(event2) {
              renderAdminExamsList();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: { paddingRight: "36px", width: "100%" }
        }
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        className: "filter-select",
        id: "admin-exams-grade-filter",
        onChange: function(event) {
          const result = function(event2) {
            renderAdminExamsList();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: { minWidth: "160px" }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0637\u0627\u0644\u0628 \u062C\u0627\u0645\u0639\u064A" }, "\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A")
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "admin-exams-list",
      style: {
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "12px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "p",
      {
        style: {
          color: "var(--txt3)",
          textAlign: "center",
          padding: "30px"
        }
      },
      "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."
    )
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "table-card",
      id: "exam-results-panel",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          position: "sticky",
          top: "0",
          zIndex: "25",
          background: "var(--bg2)",
          borderBottom: "1px solid var(--border)",
          boxShadow: "0 4px 15px rgba(0,0,0,0.07)"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "table-header",
          style: {
            borderBottom: "1px solid var(--border2)",
            padding: "14px 22px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "rgba(67,97,238,0.12)",
                color: "var(--blue)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px"
              }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chart-bar" })
          ),
          /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
            "h3",
            {
              style: {
                margin: "0",
                fontSize: "15px",
                fontWeight: "700"
              }
            },
            "\u0644\u0648\u062D\u0629 \u0646\u062A\u0627\u0626\u062C \u0648\u062A\u0635\u062D\u064A\u062D \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"
          ), /* @__PURE__ */ import_react.default.createElement(
            "p",
            {
              id: "exam-results-title",
              style: {
                margin: "2px 0 0 0",
                fontSize: "12px",
                color: "var(--accent)"
              }
            },
            "\u062D\u062F\u062F \u0627\u0644\u0645\u0639\u0644\u0645 \u0648\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0644\u0639\u0631\u0636 \u0627\u0644\u0643\u0634\u0641"
          ))
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            className: "topbar-btn",
            onClick: function(event) {
              const result = function(event2) {
                switchExamManageTab("list");
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            style: {
              fontSize: "12px",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrow-right" }),
          " \u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\n                                "
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "12px",
            padding: "14px 22px",
            background: "var(--bg3)",
            borderBottom: "1px solid var(--border2)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            style: {
              display: "block",
              fontSize: "11px",
              fontWeight: "700",
              color: "var(--txt3)",
              marginBottom: "5px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "i",
            {
              className: "ti ti-user-check",
              style: { color: "var(--accent)" }
            }
          ),
          " \u0627\u0644\u0645\u0639\u0644\u0645\n                                    "
        ), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            className: "filter-select",
            id: "results-filter-teacher",
            onChange: function(event) {
              const result = function(event2) {
                onResultsFilterChange(true);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            style: { width: "100%" }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0643\u0644 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646 --")
        )),
        /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            style: {
              display: "block",
              fontSize: "11px",
              fontWeight: "700",
              color: "var(--txt3)",
              marginBottom: "5px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "i",
            {
              className: "ti ti-school",
              style: { color: "var(--teal)" }
            }
          ),
          " \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629\n                                    "
        ), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            className: "filter-select",
            id: "results-filter-grade",
            onChange: function(event) {
              const result = function(event2) {
                onResultsFilterChange(true);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            style: { width: "100%" }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0643\u0644 \u0627\u0644\u0645\u0631\u0627\u062D\u0644 --"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A" }, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A")
        )),
        /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            style: {
              display: "block",
              fontSize: "11px",
              fontWeight: "700",
              color: "var(--txt3)",
              marginBottom: "5px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "i",
            {
              className: "ti ti-clipboard-check",
              style: { color: "var(--blue)" }
            }
          ),
          " \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 *\n                                    "
        ), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            className: "filter-select",
            id: "results-filter-exam",
            onChange: function(event) {
              const result = function(event2) {
                loadExamResultsFromFilter();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            style: {
              width: "100%",
              fontWeight: "700",
              color: "var(--txt)"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "-- \u0627\u062E\u062A\u0631 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 --")
        ))
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "table-toolbar",
          style: {
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            padding: "10px 22px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            className: "search-wrapper",
            style: { flex: "1", minWidth: "220px" }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "i",
            {
              className: "ti ti-search",
              style: {
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--txt3)"
              }
            }
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "text",
              className: "search-input",
              id: "result-search-input",
              placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641...",
              onInput: function(event) {
                const result = function(event2) {
                  filterResultsTable();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              style: { paddingRight: "36px", width: "100%" }
            }
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "flex",
              gap: "8px",
              alignItems: "center"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "span",
            {
              id: "results-count-badge",
              style: {
                fontSize: "12px",
                color: "var(--txt2)",
                fontWeight: "600",
                padding: "6px 12px",
                background: "var(--bg2)",
                borderRadius: "6px",
                border: "1px solid var(--border2)"
              }
            },
            "0 \u0637\u0627\u0644\u0628"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              className: "edge-button edge-button--primary btn-primary",
              onClick: function(event) {
                const result = function(event2) {
                  exportResultsCSV();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              style: {
                padding: "8px 16px",
                fontSize: "12px",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px"
              }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-file-download" }),
            " \u062A\u0635\u062F\u064A\u0631 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 CSV\n                                    "
          )
        )
      )
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { style: { overflowX: "auto" } }, /* @__PURE__ */ import_react.default.createElement("table", null, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0647\u0627\u062A\u0641"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062F\u0631\u062C\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u0646\u0633\u0628\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0627\u0644\u062D\u0627\u0644\u0629"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u062A\u0633\u0644\u064A\u0645"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u0625\u062C\u0631\u0627\u0621\u0627\u062A"))), /* @__PURE__ */ import_react.default.createElement("tbody", { id: "exam-results-table" }, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement(
      "td",
      {
        colSpan: "7",
        style: {
          textAlign: "center",
          padding: "30px",
          color: "var(--txt3)"
        }
      },
      "\u064A\u0631\u062C\u0649 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0628\u0627\u0644\u0623\u0639\u0644\u0649 \u0644\u0639\u0631\u0636 \u0646\u062A\u0627\u0626\u062C\u0647"
    )))))
  )), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "section-site-appearance",
      className: "section",
      style: { padding: "28px 32px", display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "h2",
      {
        style: {
          fontSize: "21px",
          fontWeight: "800",
          marginBottom: "8px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "var(--txt)"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-palette",
          style: { color: "var(--accent)", fontSize: "26px" }
        }
      ),
      " \u0647\u0648\u064A\u0629 \u0648\u0634\u0643\u0644 \u0627\u0644\u0645\u0646\u0635\u0629\n                    "
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "p",
      {
        style: {
          fontSize: "13px",
          color: "var(--txt2)",
          marginBottom: "22px"
        }
      },
      "\u062A\u062D\u0643\u0645 \u0641\u064A \u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0645\u0646\u0635\u0629 \u0648\u0627\u0644\u062E\u0637 \u0648\u0627\u0644\u0623\u0632\u0631\u0627\u0631 \u0648\u0627\u0644\u0643\u0631\u0648\u062A \u0648\u0635\u0648\u0631 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0645\u0646 \u0647\u0646\u0627\u060C \u0648\u0634\u0627\u0647\u062F \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0642\u0628\u0644 \u0627\u0644\u062D\u0641\u0638."
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "appearance-workspace",
        style: {
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
          gap: "20px",
          alignItems: "start"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            background: "var(--bg2)",
            border: "1px solid var(--border2)",
            borderRadius: "var(--radius)",
            padding: "22px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "h3",
          {
            style: {
              fontSize: "15px",
              fontWeight: "800",
              marginBottom: "16px",
              color: "var(--txt)"
            }
          },
          "\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "18px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              onClick: function(event) {
                const result = function(event2) {
                  applyAppearancePreset("edge");
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              className: "edge-button edge-button--secondary btn-ghost",
              style: { padding: "7px 12px" }
            },
            "EDGE \u0623\u0632\u0631\u0642"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              onClick: function(event) {
                const result = function(event2) {
                  applyAppearancePreset("ocean");
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              className: "edge-button edge-button--secondary btn-ghost",
              style: { padding: "7px 12px" }
            },
            "\u0645\u062D\u064A\u0637\u064A"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              onClick: function(event) {
                const result = function(event2) {
                  applyAppearancePreset("violet");
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              className: "edge-button edge-button--secondary btn-ghost",
              style: { padding: "7px 12px" }
            },
            "\u0628\u0646\u0641\u0633\u062C\u064A"
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,205px),1fr))",
              gap: "14px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-primary",
              defaultValue: "#1a6bdb",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646 \u0648\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-accent",
              defaultValue: "#00b894",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u062A\u0623\u0643\u064A\u062F\u0627\u062A \u0648\u0627\u0644\u062A\u062F\u0631\u062C\u0627\u062A"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0635\u0641\u062D\u0627\u062A\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-background",
              defaultValue: "#f0f4ff",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0639\u0627\u0645\u0629 \u0641\u064A \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0641\u0627\u062A\u062D"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-surface",
              defaultValue: "#ffffff",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u0648\u0627\u0644\u0646\u0645\u0627\u0630\u062C"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0643\u0631\u0648\u062A\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-card-background",
              defaultValue: "#ffffff",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0645\u062F\u0631\u0633\u0648\u0646 \u0648\u0627\u0644\u0645\u0648\u0627\u062F"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062D\u062F\u0648\u062F \u0627\u0644\u0643\u0631\u0648\u062A\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-card-border",
              defaultValue: "#dde7f7",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0625\u0637\u0627\u0631 \u0627\u0644\u0643\u0627\u0631\u062A"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0643\u0631\u0648\u062A \u0641\u064A \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064A\u0644\u064A\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-card-background-dark",
              defaultValue: "#152038",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0644\u0648\u0646 \u0645\u0633\u062A\u0642\u0644 \u0644\u0644\u0643\u0631\u0648\u062A \u0644\u064A\u0644\u0627\u064B"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062D\u062F\u0648\u062F \u0627\u0644\u0643\u0631\u0648\u062A \u0641\u064A \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064A\u0644\u064A\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-card-border-dark",
              defaultValue: "#2a4070",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0625\u0637\u0627\u0631 \u0627\u0644\u0643\u0627\u0631\u062A \u0644\u064A\u0644\u0627\u064B"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0644\u0648\u0646 \u0627\u0644\u0646\u0635\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-text",
              defaultValue: "#1a2744",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0646\u0635 \u0627\u0644\u0623\u0633\u0627\u0633\u064A"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0644\u0648\u0646 \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0623\u0632\u0631\u0627\u0631\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-button-text",
              defaultValue: "#ffffff",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0646\u0635 \u0641\u0648\u0642 \u0627\u0644\u0632\u0631 \u0627\u0644\u0623\u0633\u0627\u0633\u064A")))
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "h3",
          {
            style: {
              fontSize: "15px",
              fontWeight: "800",
              margin: "24px 0 8px",
              color: "var(--txt)"
            }
          },
          "\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0646\u0627\u0641\u0628\u0627\u0631 \u0648\u062E\u0644\u0641\u064A\u0627\u062A \u0627\u0644\u0623\u0642\u0633\u0627\u0645"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "p",
          {
            style: {
              fontSize: "11px",
              color: "var(--txt3)",
              margin: "0 0 14px",
              lineHeight: "1.8"
            }
          },
          "\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0647\u0646\u0627 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u0641\u0627\u062A\u062D. \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646 \u064A\u0638\u0644 \u0628\u0625\u0639\u062F\u0627\u062F\u0627\u062A\u0647 \u0627\u0644\u062D\u0627\u0644\u064A\u0629."
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,180px),1fr))",
              gap: "14px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0646\u0627\u0641\u0628\u0627\u0631\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-navbar-background",
              defaultValue: "#ffffff",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0631\u0626\u064A\u0633\u064A"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0646\u0627\u0641\u0628\u0627\u0631\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-navbar-text",
              defaultValue: "#1a2744",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0648\u0627\u0644\u0642\u0627\u0626\u0645\u0629"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-hero-background",
              defaultValue: "#eaf2ff",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0631\u062D\u064A\u0628"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0642\u0633\u0645 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-teachers-background",
              defaultValue: "#f6f8fc",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0648\u0627\u0644\u0639\u0646\u0648\u0627\u0646"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0642\u0633\u0645 \u0627\u0644\u0645\u0648\u0627\u062F\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-subjects-background",
              defaultValue: "#edf4ff",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0648\u0627\u062F \u0648\u0627\u0644\u0639\u0646\u0648\u0627\u0646"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0642\u0633\u0645 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-courses-background",
              defaultValue: "#ffffff",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-faq-background",
              defaultValue: "#f6f8fc",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0642\u0633\u0645 \u0627\u0644\u0623\u0633\u0626\u0644\u0629"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0642\u0633\u0645 \u0627\u0644\u0645\u0645\u064A\u0632\u0627\u062A\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-benefits-background",
              defaultValue: "#eaf2ff",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0645\u0645\u064A\u0632\u0627\u062A \u0627\u0644\u0645\u0646\u0635\u0629"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0641\u0648\u062A\u0631\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-footer-background",
              defaultValue: "#102b4e",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0622\u062E\u0631 \u0627\u0644\u0635\u0641\u062D\u0629"))),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0644\u0648\u0646 \u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0623\u0642\u0633\u0627\u0645\n                                    ", /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "color",
              id: "appearance-section-title",
              defaultValue: "#1a2744",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0639\u0646\u0627\u0648\u064A\u0646 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629")))
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "h3",
          {
            style: {
              fontSize: "15px",
              fontWeight: "800",
              margin: "24px 0 14px",
              color: "var(--txt)"
            }
          },
          "\u0627\u0644\u062E\u0637 \u0648\u0627\u0644\u0623\u0632\u0631\u0627\u0631 \u0648\u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,205px),1fr))",
              gap: "14px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0646\u0648\u0639 \u0627\u0644\u062E\u0637\n                                    ", /* @__PURE__ */ import_react.default.createElement(
            "select",
            {
              id: "appearance-font",
              onChange: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            },
            /* @__PURE__ */ import_react.default.createElement("option", { value: "Alexandria" }, "Alexandria (\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629 - \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A)"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "Tajawal" }, "\u062A\u062C\u0648\u0627\u0644"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "Cairo" }, "\u0627\u0644\u0642\u0627\u0647\u0631\u0629"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "Arial" }, "Arial"),
            /* @__PURE__ */ import_react.default.createElement(
              "option",
              {
                id: "appearance-font-custom-option",
                value: "Custom",
                hidden: true
              },
              "\u062E\u0637 \u0645\u062E\u0635\u0635"
            )
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0646\u0645\u0637 \u0627\u0644\u0632\u0631 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\n                                    ", /* @__PURE__ */ import_react.default.createElement(
            "select",
            {
              id: "appearance-button-style",
              onChange: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            },
            /* @__PURE__ */ import_react.default.createElement("option", { value: "solid" }, "\u0645\u0645\u062A\u0644\u0626"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "outline" }, "\u0625\u0637\u0627\u0631 \u0641\u0642\u0637")
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0627\u0644\u0634\u0643\u0644 \u0627\u0644\u0639\u0627\u0645 \u0644\u0644\u0643\u0631\u0648\u062A\n                                    ", /* @__PURE__ */ import_react.default.createElement(
            "select",
            {
              id: "appearance-card-style",
              onChange: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            },
            /* @__PURE__ */ import_react.default.createElement("option", { value: "elevated" }, "\u0628\u0627\u0631\u0632 \u0628\u0638\u0644"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "flat" }, "\u0628\u0633\u064A\u0637"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "outlined" }, "\u0628\u0625\u0637\u0627\u0631"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "glass" }, "\u0632\u062C\u0627\u062C\u064A")
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0634\u0643\u0644 \u0643\u0627\u0631\u062A \u0627\u0644\u0643\u0648\u0631\u0633\n                                    ", /* @__PURE__ */ import_react.default.createElement(
            "select",
            {
              id: "appearance-course-style",
              onChange: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            },
            /* @__PURE__ */ import_react.default.createElement("option", { value: "elevated" }, "\u0628\u0627\u0631\u0632 \u0628\u0638\u0644"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "flat" }, "\u0628\u0633\u064A\u0637"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "outlined" }, "\u0628\u0625\u0637\u0627\u0631"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "glass" }, "\u0632\u062C\u0627\u062C\u064A")
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0634\u0643\u0644 \u0628\u0648\u0643\u0633 \u0627\u0644\u0645\u062F\u0631\u0633\n                                    ", /* @__PURE__ */ import_react.default.createElement(
            "select",
            {
              id: "appearance-teacher-style",
              onChange: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            },
            /* @__PURE__ */ import_react.default.createElement("option", { value: "elevated" }, "\u0628\u0627\u0631\u0632 \u0628\u0638\u0644"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "flat" }, "\u0628\u0633\u064A\u0637"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "outlined" }, "\u0628\u0625\u0637\u0627\u0631"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "glass" }, "\u0632\u062C\u0627\u062C\u064A")
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0646\u0633\u0628\u0629 \u0635\u0648\u0631\u0629 \u0627\u0644\u0643\u0648\u0631\u0633\n                                    ", /* @__PURE__ */ import_react.default.createElement(
            "select",
            {
              id: "appearance-course-image-ratio",
              onChange: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            },
            /* @__PURE__ */ import_react.default.createElement("option", { value: "16:9" }, "\u0639\u0631\u064A\u0636\u0629 16:9"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "4:3" }, "\u0645\u062A\u0648\u0633\u0637\u0629 4:3"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "1:1" }, "\u0645\u0631\u0628\u0639\u0629 1:1")
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0639\u0631\u0636 \u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\n                                    ", /* @__PURE__ */ import_react.default.createElement(
            "select",
            {
              id: "appearance-teacher-image-style",
              onChange: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            },
            /* @__PURE__ */ import_react.default.createElement("option", { value: "banner" }, "\u0635\u0648\u0631\u0629 \u0639\u0631\u064A\u0636\u0629 \u0623\u0639\u0644\u0649 \u0627\u0644\u0628\u0648\u0643\u0633"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "circle" }, "\u0635\u0648\u0631\u0629 \u062F\u0627\u0626\u0631\u064A\u0629")
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0645\u0644\u0627\u0621\u0645\u0629 \u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\n                                    ", /* @__PURE__ */ import_react.default.createElement(
            "select",
            {
              id: "appearance-teacher-image-fit",
              onChange: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            },
            /* @__PURE__ */ import_react.default.createElement("option", { value: "cover" }, "\u0645\u0644\u0621 \u0627\u0644\u0625\u0637\u0627\u0631"),
            /* @__PURE__ */ import_react.default.createElement("option", { value: "contain" }, "\u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0627\u0645\u0644\u0629")
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0627\u0631\u062A\u0641\u0627\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u062F\u0631\u0633: ", /* @__PURE__ */ import_react.default.createElement("b", { id: "appearance-teacher-image-height-label" }, "220"), /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "range",
              id: "appearance-teacher-image-height",
              min: "160",
              max: "320",
              step: "10",
              defaultValue: "220",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u062D\u062C\u0645 \u0627\u0644\u062E\u0637: ", /* @__PURE__ */ import_react.default.createElement("b", { id: "appearance-font-size-label" }, "16"), /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "range",
              id: "appearance-font-size",
              min: "14",
              max: "20",
              step: "1",
              defaultValue: "16",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0627\u0633\u062A\u062F\u0627\u0631\u0629 \u0627\u0644\u0623\u0632\u0631\u0627\u0631: ", /* @__PURE__ */ import_react.default.createElement("b", { id: "appearance-button-radius-label" }, "14"), /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "range",
              id: "appearance-button-radius",
              min: "0",
              max: "28",
              step: "2",
              defaultValue: "14",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          )),
          /* @__PURE__ */ import_react.default.createElement("label", { className: "appearance-field" }, "\u0627\u0633\u062A\u062F\u0627\u0631\u0629 \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A: ", /* @__PURE__ */ import_react.default.createElement("b", { id: "appearance-card-radius-label" }, "20"), /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "range",
              id: "appearance-card-radius",
              min: "0",
              max: "36",
              step: "2",
              defaultValue: "20",
              onInput: function(event) {
                const result = function(event2) {
                  previewSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          ))
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "end",
              gap: "12px",
              flexWrap: "wrap",
              marginTop: "16px",
              padding: "14px",
              border: "1px solid var(--border2)",
              borderRadius: "14px",
              background: "color-mix(in srgb,var(--bg2) 92%,var(--primary))"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "label",
            {
              className: "appearance-field",
              style: { flex: "1", minWidth: "min(100%,240px)" }
            },
            "\u0627\u0631\u0641\u0639 \u062E\u0637\u0627\u064B \u0645\u062E\u0635\u0635\u0627\u064B\n                                    ",
            /* @__PURE__ */ import_react.default.createElement(
              "input",
              {
                type: "file",
                id: "appearance-font-file",
                accept: ".woff2,.woff,.ttf,.otf,font/woff2,font/woff,font/ttf,font/otf",
                onChange: function(event) {
                  const result = function(event2) {
                    showSelectedSiteFont(this);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }
              }
            ),
            /* @__PURE__ */ import_react.default.createElement("small", { id: "appearance-font-file-name" }, "\u0627\u0644\u0635\u064A\u063A \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629: WOFF2 \u0648WOFF \u0648TTF \u0648OTF \u2014 \u0628\u062D\u062F \u0623\u0642\u0635\u0649 5 \u0645\u064A\u062C\u0627\u0628\u0627\u064A\u062A.")
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              id: "appearance-font-upload-btn",
              onClick: function(event) {
                const result = function(event2) {
                  uploadSiteFont();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              className: "edge-button edge-button--primary btn-primary",
              style: { padding: "10px 18px" }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-upload" }),
            " \u0631\u0641\u0639 \u0648\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u062E\u0637"
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "22px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              id: "appearance-save-btn",
              onClick: function(event) {
                const result = function(event2) {
                  saveSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              className: "edge-button edge-button--primary btn-primary",
              style: { padding: "10px 20px" }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-device-floppy" }),
            " \u062D\u0641\u0638 \u0648\u062A\u0637\u0628\u064A\u0642 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              onClick: function(event) {
                const result = function(event2) {
                  resetSiteAppearance();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              },
              className: "edge-button edge-button--secondary btn-ghost",
              style: { padding: "10px 18px" }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
            " \u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0627\u0644\u0634\u0643\u0644 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A"
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "p",
          {
            id: "appearance-status",
            role: "status",
            style: {
              minHeight: "20px",
              marginTop: "12px",
              fontSize: "12px",
              color: "var(--txt2)"
            }
          }
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "appearance-demo-panel",
          style: {
            background: "var(--bg2)",
            border: "1px solid var(--border2)",
            borderRadius: "var(--radius)",
            padding: "16px",
            position: "sticky",
            top: "84px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-heading" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
          "h3",
          {
            style: {
              fontSize: "15px",
              fontWeight: "800",
              margin: "0 0 4px",
              color: "var(--txt)"
            }
          },
          "\u0645\u0639\u0627\u064A\u0646\u0629 \u062D\u064A\u0629 \u0644\u0644\u0645\u0646\u0635\u0629"
        ), /* @__PURE__ */ import_react.default.createElement("small", { style: { color: "var(--txt3)" } }, "\u0639\u062F\u0651\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u0634\u0627\u0647\u062F \u0627\u0644\u0646\u0627\u0641\u0628\u0627\u0631 \u0648\u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0648\u0627\u0644\u0643\u0631\u0648\u062A \u0645\u0628\u0627\u0634\u0631\u0629")), /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            className: "appearance-demo-view-toggle",
            role: "group",
            "aria-label": "\u062D\u062C\u0645 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629"
          },
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              className: "active",
              "aria-pressed": "true",
              onClick: function(event) {
                const result = function(event2) {
                  setAppearancePreviewViewport("desktop", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-device-desktop" }),
            " \u0643\u0645\u0628\u064A\u0648\u062A\u0631"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "button",
            {
              type: "button",
              "aria-pressed": "false",
              onClick: function(event) {
                const result = function(event2) {
                  setAppearancePreviewViewport("mobile", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            },
            /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-device-mobile" }),
            " \u0645\u0648\u0628\u0627\u064A\u0644"
          )
        )),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            className: "appearance-preview-surface",
            "data-viewport": "desktop"
          },
          /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-page" }, /* @__PURE__ */ import_react.default.createElement("header", { className: "appearance-demo-navbar" }, /* @__PURE__ */ import_react.default.createElement("strong", { className: "appearance-demo-logo" }, "EDGE", /* @__PURE__ */ import_react.default.createElement("span", null, "ACADEMY")), /* @__PURE__ */ import_react.default.createElement("nav", null, /* @__PURE__ */ import_react.default.createElement("a", { className: "active" }, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("a", null, "\u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("a", null, "\u0627\u0644\u0645\u0648\u0627\u062F"), /* @__PURE__ */ import_react.default.createElement("a", null, "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A")), /* @__PURE__ */ import_react.default.createElement("button", { className: "appearance-demo-login" }, "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644")), /* @__PURE__ */ import_react.default.createElement("section", { className: "appearance-demo-hero" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "appearance-demo-kicker" }, "\u0645\u0646\u0635\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("h2", null, "\u0627\u0628\u062F\u0623 \u0631\u062D\u0644\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0645\u0639 EDGE"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u062A\u0639\u0644\u0645 \u0645\u0646 \u0623\u0641\u0636\u0644 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0648\u062A\u0627\u0628\u0639 \u0643\u0648\u0631\u0633\u0627\u062A\u0643 \u0645\u0646 \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F."), /* @__PURE__ */ import_react.default.createElement("button", { className: "appearance-demo-primary" }, "\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0646\u0635\u0629 ", /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-arrow-left" }))), /* @__PURE__ */ import_react.default.createElement("section", { className: "appearance-demo-section appearance-demo-teachers" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-section-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("small", null, "\u062E\u0628\u0631\u0627\u0621 \u0641\u064A \u0645\u062C\u0627\u0644\u0627\u062A\u0647\u0645"), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0627\u0644\u0645\u0639\u0644\u0645\u0648\u0646 \u0627\u0644\u0645\u062A\u0645\u064A\u0632\u0648\u0646")), /* @__PURE__ */ import_react.default.createElement("a", null, "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644 \u2190")), /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-teacher-grid" }, /* @__PURE__ */ import_react.default.createElement("article", { className: "appearance-demo-card appearance-demo-teacher-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-teacher-image" }, /* @__PURE__ */ import_react.default.createElement("span", null, "01"), /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user" })), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0623. \u0632\u064A\u0627\u062F \u0645\u062D\u0645\u062F \u0633\u0639\u0648\u062F\u064A \u0641\u0631\u062C"), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0628\u0631\u0645\u062C\u0629"))), /* @__PURE__ */ import_react.default.createElement("article", { className: "appearance-demo-card appearance-demo-teacher-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-teacher-image teacher-two" }, /* @__PURE__ */ import_react.default.createElement("span", null, "02"), /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user" })), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u062F. \u062E\u0627\u0644\u062F \u0627\u0644\u063A\u0628\u0631\u0627\u0648\u064A"), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629"))))), /* @__PURE__ */ import_react.default.createElement("section", { className: "appearance-demo-section appearance-demo-subjects" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-section-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u062E\u062A\u0627\u0631 \u0645\u062C\u0627\u0644 \u062F\u0631\u0627\u0633\u062A\u0643"), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement("a", null, "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644 \u2190")), /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-subject-grid" }, /* @__PURE__ */ import_react.default.createElement("article", { className: "appearance-demo-card" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-book-2" }), /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0663 \u0645\u062F\u0631\u0633\u064A\u0646 \xB7 \u0661\u0662 \u0643\u0648\u0631\u0633")), /* @__PURE__ */ import_react.default.createElement("article", { className: "appearance-demo-card" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-atom-2" }), /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0627\u0644\u0641\u064A\u0632\u064A\u0627\u0621"), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0645\u062F\u0631\u0633\u0627\u0646 \xB7 \u0668 \u0643\u0648\u0631\u0633\u0627\u062A")), /* @__PURE__ */ import_react.default.createElement("article", { className: "appearance-demo-card" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-calculator" }), /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0664 \u0645\u062F\u0631\u0633\u064A\u0646 \xB7 \u0661\u0660 \u0643\u0648\u0631\u0633\u0627\u062A")))), /* @__PURE__ */ import_react.default.createElement("section", { className: "appearance-demo-section appearance-demo-courses" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-section-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("small", null, "\u062A\u0639\u0644\u0645 \u0641\u064A \u0623\u064A \u0648\u0642\u062A"), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0627\u0644\u0645\u062A\u0627\u062D\u0629")), /* @__PURE__ */ import_react.default.createElement("a", null, "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644 \u2190")), /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-course-grid" }, /* @__PURE__ */ import_react.default.createElement("article", { className: "appearance-demo-card appearance-demo-course-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-course-image" }, /* @__PURE__ */ import_react.default.createElement("b", null, "EDGE")), /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-course-copy" }, /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A \xB7 \u0662 \u0645\u062D\u0627\u0636\u0631\u0629"), /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0634\u0631\u062D \u0623\u0633\u0627\u0633\u064A\u0627\u062A \u0627\u0644\u0645\u0627\u062F\u0629 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u0646\u0647\u062C"), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0662\u0660\u0660 \u062C\u0646\u064A\u0647"), /* @__PURE__ */ import_react.default.createElement("button", { className: "appearance-demo-primary" }, "\u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0643\u0648\u0631\u0633"))), /* @__PURE__ */ import_react.default.createElement("article", { className: "appearance-demo-card appearance-demo-course-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-course-image course-two" }, /* @__PURE__ */ import_react.default.createElement("b", null, "EDGE")), /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-course-copy" }, /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A \xB7 \u0664 \u0645\u062D\u0627\u0636\u0631\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0645\u0631\u0627\u062C\u0639\u0629 \u0634\u0627\u0645\u0644\u0629 \u0642\u0628\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0661\u0665\u0660 \u062C\u0646\u064A\u0647"), /* @__PURE__ */ import_react.default.createElement("button", { className: "appearance-demo-primary" }, "\u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0643\u0648\u0631\u0633"))))), /* @__PURE__ */ import_react.default.createElement("section", { className: "appearance-demo-section appearance-demo-faq" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-section-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("small", null, "\u0645\u062D\u062A\u0627\u062C \u0645\u0633\u0627\u0639\u062F\u0629\u061F"), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0623\u0633\u0626\u0644\u0629 \u0634\u0627\u0626\u0639\u0629")), /* @__PURE__ */ import_react.default.createElement("a", null, "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644 \u2190")), /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-faq-row" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u0643\u064A\u0641 \u0623\u0642\u062F\u0631 \u0623\u0634\u062A\u0631\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A\u061F"), /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-plus" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-faq-row" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u0647\u0644 \u0623\u0642\u062F\u0631 \u0623\u062A\u0627\u0628\u0639 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0645\u0646 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644\u061F"), /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-plus" }))), /* @__PURE__ */ import_react.default.createElement("section", { className: "appearance-demo-section appearance-demo-benefits" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-section-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("small", null, "\u0643\u0644 \u0645\u0627 \u062A\u062D\u062A\u0627\u062C\u0647 \u0644\u0644\u062A\u0641\u0648\u0642"), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0645\u0645\u064A\u0632\u0627\u062A \u0627\u0644\u0645\u0646\u0635\u0629"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "appearance-demo-benefit-grid" }, /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-users" }), " \u0646\u062E\u0628\u0629 \u0645\u0646 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-book" }), " \u0645\u062D\u062A\u0648\u0649 \u0645\u062A\u062E\u0635\u0635"), /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-device-mobile" }), " \u062A\u062C\u0631\u0628\u0629 \u0633\u0647\u0644\u0629"))), /* @__PURE__ */ import_react.default.createElement("footer", { className: "appearance-demo-footer" }, /* @__PURE__ */ import_react.default.createElement("strong", null, "EDGE Academy"), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0631\u062D\u0644\u062A\u0643 \u0644\u0644\u062A\u0639\u0644\u0645 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627")))
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "small",
          {
            style: {
              display: "block",
              color: "var(--txt3)",
              marginTop: "10px",
              lineHeight: "1.8"
            }
          },
          "\u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u062A\u0634\u0645\u0644 \u0634\u0643\u0644 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629. \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0644\u0627 \u062A\u0638\u0647\u0631 \u0644\u0644\u0632\u0648\u0627\u0631 \u0625\u0644\u0627 \u0628\u0639\u062F \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \xAB\u062D\u0641\u0638 \u0648\u062A\u0637\u0628\u064A\u0642\xBB."
        )
      )
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "section-ai-assistant",
      className: "section",
      style: { padding: "28px 32px", display: "none" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "h2",
      {
        style: {
          fontSize: "20px",
          fontWeight: "700",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-robot",
          style: { color: "var(--teal)", fontSize: "26px" }
        }
      ),
      "\n                        \u0625\u062F\u0627\u0631\u0629 \u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u064A\n                    "
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          background: "var(--bg2)",
          border: "1px solid var(--border2)",
          borderRadius: "var(--radius)",
          padding: "24px",
          marginBottom: "24px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "h3",
        {
          id: "chat-knowledge-form-title",
          style: {
            fontSize: "15px",
            fontWeight: "700",
            marginBottom: "8px",
            color: "var(--txt)"
          }
        },
        "\u270D\uFE0F \u0623\u0636\u0641 \u0645\u0639\u0644\u0648\u0645\u0629 \u0623\u0648 \u0633\u0624\u0627\u0644 \u0648\u062C\u0648\u0627\u0628 \u0644\u0644\u0628\u0648\u062A"
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "p",
        {
          style: {
            fontSize: "12px",
            color: "var(--txt3)",
            marginBottom: "16px"
          }
        },
        "\u0627\u0643\u062A\u0628 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0647\u0646\u0627 \u0645\u0628\u0627\u0634\u0631\u0629. \u0627\u0644\u0628\u0648\u062A \u0633\u064A\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0633\u0624\u0627\u0644 \u0648\u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u064A\u0629 \u0644\u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629. \u0644\u0627 \u062A\u0636\u0639 \u0628\u064A\u0627\u0646\u0627\u062A \u0634\u062E\u0635\u064A\u0629 \u0623\u0648 \u0643\u0644\u0645\u0627\u062A \u0645\u0631\u0648\u0631."
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))",
            gap: "12px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("label", { style: { fontSize: "12px", color: "var(--txt2)" } }, "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0629 *\n                                ", /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            id: "chat-knowledge-title",
            type: "text",
            maxLength: "120",
            placeholder: "\u0645\u062B\u0627\u0644: \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A",
            style: {
              display: "block",
              width: "100%",
              marginTop: "6px",
              padding: "11px 12px",
              border: "1px solid var(--border2)",
              borderRadius: "9px",
              background: "var(--bg3)",
              color: "var(--txt)"
            }
          }
        )),
        /* @__PURE__ */ import_react.default.createElement("label", { style: { fontSize: "12px", color: "var(--txt2)" } }, "\u0633\u0624\u0627\u0644 \u0645\u062A\u0648\u0642\u0639\n                                ", /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            id: "chat-knowledge-question",
            type: "text",
            maxLength: "500",
            placeholder: "\u0645\u062B\u0627\u0644: \u0627\u0632\u0627\u064A \u0623\u0643\u0644\u0645 \u0627\u0644\u062F\u0639\u0645\u061F",
            style: {
              display: "block",
              width: "100%",
              marginTop: "6px",
              padding: "11px 12px",
              border: "1px solid var(--border2)",
              borderRadius: "9px",
              background: "var(--bg3)",
              color: "var(--txt)"
            }
          }
        )),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            style: {
              fontSize: "12px",
              color: "var(--txt2)",
              gridColumn: "1/-1"
            }
          },
          "\u0643\u0644\u0645\u0627\u062A \u0645\u0641\u062A\u0627\u062D\u064A\u0629\u060C \u0627\u0641\u0635\u0644 \u0628\u064A\u0646\u0647\u0627 \u0628\u0641\u0627\u0635\u0644\u0629\n                                ",
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              id: "chat-knowledge-keywords",
              type: "text",
              maxLength: "500",
              placeholder: "\u062F\u0639\u0645\u060C \u0645\u0633\u0627\u0639\u062F\u0629\u060C \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641\u060C \u062A\u0648\u0627\u0635\u0644",
              style: {
                display: "block",
                width: "100%",
                marginTop: "6px",
                padding: "11px 12px",
                border: "1px solid var(--border2)",
                borderRadius: "9px",
                background: "var(--bg3)",
                color: "var(--txt)"
              }
            }
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            style: {
              fontSize: "12px",
              color: "var(--txt2)",
              gridColumn: "1/-1"
            }
          },
          "\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u062A\u064A \u062A\u0631\u064A\u062F \u0623\u0646 \u064A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0627\u0644\u0628\u0648\u062A *\n                                ",
          /* @__PURE__ */ import_react.default.createElement(
            "textarea",
            {
              id: "chat-knowledge-answer",
              maxLength: "4000",
              rows: "5",
              placeholder: "\u0627\u0643\u062A\u0628 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0628\u0648\u0636\u0648\u062D\u060C \u0648\u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u062E\u0637\u0648\u0627\u062A \u0623\u0648 \u062A\u0641\u0627\u0635\u064A\u0644 \u0645\u0647\u0645\u0629.",
              style: {
                display: "block",
                width: "100%",
                marginTop: "6px",
                padding: "11px 12px",
                border: "1px solid var(--border2)",
                borderRadius: "9px",
                background: "var(--bg3)",
                color: "var(--txt)",
                resize: "vertical"
              }
            }
          )
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "12px",
            color: "var(--txt2)",
            fontSize: "12px",
            cursor: "pointer"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            id: "chat-knowledge-active",
            type: "checkbox",
            defaultChecked: true
          }
        ),
        " \u0641\u0639\u0651\u0627\u0644\u0629 \u0648\u064A\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0628\u0648\u062A \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647\u0627\n                        "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "16px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            id: "chat-knowledge-save",
            onClick: function(event) {
              const result = function(event2) {
                saveChatKnowledge();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            className: "edge-button edge-button--primary btn-primary",
            style: { padding: "10px 18px" }
          },
          "\u062D\u0641\u0638 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0629"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            id: "chat-knowledge-cancel",
            onClick: function(event) {
              const result = function(event2) {
                cancelChatKnowledgeEdit();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            className: "edge-button edge-button--secondary btn-ghost",
            style: { display: "none", padding: "10px 18px" }
          },
          "\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062A\u0639\u062F\u064A\u0644"
        )
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          background: "var(--bg2)",
          border: "1px solid var(--border2)",
          borderRadius: "var(--radius)",
          padding: "24px",
          marginBottom: "24px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "14px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "h3",
          {
            style: {
              fontSize: "15px",
              fontWeight: "700",
              color: "var(--txt)"
            }
          },
          "\u{1F9E0} \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629 \u0644\u0644\u0628\u0648\u062A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            onClick: function(event) {
              const result = function(event2) {
                loadChatKnowledge();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            className: "edge-button edge-button--secondary btn-ghost",
            style: { padding: "7px 12px" }
          },
          "\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0642\u0627\u0626\u0645\u0629"
        )
      ),
      /* @__PURE__ */ import_react.default.createElement("div", { id: "chat-knowledge-list" }, /* @__PURE__ */ import_react.default.createElement(
        "p",
        {
          style: {
            color: "var(--txt3)",
            textAlign: "center",
            padding: "20px"
          }
        },
        "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A..."
      ))
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          background: "var(--bg2)",
          border: "1px solid var(--border2)",
          borderRadius: "var(--radius)",
          padding: "24px",
          marginBottom: "24px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "h3",
        {
          style: {
            fontSize: "15px",
            fontWeight: "600",
            marginBottom: "16px",
            color: "var(--txt)"
          }
        },
        "\n                            \u{1F4E4} \u0645\u0644\u0641\u0627\u062A PDF (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)\n                        "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "p",
        {
          style: {
            fontSize: "12px",
            color: "var(--txt3)",
            marginBottom: "14px"
          }
        },
        "\n                            \u0644\u0633\u062A \u0628\u062D\u0627\u062C\u0629 \u0625\u0644\u0649 PDF. \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0628\u0627\u0644\u0623\u0639\u0644\u0649 \u0644\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A \u0645\u0628\u0627\u0634\u0631\u0629\u060C \u0623\u0648 \u0627\u0631\u0641\u0639 \u0645\u0644\u0641\u0627\u064B \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0627\u064B \u0644\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0637\u0648\u064A\u0644\u0629. \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u062A\u064F\u0642\u0631\u0623 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0645\u0646 \u0627\u0644\u0645\u0646\u0635\u0629.\n                        "
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            gap: "12px",
            alignItems: "center",
            flexWrap: "wrap"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "label",
          {
            style: {
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "var(--bg3)",
              border: "1.5px dashed var(--border2)",
              borderRadius: "10px",
              padding: "10px 18px",
              cursor: "pointer",
              color: "var(--txt2)",
              fontSize: "13px",
              transition: ".2s"
            },
            onMouseOver: function(event) {
              const result = function(event2) {
                this.style.borderColor = "var(--accent)";
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            onMouseOut: function(event) {
              const result = function(event2) {
                this.style.borderColor = "var(--border2)";
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "i",
            {
              className: "ti ti-file-upload",
              style: { fontSize: "18px", color: "var(--accent)" }
            }
          ),
          "\n                                \u0627\u062E\u062A\u0631 \u0645\u0644\u0641 PDF\n                                ",
          /* @__PURE__ */ import_react.default.createElement(
            "input",
            {
              type: "file",
              id: "rag-upload-input",
              accept: ".pdf,application/pdf",
              style: { display: "none" },
              onChange: function(event) {
                const result = function(event2) {
                  document.getElementById("rag-file-label").textContent = this.files[0]?.name || "\u0627\u062E\u062A\u0631 \u0645\u0644\u0641 PDF";
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }
            }
          )
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "span",
          {
            id: "rag-file-label",
            style: {
              fontSize: "12px",
              color: "var(--txt3)",
              maxWidth: "200px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            }
          }
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            id: "rag-upload-btn",
            onClick: function(event) {
              const result = function(event2) {
                uploadRagPDF();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            style: {
              background: "var(--teal)",
              color: "#000",
              border: "none",
              borderRadius: "10px",
              padding: "10px 22px",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px"
            }
          },
          "\n                                \u{1F4E4} \u0631\u0641\u0639 \u0627\u0644\u0645\u0644\u0641\n                            "
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "rag-upload-status",
          style: {
            marginTop: "12px",
            fontSize: "13px",
            minHeight: "20px"
          }
        }
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          background: "var(--bg2)",
          border: "1px solid var(--border2)",
          borderRadius: "var(--radius)",
          padding: "24px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "h3",
          {
            style: {
              fontSize: "15px",
              fontWeight: "600",
              color: "var(--txt)"
            }
          },
          "\n                                \u{1F4C2} \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u0631\u0641\u0648\u0639\u0629\n                            "
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            onClick: function(event) {
              const result = function(event2) {
                loadRagFiles();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            style: {
              background: "var(--bg3)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              padding: "6px 14px",
              fontSize: "12px",
              color: "var(--txt2)",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
          " \u062A\u062D\u062F\u064A\u062B\n                            "
        )
      ),
      /* @__PURE__ */ import_react.default.createElement("div", { id: "rag-files-list" }, /* @__PURE__ */ import_react.default.createElement(
        "p",
        {
          style: {
            color: "var(--txt3)",
            textAlign: "center",
            padding: "30px"
          }
        },
        '\u{1F4C2} \u0627\u0636\u063A\u0637 "\u062A\u062D\u062F\u064A\u062B" \u0644\u0639\u0631\u0636 \u0627\u0644\u0645\u0644\u0641\u0627\u062A'
      ))
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          background: "rgba(46,196,182,.08)",
          border: "1px solid rgba(46,196,182,.3)",
          borderRadius: "var(--radius-sm)",
          padding: "14px 18px",
          marginTop: "20px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "p",
        {
          style: {
            fontSize: "12px",
            color: "var(--teal)",
            margin: "0"
          }
        },
        "\n                                \u{1F4A1} ",
        /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0645\u0635\u0627\u062F\u0631 \u0627\u0644\u0645\u0633\u0627\u0639\u062F:"),
        " \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0636\u064A\u0641\u0647\u0627 \u0647\u0646\u0627 + \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0646\u0635\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 + \u0645\u0644\u0641\u0627\u062A PDF \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629.\n                        "
      )
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "link",
    {
      rel: "stylesheet",
      href: "/css/pages/admin/admin-2.css?v=layout-3"
    }
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "section-banners",
      className: "section",
      style: { padding: "28px 32px" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          alignItems: "start"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-photo-plus" }), " \u0631\u0641\u0639 \u0625\u0639\u0644\u0627\u0646 \u062C\u062F\u064A\u062F"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0625\u0639\u0644\u0627\u0646\u064A\u0629 \u062A\u0638\u0647\u0631 \u0641\u064A \u0642\u0633\u0645 \u0627\u0644\u0647\u064A\u0631\u0648 \u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-body" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0635\u0648\u0631\u0629 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 *"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "file",
          id: "banner-image-file",
          accept: "image/*",
          required: true,
          onChange: function(event) {
            const result = function(event2) {
              previewBannerImage(this);
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        }
      )), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "banner-preview-box",
          style: {
            display: "none",
            margin: "10px 0",
            borderRadius: "10px",
            overflow: "hidden",
            height: "160px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "img",
          {
            id: "banner-preview-img",
            style: {
              width: "100%",
              height: "100%",
              objectFit: "cover"
            },
            src: "",
            alt: "\u0645\u0639\u0627\u064A\u0646\u0629"
          }
        )
      ), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          id: "banner-title",
          placeholder: "\u0645\u062B\u0627\u0644: \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0622\u0646 \u0644\u0644\u0639\u0627\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A 2025/2026"
        }
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0631\u0627\u0628\u0637 \u0639\u0646\u062F \u0627\u0644\u0636\u063A\u0637 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          id: "banner-link",
          placeholder: "https://..."
        }
      )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u062A\u0631\u062A\u064A\u0628"), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "number",
          id: "banner-order",
          defaultValue: "0",
          min: "0"
        }
      )), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          className: "edge-button edge-button--primary btn-primary",
          style: { width: "100%", marginTop: "8px" },
          onClick: function(event) {
            const result = function(event2) {
              uploadBanner();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-upload" }),
        " \u0631\u0641\u0639 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\n                                "
      ))),
      /* @__PURE__ */ import_react.default.createElement("div", { className: "form-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-header" }, /* @__PURE__ */ import_react.default.createElement("h3", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-photo-search" }), " \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u062D\u0627\u0644\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0627\u0644\u0628\u0627\u0646\u0631\u0627\u062A \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "form-body",
          id: "banners-list",
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            maxHeight: "480px",
            overflowY: "auto"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "p",
          {
            style: {
              color: "var(--txt3)",
              textAlign: "center",
              padding: "30px 0"
            }
          },
          "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A..."
        )
      ))
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { id: "section-play-study", className: "section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "table-card" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "table-header",
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
      "h3",
      {
        style: {
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-device-gamepad",
          style: { color: "var(--accent)" }
        }
      ),
      " \u0644\u0648\u062D\u0629 \u062A\u062D\u0643\u0645 \u0648\u0645\u0631\u0627\u0642\u0628\u0629 Play & Study\n                                "
    ), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0625\u062F\u0627\u0631\u0629 \u0646\u0642\u0627\u0637 \u0627\u0644\u0644\u0639\u0628\u0629 \u0628\u0634\u0643\u0644 \u0645\u0633\u062A\u0642\u0644 \u0639\u0646 \u0646\u0642\u0627\u0637 \u0641\u062A\u062D \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A\u060C \u0648\u0645\u0631\u0627\u0642\u0628\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0648\u0631\u0635\u064A\u062F \u0627\u0644\u0637\u0627\u0642\u0629.")),
    /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        onClick: function(event) {
          const result = function(event2) {
            loadAdminPlayStudy();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        className: "edge-button edge-button--primary btn-primary",
        style: {
          background: "#1a6bdb",
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "9px 18px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-refresh" }),
      " \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0633\u062C\u0644\u0627\u062A\n                                "
    ))
  ), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "table-toolbar",
      style: {
        display: "flex",
        gap: "12px",
        alignItems: "center",
        flexWrap: "wrap",
        padding: "14px 20px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "search-wrapper",
        style: {
          flex: "1",
          minWidth: "240px",
          position: "relative"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "i",
        {
          className: "ti ti-search",
          style: {
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--txt3)"
          }
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          className: "search-input",
          id: "playstudy-search-input",
          placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641...",
          onInput: function(event) {
            const result = function(event2) {
              filterAdminPlayStudy();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: { paddingRight: "38px", width: "100%" }
        }
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        className: "filter-select",
        id: "playstudy-filter-status",
        onChange: function(event) {
          const result = function(event2) {
            filterAdminPlayStudy();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        },
        style: { minWidth: "180px", fontWeight: "700" }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "ALL" }, "\u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0627\u0644\u0627\u062A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "ACTIVE" }, "\u0627\u0644\u0646\u0634\u0637\u0648\u0646 \u0641\u0642\u0637"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "BANNED" }, "\u0627\u0644\u0645\u062D\u0638\u0648\u0631\u0648\u0646 \u0628\u0633\u0628\u0628 \u0627\u0644\u063A\u0634")
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "table-responsive admin-table-scroll" }, /* @__PURE__ */ import_react.default.createElement(
    "table",
    {
      style: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "right"
      }
    },
    /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "14px 18px" } }, "\u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "14px 18px" } }, "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "14px 18px" } }, "\u0631\u0635\u064A\u062F \u0627\u0644\u0646\u0642\u0627\u0637"), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "14px 18px" } }, "\u0637\u0627\u0642\u0629 \u0627\u0644\u064A\u0648\u0645"), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "14px 18px" } }, "\u0627\u0644\u0641\u0648\u0632 \u0627\u0644\u0643\u0627\u0645\u0644"), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "14px 18px" } }, "\u0627\u0644\u062D\u0627\u0644\u0629 \u0648\u0627\u0644\u062A\u062D\u0643\u0645"), /* @__PURE__ */ import_react.default.createElement("th", { style: { padding: "14px 18px", textAlign: "center" } }, "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629"))),
    /* @__PURE__ */ import_react.default.createElement("tbody", { id: "playstudy-players-tbody" }, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement(
      "td",
      {
        colSpan: "7",
        style: {
          textAlign: "center",
          padding: "35px",
          color: "var(--txt3)"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-loader fa-spin" }),
      " \u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628...\n                                        "
    )))
  )))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-bg", id: "confirmModal" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-box" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-icon" }, "\u{1F5D1}\uFE0F"), /* @__PURE__ */ import_react.default.createElement("h3", { id: "modal-title" }, "\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062D\u0630\u0641"), /* @__PURE__ */ import_react.default.createElement("p", { id: "modal-msg" }, "\u0647\u0644 \u0623\u0646\u062A \u0645\u062A\u0623\u0643\u062F\u061F \u0644\u0627 \u064A\u0645\u0643\u0646 \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0639\u0646 \u0647\u0630\u0627 \u0627\u0644\u0625\u062C\u0631\u0627\u0621."), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-actions" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "edge-button edge-button--primary btn-primary",
      id: "modal-confirm-btn"
    },
    "\u062A\u0623\u0643\u064A\u062F"
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "edge-button edge-button--secondary btn-ghost",
      onClick: function(event) {
        const result = function(event2) {
          closeModal();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    "\u0625\u0644\u063A\u0627\u0621"
  )))), /* @__PURE__ */ import_react.default.createElement("div", { className: "modal-bg", id: "gradeEssayModal" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "modal-box",
      style: { maxWidth: "600px", textAlign: "right" }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
          borderBottom: "1px solid var(--border2)",
          paddingBottom: "10px"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("h3", { style: { margin: "0" } }, "\u{1F4DD} \u062A\u0635\u062D\u064A\u062D \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0642\u0627\u0644\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          onClick: function(event) {
            const result = function(event2) {
              closeGradeEssayModal();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          style: {
            background: "none",
            border: "none",
            color: "var(--txt2)",
            cursor: "pointer",
            fontSize: "1.2rem"
          }
        },
        "\u2715"
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        style: {
          fontSize: "13px",
          color: "var(--txt2)",
          marginBottom: "15px"
        }
      },
      "\n                    \u0627\u0644\u0637\u0627\u0644\u0628: ",
      /* @__PURE__ */ import_react.default.createElement(
        "strong",
        {
          id: "grade-student-name",
          style: { color: "var(--accent)" }
        }
      )
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "form",
      {
        onSubmit: function(event) {
          const result = function(event2) {
            handleSaveEssayGrades(event2);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("input", { type: "hidden", id: "grade-exam-id" }),
      /* @__PURE__ */ import_react.default.createElement("input", { type: "hidden", id: "grade-student-id" }),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          id: "essay-grading-fields",
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            maxHeight: "400px",
            overflowY: "auto",
            paddingLeft: "5px"
          }
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            gap: "10px",
            justifyContent: "flex-end",
            marginTop: "20px",
            borderTop: "1px solid var(--border2)",
            paddingTop: "15px"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "submit",
            className: "edge-button edge-button--primary btn-primary"
          },
          "\u062D\u0641\u0638 \u0627\u0644\u062F\u0631\u062C\u0627\u062A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "edge-button edge-button--secondary btn-ghost",
            onClick: function(event) {
              const result = function(event2) {
                closeGradeEssayModal();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          "\u0625\u0644\u063A\u0627\u0621"
        )
      )
    )
  )), /* @__PURE__ */ import_react.default.createElement("link", { rel: "stylesheet", href: "/css/pages/admin/admin-3.css?v=layout-3" }), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "modal-bg",
      id: "studentProfileAnalyticsModal",
      style: {
        alignItems: "center",
        justifyContent: "center",
        zIndex: "10000"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "modal-box",
        style: {
          maxWidth: "980px",
          width: "95%",
          maxHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          padding: "0",
          overflow: "hidden",
          borderRadius: "20px",
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
          textAlign: "right",
          fontFamily: "'Cairo', sans-serif"
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            background: "linear-gradient(135deg, #0f172a, #1e293b)",
            padding: "20px 26px",
            color: "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255,255,255,0.1)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: "14px" } }, /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "sp-avatar",
            className: "avatar-circle",
            style: {
              width: "52px",
              height: "52px",
              fontSize: "1.3rem",
              background: "linear-gradient(135deg, #3b82f6, #2563eb)",
              color: "#fff",
              fontWeight: "800",
              border: "2px solid rgba(255,255,255,0.2)"
            }
          },
          "\u061F"
        ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flexWrap: "wrap"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "h3",
            {
              id: "sp-fullname",
              style: {
                margin: "0",
                fontSize: "1.25rem",
                fontWeight: "800",
                color: "#fff"
              }
            },
            "\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "span",
            {
              id: "sp-grade-badge",
              className: "badge badge-blue",
              style: { fontSize: "11px" }
            },
            "\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "span",
            {
              id: "sp-section-badge",
              className: "badge",
              style: {
                background: "rgba(255,255,255,0.15)",
                color: "#fff",
                fontSize: "11px"
              }
            },
            "\u0627\u0644\u0634\u0639\u0628\u0629"
          )
        ), /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              fontSize: "12px",
              color: "#94a3b8",
              marginTop: "4px",
              display: "flex",
              gap: "14px",
              flexWrap: "wrap"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user" }), " ", /* @__PURE__ */ import_react.default.createElement("span", { id: "sp-username" }, "user")),
          /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-mail" }), " ", /* @__PURE__ */ import_react.default.createElement("span", { id: "sp-email" }, "email@edgeacademy.edu")),
          /* @__PURE__ */ import_react.default.createElement("span", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-calendar" }), " \u0627\u0646\u0636\u0645\u0627\u0645: ", /* @__PURE__ */ import_react.default.createElement("span", { id: "sp-created-at" }, "\u2014"))
        ))),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            onClick: function(event) {
              const result = function(event2) {
                closeStudentProfileModal();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            style: {
              background: "rgba(255,255,255,0.12)",
              border: "none",
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              color: "#fff",
              cursor: "pointer",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s"
            }
          },
          "\u2715"
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            display: "flex",
            gap: "8px",
            padding: "10px 24px",
            background: "var(--bg)",
            borderBottom: "1px solid var(--border)",
            overflowX: "auto",
            scrollbarWidth: "thin"
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            className: "sp-tab-btn active",
            onClick: function(event) {
              const result = function(event2) {
                switchStudentTab("sp-overview", this);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-layout-dashboard" }),
          " \u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0648\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            className: "sp-tab-btn",
            onClick: function(event) {
              const result = function(event2) {
                switchStudentTab("sp-videos", this);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-video" }),
          " \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A (",
          /* @__PURE__ */ import_react.default.createElement("span", { id: "sp-videos-count" }, "0"),
          ")"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            className: "sp-tab-btn",
            onClick: function(event) {
              const result = function(event2) {
                switchStudentTab("sp-exams", this);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-file-text" }),
          " \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A (",
          /* @__PURE__ */ import_react.default.createElement("span", { id: "sp-exams-count" }, "0"),
          ")"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            className: "sp-tab-btn",
            onClick: function(event) {
              const result = function(event2) {
                switchStudentTab("sp-attendance", this);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-qrcode" }),
          " \u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0646\u062A\u0631 (",
          /* @__PURE__ */ import_react.default.createElement("span", { id: "sp-attendance-count" }, "0"),
          ")"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            className: "sp-tab-btn",
            onClick: function(event) {
              const result = function(event2) {
                switchStudentTab("sp-devices", this);
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-device-mobile" }),
          " \u0627\u0644\u0623\u062C\u0647\u0632\u0629 (",
          /* @__PURE__ */ import_react.default.createElement("span", { id: "sp-devices-count" }, "0"),
          ")"
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            padding: "22px 26px",
            overflowY: "auto",
            flex: "1",
            maxHeight: "calc(90vh - 180px)"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { id: "sp-overview", className: "sp-tab-pane active" }, /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "14px",
              marginBottom: "22px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "14px",
                textAlign: "center"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "11px",
                  color: "var(--txt3)",
                  marginBottom: "4px"
                }
              },
              "\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0645\u0634\u062A\u0631\u0643\u0629"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "1.4rem",
                  fontWeight: "800",
                  color: "#3b82f6"
                },
                id: "sp-stat-videos"
              },
              "0"
            )
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "14px",
                textAlign: "center"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "11px",
                  color: "var(--txt3)",
                  marginBottom: "4px"
                }
              },
              "\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0645\u0643\u062A\u0645\u0644\u0629"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "1.4rem",
                  fontWeight: "800",
                  color: "#10b981"
                },
                id: "sp-stat-exams"
              },
              "0"
            )
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "14px",
                textAlign: "center"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "11px",
                  color: "var(--txt3)",
                  marginBottom: "4px"
                }
              },
              "\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062F\u0631\u062C\u0627\u062A"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "1.4rem",
                  fontWeight: "800",
                  color: "#f59e0b"
                },
                id: "sp-stat-avg"
              },
              "0%"
            )
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "14px",
                textAlign: "center"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "11px",
                  color: "var(--txt3)",
                  marginBottom: "4px"
                }
              },
              "\u0631\u0635\u064A\u062F \u0627\u0644\u0645\u062D\u0641\u0638\u0629"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "1.4rem",
                  fontWeight: "800",
                  color: "#ec4899"
                },
                id: "sp-stat-balance"
              },
              "0 \u062C.\u0645"
            )
          ),
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "14px",
                textAlign: "center"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "11px",
                  color: "var(--txt3)",
                  marginBottom: "4px"
                }
              },
              "\u0645\u0631\u0627\u062A \u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0646\u062A\u0631"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "div",
              {
                style: {
                  fontSize: "1.4rem",
                  fontWeight: "800",
                  color: "#8b5cf6"
                },
                id: "sp-stat-attend"
              },
              "0"
            )
          )
        ), /* @__PURE__ */ import_react.default.createElement(
          "h4",
          {
            style: {
              margin: "0 0 14px",
              fontSize: "0.95rem",
              fontWeight: "700",
              color: "var(--txt)",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-id", style: { color: "#3b82f6" } }),
          " \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0648\u0627\u0644\u062A\u0648\u0627\u0635\u0644\n                        "
        ), /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "12px",
              marginBottom: "22px"
            }
          },
          /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-info-box" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "sp-lbl" }, "\u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              className: "sp-val",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "span",
              {
                id: "sp-phone",
                style: { direction: "ltr", fontFamily: "monospace" }
              },
              "-"
            ),
            /* @__PURE__ */ import_react.default.createElement(
              "a",
              {
                id: "sp-phone-link",
                href: "#",
                className: "sp-act-link",
                title: "\u0627\u062A\u0635\u0627\u0644"
              },
              /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-phone" })
            )
          )),
          /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-info-box" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "sp-lbl" }, "\u0631\u0642\u0645 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631"), /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              className: "sp-val",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }
            },
            /* @__PURE__ */ import_react.default.createElement(
              "span",
              {
                id: "sp-parent-phone",
                style: { direction: "ltr", fontFamily: "monospace" }
              },
              "-"
            ),
            /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: "6px" } }, /* @__PURE__ */ import_react.default.createElement(
              "a",
              {
                id: "sp-parent-whatsapp",
                href: "#",
                target: "_blank",
                className: "sp-act-link",
                style: { color: "#22c55e" },
                title: "\u0645\u062D\u0627\u062F\u062B\u0629 \u0648\u0627\u062A\u0633\u0627\u0628"
              },
              /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-brand-whatsapp" })
            ), /* @__PURE__ */ import_react.default.createElement(
              "a",
              {
                id: "sp-parent-phone-link",
                href: "#",
                className: "sp-act-link",
                title: "\u0627\u062A\u0635\u0627\u0644"
              },
              /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-phone" })
            ))
          )),
          /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-info-box" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "sp-lbl" }, "\u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0642\u0648\u0645\u064A (14 \u0631\u0642\u0645)"), /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              className: "sp-val",
              id: "sp-national-id",
              style: { direction: "ltr", fontFamily: "monospace" }
            },
            "-"
          )),
          /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-info-box" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "sp-lbl" }, "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-val", id: "sp-gov" }, "-")),
          /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-info-box" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "sp-lbl" }, "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0645\u064A\u0644\u0627\u062F"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-val", id: "sp-birthdate" }, "-")),
          /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-info-box" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "sp-lbl" }, "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-val", id: "sp-lang" }, "-")),
          /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-info-box" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "sp-lbl" }, "\u0622\u062E\u0631 \u0646\u0634\u0627\u0637 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629"), /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              className: "sp-val",
              id: "sp-last-active",
              style: { fontSize: "12px" }
            },
            "-"
          )),
          /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-info-box" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "sp-lbl" }, "\u0627\u0644\u0645\u0639\u0644\u0645\u0648\u0646 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0648\u0646"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-val", id: "sp-followed-count" }, "0 \u0645\u0639\u0644\u0645"))
        )),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "sp-videos",
            className: "sp-tab-pane",
            style: { display: "none" }
          },
          /* @__PURE__ */ import_react.default.createElement(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                flexWrap: "wrap",
                marginBottom: "16px"
              }
            },
            /* @__PURE__ */ import_react.default.createElement("p", { style: { margin: "0", color: "var(--txt2)" } }, "\u064A\u0645\u0643\u0646\u0643 \u0625\u064A\u0642\u0627\u0641 \u0648\u0635\u0648\u0644 \u0647\u0630\u0627 \u0627\u0644\u0637\u0627\u0644\u0628 \u0625\u0644\u0649 \u0643\u0648\u0631\u0633 \u0623\u0648 \u0645\u062D\u0627\u0636\u0631\u0629 \u0628\u0639\u064A\u0646\u0647\u0627."),
            /* @__PURE__ */ import_react.default.createElement(
              "button",
              {
                type: "button",
                className: "topbar-btn",
                onClick: function(event) {
                  const result = function(event2) {
                    manageStudentContentAccess();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }
              },
              /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-lock-access" }),
              " \u0625\u062F\u0627\u0631\u0629 \u0625\u062A\u0627\u062D\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u0649\n                            "
            )
          ),
          /* @__PURE__ */ import_react.default.createElement("div", { id: "sp-videos-container" })
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "sp-exams",
            className: "sp-tab-pane",
            style: { display: "none" }
          },
          /* @__PURE__ */ import_react.default.createElement("div", { id: "sp-exams-container" })
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "sp-attendance",
            className: "sp-tab-pane",
            style: { display: "none" }
          },
          /* @__PURE__ */ import_react.default.createElement("div", { id: "sp-attendance-container" })
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "div",
          {
            id: "sp-devices",
            className: "sp-tab-pane",
            style: { display: "none" }
          },
          /* @__PURE__ */ import_react.default.createElement("div", { id: "sp-devices-container" })
        )
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          style: {
            padding: "12px 24px",
            background: "var(--bg)",
            borderTop: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("span", { style: { fontSize: "11px", color: "var(--txt3)" } }, "\u0645\u0639\u0631\u0641 \u0627\u0644\u0637\u0627\u0644\u0628: ", /* @__PURE__ */ import_react.default.createElement(
          "code",
          {
            id: "sp-userid",
            style: {
              userSelect: "all",
              fontSize: "11px",
              background: "rgba(0,0,0,0.06)",
              padding: "2px 6px",
              borderRadius: "4px"
            }
          },
          "-"
        )),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            className: "edge-button edge-button--secondary btn-ghost",
            onClick: function(event) {
              const result = function(event2) {
                closeStudentProfileModal();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            },
            style: { padding: "6px 16px", fontSize: "13px" }
          },
          "\u0625\u063A\u0644\u0627\u0642"
        )
      )
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { id: "toast-container" }));
}
