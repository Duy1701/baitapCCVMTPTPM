# BaiTap7 - CI/CD Pipeline với GitLab

## 📋 Danh sách công việc tiếp theo

Hãy thực hiện các bước sau để hoàn thành bài tập:

### 1️⃣ Commit Code
```bash
git add .
git commit -m "Add CI/CD pipeline with GitLab Pages deployment"
```

### 2️⃣ Push lên GitLab
```bash
git push origin main
```

⚠️ **Lưu ý**: Nếu repository chưa được liên kết, thêm remote:
```bash
git remote add origin https://gitlab.com/[your-username]/[your-project].git
git push -u origin main
```

### 3️⃣ Theo dõi Pipeline
Truy cập vào GitLab:
1. Vào **Repository > CI/CD > Pipelines**
2. Nhấp vào pipeline vừa chạy
3. Quan sát từng stage (Build → Test → Deploy)
4. Đợi tất cả jobs chuyển sang ✅ PASSED (~1-3 phút)

### 4️⃣ Kiểm tra GitLab Pages
1. Vào **Deploy > Pages**
2. Copy URL (dạng: `https://[username].gitlab.io/[project-name]/`)
3. Mở URL trong trình duyệt → Website đã live!

### 5️⃣ Chụp Screenshots
Chụp và lưu vào thư mục `SCREENSHOTS/`:

#### **Screenshot 1: Pipeline Success**
- Tại: **CI/CD > Pipelines**
- Chụp: Trang hiển thị pipeline với status **PASSED**
- Tên file: `pipeline-success.png`

#### **Screenshot 2: Pipeline Jobs**
- Tại: **CI/CD > Jobs**
- Chụp: Danh sách jobs (build, test, pages) đều PASSED
- Tên file: `pipeline-jobs.png`

#### **Screenshot 3: GitLab Pages URL**
- Tại: **Deploy > Pages**
- Chụp: URL live của website
- Tên file: `pages-url.png`

#### **Screenshot 4: Live Website**
- Mở URL GitLab Pages trên trình duyệt
- Chụp: Website hiển thị với nội dung CI/CD demo
- Tên file: `live-website.png`

---

## 📂 Cấu trúc Project

```
BaiTap7/
├── .gitlab-ci.yml           ✅ Pipeline configuration
├── public/
│   ├── index.html           ✅ Static website
│   ├── styles.css           ✅ Styling
│   └── js/
│       └── main.js          ✅ JavaScript
├── SCREENSHOTS/             📸 (Add screenshots here)
│   ├── pipeline-success.png
│   ├── pipeline-jobs.png
│   ├── pages-url.png
│   └── live-website.png
└── INSTRUCTIONS.md          (This file)
```

---

## 🔍 Nội dung .gitlab-ci.yml

Pipeline có 3 stages:

| Stage | Job | Mục đích | Output |
|-------|-----|---------|--------|
| **Build** | build | Build project, liệt kê files | public/ |
| **Test** | test | Kiểm tra files tồn tại | Validation results |
| **Deploy** | pages | Deploy lên GitLab Pages | Live URL |

---

## ❓ Troubleshooting

### Pipeline không chạy?
- Đảm bảo file `.gitlab-ci.yml` ở **root repository**
- Kiểm tra syntax YAML (không dùng tabs, chỉ dùng spaces)
- Repository phải là **public** hoặc cấu hình GitLab Groups runners

### Pages không hoạt động?  
- Check: **Settings > General > Visibility** → Public
- Check: **Settings > Pages** → Enable Pages (thường đã bật sẵn)
- CDN có thể mất 5-10 phút để cache

### GitLab Pages URL?
Mặc định: `https://[gitlab-username].gitlab.io/[project-name]/`

---

## ✏️ Sửa code & Deploy lại

Mỗi khi sửa code và push:
```bash
git add .
git commit -m "Update website content"
git push origin main
```

→ Pipeline tự động chạy lại
→ Website được update trong 1-3 phút

---

## 📚 Tài liệu tham khảo

- GitLab CI/CD Docs: https://docs.gitlab.com/ee/ci/
- GitLab Pages: https://docs.gitlab.com/ee/user/project/pages/
- .gitlab-ci.yml Reference: https://docs.gitlab.com/ee/ci/yaml/

---

## ✅ Checklist Hoàn thành

- [ ] Commit & push code lên GitLab
- [ ] Pipeline chạy → tất cả stages PASSED
- [ ] GitLab Pages URL hoạt động
- [ ] Website hiển thị đúng trong browser
- [ ] Chụp 4 screenshots
- [ ] Trả lời các câu hỏi ôn tập (xem cuối tài liệu)

---

**Good luck! 🚀**
