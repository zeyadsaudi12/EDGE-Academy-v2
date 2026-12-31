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

// frontend/pages/assistant-hub.jsx
var assistant_hub_exports = {};
__export(assistant_hub_exports, {
  default: () => Page
});
module.exports = __toCommonJS(assistant_hub_exports);
var import_react = __toESM(require("react"));
function Page() {
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "hub-wrap" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "hub-header" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "hub-logo" }, "\u{1F393}"), /* @__PURE__ */ import_react.default.createElement("h1", null, "\u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643 \u0641\u064A \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0645\u0633\u0627\u0639\u062F"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0627\u062E\u062A\u0631 \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0630\u064A \u062A\u0631\u064A\u062F \u0627\u0644\u062F\u062E\u0648\u0644 \u0625\u0644\u064A\u0647"), /* @__PURE__ */ import_react.default.createElement("div", { className: "user-chip" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user-check" }), /* @__PURE__ */ import_react.default.createElement("span", { id: "userName" }, "\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."))), /* @__PURE__ */ import_react.default.createElement("div", { className: "cards-grid" }, /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      href: "assistant-dashboard",
      className: "hub-card exams-full",
      style: {
        borderColor: "rgba(26,107,219,0.35)",
        background: "linear-gradient(135deg, rgba(26,107,219,0.12), rgba(0,184,148,0.08))",
        marginBottom: "4px"
      }
    },
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "card-badge",
        style: { background: "#1a6bdb", color: "#fff" }
      },
      "\u062C\u062F\u064A\u062F \u{1F4CA}"
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "card-icon",
        style: {
          background: "rgba(26,107,219,0.18)",
          color: "#4f8ef7"
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-layout-dashboard" })
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "card-content" }, /* @__PURE__ */ import_react.default.createElement("h3", { style: { color: "#4f8ef7" } }, "\u0644\u0648\u062D\u0629 \u0645\u062A\u0627\u0628\u0639\u0629 \u0648\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628 (Assistant Dashboard)"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0645\u062A\u0627\u0628\u0639\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u060C \u0633\u062C\u0644\u0627\u062A \u0627\u0644\u062D\u0636\u0648\u0631 \u0641\u064A \u0627\u0644\u0633\u0646\u0627\u062A\u0631\u060C \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\u060C \u0648\u0627\u0644\u062A\u0641\u0627\u0639\u0644 \u0648\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629")),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "card-arrow", style: { color: "#4f8ef7" } }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chevron-left" }))
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "attendance", className: "hub-card attendance" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "card-badge" }, "\u{1F4F2} QR"), /* @__PURE__ */ import_react.default.createElement("div", { className: "card-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-scan" })), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u062A\u062D\u0636\u064A\u0631 \u0637\u0644\u0627\u0628 \u0627\u0644\u0633\u0646\u062A\u0631 \u0639\u0628\u0631 \u0645\u0633\u062D QR \u0623\u0648 \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0643\u0648\u062F \u064A\u062F\u0648\u064A\u0627\u064B")), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant", className: "hub-card questions" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "card-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-messages" })), /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0627\u0633\u062A\u0639\u0631\u0627\u0636 \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u0627\u0644\u0631\u062F \u0639\u0644\u064A\u0647\u0645 \u0639\u0628\u0631 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628")), /* @__PURE__ */ import_react.default.createElement("a", { href: "assistant-exams", className: "hub-card exams exams-full" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "card-badge",
      style: {
        background: "rgba(6,214,160,0.2)",
        color: "var(--green)",
        border: "1px solid rgba(6,214,160,0.3)"
      }
    },
    "\u062C\u062F\u064A\u062F"
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "card-icon" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-clipboard-check" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "card-content" }, /* @__PURE__ */ import_react.default.createElement("h3", null, "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0627\u0633\u062A\u0639\u0631\u0627\u0636 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633 \u0648\u0645\u0631\u0627\u062D\u0644\u0647\u0627\u060C \u0645\u062A\u0627\u0628\u0639\u0629 \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0637\u0644\u0627\u0628\u060C \u062A\u0635\u062D\u064A\u062D \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0642\u0627\u0644\u064A\u0629 \u0648\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0644\u0644\u0637\u0644\u0627\u0628")), /* @__PURE__ */ import_react.default.createElement("div", { className: "card-arrow" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chevron-left" })))), /* @__PURE__ */ import_react.default.createElement("div", { className: "logout-row" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "logout-btn",
      onClick: function(event) {
        const result = function(event2) {
          doLogout();
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-logout" }),
    " \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C\n        "
  ))));
}
