import React, { useEffect, useRef, useState } from "react";

const statuses = {
  open: "مفتوح",
  in_progress: "قيد المعالجة",
  resolved: "تم الحل",
};
const categories = {
  technical: "مشكلة تقنية",
  course: "الكورسات والمحاضرات",
  wallet: "المحفظة والدفع",
  account: "الحساب الشخصي",
  other: "أخرى",
};
const blank = {
  subject: "",
  contactEmail: "",
  category: "technical",
  message: "",
};
const date = (value) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" });
};
function draft(key, value) {
  try {
    if (arguments.length === 1)
      return JSON.parse(sessionStorage.getItem(key) || "null");
    if (value == null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(value));
  } catch {}
  return null;
}
async function request(path, options = {}) {
  const response = await fetch("/api/support" + path, {
    credentials: "same-origin",
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success)
    throw new Error(data.message || "تعذر تنفيذ الطلب.");
  return data;
}
function resizeFrame(element) {
  const frame = window.frameElement;
  if (frame?.id !== "profileSupportFrame" || !element) return;
  if (window.matchMedia("(max-width: 760px)").matches) {
    frame.style.minHeight = "0";
    frame.style.height =
      Math.ceil(element.getBoundingClientRect().height) + 2 + "px";
  }
}
export default function SupportCenter() {
  const [user, setUser] = useState(undefined);
  const [filter, setFilter] = useState("all");
  const [tickets, setTickets] = useState([]);
  const [selected, setSelected] = useState("");
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(blank);
  const [reply, setReply] = useState("");
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);
  const [embedded, setEmbedded] = useState(false);
  const main = useRef(null);
  const admin = user?.role === "admin";
  const prefix = user?._id
    ? "edge:support-draft:" + user.role + ":" + user._id + ":"
    : "";
  const base = admin ? "/admin" : "/mine";

  useEffect(() => {
    let current = null;
    try {
      current = JSON.parse(localStorage.getItem("currentUser") || "null");
    } catch {}
    setUser(current);
    setEmbedded(new URLSearchParams(location.search).get("embed") === "1");
  }, []);
  useEffect(() => {
    if (!prefix) return;
    setForm({
      ...blank,
      contactEmail: user.email || "",
      ...(draft(prefix + "new") || {}),
    });
    setSelected(
      new URLSearchParams(location.search).get("ticketId") ||
        draft(prefix + "selected") ||
        "",
    );
  }, [prefix]);
  useEffect(() => {
    if (!user?._id || !["student", "admin"].includes(user.role)) return;
    let live = true;
    async function refresh() {
      try {
        const list = await request(
          admin ? "/admin?status=" + encodeURIComponent(filter) : "/mine",
        );
        if (!live) return;
        setTickets(list.tickets || []);
        if (selected) {
          const detail = await request(
            base + "/" + encodeURIComponent(selected),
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
    }, 6000);
    return () => {
      live = false;
      clearInterval(interval);
    };
  }, [user, filter, selected, admin, base]);
  useEffect(() => {
    if (!prefix) return;
    draft(prefix + "selected", selected || null);
    setReply(selected ? draft(prefix + "reply:" + selected) || "" : "");
  }, [prefix, selected]);
  useEffect(() => {
    document.body.classList.toggle("student-support", user?.role === "student");
    document.body.classList.toggle("support-embed", embedded);
    document.body.classList.toggle("ticket-open", Boolean(selected));
    return () => {
      document.body.classList.remove(
        "student-support",
        "support-embed",
        "ticket-open",
      );
    };
  }, [user, embedded, selected]);
  useEffect(() => {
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
        body: JSON.stringify(form),
      });
      if (prefix) draft(prefix + "new", null);
      setForm({ ...blank, contactEmail: user.email || "" });
      selectTicket(data.ticket.id);
      setAlert("تم فتح التذكرة بنجاح.");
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
          body: JSON.stringify({ message: reply }),
        },
      );
      setReply("");
      if (prefix) draft(prefix + "reply:" + selected, null);
      if (data.ticket) setTicket(data.ticket);
      else
        setTicket(
          (await request(base + "/" + encodeURIComponent(selected))).ticket,
        );
      setAlert("تم إرسال الرد.");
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
          body: JSON.stringify({ status }),
        },
      );
      setTicket(data.ticket || { ...ticket, status });
      setTickets((previous) =>
        previous.map((t) => (t.id === selected ? { ...t, status } : t)),
      );
      setAlert("تم تحديث الحالة.");
    } catch (error) {
      setAlert(error.message);
    } finally {
      setBusy(false);
    }
  }
  const shown = tickets.filter((t) => filter === "all" || t.status === filter);
  const allowed = user?.role === "student" || admin;
  return (
    <>
      <div className="support-topbar" role="banner">
        <a className="support-brand" href="/">
          <img
            className="support-logo-light"
            src="/imges/logo-light-mode.png"
            alt="EDGE Academy"
          />
          <img
            className="support-logo-dark"
            src="/imges/logo-dark-mode.png"
            alt=""
          />
          <span>الدعم الفني</span>
        </a>
        <a className="support-back" href={admin ? "admin" : "profile"}>
          <i className="fas fa-arrow-right" />{" "}
          {admin ? "العودة إلى لوحة الإدارة" : "العودة إلى حسابي"}
        </a>
      </div>
      <section className="support-hero">
        <div className="support-hero-inner">
          <div>
            <h1>
              <i className="fas fa-headset" aria-hidden="true" /> مركز المساعدة
              والدعم
            </h1>
            <p>
              {admin
                ? "راجع تذاكر الطلاب وتابع المحادثة وحدّث حالة كل طلب."
                : "افتح تذكرة دعم وتابع المحادثة مباشرة هنا."}
            </p>
          </div>
        </div>
      </section>
      {user !== undefined && !user?._id && (
        <section
          className="support-session-notice"
          style={{ display: "block" }}
        >
          <h2>يلزم تسجيل الدخول لعرض الدعم</h2>
          <a href="login" target="_top" className="edge-btn edge-btn--primary">
            تسجيل الدخول
          </a>
        </section>
      )}
      {allowed && (
        <main className="support-main" ref={main}>
          <section className="support-intro-card">
            <span className="support-intro-icon" aria-hidden="true">
              <i className="fas fa-headset" />
            </span>
            <div className="support-intro-copy">
              <span className="support-eyebrow">الدعم الفني</span>
              <h2>كيف نقدر نساعدك؟</h2>
              <p>
                {admin
                  ? "تابع طلبات الطلاب من هنا."
                  : "ابعت طلب لفريق الدعم وتابع الردود من مكان واحد."}
              </p>
            </div>
            {!admin && (
              <button
                id="newTicketButton"
                className="edge-btn edge-btn--primary support-button"
                aria-expanded={formOpen}
                onClick={() => {
                  setFormOpen(!formOpen);
                  selectTicket("");
                  if (!formOpen) setFormOpen(true);
                }}
              >
                <i className={"fas " + (formOpen ? "fa-times" : "fa-plus")} />{" "}
                {formOpen ? "إغلاق النموذج" : "فتح تذكرة جديدة"}
              </button>
            )}
          </section>
          <div className="support-toolbar">
            <div
              className="support-status-tabs"
              role="group"
              aria-label="تصفية التذاكر"
            >
              {[["all", "الكل"], ...Object.entries(statuses)].map(
                ([id, label]) => (
                  <button
                    key={id}
                    className="support-status-tab"
                    aria-pressed={filter === id}
                    onClick={() => {
                      setFilter(id);
                      selectTicket("");
                    }}
                  >
                    {label}
                  </button>
                ),
              )}
            </div>
          </div>
          {alert && (
            <div className="support-alert visible" role="status">
              {alert}
            </div>
          )}
          {formOpen && (
            <form className="support-ticket-form visible" onSubmit={create}>
              <div className="support-form-heading">
                <h2>تذكرة دعم جديدة</h2>
                <p>اكتب تفاصيل المشكلة عشان نقدر نساعدك بسرعة.</p>
                <p className="support-draft-hint">
                  تُحفظ المسودة مؤقتًا في هذا التبويب.
                </p>
              </div>
              <label className="support-field">
                عنوان الطلب
                <input
                  name="subject"
                  required
                  minLength={3}
                  maxLength={100}
                  value={form.subject}
                  onChange={updateForm}
                />
              </label>
              <label className="support-field">
                البريد الإلكتروني
                <input
                  name="contactEmail"
                  type="email"
                  required
                  maxLength={160}
                  dir="ltr"
                  value={form.contactEmail}
                  onChange={updateForm}
                />
              </label>
              <label className="support-field">
                نوع الطلب
                <select
                  name="category"
                  value={form.category}
                  onChange={updateForm}
                >
                  {Object.entries(categories).map(([id, label]) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="support-field">
                اشرح المشكلة
                <textarea
                  name="message"
                  required
                  minLength={5}
                  maxLength={2000}
                  rows={4}
                  value={form.message}
                  onChange={updateForm}
                />
              </label>
              <button
                disabled={busy}
                className="edge-btn edge-btn--primary support-button"
                type="submit"
              >
                إرسال الطلب
              </button>
            </form>
          )}
          <div className="support-layout">
            <aside className="support-panel support-inbox">
              <div className="support-inbox-head">
                <h2>{admin ? "تذاكر الطلاب" : "تذاكري"}</h2>
              </div>
              <div className="support-ticket-list" aria-live="polite">
                {loading && !tickets.length ? (
                  <div className="support-empty">جاري تحميل الطلبات...</div>
                ) : !shown.length ? (
                  <div className="support-empty">
                    لا توجد طلبات بهذه الحالة.
                  </div>
                ) : (
                  shown.map((t) => (
                    <button
                      key={t.id}
                      className="support-ticket"
                      aria-current={t.id === selected}
                      onClick={() => selectTicket(t.id)}
                    >
                      <span className="support-ticket-title">
                        <span>{t.subject}</span>
                        <span className={"support-status " + t.status}>
                          {statuses[t.status] || t.status}
                        </span>
                      </span>
                      {admin && t.student && (
                        <span className="support-ticket-preview">
                          {t.student.name || t.student.phone}
                        </span>
                      )}
                      <span className="support-ticket-preview">
                        {t.lastMessage || categories[t.category]}
                      </span>
                      <span className="support-ticket-meta">
                        <span>{categories[t.category]}</span>
                        <span>{date(t.lastActivityAt)}</span>
                      </span>
                    </button>
                  ))
                )}
              </div>
            </aside>
            <section className="support-panel support-thread">
              {!ticket || ticket.id !== selected ? (
                <div className="support-thread-empty">
                  <div>
                    <strong>اختر تذكرة لعرض المحادثة</strong>
                    <p>ستظهر هنا رسائلك وردود فريق الدعم مباشرة.</p>
                  </div>
                </div>
              ) : (
                <div className="support-thread-content visible">
                  <div className="support-thread-head">
                    <div className="support-thread-info">
                      <button
                        className="edge-btn edge-btn--secondary support-button secondary support-back-list"
                        onClick={() => selectTicket("")}
                      >
                        الطلبات
                      </button>
                      <h2 className="support-thread-title">{ticket.subject}</h2>
                      <div className="support-thread-subtitle">
                        {categories[ticket.category]} · {date(ticket.createdAt)}
                      </div>
                    </div>
                  </div>
                  {admin && (
                    <div className="support-status-picker">
                      {Object.entries(statuses).map(([id, label]) => (
                        <button
                          key={id}
                          disabled={busy}
                          className={
                            "support-status-choice " +
                            id +
                            (ticket.status === id ? " active" : "")
                          }
                          aria-pressed={ticket.status === id}
                          onClick={() => changeStatus(id)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="support-messages" aria-live="polite">
                    {(ticket.messages || []).map((message, index) => (
                      <div
                        key={message.id || message._id || index}
                        className={
                          "support-message " +
                          (message.senderRole === "admin" ? "admin" : "student")
                        }
                      >
                        <div className="support-message-meta">
                          <span>
                            {message.senderRole === "admin"
                              ? "فريق الدعم"
                              : "الطالب"}
                          </span>
                          <time>{date(message.createdAt)}</time>
                        </div>
                        <p>{message.message}</p>
                      </div>
                    ))}
                  </div>
                  {(admin || ticket.status !== "resolved") && (
                    <form className="support-reply" onSubmit={send}>
                      <div className="support-reply-row">
                        <textarea
                          required
                          maxLength={2000}
                          rows={2}
                          placeholder="اكتب رسالتك هنا..."
                          value={reply}
                          onChange={(e) => {
                            setReply(e.target.value);
                            if (prefix)
                              draft(
                                prefix + "reply:" + selected,
                                e.target.value || null,
                              );
                          }}
                        />
                        <button
                          disabled={busy}
                          className="edge-btn edge-btn--primary support-button"
                        >
                          إرسال الرد
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </section>
          </div>
        </main>
      )}
    </>
  );
}
