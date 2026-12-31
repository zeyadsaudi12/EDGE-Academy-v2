import React, { useEffect, useState } from "react";

const sections = ["home", "courses", "lectures", "results", "teachers"];
const labels = {
  home: "ملخصي",
  courses: "كورساتي",
  lectures: "محاضراتي",
  results: "نتائج الامتحانات",
  teachers: "المعلمون",
};
const paths = {
  home: "M3 10l9-7 9 7v10h-6v-7H9v7H3z",
  courses: "M2 9l10-5 10 5-10 5z M6 12v5c4 3 8 3 12 0v-5 M22 9v7",
  lectures: "M3 5h14v14H3z M17 10l5-3v10l-5-3",
  results: "M6 4h12v17H6z M9 2h6v4H9z M9 11h6 M9 15h6",
  teachers: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-5 3-8 8-8s8 3 8 8",
};
const empty = {
  courses: ["لم تشترك في أي كورس بعد.", "استكشاف الكورسات", "courses"],
  lectures: [
    "لا توجد محاضرات في مكتبتك حتى الآن.",
    "استكشاف الكورسات",
    "courses",
  ],
  results: ["لم تسجل أي نتائج امتحانات بعد.", "تصفح الامتحانات", "exams"],
  teachers: ["لم تتابع أي معلم بعد.", "استكشاف المعلمين", "teachers"],
};
const idOf = (value, key) => {
  const id =
    typeof value === "object" && value ? value[key] || value._id : value;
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
    cache: "no-store",
  });
  if (!response.ok) throw new Error("تعذر تحميل البيانات");
  return response.json();
}
function TabIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
function Card({ item, kind }) {
  const id = encodeURIComponent(item._id);
  const href =
    kind === "courses"
      ? "course-view?id=" + id
      : kind === "teachers"
        ? "teacher-profile?id=" + id
        : item.courseId
          ? "course-view?id=" + encodeURIComponent(idOf(item.courseId))
          : "watch?videoId=" + id + "&code=ALREADY_SUBSCRIBED";
  let image = "/imges/st.jpg";
  try {
    const url = new URL(
      item.imagePath || item.image || image,
      location.origin + "/",
    );
    if (["http:", "https:"].includes(url.protocol)) image = url.href;
  } catch {}
  const subtitle = item.teacherName || item.subjectAr || item.subject;
  return (
    <article className="sd-card">
      <img
        className="sd-card-image"
        src={image}
        alt=""
        loading="lazy"
        onError={(event) => {
          if (!event.currentTarget.src.endsWith("/imges/st.jpg"))
            event.currentTarget.src = "/imges/st.jpg";
        }}
      />
      <div className="sd-card-body">
        <h3>{item.title || item.name || "محتوى تعليمي"}</h3>
        {subtitle && <span className="sd-muted">{subtitle}</span>}
        <a className="sd-action" href={href}>
          {kind === "courses" || item.courseId
            ? "فتح الكورس"
            : kind === "teachers"
              ? "صفحة المعلم"
              : "مشاهدة المحاضرة"}
        </a>
      </div>
    </article>
  );
}
function Section({ kind, preview, state, select, retry }) {
  const items = preview ? state.items?.slice(0, 4) : state.items;
  return (
    <section className="sd-section">
      <div className="sd-section-head">
        {preview ? <h2>{labels[kind]}</h2> : <h1>{labels[kind]}</h1>}
        {preview && (
          <button
            className="sd-action"
            type="button"
            onClick={() => select(kind)}
          >
            عرض الكل ←
          </button>
        )}
      </div>
      {state.status === "loading" ? (
        <div className="sd-empty">جاري تحميل البيانات...</div>
      ) : state.status === "error" ? (
        <div className="sd-empty">
          <p>تعذر تحميل هذا القسم الآن.</p>
          <button className="sd-retry" onClick={retry}>
            إعادة المحاولة
          </button>
        </div>
      ) : !items?.length ? (
        <div className="sd-empty">
          <p>{empty[kind][0]}</p>
          <a className="sd-action" href={empty[kind][2]}>
            {empty[kind][1]}
          </a>
        </div>
      ) : (
        <>
          <div className="sd-grid">
            {items.map((item, index) =>
              kind === "results" ? (
                <article className="sd-panel sd-result" key={item._id || index}>
                  <div>
                    <h3>{item.examTitle || "امتحان إلكتروني"}</h3>
                    <span className="sd-muted">
                      {item.subject || "مادة دراسية"}
                    </span>
                  </div>
                  <strong>{Number(item.percentage) || 0}%</strong>
                </article>
              ) : (
                <Card key={item._id} item={item} kind={kind} />
              ),
            )}
          </div>
          {kind === "results" && (
            <a className="sd-action" href="exams">
              تصفح الامتحانات
            </a>
          )}
          {kind === "teachers" && (
            <a className="sd-action" href="teachers">
              جميع المعلمين
            </a>
          )}
        </>
      )}
    </section>
  );
}
const initialData = () =>
  Object.fromEntries(
    sections.slice(1).map((key) => [key, { status: "loading", items: [] }]),
  );

export default function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState("home");
  const [data, setData] = useState(initialData);
  const [accountError, setAccountError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    setUser(readUser());
    if (sections.includes(location.hash.slice(1)))
      setActive(location.hash.slice(1));
    setReady(true);
  }, []);
  useEffect(() => {
    if (!user?._id) return;
    let cancelled = false;
    setData(initialData());
    setAccountError(false);
    async function load() {
      let profile;
      try {
        const response = await getJson(
          "/api/users/" + encodeURIComponent(user._id),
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
        results:
          "/api/exams/student/" + encodeURIComponent(profile._id) + "/results",
      };
      const courseIds = new Set(
        (profile.subscribedCourses || []).map((x) => idOf(x, "courseId")),
      );
      const videoIds = new Set(
        (profile.subscribedVideos || []).map((x) => idOf(x, "videoId")),
      );
      const watched = new Set(
        (profile.watchedVideos || []).map((x) => idOf(x, "videoId")),
      );
      const teacherIds = new Set(
        (profile.followedTeachers || []).map((x) => idOf(x, "teacherId")),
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
                return (
                  videoIds.has(id) ||
                  watched.has(id) ||
                  (item.courseId && courseIds.has(idOf(item.courseId)))
                );
              });
            }
            if (!cancelled)
              setData((previous) => ({
                ...previous,
                [kind]: { status: "ready", items },
              }));
          } catch {
            if (!cancelled)
              setData((previous) => ({
                ...previous,
                [kind]: { status: "error", items: [] },
              }));
          }
        }),
      );
    }
    load();
    return () => {
      cancelled = true;
    };
    // Reload only when explicitly requested or the account changes.
  }, [user?._id, attempt]);
  const retry = () => setAttempt((value) => value + 1);
  if (!ready)
    return (
      <div className="sd-shell" role="status">
        جاري تحميل لوحة الطالب...
      </div>
    );
  if (!user?._id)
    return (
      <div className="sd-shell">
        <p>سجّل الدخول لعرض لوحة الطالب.</p>
        <a className="sd-action" href="login">
          تسجيل الدخول
        </a>
      </div>
    );
  if (accountError)
    return (
      <div className="sd-shell">
        <p>تعذر تحميل بيانات الحساب.</p>
        <button className="sd-retry" onClick={retry}>
          إعادة المحاولة
        </button>
      </div>
    );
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
  const section = (kind) => (
    <Section
      key={kind}
      kind={kind}
      preview={active === "home"}
      state={data[kind]}
      select={setActive}
      retry={retry}
    />
  );
  return (
    <div className="sd-shell">
      <div id="sd-welcome">
        <section className="sd-hero">
          <div className="sd-intro">
            <div className="sd-intro-copy">
              <div className="sd-eyebrow">لوحة الطالب · EDGE Academy</div>
              <h1>أهلاً بك يا {user.firstName || user.name || "الطالب"}</h1>
              <p>تابع كورساتك ومحاضراتك ونتائجك من مكان واحد.</p>
              <a className="sd-action" href="courses">
                استكشاف الكورسات
              </a>
            </div>
            <img
              className="sd-robot"
              src="/imges/edge-student-robot.webp"
              alt=""
              width="560"
              height="560"
              decoding="async"
            />
          </div>
          <div className="sd-summary">
            <h2>ملخص نشاطك الدراسي</h2>
            <div className="sd-stats">
              {sections.slice(1).map((key) => (
                <div className="sd-stat" key={key}>
                  <strong>
                    {data[key].status === "ready"
                      ? data[key].items.length
                      : "—"}
                  </strong>
                  <span>{labels[key]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <div className="sd-nav" role="tablist" aria-label="أقسام لوحة الطالب">
        {sections.map((key, index) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={"sd-tab-" + key}
            aria-controls="sd-content"
            aria-selected={active === key}
            tabIndex={active === key ? 0 : -1}
            onClick={() => setActive(key)}
            onKeyDown={(event) => moveTab(event, index)}
          >
            <TabIcon name={key} />
            {labels[key]}
          </button>
        ))}
      </div>
      <main id="sd-main" tabIndex={-1}>
        <div
          id="sd-content"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={"sd-tab-" + active}
        >
          {active === "home"
            ? [section("courses"), section("results")]
            : section(active)}
        </div>
      </main>
    </div>
  );
}
