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

// frontend/pages/forgot-password.jsx
var forgot_password_exports = {};
__export(forgot_password_exports, {
  default: () => Page
});
module.exports = __toCommonJS(forgot_password_exports);
var import_react = __toESM(require("react"));
function Page() {
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("header", { hidden: true, style: { display: "none!important" } }), /* @__PURE__ */ import_react.default.createElement("main", { className: "auth-page pw-auth-page" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "auth-right pw-auth-right" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-panel auth-card pw-reset-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "auth-back-home-row" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "auth-back-home-btn" }, "\u2190 \u0627\u0644\u0631\u062C\u0648\u0639 \u0644\u0644\u0631\u0626\u064A\u0633\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "pw-brand", "aria-label": "EDGE Academy" }, /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      src: "/imges/logo-light-mode.png",
      alt: "EDGE Academy",
      className: "pw-logo-light"
    }
  ), /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      src: "/imges/logo-dark-mode.png",
      alt: "EDGE Academy",
      className: "pw-logo-dark"
    }
  )), /* @__PURE__ */ import_react.default.createElement("h1", null, "\u0625\u0639\u0627\u062F\u0629 \u062A\u0639\u064A\u064A\u0646 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631"), /* @__PURE__ */ import_react.default.createElement("p", { className: "pw-reset-desc" }, "\u0627\u0633\u062A\u0631\u062C\u0639 \u062D\u0633\u0627\u0628\u0643 \u0641\u064A 3 \u062E\u0637\u0648\u0627\u062A \u0633\u0631\u064A\u0639\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0643\u0648\u062F \u062A\u062D\u0642\u0642 \u064A\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 \u0628\u0631\u064A\u062F\u0643 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A."), /* @__PURE__ */ import_react.default.createElement("div", { className: "pw-reset-steps", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "pw-reset-dot active", "data-step-dot": "1" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "pw-reset-dot", "data-step-dot": "2" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "pw-reset-dot", "data-step-dot": "3" })), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "pw-reset-feedback",
      id: "pwResetFeedback",
      role: "alert",
      "aria-live": "polite"
    }
  ), /* @__PURE__ */ import_react.default.createElement(
    "form",
    {
      id: "pwResetStep1Form",
      className: "pw-reset-step active",
      "data-step": "1"
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "pwResetPhone" }, "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 \u0627\u0644\u0645\u0633\u062C\u0644"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "tel",
        id: "pwResetPhone",
        placeholder: "010xxxxxxxx",
        dir: "ltr",
        required: true
      }
    )),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "pwResetEmail" }, "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0627\u0644\u0643\u0648\u062F"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "email",
        id: "pwResetEmail",
        placeholder: "example@gmail.com",
        dir: "ltr",
        required: true
      }
    )),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "pw-reset-actions" }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "submit",
        id: "pwResetSendBtn",
        className: "edge-button edge-button--primary btn-fill"
      },
      "\u0625\u0631\u0633\u0627\u0644 \u0643\u0648\u062F \u0627\u0644\u062A\u062D\u0642\u0642"
    ), /* @__PURE__ */ import_react.default.createElement("a", { href: "login", className: "edge-button edge-button--secondary" }, "\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"))
  ), /* @__PURE__ */ import_react.default.createElement("form", { id: "pwResetStep2Form", className: "pw-reset-step", "data-step": "2" }, /* @__PURE__ */ import_react.default.createElement("p", { className: "pw-reset-desc", style: { marginBottom: "14px" } }, "\u0623\u062F\u062E\u0644 \u0627\u0644\u0643\u0648\u062F \u0627\u0644\u0645\u0643\u0648\u0646 \u0645\u0646 \u062D\u0631\u0648\u0641 \u0648\u0623\u0631\u0642\u0627\u0645 \u0648\u0627\u0644\u0630\u064A \u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 ", /* @__PURE__ */ import_react.default.createElement("b", { id: "pwResetEmailHint", dir: "ltr" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "pwResetCode" }, "\u0643\u0648\u062F \u0627\u0644\u062A\u062D\u0642\u0642"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      id: "pwResetCode",
      className: "pw-reset-code-input",
      placeholder: "A7K2M9X4",
      dir: "ltr",
      maxLength: "12",
      autoComplete: "one-time-code",
      required: true
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "pw-reset-actions" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "submit",
      id: "pwResetVerifyBtn",
      className: "edge-button edge-button--primary btn-fill"
    },
    "\u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0643\u0648\u062F"
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      id: "pwResetBackToStep1",
      className: "edge-button edge-button--secondary"
    },
    "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0628\u0631\u064A\u062F \u0623\u0648 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0625\u0631\u0633\u0627\u0644"
  ))), /* @__PURE__ */ import_react.default.createElement("form", { id: "pwResetStep3Form", className: "pw-reset-step", "data-step": "3" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "pwResetNewPassword" }, "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 (8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)"), /* @__PURE__ */ import_react.default.createElement("div", { className: "password-field" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "password",
      id: "pwResetNewPassword",
      placeholder: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062C\u062F\u064A\u062F\u0629",
      minLength: "8",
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
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", { htmlFor: "pwResetConfirmPassword" }, "\u062A\u0623\u0643\u064A\u062F \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062C\u062F\u064A\u062F\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "password-field" }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "password",
      id: "pwResetConfirmPassword",
      placeholder: "\u0623\u0639\u062F \u0643\u062A\u0627\u0628\u0629 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",
      minLength: "8",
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
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "pw-reset-actions" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "submit",
      id: "pwResetSaveBtn",
      className: "edge-button edge-button--primary btn-fill"
    },
    "\u062D\u0641\u0638 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u062C\u062F\u064A\u062F\u0629"
  ))))), /* @__PURE__ */ import_react.default.createElement(
    "section",
    {
      className: "auth-left pw-auth-left bastahalk-showcase",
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
          id: "pwPortalGrad",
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
          id: "pwPortalRim",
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
          fill: "url(#pwPortalRim)"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M144 36C114 36 90 60 90 90C90 109 100 126 115 136L92 244H204L181 136C196 126 206 109 206 90C206 60 182 36 152 36H144Z",
          fill: "url(#pwPortalGrad)"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "circle",
        {
          cx: "148",
          cy: "112",
          r: "28",
          fill: "#93c5fd",
          fillOpacity: "0.38"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "rect",
        {
          x: "128",
          y: "128",
          width: "40",
          height: "56",
          rx: "12",
          fill: "#93c5fd",
          fillOpacity: "0.55"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M138 128V112C138 106 143 101 149 101C155 101 160 106 160 112V128",
          stroke: "#1a6bdb",
          strokeWidth: "7",
          strokeLinecap: "round"
        }
      )
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "showcase-brand-block" }, /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        src: "/imges/logo-dark-mode.png",
        alt: "EDGE Academy",
        className: "showcase-logo"
      }
    ), /* @__PURE__ */ import_react.default.createElement("p", { className: "showcase-tagline" }, "\u0645\u0646\u0635\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629 \u062A\u0633\u0627\u0639\u062F\u0643 \u062A\u0630\u0627\u0643\u0631 \u0635\u062D \u0648\u062A\u0648\u0635\u0644 \u0644\u0623\u0639\u0644\u0649 \u062F\u0631\u062C\u0627\u062A\u0643 \u0628\u0643\u0644 \u0633\u0647\u0648\u0644\u0629 \u0648\u0631\u0627\u062D\u0629.")))
  )));
}
