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

// frontend/pages/login.jsx
var login_exports = {};
__export(login_exports, {
  default: () => Page
});
module.exports = __toCommonJS(login_exports);
var import_react = __toESM(require("react"));
function Page() {
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("header", { hidden: true, style: { display: "none!important" } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "header-inner" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "header-right" }, /* @__PURE__ */ import_react.default.createElement(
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
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-left" }, /* @__PURE__ */ import_react.default.createElement("nav", { className: "header-actions" }, /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "register",
      className: "edge-button edge-button--primary btn-fill"
    },
    "\u0633\u062C\u0644 \u0627\u0644\u0622\u0646"
  ), /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "/",
      className: "edge-button edge-button--secondary btn-outline"
    },
    "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "theme-capsule", "aria-label": "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0645\u0638\u0647\u0631" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "theme-toggle",
      "aria-label": "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646",
      "aria-pressed": "false",
      title: "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646"
    }
  ))))), /* @__PURE__ */ import_react.default.createElement("main", { className: "auth-page" }, /* @__PURE__ */ import_react.default.createElement(
    "section",
    {
      className: "auth-left login-showcase bastahalk-showcase",
      "aria-label": "EDGE Academy"
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "bastahalk-showcase-inner" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "showcase-illustration", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement(
      "svg",
      {
        viewBox: "0 0 280 280",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg"
      },
      /* @__PURE__ */ import_react.default.createElement("defs", null, /* @__PURE__ */ import_react.default.createElement(
        "linearGradient",
        {
          id: "loginPortalGrad",
          x1: "140",
          y1: "30",
          x2: "140",
          y2: "250",
          gradientUnits: "userSpaceOnUse"
        },
        /* @__PURE__ */ import_react.default.createElement("stop", { offset: "0%", stopColor: "#ffffff", stopOpacity: "0.98" }),
        /* @__PURE__ */ import_react.default.createElement("stop", { offset: "100%", stopColor: "#d8f3ff", stopOpacity: "0.9" })
      ), /* @__PURE__ */ import_react.default.createElement(
        "linearGradient",
        {
          id: "loginPortalRim",
          x1: "80",
          y1: "30",
          x2: "180",
          y2: "250",
          gradientUnits: "userSpaceOnUse"
        },
        /* @__PURE__ */ import_react.default.createElement("stop", { offset: "0%", stopColor: "#93c5fd", stopOpacity: "0.85" }),
        /* @__PURE__ */ import_react.default.createElement("stop", { offset: "100%", stopColor: "#3d8ef0", stopOpacity: "0.7" })
      )),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M36 105C36 97 42 91 50 91C52 84 59 80 66 81C72 82 77 87 78 93C84 94 88 99 88 105C88 112 82 117 75 117H48C41 117 36 112 36 105Z",
          fill: "#ffffff",
          fillOpacity: "0.16"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M196 78C196 72 201 67 207 67C209 62 214 59 220 60C224 61 228 65 229 69C234 70 237 74 237 78C237 83 233 87 227 87H205C200 87 196 83 196 78Z",
          fill: "#ffffff",
          fillOpacity: "0.14"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M126 36C96 36 72 60 72 90C72 109 82 126 97 136L74 244H186L163 136C178 126 188 109 188 90C188 60 164 36 134 36H126Z",
          fill: "url(#loginPortalRim)"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M144 36C114 36 90 60 90 90C90 109 100 126 115 136L92 244H204L181 136C196 126 206 109 206 90C206 60 182 36 152 36H144Z",
          fill: "url(#loginPortalGrad)"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M122 104C122 98 127 93 133 93C135 87 141 84 147 85C152 86 156 90 157 95C163 96 167 100 167 105C167 111 162 115 156 115H133C127 115 122 110 122 104Z",
          fill: "#93c5fd",
          fillOpacity: "0.45"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M110 198C110 191 116 185 123 185C126 178 133 174 140 175C146 176 151 181 152 187C159 188 164 193 164 199C164 206 158 211 151 211H123C116 211 110 205 110 198Z",
          fill: "#93c5fd",
          fillOpacity: "0.35"
        }
      )
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "showcase-brand-block" }, /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        src: "imges/logo-dark-mode.png",
        alt: "EDGE Academy",
        className: "showcase-logo"
      }
    ), /* @__PURE__ */ import_react.default.createElement("p", { className: "showcase-tagline" }, "\n                        \u0645\u0646\u0635\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629 \u0628\u062A\u0633\u0627\u0639\u062F\u0643 \u062A\u0630\u0627\u0643\u0631 \u0635\u062D\u060C \u062A\u062E\u062A\u0627\u0631 \u0645\u062F\u0631\u0633\u064A\u0646\u0643 \u0648\u062F\u0643\u0627\u062A\u0631\u062A\u0643\u060C \u0648\u062A\u0648\u0635\u0644 \u0644\u0623\u0639\u0644\u0649 \u062F\u0631\u062C\u0627\u062A\u0643 \u0641\u064A \u0627\u0644\u0645\u062F\u0627\u0631\u0633 \u0648\u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A \u0628\u0643\u0644 \u0633\u0647\u0648\u0644\u0629 \u0648\u0631\u0627\u062D\u0629.\n                    ")))
  ), /* @__PURE__ */ import_react.default.createElement("section", { className: "auth-right login-form-panel" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-panel auth-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "auth-back-home-row" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "auth-back-home-btn" }, "\u2190 \u0627\u0644\u0631\u062C\u0648\u0639 \u0644\u0644\u0631\u0626\u064A\u0633\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement("div", { className: "auth-brand" }, /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      src: "imges/logo-light-mode.png",
      alt: "EDGE Academy",
      className: "auth-brand-logo auth-brand-logo-light"
    }
  ), /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      src: "imges/logo-dark-mode.png",
      alt: "EDGE Academy",
      className: "auth-brand-logo auth-brand-logo-dark"
    }
  )), /* @__PURE__ */ import_react.default.createElement("p", { className: "form-subtitle" }, "\u0623\u0647\u0644\u0627\u064B \u062A\u0627\u0646\u064A\u060C \u062C\u0627\u0647\u0632 \u0644\u0644\u0645\u0630\u0627\u0643\u0631\u0629\u061F"), /* @__PURE__ */ import_react.default.createElement("p", { className: "form-note" }, "\u0627\u062F\u062E\u0644 \u0631\u0642\u0645 \u0647\u0627\u062A\u0641\u0643 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u0645\u0633\u062C\u0644 \u0628\u0647\u0645 \u0645\u0646 \u0642\u0628\u0644."), /* @__PURE__ */ import_react.default.createElement(
    "form",
    {
      onSubmit: function(event) {
        const result = function(event2) {
          return handleLogin(event2);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "tel",
        name: "phone",
        id: "loginPhone",
        placeholder: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641",
        required: true
      }
    )),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631"), /* @__PURE__ */ import_react.default.createElement("div", { className: "password-field" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "password",
        name: "password",
        id: "loginPassword",
        placeholder: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631",
        required: true
      }
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "password-toggle",
        onClick: function(event) {
          const result = function(event2) {
            togglePasswordVisibility(this);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      "\u{1F441}\uFE0F"
    ))),
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "submit",
        className: "edge-button edge-button--primary btn-fill auth-submit",
        style: { width: "100%" }
      },
      "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644\n                        ",
      /* @__PURE__ */ import_react.default.createElement("span", null, "\u2190")
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "a",
      {
        href: "forgot-password",
        className: "edge-button edge-button--secondary",
        style: {
          width: "100%",
          marginTop: "10px",
          justifyContent: "center",
          textDecoration: "none"
        }
      },
      "\u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u061F"
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        id: "loginFeedback",
        className: "login-feedback",
        role: "alert",
        "aria-live": "polite",
        hidden: true
      }
    )
  ), /* @__PURE__ */ import_react.default.createElement("p", { className: "form-footer" }, "\u0644\u064A\u0633 \u0644\u062F\u064A\u0643 \u062D\u0633\u0627\u0628\u061F ", /* @__PURE__ */ import_react.default.createElement("a", { href: "register" }, "\u0633\u062C\u0644 \u0627\u0644\u0622\u0646"))))));
}
