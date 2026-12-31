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

// frontend/pages/admin-login.jsx
var admin_login_exports = {};
__export(admin_login_exports, {
  default: () => Page
});
module.exports = __toCommonJS(admin_login_exports);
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
        strokeLinejoin: "round"
      },
      /* @__PURE__ */ import_react.default.createElement("circle", { cx: "12", cy: "12", r: "10" }),
      /* @__PURE__ */ import_react.default.createElement("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
      /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
    )
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "header-left" }, /* @__PURE__ */ import_react.default.createElement("nav", { className: "header-actions" }, /* @__PURE__ */ import_react.default.createElement(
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
  ))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "auth-page" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "auth-left" }, /* @__PURE__ */ import_react.default.createElement("img", { src: "imges/st2.jpg", alt: "\u0634\u0639\u0627\u0631 \u0627\u0644\u0625\u062F\u0627\u0631\u0629", className: "hero-image" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "auth-left-content" }, /* @__PURE__ */ import_react.default.createElement("h1", null, "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u0634\u0631\u0641\u064A\u0646 \u0648\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0648\u0627\u0644\u062A\u062D\u0643\u0645 \u0627\u0644\u0634\u0627\u0645\u0644 \u0641\u064A \u0645\u0646\u0635\u0629 EDGE Academy \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629."))), /* @__PURE__ */ import_react.default.createElement("div", { className: "auth-right" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-panel", style: { paddingTop: "0" } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "auth-logo" }, /* @__PURE__ */ import_react.default.createElement("span", null, "EDGE Academy - \u0627\u0644\u0625\u062F\u0627\u0631\u0629")), /* @__PURE__ */ import_react.default.createElement("p", { className: "form-subtitle" }, "\u062A\u0633\u062C\u064A\u0644 \u062F\u062E\u0648\u0644 \u0627\u0644\u0645\u0634\u0631\u0641\u064A\u0646"), /* @__PURE__ */ import_react.default.createElement("p", { className: "form-note" }, "\u064A\u0631\u062C\u0649 \u0625\u062F\u062E\u0627\u0644 \u0647\u0627\u062A\u0641 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0644\u0644\u062F\u062E\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0644\u0648\u062D\u0629."), /* @__PURE__ */ import_react.default.createElement(
    "form",
    {
      onSubmit: function(event) {
        const result = function(event2) {
          return handleAdminLogin(event2);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0647\u0627\u062A\u0641 \u0627\u0644\u0625\u062F\u0627\u0631\u0629"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "tel",
        name: "phone",
        id: "adminPhone",
        placeholder: "\u0645\u062B\u0627\u0644: 01234567890",
        required: true
      }
    )),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631"), /* @__PURE__ */ import_react.default.createElement("div", { className: "password-field" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "password",
        name: "password",
        id: "adminPassword",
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
        className: "edge-button edge-button--primary btn-fill",
        style: { width: "100%", fontWeight: "700" }
      },
      "\u062F\u062E\u0648\u0644 \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645 \u{1F511}"
    )
  )))));
}
