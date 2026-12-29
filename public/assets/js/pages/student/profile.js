(function() {
        try {
            const _u = JSON.parse(localStorage.getItem('currentUser') || 'null');
            if (_u && (_u.role === 'teacher' || _u.isTeacherAccount || _u.teacherId)) {
                window.location.replace('teacher-dashboard');
            }
        } catch(e) {}
    })();
