import React from "react";
import CatalogHeader from "../components/CatalogHeader.jsx";
export default function Page() {
  return (
    <React.Fragment>
      <CatalogHeader active="play-study" />
      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 16px" }}>
        <div className="ps-hero-banner">
          <div className="ps-title-wrap">
            <h1>{"🎮 Play & Study | العب، اتعلم واكسب"}</h1>
            <p>
              {
                "اختبر فهمك بخمسة أسئلة مرتبطة بالمحاضرة بعد مشاهدتها، واجمع النقاط يومياً وحوّل كل نقطتين إلى جنيه في محفظتك، بحد أقصى 1000 نقطة لكل عملية."
              }
            </p>
          </div>
          <div className="ps-hud-cards">
            <div className="hud-card">
              <div className="hud-icon gold">
                <i className="fas fa-coins" />
              </div>
              <div className="hud-info">
                <small>{"رصيد النقاط"}</small>
                <strong id="hudPoints">{"0"}</strong>
              </div>
            </div>
            <div className="hud-card">
              <div className="hud-icon energy">
                <i className="fas fa-bolt" />
              </div>
              <div className="hud-info">
                <small>{"المحاولات اليومية"}</small>
                <strong id="hudEnergy">{"4 / 4"}</strong>
              </div>
            </div>
          </div>
        </div>
        <div className="ps-container">
          <section className="ps-arena-card">
            <div id="quizLobbyView">
              <div className="arena-header">
                <h2>
                  <i className="fas fa-gamepad" style={{ color: "#1a6bdb" }} />
                  {" ساحة التحدي السريع"}
                </h2>
                <span
                  style={{
                    fontWeight: "800",
                    fontSize: "0.88rem",
                    color: "var(--ps-muted)",
                  }}
                >
                  {"5 أسئلة من ملف المحاضرة • اختيار من متعدد"}
                </span>
              </div>
              <div className="rules-badge-row">
                <div className="rule-pill highlight">
                  <i className="fas fa-crown" />
                  {" 100% الدرجة النهائية = "}
                  <b>{"+10 نقاط"}</b>
                </div>
                <div className="rule-pill">
                  <i className="fas fa-star-half-alt" />
                  {" من 70% إلى 99% = "}
                  <b>{"+5 نقاط"}</b>
                </div>
                <div className="rule-pill">
                  <i className="fas fa-times-circle" />
                  {" أقل من 70% = 0 نقطة"}
                </div>
                <div className="rule-pill">
                  <i className="fas fa-battery-half" />
                  {" 4 محاولات يومياً"}
                </div>
              </div>
              <div style={{ marginBottom: "24px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "14px",
                    flexWrap: "wrap",
                    gap: "8px",
                  }}
                >
                  <h3
                    style={{
                      margin: "0",
                      fontSize: "1.15rem",
                      fontWeight: "900",
                      color: "var(--ps-text)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <i
                      className="fas fa-play-circle"
                      style={{ color: "#10b981" }}
                    />
                    {" المحاضرات التي شاهدتها:\n                        "}
                  </h3>
                  <span
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "800",
                      color: "var(--ps-muted)",
                      background: "var(--ps-card-alt)",
                      padding: "4px 12px",
                      borderRadius: "50px",
                    }}
                  >
                    {
                      "\n                            الأخضر جاهز للتحدي • الرمادي قيد إعداد الأسئلة\n                        "
                    }
                  </span>
                </div>
                <div
                  id="watchedLecturesGrid"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(240px, 1fr))",
                    gap: "14px",
                    marginBottom: "18px",
                  }}
                >
                  <div
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      gridColumn: "1/-1",
                      color: "var(--ps-muted)",
                      fontSize: "0.9rem",
                      fontWeight: "700",
                    }}
                  >
                    <i className="fas fa-spinner fa-spin" />
                    {
                      " جاري جلب المحاضرات التي شاهدتها...\n                        "
                    }
                  </div>
                </div>
              </div>
              <button
                className="btn-launch-quiz"
                id="btnLaunchQuiz"
                onClick={function (event) {
                  const result = function (event) {
                    startPlayStudyQuiz();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                disabled={true}
                style={{
                  background: "#94a3b8",
                  cursor: "not-allowed",
                  opacity: "0.85",
                }}
              >
                <i className="fas fa-lock" id="btnLaunchIcon" />{" "}
                <span id="btnLaunchText">
                  {"حدد محاضرة شاهدتها لبدء التحدي"}
                </span>
              </button>
            </div>
            <div id="quizPlayView">
              <div className="arena-header">
                <h2>
                  <i
                    className="fas fa-question-circle"
                    style={{ color: "#00b894" }}
                  />
                  {" السؤال "}
                  <span id="qCurrentIndex">{"1"}</span>
                  {" من "}
                  <span id="quizTotalCount">{"5"}</span>
                </h2>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                  }}
                >
                  <div
                    id="quizTimer"
                    style={{
                      fontWeight: "900",
                      color: "#e11d48",
                      fontSize: "1.1rem",
                    }}
                  >
                    <i className="fas fa-stopwatch" />{" "}
                    <span id="timerVal">{"25"}</span>
                    {" ث"}
                  </div>
                  <button
                    onClick={function (event) {
                      const result = function (event) {
                        confirmExitQuiz();
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                    type="button"
                    style={{
                      background: "#fee2e2",
                      color: "#dc2626",
                      border: "1px solid #fca5a5",
                      padding: "6px 14px",
                      borderRadius: "10px",
                      fontWeight: "800",
                      fontSize: "0.82rem",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <i className="fas fa-sign-out-alt" />
                    {" انسحاب وخروج\n                        "}
                  </button>
                </div>
              </div>
              <div className="quiz-progress-bar-wrap">
                <div className="quiz-progress-bar-fill" id="quizProgressFill" />
              </div>
              <div className="quiz-question-box">
                <h3 className="quiz-question-title" id="qTitle">
                  {"جاري تحميل السؤال..."}
                </h3>
                <div className="options-list" id="qOptionsList" />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--ps-muted)",
                    fontWeight: "700",
                  }}
                  id="quizSubjectLabel"
                >
                  {"مادة: عام"}
                </span>
                <button
                  id="btnNextQuestion"
                  onClick={function (event) {
                    const result = function (event) {
                      nextQuestion();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    background: "#1a6bdb",
                    color: "#fff",
                    border: "none",
                    padding: "12px 28px",
                    borderRadius: "12px",
                    fontWeight: "800",
                    fontSize: "1rem",
                    cursor: "pointer",
                  }}
                  disabled={true}
                >
                  {"\n                        التالي "}
                  <i className="fas fa-arrow-left" />
                </button>
              </div>
            </div>
            <div
              id="quizResultView"
              style={{
                display: "none",
                textAlign: "center",
                padding: "20px 0",
              }}
            >
              <div
                id="resultIcon"
                style={{ fontSize: "4rem", marginBottom: "12px" }}
              >
                {"🎉"}
              </div>
              <h2
                id="resultHeading"
                style={{ margin: "0 0 8px", fontWeight: "900" }}
              >
                {"نتيجة التحدي"}
              </h2>
              <p
                id="resultMsg"
                style={{
                  fontSize: "1.05rem",
                  color: "var(--ps-muted)",
                  fontWeight: "700",
                  margin: "0 0 20px",
                }}
              >
                {"لقد حصلت على 5 من 5"}
              </p>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "20px",
                  background: "var(--ps-card-alt)",
                  padding: "16px 30px",
                  borderRadius: "20px",
                  marginBottom: "24px",
                }}
              >
                <div>
                  <small
                    style={{
                      display: "block",
                      color: "var(--ps-muted)",
                      fontWeight: "800",
                    }}
                  >
                    {"النسبة المئوية"}
                  </small>
                  <strong
                    id="resPercentage"
                    style={{ fontSize: "1.4rem", color: "#1a6bdb" }}
                  >
                    {"100%"}
                  </strong>
                </div>
                <div
                  style={{
                    width: "1px",
                    height: "36px",
                    background: "var(--ps-border)",
                  }}
                />
                <div>
                  <small
                    style={{
                      display: "block",
                      color: "var(--ps-muted)",
                      fontWeight: "800",
                    }}
                  >
                    {"النقاط المكتسبة"}
                  </small>
                  <strong
                    id="resEarnedPoints"
                    style={{ fontSize: "1.4rem", color: "#f59e0b" }}
                  >
                    {"+10 نقاط"}
                  </strong>
                </div>
              </div>
              <div>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      returnToLobby();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  style={{
                    background: "#1a6bdb",
                    color: "#fff",
                    border: "none",
                    padding: "12px 30px",
                    borderRadius: "50px",
                    fontWeight: "800",
                    fontSize: "1rem",
                    cursor: "pointer",
                  }}
                >
                  <i className="fas fa-redo" />
                  {" العودة للساحة\n                    "}
                </button>
              </div>
            </div>
          </section>
          <aside className="ps-side-col">
            <div className="side-widget-card">
              <h3 className="widget-title">
                <i className="fas fa-wallet" style={{ color: "#1a6bdb" }} />
                {" تحويل نقاط اللعبة"}
              </h3>
              <div className="redeem-box">
                <h4>
                  <i className="fas fa-wallet" style={{ color: "#1a6bdb" }} />
                  {" حوّل نقاطك إلى رصيد المحفظة"}
                </h4>
                <p
                  id="walletBalanceInfo"
                  style={{
                    margin: "0",
                    fontSize: "0.84rem",
                    color: "var(--ps-muted)",
                    fontWeight: "700",
                  }}
                >
                  {
                    "كل نقطتين = 1 جنيه. الحد الأقصى في العملية الواحدة 1000 نقطة (500 جنيه)."
                  }
                </p>
                <label
                  htmlFor="walletPointsInput"
                  style={{
                    display: "block",
                    margin: "12px 0 6px",
                    fontSize: ".82rem",
                    fontWeight: "800",
                  }}
                >
                  {"عدد النقاط المراد تحويلها"}
                </label>
                <input
                  id="walletPointsInput"
                  type="number"
                  min="2"
                  max="1000"
                  step="2"
                  inputMode="numeric"
                  aria-describedby="walletConversionPreview"
                  placeholder="من 2 إلى 1000 نقطة"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: "1px solid var(--ps-border)",
                    borderRadius: "10px",
                    background: "var(--ps-card)",
                    color: "var(--ps-text)",
                    font: "inherit",
                  }}
                />
                <div className="redeem-progress-bar">
                  <div
                    className="redeem-progress-fill"
                    id="redeemFill"
                    style={{ width: "0%" }}
                  />
                </div>
                <small
                  style={{
                    fontWeight: "800",
                    color: "var(--ps-muted)",
                    fontSize: "0.78rem",
                  }}
                  id="redeemText"
                >
                  {"حد التحويل: 1000 نقطة = 500 جنيه"}
                </small>
                <small
                  id="walletConversionPreview"
                  aria-live="polite"
                  style={{
                    display: "block",
                    marginTop: "8px",
                    fontWeight: "800",
                    color: "var(--ps-muted)",
                  }}
                >
                  {"كل نقطتين = 1 جنيه."}
                </small>
              </div>
              <button
                className="btn-redeem"
                id="btnConvertWallet"
                onClick={function (event) {
                  const result = function (event) {
                    redeemPointsToWallet();
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
                disabled={true}
              >
                <i className="fas fa-wallet" />
                {" تحويل النقاط إلى رصيد\n                "}
              </button>
              <div
                id="myCouponsList"
                style={{ marginTop: "16px", display: "none" }}
              >
                <h5
                  style={{
                    margin: "0 0 8px",
                    fontSize: "0.85rem",
                    fontWeight: "800",
                    color: "var(--ps-muted)",
                  }}
                >
                  {"أكواد المحاضرات السابقة:"}
                </h5>
                <div
                  id="couponsContainer"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                />
              </div>
            </div>
            <div className="side-widget-card">
              <h3 className="widget-title">
                <i className="fas fa-trophy" style={{ color: "#f59e0b" }} />
                {" أبطال التحدي (المتصدرون)"}
              </h3>
              <div className="leaderboard-list" id="leaderboardList">
                <div
                  style={{
                    textAlign: "center",
                    padding: "15px",
                    color: "var(--ps-muted)",
                    fontSize: "0.85rem",
                    fontWeight: "700",
                  }}
                >
                  {
                    "\n                        جاري تحميل لوحة الشرف...\n                    "
                  }
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </React.Fragment>
  );
}
