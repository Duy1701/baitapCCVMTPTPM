// unified app.js with CRUD, score, filter/sort and theme
const STUDENT_STORAGE_KEY = 'students';
const THEME_STORAGE_KEY = 'theme';

const defaultStudents = [
    { id: 'SV001', name: 'Nguyễn Văn A', class: 'IT01', score: 8.5 },
    { id: 'SV002', name: 'Trần Thị B', class: 'IT02', score: 7.2 }
];

let students = loadStudents();
let editingStudentId = null;

const searchSection = document.getElementById('search-section');
const formSection = document.getElementById('form-section');
const studentList = document.getElementById('student-list');
const themeToggle = document.getElementById('theme-toggle');

function loadStudents() {
    const stored = JSON.parse(localStorage.getItem(STUDENT_STORAGE_KEY));
    if (!Array.isArray(stored)) return [...defaultStudents];
    return stored.map(s => ({
        id: String(s.id ?? '').trim().toUpperCase(),
        name: String(s.name ?? '').trim(),
        class: String(s.class ?? '').trim(),
        score: typeof s.score === 'number' ? s.score : 0
    })).filter(s => s.id && s.name && s.class);
}

function persistStudents() {
    localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(students));
}

function escapeHtml(str) {
    return String(str)
        .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
        .replaceAll('"','&quot;').replaceAll("'",'&#039;');
}

function getFilteredStudents() {
    let result = [...students];
    const kw = document.getElementById('search-input')?.value.trim().toLowerCase();
    if (kw) result = result.filter(s => s.id.toLowerCase().includes(kw) || s.name.toLowerCase().includes(kw) || s.class.toLowerCase().includes(kw));
    const cls = document.getElementById('class-filter')?.value;
    if (cls) result = result.filter(s => s.class === cls);
    const min = parseFloat(document.getElementById('min-score')?.value);
    const max = parseFloat(document.getElementById('max-score')?.value);
    if (!isNaN(min)) result = result.filter(s => s.score >= min);
    if (!isNaN(max)) result = result.filter(s => s.score <= max);
    const sortOpt = document.getElementById('sort-options')?.value;
    if (sortOpt) {
        switch(sortOpt) {
            case 'name-asc': result.sort((a,b)=>a.name.localeCompare(b.name)); break;
            case 'name-desc': result.sort((a,b)=>b.name.localeCompare(a.name)); break;
            case 'score-asc': result.sort((a,b)=>a.score-b.score); break;
            case 'score-desc': result.sort((a,b)=>b.score-a.score); break;
        }
    }
    return result;
}

function renderStudents(data=students) {
    if(!data.length) {
        studentList.innerHTML='<tr><td colspan="5" class="empty-row">Không có dữ liệu phù hợp.</td></tr>';
        return;
    }
    studentList.innerHTML=data.map(s=>`<tr>
            <td>${escapeHtml(s.id)}</td>
            <td>${escapeHtml(s.name)}</td>
            <td>${escapeHtml(s.class)}</td>
            <td>${s.score}</td>
            <td>
                <button type="button" class="action-btn edit-btn" data-action="edit" data-id="${escapeHtml(s.id)}">Sửa</button>
                <button type="button" class="action-btn delete-btn" data-action="delete" data-id="${escapeHtml(s.id)}">Xóa</button>
            </td>
        </tr>`).join('');
}

function renderSearch(){
    searchSection.innerHTML=`
        <input type="text" id="search-input" placeholder="Tìm theo tên, MSSV hoặc lớp...">
        <select id="class-filter"></select>
        <input type="number" id="min-score" placeholder="Điểm tối thiểu" min="0" max="10" step="0.1">
        <input type="number" id="max-score" placeholder="Điểm tối đa" min="0" max="10" step="0.1">
        <select id="sort-options">
            <option value="">Sắp xếp</option>
            <option value="name-asc">Tên A→Z</option>
            <option value="name-desc">Tên Z→A</option>
            <option value="score-asc">Điểm tăng</option>
            <option value="score-desc">Điểm giảm</option>
        </select>
    `;
    ['search-input','class-filter','min-score','max-score','sort-options'].forEach(id=>{
        const el=document.getElementById(id);
        if(el){el.addEventListener('input',refreshTable);el.addEventListener('change',refreshTable);}    
    });
    updateClassOptions();
}

function renderForm(){
    const editing=students.find(s=>s.id===editingStudentId);
    formSection.innerHTML=`
        <h3>${editing?'Cập nhật sinh viên':'Thêm sinh viên mới'}</h3>
        <form id="student-form" novalidate>
            <input type="text" id="stu-id" placeholder="Mã số" value="${editing?escapeHtml(editing.id):''}" ${editing?'readonly':''}>
            <input type="text" id="stu-name" placeholder="Họ tên" value="${editing?escapeHtml(editing.name):''}">
            <input type="text" id="stu-class" placeholder="Lớp" value="${editing?escapeHtml(editing.class):''}">
            <input type="number" id="stu-score" placeholder="Điểm" min="0" max="10" step="0.1" value="${editing?editing.score:''}">
            <button type="submit">${editing?'Cập nhật':'Thêm'}</button>
            ${editing?'<button type="button" id="cancel-edit-btn">Hủy</button>':''}
        </form>
        <p id="form-error" class="form-error"></p>
    `;
    document.getElementById('student-form').addEventListener('submit',handleFormSubmit);
    if(editing){document.getElementById('cancel-edit-btn').addEventListener('click',()=>{editingStudentId=null;renderForm();});}
}

function showFormError(msg){
    const err=document.getElementById('form-error'); if(err) err.textContent=msg;
}

function validateStudentInput(id,name,className,score){
    if(!id||!name||!className) return 'Vui lòng nhập đầy đủ MSSV, họ tên và lớp.';
    if(isNaN(score)||score<0||score>10) return 'Điểm phải là số từ 0 đến 10.';
    if(!/^[A-Z0-9_-]{3,20}$/.test(id)) return 'MSSV chỉ gồm chữ in hoa, số, _, -, độ dài 3-20 ký tự.';
    if(name.length<2) return 'Họ tên phải có ít nhất 2 ký tự.';
    if(className.length<2) return 'Lớp phải có ít nhất 2 ký tự.';
    return '';
}

function handleFormSubmit(evt){
    evt.preventDefault();
    const id=document.getElementById('stu-id').value.trim().toUpperCase();
    const name=document.getElementById('stu-name').value.trim();
    const className=document.getElementById('stu-class').value.trim().toUpperCase();
    const score=parseFloat(document.getElementById('stu-score').value);
    const err=validateStudentInput(id,name,className,score);
    if(err){showFormError(err);return;}
    if(!editingStudentId && students.some(s=>s.id===id)){showFormError('MSSV đã tồn tại.');return;}
    if(editingStudentId){
        students=students.map(s=> s.id===editingStudentId ? { ...s,name, class: className, score } : s);
    } else {
        students.push({ id,name,class: className,score });
    }
    persistStudents(); editingStudentId=null; renderForm(); updateClassOptions(); refreshTable();
}

function handleTableActions(evt){
    const btn=evt.target.closest('button[data-action]'); if(!btn) return;
    const action=btn.dataset.action; const sid=btn.dataset.id;
    if(action==='edit'){ editingStudentId=sid; renderForm(); return; }
    if(action==='delete'){ if(!confirm(`Xóa sinh viên ${sid}?`)) return; students=students.filter(s=>s.id!==sid); persistStudents(); if(editingStudentId===sid){editingStudentId=null;renderForm();} updateClassOptions(); refreshTable(); }
}

function setupThemeToggle(){
    const cur=localStorage.getItem(THEME_STORAGE_KEY)||'light';
    document.documentElement.setAttribute('data-theme',cur); updateThemeToggleLabel(cur);
    themeToggle.addEventListener('click',()=>{const now=document.documentElement.getAttribute('data-theme'); const nxt=now==='light'?'dark':'light'; document.documentElement.setAttribute('data-theme',nxt); localStorage.setItem(THEME_STORAGE_KEY,nxt); updateThemeToggleLabel(nxt);});
}

function updateThemeToggleLabel(theme){themeToggle.textContent=theme==='light'?'Chế độ tối':'Chế độ sáng';}

function refreshTable(){renderStudents(getFilteredStudents());}

function updateClassOptions(){
    const select=document.getElementById('class-filter'); if(!select) return;
    const classes=[...new Set(students.map(s=>s.class))];
    select.innerHTML='<option value="">Tất cả lớp</option>'+classes.map(c=>`<option value="${c}">${c}</option>`).join('');
}

function initializeApp(){renderSearch();renderForm();setupThemeToggle();studentList.addEventListener('click',handleTableActions);refreshTable();}

document.addEventListener('DOMContentLoaded',initializeApp);
