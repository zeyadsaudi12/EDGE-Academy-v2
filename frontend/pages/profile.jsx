import React from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import CatalogHeader from "../components/CatalogHeader.jsx";
export default function Page() {
  return (
    <React.Fragment>
      <CatalogHeader active="profile" />
      <div className="royal-wrapper">
        <aside className="royal-sidebar" id="royalSidebar">
          <div className="sidebar-drawer-top-bar">
            <div className="sidebar-drawer-title">
              <i className="fas fa-list-ul" aria-hidden="true" />
              <span>{"قائمة حسابي"}</span>
            </div>
            <button
              className="sidebar-close-btn"
              type="button"
              onClick={function (event) {
                const result = function (event) {
                  toggleProfileSidebar(false);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              aria-label="إغلاق القائمة"
            >
              <i className="fas fa-times" aria-hidden="true" />
            </button>
          </div>
          <div className="sidebar-user-header">
            <div
              className="avatar-container"
              onClick={function (event) {
                const result = function (event) {
                  document.getElementById("avatarInput").click();
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
              style={{ cursor: "pointer" }}
              title="تغيير الصورة الشخصية"
            >
              <img
                src="imges/man.webp"
                id="profileImg"
                className="sidebar-avatar"
                alt="الصورة الشخصية"
              />
              <span className="online-pulse" />
              <div className="avatar-hover-overlay" aria-hidden="true">
                <i className="fas fa-camera" />
              </div>
              <input
                type="file"
                id="avatarInput"
                accept="image/*"
                style={{ display: "none" }}
              />
            </div>
            <div className="sidebar-user-copy">
              <h4 id="sideUserName">{"طالب EDGE Academy"}</h4>
              <p id="sideUserGrade">{"-"}</p>
            </div>
          </div>
          <nav className="sidebar-nav" aria-label="أقسام حساب الطالب">
            <a className="side-item" href="student-dashboard">
              <i className="fas fa-table-columns" aria-hidden="true" />
              <span>{"لوحة الطالب"}</span>
            </a>
            <div className="sidebar-category-header">
              <span>{"حسابي"}</span>
            </div>
            <button
              className="side-item active"
              type="button"
              onClick={function (event) {
                const result = function (event) {
                  switchTab("tab-user", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="fas fa-user-circle" aria-hidden="true" />
              <span>{"ملف الطالب"}</span>
            </button>
            <button
              className="side-item"
              type="button"
              onClick={function (event) {
                const result = function (event) {
                  switchTab("tab-qr-card", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="fas fa-id-card" aria-hidden="true" />
              <span>{"كارت الحضور"}</span>
            </button>
            <button
              className="side-item"
              type="button"
              onClick={function (event) {
                const result = function (event) {
                  switchTab("tab-wallet", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="fas fa-wallet" aria-hidden="true" />
              <span>{"رصيد المحفظة"}</span>
            </button>
            <div className="sidebar-category-header">
              <span>{"الاشتراكات والمدفوعات"}</span>
            </div>
            <button
              className="side-item"
              type="button"
              onClick={function (event) {
                const result = function (event) {
                  switchTab("tab-recharge", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="fas fa-money-bill-wave" aria-hidden="true" />
              <span>{"شحن كود السنتر"}</span>
            </button>
            <button
              className="side-item"
              type="button"
              onClick={function (event) {
                const result = function (event) {
                  switchTab("tab-invoices", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="fas fa-file-invoice-dollar" aria-hidden="true" />
              <span>{"سجل الفواتير"}</span>
            </button>
            <div className="sidebar-category-header">
              <span>{"المساعدة"}</span>
            </div>
            <button
              className="side-item"
              type="button"
              onClick={function (event) {
                const result = function (event) {
                  switchTab("tab-support", this);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <i className="fas fa-headset" aria-hidden="true" />
              <span>{"الدعم الفني والتذاكر"}</span>
            </button>
          </nav>
        </aside>
        <button
          className="sidebar-mobile-toggle"
          id="profileSidebarToggleBtn"
          type="button"
          onClick={function (event) {
            const result = function (event) {
              toggleProfileSidebar();
            }.call(event.currentTarget, event);
            if (result === false) event.preventDefault();
          }}
          aria-controls="royalSidebar"
          aria-expanded="false"
          aria-label="القائمة الجانبية"
        >
          <i className="fas fa-bars" aria-hidden="true" />
          <span>{"القائمة الجانبية"}</span>
        </button>
        <main className="royal-content">
          <div className="mobile-section-header-card" aria-label="القسم الحالي">
            <div className="mobile-section-info">
              <span className="mobile-section-label">{"القسم المعروض:"}</span>
              <h3 className="mobile-section-current">
                <i className="fas fa-user-circle" id="mobileActiveTabIcon" />
                <span id="mobileActiveTabTitle">{"ملف المستخدم"}</span>
              </h3>
            </div>
          </div>
          <div id="tab-user" className="profile-pane active">
            <div className="glass-section-title">
              <h3>
                <i className="fas fa-id-card" />
                {" ملف الطالب"}
              </h3>
            </div>
            <div className="user-info-display">
              <div className="info-item">
                <span>{"الاسم:"}</span> <b id="u-name">{"-"}</b>
              </div>
              <div className="info-item">
                <span>{"الهاتف:"}</span> <b id="u-phone">{"-"}</b>
              </div>
              <div className="info-item">
                <span>{"البريد:"}</span> <b id="u-email">{"-"}</b>
              </div>
              <div className="info-item">
                <span>{"المرحلة التعليمية:"}</span> <b id="u-grade">{"-"}</b>
              </div>
            </div>
          </div>
          <div id="tab-wallet" className="profile-pane">
            <div className="glass-section-title">
              <h3>
                <i className="fas fa-wallet" aria-hidden="true" />
                {" رصيد المحفظة"}
              </h3>
            </div>
            <section className="wallet-summary" aria-label="ملخص المحفظة">
              <div>
                <span className="wallet-summary-label">{"الرصيد المتاح"}</span>
                <div className="wallet-summary-balance">
                  <span id="wallet-balance">{"—"}</span>
                  <small>{"ج.م"}</small>
                </div>
              </div>
              <div className="wallet-pending">
                <span className="wallet-pending-label">
                  {"طلبات قيد المراجعة"}
                </span>
                <strong id="wallet-pending-count">{"—"}</strong>
              </div>
            </section>
            <section
              className="wallet-payment-section"
              aria-labelledby="walletPaymentTitle"
            >
              <h4 className="wallet-section-title" id="walletPaymentTitle">
                {"بيانات التحويل"}
              </h4>
              <div className="wallet-payment-methods">
                <div className="wallet-payment-method">
                  <strong>{"محفظة إلكترونية"}</strong>
                  <span id="wallet-phone-number">{"01556448880"}</span>
                  <button
                    type="button"
                    onClick={function (event) {
                      const result = function (event) {
                        copyWalletValue("01556448880");
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    {"نسخ الرقم"}
                  </button>
                </div>
                <div className="wallet-payment-method">
                  <strong>{"InstaPay"}</strong>
                  <span id="wallet-instapay-account">
                    {"zeyadmhmd1@instapay"}
                  </span>
                  <button
                    type="button"
                    onClick={function (event) {
                      const result = function (event) {
                        copyWalletValue("zeyadmhmd1@instapay");
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    {"نسخ الحساب"}
                  </button>
                </div>
              </div>
              <p className="wallet-notice">
                {
                  "حوّل المبلغ إلى إحدى البيانات أعلاه، ثم أرسل صورة الإيصال. يُضاف الرصيد بعد مراجعة الإدارة فقط."
                }
              </p>
            </section>
            <form className="wallet-deposit-form" id="wallet-deposit-form">
              <h4>{"إرسال طلب شحن"}</h4>
              <div className="wallet-form-grid">
                <label className="wallet-field">
                  {
                    "\n                        طريقة التحويل\n                        "
                  }
                  <select name="method" required={true}>
                    <option value="wallet">{"محفظة إلكترونية"}</option>
                    <option value="instapay">{"InstaPay"}</option>
                  </select>
                </label>
                <label className="wallet-field">
                  {
                    "\n                        المبلغ المحوّل (ج.م)\n                        "
                  }
                  <input
                    name="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    inputMode="decimal"
                    required={true}
                  />
                </label>
                <label className="wallet-field">
                  {
                    "\n                        رقم الهاتف الذي تم التحويل منه\n                        "
                  }
                  <input
                    name="senderPhone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength="20"
                    required={true}
                  />
                </label>
                <label className="wallet-field">
                  {
                    "\n                        صورة إيصال التحويل\n                        "
                  }
                  <input
                    name="proof"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    required={true}
                  />
                </label>
              </div>
              <button className="wallet-submit" type="submit">
                {"إرسال للمراجعة"}
              </button>
              <p
                className="wallet-message"
                id="wallet-message"
                role="status"
                aria-live="polite"
              />
              <p className="wallet-notice">
                {"الصور المدعومة JPG وPNG وWEBP، بحد أقصى 3 ميجابايت."}
              </p>
            </form>
            <section
              className="wallet-history-section"
              aria-labelledby="walletHistoryTitle"
            >
              <h4 className="wallet-section-title" id="walletHistoryTitle">
                {"طلبات الشحن السابقة"}
              </h4>
              <div className="table-responsive">
                <table className="wallet-history-table">
                  <thead>
                    <tr>
                      <th>{"التاريخ"}</th>
                      <th>{"المبلغ"}</th>
                      <th>{"الطريقة"}</th>
                      <th>{"الحالة"}</th>
                    </tr>
                  </thead>
                  <tbody id="wallet-deposits-list">
                    <tr>
                      <td colSpan="4">{"جاري تحميل الطلبات..."}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h4
                className="wallet-section-title"
                style={{ marginTop: "24px" }}
              >
                {"حركة المحفظة"}
              </h4>
              <div className="table-responsive">
                <table className="wallet-history-table">
                  <thead>
                    <tr>
                      <th>{"التاريخ"}</th>
                      <th>{"البيان"}</th>
                      <th>{"المبلغ"}</th>
                      <th>{"الرصيد بعد العملية"}</th>
                    </tr>
                  </thead>
                  <tbody id="wallet-transactions-list">
                    <tr>
                      <td colSpan="4">{"جاري تحميل الحركة..."}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
          <div id="tab-recharge" className="profile-pane">
            <div className="glass-section-title">
              <h3>{"شحن كود السنتر"}</h3>
            </div>
            <div className="recharge-container">
              <div className="input-glow-row">
                <input
                  type="text"
                  id="centerCode"
                  placeholder="أدخل الكود المكون من 12 رقم"
                />
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      checkCenterCode();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  className="edge-button edge-button--primary btn-royal-action"
                >
                  {"تحقق"}
                </button>
              </div>
              <div
                id="codePreview"
                className="code-preview-card"
                style={{ display: "none" }}
              />
            </div>
          </div>
          <div id="tab-invoices" className="profile-pane">
            <div className="glass-section-title">
              <h3>{"سجل الفواتير"}</h3>
            </div>
            <div className="table-responsive">
              <table className="royal-table">
                <thead>
                  <tr>
                    <th>{"التاريخ"}</th>
                    <th>{"البيان"}</th>
                    <th>{"المبلغ"}</th>
                    <th>{"الحالة"}</th>
                  </tr>
                </thead>
                <tbody id="student-invoices-list">
                  <tr>
                    <td
                      colSpan="4"
                      style={{ textAlign: "center", padding: "30px" }}
                    >
                      {"جاري تحميل الفواتير..."}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div id="tab-support" className="profile-pane">
            <div className="glass-section-title">
              <h3>
                <i className="fas fa-headset" />
                {" الدعم الفني والتذاكر"}
              </h3>
            </div>
            <iframe
              id="profileSupportFrame"
              data-src="support?embed=1"
              title="الدعم الفني والتذاكر"
              style={{
                width: "100%",
                height: "min(78vh, 720px)",
                minHeight: "600px",
                border: "0",
                borderRadius: "20px",
                background: "transparent",
              }}
            />
          </div>
          <div id="tab-qr-card" className="profile-pane">
            <div className="glass-section-title">
              <h3>
                <i className="fas fa-qrcode" />
                {" بطاقة الحضور الذكية للطالب"}
              </h3>
            </div>
            <div className="student-id-pass-card">
              <div className="id-pass-header">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div className="id-pass-logo">{"EDGE"}</div>
                  <div>
                    <h4
                      style={{
                        margin: "0",
                        fontSize: "1.15rem",
                        fontWeight: "900",
                        color: "#fff",
                      }}
                    >
                      {"EDGE Academy"}
                    </h4>
                    <span style={{ fontSize: "0.75rem", color: "#fca5a5" }}>
                      {"Student Attendance Pass"}
                    </span>
                  </div>
                </div>
                <span className="id-pass-status">
                  <i className="fas fa-check-circle" />
                  {" حساب نشط"}
                </span>
              </div>
              <div className="id-pass-body">
                <div className="id-pass-qr-frame">
                  <img
                    id="student-qr-img-tab"
                    src=""
                    alt="رمز QR"
                    className="student-qr-image"
                    style={{ width: "200px", height: "200px" }}
                    onError={function (event) {
                      const result = function (event) {
                        this.src = "imges/man.webp";
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  />
                </div>
                <div className="id-pass-details">
                  <div className="id-detail-row">
                    <span>{"اسم الطالب:"}</span>
                    <strong id="id-card-student-name">{"-"}</strong>
                  </div>
                  <div className="id-detail-row">
                    <span>{"المرحلة الدراسية:"}</span>
                    <strong id="id-card-student-grade">{"-"}</strong>
                  </div>
                  <div className="id-detail-row">
                    <span>{"رقم الهاتف:"}</span>
                    <strong id="id-card-student-phone">{"-"}</strong>
                  </div>
                  <div className="id-detail-row">
                    <span>{"البريد الإلكتروني للسنتر:"}</span>
                    <strong
                      id="student-qr-code-val-tab"
                      style={{
                        color: "var(--primary-red)",
                        fontFamily: "monospace",
                      }}
                    >
                      {"-"}
                    </strong>
                  </div>
                </div>
              </div>
              <div className="id-pass-footer">
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      downloadStudentQR();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  className="btn-qr-download"
                  type="button"
                >
                  <i className="fas fa-download" />
                  {" تنزيل البطاقة (حفظ الصورة)\n                    "}
                </button>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      window.print();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  className="btn-qr-download"
                  style={{ background: "#475569" }}
                  type="button"
                >
                  <i className="fas fa-print" />
                  {" طباعة الكارت\n                    "}
                </button>
                <button
                  onClick={function (event) {
                    const result = function (event) {
                      openQRModal();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                  className="btn-qr-download"
                  style={{ background: "#2563eb" }}
                  type="button"
                >
                  <i className="fas fa-expand" />
                  {" تكبير الباركود\n                    "}
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
      <div
        id="qrEnlargeModal"
        style={{
          display: "none",
          position: "fixed",
          inset: "0",
          background: "rgba(0,0,0,0.85)",
          zIndex: "9999",
          alignItems: "center",
          justifyContent: "center",
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: "24px",
            padding: "35px 30px",
            textAlign: "center",
            maxWidth: "380px",
            width: "90%",
            boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
            position: "relative",
            animation: "popupZoom 0.25s ease",
          }}
        >
          <button
            onClick={function (event) {
              const result = function (event) {
                closeQRModal();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }}
            style={{
              position: "absolute",
              top: "15px",
              left: "15px",
              background: "#f1f5f9",
              border: "none",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              fontSize: "1.1rem",
              cursor: "pointer",
              color: "#475569",
            }}
          >
            {"✕"}
          </button>
          <h3
            style={{
              marginTop: "0",
              color: "#111827",
              fontWeight: "800",
              fontSize: "1.3rem",
            }}
          >
            {"رمز الحضور الفوري"}
          </h3>
          <p
            style={{
              color: "#6b7280",
              fontSize: "0.88rem",
              marginBottom: "20px",
            }}
          >
            {"وجّه هذا الرمز لجهاز المساعد لتسجيل حضورك في الحصة"}
          </p>
          <div
            style={{
              background: "#f8fafc",
              padding: "15px",
              borderRadius: "18px",
              border: "2px dashed #cbd5e1",
              display: "inline-block",
              marginBottom: "15px",
            }}
          >
            <img
              id="modal-qr-img"
              src=""
              alt="كود الحضور"
              style={{
                width: "220px",
                height: "220px",
                display: "block",
                borderRadius: "10px",
              }}
            />
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontWeight: "700",
              color: "var(--primary-red)",
              fontSize: "1.05rem",
            }}
            id="modal-qr-code-val"
          >
            {"-"}
          </div>
          <button
            onClick={function (event) {
              const result = function (event) {
                downloadStudentQR();
              }.call(event.currentTarget, event);
              if (result === false) event.preventDefault();
            }}
            className="btn-qr-download"
            style={{
              width: "100%",
              marginTop: "20px",
              justifyContent: "center",
            }}
            type="button"
          >
            <i className="fas fa-download" />
            {" حفظ الرمز على الجهاز\n        "}
          </button>
        </div>
      </div>
      <SiteFooter />
      <div
        className="sidebar-backdrop"
        id="sidebarBackdrop"
        onClick={function (event) {
          const result = function (event) {
            toggleProfileSidebar(false);
          }.call(event.currentTarget, event);
          if (result === false) event.preventDefault();
        }}
      />
    </React.Fragment>
  );
}
