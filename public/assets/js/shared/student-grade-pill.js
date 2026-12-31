(() => {
    let user;
    try { user = JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch (_) { return; }
    if (user?.role !== 'student' || user.isAdmin === true) return;
    const university = user.educationType === 'university';
    const grade = String(university ? (user.university || 'التعليم الجامعي') : (user.grade || '')).trim();
    if (!grade || grade === 'All' || grade === 'الكل') return;
    document.querySelectorAll('[data-student-grade]').forEach(pill => {
        const icon = document.createElement('i');
        icon.className = 'fas fa-user-graduate';
        icon.setAttribute('aria-hidden', 'true');
        const label = document.createElement('span');
        label.textContent = university ? 'مرحلتك الجامعية: ' : 'صفك الدراسي المسجل: ';
        const value = document.createElement('strong');
        value.textContent = grade;
        pill.append(icon, label, value);
        pill.hidden = false;
    });
})();
