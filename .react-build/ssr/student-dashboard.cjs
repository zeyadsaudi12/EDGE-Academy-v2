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

// frontend/pages/student-dashboard.jsx
var student_dashboard_exports = {};
__export(student_dashboard_exports, {
  default: () => Page
});
module.exports = __toCommonJS(student_dashboard_exports);
var import_react2 = __toESM(require("react"));

// frontend/components/StudentDashboard.jsx
var import_react = __toESM(require("react"));
var sections = ["home", "courses", "lectures", "results", "teachers"];
var labels = {
  home: "\u0645\u0644\u062E\u0635\u064A",
  courses: "\u0643\u0648\u0631\u0633\u0627\u062A\u064A",
  lectures: "\u0645\u062D\u0627\u0636\u0631\u0627\u062A\u064A",
  results: "\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A",
  teachers: "\u0627\u0644\u0645\u0639\u0644\u0645\u0648\u0646"
};
var paths = {
  home: "M3 10l9-7 9 7v10h-6v-7H9v7H3z",
  courses: "M2 9l10-5 10 5-10 5z M6 12v5c4 3 8 3 12 0v-5 M22 9v7",
  lectures: "M3 5h14v14H3z M17 10l5-3v10l-5-3",
  results: "M6 4h12v17H6z M9 2h6v4H9z M9 11h6 M9 15h6",
  teachers: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-5 3-8 8-8s8 3 8 8"
};
var empty = {
  courses: ["\u0644\u0645 \u062A\u0634\u062A\u0631\u0643 \u0641\u064A \u0623\u064A \u0643\u0648\u0631\u0633 \u0628\u0639\u062F.", "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A", "courses"],
  lectures: [
    "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0641\u064A \u0645\u0643\u062A\u0628\u062A\u0643 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646.",
    "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A",
    "courses"
  ],
  results: ["\u0644\u0645 \u062A\u0633\u062C\u0644 \u0623\u064A \u0646\u062A\u0627\u0626\u062C \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0628\u0639\u062F.", "\u062A\u0635\u0641\u062D \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A", "exams"],
  teachers: ["\u0644\u0645 \u062A\u062A\u0627\u0628\u0639 \u0623\u064A \u0645\u0639\u0644\u0645 \u0628\u0639\u062F.", "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646", "teachers"]
};
var idOf = (value, key) => {
  const id = typeof value === "object" && value ? value[key] || value._id : value;
  return String(id?._id || id || "");
};
function readUser() {
  try {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  } catch {
    return null;
  }
}
async function getJson(url) {
  const response = await fetch(url, {
    credentials: "same-origin",
    cache: "no-store"
  });
  if (!response.ok) throw new Error("\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A");
  return response.json();
}
function TabIcon({ name }) {
  return /* @__PURE__ */ import_react.default.createElement("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("path", { d: paths[name] }));
}
function Card({ item, kind }) {
  const id = encodeURIComponent(item._id);
  const href = kind === "courses" ? "course-view?id=" + id : kind === "teachers" ? "teacher-profile?id=" + id : item.courseId ? "course-view?id=" + encodeURIComponent(idOf(item.courseId)) : "watch?videoId=" + id + "&code=ALREADY_SUBSCRIBED";
  let image = "/imges/st.jpg";
  try {
    const url = new URL(
      item.imagePath || item.image || image,
      location.origin + "/"
    );
    if (["http:", "https:"].includes(url.protocol)) image = url.href;
  } catch {
  }
  const subtitle = item.teacherName || item.subjectAr || item.subject;
  return /* @__PURE__ */ import_react.default.createElement("article", { className: "sd-card" }, /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      className: "sd-card-image",
      src: image,
      alt: "",
      loading: "lazy",
      onError: (event) => {
        if (!event.currentTarget.src.endsWith("/imges/st.jpg"))
          event.currentTarget.src = "/imges/st.jpg";
      }
    }
  ), /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-card-body" }, /* @__PURE__ */ import_react.default.createElement("h3", null, item.title || item.name || "\u0645\u062D\u062A\u0648\u0649 \u062A\u0639\u0644\u064A\u0645\u064A"), subtitle && /* @__PURE__ */ import_react.default.createElement("span", { className: "sd-muted" }, subtitle), /* @__PURE__ */ import_react.default.createElement("a", { className: "sd-action", href }, kind === "courses" || item.courseId ? "\u0641\u062A\u062D \u0627\u0644\u0643\u0648\u0631\u0633" : kind === "teachers" ? "\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0645" : "\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629")));
}
function Section({ kind, preview, state, select, retry }) {
  const items = preview ? state.items?.slice(0, 4) : state.items;
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "sd-section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-section-head" }, preview ? /* @__PURE__ */ import_react.default.createElement("h2", null, labels[kind]) : /* @__PURE__ */ import_react.default.createElement("h1", null, labels[kind]), preview && /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "sd-action",
      type: "button",
      onClick: () => select(kind)
    },
    "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644 \u2190"
  )), state.status === "loading" ? /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-empty" }, "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A...") : state.status === "error" ? /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-empty" }, /* @__PURE__ */ import_react.default.createElement("p", null, "\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0622\u0646."), /* @__PURE__ */ import_react.default.createElement("button", { className: "sd-retry", onClick: retry }, "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629")) : !items?.length ? /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-empty" }, /* @__PURE__ */ import_react.default.createElement("p", null, empty[kind][0]), /* @__PURE__ */ import_react.default.createElement("a", { className: "sd-action", href: empty[kind][2] }, empty[kind][1])) : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-grid" }, items.map(
    (item, index) => kind === "results" ? /* @__PURE__ */ import_react.default.createElement("article", { className: "sd-panel sd-result", key: item._id || index }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h3", null, item.examTitle || "\u0627\u0645\u062A\u062D\u0627\u0646 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A"), /* @__PURE__ */ import_react.default.createElement("span", { className: "sd-muted" }, item.subject || "\u0645\u0627\u062F\u0629 \u062F\u0631\u0627\u0633\u064A\u0629")), /* @__PURE__ */ import_react.default.createElement("strong", null, Number(item.percentage) || 0, "%")) : /* @__PURE__ */ import_react.default.createElement(Card, { key: item._id, item, kind })
  )), kind === "results" && /* @__PURE__ */ import_react.default.createElement("a", { className: "sd-action", href: "exams" }, "\u062A\u0635\u0641\u062D \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), kind === "teachers" && /* @__PURE__ */ import_react.default.createElement("a", { className: "sd-action", href: "teachers" }, "\u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646")));
}
var initialData = () => Object.fromEntries(
  sections.slice(1).map((key) => [key, { status: "loading", items: [] }])
);
function StudentDashboard() {
  const [user, setUser] = (0, import_react.useState)(null);
  const [ready, setReady] = (0, import_react.useState)(false);
  const [active, setActive] = (0, import_react.useState)("home");
  const [data, setData] = (0, import_react.useState)(initialData);
  const [accountError, setAccountError] = (0, import_react.useState)(false);
  const [attempt, setAttempt] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    setUser(readUser());
    if (sections.includes(location.hash.slice(1)))
      setActive(location.hash.slice(1));
    setReady(true);
  }, []);
  (0, import_react.useEffect)(() => {
    if (!user?._id) return;
    let cancelled = false;
    setData(initialData());
    setAccountError(false);
    async function load() {
      let profile;
      try {
        const response = await getJson(
          "/api/users/" + encodeURIComponent(user._id)
        );
        if (!response.success || !response.user) throw new Error();
        profile = { ...user, ...response.user };
        if (!cancelled) setUser(profile);
      } catch {
        if (!cancelled) setAccountError(true);
        return;
      }
      const requests = {
        courses: "/api/courses",
        lectures: "/api/videos",
        teachers: "/api/teachers",
        results: "/api/exams/student/" + encodeURIComponent(profile._id) + "/results"
      };
      const courseIds = new Set(
        (profile.subscribedCourses || []).map((x) => idOf(x, "courseId"))
      );
      const videoIds = new Set(
        (profile.subscribedVideos || []).map((x) => idOf(x, "videoId"))
      );
      const watched = new Set(
        (profile.watchedVideos || []).map((x) => idOf(x, "videoId"))
      );
      const teacherIds = new Set(
        (profile.followedTeachers || []).map((x) => idOf(x, "teacherId"))
      );
      await Promise.all(
        Object.entries(requests).map(async ([kind, url]) => {
          try {
            const response = await getJson(url);
            let items;
            if (kind === "results") {
              if (!response.success || !Array.isArray(response.results))
                throw new Error();
              items = [...response.results].reverse();
            } else {
              if (!Array.isArray(response)) throw new Error();
              items = response.filter((item) => {
                const id = String(item._id);
                if (kind === "courses") return courseIds.has(id);
                if (kind === "teachers") return teacherIds.has(id);
                return videoIds.has(id) || watched.has(id) || item.courseId && courseIds.has(idOf(item.courseId));
              });
            }
            if (!cancelled)
              setData((previous) => ({
                ...previous,
                [kind]: { status: "ready", items }
              }));
          } catch {
            if (!cancelled)
              setData((previous) => ({
                ...previous,
                [kind]: { status: "error", items: [] }
              }));
          }
        })
      );
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [user?._id, attempt]);
  const retry = () => setAttempt((value) => value + 1);
  if (!ready)
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-shell", role: "status" }, "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0644\u0648\u062D\u0629 \u0627\u0644\u0637\u0627\u0644\u0628...");
  if (!user?._id)
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-shell" }, /* @__PURE__ */ import_react.default.createElement("p", null, "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0639\u0631\u0636 \u0644\u0648\u062D\u0629 \u0627\u0644\u0637\u0627\u0644\u0628."), /* @__PURE__ */ import_react.default.createElement("a", { className: "sd-action", href: "login" }, "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"));
  if (accountError)
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-shell" }, /* @__PURE__ */ import_react.default.createElement("p", null, "\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062D\u0633\u0627\u0628."), /* @__PURE__ */ import_react.default.createElement("button", { className: "sd-retry", onClick: retry }, "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629"));
  function moveTab(event, index) {
    let next;
    if (event.key === "ArrowLeft") next = (index + 1) % sections.length;
    else if (event.key === "ArrowRight")
      next = (index + sections.length - 1) % sections.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = sections.length - 1;
    else return;
    event.preventDefault();
    setActive(sections[next]);
    document.getElementById("sd-tab-" + sections[next])?.focus();
  }
  const section = (kind) => /* @__PURE__ */ import_react.default.createElement(
    Section,
    {
      key: kind,
      kind,
      preview: active === "home",
      state: data[kind],
      select: setActive,
      retry
    }
  );
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-shell" }, /* @__PURE__ */ import_react.default.createElement("div", { id: "sd-welcome" }, /* @__PURE__ */ import_react.default.createElement("section", { className: "sd-hero" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-intro" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-intro-copy" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-eyebrow" }, "\u0644\u0648\u062D\u0629 \u0627\u0644\u0637\u0627\u0644\u0628 \xB7 EDGE Academy"), /* @__PURE__ */ import_react.default.createElement("h1", null, "\u0623\u0647\u0644\u0627\u064B \u0628\u0643 \u064A\u0627 ", user.firstName || user.name || "\u0627\u0644\u0637\u0627\u0644\u0628"), /* @__PURE__ */ import_react.default.createElement("p", null, "\u062A\u0627\u0628\u0639 \u0643\u0648\u0631\u0633\u0627\u062A\u0643 \u0648\u0645\u062D\u0627\u0636\u0631\u0627\u062A\u0643 \u0648\u0646\u062A\u0627\u0626\u062C\u0643 \u0645\u0646 \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F."), /* @__PURE__ */ import_react.default.createElement("a", { className: "sd-action", href: "courses" }, "\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A")), /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      className: "sd-robot",
      src: "/imges/edge-student-robot.webp",
      alt: "",
      width: "560",
      height: "560",
      decoding: "async"
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-summary" }, /* @__PURE__ */ import_react.default.createElement("h2", null, "\u0645\u0644\u062E\u0635 \u0646\u0634\u0627\u0637\u0643 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-stats" }, sections.slice(1).map((key) => /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-stat", key }, /* @__PURE__ */ import_react.default.createElement("strong", null, data[key].status === "ready" ? data[key].items.length : "\u2014"), /* @__PURE__ */ import_react.default.createElement("span", null, labels[key]))))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "sd-nav", role: "tablist", "aria-label": "\u0623\u0642\u0633\u0627\u0645 \u0644\u0648\u062D\u0629 \u0627\u0644\u0637\u0627\u0644\u0628" }, sections.map((key, index) => /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      key,
      type: "button",
      role: "tab",
      id: "sd-tab-" + key,
      "aria-controls": "sd-content",
      "aria-selected": active === key,
      tabIndex: active === key ? 0 : -1,
      onClick: () => setActive(key),
      onKeyDown: (event) => moveTab(event, index)
    },
    /* @__PURE__ */ import_react.default.createElement(TabIcon, { name: key }),
    labels[key]
  ))), /* @__PURE__ */ import_react.default.createElement("main", { id: "sd-main", tabIndex: -1 }, /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      id: "sd-content",
      role: "tabpanel",
      tabIndex: 0,
      "aria-labelledby": "sd-tab-" + active
    },
    active === "home" ? [section("courses"), section("results")] : section(active)
  )));
}

// frontend/pages/student-dashboard.jsx
function Page() {
  return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("header", null, /* @__PURE__ */ import_react2.default.createElement("div", { className: "header-inner" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "header-right" }, /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "student-dashboard",
      className: "header-brand",
      "aria-label": "EDGE Academy \u0644\u0648\u062D\u0629 \u0627\u0644\u0637\u0627\u0644\u0628"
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
  )), /* @__PURE__ */ import_react2.default.createElement("div", { className: "header-center" }, /* @__PURE__ */ import_react2.default.createElement("a", { href: "student-dashboard", className: "nav-link-item active" }, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "teachers", className: "nav-link-item" }, "\u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "subjects", className: "nav-link-item" }, "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "courses", className: "nav-link-item" }, "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "exams", className: "nav-link-item" }, "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "play-study", className: "nav-link-item play-study-nav-btn" }, "\u{1F3AE} Play & Study"), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      href: "admin",
      className: "nav-link-item admin-portal-nav-btn",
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
      className: "mobile-nav-link",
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
  ), /* @__PURE__ */ import_react2.default.createElement("a", { href: "student-dashboard", className: "mobile-nav-link active" }, "\u{1F3E0} \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "teachers", className: "mobile-nav-link" }, "\u{1F468}\u200D\u{1F3EB} \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "subjects", className: "mobile-nav-link" }, "\u{1F4DA} \u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "courses", className: "mobile-nav-link" }, "\u{1F3A5} \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "exams", className: "mobile-nav-link" }, "\u{1F4DD} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react2.default.createElement("a", { href: "play-study", className: "mobile-nav-link play-study-nav-btn" }, "\u{1F3AE} Play & Study"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "mobile-menu-auth", id: "mobileAuthGuest" }, /* @__PURE__ */ import_react2.default.createElement(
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
    /* @__PURE__ */ import_react2.default.createElement("a", { href: "student-dashboard", className: "mobile-nav-link active" }, "\u25A6 \u0644\u0648\u062D\u0629 \u0627\u0644\u0637\u0627\u0644\u0628"),
    /* @__PURE__ */ import_react2.default.createElement("a", { href: "profile", className: "mobile-nav-link" }, "\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644"),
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
  ))), /* @__PURE__ */ import_react2.default.createElement(StudentDashboard, null));
}
