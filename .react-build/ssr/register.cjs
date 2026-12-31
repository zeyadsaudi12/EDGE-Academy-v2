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

// frontend/pages/register.jsx
var register_exports = {};
__export(register_exports, {
  default: () => Page
});
module.exports = __toCommonJS(register_exports);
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
      href: "login",
      className: "edge-button edge-button--secondary btn-outline"
    },
    "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
  ), /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "edge-button edge-button--primary btn-fill" }, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement("div", { className: "theme-capsule", "aria-label": "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0645\u0638\u0647\u0631" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "theme-toggle",
      "aria-label": "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646",
      "aria-pressed": "false",
      title: "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646"
    }
  ))))), /* @__PURE__ */ import_react.default.createElement("main", { className: "auth-page auth-register-page" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "auth-right" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-panel auth-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "auth-back-home-row" }, /* @__PURE__ */ import_react.default.createElement("a", { href: "/", className: "auth-back-home-btn" }, "\u2190 \u0627\u0644\u0631\u062C\u0648\u0639 \u0644\u0644\u0631\u0626\u064A\u0633\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement("div", { className: "register-progress", "aria-live": "polite" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "register-progress-meta" }, /* @__PURE__ */ import_react.default.createElement("span", { id: "register-step-title" }, "\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u0623\u0648\u0644\u0649"), /* @__PURE__ */ import_react.default.createElement("strong", { id: "register-progress-value" }, "33%")), /* @__PURE__ */ import_react.default.createElement("div", { className: "register-progress-track" }, /* @__PURE__ */ import_react.default.createElement("span", { id: "register-progress-bar", style: { width: "33%" } }))), /* @__PURE__ */ import_react.default.createElement("div", { className: "auth-brand" }, /* @__PURE__ */ import_react.default.createElement(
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
  )), /* @__PURE__ */ import_react.default.createElement("p", { className: "form-subtitle" }, "\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F"), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "registration-type-switch",
      role: "tablist",
      "aria-label": "\u0646\u0648\u0639 \u0627\u0644\u062A\u0633\u062C\u064A\u0644"
    },
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "registration-type active",
        role: "tab",
        "aria-selected": "true",
        onClick: function(event) {
          const result = function(event2) {
            setRegistrationType("student", this);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" }),
      " \u062A\u0633\u062C\u064A\u0644 \u0643\u0637\u0627\u0644\u0628\n                    "
    ),
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "registration-type",
        role: "tab",
        "aria-selected": "false",
        onClick: function(event) {
          const result = function(event2) {
            setRegistrationType("teacher", this);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chalkboard-teacher" }),
      " \u0627\u0646\u0636\u0645 \u0643\u0634\u0631\u064A\u0643 / \u0645\u062D\u0627\u0636\u0631 / \u0634\u0631\u0643\u0629\n                    "
    )
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "steps-indicator", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "step active", "data-step": "1" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "step-number" }, "1"), /* @__PURE__ */ import_react.default.createElement("span", { className: "step-label" }, "\u0634\u062E\u0635\u064A")), /* @__PURE__ */ import_react.default.createElement("div", { className: "step-line" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "step", "data-step": "2" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "step-number" }, "2"), /* @__PURE__ */ import_react.default.createElement("span", { className: "step-label" }, "\u0623\u0643\u0627\u062F\u064A\u0645\u064A")), /* @__PURE__ */ import_react.default.createElement("div", { className: "step-line" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "step", "data-step": "3" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "step-number" }, "3"), /* @__PURE__ */ import_react.default.createElement("span", { className: "step-label" }, "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631"))), /* @__PURE__ */ import_react.default.createElement(
    "form",
    {
      id: "teacherApplicationForm",
      className: "teacher-application-form",
      hidden: true,
      onSubmit: function(event) {
        const result = function(event2) {
          return handleTeacherApplication(event2);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-application-intro" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-user-check" }), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0627\u0646\u0636\u0645 \u0644\u0634\u0628\u0643\u0629 \u0634\u0631\u0643\u0627\u0621 EDGE Academy"), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0633\u0648\u0627\u0621 \u0643\u0646\u062A \u0645\u062F\u0631\u0633\u0627\u064B \u0623\u0648 \u062F\u0643\u062A\u0648\u0631\u0627\u064B \u062C\u0627\u0645\u0639\u064A\u0627\u064B \u0623\u0648\n                                \u0634\u0631\u0643\u0629 \u062A\u062F\u0631\u064A\u0628\u064A\u0629\u060C \u0627\u0646\u0634\u0631 \u0643\u0648\u0631\u0633\u0627\u062A\u0643 \u0644\u0622\u0644\u0627\u0641 \u0627\u0644\u0637\u0644\u0627\u0628."))),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement(
      "label",
      {
        style: {
          fontWeight: "800",
          marginBottom: "8px",
          display: "block"
        }
      },
      "\u0635\u0641\u0629 \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u0644\u0644\u0645\u0646\u0635\u0629 *"
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "provider-type-chips" }, /* @__PURE__ */ import_react.default.createElement(
      "label",
      {
        className: "provider-type-chip active",
        id: "chipProviderTeacher",
        onClick: function(event) {
          const result = function(event2) {
            onApplicantTypeChange("teacher");
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "radio",
          name: "applicantType",
          defaultValue: "teacher",
          defaultChecked: true
        }
      ),
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" }),
      /* @__PURE__ */ import_react.default.createElement("span", null, "\u0645\u062F\u0631\u0633 \u0633\u0646\u062A\u0631 / \u0645\u062F\u0631\u0633\u0629")
    ), /* @__PURE__ */ import_react.default.createElement(
      "label",
      {
        className: "provider-type-chip",
        id: "chipProviderProfessor",
        onClick: function(event) {
          const result = function(event2) {
            onApplicantTypeChange("professor");
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "radio",
          name: "applicantType",
          defaultValue: "professor"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-certificate" }),
      /* @__PURE__ */ import_react.default.createElement("span", null, "\u062F\u0643\u062A\u0648\u0631 / \u0645\u062D\u0627\u0636\u0631 \u062C\u0627\u0645\u0639\u064A")
    ), /* @__PURE__ */ import_react.default.createElement(
      "label",
      {
        className: "provider-type-chip",
        id: "chipProviderCompany",
        onClick: function(event) {
          const result = function(event2) {
            onApplicantTypeChange("company");
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "radio",
          name: "applicantType",
          defaultValue: "company"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-building-community" }),
      /* @__PURE__ */ import_react.default.createElement("span", null, "\u0634\u0631\u0643\u0629 / \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u062A\u062F\u0631\u064A\u0628")
    ))),
    /* @__PURE__ */ import_react.default.createElement("div", { id: "professorFieldsGroup", style: { display: "none" } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0644\u0642\u0628 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A *"), /* @__PURE__ */ import_react.default.createElement("select", { name: "profTitle" }, /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062F\u0643\u062A\u0648\u0631" }, "\u062F\u0643\u062A\u0648\u0631 (\u062F.)"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0623\u0633\u062A\u0627\u0630 \u062F\u0643\u062A\u0648\u0631" }, "\u0623\u0633\u062A\u0627\u0630 \u062F\u0643\u062A\u0648\u0631 (\u0623.\u062F.)"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0645\u062F\u0631\u0633 \u0645\u0633\u0627\u0639\u062F" }, "\u0645\u062F\u0631\u0633 \u0645\u0633\u0627\u0639\u062F (\u0645.\u0645.)"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0645\u0639\u064A\u062F / \u0628\u0627\u062D\u062B" }, "\u0645\u0639\u064A\u062F / \u0628\u0627\u062D\u062B"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0645\u062D\u0627\u0636\u0631 \u0645\u0639\u062A\u0645\u062F" }, "\u0645\u062D\u0627\u0636\u0631 \u0645\u0639\u062A\u0645\u062F"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u0643\u0644\u064A\u0629 \u0648\u0627\u0644\u0642\u0633\u0645 *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        name: "profOrganization",
        placeholder: "\u0645\u062B\u0627\u0644: \u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0642\u0627\u0647\u0631\u0629 - \u0643\u0644\u064A\u0629 \u0627\u0644\u0647\u0646\u062F\u0633\u0629"
      }
    )))),
    /* @__PURE__ */ import_react.default.createElement("div", { id: "companyFieldsGroup", style: { display: "none" } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0633\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u062A\u062F\u0631\u064A\u0628\u064A *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        name: "companyName",
        placeholder: "\u0645\u062B\u0627\u0644: \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u062A\u064A\u0643 \u0644\u0644\u062A\u062F\u0631\u064A\u0628 \u0627\u0644\u062A\u0642\u0646\u064A"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0645\u0648\u0642\u0639 \u0627\u0644\u0634\u0631\u0643\u0629 \u0623\u0648 \u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0648\u0634\u064A\u0627\u0644 \u0645\u064A\u062F\u064A\u0627 *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        name: "companyWebsite",
        placeholder: "https://example.com \u0623\u0648 \u0631\u0627\u0628\u0637 \u0635\u0641\u062D\u0629 \u0644\u064A\u0646\u0643\u062F\u0625\u0646 / \u0641\u064A\u0633\u0628\u0648\u0643"
      }
    )))),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", { id: "applicantNameLabel" }, "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0631\u0628\u0627\u0639\u064A *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        name: "fullName",
        placeholder: "\u0645\u062B\u0627\u0644: \u0645\u062D\u0645\u062F \u0623\u062D\u0645\u062F \u0639\u0644\u064A \u0625\u0628\u0631\u0627\u0647\u064A\u0645",
        autoComplete: "name",
        required: true
      }
    ), /* @__PURE__ */ import_react.default.createElement("small", { id: "applicantNameHelp" }, "\u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0623\u0648 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629.")), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group", id: "teacherSubjectGroup" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 *"), /* @__PURE__ */ import_react.default.createElement("select", { name: "subject", id: "teacherSubjectSelect" }, /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0627\u062F\u0629"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629" }, "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629" }, "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A" }, "\u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0639\u0644\u0648\u0645" }, "\u0627\u0644\u0639\u0644\u0648\u0645"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0641\u064A\u0632\u064A\u0627\u0621" }, "\u0627\u0644\u0641\u064A\u0632\u064A\u0627\u0621"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0643\u064A\u0645\u064A\u0627\u0621" }, "\u0627\u0644\u0643\u064A\u0645\u064A\u0627\u0621"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0623\u062D\u064A\u0627\u0621" }, "\u0627\u0644\u0623\u062D\u064A\u0627\u0621"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u062C\u064A\u0648\u0644\u0648\u062C\u064A\u0627" }, "\u0627\u0644\u062C\u064A\u0648\u0644\u0648\u062C\u064A\u0627"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u062A\u0627\u0631\u064A\u062E" }, "\u0627\u0644\u062A\u0627\u0631\u064A\u062E"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u062C\u063A\u0631\u0627\u0641\u064A\u0627" }, "\u0627\u0644\u062C\u063A\u0631\u0627\u0641\u064A\u0627"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0641\u0644\u0633\u0641\u0629 \u0648\u0627\u0644\u0645\u0646\u0637\u0642" }, "\u0627\u0644\u0641\u0644\u0633\u0641\u0629 \u0648\u0627\u0644\u0645\u0646\u0637\u0642"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0639\u0644\u0645 \u0627\u0644\u0646\u0641\u0633 \u0648\u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639" }, "\u0639\u0644\u0645 \u0627\u0644\u0646\u0641\u0633 \u0648\u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629" }, "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629" }, "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629" }, "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0628\u0631\u0645\u062C\u0629" }, "\u0627\u0644\u0628\u0631\u0645\u062C\u0629"))), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "form-group",
        id: "customSpecialtyGroup",
        style: { display: "none" }
      },
      /* @__PURE__ */ import_react.default.createElement("label", { id: "customSpecialtyLabel" }, "\u0627\u0644\u0645\u0642\u0631\u0631 \u0627\u0644\u062C\u0627\u0645\u0639\u064A \u0623\u0648 \u0645\u062C\u0627\u0644 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 *"),
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "text",
          name: "customSpecialty",
          id: "customSpecialtyInput",
          placeholder: "\u0645\u062B\u0627\u0644: \u0647\u064A\u0627\u0643\u0644 \u0628\u064A\u0627\u0646\u0627\u062A\u060C \u062A\u0633\u0648\u064A\u0642 \u0631\u0642\u0645\u064A..."
        }
      )
    )),
    /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "form-group teacher-photo-upload",
        style: { position: "relative" }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          htmlFor: "teacherApplicationPhoto",
          id: "applicantPhotoLabel"
        },
        "\u0635\u0648\u0631\u0629 \u0634\u062E\u0635\u064A\u0629 \u0648\u0627\u0636\u062D\u0629 *"
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          htmlFor: "teacherApplicationPhoto",
          className: "custom-file-dropzone",
          id: "customPhotoDropzone"
        },
        /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-cloud-upload" }),
        /* @__PURE__ */ import_react.default.createElement("span", { id: "customPhotoFileName" }, "\u0627\u0636\u063A\u0637 \u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0635\u0648\u0631\u0629 \u0623\u0648 \u0634\u0639\u0627\u0631 (JPG / PNG / WEBP)")
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          id: "teacherApplicationPhoto",
          type: "file",
          name: "photo",
          accept: "image/jpeg,image/png,image/webp",
          required: true,
          style: {
            position: "absolute",
            width: "1px",
            height: "1px",
            opacity: "0",
            pointerEvents: "none"
          },
          onChange: function(event) {
            const result = function(event2) {
              document.getElementById(
                "customPhotoFileName"
              ).textContent = this.files[0] ? "\u2705 " + this.files[0].name : "\u0627\u0636\u063A\u0637 \u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0635\u0648\u0631\u0629 \u0623\u0648 \u0634\u0639\u0627\u0631 (JPG / PNG / WEBP)";
              document.getElementById("customPhotoDropzone").classList.toggle("has-file", Boolean(this.files[0]));
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }
        }
      )
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "grades-box-container", id: "teacherGradeFieldset" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "grades-box-header" }, /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement(
      "i",
      {
        className: "ti ti-layers-subtract",
        style: { color: "#3d8ef0" }
      }
    ), " \u0627\u0644\u0645\u0631\u0627\u062D\u0644 \u0627\u0644\u062A\u064A \u062A\u062F\u0631\u0651\u0633 \u0644\u0647\u0627\n                                *"), /* @__PURE__ */ import_react.default.createElement("span", { className: "grades-sub-hint" }, "\u0627\u062E\u062A\u0631 \u0645\u0631\u062D\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0623\u0648 \u0623\u0643\u062B\u0631")), /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-grade-options" }, /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-chip" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "checkbox",
        name: "teacherGrades",
        defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A",
        onChange: function(event) {
          const result = function(event2) {
            this.closest(".grade-chip").classList.toggle(
              "active",
              this.checked
            );
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-custom-check" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-title" }, "\u0623\u0648\u0644\u0649 \u0625\u0639\u062F\u0627\u062F\u064A")), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-chip" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "checkbox",
        name: "teacherGrades",
        defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A",
        onChange: function(event) {
          const result = function(event2) {
            this.closest(".grade-chip").classList.toggle(
              "active",
              this.checked
            );
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-custom-check" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-title" }, "\u062B\u0627\u0646\u064A\u0629 \u0625\u0639\u062F\u0627\u062F\u064A")), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-chip" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "checkbox",
        name: "teacherGrades",
        defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A",
        onChange: function(event) {
          const result = function(event2) {
            this.closest(".grade-chip").classList.toggle(
              "active",
              this.checked
            );
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-custom-check" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-title" }, "\u062B\u0627\u0644\u062B\u0629 \u0625\u0639\u062F\u0627\u062F\u064A")), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-chip" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "checkbox",
        name: "teacherGrades",
        defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A",
        onChange: function(event) {
          const result = function(event2) {
            this.closest(".grade-chip").classList.toggle(
              "active",
              this.checked
            );
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-custom-check" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-title" }, "\u0623\u0648\u0644\u0649 \u062B\u0627\u0646\u0648\u064A")), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-chip" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "checkbox",
        name: "teacherGrades",
        defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A",
        onChange: function(event) {
          const result = function(event2) {
            this.closest(".grade-chip").classList.toggle(
              "active",
              this.checked
            );
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-custom-check" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-title" }, "\u062B\u0627\u0646\u064A\u0629 \u062B\u0627\u0646\u0648\u064A")), /* @__PURE__ */ import_react.default.createElement("label", { className: "grade-chip" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "checkbox",
        name: "teacherGrades",
        defaultValue: "\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A",
        onChange: function(event) {
          const result = function(event2) {
            this.closest(".grade-chip").classList.toggle(
              "active",
              this.checked
            );
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-custom-check" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "chip-title" }, "\u062B\u0627\u0644\u062B\u0629 \u062B\u0627\u0646\u0648\u064A")))),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644 *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "email",
        name: "email",
        autoComplete: "email",
        inputMode: "email",
        placeholder: "name@example.com",
        required: true
      }
    ))),
    /* @__PURE__ */ import_react.default.createElement(
      "small",
      {
        className: "form-hint",
        style: { display: "block", margin: "0 0 12px" }
      },
      "\u0628\u0639\u062F \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0633\u062A\u0635\u0644\u0643 \u0628\u064A\u0627\u0646\u0627\u062A \u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\n                        \u0648\u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u0628\u0631\u064A\u062F. \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u062D\u0627\u0644\u064A\u0627\u064B \u0628\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641."
    ),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0631\u0642\u0645 \u0627\u0644\u062A\u0648\u0627\u0635\u0644 *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "tel",
        name: "phone",
        inputMode: "numeric",
        maxLength: "11",
        placeholder: "01xxxxxxxxx",
        required: true
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 *"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "tel",
        name: "whatsapp",
        inputMode: "numeric",
        maxLength: "11",
        placeholder: "01xxxxxxxxx",
        required: true
      }
    ))),
    /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "submit",
        className: "btn-red teacher-application-submit"
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-send" }),
      " \u0625\u0631\u0633\u0627\u0644\n                        \u0637\u0644\u0628 \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645"
    )
  ), /* @__PURE__ */ import_react.default.createElement(
    "form",
    {
      id: "registrationForm",
      onSubmit: function(event) {
        const result = function(event2) {
          return handleRegister(event2);
        }.call(event.currentTarget, event);
        if (result === false) event.preventDefault();
      }
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-step active", "data-step": "1" }, /* @__PURE__ */ import_react.default.createElement("p", { className: "form-note" }, "\u0623\u0648\u0644\u0627\u064B: \u0623\u0643\u0645\u0644 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0627\u0644\u0634\u062E\u0635\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u062B\u0644\u0627\u062B\u064A \u0623\u0648 \u0627\u0644\u0631\u0628\u0627\u0639\u064A \u0628\u0627\u0644\u0643\u0627\u0645\u0644*"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        name: "fullName",
        placeholder: "\u0645\u062B\u0627\u0644: \u0632\u064A\u0627\u062F \u0645\u062D\u0645\u062F \u0623\u062D\u0645\u062F \u0639\u0628\u062F \u0627\u0644\u0644\u0647",
        autoComplete: "name",
        lang: "ar",
        "data-arabic-name": "",
        required: true
      }
    ), /* @__PURE__ */ import_react.default.createElement("small", null, "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643 \u0627\u0644\u0639\u0631\u0628\u064A \u0645\u0646 \u062B\u0644\u0627\u062B \u0623\u0648 \u0623\u0631\u0628\u0639 \u0643\u0644\u0645\u0627\u062A")), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0642\u0648\u0645\u064A* (14 \u0631\u0642\u0645)"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        id: "nationalId",
        name: "nationalId",
        placeholder: "\u0627\u062F\u062E\u0644 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0642\u0648\u0645\u064A \u0627\u0644\u0645\u0643\u0648\u0646 \u0645\u0646 14 \u0631\u0642\u0645",
        maxLength: "14",
        required: true
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0645\u064A\u0644\u0627\u062F*"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "date",
        id: "birthDate",
        name: "birthDate",
        required: true
      }
    ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641*"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "tel",
        name: "phone",
        placeholder: "\u0627\u062F\u062E\u0644 \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641",
        maxLength: "11",
        required: true
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", { id: "parentPhoneLabel" }, "\u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631*"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "tel",
        name: "parentPhone",
        id: "parentPhoneInput",
        placeholder: "\u0627\u062F\u062E\u0644 \u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631",
        maxLength: "11",
        required: true
      }
    ), /* @__PURE__ */ import_react.default.createElement(
      "small",
      {
        id: "parentPhoneHelp",
        style: {
          display: "none",
          color: "var(--txt2, #61718f)",
          marginTop: "4px"
        }
      },
      "\u0627\u062E\u062A\u064A\u0627\u0631\u064A \u0644\u0637\u0644\u0627\u0628\n                                    \u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A."
    )))),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-step", "data-step": "2" }, /* @__PURE__ */ import_react.default.createElement("p", { className: "form-note" }, "\u062B\u0627\u0646\u064A\u0627\u064B: \u0623\u0643\u0645\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u062E\u0627\u0635\u0629 \u0628\u0643"), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629*"), /* @__PURE__ */ import_react.default.createElement("div", { className: "search-select", id: "governoratePicker" }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "search-select-trigger",
        id: "governorateTrigger",
        role: "combobox",
        "aria-expanded": "false",
        "aria-haspopup": "listbox",
        "aria-controls": "governorateOptions",
        "aria-label": "\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"
      },
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-map-pin", "aria-hidden": "true" }),
      /* @__PURE__ */ import_react.default.createElement("span", { id: "governorateSelectedLabel" }, "\u0627\u062E\u062A\u0631 \u0645\u062D\u0627\u0641\u0638\u062A\u0643"),
      /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-chevron-down", "aria-hidden": "true" })
    ), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "search-select-dropdown",
        id: "governorateDropdown",
        hidden: true
      },
      /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          type: "search",
          className: "search-select-search",
          id: "governorateSearch",
          placeholder: "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629...",
          autoComplete: "off",
          "aria-label": "\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "search-select-options",
          id: "governorateOptions",
          role: "listbox",
          "aria-label": "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0627\u062A"
        }
      )
    ), /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        id: "governorateSelect",
        name: "governorate",
        className: "search-select-native",
        required: true,
        tabIndex: "-1",
        "aria-hidden": "true"
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0627\u062E\u062A\u0631 \u0645\u062D\u0627\u0641\u0638\u062A\u0643"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629" }, "\u0627\u0644\u0642\u0627\u0647\u0631\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u062C\u064A\u0632\u0629" }, "\u0627\u0644\u062C\u064A\u0632\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629" }, "\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u062F\u0642\u0647\u0644\u064A\u0629" }, "\u0627\u0644\u062F\u0642\u0647\u0644\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0628\u062D\u064A\u0631\u0629" }, "\u0627\u0644\u0628\u062D\u064A\u0631\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0634\u0631\u0642\u064A\u0629" }, "\u0627\u0644\u0634\u0631\u0642\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0642\u0644\u064A\u0648\u0628\u064A\u0629" }, "\u0627\u0644\u0642\u0644\u064A\u0648\u0628\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u063A\u0631\u0628\u064A\u0629" }, "\u0627\u0644\u063A\u0631\u0628\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0645\u0646\u0648\u0641\u064A\u0629" }, "\u0627\u0644\u0645\u0646\u0648\u0641\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0643\u0641\u0631 \u0627\u0644\u0634\u064A\u062E" }, "\u0643\u0641\u0631 \u0627\u0644\u0634\u064A\u062E"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062F\u0645\u064A\u0627\u0637" }, "\u062F\u0645\u064A\u0627\u0637"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0628\u0648\u0631\u0633\u0639\u064A\u062F" }, "\u0628\u0648\u0631\u0633\u0639\u064A\u062F"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A\u0629" }, "\u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0633\u0648\u064A\u0633" }, "\u0627\u0644\u0633\u0648\u064A\u0633"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0634\u0645\u0627\u0644 \u0633\u064A\u0646\u0627\u0621" }, "\u0634\u0645\u0627\u0644 \u0633\u064A\u0646\u0627\u0621"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0646\u0648\u0628 \u0633\u064A\u0646\u0627\u0621" }, "\u062C\u0646\u0648\u0628 \u0633\u064A\u0646\u0627\u0621"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0641\u064A\u0648\u0645" }, "\u0627\u0644\u0641\u064A\u0648\u0645"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0628\u0646\u064A \u0633\u0648\u064A\u0641" }, "\u0628\u0646\u064A \u0633\u0648\u064A\u0641"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0645\u0646\u064A\u0627" }, "\u0627\u0644\u0645\u0646\u064A\u0627"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0623\u0633\u064A\u0648\u0637" }, "\u0623\u0633\u064A\u0648\u0637"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0633\u0648\u0647\u0627\u062C" }, "\u0633\u0648\u0647\u0627\u062C"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0642\u0646\u0627" }, "\u0642\u0646\u0627"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0623\u0642\u0635\u0631" }, "\u0627\u0644\u0623\u0642\u0635\u0631"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0623\u0633\u0648\u0627\u0646" }, "\u0623\u0633\u0648\u0627\u0646"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0623\u062D\u0645\u0631" }, "\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0623\u062D\u0645\u0631"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0627\u0644\u0648\u0627\u062F\u064A \u0627\u0644\u062C\u062F\u064A\u062F" }, "\u0627\u0644\u0648\u0627\u062F\u064A \u0627\u0644\u062C\u062F\u064A\u062F"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0645\u0637\u0631\u0648\u062D" }, "\u0645\u0637\u0631\u0648\u062D")
    ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group", style: { marginBottom: "16px" } }, /* @__PURE__ */ import_react.default.createElement(
      "label",
      {
        style: {
          fontWeight: "800",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          marginBottom: "10px"
        }
      },
      "\n                                \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 ",
      /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#ef4444" } }, "*")
    ), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "none" }, "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "radio",
        name: "educationType",
        id: "eduRadioSchool",
        defaultValue: "school",
        defaultChecked: true,
        onChange: function(event) {
          const result = function(event2) {
            onEducationTypeChange("school");
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    ), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "radio",
        name: "educationType",
        id: "eduRadioUniversity",
        defaultValue: "university",
        onChange: function(event) {
          const result = function(event2) {
            onEducationTypeChange("university");
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      }
    )), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "stage-cards-grid",
        id: "stageCardsGrid",
        role: "radiogroup",
        "aria-label": "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"
      },
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "stage-option-card",
          "data-stage": "secondary",
          onClick: function(event) {
            const result = function(event2) {
              selectRegisterStage("secondary");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          "aria-pressed": "false"
        },
        /* @__PURE__ */ import_react.default.createElement("span", { className: "stage-option-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-school" })),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "stage-option-title" }, "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629")
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "stage-option-card",
          "data-stage": "prep",
          onClick: function(event) {
            const result = function(event2) {
              selectRegisterStage("prep");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          "aria-pressed": "false"
        },
        /* @__PURE__ */ import_react.default.createElement("span", { className: "stage-option-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-book" })),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "stage-option-title" }, "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A\u0629")
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "stage-option-card",
          "data-stage": "university",
          onClick: function(event) {
            const result = function(event2) {
              selectRegisterStage("university");
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          },
          "aria-pressed": "false"
        },
        /* @__PURE__ */ import_react.default.createElement("span", { className: "stage-option-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "ti ti-building" })),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "stage-option-title" }, "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062C\u0627\u0645\u0639\u064A\u0629")
      )
    )), /* @__PURE__ */ import_react.default.createElement("div", { id: "schoolFieldsContainer" }, /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        id: "schoolStageSelect",
        name: "schoolStage",
        style: { display: "none" },
        onChange: function(event) {
          const result = function(event2) {
            onSchoolStageChange(this.value);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "prep" }, "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "secondary" }, "\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629")
    ), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "form-group",
        id: "schoolGradeRow",
        style: { display: "none" }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "label",
        {
          style: {
            fontWeight: "800",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "10px"
          }
        },
        "\n                                    \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A ",
        /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#ef4444" } }, "*")
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "select",
        {
          id: "gradeSelect",
          name: "grade",
          style: { display: "none" },
          disabled: true
        },
        /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0627\u062E\u062A\u0631 \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A")
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "grade-pills-grid",
          id: "gradePillsGrid",
          role: "radiogroup",
          "aria-label": "\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"
        }
      )
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group", id: "sectionGroup" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0634\u0639\u0628\u0629*"), /* @__PURE__ */ import_react.default.createElement("select", { name: "section", required: true }, /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0627\u062E\u062A\u0631 \u0627\u0644\u0634\u0639\u0628\u0629"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0639\u0644\u0645\u064A \u0639\u0644\u0648\u0645" }, "\u0639\u0644\u0645\u064A \u0639\u0644\u0648\u0645"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0639\u0644\u0645\u064A \u0631\u064A\u0627\u0636\u0629" }, "\u0639\u0644\u0645\u064A \u0631\u064A\u0627\u0636\u0629"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0623\u062F\u0628\u064A" }, "\u0623\u062F\u0628\u064A"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group", id: "secondLanguageGroup" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629*"), /* @__PURE__ */ import_react.default.createElement("select", { name: "secondLanguage", required: true }, /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0627\u062E\u062A\u0631 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0641\u0631\u0646\u0633\u064A" }, "\u0641\u0631\u0646\u0633\u064A"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0625\u064A\u0637\u0627\u0644\u064A" }, "\u0625\u064A\u0637\u0627\u0644\u064A"), /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0623\u0644\u0645\u0627\u0646\u064A" }, "\u0623\u0644\u0645\u0627\u0646\u064A"))))), /* @__PURE__ */ import_react.default.createElement("div", { id: "universityFieldsContainer", style: { display: "none" } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0644\u062C\u0627\u0645\u0639\u0629 *"), /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        id: "universitySelect",
        name: "university",
        onChange: function(event) {
          const result = function(event2) {
            onUniversityChange(this.value);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u0627\u062E\u062A\u0631 \u0627\u0644\u062C\u0627\u0645\u0639\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0642\u0627\u0647\u0631\u0629" }, "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0642\u0627\u0647\u0631\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0639\u064A\u0646 \u0634\u0645\u0633" }, "\u062C\u0627\u0645\u0639\u0629 \u0639\u064A\u0646 \u0634\u0645\u0633"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u062D\u0644\u0648\u0627\u0646" }, "\u062C\u0627\u0645\u0639\u0629 \u062D\u0644\u0648\u0627\u0646"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629" }, "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629" }, "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0623\u0633\u064A\u0648\u0637" }, "\u062C\u0627\u0645\u0639\u0629 \u0623\u0633\u064A\u0648\u0637"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0632\u0642\u0627\u0632\u064A\u0642" }, "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0632\u0642\u0627\u0632\u064A\u0642"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0637\u0646\u0637\u0627" }, "\u062C\u0627\u0645\u0639\u0629 \u0637\u0646\u0637\u0627"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0628\u0646\u064A \u0633\u0648\u064A\u0641" }, "\u062C\u0627\u0645\u0639\u0629 \u0628\u0646\u064A \u0633\u0648\u064A\u0641"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0645\u0646\u064A\u0627" }, "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0645\u0646\u064A\u0627"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u062C\u0646\u0648\u0628 \u0627\u0644\u0648\u0627\u062F\u064A" }, "\u062C\u0627\u0645\u0639\u0629 \u062C\u0646\u0648\u0628 \u0627\u0644\u0648\u0627\u062F\u064A"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0641\u064A\u0648\u0645" }, "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0641\u064A\u0648\u0645"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0643\u0641\u0631 \u0627\u0644\u0634\u064A\u062E" }, "\u062C\u0627\u0645\u0639\u0629 \u0643\u0641\u0631 \u0627\u0644\u0634\u064A\u062E"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0623\u0632\u0647\u0631" }, "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0623\u0632\u0647\u0631"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0623\u0647\u0644\u064A\u0629 / \u062E\u0627\u0635\u0629" }, "\u062C\u0627\u0645\u0639\u0629 \u0623\u0647\u0644\u064A\u0629 / \u062E\u0627\u0635\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u062A\u0643\u0646\u0648\u0644\u0648\u062C\u064A\u0629" }, "\u062C\u0627\u0645\u0639\u0629 \u062A\u0643\u0646\u0648\u0644\u0648\u062C\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u062C\u0627\u0645\u0639\u0629 \u0639\u0631\u0628\u064A\u0629 / \u062F\u0648\u0644\u064A\u0629" }, "\u062C\u0627\u0645\u0639\u0629 \u0639\u0631\u0628\u064A\u0629 / \u062F\u0648\u0644\u064A\u0629"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "\u0623\u062E\u0631\u0649" }, "\u0623\u062E\u0631\u0649")
    ))), /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        className: "form-row",
        id: "otherUniversityRow",
        style: { display: "none" }
      },
      /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "form-group",
          id: "otherUniversityGroup",
          style: { display: "none" }
        },
        /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u062C\u0627\u0645\u0639\u0629 *"),
        /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            id: "otherUniversityInput",
            name: "otherUniversity",
            placeholder: "\u0645\u062B\u0627\u0644: \u062C\u0627\u0645\u0639\u0629 6 \u0623\u0643\u062A\u0648\u0628\u0631\u060C \u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0646\u064A\u0644..."
          }
        )
      )
    ))),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-step", "data-step": "3" }, /* @__PURE__ */ import_react.default.createElement("p", { className: "form-note" }, "\u062B\u0627\u0644\u062B\u0627\u064B: \u0623\u0646\u0634\u0626 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u0642\u0648\u064A\u0629"), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645*"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "text",
        name: "username",
        placeholder: "\u0645\u062B\u0627\u0644: ziyad.ashraf",
        required: true
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631*"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "password",
        name: "password",
        placeholder: "\u0623\u062F\u062E\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0642\u0648\u064A\u0629",
        required: true
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "form-group" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u062A\u0623\u0643\u064A\u062F \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631*"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "password",
        name: "confirmPassword",
        placeholder: "\u0623\u0639\u062F \u0625\u062F\u062E\u0627\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631",
        required: true
      }
    ))),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "form-navigation" }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "edge-button edge-button--secondary btn-outline",
        id: "prevBtn",
        style: { display: "none" },
        onClick: function(event) {
          const result = function(event2) {
            previousStep();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      "\u0627\u0644\u0633\u0627\u0628\u0642"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "edge-button edge-button--primary btn-fill",
        id: "nextBtn",
        onClick: function(event) {
          const result = function(event2) {
            nextStep();
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }
      },
      "\u0627\u0644\u062A\u0627\u0644\u064A"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "submit",
        className: "btn-red",
        id: "submitBtn",
        style: { display: "none" }
      },
      "\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628"
    ))
  ), /* @__PURE__ */ import_react.default.createElement("p", { className: "form-footer" }, "\u0647\u0644 \u0644\u062F\u064A\u0643 \u062D\u0633\u0627\u0628 \u0628\u0627\u0644\u0641\u0639\u0644\u061F ", /* @__PURE__ */ import_react.default.createElement("a", { href: "login" }, "\u0642\u0645 \u0628\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0645\u0646 \u0647\u0646\u0627")))), /* @__PURE__ */ import_react.default.createElement(
    "section",
    {
      className: "auth-left register-showcase bastahalk-showcase",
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
          id: "portalGrad",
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
          id: "portalRim",
          x1: "80",
          y1: "30",
          x2: "180",
          y2: "250",
          gradientUnits: "userSpaceOnUse"
        },
        /* @__PURE__ */ import_react.default.createElement("stop", { offset: "0%", stopColor: "#7dd3fc", stopOpacity: "0.85" }),
        /* @__PURE__ */ import_react.default.createElement("stop", { offset: "100%", stopColor: "#14b8a6", stopOpacity: "0.7" })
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
          fill: "url(#portalRim)"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M144 36C114 36 90 60 90 90C90 109 100 126 115 136L92 244H204L181 136C196 126 206 109 206 90C206 60 182 36 152 36H144Z",
          fill: "url(#portalGrad)"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M122 104C122 98 127 93 133 93C135 87 141 84 147 85C152 86 156 90 157 95C163 96 167 100 167 105C167 111 162 115 156 115H133C127 115 122 110 122 104Z",
          fill: "#38bdf8",
          fillOpacity: "0.45"
        }
      ),
      /* @__PURE__ */ import_react.default.createElement(
        "path",
        {
          d: "M110 198C110 191 116 185 123 185C126 178 133 174 140 175C146 176 151 181 152 187C159 188 164 193 164 199C164 206 158 211 151 211H123C116 211 110 205 110 198Z",
          fill: "#38bdf8",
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
    ), /* @__PURE__ */ import_react.default.createElement("p", { className: "showcase-tagline" }, "\n                        \u0645\u0646\u0635\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629 \u0628\u062A\u0633\u0627\u0639\u062F\u0643 \u062A\u0630\u0627\u0643\u0631 \u0635\u062D\u060C \u062A\u062E\u062A\u0627\u0631 \u0645\u062F\u0631\u0633\u064A\u0646\u0643 \u0648\u062F\u0643\u0627\u062A\u0631\u062A\u0643\u060C \u0648\u062A\u0648\u0635\u0644 \u0644\u0623\u0639\u0644\u0649 \u062F\u0631\u062C\u0627\u062A\u0643 \u0641\u064A \u0627\u0644\u0645\u062F\u0627\u0631\u0633 \u0648\u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A\n                        \u0628\u0643\u0644 \u0633\u0647\u0648\u0644\u0629 \u0648\u0631\u0627\u062D\u0629.\n                    ")))
  )));
}
