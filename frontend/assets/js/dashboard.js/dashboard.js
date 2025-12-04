// frontend/dashboard.js

// 1. Kullanıcı Kontrolü ve Bilgilerini Yükleme
const userRole = localStorage.getItem('userRole');
const userName = localStorage.getItem('userName');
const userDept = localStorage.getItem('userDept');

function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}

if (!userRole || !userName) {
    logout();
} else {
    document.getElementById('user-info').textContent = `${userDept || 'Yönetici'} - ${userRole === 'department_rep' ? 'Bölüm Yetkilisi' : 'Yönetici'}, Sn. ${userName}`;
    
    // Yalnızca uygun roller için veri çekmeyi başlat
    if (userRole === 'department_rep' || userRole === 'dean') {
        fetchDashboardData();
    }
}


// 2. Dashboard için örnek verileri API'den çeken fonksiyon
async function fetchDashboardData() {
    try {
        const response = await fetch('http://localhost:8000/api/dashboard/courses');
        
        if (!response.ok) {
            throw new Error('API yanıtı başarısız oldu. Hata Kodu: ' + response.status);
        }

        const courses = await response.json();
        renderCourseSchedule(courses); 

    } catch (error) {
        console.error('Dashboard verisi çekilirken hata oluştu:', error);
        const tableBody = document.getElementById('course-schedule-table').querySelector('tbody');
        tableBody.innerHTML = `<tr><td colspan="6" class="error-text">Program verileri yüklenemedi. Sunucuya bağlanılamıyor.</td></tr>`;
    }
}

// 3. Çekilen veriyi tabloya yerleştiren fonksiyon
function renderCourseSchedule(courses) {
    const tableBody = document.getElementById('course-schedule-table').querySelector('tbody');
    tableBody.innerHTML = ''; 

    if (courses.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6">Bu dönem için programlanmış ders bulunmamaktadır.</td></tr>`;
        return;
    }

    courses.forEach(course => {
        const row = tableBody.insertRow();
        row.innerHTML = `
            <td>${course.code}</td>
            <td>${course.name}</td>
            <td>${course.time}</td>
            <td>${course.classroom}</td>
            <td>${course.instructor}</td>
            <td><button class="btn-sm">Düzenle</button></td>
        `;
    });
}