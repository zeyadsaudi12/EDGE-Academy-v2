import React, { useEffect, useState } from "react";
import { CourseCard, useViewer, visibleCourse } from "./CatalogDirectories.jsx";

function idOf(entry) {
  return String(
    typeof entry === "object" && entry
      ? entry.teacherId?._id || entry.teacherId || entry._id
      : entry,
  );
}
export default function TeacherProfile() {
  const user = useViewer();
  const [state, setState] = useState({ status: "loading" });
  const [grade, setGrade] = useState("all");
  const [search, setSearch] = useState("");
  const [following, setFollowing] = useState(false);
  const [count, setCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("id");
    if (!id) {
      setState({ status: "error" });
      return;
    }
    const controller = new AbortController();
    async function load() {
      setState({ status: "loading" });
      try {
        const get = async (path) => {
          const response = await fetch(path, { signal: controller.signal });
          if (!response.ok) throw new Error();
          return response.json();
        };
        const [teacher, courses, videos] = await Promise.all([
          get("/api/teachers/" + encodeURIComponent(id)),
          get("/api/courses"),
          get("/api/videos"),
        ]);
        if (!Array.isArray(courses) || !Array.isArray(videos) || !teacher?._id)
          throw new Error();
        let counts = {};
        try {
          counts = await get("/api/teachers/follower-counts");
        } catch {}
        if (!controller.signal.aborted) {
          setCount(Number(counts[id]) || 0);
          setState({
            status: "ready",
            teacher,
            courses: courses.filter(
              (c) => String(c.teacherId?._id || c.teacherId) === id,
            ),
            videos: videos.filter(
              (v) =>
                String(v.teacherId?._id || v.teacherId) === id && !v.courseId,
            ),
          });
        }
      } catch {
        if (!controller.signal.aborted) setState({ status: "error" });
      }
    }
    load();
    return () => controller.abort();
  }, [revision]);
  useEffect(() => {
    setFollowing(
      Boolean(
        state.teacher &&
        (user?.followedTeachers || []).some(
          (t) => idOf(t) === String(state.teacher._id),
        ),
      ),
    );
  }, [user, state.teacher]);
  async function toggleFollow() {
    if (!user?._id) {
      location.href = "login";
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch(
        "/api/users/" + encodeURIComponent(user._id) + "/follow",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ teacherId: state.teacher._id }),
        },
      );
      const data = await response.json();
      if (!response.ok || !data.success)
        throw new Error(data.message || "تعذر تحديث المتابعة");
      setFollowing(data.isFollowing);
      setCount((n) => Math.max(0, n + (data.isFollowing ? 1 : -1)));
      localStorage.setItem(
        "currentUser",
        JSON.stringify({ ...user, followedTeachers: data.followedTeachers }),
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  if (state.status === "loading")
    return (
      <section className="tp-hero-section">
        <div className="tp-hero-container" role="status">
          جاري تحميل بيانات المدرس...
        </div>
      </section>
    );
  if (state.status === "error")
    return (
      <section className="tp-hero-section">
        <div className="tp-hero-container">
          <h1>تعذر تحميل صفحة المعلم</h1>
          <button className="tp-chip" onClick={() => setRevision((n) => n + 1)}>
            إعادة المحاولة
          </button>
          <a href="teachers">العودة للمعلمين</a>
        </div>
      </section>
    );
  const { teacher } = state;
  const provider = teacher.providerType || "teacher";
  if (
    user?.role === "student" &&
    (user.educationType === "university") !==
      ["professor", "company"].includes(provider)
  ) {
    return (
      <section className="tp-hero-section">
        <div className="tp-hero-container">
          <h1>هذه الصفحة غير متاحة لمرحلتك الدراسية</h1>
          <a href="teachers">العودة للمعلمين</a>
        </div>
      </section>
    );
  }
  const items = [
    ...state.courses.map((x) => ({ ...x, standalone: false })),
    ...state.videos.map((x) => ({ ...x, standalone: true })),
  ].filter((x) => visibleCourse(x, user));
  const grades = [...new Set(items.flatMap((x) => x.grades || []))];
  const shown = items.filter(
    (x) =>
      (grade === "all" || !x.grades?.length || x.grades.includes(grade)) &&
      (!search ||
        [x.title, x.description].some((v) =>
          String(v || "")
            .toLowerCase()
            .includes(search.toLowerCase()),
        )),
  );
  return (
    <>
      <section className="tp-hero-section">
        <div className="tp-hero-container">
          <div className="tp-avatar-box">
            <img
              className="tp-avatar-img"
              src={teacher.imagePath || "/imges/teacher-placeholder.svg"}
              alt={teacher.name || ""}
            />
            <span className="tp-avatar-badge">
              <i className="fas fa-check" />
            </span>
          </div>
          <div className="tp-hero-details">
            <h1 className="tp-teacher-name">{teacher.name}</h1>
            <span className="tp-subject-tag">
              <i className="fas fa-book" /> {teacher.subjectAr || "مدرس"}
            </span>
            <p className="tp-bio-text">
              {teacher.bio || "مدرس متميز على منصة EDGE Academy."}
            </p>
            <div className="tp-stats-row">
              <div className="tp-stat-pill">{items.length} محتوى متاح</div>
              <div className="tp-stat-pill">{count} متابع</div>
              <div className="tp-stat-pill">
                {teacher.rating || 5} تقييم المعلم
              </div>
            </div>
            <div className="tp-hero-actions">
              {user?.role === "admin" ? (
                <>
                  <a
                    className="tp-action-btn"
                    href={
                      "teacher-dashboard?teacherId=" +
                      encodeURIComponent(teacher._id)
                    }
                  >
                    لوحة المعلم
                  </a>
                  <a className="tp-action-btn tp-action-outline" href="admin">
                    لوحة الإدارة
                  </a>
                </>
              ) : user?.role === "teacher" &&
                String(user.teacherId) === String(teacher._id) ? (
                <a className="tp-action-btn" href="teacher-dashboard">
                  لوحة متابعة طلابك
                </a>
              ) : (
                <button
                  className={"tp-follow-btn" + (following ? " following" : "")}
                  disabled={busy}
                  onClick={toggleFollow}
                >
                  <i
                    className={
                      "fas " + (following ? "fa-user-check" : "fa-user-plus")
                    }
                  />{" "}
                  {following ? "إلغاء المتابعة" : "متابعة المعلم"}
                </button>
              )}
              {error && <p role="alert">{error}</p>}
            </div>
          </div>
        </div>
      </section>
      <div className="tp-filter-bar">
        <div className="tp-grade-chips">
          {[["all", "جميع المراحل"], ...grades.map((g) => [g, g])].map(
            ([id, label]) => (
              <button
                key={id}
                className={"tp-chip" + (grade === id ? " active" : "")}
                aria-pressed={grade === id}
                onClick={() => setGrade(id)}
              >
                {label}
              </button>
            ),
          )}
        </div>
        <div className="tp-search-box">
          <i className="fas fa-search" />
          <input
            className="tp-search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث في الكورسات..."
          />
        </div>
      </div>
      <main className="tp-content-section">
        <div className="tp-section-heading">
          <h2>
            <i className="fas fa-layer-group" /> الكورسات والمحاضرات المتاحة
          </h2>
          <span>{shown.length} محتوى</span>
        </div>
        <div className="tp-courses-grid">
          {shown.length ? (
            shown.map((item) => (
              <CourseCard
                key={(item.standalone ? "v" : "c") + item._id}
                item={item}
                standalone={item.standalone}
                user={user}
              />
            ))
          ) : (
            <div className="tp-empty-box">
              <h3>لا توجد كورسات متاحة حالياً</h3>
              <p>جرّب تغيير المرحلة أو البحث باسم مختلف.</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
