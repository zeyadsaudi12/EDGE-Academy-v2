(function(){try{const e=JSON.parse(localStorage.getItem("currentUser")||"null");e&&(e.role==="teacher"||e.isTeacherAccount||e.teacherId)&&window.location.replace("teacher-dashboard")}catch{}})();
