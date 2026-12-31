import React, { useEffect, useState } from "react";

function readUser() {
  try {
    return JSON.parse(localStorage.getItem("currentUser") || "null");
  } catch {
    return null;
  }
}
function isFree(course) {
  return (
    course.isFreeOpen === true ||
    (course.isFreeOpen == null &&
      course.requiresCode !== true &&
      (course.price == null || Number(course.price) === 0))
  );
}
function image(value) {
  return value || "/imges/st.jpg";
}
function fallback(event) {
  if (!event.currentTarget.src.endsWith("/imges/st.jpg"))
    event.currentTarget.src = "/imges/st.jpg";
}
export default function CourseDetails() {
  const [user, setUser] = useState(undefined);
  const [state, setState] = useState({ status: "loading" });
  const [modal, setModal] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);
  const [id, setId] = useState("");
  useEffect(() => {
    setUser(readUser());
    setId(new URLSearchParams(location.search).get("id") || "");
  }, []);
  useEffect(() => {
    if (user === undefined) return;
    if (!id) {
      setState({ status: "error", message: "لم يتم تحديد كورس صالح." });
      return;
    }
    const controller = new AbortController();
    async function load() {
      setState({ status: "loading" });
      try {
        const query = user?._id
          ? "?userId=" + encodeURIComponent(user._id)
          : "";
        const response = await fetch(
          "/api/courses/" + encodeURIComponent(id) + "/videos" + query,
          {
            credentials: "same-origin",
            signal: controller.signal,
            headers: user?._id ? { "x-user-id": user._id } : {},
          },
        );
        const data = await response.json();
        if (!response.ok || !data.success)
          throw new Error(data.message || "تعذر تحميل الكورس.");
        if (controller.signal.aborted) return;
        setState({
          status: "ready",
          course: data.course,
          videos: data.videos || [],
          enrolled: Boolean(data.isEnrolled),
        });
        if (
          new URLSearchParams(location.search).get("activate") === "1" &&
          !data.isEnrolled &&
          !data.course.isFreeOpen &&
          revision === 0 &&
          user?._id
        )
          setModal(true);
      } catch (error) {
        if (!controller.signal.aborted)
          setState({ status: "error", message: error.message });
      }
    }
    load();
    return () => controller.abort();
  }, [id, user?._id, revision]);
  const course = state.course;
  useEffect(() => {
    if (course?.title) document.title = course.title + " | EDGE Academy";
  }, [course]);
  function openModal() {
    if (!user?._id) {
      location.href = "login";
      return;
    }
    setFeedback("");
    setModal(true);
  }
  async function enroll() {
    if (!course || !user?._id || busy) return;
    const free = isFree(course),
      price = Number(course.price);
    if (!free && (!Number.isFinite(price) || price <= 0)) return;
    if (
      !free &&
      !window.confirm(
        "سيتم خصم " +
          price +
          " جنيه من رصيد المحفظة للاشتراك في الكورس. متابعة؟",
      )
    )
      return;
    setBusy(true);
    setFeedback("");
    try {
      const endpoint = free
        ? "/api/courses/" + encodeURIComponent(id) + "/buy"
        : "/api/users/" + encodeURIComponent(user._id) + "/buy-course";
      const response = await fetch(endpoint, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          free ? { paymentMethod: "free" } : { courseId: id },
        ),
      });
      const data = await response.json();
      if (!response.ok || !data.success)
        throw new Error(data.message || "تعذر الاشتراك في الكورس.");
      const updated = {
        ...user,
        subscribedCourses: [
          ...(user.subscribedCourses || []),
          {
            courseId: id,
            purchasedAt: new Date().toISOString(),
            codeUsed: data.codeUsed || (free ? "FREE_OPEN" : "WALLET_BALANCE"),
          },
        ],
      };
      if (data.balance != null && Number.isFinite(Number(data.balance)))
        updated.balance = Number(data.balance);
      localStorage.setItem("currentUser", JSON.stringify(updated));
      setUser(updated);
      setModal(false);
      setRevision((n) => n + 1);
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setBusy(false);
    }
  }
  if (state.status === "loading")
    return (
      <div className="cv-page-wrap" role="status">
        جاري تحميل بيانات الكورس...
      </div>
    );
  if (state.status === "error")
    return (
      <div className="cv-page-wrap">
        <p role="alert">{state.message}</p>
        <a href="courses">العودة إلى الكورسات</a>
        <button
          className="cv-play-btn"
          onClick={() => setRevision((n) => n + 1)}
        >
          إعادة المحاولة
        </button>
      </div>
    );
  const { videos, enrolled } = state;
  const admin = user?.role === "admin",
    access = enrolled || admin,
    free = isFree(course);
  const price = free
    ? "مجاني"
    : Number(course.price) > 0
      ? course.price + " جنيه"
      : "السعر غير محدد";
  return (
    <>
      <div className="cv-page-wrap">
        <nav className="cv-breadcrumb">
          <a href="/">الرئيسية</a>
          <i className="fas fa-chevron-left" />
          <a href="courses">الكورسات</a>
          <i className="fas fa-chevron-left" />
          <span>{course.title}</span>
        </nav>
        <div className="cv-main-layout">
          <div className="cv-content-col">
            <div className="cv-header-card">
              <h1 className="cv-course-title">{course.title}</h1>
              {course.teacherName && (
                <div className="cv-teacher-row">
                  <img
                    className="cv-teacher-avatar"
                    src={image(course.teacherImage)}
                    alt=""
                    onError={fallback}
                  />
                  <div>
                    <a
                      className="cv-teacher-info-name"
                      href={
                        course.teacherId
                          ? "teacher-profile?id=" +
                            encodeURIComponent(
                              course.teacherId?._id || course.teacherId,
                            )
                          : "teachers"
                      }
                    >
                      {course.teacherName}
                    </a>
                    {course.teacherSubject && (
                      <div className="cv-teacher-info-sub">
                        {course.teacherSubject}
                      </div>
                    )}
                  </div>
                </div>
              )}
              <div className="cv-tags-bar">
                <span className="cv-badge">
                  <i className="fas fa-video" /> {videos.length} محاضرة
                </span>
                {(course.grades || []).map((g) => (
                  <span className="cv-badge" key={g}>
                    <i className="fas fa-graduation-cap" /> {g}
                  </span>
                ))}
                {free ? (
                  <span className="cv-badge">مجاني بعد الاشتراك</span>
                ) : (
                  enrolled && (
                    <span className="cv-badge badge-enrolled">
                      مشترك في الكورس
                    </span>
                  )
                )}
              </div>
              {course.description && (
                <p className="cv-desc-box">{course.description}</p>
              )}
            </div>
            <div className="cv-lectures-card">
              <div className="cv-lectures-header">
                <h2>
                  <i className="fas fa-play-circle" /> محاضرات ومحتوى الكورس
                </h2>
                <span className="cv-count-pill">{videos.length} محاضرة</span>
              </div>
              <div className="cv-videos-list">
                {!videos.length ? (
                  <p>لا توجد محاضرات متاحة في هذا الكورس حالياً.</p>
                ) : (
                  videos.map((video, index) => {
                    const unlocked = Boolean(video.isUnlocked || admin),
                      blocked = Boolean(video.accessBlocked);
                    return (
                      <article
                        className={"cv-v-item" + (unlocked ? " unlocked" : "")}
                        key={video._id}
                      >
                        <div className="cv-v-num">{index + 1}</div>
                        <img
                          className="cv-v-thumbnail"
                          src={image(video.imagePath || course.imagePath)}
                          alt=""
                          onError={fallback}
                        />
                        <div className="cv-v-details">
                          <div className="cv-v-title">{video.title}</div>
                          <div className="cv-v-meta">
                            <span>
                              <i className="fas fa-clock" />{" "}
                              {blocked
                                ? "موقوف من الإدارة"
                                : video.releaseAfterDays > 0
                                  ? "بعد " + video.releaseAfterDays + " يوم"
                                  : "متاح فور التفعيل"}
                            </span>
                            {!unlocked && video.daysRemaining > 0 && (
                              <span>متاح بعد {video.daysRemaining} يوم</span>
                            )}
                          </div>
                        </div>
                        <div className="cv-v-action-btn">
                          {blocked ? (
                            <button disabled className="cv-lock-pill">
                              موقوف
                            </button>
                          ) : unlocked ? (
                            <a
                              className="cv-play-btn"
                              href={
                                "watch?videoId=" +
                                encodeURIComponent(video._id) +
                                "&code=ALREADY_SUBSCRIBED"
                              }
                            >
                              <i className="fas fa-play" /> مشاهدة
                            </a>
                          ) : access ? (
                            <button disabled className="cv-lock-pill">
                              غير متاح بعد
                            </button>
                          ) : (
                            <button
                              className="cv-lock-pill"
                              onClick={openModal}
                            >
                              فعّل الكورس
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </div>
          </div>
          <div className="cv-sidebar-col">
            <aside className="cv-summary-card">
              <div className="cv-summary-thumb-box">
                <img
                  className="cv-summary-thumb"
                  src={image(course.imagePath)}
                  alt={course.title}
                  onError={fallback}
                />
                <span className="cv-summary-price-badge">{price}</span>
              </div>
              <div className="cv-summary-body">
                <div className="cv-summary-price-text">{price}</div>
                <ul className="cv-features-list">
                  {[
                    videos.length + " محاضرة داخل الكورس",
                    "متابعة المحتوى حسب موعد الإتاحة",
                    "مشاهدة من المنصة في أي وقت",
                  ].map((text) => (
                    <li key={text}>
                      <i className="fas fa-check-circle" /> {text}
                    </li>
                  ))}
                </ul>
                <div className="cv-summary-actions">
                  {access ? (
                    <div className="cv-enrolled-banner">
                      {admin
                        ? "لديك صلاحية إدارة الكورس"
                        : "أنت مشترك في الكورس"}
                    </div>
                  ) : (
                    <button
                      className="cv-btn-subscribe-main"
                      onClick={openModal}
                    >
                      {free ? "اشترك مجاناً" : "اشترك برصيد المحفظة"}
                    </button>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
      {modal && (
        <div className="cv-modal-backdrop active" role="presentation">
          <div
            className="cv-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="الاشتراك في الكورس"
          >
            <div style={{ fontSize: "2.5rem" }}>
              <i className="fas fa-wallet" />
            </div>
            <h3>تفعيل واشتراك في الكورس</h3>
            <p>
              {free
                ? "هذا الكورس مجاني، اشترك لفتح محاضراته."
                : "سيتم خصم قيمة الكورس من رصيد المحفظة عند تأكيد الاشتراك."}
            </p>
            {!free && (
              <p>
                السعر: {price} · رصيدك: {Number(user?.balance) || 0} جنيه
              </p>
            )}
            {feedback && <p role="alert">{feedback}</p>}
            {(free || Number(course.price) > 0) && (
              <button
                className="cv-submit-btn"
                disabled={busy}
                onClick={enroll}
              >
                {free ? "اشترك مجاناً" : "الاشتراك من المحفظة"}
              </button>
            )}
            <button
              className="cv-cancel-btn"
              disabled={busy}
              onClick={() => setModal(false)}
            >
              إلغاء
            </button>
          </div>
        </div>
      )}
    </>
  );
}
