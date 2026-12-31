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

// frontend/pages/index.jsx
var index_exports = {};
__export(index_exports, {
  default: () => Page
});
module.exports = __toCommonJS(index_exports);
var import_react3 = __toESM(require("react"));

// frontend/components/HomeCatalogue.jsx
var import_react2 = __toESM(require("react"));

// frontend/components/CatalogDirectories.jsx
var import_react = __toESM(require("react"));
function storedUser() {
  try {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  } catch {
    return null;
  }
}
function useCatalogue(paths) {
  const [state, setState] = (0, import_react.useState)({ status: "loading", data: [] });
  const [revision, setRevision] = (0, import_react.useState)(0);
  const key = paths.join("|");
  (0, import_react.useEffect)(() => {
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
  const [user, setUser] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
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
function TeacherCard({ teacher }) {
  const fallback = "/imges/teacher-placeholder.svg";
  return /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      className: "teacher-card teacher-directory-card",
      href: "teacher-profile?id=" + encodeURIComponent(teacher._id),
      "aria-label": "\u0639\u0631\u0636 \u0635\u0641\u062D\u0629 " + (teacher.name || "\u0627\u0644\u0645\u0639\u0644\u0645")
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-avatar-container" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-avatar" }, /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        src: imagePath(teacher.imagePath || teacher.image, fallback),
        alt: "",
        loading: "lazy",
        decoding: "async",
        onError: (event) => fallbackImage(event, fallback)
      }
    ))),
    /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-card-meta" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "teacher-card-info" }, /* @__PURE__ */ import_react.default.createElement("h3", { className: "teacher-name" }, teacher.name || "\u0645\u062F\u0631\u0633 EDGE"), /* @__PURE__ */ import_react.default.createElement("span", { className: "teacher-subject" }, teacher.subjectAr || "\u0645\u062F\u0631\u0633 \u0627\u0644\u0645\u0627\u062F\u0629")), /* @__PURE__ */ import_react.default.createElement("span", { className: "teacher-directory-arrow", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement(
      "svg",
      {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      /* @__PURE__ */ import_react.default.createElement("path", { d: "M19 12H5m7-7-7 7 7 7" })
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
var subjectIcons = [
  ["\u0631\u064A\u0627\u0636\u064A\u0627\u062A", "fa-calculator"],
  ["\u0627\u0644\u0639\u0644\u0648\u0645", "fa-flask"],
  ["\u0639\u0644\u0648\u0645", "fa-flask"],
  ["\u0639\u0631\u0628\u064A", "fa-book-open"],
  ["\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629", "fa-book-open"],
  ["\u0641\u064A\u0632\u064A\u0627\u0621", "fa-atom"],
  ["\u0643\u064A\u0645\u064A\u0627\u0621", "fa-vials"],
  ["\u0625\u0646\u062C\u0644\u064A\u0632\u064A", "fa-language"],
  ["\u0627\u0644\u0623\u062D\u064A\u0627\u0621", "fa-dna"],
  ["\u062A\u0627\u0631\u064A\u062E", "fa-landmark"],
  ["\u062C\u063A\u0631\u0627\u0641\u064A\u0627", "fa-earth-africa"],
  ["\u0628\u0631\u0645\u062C\u0629", "fa-laptop-code"]
];
function subjectIcon(subject) {
  return subjectIcons.find(([name]) => subject.includes(name))?.[1] || "fa-book";
}
function subjectsOf(teacher) {
  const subjects = String(teacher.subjectAr || "").split("|").map((s) => s.trim()).filter(Boolean);
  return subjects.length ? subjects : ["\u0645\u0648\u0627\u062F \u0623\u062E\u0631\u0649"];
}
function visibleCourse(item, user) {
  if (item.hidden && item.hidden !== "false") return false;
  if (!user) return true;
  const audience = item.audienceType || "school";
  if (user.role === "student" && user.educationType === "university" && audience === "school")
    return false;
  if (["university", "professional"].includes(audience)) {
    if (["admin", "teacher", "assistant"].includes(user.role)) return true;
    if (user.role !== "student" || user.educationType !== "university")
      return false;
    if (item.university && String(item.university).trim().toLowerCase() !== String(user.university || "").trim().toLowerCase())
      return false;
  }
  return !(user.role === "student" && user.educationType !== "university" && user.grade && !["university", "professional"].includes(audience) && item.grades?.length && !item.grades.includes(user.grade));
}
function CourseCard({ item, teacher, standalone, user }) {
  const free = item.isFreeOpen === true || item.isFreeOpen == null && item.requiresCode !== true && !Number(item.price);
  const subscribed = (standalone ? user?.subscribedVideos : user?.subscribedCourses || []) || [];
  const joined = subscribed.some(
    (entry) => String(
      typeof entry === "string" ? entry : entry.videoId?._id || entry.videoId || entry.courseId || entry._id
    ) === String(item._id)
  );
  const canOpen = free || joined || user?.role === "admin" || user?.isAdmin === true;
  const url = "course-view?id=" + encodeURIComponent(item._id) + (canOpen ? "" : "&activate=1");
  const fallback = "/imges/st.jpg";
  const gradeLabels = item.audienceType === "university" ? [item.university || "\u0645\u062D\u062A\u0648\u0649 \u062C\u0627\u0645\u0639\u064A"] : item.audienceType === "professional" ? [
    [item.organization, item.specialty, item.university].filter(Boolean).join(" \xB7 ") || "\u062A\u062F\u0631\u064A\u0628 \u0645\u0647\u0646\u064A"
  ] : item.grades?.length ? item.grades.slice(0, 3) : ["\u0643\u0644 \u0627\u0644\u0645\u0631\u0627\u062D\u0644"];
  return /* @__PURE__ */ import_react.default.createElement("article", { className: "course-card course-card-featured" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "course-thumb-wrap" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "course-kind-badge" }, standalone ? "\u0645\u062D\u0627\u0636\u0631\u0629" : "\u0643\u0648\u0631\u0633"), /* @__PURE__ */ import_react.default.createElement("span", { className: "course-price-badge-overlay" + (free ? " free" : "") }, free ? "\u0645\u062C\u0627\u0646\u064A" : Number(item.price) > 0 ? item.price + " \u062C\u0646\u064A\u0629" : "\u0645\u062C\u0627\u0646\u064A \u0628\u0643\u0648\u062F"), /* @__PURE__ */ import_react.default.createElement(
    "img",
    {
      className: "course-thumb",
      src: imagePath(item.imagePath || item.image, fallback),
      alt: item.title || "",
      loading: "lazy",
      onError: (event) => fallbackImage(event, fallback)
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "course-body" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "course-grade-row" }, gradeLabels.map((g, i) => /* @__PURE__ */ import_react.default.createElement("span", { className: "course-grade-pill", key: i }, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-graduation-cap" }), " ", g))), /* @__PURE__ */ import_react.default.createElement("h3", { className: "course-title" }, item.title), (item.teacherName || teacher?.name) && /* @__PURE__ */ import_react.default.createElement("div", { className: "course-card-teacher" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-chalkboard-teacher" }), " ", /* @__PURE__ */ import_react.default.createElement("span", null, item.teacherName || teacher.name)), item.description && /* @__PURE__ */ import_react.default.createElement("p", { className: "course-description" }, item.description), /* @__PURE__ */ import_react.default.createElement("div", { className: "course-info-row" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "course-content-count" }, /* @__PURE__ */ import_react.default.createElement("i", { className: standalone ? "fas fa-play-circle" : "fas fa-video" }), standalone ? " \u0645\u062D\u0627\u0636\u0631\u0629 \u0645\u0646\u0641\u0635\u0644\u0629" : " " + (item.videoCount || 0) + " \u0645\u062D\u0627\u0636\u0631\u0629"), /* @__PURE__ */ import_react.default.createElement("span", { className: "course-content-count" }, /* @__PURE__ */ import_react.default.createElement("i", { className: "fas fa-users" }), " ", Number(item.subscriberCount || 0).toLocaleString("ar-EG"), " \u0645\u0634\u062A\u0631\u0643")), /* @__PURE__ */ import_react.default.createElement("div", { className: "course-btns" }, standalone ? /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      className: "edge-button edge-button--primary btn-join",
      onClick: () => window.watchVideo?.(String(item._id))
    },
    joined ? "\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629" : free ? "\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0645\u062C\u0627\u0646\u0627\u064B" : "\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629"
  ) : /* @__PURE__ */ import_react.default.createElement(
    "a",
    {
      className: "edge-button " + (canOpen ? "edge-button--secondary btn-enter" : "edge-button--primary btn-join"),
      href: url
    },
    canOpen ? "\u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0643\u0648\u0631\u0633" : "\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633"
  ))));
}

// frontend/components/HomeCatalogue.jsx
var grades = [
  "\u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A",
  "\u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A",
  "\u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A",
  "\u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A",
  "\u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A",
  "\u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A"
];
function GradeSelect({ grade, change, user }) {
  if (user) return null;
  return /* @__PURE__ */ import_react2.default.createElement("label", { className: "catalogue-grade-filter" }, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-graduation-cap", "aria-hidden": "true" }), /* @__PURE__ */ import_react2.default.createElement(
    "select",
    {
      "aria-label": "\u0627\u062E\u062A\u0631 \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A",
      value: grade,
      onChange: (e) => change(e.target.value)
    },
    /* @__PURE__ */ import_react2.default.createElement("option", { value: "" }, "\u0643\u0644 \u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"),
    grades.map((g) => /* @__PURE__ */ import_react2.default.createElement("option", { key: g, value: "\u0627\u0644\u0635\u0641 " + g }, g))
  ));
}
function Section({
  title,
  subtitle,
  href,
  link,
  className,
  children,
  grade,
  change,
  user,
  gridClass
}) {
  const ref = (0, import_react2.useRef)(null);
  const [active, setActive] = (0, import_react2.useState)(0);
  const count = import_react2.default.Children.toArray(children).length;
  function move(direction) {
    const el = ref.current?.querySelector(".home-carousel-track");
    if (!el) return;
    const card = el.firstElementChild;
    const width = card?.getBoundingClientRect().width || 280;
    el.scrollBy({
      left: direction * (width + (parseFloat(getComputedStyle(el).columnGap) || 18)),
      behavior: "smooth"
    });
  }
  function go(index) {
    const el = ref.current?.querySelector(".home-carousel-track");
    const card = el?.children[index];
    if (card)
      el.scrollBy({
        left: card.getBoundingClientRect().right - el.getBoundingClientRect().right,
        behavior: "smooth"
      });
  }
  function onScroll(event) {
    const el = event.currentTarget, right = el.getBoundingClientRect().right;
    let nearest = 0, distance = Infinity;
    Array.from(el.children).forEach((card, i) => {
      const d = Math.abs(card.getBoundingClientRect().right - right);
      if (d < distance) {
        nearest = i;
        distance = d;
      }
    });
    setActive(nearest);
  }
  (0, import_react2.useEffect)(() => {
    setActive(0);
  }, [count, grade]);
  return /* @__PURE__ */ import_react2.default.createElement("section", { className: "home-react-section " + className, ref }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "section-container" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "catalogue-section-heading" }, /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("h2", { className: "section-title" }, title), subtitle && /* @__PURE__ */ import_react2.default.createElement("p", { className: "section-subtitle" }, subtitle)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "catalogue-section-controls" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "catalogue-nav-buttons" }, /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      className: "edge-button edge-button--icon nav-btn",
      "aria-label": "\u0627\u0644\u0633\u0627\u0628\u0642",
      onClick: () => move(1)
    },
    /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-chevron-right" })
  ), /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      className: "edge-button edge-button--icon nav-btn",
      "aria-label": "\u0627\u0644\u062A\u0627\u0644\u064A",
      onClick: () => move(-1)
    },
    /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-chevron-left" })
  )), /* @__PURE__ */ import_react2.default.createElement(GradeSelect, { grade, change, user }), /* @__PURE__ */ import_react2.default.createElement(
    "a",
    {
      className: "edge-button edge-button--primary btn-fill",
      href
    },
    link
  ))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "home-carousel-track " + gridClass, onScroll }, children), count > 1 && /* @__PURE__ */ import_react2.default.createElement("div", { className: "course-carousel-dots" }, Array.from({ length: count }, (_, i) => /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      type: "button",
      key: i,
      className: "dot" + (active === i ? " active" : ""),
      "aria-label": "\u0627\u0644\u0628\u0637\u0627\u0642\u0629 " + (i + 1),
      onClick: () => go(i)
    }
  )))));
}
function HomeCatalogue() {
  const state = useCatalogue(["/api/teachers", "/api/courses", "/api/videos"]);
  const user = useViewer();
  const [grade, setGrade] = (0, import_react2.useState)("");
  (0, import_react2.useEffect)(() => {
    try {
      setGrade(localStorage.getItem("edge_guest_grade_filter") || "");
    } catch {
    }
  }, []);
  function change(value) {
    setGrade(value);
    try {
      if (value) localStorage.setItem("edge_guest_grade_filter", value);
      else localStorage.removeItem("edge_guest_grade_filter");
    } catch {
    }
  }
  const [teachers = [], courses = [], videos = []] = state.data;
  const viewer = user || (grade ? { role: "student", grade } : null);
  const visible = teachers.filter((t) => visibleTeacher(t, viewer));
  const content = [
    ...courses.map((c) => ({ ...c, standalone: false })),
    ...videos.filter((v) => !v.courseId).map((v) => ({ ...v, standalone: true }))
  ].filter((c) => visibleCourse(c, viewer));
  const groups = (0, import_react2.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const teacher of visible)
      for (const subject of subjectsOf(teacher))
        map.set(subject, (map.get(subject) || 0) + 1);
    return [...map];
  }, [visible]);
  const empty = /* @__PURE__ */ import_react2.default.createElement("div", { className: "home-loading-state", role: "status" }, state.status === "loading" ? "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A..." : state.status === "error" ? /* @__PURE__ */ import_react2.default.createElement("button", { className: "edge-button", onClick: state.retry }, "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629") : "\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u0627\u064B.");
  return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement(
    Section,
    {
      title: "\u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646",
      subtitle: "\u062A\u0639\u0644\u0645 \u0645\u0646 \u0623\u0641\u0636\u0644 \u0627\u0644\u0623\u0633\u0627\u062A\u0630\u0629 \u0627\u0644\u0645\u062A\u062E\u0635\u0635\u064A\u0646 \u0644\u062A\u0635\u0644 \u0644\u0623\u0639\u0644\u0649 \u0627\u0644\u062F\u0631\u062C\u0627\u062A",
      href: "teachers",
      link: "\u062A\u0635\u0641\u062D \u0627\u0644\u062C\u0645\u064A\u0639",
      className: "teachers-section",
      gridClass: "teachers-grid",
      grade,
      change,
      user
    },
    state.status === "ready" && visible.length ? visible.map((t) => /* @__PURE__ */ import_react2.default.createElement(TeacherCard, { key: t._id, teacher: t })) : empty
  ), /* @__PURE__ */ import_react2.default.createElement(
    Section,
    {
      title: "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629",
      href: "subjects",
      link: "\u0639\u0631\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0648\u0627\u062F",
      className: "subjects-section",
      gridClass: "subjects-wrapper",
      grade,
      change,
      user
    },
    state.status === "ready" && groups.length ? groups.map(([subject, count]) => /* @__PURE__ */ import_react2.default.createElement(
      "a",
      {
        className: "subject-card",
        key: subject,
        href: "subjects?subject=" + encodeURIComponent(subject)
      },
      /* @__PURE__ */ import_react2.default.createElement("div", { className: "subject-icon-container" }, /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas " + subjectIcon(subject) })),
      /* @__PURE__ */ import_react2.default.createElement("div", { className: "subject-card-content" }, /* @__PURE__ */ import_react2.default.createElement("h3", null, subject), /* @__PURE__ */ import_react2.default.createElement("div", { className: "subject-stats" }, /* @__PURE__ */ import_react2.default.createElement("span", null, /* @__PURE__ */ import_react2.default.createElement("strong", null, count), /* @__PURE__ */ import_react2.default.createElement("small", null, "\u0645\u0639\u0644\u0645\u064A\u0646"))), /* @__PURE__ */ import_react2.default.createElement("span", { className: "edge-button edge-button--primary subject-view-btn" }, "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644 ", /* @__PURE__ */ import_react2.default.createElement("i", { className: "fas fa-arrow-left" })))
    )) : empty
  ), /* @__PURE__ */ import_react2.default.createElement(
    Section,
    {
      title: "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0627\u0644\u0645\u062A\u0627\u062D\u0629",
      href: "courses",
      link: "\u0639\u0631\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A",
      className: "courses-section",
      gridClass: "video-grid",
      grade,
      change,
      user
    },
    state.status === "ready" && content.length ? content.map((c) => /* @__PURE__ */ import_react2.default.createElement(
      CourseCard,
      {
        key: (c.standalone ? "v" : "c") + c._id,
        item: c,
        standalone: c.standalone,
        user,
        teacher: teachers.find(
          (t) => String(t._id) === String(c.teacherId?._id || c.teacherId)
        )
      }
    )) : empty
  ));
}

// frontend/pages/index.jsx
function Page() {
  return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("header", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "header-inner" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "header-right" }, /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      href: "/",
      className: "header-brand",
      "aria-label": "EDGE Academy \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"
    },
    /* @__PURE__ */ import_react3.default.createElement(
      "img",
      {
        src: "imges/logo-light-mode.png",
        alt: "EDGE Academy",
        className: "logo-img logo-light"
      }
    ),
    /* @__PURE__ */ import_react3.default.createElement(
      "img",
      {
        src: "imges/logo-dark-mode.png",
        alt: "EDGE Academy",
        className: "logo-img logo-dark"
      }
    )
  ), /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "language-switcher",
      "aria-label": "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0644\u063A\u0629",
      title: "Switch Language"
    },
    /* @__PURE__ */ import_react3.default.createElement("span", null, "EN"),
    /* @__PURE__ */ import_react3.default.createElement(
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
      /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "12", cy: "12", r: "10" }),
      /* @__PURE__ */ import_react3.default.createElement("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
      /* @__PURE__ */ import_react3.default.createElement("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
    )
  )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "header-center" }, /* @__PURE__ */ import_react3.default.createElement("a", { href: "/", className: "nav-link-item active" }, "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react3.default.createElement("a", { href: "teachers", className: "nav-link-item" }, "\u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"), /* @__PURE__ */ import_react3.default.createElement("a", { href: "subjects", className: "nav-link-item" }, "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react3.default.createElement("a", { href: "courses", className: "nav-link-item" }, "\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react3.default.createElement("a", { href: "exams", className: "nav-link-item" }, "\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react3.default.createElement("a", { href: "play-study", className: "nav-link-item play-study-nav-btn" }, "\u{1F3AE} Play & Study"), /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      href: "admin",
      className: "nav-link-item admin-portal-nav-btn",
      id: "adminPortalNavBtn",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-crown" }),
    " \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646\n                "
  )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "header-left" }, /* @__PURE__ */ import_react3.default.createElement("nav", { className: "header-actions", id: "authActions" }, /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      href: "login",
      className: "edge-button edge-button--secondary btn-outline"
    },
    "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
  ), /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      href: "register",
      className: "edge-button edge-button--primary btn-fill"
    },
    "\u0633\u062C\u0644 \u0627\u0644\u0622\u0646"
  )), /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: "user-dropdown-container",
      id: "userDropdownArea",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react3.default.createElement(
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
      /* @__PURE__ */ import_react3.default.createElement("span", { id: "navUserName" }, "\u0627\u0644\u0637\u0627\u0644\u0628"),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "user-icon-circle" }, "\u{1F464}")
    ),
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "user-dropdown-menu", id: "userMenu" }, /* @__PURE__ */ import_react3.default.createElement(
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
      "\n                            \u{1F451} \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646\n                        "
    ), /* @__PURE__ */ import_react3.default.createElement("a", { href: "profile", className: "menu-item" }, "\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "menu-item balance-item" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u{1F4B0} \u0627\u0644\u0631\u0635\u064A\u062F:"), /* @__PURE__ */ import_react3.default.createElement("span", { id: "userPoints" }, "0"), " \u062C.\u0645\n                        "), /* @__PURE__ */ import_react3.default.createElement("hr", null), /* @__PURE__ */ import_react3.default.createElement(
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
  ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "theme-capsule", "aria-label": "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0645\u0638\u0647\u0631" }, /* @__PURE__ */ import_react3.default.createElement(
    "button",
    {
      type: "button",
      className: "theme-toggle",
      "aria-label": "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646",
      "aria-pressed": "false",
      title: "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u0644\u0648\u0636\u0639 \u0627\u0644\u062F\u0627\u0643\u0646"
    }
  )), /* @__PURE__ */ import_react3.default.createElement(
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
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-bars" })
  ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mobile-nav-menu", id: "mobileNavMenu" }, /* @__PURE__ */ import_react3.default.createElement(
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
    "\n                \u{1F451} \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646\n            "
  ), /* @__PURE__ */ import_react3.default.createElement("a", { href: "/", className: "mobile-nav-link active" }, "\u{1F3E0} \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"), /* @__PURE__ */ import_react3.default.createElement("a", { href: "teachers", className: "mobile-nav-link" }, "\u{1F468}\u200D\u{1F3EB} \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"), /* @__PURE__ */ import_react3.default.createElement("a", { href: "subjects", className: "mobile-nav-link" }, "\u{1F4DA} \u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"), /* @__PURE__ */ import_react3.default.createElement("a", { href: "courses", className: "mobile-nav-link" }, "\u{1F3A5} \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"), /* @__PURE__ */ import_react3.default.createElement("a", { href: "exams", className: "mobile-nav-link" }, "\u{1F4DD} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"), /* @__PURE__ */ import_react3.default.createElement("a", { href: "play-study", className: "mobile-nav-link play-study-nav-btn" }, "\u{1F3AE} Play & Study"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mobile-menu-auth", id: "mobileAuthGuest" }, /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      href: "login",
      className: "edge-button edge-button--secondary btn-outline",
      style: { textAlign: "center" }
    },
    "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644"
  ), /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      href: "register",
      className: "edge-button edge-button--primary btn-fill",
      style: { textAlign: "center" }
    },
    "\u0633\u062C\u0644 \u0627\u0644\u0622\u0646"
  )), /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: "mobile-menu-auth",
      id: "mobileAuthUser",
      style: { display: "none" }
    },
    /* @__PURE__ */ import_react3.default.createElement("a", { href: "profile", className: "mobile-nav-link" }, "\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644"),
    /* @__PURE__ */ import_react3.default.createElement(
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
      "\u{1F6AA}\n                    \u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C"
    )
  ))), /* @__PURE__ */ import_react3.default.createElement("section", { className: "home-intro-hero", "aria-labelledby": "homeIntroTitle" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-ambient", "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement("span", null), /* @__PURE__ */ import_react3.default.createElement("span", null), /* @__PURE__ */ import_react3.default.createElement("span", null), /* @__PURE__ */ import_react3.default.createElement("span", null), /* @__PURE__ */ import_react3.default.createElement("span", null), /* @__PURE__ */ import_react3.default.createElement("span", null)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-intro-copy" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "home-intro-kicker" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-sparkles", "aria-hidden": "true" }), " EDGE Academy"), /* @__PURE__ */ import_react3.default.createElement("h1", { id: "homeIntroTitle" }, "\u0645\u0646\u0635\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629 \u0641\u064A\u0647\u0627 \u0643\u0644 \u0645\u0627 \u064A\u062D\u062A\u0627\u062C\u0647 \u0627\u0644\u0637\u0627\u0644\u0628 ", /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0644\u064A\u062A\u0641\u0648\u0642")), /* @__PURE__ */ import_react3.default.createElement("p", null, "\u0630\u0627\u0643\u0631 \u0628\u0637\u0631\u064A\u0642\u062A\u0643\u060C \u0627\u062E\u062A\u0627\u0631 \u0645\u062F\u0631\u0633\u0643\u060C \u0648\u062A\u0627\u0628\u0639 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F."), /* @__PURE__ */ import_react3.default.createElement("a", { className: "home-intro-cta", href: "register", hidden: true }, "\u0627\u0628\u062F\u0623 \u0631\u062D\u0644\u062A\u0643 ", /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-arrow-left", "aria-hidden": "true" }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-intro-visual", "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-intro-orbit" }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-intro-feature home-intro-feature--right" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-chalkboard-user" }), /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0645\u062F\u0631\u0633\u064A\u0646 \u0645\u062A\u062E\u0635\u0635\u064A\u0646")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-orbit-scene" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-orbit-platform" }, /* @__PURE__ */ import_react3.default.createElement("span", null)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-orbit-ring" }), /* @__PURE__ */ import_react3.default.createElement(
    "img",
    {
      src: "/imges/edge-orbit-assistant.svg",
      alt: "",
      width: "360",
      height: "320",
      fetchpriority: "high"
    }
  )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-intro-feature home-intro-feature--left" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-book-open" }), /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A")))), /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      id: "adminHeroBadge",
      style: {
        display: "none",
        maxWidth: "1200px",
        margin: "18px auto 0 auto",
        padding: "0 20px"
      }
    },
    /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        style: {
          background: "linear-gradient(135deg, #1e293b, #0f172a)",
          border: "1px solid #3b82f6",
          borderRadius: "14px",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          flexWrap: "wrap",
          gap: "14px"
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: "14px" } }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          style: {
            width: "44px",
            height: "44px",
            borderRadius: "10px",
            background: "rgba(59, 130, 246, 0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#60a5fa",
            fontSize: "1.3rem"
          }
        },
        /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-user-shield" })
      ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement(
        "h4",
        {
          style: {
            margin: "0",
            color: "#f8fafc",
            fontSize: "1.05rem",
            fontWeight: "700"
          }
        },
        "\u0623\u0647\u0644\u0627\u064B \u0628\u0643 \u0641\u064A \u0644\u0648\u062D\u0629 \u062A\u062D\u0643\u0645\n                        \u0627\u0644\u0645\u0633\u0624\u0648\u0644 (Admin)"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "p",
        {
          style: {
            margin: "3px 0 0 0",
            color: "#94a3b8",
            fontSize: "0.85rem"
          }
        },
        "\u064A\u0645\u0643\u0646\u0643 \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0646\u0635\u0629 \u0628\u0643\u0644 \u0633\u0647\u0648\u0644\u0629\u060C\n                        \u0648\u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u0643 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u0644\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0628\u062F\u0648\u0646 \u0623\u064A \u0642\u064A\u0648\u062F."
      ))),
      /* @__PURE__ */ import_react3.default.createElement(
        "a",
        {
          href: "admin",
          className: "edge-button edge-button--primary btn-fill",
          style: {
            background: "#2563eb",
            color: "#fff",
            padding: "10px 22px",
            fontWeight: "700",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 4px 12px rgba(37,99,235,0.35)"
          }
        },
        /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-tachometer-alt" }),
        /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646")
      )
    )
  ), /* @__PURE__ */ import_react3.default.createElement(HomeCatalogue, null), /* @__PURE__ */ import_react3.default.createElement(
    "section",
    {
      className: "home-faq-section",
      id: "home-faq",
      "aria-labelledby": "homeFaqTitle"
    },
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-faq-layout" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-faq-intro" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "home-section-kicker" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-circle-question", "aria-hidden": "true" }), " \u0623\u0633\u0626\u0644\u0629\n                    \u0634\u0627\u0626\u0639\u0629"), /* @__PURE__ */ import_react3.default.createElement("h2", { id: "homeFaqTitle" }, "\u0639\u0646\u062F\u0643 \u0633\u0624\u0627\u0644\u061F", /* @__PURE__ */ import_react3.default.createElement("br", null), /* @__PURE__ */ import_react3.default.createElement("span", null, "\u0625\u062D\u0646\u0627 \u062C\u0627\u0648\u0628\u0646\u0627 \u0639\u0644\u064A\u0647")), /* @__PURE__ */ import_react3.default.createElement("p", null, "\u062C\u0645\u0639\u0646\u0627\u0644\u0643 \u0623\u0647\u0645 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0639\u0646 EDGE Academy \u0639\u0634\u0627\u0646 \u062A\u0644\u0627\u0642\u064A \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0629 \u0628\u0633\u0647\u0648\u0644\u0629.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-faq-list" }, /* @__PURE__ */ import_react3.default.createElement(
      "details",
      {
        className: "home-faq-item",
        onPointerEnter: (e) => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
            e.currentTarget.open = true;
        },
        onPointerLeave: (e) => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
            e.currentTarget.open = false;
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("summary", null, "\u0625\u0632\u0627\u064A \u0623\u0642\u062F\u0631 \u0623\u0634\u062A\u0631\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A\u061F"),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-faq-answer" }, /* @__PURE__ */ import_react3.default.createElement("p", null, "\u062A\u0642\u062F\u0631 \u062A\u0634\u062A\u0631\u0643 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0643\u0648\u062F \u0627\u0644\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0644\u064A \u0628\u062A\u0633\u062A\u0644\u0645\u0647 \u0645\u0646 \u0627\u0644\u0645\u062F\u0631\u0633 \u0623\u0648 \u0627\u0644\u0633\u0646\u062A\u0631\u060C \u0623\u0648 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0631\u0635\u064A\u062F \u0627\u0644\u0645\u062D\u0641\u0638\u0629."))
    ), /* @__PURE__ */ import_react3.default.createElement(
      "details",
      {
        className: "home-faq-item",
        onPointerEnter: (e) => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
            e.currentTarget.open = true;
        },
        onPointerLeave: (e) => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
            e.currentTarget.open = false;
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("summary", null, "\u0647\u0644 \u0647\u0644\u0627\u0642\u064A \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0644\u0643\u0644 \u0645\u0627\u062F\u0629\u061F"),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-faq-answer" }, /* @__PURE__ */ import_react3.default.createElement("p", null, "\u0641\u064A\u0647 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0645\u0633\u062A\u0645\u0631\u0629 \u0641\u064A \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0648\u0627\u062F \u0648\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0634\u0647\u0631\u064A\u0629. \u0648\u0628\u0639\u062F \u0645\u0634\u0627\u0647\u062F\u0629 \u0643\u0644 \u0645\u062D\u0627\u0636\u0631\u0629\u060C \u0647\u062A\u0644\u0627\u0642\u064A \u0644\u0639\u0628\u0629 \u0623\u0633\u0626\u0644\u0629 \u062E\u0627\u0635\u0629 \u0628\u0647\u0627 \u0648\u062A\u0643\u0633\u0628 \u0645\u0646\u0647\u0627 \u0646\u0642\u0627\u0637."))
    ), /* @__PURE__ */ import_react3.default.createElement(
      "details",
      {
        className: "home-faq-item",
        onPointerEnter: (e) => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
            e.currentTarget.open = true;
        },
        onPointerLeave: (e) => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
            e.currentTarget.open = false;
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("summary", null, "\u064A\u0646\u0641\u0639 \u0623\u0639\u064A\u062F \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0623\u0648 \u0623\u0631\u0627\u062C\u0639 \u0625\u062C\u0627\u0628\u0627\u062A\u064A\u061F"),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-faq-answer" }, /* @__PURE__ */ import_react3.default.createElement("p", null, "\u0639\u062F\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0648\u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A \u0628\u064A\u062A\u062D\u062F\u062F\u0648\u0627 \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0643\u0644 \u0627\u0645\u062A\u062D\u0627\u0646\u060C \u0648\u0647\u062A\u0644\u0627\u0642\u064A \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0642\u0628\u0644 \u0645\u0627\n                            \u062A\u0628\u062F\u0623."))
    ), /* @__PURE__ */ import_react3.default.createElement(
      "details",
      {
        className: "home-faq-item",
        onPointerEnter: (e) => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
            e.currentTarget.open = true;
        },
        onPointerLeave: (e) => {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
            e.currentTarget.open = false;
        }
      },
      /* @__PURE__ */ import_react3.default.createElement("summary", null, "\u0647\u0644 \u0627\u0644\u0645\u0646\u0635\u0629 \u062A\u062C\u0645\u0639 \u0628\u064A\u0646 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0631\u0627\u062D\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629\u061F"),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "home-faq-answer" }, /* @__PURE__ */ import_react3.default.createElement("p", null, "\u0623\u064A\u0648\u0647\u060C EDGE Academy \u0628\u062A\u062C\u0645\u0639 \u0645\u062D\u062A\u0648\u0649 \u0644\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A\u0629 \u0648\u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629 \u0648\u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u064A\u064A\u0646. \u0643\u0644 \u0637\u0627\u0644\u0628 \u0628\u064A\u0634\u0648\u0641 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0645\u0631\u062D\u0644\u062A\u0647 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0648\u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0644\u062D\u0633\u0627\u0628\u0647."))
    )))
  ), /* @__PURE__ */ import_react3.default.createElement(
    "section",
    {
      className: "edge-benefits-section",
      id: "why-edge",
      "aria-labelledby": "edgeBenefitsTitle"
    },
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "edge-benefits-shell" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "edge-benefits-copy" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "home-section-kicker" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-star", "aria-hidden": "true" }), " \u0645\u0645\u064A\u0632\u0627\u062A \u0627\u0644\u0645\u0646\u0635\u0629"), /* @__PURE__ */ import_react3.default.createElement("h2", { id: "edgeBenefitsTitle" }, "\u0644\u064A\u0647 \u062A\u062E\u062A\u0627\u0631 ", /* @__PURE__ */ import_react3.default.createElement("span", null, "EDGE Academy"), "\u061F"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "edge-benefits-lead" }, "\u0643\u0644 \u0627\u0644\u0644\u064A \u062A\u062D\u062A\u0627\u062C\u0647 \u0639\u0634\u0627\u0646 \u062A\u062A\u0627\u0628\u0639 \u062F\u0631\u0627\u0633\u062A\u0643 \u0648\u062A\u0648\u0635\u0644 \u0644\u0645\u062D\u062A\u0648\u0627\u0643 \u0628\u0633\u0647\u0648\u0644\u0629."), /* @__PURE__ */ import_react3.default.createElement("div", { className: "edge-benefits-grid" }, /* @__PURE__ */ import_react3.default.createElement("article", { className: "edge-benefit-card edge-benefit-card-primary" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "edge-benefit-icon" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-user-graduate", "aria-hidden": "true" })), /* @__PURE__ */ import_react3.default.createElement("h3", null, "\u0646\u062E\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646"), /* @__PURE__ */ import_react3.default.createElement("p", null, "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0648\u062A\u062E\u0635\u0635\u0627\u062A\u0647\u0645 \u0648\u0627\u0641\u062A\u062D \u0635\u0641\u062D\u0629 \u0643\u0644 \u0645\u062F\u0631\u0633 \u0644\u0645\u062D\u062A\u0648\u0627\u0647.")), /* @__PURE__ */ import_react3.default.createElement("article", { className: "edge-benefit-card edge-benefit-card-navy" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "edge-benefit-icon" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-book-open", "aria-hidden": "true" })), /* @__PURE__ */ import_react3.default.createElement("h3", null, "\u0643\u0648\u0631\u0633\u0627\u062A \u0645\u0646\u0638\u0645\u0629"), /* @__PURE__ */ import_react3.default.createElement("p", null, "\u062A\u0635\u0641\u062D \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u062D\u0633\u0628 \u0627\u0644\u0645\u0627\u062F\u0629 \u0648\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A.")), /* @__PURE__ */ import_react3.default.createElement("article", { className: "edge-benefit-card edge-benefit-card-navy" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "edge-benefit-icon" }, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-clipboard-check", "aria-hidden": "true" })), /* @__PURE__ */ import_react3.default.createElement("h3", null, "\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0645\u0631\u0627\u062C\u0639\u0629"), /* @__PURE__ */ import_react3.default.createElement("p", null, "\u0627\u0639\u0631\u0641 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0648\u0631\u0627\u062C\u0639 \u0646\u062A\u064A\u062C\u062A\u0643 \u0645\u0646 \u062D\u0633\u0627\u0628\u0643.")), /* @__PURE__ */ import_react3.default.createElement("article", { className: "edge-benefit-card edge-benefit-card-light" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "edge-benefit-icon" }, /* @__PURE__ */ import_react3.default.createElement(
      "i",
      {
        className: "fas fa-mobile-screen-button",
        "aria-hidden": "true"
      }
    )), /* @__PURE__ */ import_react3.default.createElement("h3", null, "\u0648\u0635\u0648\u0644 \u0633\u0647\u0644"), /* @__PURE__ */ import_react3.default.createElement("p", null, "\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u0646\u0635\u0629 \u0645\u0646 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0623\u0648 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0648\u062A\u0627\u0628\u0639 \u062F\u0631\u0627\u0633\u062A\u0643 \u0645\u0646 \u0645\u0643\u0627\u0646\u0643.")))), /* @__PURE__ */ import_react3.default.createElement("figure", { className: "edge-benefits-visual" }, /* @__PURE__ */ import_react3.default.createElement(
      "img",
      {
        src: "/imges/edge-orbit-assistant.svg",
        alt: "\u0645\u0633\u0627\u0639\u062F EDGE Academy \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A",
        loading: "lazy",
        decoding: "async"
      }
    ), /* @__PURE__ */ import_react3.default.createElement("figcaption", null, /* @__PURE__ */ import_react3.default.createElement("i", { className: "fas fa-bolt", "aria-hidden": "true" }), " \u0645\u0639\u0627\u0643 \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629")))
  ), /* @__PURE__ */ import_react3.default.createElement("footer", { className: "site-footer" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "footer-container" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "footer-top" }, /* @__PURE__ */ import_react3.default.createElement("div", null), /* @__PURE__ */ import_react3.default.createElement("div", { className: "footer-social" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u062A\u0627\u0628\u0639\u0646\u0627 \u0639\u0644\u0649 \u0627\u0644\u0633\u0648\u0634\u064A\u0627\u0644 \u0645\u064A\u062F\u064A\u0627"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "social-icons" }, /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      href: "https://www.tiktok.com/@edgeacademy0?is_from_webapp=1&sender_device=pc",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "\u062A\u0627\u0628\u0639 EDGE Academy \u0639\u0644\u0649 \u062A\u064A\u0643 \u062A\u0648\u0643",
      title: "\u062A\u064A\u0643 \u062A\u0648\u0643"
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fab fa-tiktok", "aria-hidden": "true" })
  ), /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      href: "https://www.instagram.com/edgeacademy0?fqnt=amw2Y2s2ZGhqMmJx",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "\u062A\u0627\u0628\u0639 EDGE Academy \u0639\u0644\u0649 \u0625\u0646\u0633\u062A\u062C\u0631\u0627\u0645",
      title: "\u0625\u0646\u0633\u062A\u062C\u0631\u0627\u0645"
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fab fa-instagram", "aria-hidden": "true" })
  ), /* @__PURE__ */ import_react3.default.createElement(
    "a",
    {
      href: "https://www.facebook.com/profile.php?id=61594299283085&sk=grid",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "\u062A\u0627\u0628\u0639 EDGE Academy \u0639\u0644\u0649 \u0641\u064A\u0633\u0628\u0648\u0643",
      title: "\u0641\u064A\u0633\u0628\u0648\u0643"
    },
    /* @__PURE__ */ import_react3.default.createElement("i", { className: "fab fa-facebook-f", "aria-hidden": "true" })
  )))), /* @__PURE__ */ import_react3.default.createElement("hr", { className: "footer-line" }), /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: "footer-bottom",
      style: { justifyContent: "center", textAlign: "center" }
    },
    /* @__PURE__ */ import_react3.default.createElement("div", { className: "footer-info" }, /* @__PURE__ */ import_react3.default.createElement("p", null, "\xA9 2026 EDGE Academy. \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629. \u062A\u0637\u0648\u064A\u0631 ", /* @__PURE__ */ import_react3.default.createElement(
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
      "ENG/Zeyad\n                            Mohamed"
    )))
  ))));
}
