async function handleAdminLogin(event) {
            event.preventDefault();
            const phone = document.getElementById('adminPhone').value.trim();
            const password = document.getElementById('adminPassword').value.trim();
            const API_URL = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');

            try {
                const res = await fetch(`${API_URL}/api/login`, {
                    method: 'POST',
                    credentials: 'include',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ phone, password })
                });
                const data = await res.json();
                
                // التأكد من نجاح الدخول وأن رول المستخدم هو أدمن في الداتابيز
                if (data.success && data.user.role === 'admin') {
                    localStorage.setItem('currentUser', JSON.stringify(data.user));
                    window.location.href = 'admin';
                } else {
                    alert('❌ خطأ: الحساب ليس مشرفاً أو البيانات غير صحيحة');
                }
            } catch (err) {
                alert('❌ تعذر تسجيل الدخول، تحقق من الاتصال بالخادم');
            }
            return false;
        }
