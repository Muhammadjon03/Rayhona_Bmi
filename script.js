let db = JSON.parse(localStorage.getItem('edu_db')) || [];

function switchTab(role) {
    document.getElementById('student-form').style.display = role === 'student' ? 'block' : 'none';
    document.getElementById('teacher-form').style.display = role === 'teacher' ? 'block' : 'none';
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`t-${role === 'student' ? 'std' : 'tch'}`).classList.add('active');
}

function enterApp(role) {
    if (role === 'student') {
        const name = document.getElementById('std-name').value;
        const sinf = document.getElementById('std-class-input').value;
        if (!name || !sinf) return alert("Ma'lumotlarni to'liq kiriting!");
        window.user = { name, sinf };
        document.getElementById('display-name').innerText = name;
        document.getElementById('display-class').innerText = "Sinf: " + sinf;
    } else {
        const email = document.getElementById('tch-email').value;
        const pass = document.getElementById('tch-pass').value;
        if (email === "admin@mail.uz" && pass === "12345") {
            document.getElementById('nav-teach').style.display = 'flex';
            document.getElementById('display-name').innerText = "O'qituvchi";
            showSection('teacher');
        } else return alert("Login yoki parol xato!");
    }
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app-container').style.display = 'flex';
}

function showSection(id) {
    document.querySelectorAll('.content-view').forEach(s => s.style.display = 'none');
    document.getElementById(`${id}-section`).style.display = 'block';
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById(`nav-${id === 'dashboard' ? 'dash' : 'teach'}`).classList.add('active');
    if(id === 'teacher') loadTeacherData();
}

function openFlipped() { showSection('flipped'); }

function submitQ() {
    const text = document.getElementById('std-q').value;
    if(!text) return alert("Savol yozilmagan!");
    db.push({ name: window.user.name, sinf: window.user.sinf, text: text, baho: '' });
    localStorage.setItem('edu_db', JSON.stringify(db));
    alert("Savolingiz yuborildi!");
    document.getElementById('std-q').value = "";
}

function loadTeacherData() {
    const list = document.getElementById('teacher-list');
    list.innerHTML = db.map((s, i) => `
        <tr>
            <td>${s.name}</td>
            <td>${s.sinf}</td>
            <td>${s.text}</td>
            <td><input type="number" class="grade-input" value="${s.baho}" id="b-${i}"></td>
            <td><button onclick="saveB(${i})" class="main-btn">Saqlash</button></td>
        </tr>
    `).join('');
}

function saveB(i) {
    db[i].baho = document.getElementById(`b-${i}`).value;
    localStorage.setItem('edu_db', JSON.stringify(db));
    alert("Baho saqlandi!");
}