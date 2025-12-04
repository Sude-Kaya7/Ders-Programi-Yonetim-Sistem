// frontend/login.js

document.getElementById('login-form').addEventListener('submit', async function(e) {
    e.preventDefault(); 

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    errorMessage.textContent = ''; 

    try {
        const response = await fetch('http://localhost:8000/api/login', { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            console.log("Giriş Başarılı:", data);
            
            localStorage.setItem('userRole', data.role);
            localStorage.setItem('userName', data.user.full_name);
            localStorage.setItem('userDept', data.user.department_name);

            [cite_start]// Bölüm Yetkilisi ve Dekanlık Yetkilisi rolleri girişi yapabilir [cite: 208, 209]
            if (data.role === 'department_rep' || data.role === 'dean') {
                 window.location.href = 'dashboard.html';
            } else {
                 errorMessage.textContent = "Giriş başarılı ancak bu role uygun panel henüz tanımlanmadı.";
            }

        } else {
            errorMessage.textContent = data.detail || data.message || "Giriş başarısız oldu. Bilgileri kontrol edin.";
        }
    } catch (error) {
        console.error('API İsteği Başarısız:', error);
        errorMessage.textContent = 'Sunucuya bağlanılamadı. Backend (server.py) uygulamasını çalıştırdığınızdan emin olun.';
    }
});