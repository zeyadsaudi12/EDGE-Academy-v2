import React from "react";
export default function Page() {
  return (
    <React.Fragment>
      <header hidden={true} style={{ display: "none!important" }}>
        <div className="header-inner">
          <div className="header-right">
            <a
              href="/"
              className="header-brand"
              aria-label="EDGE Academy الرئيسية"
            >
              <img
                src="imges/logo-light-mode.png"
                alt="EDGE Academy"
                className="logo-img logo-light"
              />
              <img
                src="imges/logo-dark-mode.png"
                alt="EDGE Academy"
                className="logo-img logo-dark"
              />
            </a>
            <button
              type="button"
              className="language-switcher"
              aria-label="تبديل اللغة"
              title="Switch Language"
            >
              <span>{"EN"}</span>
              <svg
                className="lang-globe-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </button>
          </div>
          <div className="header-left">
            <nav className="header-actions">
              <a
                href="login"
                className="edge-button edge-button--secondary btn-outline"
              >
                {"تسجيل الدخول"}
              </a>
              <a href="/" className="edge-button edge-button--primary btn-fill">
                {"الرئيسية"}
              </a>
            </nav>
            <div className="theme-capsule" aria-label="تبديل المظهر">
              <button
                type="button"
                className="theme-toggle"
                aria-label="التبديل للوضع الداكن"
                aria-pressed="false"
                title="التبديل للوضع الداكن"
              />
            </div>
          </div>
        </div>
      </header>
      <main className="auth-page auth-register-page">
        <section className="auth-right">
          <div className="form-panel auth-card">
            <div className="auth-back-home-row">
              <a href="/" className="auth-back-home-btn">
                {"← الرجوع للرئيسية"}
              </a>
            </div>
            <div className="register-progress" aria-live="polite">
              <div className="register-progress-meta">
                <span id="register-step-title">{"الخطوة الأولى"}</span>
                <strong id="register-progress-value">{"33%"}</strong>
              </div>
              <div className="register-progress-track">
                <span id="register-progress-bar" style={{ width: "33%" }} />
              </div>
            </div>
            <div className="auth-brand">
              <img
                src="imges/logo-light-mode.png"
                alt="EDGE Academy"
                className="auth-brand-logo auth-brand-logo-light"
              />
              <img
                src="imges/logo-dark-mode.png"
                alt="EDGE Academy"
                className="auth-brand-logo auth-brand-logo-dark"
              />
            </div>
            <p className="form-subtitle">{"إنشاء حساب جديد"}</p>
            <div
              className="registration-type-switch"
              role="tablist"
              aria-label="نوع التسجيل"
            >
              <button
                type="button"
                className="registration-type active"
                role="tab"
                aria-selected="true"
                onClick={function (event) {
                  const result = function (event) {
                    setRegistrationType("student", this);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <i className="ti ti-school" />
                {" تسجيل كطالب\n                    "}
              </button>
              <button
                type="button"
                className="registration-type"
                role="tab"
                aria-selected="false"
                onClick={function (event) {
                  const result = function (event) {
                    setRegistrationType("teacher", this);
                  }.call(event.currentTarget, event);
                  if (result === false) event.preventDefault();
                }}
              >
                <i className="ti ti-chalkboard-teacher" />
                {" انضم كشريك / محاضر / شركة\n                    "}
              </button>
            </div>
            <div className="steps-indicator" aria-hidden="true">
              <div className="step active" data-step="1">
                <span className="step-number">{"1"}</span>
                <span className="step-label">{"شخصي"}</span>
              </div>
              <div className="step-line" />
              <div className="step" data-step="2">
                <span className="step-number">{"2"}</span>
                <span className="step-label">{"أكاديمي"}</span>
              </div>
              <div className="step-line" />
              <div className="step" data-step="3">
                <span className="step-number">{"3"}</span>
                <span className="step-label">{"كلمة المرور"}</span>
              </div>
            </div>
            <form
              id="teacherApplicationForm"
              className="teacher-application-form"
              hidden={true}
              onSubmit={function (event) {
                const result = function (event) {
                  return handleTeacherApplication(event);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="teacher-application-intro">
                <i className="ti ti-user-check" />
                <div>
                  <strong>{"انضم لشبكة شركاء EDGE Academy"}</strong>
                  <span>
                    {
                      "سواء كنت مدرساً أو دكتوراً جامعياً أو\n                                شركة تدريبية، انشر كورساتك لآلاف الطلاب."
                    }
                  </span>
                </div>
              </div>
              <div className="form-group">
                <label
                  style={{
                    fontWeight: "800",
                    marginBottom: "8px",
                    display: "block",
                  }}
                >
                  {"صفة الانضمام للمنصة *"}
                </label>
                <div className="provider-type-chips">
                  <label
                    className="provider-type-chip active"
                    id="chipProviderTeacher"
                    onClick={function (event) {
                      const result = function (event) {
                        onApplicantTypeChange("teacher");
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    <input
                      type="radio"
                      name="applicantType"
                      defaultValue="teacher"
                      defaultChecked={true}
                    />
                    <i className="ti ti-school" />
                    <span>{"مدرس سنتر / مدرسة"}</span>
                  </label>
                  <label
                    className="provider-type-chip"
                    id="chipProviderProfessor"
                    onClick={function (event) {
                      const result = function (event) {
                        onApplicantTypeChange("professor");
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    <input
                      type="radio"
                      name="applicantType"
                      defaultValue="professor"
                    />
                    <i className="ti ti-certificate" />
                    <span>{"دكتور / محاضر جامعي"}</span>
                  </label>
                  <label
                    className="provider-type-chip"
                    id="chipProviderCompany"
                    onClick={function (event) {
                      const result = function (event) {
                        onApplicantTypeChange("company");
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    <input
                      type="radio"
                      name="applicantType"
                      defaultValue="company"
                    />
                    <i className="ti ti-building-community" />
                    <span>{"شركة / أكاديمية تدريب"}</span>
                  </label>
                </div>
              </div>
              <div id="professorFieldsGroup" style={{ display: "none" }}>
                <div className="form-row">
                  <div className="form-group">
                    <label>{"اللقب الأكاديمي *"}</label>
                    <select name="profTitle">
                      <option value="دكتور">{"دكتور (د.)"}</option>
                      <option value="أستاذ دكتور">
                        {"أستاذ دكتور (أ.د.)"}
                      </option>
                      <option value="مدرس مساعد">{"مدرس مساعد (م.م.)"}</option>
                      <option value="معيد / باحث">{"معيد / باحث"}</option>
                      <option value="محاضر معتمد">{"محاضر معتمد"}</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>{"الجامعة والكلية والقسم *"}</label>
                    <input
                      type="text"
                      name="profOrganization"
                      placeholder="مثال: جامعة القاهرة - كلية الهندسة"
                    />
                  </div>
                </div>
              </div>
              <div id="companyFieldsGroup" style={{ display: "none" }}>
                <div className="form-row">
                  <div className="form-group">
                    <label>{"اسم الشركة أو المركز التدريبي *"}</label>
                    <input
                      type="text"
                      name="companyName"
                      placeholder="مثال: أكاديمية تيك للتدريب التقني"
                    />
                  </div>
                  <div className="form-group">
                    <label>{"موقع الشركة أو صفحة السوشيال ميديا *"}</label>
                    <input
                      type="text"
                      name="companyWebsite"
                      placeholder="https://example.com أو رابط صفحة لينكدإن / فيسبوك"
                    />
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label id="applicantNameLabel">{"الاسم الرباعي *"}</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="مثال: محمد أحمد علي إبراهيم"
                    autoComplete="name"
                    required={true}
                  />
                  <small id="applicantNameHelp">
                    {"بالعربية أو الإنجليزية."}
                  </small>
                </div>
                <div className="form-group" id="teacherSubjectGroup">
                  <label>{"المادة الدراسية *"}</label>
                  <select name="subject" id="teacherSubjectSelect">
                    <option value="">{"اختر المادة"}</option>
                    <option value="اللغة العربية">{"اللغة العربية"}</option>
                    <option value="اللغة الإنجليزية">
                      {"اللغة الإنجليزية"}
                    </option>
                    <option value="الرياضيات">{"الرياضيات"}</option>
                    <option value="العلوم">{"العلوم"}</option>
                    <option value="الفيزياء">{"الفيزياء"}</option>
                    <option value="الكيمياء">{"الكيمياء"}</option>
                    <option value="الأحياء">{"الأحياء"}</option>
                    <option value="الجيولوجيا">{"الجيولوجيا"}</option>
                    <option value="التاريخ">{"التاريخ"}</option>
                    <option value="الجغرافيا">{"الجغرافيا"}</option>
                    <option value="الفلسفة والمنطق">{"الفلسفة والمنطق"}</option>
                    <option value="علم النفس والاجتماع">
                      {"علم النفس والاجتماع"}
                    </option>
                    <option value="اللغة الفرنسية">{"اللغة الفرنسية"}</option>
                    <option value="اللغة الألمانية">{"اللغة الألمانية"}</option>
                    <option value="اللغة الإيطالية">{"اللغة الإيطالية"}</option>
                    <option value="البرمجة">{"البرمجة"}</option>
                  </select>
                </div>
                <div
                  className="form-group"
                  id="customSpecialtyGroup"
                  style={{ display: "none" }}
                >
                  <label id="customSpecialtyLabel">
                    {"المقرر الجامعي أو مجال التدريب *"}
                  </label>
                  <input
                    type="text"
                    name="customSpecialty"
                    id="customSpecialtyInput"
                    placeholder="مثال: هياكل بيانات، تسويق رقمي..."
                  />
                </div>
              </div>
              <div
                className="form-group teacher-photo-upload"
                style={{ position: "relative" }}
              >
                <label
                  htmlFor="teacherApplicationPhoto"
                  id="applicantPhotoLabel"
                >
                  {"صورة شخصية واضحة *"}
                </label>
                <label
                  htmlFor="teacherApplicationPhoto"
                  className="custom-file-dropzone"
                  id="customPhotoDropzone"
                >
                  <i className="ti ti-cloud-upload" />
                  <span id="customPhotoFileName">
                    {"اضغط لاختيار صورة أو شعار (JPG / PNG / WEBP)"}
                  </span>
                </label>
                <input
                  id="teacherApplicationPhoto"
                  type="file"
                  name="photo"
                  accept="image/jpeg,image/png,image/webp"
                  required={true}
                  style={{
                    position: "absolute",
                    width: "1px",
                    height: "1px",
                    opacity: "0",
                    pointerEvents: "none",
                  }}
                  onChange={function (event) {
                    const result = function (event) {
                      document.getElementById(
                        "customPhotoFileName",
                      ).textContent = this.files[0]
                        ? "✅ " + this.files[0].name
                        : "اضغط لاختيار صورة أو شعار (JPG / PNG / WEBP)";
                      document
                        .getElementById("customPhotoDropzone")
                        .classList.toggle("has-file", Boolean(this.files[0]));
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                />
              </div>
              <div className="grades-box-container" id="teacherGradeFieldset">
                <div className="grades-box-header">
                  <label>
                    <i
                      className="ti ti-layers-subtract"
                      style={{ color: "#3d8ef0" }}
                    />
                    {
                      " المراحل التي تدرّس لها\n                                *"
                    }
                  </label>
                  <span className="grades-sub-hint">
                    {"اختر مرحلة واحدة أو أكثر"}
                  </span>
                </div>
                <div className="teacher-grade-options">
                  <label className="grade-chip">
                    <input
                      type="checkbox"
                      name="teacherGrades"
                      defaultValue="الصف الأول الإعدادي"
                      onChange={function (event) {
                        const result = function (event) {
                          this.closest(".grade-chip").classList.toggle(
                            "active",
                            this.checked,
                          );
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                    <span className="chip-custom-check" />
                    <span className="chip-title">{"أولى إعدادي"}</span>
                  </label>
                  <label className="grade-chip">
                    <input
                      type="checkbox"
                      name="teacherGrades"
                      defaultValue="الصف الثاني الإعدادي"
                      onChange={function (event) {
                        const result = function (event) {
                          this.closest(".grade-chip").classList.toggle(
                            "active",
                            this.checked,
                          );
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                    <span className="chip-custom-check" />
                    <span className="chip-title">{"ثانية إعدادي"}</span>
                  </label>
                  <label className="grade-chip">
                    <input
                      type="checkbox"
                      name="teacherGrades"
                      defaultValue="الصف الثالث الإعدادي"
                      onChange={function (event) {
                        const result = function (event) {
                          this.closest(".grade-chip").classList.toggle(
                            "active",
                            this.checked,
                          );
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                    <span className="chip-custom-check" />
                    <span className="chip-title">{"ثالثة إعدادي"}</span>
                  </label>
                  <label className="grade-chip">
                    <input
                      type="checkbox"
                      name="teacherGrades"
                      defaultValue="الصف الأول الثانوي"
                      onChange={function (event) {
                        const result = function (event) {
                          this.closest(".grade-chip").classList.toggle(
                            "active",
                            this.checked,
                          );
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                    <span className="chip-custom-check" />
                    <span className="chip-title">{"أولى ثانوي"}</span>
                  </label>
                  <label className="grade-chip">
                    <input
                      type="checkbox"
                      name="teacherGrades"
                      defaultValue="الصف الثاني الثانوي"
                      onChange={function (event) {
                        const result = function (event) {
                          this.closest(".grade-chip").classList.toggle(
                            "active",
                            this.checked,
                          );
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                    <span className="chip-custom-check" />
                    <span className="chip-title">{"ثانية ثانوي"}</span>
                  </label>
                  <label className="grade-chip">
                    <input
                      type="checkbox"
                      name="teacherGrades"
                      defaultValue="الصف الثالث الثانوي"
                      onChange={function (event) {
                        const result = function (event) {
                          this.closest(".grade-chip").classList.toggle(
                            "active",
                            this.checked,
                          );
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                    <span className="chip-custom-check" />
                    <span className="chip-title">{"ثالثة ثانوي"}</span>
                  </label>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>{"البريد الإلكتروني لاستلام بيانات الدخول *"}</label>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="name@example.com"
                    required={true}
                  />
                </div>
              </div>
              <small
                className="form-hint"
                style={{ display: "block", margin: "0 0 12px" }}
              >
                {
                  "بعد الموافقة ستصلك بيانات حساب المدرس\n                        والمساعد على هذا البريد. تسجيل الدخول حالياً برقم الهاتف."
                }
              </small>
              <div className="form-row">
                <div className="form-group">
                  <label>{"رقم التواصل *"}</label>
                  <input
                    type="tel"
                    name="phone"
                    inputMode="numeric"
                    maxLength="11"
                    placeholder="01xxxxxxxxx"
                    required={true}
                  />
                </div>
                <div className="form-group">
                  <label>{"رقم واتساب *"}</label>
                  <input
                    type="tel"
                    name="whatsapp"
                    inputMode="numeric"
                    maxLength="11"
                    placeholder="01xxxxxxxxx"
                    required={true}
                  />
                </div>
              </div>
              <button
                type="submit"
                className="btn-red teacher-application-submit"
              >
                <i className="ti ti-send" />
                {" إرسال\n                        طلب الانضمام"}
              </button>
            </form>
            <form
              id="registrationForm"
              onSubmit={function (event) {
                const result = function (event) {
                  return handleRegister(event);
                }.call(event.currentTarget, event);
                if (result === false) event.preventDefault();
              }}
            >
              <div className="form-step active" data-step="1">
                <p className="form-note">{"أولاً: أكمل بياناتك الشخصية"}</p>
                <div className="form-group">
                  <label>{"الاسم الثلاثي أو الرباعي بالكامل*"}</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="مثال: زياد محمد أحمد عبد الله"
                    autoComplete="name"
                    lang="ar"
                    data-arabic-name=""
                    required={true}
                  />
                  <small>{"اكتب اسمك العربي من ثلاث أو أربع كلمات"}</small>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>{"الرقم القومي* (14 رقم)"}</label>
                    <input
                      type="text"
                      id="nationalId"
                      name="nationalId"
                      placeholder="ادخل الرقم القومي المكون من 14 رقم"
                      maxLength="14"
                      required={true}
                    />
                  </div>
                  <div className="form-group">
                    <label>{"تاريخ الميلاد*"}</label>
                    <input
                      type="date"
                      id="birthDate"
                      name="birthDate"
                      required={true}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>{"رقم الهاتف*"}</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="ادخل رقم الهاتف"
                      maxLength="11"
                      required={true}
                    />
                  </div>
                  <div className="form-group">
                    <label id="parentPhoneLabel">{"رقم هاتف ولي الأمر*"}</label>
                    <input
                      type="tel"
                      name="parentPhone"
                      id="parentPhoneInput"
                      placeholder="ادخل رقم هاتف ولي الأمر"
                      maxLength="11"
                      required={true}
                    />
                    <small
                      id="parentPhoneHelp"
                      style={{
                        display: "none",
                        color: "var(--txt2, #61718f)",
                        marginTop: "4px",
                      }}
                    >
                      {
                        "اختياري لطلاب\n                                    الجامعات."
                      }
                    </small>
                  </div>
                </div>
              </div>
              <div className="form-step" data-step="2">
                <p className="form-note">
                  {"ثانياً: أكمل البيانات الدراسية الخاصة بك"}
                </p>
                <div className="form-group">
                  <label>{"المحافظة*"}</label>
                  <div className="search-select" id="governoratePicker">
                    <button
                      type="button"
                      className="search-select-trigger"
                      id="governorateTrigger"
                      role="combobox"
                      aria-expanded="false"
                      aria-haspopup="listbox"
                      aria-controls="governorateOptions"
                      aria-label="اختر المحافظة"
                    >
                      <i className="ti ti-map-pin" aria-hidden="true" />
                      <span id="governorateSelectedLabel">
                        {"اختر محافظتك"}
                      </span>
                      <i className="ti ti-chevron-down" aria-hidden="true" />
                    </button>
                    <div
                      className="search-select-dropdown"
                      id="governorateDropdown"
                      hidden={true}
                    >
                      <input
                        type="search"
                        className="search-select-search"
                        id="governorateSearch"
                        placeholder="ابحث باسم المحافظة..."
                        autoComplete="off"
                        aria-label="ابحث باسم المحافظة"
                      />
                      <div
                        className="search-select-options"
                        id="governorateOptions"
                        role="listbox"
                        aria-label="المحافظات"
                      />
                    </div>
                    <select
                      id="governorateSelect"
                      name="governorate"
                      className="search-select-native"
                      required={true}
                      tabIndex="-1"
                      aria-hidden="true"
                    >
                      <option value="">{"اختر محافظتك"}</option>
                      <option value="القاهرة">{"القاهرة"}</option>
                      <option value="الجيزة">{"الجيزة"}</option>
                      <option value="الإسكندرية">{"الإسكندرية"}</option>
                      <option value="الدقهلية">{"الدقهلية"}</option>
                      <option value="البحيرة">{"البحيرة"}</option>
                      <option value="الشرقية">{"الشرقية"}</option>
                      <option value="القليوبية">{"القليوبية"}</option>
                      <option value="الغربية">{"الغربية"}</option>
                      <option value="المنوفية">{"المنوفية"}</option>
                      <option value="كفر الشيخ">{"كفر الشيخ"}</option>
                      <option value="دمياط">{"دمياط"}</option>
                      <option value="بورسعيد">{"بورسعيد"}</option>
                      <option value="الإسماعيلية">{"الإسماعيلية"}</option>
                      <option value="السويس">{"السويس"}</option>
                      <option value="شمال سيناء">{"شمال سيناء"}</option>
                      <option value="جنوب سيناء">{"جنوب سيناء"}</option>
                      <option value="الفيوم">{"الفيوم"}</option>
                      <option value="بني سويف">{"بني سويف"}</option>
                      <option value="المنيا">{"المنيا"}</option>
                      <option value="أسيوط">{"أسيوط"}</option>
                      <option value="سوهاج">{"سوهاج"}</option>
                      <option value="قنا">{"قنا"}</option>
                      <option value="الأقصر">{"الأقصر"}</option>
                      <option value="أسوان">{"أسوان"}</option>
                      <option value="البحر الأحمر">{"البحر الأحمر"}</option>
                      <option value="الوادي الجديد">{"الوادي الجديد"}</option>
                      <option value="مطروح">{"مطروح"}</option>
                    </select>
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: "16px" }}>
                  <label
                    style={{
                      fontWeight: "800",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      marginBottom: "10px",
                    }}
                  >
                    {"\n                                المرحلة الدراسية "}
                    <span style={{ color: "#ef4444" }}>{"*"}</span>
                  </label>
                  <div style={{ display: "none" }} aria-hidden="true">
                    <input
                      type="radio"
                      name="educationType"
                      id="eduRadioSchool"
                      defaultValue="school"
                      defaultChecked={true}
                      onChange={function (event) {
                        const result = function (event) {
                          onEducationTypeChange("school");
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                    <input
                      type="radio"
                      name="educationType"
                      id="eduRadioUniversity"
                      defaultValue="university"
                      onChange={function (event) {
                        const result = function (event) {
                          onEducationTypeChange("university");
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                    />
                  </div>
                  <div
                    className="stage-cards-grid"
                    id="stageCardsGrid"
                    role="radiogroup"
                    aria-label="المرحلة الدراسية"
                  >
                    <button
                      type="button"
                      className="stage-option-card"
                      data-stage="secondary"
                      onClick={function (event) {
                        const result = function (event) {
                          selectRegisterStage("secondary");
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      aria-pressed="false"
                    >
                      <span className="stage-option-icon" aria-hidden="true">
                        <i className="ti ti-school" />
                      </span>
                      <span className="stage-option-title">
                        {"المرحلة الثانوية"}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="stage-option-card"
                      data-stage="prep"
                      onClick={function (event) {
                        const result = function (event) {
                          selectRegisterStage("prep");
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      aria-pressed="false"
                    >
                      <span className="stage-option-icon" aria-hidden="true">
                        <i className="ti ti-book" />
                      </span>
                      <span className="stage-option-title">
                        {"المرحلة الإعدادية"}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="stage-option-card"
                      data-stage="university"
                      onClick={function (event) {
                        const result = function (event) {
                          selectRegisterStage("university");
                        }.call(event.currentTarget, event);
                        if (result === false) event.preventDefault();
                      }}
                      aria-pressed="false"
                    >
                      <span className="stage-option-icon" aria-hidden="true">
                        <i className="ti ti-building" />
                      </span>
                      <span className="stage-option-title">
                        {"المرحلة الجامعية"}
                      </span>
                    </button>
                  </div>
                </div>
                <div id="schoolFieldsContainer">
                  <select
                    id="schoolStageSelect"
                    name="schoolStage"
                    style={{ display: "none" }}
                    onChange={function (event) {
                      const result = function (event) {
                        onSchoolStageChange(this.value);
                      }.call(event.currentTarget, event);
                      if (result === false) event.preventDefault();
                    }}
                  >
                    <option value="">{"اختر المرحلة الدراسية"}</option>
                    <option value="prep">{"المرحلة الإعدادية"}</option>
                    <option value="secondary">{"المرحلة الثانوية"}</option>
                  </select>
                  <div
                    className="form-group"
                    id="schoolGradeRow"
                    style={{ display: "none" }}
                  >
                    <label
                      style={{
                        fontWeight: "800",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        marginBottom: "10px",
                      }}
                    >
                      {"\n                                    الصف الدراسي "}
                      <span style={{ color: "#ef4444" }}>{"*"}</span>
                    </label>
                    <select
                      id="gradeSelect"
                      name="grade"
                      style={{ display: "none" }}
                      disabled={true}
                    >
                      <option value="">{"اختر الصف الدراسي"}</option>
                    </select>
                    <div
                      className="grade-pills-grid"
                      id="gradePillsGrid"
                      role="radiogroup"
                      aria-label="الصف الدراسي"
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group" id="sectionGroup">
                      <label>{"الشعبة*"}</label>
                      <select name="section" required={true}>
                        <option value="">{"اختر الشعبة"}</option>
                        <option value="علمي علوم">{"علمي علوم"}</option>
                        <option value="علمي رياضة">{"علمي رياضة"}</option>
                        <option value="أدبي">{"أدبي"}</option>
                      </select>
                    </div>
                    <div className="form-group" id="secondLanguageGroup">
                      <label>{"اللغة الثانية*"}</label>
                      <select name="secondLanguage" required={true}>
                        <option value="">{"اختر اللغة الثانية"}</option>
                        <option value="فرنسي">{"فرنسي"}</option>
                        <option value="إيطالي">{"إيطالي"}</option>
                        <option value="ألماني">{"ألماني"}</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div id="universityFieldsContainer" style={{ display: "none" }}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>{"الجامعة *"}</label>
                      <select
                        id="universitySelect"
                        name="university"
                        onChange={function (event) {
                          const result = function (event) {
                            onUniversityChange(this.value);
                          }.call(event.currentTarget, event);
                          if (result === false) event.preventDefault();
                        }}
                      >
                        <option value="">{"اختر الجامعة"}</option>
                        <option value="جامعة القاهرة">{"جامعة القاهرة"}</option>
                        <option value="جامعة عين شمس">{"جامعة عين شمس"}</option>
                        <option value="جامعة حلوان">{"جامعة حلوان"}</option>
                        <option value="جامعة الإسكندرية">
                          {"جامعة الإسكندرية"}
                        </option>
                        <option value="جامعة المنصورة">
                          {"جامعة المنصورة"}
                        </option>
                        <option value="جامعة أسيوط">{"جامعة أسيوط"}</option>
                        <option value="جامعة الزقازيق">
                          {"جامعة الزقازيق"}
                        </option>
                        <option value="جامعة طنطا">{"جامعة طنطا"}</option>
                        <option value="جامعة بني سويف">
                          {"جامعة بني سويف"}
                        </option>
                        <option value="جامعة المنيا">{"جامعة المنيا"}</option>
                        <option value="جامعة جنوب الوادي">
                          {"جامعة جنوب الوادي"}
                        </option>
                        <option value="جامعة الفيوم">{"جامعة الفيوم"}</option>
                        <option value="جامعة كفر الشيخ">
                          {"جامعة كفر الشيخ"}
                        </option>
                        <option value="جامعة الأزهر">{"جامعة الأزهر"}</option>
                        <option value="جامعة أهلية / خاصة">
                          {"جامعة أهلية / خاصة"}
                        </option>
                        <option value="جامعة تكنولوجية">
                          {"جامعة تكنولوجية"}
                        </option>
                        <option value="جامعة عربية / دولية">
                          {"جامعة عربية / دولية"}
                        </option>
                        <option value="أخرى">{"أخرى"}</option>
                      </select>
                    </div>
                  </div>
                  <div
                    className="form-row"
                    id="otherUniversityRow"
                    style={{ display: "none" }}
                  >
                    <div
                      className="form-group"
                      id="otherUniversityGroup"
                      style={{ display: "none" }}
                    >
                      <label>{"اكتب اسم الجامعة *"}</label>
                      <input
                        type="text"
                        id="otherUniversityInput"
                        name="otherUniversity"
                        placeholder="مثال: جامعة 6 أكتوبر، جامعة النيل..."
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-step" data-step="3">
                <p className="form-note">{"ثالثاً: أنشئ كلمة مرور قوية"}</p>
                <div className="form-group">
                  <label>{"اسم المستخدم*"}</label>
                  <input
                    type="text"
                    name="username"
                    placeholder="مثال: ziyad.ashraf"
                    required={true}
                  />
                </div>
                <div className="form-group">
                  <label>{"كلمة المرور*"}</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="أدخل كلمة المرور قوية"
                    required={true}
                  />
                </div>
                <div className="form-group">
                  <label>{"تأكيد كلمة المرور*"}</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="أعد إدخال كلمة المرور"
                    required={true}
                  />
                </div>
              </div>
              <div className="form-navigation">
                <button
                  type="button"
                  className="edge-button edge-button--secondary btn-outline"
                  id="prevBtn"
                  style={{ display: "none" }}
                  onClick={function (event) {
                    const result = function (event) {
                      previousStep();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  {"السابق"}
                </button>
                <button
                  type="button"
                  className="edge-button edge-button--primary btn-fill"
                  id="nextBtn"
                  onClick={function (event) {
                    const result = function (event) {
                      nextStep();
                    }.call(event.currentTarget, event);
                    if (result === false) event.preventDefault();
                  }}
                >
                  {"التالي"}
                </button>
                <button
                  type="submit"
                  className="btn-red"
                  id="submitBtn"
                  style={{ display: "none" }}
                >
                  {"إنشاء الحساب"}
                </button>
              </div>
            </form>
            <p className="form-footer">
              {"هل لديك حساب بالفعل؟ "}
              <a href="login">{"قم بتسجيل الدخول من هنا"}</a>
            </p>
          </div>
        </section>
        <section
          className="auth-left register-showcase bastahalk-showcase"
          aria-label="EDGE Academy"
        >
          <div className="bastahalk-showcase-inner">
            <div className="showcase-illustration" aria-hidden="true">
              <svg
                viewBox="0 0 280 280"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="portalGrad"
                    x1="140"
                    y1="30"
                    x2="140"
                    y2="250"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#d8f3ff" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient
                    id="portalRim"
                    x1="80"
                    y1="30"
                    x2="180"
                    y2="250"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
                <path
                  d="M36 105C36 97 42 91 50 91C52 84 59 80 66 81C72 82 77 87 78 93C84 94 88 99 88 105C88 112 82 117 75 117H48C41 117 36 112 36 105Z"
                  fill="#ffffff"
                  fillOpacity="0.16"
                />
                <path
                  d="M196 78C196 72 201 67 207 67C209 62 214 59 220 60C224 61 228 65 229 69C234 70 237 74 237 78C237 83 233 87 227 87H205C200 87 196 83 196 78Z"
                  fill="#ffffff"
                  fillOpacity="0.14"
                />
                <path
                  d="M126 36C96 36 72 60 72 90C72 109 82 126 97 136L74 244H186L163 136C178 126 188 109 188 90C188 60 164 36 134 36H126Z"
                  fill="url(#portalRim)"
                />
                <path
                  d="M144 36C114 36 90 60 90 90C90 109 100 126 115 136L92 244H204L181 136C196 126 206 109 206 90C206 60 182 36 152 36H144Z"
                  fill="url(#portalGrad)"
                />
                <path
                  d="M122 104C122 98 127 93 133 93C135 87 141 84 147 85C152 86 156 90 157 95C163 96 167 100 167 105C167 111 162 115 156 115H133C127 115 122 110 122 104Z"
                  fill="#38bdf8"
                  fillOpacity="0.45"
                />
                <path
                  d="M110 198C110 191 116 185 123 185C126 178 133 174 140 175C146 176 151 181 152 187C159 188 164 193 164 199C164 206 158 211 151 211H123C116 211 110 205 110 198Z"
                  fill="#38bdf8"
                  fillOpacity="0.35"
                />
              </svg>
            </div>
            <div className="showcase-brand-block">
              <img
                src="imges/logo-dark-mode.png"
                alt="EDGE Academy"
                className="showcase-logo"
              />
              <p className="showcase-tagline">
                {
                  "\n                        منصة متكاملة بتساعدك تذاكر صح، تختار مدرسينك ودكاترتك، وتوصل لأعلى درجاتك في المدارس والجامعات\n                        بكل سهولة وراحة.\n                    "
                }
              </p>
            </div>
          </div>
        </section>
      </main>
    </React.Fragment>
  );
}
