import React, { useEffect, useMemo, useState } from "react";

function storedUser() {
  try {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  } catch {
    return null;
  }
}
export function useCatalogue(paths) {
  const [state, setState] = useState({ status: "loading", data: [] });
  const [revision, setRevision] = useState(0);
  const key = paths.join("|");
  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading", data: [] });
    Promise.all(
      key.split("|").map(async (path) => {
        const response = await fetch(path, {
          credentials: "same-origin",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("تعذر تحميل البيانات");
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("بيانات غير متوقعة");
        return data;
      }),
    )
      .then((data) => setState({ status: "ready", data }))
      .catch((error) => {
        if (error.name !== "AbortError")
          setState({ status: "error", data: [] });
      });
    return () => controller.abort();
  }, [key, revision]);
  return { ...state, retry: () => setRevision((n) => n + 1) };
}
export function useViewer() {
  const [user, setUser] = useState(null);
  useEffect(() => {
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
function Status({ state, empty = "لا توجد نتائج حالياً" }) {
  if (state.status === "loading")
    return <p role="status">جاري تحميل البيانات...</p>;
  if (state.status === "error")
    return (
      <div className="courses-empty" role="alert">
        <h3>تعذر تحميل البيانات</h3>
        <button className="edge-button" onClick={state.retry}>
          إعادة المحاولة
        </button>
      </div>
    );
  return (
    <div className="courses-empty" role="status">
      <i className="fas fa-search" />
      <h3>{empty}</h3>
    </div>
  );
}
export function TeacherCard({ teacher }) {
  const fallback = "/imges/teacher-placeholder.svg";
  return (
    <a
      className="teacher-card teacher-directory-card"
      href={"teacher-profile?id=" + encodeURIComponent(teacher._id)}
      aria-label={"عرض صفحة " + (teacher.name || "المعلم")}
    >
      <div className="teacher-avatar-container">
        <div className="teacher-avatar">
          <img
            src={imagePath(teacher.imagePath || teacher.image, fallback)}
            alt=""
            loading="lazy"
            decoding="async"
            onError={(event) => fallbackImage(event, fallback)}
          />
        </div>
      </div>
      <div className="teacher-card-meta">
        <div className="teacher-card-info">
          <h3 className="teacher-name">{teacher.name || "مدرس EDGE"}</h3>
          <span className="teacher-subject">
            {teacher.subjectAr || "مدرس المادة"}
          </span>
        </div>
        <span className="teacher-directory-arrow" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5m7-7-7 7 7 7" />
          </svg>
        </span>
      </div>
    </a>
  );
}
export function visibleTeacher(teacher, user) {
  if (user?.role !== "student") return true;
  const provider = teacher.providerType || "teacher";
  if (user.educationType === "university")
    return provider === "professor" || provider === "company";
  if (provider !== "teacher") return false;
  const grade = String(user.grade || "").trim();
  return (
    !grade ||
    !teacher.grades?.length ||
    teacher.grades.some((g) => {
      const value = String(g).trim();
      return value && (value.includes(grade) || grade.includes(value));
    })
  );
}
export function TeachersDirectory() {
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get("id") || params.get("teacherId");
    if (id) location.replace("teacher-profile?id=" + encodeURIComponent(id));
  }, []);
  const state = useCatalogue(["/api/teachers"]);
  const user = useViewer();
  const teachers = (state.data[0] || []).filter((t) => visibleTeacher(t, user));
  return (
    <div className="royal-wrapper" style={{ display: "block" }}>
      <main
        className="royal-content teachers-directory-shell"
        style={{ width: "100%" }}
      >
        <div className="glass-section-title">
          <h3>
            <i className="fas fa-users" /> جميع معلمي منصة EDGE Academy
          </h3>
        </div>
        {state.status !== "ready" || !teachers.length ? (
          <Status state={state} empty="لا يوجد معلمون مضافون حالياً." />
        ) : (
          <div
            className="teachers-grid"
            id="allTeachersGrid"
            style={{ display: "grid", gap: 24, marginTop: 20 }}
          >
            {teachers.map((t) => (
              <TeacherCard key={t._id} teacher={t} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
const subjectIcons = [
  ["رياضيات", "fa-calculator"],
  ["العلوم", "fa-flask"],
  ["علوم", "fa-flask"],
  ["عربي", "fa-book-open"],
  ["اللغة العربية", "fa-book-open"],
  ["فيزياء", "fa-atom"],
  ["كيمياء", "fa-vials"],
  ["إنجليزي", "fa-language"],
  ["الأحياء", "fa-dna"],
  ["تاريخ", "fa-landmark"],
  ["جغرافيا", "fa-earth-africa"],
  ["برمجة", "fa-laptop-code"],
];
export function subjectIcon(subject) {
  return (
    subjectIcons.find(([name]) => subject.includes(name))?.[1] || "fa-book"
  );
}
export function subjectsOf(teacher) {
  const subjects = String(teacher.subjectAr || "")
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);
  return subjects.length ? subjects : ["مواد أخرى"];
}
export function SubjectsDirectory() {
  const state = useCatalogue(["/api/teachers"]);
  const user = useViewer();
  const [selected, setSelected] = useState("all");
  useEffect(() => {
    const subject = new URLSearchParams(location.search).get("subject");
    if (subject?.trim()) setSelected(subject.trim());
  }, []);
  const groups = useMemo(() => {
    const map = new Map();
    for (const teacher of state.data[0] || []) {
      if (!visibleTeacher(teacher, user)) continue;
      for (const subject of subjectsOf(teacher)) {
        if (!map.has(subject)) map.set(subject, []);
        map.get(subject).push(teacher);
      }
    }
    return [...map.entries()];
  }, [state.data, user]);
  const shown =
    selected === "all"
      ? groups
      : groups.filter(
          ([name]) => name.toLowerCase() === selected.toLowerCase(),
        );
  return (
    <>
      <div className="subjects-hero">
        <h1>
          <i className="fas fa-layer-group" /> المواد الدراسية ونخبة المعلمين
        </h1>
        <p>
          اختر المادة لعرض المعلمين المتخصصين فيها، أو تصفح جميع المواد ومدرسيها
          مصنفين لكل مرحلة
        </p>
        {user?.role === "student" && user.grade && (
          <div className="student-grade-badge">{user.grade}</div>
        )}
      </div>
      <div className="subjects-grade-bar">
        <span className="grade-filter-label">
          <i className="fas fa-book-open" /> المادة الدراسية:
        </span>
        <button
          className={"grade-chip" + (selected === "all" ? " active" : "")}
          onClick={() => setSelected("all")}
        >
          جميع المواد
        </button>
        {groups.map(([name]) => (
          <button
            key={name}
            className={"grade-chip" + (selected === name ? " active" : "")}
            onClick={() => setSelected(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="subjects-main-container">
        {!shown.length || state.status !== "ready" ? (
          <Status state={state} />
        ) : (
          shown.map(([subject, teachers]) => (
            <section className="subject-row-block" key={subject}>
              <div className="subject-row-header">
                <div className="subject-row-title-wrap">
                  <div className="subject-icon-box">
                    <i className={"fas " + subjectIcon(subject)} />
                  </div>
                  <div>
                    <h2 className="subject-row-title">{subject}</h2>
                    <span className="subject-row-count">
                      {teachers.length} معلمين متخصصين في هذا المجال
                    </span>
                  </div>
                </div>
              </div>
              <div className="subject-teachers-row">
                {teachers.map((t) => (
                  <a
                    className="teacher-side-card"
                    key={t._id}
                    href={"teacher-profile?id=" + encodeURIComponent(t._id)}
                  >
                    <div className="teacher-side-avatar-wrap">
                      <img
                        className="teacher-side-avatar"
                        alt=""
                        loading="lazy"
                        src={imagePath(
                          t.imagePath || t.image,
                          "/imges/teacher-placeholder.svg",
                        )}
                        onError={(event) =>
                          fallbackImage(event, "/imges/teacher-placeholder.svg")
                        }
                      />
                    </div>
                    <h3 className="teacher-side-name">{t.name}</h3>
                    <span className="teacher-side-subject-badge">
                      {subject}
                    </span>
                    <div className="teacher-side-grades">
                      {(t.grades?.length ? t.grades : ["جميع المراحل"]).map(
                        (g) => (
                          <span key={g} className="grade-pill-tag">
                            {g}
                          </span>
                        ),
                      )}
                    </div>
                    <span className="teacher-side-btn">
                      <i className="fas fa-play-circle" /> الكورسات والمحاضرات
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </>
  );
}
export function visibleCourse(item, user) {
  if (item.hidden && item.hidden !== "false") return false;
  if (!user) return true;
  const audience = item.audienceType || "school";
  if (
    user.role === "student" &&
    user.educationType === "university" &&
    audience === "school"
  )
    return false;
  if (["university", "professional"].includes(audience)) {
    if (["admin", "teacher", "assistant"].includes(user.role)) return true;
    if (user.role !== "student" || user.educationType !== "university")
      return false;
    if (
      item.university &&
      String(item.university).trim().toLowerCase() !==
        String(user.university || "")
          .trim()
          .toLowerCase()
    )
      return false;
  }
  return !(
    user.role === "student" &&
    user.educationType !== "university" &&
    user.grade &&
    !["university", "professional"].includes(audience) &&
    item.grades?.length &&
    !item.grades.includes(user.grade)
  );
}
export function CourseCard({ item, teacher, standalone, user }) {
  const free =
    item.isFreeOpen === true ||
    (item.isFreeOpen == null &&
      item.requiresCode !== true &&
      !Number(item.price));
  const subscribed =
    (standalone ? user?.subscribedVideos : user?.subscribedCourses || []) || [];
  const joined = subscribed.some(
    (entry) =>
      String(
        typeof entry === "string"
          ? entry
          : entry.videoId?._id || entry.videoId || entry.courseId || entry._id,
      ) === String(item._id),
  );
  const canOpen =
    free || joined || user?.role === "admin" || user?.isAdmin === true;
  const url =
    "course-view?id=" +
    encodeURIComponent(item._id) +
    (canOpen ? "" : "&activate=1");
  const fallback = "/imges/st.jpg";
  const gradeLabels =
    item.audienceType === "university"
      ? [item.university || "محتوى جامعي"]
      : item.audienceType === "professional"
        ? [
            [item.organization, item.specialty, item.university]
              .filter(Boolean)
              .join(" · ") || "تدريب مهني",
          ]
        : item.grades?.length
          ? item.grades.slice(0, 3)
          : ["كل المراحل"];
  return (
    <article className="course-card course-card-featured">
      <div className="course-thumb-wrap">
        <span className="course-kind-badge">
          {standalone ? "محاضرة" : "كورس"}
        </span>
        <span className={"course-price-badge-overlay" + (free ? " free" : "")}>
          {free
            ? "مجاني"
            : Number(item.price) > 0
              ? item.price + " جنية"
              : "مجاني بكود"}
        </span>
        <img
          className="course-thumb"
          src={imagePath(item.imagePath || item.image, fallback)}
          alt={item.title || ""}
          loading="lazy"
          onError={(event) => fallbackImage(event, fallback)}
        />
      </div>
      <div className="course-body">
        <div className="course-grade-row">
          {gradeLabels.map((g, i) => (
            <span className="course-grade-pill" key={i}>
              <i className="fas fa-graduation-cap" /> {g}
            </span>
          ))}
        </div>
        <h3 className="course-title">{item.title}</h3>
        {(item.teacherName || teacher?.name) && (
          <div className="course-card-teacher">
            <i className="fas fa-chalkboard-teacher" />{" "}
            <span>{item.teacherName || teacher.name}</span>
          </div>
        )}
        {item.description && (
          <p className="course-description">{item.description}</p>
        )}
        <div className="course-info-row">
          <span className="course-content-count">
            <i className={standalone ? "fas fa-play-circle" : "fas fa-video"} />
            {standalone
              ? " محاضرة منفصلة"
              : " " + (item.videoCount || 0) + " محاضرة"}
          </span>
          <span className="course-content-count">
            <i className="fas fa-users" />{" "}
            {Number(item.subscriberCount || 0).toLocaleString("ar-EG")} مشترك
          </span>
        </div>
        <div className="course-btns">
          {standalone ? (
            <button
              className="edge-button edge-button--primary btn-join"
              onClick={() => window.watchVideo?.(String(item._id))}
            >
              {joined
                ? "مشاهدة المحاضرة"
                : free
                  ? "الاشتراك مجاناً"
                  : "الاشتراك في المحاضرة"}
            </button>
          ) : (
            <a
              className={
                "edge-button " +
                (canOpen
                  ? "edge-button--secondary btn-enter"
                  : "edge-button--primary btn-join")
              }
              href={url}
            >
              {canOpen ? "الدخول للكورس" : "الاشتراك في الكورس"}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
export function CoursesDirectory() {
  const state = useCatalogue(["/api/courses", "/api/videos", "/api/teachers"]);
  const user = useViewer();
  const [teacher, setTeacher] = useState("all");
  const [search, setSearch] = useState("");
  const [courses = [], videos = [], teachers = []] = state.data;
  const items = [
    ...courses.map((x) => ({ ...x, standalone: false })),
    ...videos
      .filter((x) => !x.courseId)
      .map((x) => ({ ...x, standalone: true })),
  ].filter((item) => visibleCourse(item, user));
  const teacherMap = new Map(teachers.map((t) => [String(t._id), t]));
  const chips = new Map();
  items.forEach((item) => {
    const id = String(item.teacherId?._id || item.teacherId || "");
    if (id && !chips.has(id))
      chips.set(id, item.teacherName || teacherMap.get(id)?.name || "معلم");
  });
  const term = search.trim().toLowerCase();
  const filtered = items.filter(
    (item) =>
      (teacher === "all" ||
        String(item.teacherId?._id || item.teacherId) === teacher) &&
      (!term ||
        [item.title, item.teacherName, item.description].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(term),
        )),
  );
  return (
    <>
      <section className="courses-library-hero">
        <h1>
          <i className="fas fa-layer-group" style={{ marginLeft: 10 }} /> مكتبة
          الكورسات
        </h1>
        <p>اختر كورسك وابدأ رحلة التعلم</p>
      </section>
      <div className="courses-filter-bar">
        <span className="filter-label">
          <i className="fas fa-chalkboard-teacher" /> فلتر المدرس:
        </span>
        <div className="filter-chips" role="group" aria-label="فلتر المدرس">
          {[["all", "الكل"], ...chips].map(([id, name]) => (
            <button
              key={id}
              className={"filter-chip" + (teacher === id ? " active" : "")}
              aria-pressed={teacher === id}
              onClick={() => setTeacher(id)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="courses-search-wrap">
          <i className="fas fa-search" />
          <input
            className="courses-search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث عن كورس أو محاضرة..."
          />
        </div>
      </div>
      {state.status === "ready" && filtered.length > 0 && (
        <p className="courses-results-info">
          عدد الكورسات والمحاضرات: <span>{filtered.length}</span>
        </p>
      )}
      <div className="courses-library-grid">
        {state.status !== "ready" || !filtered.length ? (
          <Status state={state} />
        ) : (
          filtered.map((item) => (
            <CourseCard
              key={(item.standalone ? "v" : "c") + item._id}
              item={item}
              standalone={item.standalone}
              teacher={teacherMap.get(
                String(item.teacherId?._id || item.teacherId),
              )}
              user={user}
            />
          ))
        )}
      </div>
    </>
  );
}
