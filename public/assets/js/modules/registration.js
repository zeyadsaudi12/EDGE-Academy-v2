/* EDGE Academy — Registration & Teacher Application Module (extracted from script.js) */

// ==========================================

// 6. Registration Flow Steps

// ==========================================

let currentStep = 1;

function showStep(step) {

    const form = document.getElementById('registrationForm');

    if (!form) return;

    document.querySelectorAll('.form-step').forEach(el => {

        el.classList.remove('active');

    });

    form.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');

    document.querySelectorAll('.step').forEach(el => {

        el.classList.toggle('active', parseInt(el.dataset.step) === step);

    });

    // Update the registration progress whenever the visible form step changes.
    const isEn = localStorage.getItem('platformLanguage') === 'en';
    const progress = Math.round((step / 3) * 100);
    const progressBar = document.getElementById('register-progress-bar');
    const progressValue = document.getElementById('register-progress-value');
    const progressTitle = document.getElementById('register-step-title');
    const stepNames = isEn ? ['Step 1', 'Step 2', 'Step 3'] : ['الخطوة الأولى', 'الخطوة الثانية', 'الخطوة الثالثة'];
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (progressValue) progressValue.textContent = `${progress}%`;
    if (progressTitle) progressTitle.textContent = stepNames[step - 1] || (isEn ? 'Create Account' : 'إنشاء الحساب');

    const prevBtn = document.getElementById('prevBtn');

    const nextBtn = document.getElementById('nextBtn');

    const submitBtn = document.getElementById('submitBtn');

    if (prevBtn) prevBtn.style.display = step > 1 ? 'block' : 'none';

    if (nextBtn) nextBtn.style.display = step < 3 ? 'block' : 'none';

    if (submitBtn) submitBtn.style.display = step === 3 ? 'block' : 'none';

}

function nextStep() {

    if (validateStep(currentStep)) {

        currentStep++;

        if (currentStep > 3) currentStep = 3;

        showStep(currentStep);

        window.scrollTo(0, 0);

    }

}

function previousStep() {

    currentStep--;

    if (currentStep < 1) currentStep = 1;

    showStep(currentStep);

    window.scrollTo(0, 0);

}

function validateStep(step) {
    const form = document.getElementById('registrationForm');
    const currentStepElement = form.querySelector(`.form-step[data-step="${step}"]`);
    const inputs = currentStepElement.querySelectorAll('input[required], select[required]');

    const eduRadio = form.querySelector('input[name="educationType"]:checked');
    const isUniv = eduRadio && eduRadio.value === 'university';

    if (step === 1) {
        if (!validateArabicNameFields(form)) return false;

        const phone = form.querySelector('input[name="phone"]').value.trim();
        const parentPhone = (form.querySelector('input[name="parentPhone"]')?.value || '').trim();
        const phoneRegex = /^01[0125]\d{8}$/;

        if (!phoneRegex.test(phone)) {
            alert('❌ رقم الهاتف غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 010 أو 011 أو 012 أو 015');
            return false;
        }

        if (!isUniv) {
            if (!phoneRegex.test(parentPhone)) {
                alert('❌ رقم هاتف ولي الأمر غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 010 أو 011 أو 012 أو 015');
                return false;
            }
            if (phone === parentPhone) {
                alert('❌ رقم هاتف الطالب لا يمكن أن يكون متطابقاً مع رقم هاتف ولي الأمر');
                return false;
            }
        } else if (parentPhone) {
            if (!phoneRegex.test(parentPhone)) {
                alert('❌ رقم هاتف ولي الأمر غير صحيح (أو اتركه فارغاً للطلاب الجامعيين)');
                return false;
            }
        }
    }

    if (step === 2) {
        const governorateSelect = form.querySelector('select[name="governorate"]');
        if (!governorateSelect?.value) {
            alert('❌ الرجاء اختيار المحافظة');
            document.getElementById('governorateTrigger')?.focus();
            document.getElementById('governorateDropdown')?.removeAttribute('hidden');
            document.getElementById('governorateTrigger')?.setAttribute('aria-expanded', 'true');
            return false;
        }

        if (!isUniv) {
            const schoolStage = form.querySelector('select[name="schoolStage"]');
            if (!schoolStage?.value) {
                alert('❌ الرجاء اختيار المرحلة الدراسية');
                schoolStage?.focus();
                return false;
            }
            const gradeSelect = form.querySelector('select[name="grade"]');
            if (!gradeSelect || !gradeSelect.value) {
                alert('❌ الرجاء اختيار الصف الدراسي');
                return false;
            }
        } else {
            const university = form.querySelector('select[name="university"]')?.value;
            const otherUniversity = form.querySelector('input[name="otherUniversity"]')?.value.trim();
            if (!university) {
                alert('❌ الرجاء اختيار الجامعة');
                return false;
            }
            if (university === 'أخرى' && !otherUniversity) {
                alert('❌ الرجاء كتابة اسم الجامعة');
                form.querySelector('input[name="otherUniversity"]')?.focus();
                return false;
            }
        }
    }

    for (let input of inputs) {
        // Skip parentPhone if university
        if (isUniv && input.name === 'parentPhone') continue;
        // Validate only fields in the active education path. Hidden school
        // controls stay in the form DOM when a university is selected.
        if (isUniv && input.closest('#schoolFieldsContainer')) continue;
        if (!isUniv && input.closest('#universityFieldsContainer')) continue;
        if (input.disabled || input.getClientRects().length === 0) continue;
        if (!input.value) {
            alert('❌ الرجاء ملء جميع الحقول المطلوبة');
            return false;
        }
    }

    if (step === 3) {
        const password = form.querySelector('input[name="password"]').value;
        const confirmPassword = form.querySelector('input[name="confirmPassword"]').value;
        if (password !== confirmPassword) {
            alert('❌ كلمة المرور وتأكيدها غير متطابقين');
            return false;
        }
        if (password.length < 6) {
            alert('❌ كلمة المرور يجب أن تكون 6 أحرف على الأقل');
            return false;
        }
    }

    return true;
}

function validateArabicNameFields(form) {
    const fields = [...form.querySelectorAll('[data-arabic-name]')];
    const arabicNamePattern = /^[\u0621-\u063A\u0641-\u064A\u0670\u0649\s]+$/;

    for (const field of fields) {
        const value = field.value.trim().replace(/\s+/g, ' ');
        field.value = value;
        const parts = value.split(' ').filter(Boolean);
        const isValid = Boolean(value) && arabicNamePattern.test(value)
            && (parts.length === 3 || parts.length === 4)
            && parts.every(part => part.length >= 2);
        field.classList.toggle('input-language-error', !isValid && Boolean(value));
        field.setAttribute('aria-invalid', String(!isValid && Boolean(value)));
        if (!isValid) {
            alert('❌ اكتب الاسم الكامل بالعربية من ثلاث أو أربع كلمات، بدون أرقام أو حروف إنجليزية.');
            field.focus();
            return false;
        }
    }
    return true;
}

function initArabicNameInputs() {
    document.querySelectorAll('[data-arabic-name]').forEach(field => {
        field.addEventListener('input', () => {
            const containsNonArabic = /[^\u0621-\u063A\u0641-\u064A\u0670\u0649\s]/.test(field.value);
            const tooManyParts = field.value.trim().split(/\s+/).filter(Boolean).length > 4;
            const invalid = containsNonArabic || tooManyParts;
            field.classList.toggle('input-language-error', invalid);
            field.setAttribute('aria-invalid', String(invalid));
            field.title = containsNonArabic ? 'اكتب الاسم باللغة العربية فقط' : tooManyParts ? 'اكتب الاسم الثلاثي أو الرباعي' : '';
        });
    });
}

function initSearchableGovernorateSelect() {
    const picker = document.getElementById('governoratePicker');
    const select = document.getElementById('governorateSelect');
    const trigger = document.getElementById('governorateTrigger');
    const label = document.getElementById('governorateSelectedLabel');
    const dropdown = document.getElementById('governorateDropdown');
    const search = document.getElementById('governorateSearch');
    const optionsBox = document.getElementById('governorateOptions');
    if (!picker || !select || !trigger || !label || !dropdown || !search || !optionsBox) return;

    const normalize = value => String(value || '').normalize('NFD').replace(/[\u064B-\u065F\u0670\u0640]/g, '').toLocaleLowerCase('ar').trim();
    const governorates = [...select.options].filter(option => option.value);

    const render = query => {
        const term = normalize(query);
        const filtered = governorates.filter(option => normalize(option.textContent).includes(term));
        optionsBox.replaceChildren();
        if (!filtered.length) {
            const empty = document.createElement('div');
            empty.className = 'search-select-empty';
            empty.textContent = 'لا توجد محافظة بهذا الاسم';
            optionsBox.appendChild(empty);
            return;
        }
        filtered.forEach(option => {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'search-select-option';
            item.setAttribute('role', 'option');
            item.setAttribute('aria-selected', String(select.value === option.value));
            item.textContent = option.textContent;
            item.addEventListener('click', () => {
                select.value = option.value;
                label.textContent = option.textContent;
                trigger.setAttribute('aria-label', option.textContent);
                select.dispatchEvent(new Event('change', { bubbles: true }));
                close();
            });
            optionsBox.appendChild(item);
        });
    };
    const close = () => {
        dropdown.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
    };
    trigger.addEventListener('click', () => {
        const open = dropdown.hidden;
        dropdown.hidden = !open;
        trigger.setAttribute('aria-expanded', String(open));
        if (open) {
            search.value = '';
            render('');
        }
    });
    search.addEventListener('input', () => render(search.value));
    search.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            close();
            trigger.focus();
        }
        if (event.key === 'ArrowDown') optionsBox.querySelector('.search-select-option')?.focus();
    });
    select.addEventListener('change', () => {
        const selected = governorates.find(option => option.value === select.value);
        label.textContent = selected?.textContent || 'اختر محافظتك';
        trigger.setAttribute('aria-label', selected?.textContent || 'اختر المحافظة');
    });
    document.addEventListener('click', event => {
        if (!picker.contains(event.target)) close();
    });
    render('');
}

// ==========================================
// Teacher application (separate from student accounts)
// ==========================================

// ==========================================
// University & Partner Dynamic Handlers
// ==========================================
function selectRegisterStage(stage) {
    document.querySelectorAll('#stageCardsGrid .stage-option-card').forEach(btn => {
        const isMatch = btn.dataset.stage === stage;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    const radioSchool = document.getElementById('eduRadioSchool');
    const radioUniv = document.getElementById('eduRadioUniversity');
    const stageSelect = document.getElementById('schoolStageSelect');

    if (stage === 'university') {
        if (radioUniv) radioUniv.checked = true;
        if (stageSelect) stageSelect.value = '';
        onSchoolStageChange('');
        onEducationTypeChange('university');
        return;
    }

    if (radioSchool) radioSchool.checked = true;
    onEducationTypeChange('school');
    if (stageSelect) stageSelect.value = stage;
    onSchoolStageChange(stage);
}
window.selectRegisterStage = selectRegisterStage;

function selectRegisterGrade(grade) {
    const gradeSelect = document.getElementById('gradeSelect');
    if (gradeSelect) gradeSelect.value = grade;
    document.querySelectorAll('#gradePillsGrid .grade-pill-btn').forEach(btn => {
        const isMatch = btn.dataset.grade === grade;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
    updateSectionVisibility();
}
window.selectRegisterGrade = selectRegisterGrade;

function onSchoolStageChange(stage) {
    const gradeSelect = document.getElementById('gradeSelect');
    const gradeRow = document.getElementById('schoolGradeRow');
    const stageSelect = document.getElementById('schoolStageSelect');
    const pillsGrid = document.getElementById('gradePillsGrid');
    if (!gradeSelect || !gradeRow || !stageSelect) return;

    const gradesByStage = {
        prep: ['الصف الأول الإعدادي', 'الصف الثاني الإعدادي', 'الصف الثالث الإعدادي'],
        secondary: ['الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي']
    };
    const grades = gradesByStage[stage] || [];
    gradeSelect.replaceChildren(new Option('اختر الصف الدراسي', ''));
    grades.forEach(grade => gradeSelect.add(new Option(grade, grade)));
    gradeSelect.value = '';
    gradeSelect.disabled = !grades.length;
    gradeSelect.required = false;
    gradeRow.style.display = grades.length ? '' : 'none';
    if (pillsGrid) {
        pillsGrid.innerHTML = grades.map(grade => `
            <button type="button" class="grade-pill-btn" data-grade="${escapeCardHtml(grade)}" onclick="selectRegisterGrade('${escapeCardHtml(grade)}')" aria-pressed="false">${escapeCardHtml(grade)}</button>
        `).join('');
    }
    stageSelect.setAttribute('aria-invalid', 'false');
    updateSectionVisibility();
}

function onEducationTypeChange(type) {
    const isUniv = type === 'university';
    const cardSchool = document.getElementById('eduCardSchool');
    const cardUniv = document.getElementById('eduCardUniversity');
    const schoolContainer = document.getElementById('schoolFieldsContainer');
    const univContainer = document.getElementById('universityFieldsContainer');
    const gradeSelect = document.getElementById('gradeSelect');
    const schoolStageSelect = document.getElementById('schoolStageSelect');
    const sectionSelect = document.querySelector('#sectionGroup select[name="section"]');
    const secondLanguageSelect = document.querySelector('select[name="secondLanguage"]');
    const parentPhoneInput = document.getElementById('parentPhoneInput');
    const parentPhoneLabel = document.getElementById('parentPhoneLabel');
    const parentPhoneHelp = document.getElementById('parentPhoneHelp');

    if (cardSchool && cardUniv) {
        cardSchool.classList.toggle('active', !isUniv);
        cardUniv.classList.toggle('active', isUniv);
    }
    if (schoolContainer && univContainer) {
        schoolContainer.style.display = isUniv ? 'none' : 'block';
        univContainer.style.display = isUniv ? 'block' : 'none';
    }
    const hasStageCards = Boolean(document.getElementById('stageCardsGrid'));
    if (schoolStageSelect) schoolStageSelect.required = !isUniv && !hasStageCards;
    if (gradeSelect) {
        gradeSelect.required = !isUniv && !hasStageCards && Boolean(schoolStageSelect?.value);
        gradeSelect.disabled = isUniv || !schoolStageSelect?.value;
    }
    if (sectionSelect) sectionSelect.required = !isUniv;
    if (secondLanguageSelect) secondLanguageSelect.required = !isUniv;
    const universitySelect = document.getElementById('universitySelect');
    if (universitySelect) universitySelect.required = isUniv;

    if (!isUniv) {
        const otherUnivInput = document.getElementById('otherUniversityInput');
        if (otherUnivInput) otherUnivInput.required = false;
    } else {
        updateOtherUniversityRow();
    }
    updateSectionVisibility();

    if (parentPhoneInput && parentPhoneLabel) {
        parentPhoneInput.required = !isUniv;
        parentPhoneLabel.textContent = isUniv ? 'رقم هاتف ولي الأمر (اختياري للجامعيين)' : 'رقم هاتف ولي الأمر*';
        if (parentPhoneHelp) parentPhoneHelp.style.display = isUniv ? 'block' : 'none';
    }
}

function updateOtherUniversityRow() {
    const univVal = document.getElementById('universitySelect')?.value;
    const row = document.getElementById('otherUniversityRow');
    const otherUnivGroup = document.getElementById('otherUniversityGroup');
    const otherUnivInput = document.getElementById('otherUniversityInput');

    const showUniv = univVal === 'أخرى';

    if (otherUnivGroup) otherUnivGroup.style.display = showUniv ? 'block' : 'none';
    if (otherUnivInput) otherUnivInput.required = showUniv;
    if (row) row.style.display = showUniv ? '' : 'none';
}

function onUniversityChange(val) {
    updateOtherUniversityRow();
    if (val === 'أخرى') document.getElementById('otherUniversityInput')?.focus();
}

function onApplicantTypeChange(type) {
    const isTeacher = type === 'teacher';
    const isProf = type === 'professor';
    const isCompany = type === 'company';

    ['chipProviderTeacher', 'chipProviderProfessor', 'chipProviderCompany'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('active');
    });

    if (isTeacher) document.getElementById('chipProviderTeacher')?.classList.add('active');
    if (isProf) document.getElementById('chipProviderProfessor')?.classList.add('active');
    if (isCompany) document.getElementById('chipProviderCompany')?.classList.add('active');

    const profGroup = document.getElementById('professorFieldsGroup');
    const companyGroup = document.getElementById('companyFieldsGroup');
    const teacherSubGroup = document.getElementById('teacherSubjectGroup');
    const customSpecGroup = document.getElementById('customSpecialtyGroup');
    const teacherGradeFieldset = document.getElementById('teacherGradeFieldset');
    const higherGradeFieldset = document.getElementById('higherGradeFieldset');

    const nameLabel = document.getElementById('applicantNameLabel');
    const nameHelp = document.getElementById('applicantNameHelp');
    const photoLabel = document.getElementById('applicantPhotoLabel');
    const photoHelp = document.getElementById('applicantPhotoHelp');
    const customSpecLabel = document.getElementById('customSpecialtyLabel');
    const customSpecInput = document.getElementById('customSpecialtyInput');
    const higherGradeLegend = document.getElementById('higherGradeLegend');

    if (profGroup) profGroup.style.display = isProf ? 'block' : 'none';
    if (companyGroup) companyGroup.style.display = isCompany ? 'block' : 'none';
    if (teacherSubGroup) teacherSubGroup.style.display = isTeacher ? 'block' : 'none';
    if (customSpecGroup) customSpecGroup.style.display = isTeacher ? 'none' : 'block';
    if (teacherGradeFieldset) teacherGradeFieldset.style.display = isTeacher ? 'block' : 'none';
    if (higherGradeFieldset) higherGradeFieldset.style.display = isTeacher ? 'none' : 'block';

    if (isTeacher) {
        if (nameLabel) nameLabel.textContent = 'الاسم الرباعي *';
        if (nameHelp) nameHelp.textContent = 'يمكن كتابة الاسم بالعربية أو الإنجليزية.';
        if (photoLabel) photoLabel.textContent = 'صورة شخصية واضحة *';
        if (photoHelp) photoHelp.textContent = 'صورة حديثة وواضحة للوجه. تُرسل للإدارة فقط ولن تظهر تلقائياً.';
    } else if (isProf) {
        if (nameLabel) nameLabel.textContent = 'الاسم الأكاديمي (ثلاثي أو رباعي) *';
        if (nameHelp) nameHelp.textContent = 'الاسم الأكاديمي كما يظهر لطلاب الجامعة.';
        if (photoLabel) photoLabel.textContent = 'صورة شخصية أكاديمية *';
        if (photoHelp) photoHelp.textContent = 'صورة رسمية لائقة لعضو هيئة التدريس.';
        if (customSpecLabel) customSpecLabel.textContent = 'المقرر الجامعي أو التخصص الأكاديمي *';
        if (customSpecInput) customSpecInput.placeholder = 'مثال: هياكل بيانات وخوارزميات، تشريح وباثولوجي، فيزياء جوامد...';
        if (higherGradeLegend) higherGradeLegend.textContent = 'الفرق الدراسية المستهدفة *';
    } else if (isCompany) {
        if (nameLabel) nameLabel.textContent = 'اسم المسؤول / المفوض للشركة *';
        if (nameHelp) nameHelp.textContent = 'اسم الشخص الممثل للشركة أو المركز التدريبي.';
        if (photoLabel) photoLabel.textContent = 'شعار الشركة أو المركز (Logo) *';
        if (photoHelp) photoHelp.textContent = 'ارفع لوجو الشركة بجودة واضحة (PNG/JPG).';
        if (customSpecLabel) customSpecLabel.textContent = 'مجال وتخصص الكورسات والتدريب *';
        if (customSpecInput) customSpecInput.placeholder = 'مثال: تطوير البرمجيات والذكاء الاصطناعي، لغات وترجمة، إدارة أعمال...';
        if (higherGradeLegend) higherGradeLegend.textContent = 'المستويات المستهدفة للكورسات *';
    }
}

function setRegistrationType(type, button) {
    const isTeacher = type === 'teacher';
    const studentForm = document.getElementById('registrationForm');
    const teacherForm = document.getElementById('teacherApplicationForm');
    const progress = document.querySelector('.register-progress');
    const steps = document.querySelector('.steps-indicator');
    const subtitle = document.querySelector('.form-subtitle');

    if (!studentForm || !teacherForm) return;
    studentForm.hidden = isTeacher;
    teacherForm.hidden = !isTeacher;
    if (progress) progress.hidden = isTeacher;
    if (steps) steps.hidden = isTeacher;
    if (subtitle) subtitle.textContent = isTeacher ? 'انضم كشريك تعليمي في المنصة' : 'إنشاء حساب جديد';

    document.querySelectorAll('.registration-type').forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
    });
}

function showRegistrationMessage(message, icon = 'success') {
    if (window.Swal) {
        return window.Swal.fire({ icon, title: icon === 'success' ? 'تم بنجاح' : 'تعذر الإرسال', text: message, confirmButtonText: 'حسنًا' });
    }
    alert(message);
    return Promise.resolve();
}

async function handleTeacherApplication(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const applicantTypeRadio = form.querySelector('input[name="applicantType"]:checked');
    const applicantType = applicantTypeRadio ? applicantTypeRadio.value : 'teacher';

    const isTeacher = applicantType === 'teacher';
    const isProf = applicantType === 'professor';
    const isCompany = applicantType === 'company';

    const fullName = form.elements.fullName.value.trim().replace(/\s+/g, ' ');
    let subject = '';
    let organization = '';
    let title = '';
    let website = '';

    let grades = [];
    if (isTeacher) {
        subject = form.elements.subject?.value || '';
        grades = Array.from(form.querySelectorAll('#teacherGradeFieldset input[name="teacherGrades"]:checked')).map(input => input.value);
    } else if (isProf) {
        title = form.elements.profTitle?.value || 'دكتور';
        organization = form.elements.profOrganization?.value.trim() || '';
        subject = form.elements.customSpecialty?.value.trim() || '';
        grades = Array.from(form.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(input => input.value);
        if (!grades.length) grades = ['جميع الفرق الدراسية'];
    } else if (isCompany) {
        title = 'شركة / أكاديمية';
        organization = form.elements.companyName?.value.trim() || fullName;
        website = form.elements.companyWebsite?.value.trim() || '';
        subject = form.elements.customSpecialty?.value.trim() || '';
        grades = Array.from(form.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(input => input.value);
        if (!grades.length) grades = ['مسارات مهنية', 'جميع المستويات'];
    }

    const phone = form.elements.phone.value.trim();
    const whatsapp = form.elements.whatsapp.value.trim();
    const email = form.elements.email.value.trim().toLowerCase();
    const photo = form.elements.photo.files[0];
    const phonePattern = /^01[0125]\d{8}$/;
    const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
    const namePattern = /^[A-Za-z\u0621-\u063A\u0641-\u064A\u0670\u0649\s.'-]+$/u;
    const submitButton = form.querySelector('button[type="submit"]');

    if (!namePattern.test(fullName)) {
        showRegistrationMessage('اكتب الاسم بحروف عربية أو إنجليزية صحيحة.', 'error');
        form.elements.fullName.focus();
        return false;
    }
    if (isTeacher && fullName.split(' ').filter(Boolean).length < 4) {
        showRegistrationMessage('اكتب الاسم الرباعي بحروف عربية أو إنجليزية فقط.', 'error');
        form.elements.fullName.focus();
        return false;
    }
    if (isProf && (!organization || !subject)) {
        showRegistrationMessage('الرجاء كتابة اسم الجامعة والكلية والمقرر الجامعي.', 'error');
        return false;
    }
    if (isCompany && (!organization || !subject)) {
        showRegistrationMessage('الرجاء كتابة اسم الشركة أو الأكاديمية ومجال الكورسات.', 'error');
        return false;
    }
    if (isTeacher && (!subject || !grades.length)) {
        showRegistrationMessage('اختر المادة الدراسية ومرحلة واحدة على الأقل.', 'error');
        return false;
    }
    if (!phonePattern.test(phone) || !phonePattern.test(whatsapp)) {
        showRegistrationMessage('أدخل رقم هاتف ورقم واتساب مصريين صحيحين.', 'error');
        return false;
    }
    if (!emailPattern.test(email)) {
        showRegistrationMessage('اكتب بريداً إلكترونياً صحيحاً لاستلام بيانات الدخول.', 'error');
        form.elements.email.focus();
        return false;
    }
    if (!photo || !['image/jpeg', 'image/png', 'image/webp'].includes(photo.type)) {
        showRegistrationMessage('ارفع صورة أو شعار واضح بصيغة JPG أو PNG أو WEBP.', 'error');
        return false;
    }
    if (photo.size > 8 * 1024 * 1024) {
        showRegistrationMessage('حجم الصورة يجب ألا يتجاوز 8 ميجابايت.', 'error');
        return false;
    }

    try {
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.dataset.originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="ti ti-loader-2"></i> جارٍ إرسال الطلب...';
        }
        const formData = new FormData();
        formData.append('applicantType', applicantType);
        formData.append('fullName', fullName);
        formData.append('subject', subject);
        formData.append('organization', organization);
        formData.append('title', title);
        formData.append('website', website);
        grades.forEach(grade => formData.append('grades', grade));
        formData.append('phone', phone);
        formData.append('whatsapp', whatsapp);
        formData.append('email', email);
        formData.append('photo', photo);

        const response = await fetch(`${API_URL}/api/teacher-applications`, {
            method: 'POST',
            body: formData
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.success) throw new Error(data.message || 'تعذر إرسال طلب الانضمام.');

        form.reset();
        await showRegistrationMessage(data.message, 'success');
        setRegistrationType('student', document.querySelector('.registration-type'));
    } catch (error) {
        showRegistrationMessage(error.message || 'تعذر الاتصال بالخادم. حاول مرة أخرى.', 'error');
    } finally {
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.innerHTML = submitButton.dataset.originalText || '<i class="ti ti-send"></i> إرسال طلب الانضمام';
        }
    }
    return false;
}

function handleRegister(event) {
    event.preventDefault();
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return false;

    const form = event.target;
    const eduRadio = form.querySelector('input[name="educationType"]:checked');
    const educationType = eduRadio ? eduRadio.value : 'school';
    const isUniv = educationType === 'university';

    const username = form.querySelector('input[name="username"]').value;
    const password = form.querySelector('input[name="password"]').value;
    const fullName = form.querySelector('input[name="fullName"]').value.trim().replace(/\s+/g, ' ');
    const nameParts = fullName.split(' ').filter(Boolean);
    const [firstName, secondName, thirdName, lastName] = nameParts.length === 3
        ? [nameParts[0], '', '', nameParts.slice(1).join(' ')]
        : nameParts;
    const birthDate = form.querySelector('input[name="birthDate"]').value;
    const phone = form.querySelector('input[name="phone"]').value;
    const parentPhone = form.querySelector('input[name="parentPhone"]')?.value || '';
    const nationalId = form.querySelector('input[name="nationalId"]').value;
    const governorate = form.querySelector('select[name="governorate"]').value;

    let grade = '';
    let section = '';
    let secondLanguage = '';
    let university = '';

    if (isUniv) {
        university = form.querySelector('select[name="university"]')?.value || '';
        if (university === 'أخرى') {
            university = form.querySelector('input[name="otherUniversity"]')?.value.trim() || 'أخرى';
        }
        grade = 'طالب جامعي';
    } else {
        grade = form.querySelector('select[name="grade"]')?.value || '';
        section = form.querySelector('select[name="section"]')?.value || '';
        secondLanguage = form.querySelector('select[name="secondLanguage"]')?.value || '';
    }

    const payload = {
        username, fullName, firstName, secondName, thirdName, lastName, birthDate, phone, parentPhone,
        nationalId, governorate, grade, section, secondLanguage, password,
        educationType, university
    };

    fetch(`${API_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    }).then(res => res.json())
        .then(data => {
            if (data.success) {
                alert('✅ تم إنشاء الحساب بنجاح!');
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                window.location.href = 'student-dashboard';
            } else {
                alert('❌ خطأ: ' + data.message);
            }
        })
        .catch(err => {
            alert('❌ خطأ في الاتصال بقاعدة البيانات');
            console.error(err);
        });

    return false;
}

function updateSectionVisibility() {

    const gradeSelect = document.getElementById('gradeSelect');

    const sectionGroup = document.getElementById('sectionGroup');

    const sectionSelect = sectionGroup ? sectionGroup.querySelector('select[name="section"]') : null;

    if (!gradeSelect || !sectionGroup || !sectionSelect) return;

    const secondLanguageSelect = document.querySelector('select[name="secondLanguage"]');
    const secondLanguageGroup = document.getElementById('secondLanguageGroup');

    const isUniv = document.querySelector('input[name="educationType"]:checked')?.value === 'university';
    if (isUniv) {
        sectionSelect.required = false;
        if (secondLanguageSelect) secondLanguageSelect.required = false;
        return;
    }

    if (!gradeSelect.value) {
        sectionGroup.style.display = 'none';
        sectionSelect.required = false;
        sectionSelect.value = '';
        if (secondLanguageGroup) secondLanguageGroup.style.display = 'none';
        if (secondLanguageSelect) {
            secondLanguageSelect.required = false;
            secondLanguageSelect.value = '';
        }
        return;
    }

    if (secondLanguageGroup) secondLanguageGroup.style.display = '';
    if (secondLanguageSelect) secondLanguageSelect.required = true;

    // The scientific/literary track starts from second secondary; it is not
    // applicable to preparatory grades or first secondary.
    const gradesWithoutSection = [

        'الصف الأول الإعدادي',

        'الصف الثاني الإعدادي',

        'الصف الثالث الإعدادي',

        'الصف الأول الثانوي'

    ];

    const isPreparatory = gradesWithoutSection.includes(gradeSelect.value);

    if (isPreparatory) {

        sectionGroup.style.display = 'none';

        sectionSelect.required = false;

        sectionSelect.value = '';

    } else {

        sectionGroup.style.display = 'block';

        sectionSelect.required = true;

    }

}

// Calculate birth date from National ID input

document.addEventListener('DOMContentLoaded', () => {

    const nationalIdInput = document.getElementById('nationalId');

    const birthDateInput = document.getElementById('birthDate');

    if (!nationalIdInput || !birthDateInput) return;

    nationalIdInput.addEventListener('input', (e) => {

        let val = e.target.value;

        val = val.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

        val = val.replace(/\D/g, '');

        e.target.value = val;

        if (val.length === 14) {

            const century = val[0];

            const year = val.substring(1, 3);

            const month = val.substring(3, 5);

            const day = val.substring(5, 7);

            let fullYear = '';

            if (century === '2') fullYear = '19' + year;

            else if (century === '3') fullYear = '20' + year;

            else {

                alert('❌ رقم قومي غير صحيح (القرن يجب أن يبدأ بـ 2 أو 3)');

                return;

            }

            birthDateInput.value = `${fullYear}-${month}-${day}`;

        } else {

            birthDateInput.value = '';

        }

    });

});

