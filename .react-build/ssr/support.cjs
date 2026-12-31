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

// frontend/pages/support.jsx
var support_exports = {};
__export(support_exports, {
  default: () => Page
});
module.exports = __toCommonJS(support_exports);
var import_react2 = __toESM(require("react"));

// frontend/components/SupportCenter.jsx
var import_react = __toESM(require("react"));
var statuses = {
  open: "\u0645\u0641\u062A\u0648\u062D",
  in_progress: "\u0642\u064A\u062F \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629",
  resolved: "\u062A\u0645 \u0627\u0644\u062D\u0644"
};
var categories = {
  technical: "\u0645\u0634\u0643\u0644\u0629 \u062A\u0642\u0646\u064A\u0629",
  course: "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A",
  wallet: "\u0627\u0644\u0645\u062D\u0641\u0638\u0629 \u0648\u0627\u0644\u062F\u0641\u0639",
  account: "\u0627\u0644\u062D\u0633\u0627\u0628 \u0627\u0644\u0634\u062E\u0635\u064A",
  other: "\u0623\u062E\u0631\u0649"
};
var blank = {
  subject: "",
  contactEmail: "",
  category: "technical",
  message: ""
};
var date = (value) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" });
};
function draft(key, value) {
  try {
    if (arguments.length === 1)
      return JSON.parse(sessionStorage.getItem(key) || "null");
    if (value == null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
  return null;
}
async function request(path, options = {}) {
  const response = await fetch("/api/support" + path, {
    credentials: "same-origin",
    ...options,
    headers: {
      ...options.body ? { "Content-Type": "application/json" } : {},
      ...options.headers
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success)
    throw new Error(data.message || "\u062A\u0639\u0630\u0631 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u0637\u0644\u0628.");
  return data;
}
function resizeFrame(element) {
  const frame = window.frameElement;
  if (frame?.id !== "profileSupportFrame" || !element) return;
  if (window.matchMedia("(max-width: 760px)").matches) {
    frame.style.minHeight = "0";
    frame.style.height = Math.ceil(element.getBoundingClientRect().height) + 2 + "px";
  }
}
function SupportCenter() {
  const [user, setUser] = (0, import_react.useState)(void 0);
  const [filter, setFilter] = (0, import_react.useState)("all");
  const [tickets, setTickets] = (0, import_react.useState)([]);
  const [selected, setSelected] = (0, import_react.useState)("");
  const [ticket, setTicket] = (0, import_react.useState)(null);
  const [loading, setLoading] = (0, import_react.useState)(true);
  const [formOpen, setFormOpen] = (0, import_react.useState)(false);
  const [form, setForm] = (0, import_react.useState)(blank);
  const [reply, setReply] = (0, import_react.useState)("");
  const [alert, setAlert] = (0, import_react.useState)("");
  const [busy, setBusy] = (0, import_react.useState)(false);
  const [embedded, setEmbedded] = (0, import_react.useState)(false);
  const main = (0, import_react.useRef)(null);
  const admin = user?.role === "admin";
  const prefix = user?._id ? "edge:support-draft:" + user.role + ":" + user._id + ":" : "";
  const base = admin ? "/admin" : "/mine";
  (0, import_react.useEffect)(() => {
    let current = null;
    try {
      current = JSON.parse(localStorage.getItem("currentUser") || "null");
    } catch {
    }
    setUser(current);
    setEmbedded(new URLSearchParams(location.search).get("embed") === "1");
  }, []);
  (0, import_react.useEffect)(() => {
    if (!prefix) return;
    setForm({
      ...blank,
      contactEmail: user.email || "",
      ...draft(prefix + "new") || {}
    });
    setSelected(
      new URLSearchParams(location.search).get("ticketId") || draft(prefix + "selected") || ""
    );
  }, [prefix]);
  (0, import_react.useEffect)(() => {
    if (!user?._id || !["student", "admin"].includes(user.role)) return;
    let live = true;
    async function refresh() {
      try {
        const list = await request(
          admin ? "/admin?status=" + encodeURIComponent(filter) : "/mine"
        );
        if (!live) return;
        setTickets(list.tickets || []);
        if (selected) {
          const detail = await request(
            base + "/" + encodeURIComponent(selected)
          );
          if (live) setTicket(detail.ticket);
        }
      } catch (error) {
        if (live) setAlert(error.message);
      } finally {
        if (live) setLoading(false);
      }
    }
    setLoading(true);
    refresh();
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") refresh();
    }, 6e3);
    return () => {
      live = false;
      clearInterval(interval);
    };
  }, [user, filter, selected, admin, base]);
  (0, import_react.useEffect)(() => {
    if (!prefix) return;
    draft(prefix + "selected", selected || null);
    setReply(selected ? draft(prefix + "reply:" + selected) || "" : "");
  }, [prefix, selected]);
  (0, import_react.useEffect)(() => {
    document.body.classList.toggle("student-support", user?.role === "student");
    document.body.classList.toggle("support-embed", embedded);
    document.body.classList.toggle("ticket-open", Boolean(selected));
    return () => {
      document.body.classList.remove(
        "student-support",
        "support-embed",
        "ticket-open"
      );
    };
  }, [user, embedded, selected]);
  (0, import_react.useEffect)(() => {
    if (!embedded || !main.current || !window.ResizeObserver) return;
    const element = main.current;
    const observer = new ResizeObserver(() => resizeFrame(element));
    const fit = () => resizeFrame(element);
    observer.observe(element);
    window.addEventListener("resize", fit);
    fit();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [embedded, user]);
  function selectTicket(id) {
    setAlert("");
    setTicket(null);
    setSelected(id);
    setFormOpen(false);
  }
  function updateForm(event) {
    const next = { ...form, [event.target.name]: event.target.value };
    setForm(next);
    if (prefix) draft(prefix + "new", next);
  }
  async function create(event) {
    event.preventDefault();
    setBusy(true);
    setAlert("");
    try {
      const data = await request("/mine", {
        method: "POST",
        body: JSON.stringify(form)
      });
      if (prefix) draft(prefix + "new", null);
      setForm({ ...blank, contactEmail: user.email || "" });
      selectTicket(data.ticket.id);
      setAlert("\u062A\u0645 \u0641\u062A\u062D \u0627\u0644\u062A\u0630\u0643\u0631\u0629 \u0628\u0646\u062C\u0627\u062D.");
    } catch (error) {
      setAlert(error.message);
    } finally {
      setBusy(false);
    }
  }
  async function send(event) {
    event.preventDefault();
    if (!selected || !reply.trim()) return;
    setBusy(true);
    setAlert("");
    try {
      const data = await request(
        base + "/" + encodeURIComponent(selected) + "/messages",
        {
          method: "POST",
          body: JSON.stringify({ message: reply })
        }
      );
      setReply("");
      if (prefix) draft(prefix + "reply:" + selected, null);
      if (data.ticket) setTicket(data.ticket);
      else
        setTicket(
          (await request(base + "/" + encodeURIComponent(selected))).ticket
        );
      setAlert("\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u062F.");
    } catch (error) {
      setAlert(error.message);
    } finally {
      setBusy(false);
    }
  }
  async function changeStatus(status) {
    if (!selected || busy) return;
    setBusy(true);
    setAlert("");
    try {
      const data = await request(
        "/admin/" + encodeURIComponent(selected) + "/status",
        {
          method: "PATCH",
          body: JSON.stringify({ status })
        }
      );
      setTicket(data.ticket || { ...ticket, status });
      setTickets(
        (previous) => previous.map((t) => t.id === selected ? { ...t, status } : t)
      );
      setAlert("\u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u062D\u0627\u0644\u0629.");
    } catch (error) {
      setAlert(error.message);
    } finally {
      setBusy(false);
    }
  }
  const shown = tickets.filter((t) => filter === "all" || t.status === filter);
  const allowed = user?.role === "student" || admin;
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "support-topbar", role: "banner" }, /* @__PURE__ */ import_react.default.createElement("a", { className: "support-brand", href: "/" }, /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      className: "support-logo-light",
      src: "/imges/logo-light-mode.png",
      alt: "EDGE Academy"
    }
  ), /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      className: "support-logo-dark",
      src: "/imges/logo-dark-mode.png",
      alt: ""
    }
  ), /* @__PURE__ */ import_react.default.createElement("span", null, "\u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A")), /* @__PURE__ */ import_react.default.createElement("a", { className: "support-back", href: admin ? "admin" : "profile" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-arrow-right" }), " ", admin ? "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629" : "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u062D\u0633\u0627\u0628\u064A")), /* @__PURE__ */ import_react.default.createElement("section", { className: "support-hero" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "support-hero-inner" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h1", null, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-headset", "aria-hidden": "true" }), " \u0645\u0631\u0643\u0632 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629 \u0648\u0627\u0644\u062F\u0639\u0645"), /* @__PURE__ */ import_react.default.createElement("p", null, admin ? "\u0631\u0627\u062C\u0639 \u062A\u0630\u0627\u0643\u0631 \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u062A\u0627\u0628\u0639 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0648\u062D\u062F\u0651\u062B \u062D\u0627\u0644\u0629 \u0643\u0644 \u0637\u0644\u0628." : "\u0627\u0641\u062A\u062D \u062A\u0630\u0643\u0631\u0629 \u062F\u0639\u0645 \u0648\u062A\u0627\u0628\u0639 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0647\u0646\u0627.")))), user !== void 0 && !user?._id && /* @__PURE__ */ import_react.default.createElement(
    "section",
    {
      className: "support-session-notice",
      style: { display: "block" }
    },
    /* @__PURE__ */ import_react.default.createElement("h2", null, "\u064A\u0644\u0632\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0639\u0631\u0636 \u0627\u0644\u062F\u0639\u0645"),
    /* @__PURE__ */ import_react.default.createElement("a", { href: "login", target: "_top", className: "edge-btn edge-btn--primary" }, "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644")
  ), allowed && /* @__PURE__ */ import_react.default.createElement("main", { className: "support-main", ref: main }, /* @__PURE__ */ import_react.default.createElement("section", { className: "support-intro-card" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "support-intro-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-headset" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "support-intro-copy" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "support-eyebrow" }, "\u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A"), /* @__PURE__ */ import_react.default.createElement("h2", null, "\u0643\u064A\u0641 \u0646\u0642\u062F\u0631 \u0646\u0633\u0627\u0639\u062F\u0643\u061F"), /* @__PURE__ */ import_react.default.createElement("p", null, admin ? "\u062A\u0627\u0628\u0639 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628 \u0645\u0646 \u0647\u0646\u0627." : "\u0627\u0628\u0639\u062A \u0637\u0644\u0628 \u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062F\u0639\u0645 \u0648\u062A\u0627\u0628\u0639 \u0627\u0644\u0631\u062F\u0648\u062F \u0645\u0646 \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F.")), !admin && /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      id: "newTicketButton",
      className: "edge-btn edge-btn--primary support-button",
      "aria-expanded": formOpen,
      onClick: () => {
        setFormOpen(!formOpen);
        selectTicket("");
        if (!formOpen) setFormOpen(true);
      }
    },
    /* @__PURE__ */ import_react.default.createElement("i", { className: "fas " + (formOpen ? "fa-times" : "fa-plus") }),
    " ",
    formOpen ? "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0646\u0645\u0648\u0630\u062C" : "\u0641\u062A\u062D \u062A\u0630\u0643\u0631\u0629 \u062C\u062F\u064A\u062F\u0629"
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "support-toolbar" }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "support-status-tabs",
      role: "group",
      "aria-label": "\u062A\u0635\u0641\u064A\u0629 \u0627\u0644\u062A\u0630\u0627\u0643\u0631"
    },
    [["all", "\u0627\u0644\u0643\u0644"], ...Object.entries(statuses)].map(
      ([id, label]) => /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          key: id,
          className: "support-status-tab",
          "aria-pressed": filter === id,
          onClick: () => {
            setFilter(id);
            selectTicket("");
          }
        },
        label
      )
    )
  )), alert && /* @__PURE__ */ import_react.default.createElement("div", { className: "support-alert visible", role: "status" }, alert), formOpen && /* @__PURE__ */ import_react.default.createElement("form", { className: "support-ticket-form visible", onSubmit: create }, /* @__PURE__ */ import_react.default.createElement("div", { className: "support-form-heading" }, /* @__PURE__ */ import_react.default.createElement("h2", null, "\u062A\u0630\u0643\u0631\u0629 \u062F\u0639\u0645 \u062C\u062F\u064A\u062F\u0629"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0627\u0643\u062A\u0628 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0639\u0634\u0627\u0646 \u0646\u0642\u062F\u0631 \u0646\u0633\u0627\u0639\u062F\u0643 \u0628\u0633\u0631\u0639\u0629."), /* @__PURE__ */ import_react.default.createElement("p", { className: "support-draft-hint" }, "\u062A\u064F\u062D\u0641\u0638 \u0627\u0644\u0645\u0633\u0648\u062F\u0629 \u0645\u0624\u0642\u062A\u064B\u0627 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u062A\u0628\u0648\u064A\u0628.")), /* @__PURE__ */ import_react.default.createElement("label", { className: "support-field" }, "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0637\u0644\u0628", /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      name: "subject",
      required: true,
      minLength: 3,
      maxLength: 100,
      value: form.subject,
      onChange: updateForm
    }
  )), /* @__PURE__ */ import_react.default.createElement("label", { className: "support-field" }, "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      name: "contactEmail",
      type: "email",
      required: true,
      maxLength: 160,
      dir: "ltr",
      value: form.contactEmail,
      onChange: updateForm
    }
  )), /* @__PURE__ */ import_react.default.createElement("label", { className: "support-field" }, "\u0646\u0648\u0639 \u0627\u0644\u0637\u0644\u0628", /* @__PURE__ */ import_react.default.createElement(
    "select",
    {
      name: "category",
      value: form.category,
      onChange: updateForm
    },
    Object.entries(categories).map(([id, label]) => /* @__PURE__ */ import_react.default.createElement("option", { key: id, value: id }, label))
  )), /* @__PURE__ */ import_react.default.createElement("label", { className: "support-field" }, "\u0627\u0634\u0631\u062D \u0627\u0644\u0645\u0634\u0643\u0644\u0629", /* @__PURE__ */ import_react.default.createElement(
    "textarea",
    {
      name: "message",
      required: true,
      minLength: 5,
      maxLength: 2e3,
      rows: 4,
      value: form.message,
      onChange: updateForm
    }
  )), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      disabled: busy,
      className: "edge-btn edge-btn--primary support-button",
      type: "submit"
    },
    "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628"
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "support-layout" }, /* @__PURE__ */ import_react.default.createElement("aside", { className: "support-panel support-inbox" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "support-inbox-head" }, /* @__PURE__ */ import_react.default.createElement("h2", null, admin ? "\u062A\u0630\u0627\u0643\u0631 \u0627\u0644\u0637\u0644\u0627\u0628" : "\u062A\u0630\u0627\u0643\u0631\u064A")), /* @__PURE__ */ import_react.default.createElement("div", { className: "support-ticket-list", "aria-live": "polite" }, loading && !tickets.length ? /* @__PURE__ */ import_react.default.createElement("div", { className: "support-empty" }, "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A...") : !shown.length ? /* @__PURE__ */ import_react.default.createElement("div", { className: "support-empty" }, "\u0644\u0627 \u062A\u0648\u062C\u062F \u0637\u0644\u0628\u0627\u062A \u0628\u0647\u0630\u0647 \u0627\u0644\u062D\u0627\u0644\u0629.") : shown.map((t) => /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      key: t.id,
      className: "support-ticket",
      "aria-current": t.id === selected,
      onClick: () => selectTicket(t.id)
    },
    /* @__PURE__ */ import_react.default.createElement("span", { className: "support-ticket-title" }, /* @__PURE__ */ import_react.default.createElement("span", null, t.subject), /* @__PURE__ */ import_react.default.createElement("span", { className: "support-status " + t.status }, statuses[t.status] || t.status)),
    admin && t.student && /* @__PURE__ */ import_react.default.createElement("span", { className: "support-ticket-preview" }, t.student.name || t.student.phone),
    /* @__PURE__ */ import_react.default.createElement("span", { className: "support-ticket-preview" }, t.lastMessage || categories[t.category]),
    /* @__PURE__ */ import_react.default.createElement("span", { className: "support-ticket-meta" }, /* @__PURE__ */ import_react.default.createElement("span", null, categories[t.category]), /* @__PURE__ */ import_react.default.createElement("span", null, date(t.lastActivityAt)))
  )))), /* @__PURE__ */ import_react.default.createElement("section", { className: "support-panel support-thread" }, !ticket || ticket.id !== selected ? /* @__PURE__ */ import_react.default.createElement("div", { className: "support-thread-empty" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("strong", null, "\u0627\u062E\u062A\u0631 \u062A\u0630\u0643\u0631\u0629 \u0644\u0639\u0631\u0636 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u0633\u062A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0631\u0633\u0627\u0626\u0644\u0643 \u0648\u0631\u062F\u0648\u062F \u0641\u0631\u064A\u0642 \u0627\u0644\u062F\u0639\u0645 \u0645\u0628\u0627\u0634\u0631\u0629."))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "support-thread-content visible" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "support-thread-head" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "support-thread-info" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "edge-btn edge-btn--secondary support-button secondary support-back-list",
      onClick: () => selectTicket("")
    },
    "\u0627\u0644\u0637\u0644\u0628\u0627\u062A"
  ), /* @__PURE__ */ import_react.default.createElement("h2", { className: "support-thread-title" }, ticket.subject), /* @__PURE__ */ import_react.default.createElement("div", { className: "support-thread-subtitle" }, categories[ticket.category], " \xB7 ", date(ticket.createdAt)))), admin && /* @__PURE__ */ import_react.default.createElement("div", { className: "support-status-picker" }, Object.entries(statuses).map(([id, label]) => /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      key: id,
      disabled: busy,
      className: "support-status-choice " + id + (ticket.status === id ? " active" : ""),
      "aria-pressed": ticket.status === id,
      onClick: () => changeStatus(id)
    },
    label
  ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "support-messages", "aria-live": "polite" }, (ticket.messages || []).map((message, index) => /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      key: message.id || message._id || index,
      className: "support-message " + (message.senderRole === "admin" ? "admin" : "student")
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "support-message-meta" }, /* @__PURE__ */ import_react.default.createElement("span", null, message.senderRole === "admin" ? "\u0641\u0631\u064A\u0642 \u0627\u0644\u062F\u0639\u0645" : "\u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("time", null, date(message.createdAt))),
    /* @__PURE__ */ import_react.default.createElement("p", null, message.message)
  ))), (admin || ticket.status !== "resolved") && /* @__PURE__ */ import_react.default.createElement("form", { className: "support-reply", onSubmit: send }, /* @__PURE__ */ import_react.default.createElement("div", { className: "support-reply-row" }, /* @__PURE__ */ import_react.default.createElement(
    "textarea",
    {
      required: true,
      maxLength: 2e3,
      rows: 2,
      placeholder: "\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u062A\u0643 \u0647\u0646\u0627...",
      value: reply,
      onChange: (e) => {
        setReply(e.target.value);
        if (prefix)
          draft(
            prefix + "reply:" + selected,
            e.target.value || null
          );
      }
    }
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      disabled: busy,
      className: "edge-btn edge-btn--primary support-button"
    },
    "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u062F"
  ))))))));
}

// frontend/pages/support.jsx
function Page() {
  return /* @__PURE__ */ import_react2.default.createElement(SupportCenter, null);
}
