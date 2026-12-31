import React from "react";
export default function Page() {
  return (
    <React.Fragment>
      <div className="hub-wrap">
        <div className="hub-header">
          <div className="hub-logo">{"🎓"}</div>
          <h1>{"مرحباً بك في بوابة المساعد"}</h1>
          <p>{"اختر القسم الذي تريد الدخول إليه"}</p>
          <div className="user-chip">
            <i className="ti ti-user-check" />
            <span id="userName">{"جاري التحميل..."}</span>
          </div>
        </div>
        <div className="cards-grid">
          <a
            href="assistant-dashboard"
            className="hub-card exams-full"
            style={{
              borderColor: "rgba(26,107,219,0.35)",
              background:
                "linear-gradient(135deg, rgba(26,107,219,0.12), rgba(0,184,148,0.08))",
              marginBottom: "4px",
            }}
          >
            <div
              className="card-badge"
              style={{ background: "#1a6bdb", color: "#fff" }}
            >
              {"جديد 📊"}
            </div>
            <div
              className="card-icon"
              style={{
                background: "rgba(26,107,219,0.18)",
                color: "#4f8ef7",
              }}
            >
              <i className="ti ti-layout-dashboard" />
            </div>
            <div className="card-content">
              <h3 style={{ color: "#4f8ef7" }}>
                {"لوحة متابعة وسجلات الطلاب (Assistant Dashboard)"}
              </h3>
              <p>
                {
                  "متابعة بيانات طلاب المدرس، سجلات الحضور في السناتر، نتائج الامتحانات، والتفاعل والمشاهدات على المنصة"
                }
              </p>
            </div>
            <div className="card-arrow" style={{ color: "#4f8ef7" }}>
              <i className="ti ti-chevron-left" />
            </div>
          </a>
          <a href="attendance" className="hub-card attendance">
            <div className="card-badge">{"📲 QR"}</div>
            <div className="card-icon">
              <i className="ti ti-scan" />
            </div>
            <h3>{"بوابة الحضور"}</h3>
            <p>{"تحضير طلاب السنتر عبر مسح QR أو إدخال الكود يدوياً"}</p>
          </a>
          <a href="assistant" className="hub-card questions">
            <div className="card-icon">
              <i className="ti ti-messages" />
            </div>
            <h3>{"أسئلة الطلاب"}</h3>
            <p>{"استعراض أسئلة الطلاب والرد عليهم عبر الواتساب"}</p>
          </a>
          <a href="assistant-exams" className="hub-card exams exams-full">
            <div
              className="card-badge"
              style={{
                background: "rgba(6,214,160,0.2)",
                color: "var(--green)",
                border: "1px solid rgba(6,214,160,0.3)",
              }}
            >
              {"جديد"}
            </div>
            <div className="card-icon">
              <i className="ti ti-clipboard-check" />
            </div>
            <div className="card-content">
              <h3>{"إدارة الامتحانات"}</h3>
              <p>
                {
                  "استعراض امتحانات المدرس ومراحلها، متابعة نتائج الطلاب، تصحيح الأسئلة المقالية وإعادة الامتحان للطلاب"
                }
              </p>
            </div>
            <div className="card-arrow">
              <i className="ti ti-chevron-left" />
            </div>
          </a>
        </div>
        <div className="logout-row">
          <button
            className="logout-btn"
            onClick={function (event) {
              const result = function (event) {
                doLogout();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }}
          >
            <i className="ti ti-logout" />
            {" تسجيل الخروج\n        "}
          </button>
        </div>
      </div>
    </React.Fragment>
  );
}
