// script.js (Phần 1)
let students = JSON.parse(localStorage.getItem('students')) || [
    { id: 'SV001', name: 'Nguyễn Văn A', class: 'IT01' },
    { id: 'SV002', name: 'Trần Thị B', class: 'IT02' }
];

function renderStudents(data = students) {
    const list = document.getElementById('student-list');
    list.innerHTML = '';
    data.forEach(s => {
        list.innerHTML += `
            <tr>
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td>${s.class}</td>
            </tr>
        `;
    });
}

// Chạy lần đầu khi load trang
document.addEventListener('DOMContentLoaded', () => renderStudents());
const addFormHTML = `
    <h3>Thêm sinh viên mới</h3>
    <form id="student-form">
        <input type="text" id="stu-id" placeholder="Mã số" required>
        <input type="text" id="stu-name" placeholder="Họ tên" required>
        <input type="text" id="stu-class" placeholder="Lớp" required>
        <button type="submit">Thêm</button>
    </form>
`;
document.getElementById('form-section').innerHTML = addFormHTML;

document.getElementById('student-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const newStudent = {
        id: document.getElementById('stu-id').value,
        name: document.getElementById('stu-name').value,
        class: document.getElementById('stu-class').value
    };

    students.push(newStudent);
    localStorage.setItem('students', JSON.stringify(students));
    renderStudents();
    e.target.reset();
});const toggleBtn = document.getElementById('theme-toggle');
// read stored theme or default to light
const currentTheme = localStorage.getItem('theme') || 'light';

// apply saved theme and update button label
document.documentElement.setAttribute('data-theme', currentTheme);
updateToggleText(currentTheme);

// toggle handler updates attribute, storage and label
toggleBtn.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme');
    const newTheme = theme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateToggleText(newTheme);
});

function updateToggleText(theme) {
    toggleBtn.textContent = theme === 'light' ? 'Chế độ tối' : 'Chế độ sáng';
}
// script.js (Phần 3 - Thêm tiếp vào cuối file)
const searchHTML = `<input type="text" id="search-input" placeholder="Tìm theo tên hoặc MSSV...">`;
document.getElementById('search-section').innerHTML = searchHTML;

document.getElementById('search-input').addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();
    const filtered = students.filter(s => 
        s.name.toLowerCase().includes(keyword) || 
        s.id.toLowerCase().includes(keyword) ||
        s.class.toLowerCase().includes(keyword)
    );
    renderStudents(filtered);
});