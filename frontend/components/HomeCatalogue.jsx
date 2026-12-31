import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CourseCard,
  TeacherCard,
  useCatalogue,
  useViewer,
  visibleCourse,
  visibleTeacher,
  subjectsOf,
  subjectIcon,
} from "./CatalogDirectories.jsx";

const grades = [
  "الأول الإعدادي",
  "الثاني الإعدادي",
  "الثالث الإعدادي",
  "الأول الثانوي",
  "الثاني الثانوي",
  "الثالث الثانوي",
];
function GradeSelect({ grade, change, user }) {
  if (user) return null;
  return (
    <label className="catalogue-grade-filter">
      <i className="fas fa-graduation-cap" aria-hidden="true" />
      <select
        aria-label="اختر الصف الدراسي"
        value={grade}
        onChange={(e) => change(e.target.value)}
      >
        <option value="">كل الصفوف الدراسية</option>
        {grades.map((g) => (
          <option key={g} value={"الصف " + g}>
            {g}
          </option>
        ))}
      </select>
    </label>
  );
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
  gridClass,
}) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const count = React.Children.toArray(children).length;
  function move(direction) {
    const el = ref.current?.querySelector(".home-carousel-track");
    if (!el) return;
    const card = el.firstElementChild;
    const width = card?.getBoundingClientRect().width || 280;
    el.scrollBy({
      left:
        direction *
        (width + (parseFloat(getComputedStyle(el).columnGap) || 18)),
      behavior: "smooth",
    });
  }
  function go(index) {
    const el = ref.current?.querySelector(".home-carousel-track");
    const card = el?.children[index];
    if (card)
      el.scrollBy({
        left:
          card.getBoundingClientRect().right - el.getBoundingClientRect().right,
        behavior: "smooth",
      });
  }
  function onScroll(event) {
    const el = event.currentTarget,
      right = el.getBoundingClientRect().right;
    let nearest = 0,
      distance = Infinity;
    Array.from(el.children).forEach((card, i) => {
      const d = Math.abs(card.getBoundingClientRect().right - right);
      if (d < distance) {
        nearest = i;
        distance = d;
      }
    });
    setActive(nearest);
  }
  useEffect(() => {
    setActive(0);
  }, [count, grade]);
  return (
    <section className={"home-react-section " + className} ref={ref}>
      <div className="section-container">
        <div className="catalogue-section-heading">
          <div>
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
          <div className="catalogue-section-controls">
            <div className="catalogue-nav-buttons">
              <button
                className="edge-button edge-button--icon nav-btn"
                aria-label="السابق"
                onClick={() => move(1)}
              >
                <i className="fas fa-chevron-right" />
              </button>
              <button
                className="edge-button edge-button--icon nav-btn"
                aria-label="التالي"
                onClick={() => move(-1)}
              >
                <i className="fas fa-chevron-left" />
              </button>
            </div>
            <GradeSelect grade={grade} change={change} user={user} />
            <a
              className="edge-button edge-button--primary btn-fill"
              href={href}
            >
              {link}
            </a>
          </div>
        </div>
        <div className={"home-carousel-track " + gridClass} onScroll={onScroll}>
          {children}
        </div>
        {count > 1 && (
          <div className="course-carousel-dots">
            {Array.from({ length: count }, (_, i) => (
              <button
                type="button"
                key={i}
                className={"dot" + (active === i ? " active" : "")}
                aria-label={"البطاقة " + (i + 1)}
                onClick={() => go(i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
export default function HomeCatalogue() {
  const state = useCatalogue(["/api/teachers", "/api/courses", "/api/videos"]);
  const user = useViewer();
  const [grade, setGrade] = useState("");
  useEffect(() => {
    try {
      setGrade(localStorage.getItem("edge_guest_grade_filter") || "");
    } catch {}
  }, []);
  function change(value) {
    setGrade(value);
    try {
      if (value) localStorage.setItem("edge_guest_grade_filter", value);
      else localStorage.removeItem("edge_guest_grade_filter");
    } catch {}
  }
  const [teachers = [], courses = [], videos = []] = state.data;
  const viewer = user || (grade ? { role: "student", grade } : null);
  const visible = teachers.filter((t) => visibleTeacher(t, viewer));
  const content = [
    ...courses.map((c) => ({ ...c, standalone: false })),
    ...videos
      .filter((v) => !v.courseId)
      .map((v) => ({ ...v, standalone: true })),
  ].filter((c) => visibleCourse(c, viewer));
  const groups = useMemo(() => {
    const map = new Map();
    for (const teacher of visible)
      for (const subject of subjectsOf(teacher))
        map.set(subject, (map.get(subject) || 0) + 1);
    return [...map];
  }, [visible]);
  const empty = (
    <div className="home-loading-state" role="status">
      {state.status === "loading" ? (
        "جاري تحميل البيانات..."
      ) : state.status === "error" ? (
        <button className="edge-button" onClick={state.retry}>
          إعادة المحاولة
        </button>
      ) : (
        "لا توجد بيانات متاحة حالياً."
      )}
    </div>
  );
  return (
    <>
      <Section
        title="المعلمين"
        subtitle="تعلم من أفضل الأساتذة المتخصصين لتصل لأعلى الدرجات"
        href="teachers"
        link="تصفح الجميع"
        className="teachers-section"
        gridClass="teachers-grid"
        grade={grade}
        change={change}
        user={user}
      >
        {state.status === "ready" && visible.length
          ? visible.map((t) => <TeacherCard key={t._id} teacher={t} />)
          : empty}
      </Section>
      <Section
        title="المواد الدراسية"
        href="subjects"
        link="عرض جميع المواد"
        className="subjects-section"
        gridClass="subjects-wrapper"
        grade={grade}
        change={change}
        user={user}
      >
        {state.status === "ready" && groups.length
          ? groups.map(([subject, count]) => (
              <a
                className="subject-card"
                key={subject}
                href={"subjects?subject=" + encodeURIComponent(subject)}
              >
                <div className="subject-icon-container">
                  <i className={"fas " + subjectIcon(subject)} />
                </div>
                <div className="subject-card-content">
                  <h3>{subject}</h3>
                  <div className="subject-stats">
                    <span>
                      <strong>{count}</strong>
                      <small>معلمين</small>
                    </span>
                  </div>
                  <span className="edge-button edge-button--primary subject-view-btn">
                    عرض الكل <i className="fas fa-arrow-left" />
                  </span>
                </div>
              </a>
            ))
          : empty}
      </Section>
      <Section
        title="الكورسات التعليمية المتاحة"
        href="courses"
        link="عرض جميع الكورسات"
        className="courses-section"
        gridClass="video-grid"
        grade={grade}
        change={change}
        user={user}
      >
        {state.status === "ready" && content.length
          ? content.map((c) => (
              <CourseCard
                key={(c.standalone ? "v" : "c") + c._id}
                item={c}
                standalone={c.standalone}
                user={user}
                teacher={teachers.find(
                  (t) =>
                    String(t._id) === String(c.teacherId?._id || c.teacherId),
                )}
              />
            ))
          : empty}
      </Section>
    </>
  );
}
