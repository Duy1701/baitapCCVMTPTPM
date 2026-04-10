# Câu hỏi Ôn tập - BaiTap7 CI/CD Pipeline

## 📌 Câu hỏi 1: CI khác CD chỗ nào?

**Trả lời:**

- **CI (Continuous Integration)**: Tập trung vào việc **tự động build và test** mỗi khi có thay đổi code. Mục đích là phát hiện lỗi sớm, kiểm tra code quality, và đảm bảo code mới không break existing functionality.

- **CD (Continuous Deployment/Delivery)**: Mở rộng CI bằng cách **tự động deploy phiên bản đã pass CI** lên môi trường staging/production. Sau khi tất cả tests pass, hệ thống tự động release phiên bản mới cho users.

**Sự khác biệt chính:**
- CI = build + test (phát hiện vấn đề)
- CD = CI + deploy (giải quyết vấn đề bằng release tự động)

---

## 📌 Câu hỏi 2: Runner là gì? Ai cung cấp runner?

**Trả lời:**

- **Runner**: Là server hoặc container **thực thi các jobs** trong pipeline. Runner nhận jobs từ GitLab, chạy scripts, và báo cáo kết quả lại cho GitLab.

- **Ai cung cấp?**: GitLab.com cung cấp **shared runners miễn phí** cho tất cả public repositories. Không cần cài đặt runner riêng, gitlab.com sẽ tự động cấp runner để chạy pipeline.

- **Loại runners**:
  - Shared runners (GitLab cung cấp) ← Bài tập này dùng
  - Group runners (setup cho cả group)
  - Project runners (setup riêng cho project)
  - Self-hosted runners (setup riêng trên server của bạn)

---

## 📌 Câu hỏi 3: Artifacts dùng để làm gì?

**Trả lời:**

**Artifacts** là các file được **jobs tạo ra** và có thể **chia sẻ giữa các jobs/stages**.

**Ví dụ:**
- `build` job tạo ra compiled code → lưu thành artifact
- `test` job lấy artifact từ build job → test nó
- `deploy` job lấy artifact → deploy lên server

**Trong BaiTap7:**
- `build` job tạo artifact: thư mục `public/`
- `test` job dùng artifact: kiểm tra files
- `pages` job dùng artifact: deploy lên GitLab Pages

**Tại sao cần artifacts?**
- Tránh rebuild trong mỗi job
- Tiết kiệm thời gian pipeline
- Đảm bảo các jobs dùng cùng 1 build output
- Có thể download artifacts sau khi pipeline chạy

---

## 📌 Câu hỏi 4: Pipeline fail ở stage test, stage deploy có chạy không?

**Trả lời:**

**Không**. Stages chạy **tuần tự (sequentially)**. Nếu 1 stage fails:
- ❌ Các stage sau sẽ KHÔNG chạy
- ❌ Pipeline status = FAILED
- ⏸️ Pipeline dừng tại stage đó

**Flow:**
```
Build (pass) → Test (fail) → Deploy (SKIP) ❌
```

**Nếu ngoại lệ:**
- Job có `allow_failure: true` → fail nhưng không dừng pipeline


---

## 📌 Câu hỏi 5: Làm sao để pipeline chỉ chạy trên branch main?

**Trả lời:**

Dùng `rules` directive trong job:

```yaml
pages:
  stage: deploy
  script:
    - echo "Deploying..."
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
```

**Giải thích:**
- `$CI_COMMIT_BRANCH`: Branch hiện tại (ví dụ: "main", "feature/x")
- `$CI_DEFAULT_BRANCH`: Branch mặc định (thường là "main")
- Điều kiện: chỉ chạy nếu push lên main

**Cách khác:**
```yaml
rules:
  - if: $CI_COMMIT_BRANCH == "main"
```

---

## 📌 Câu hỏi 6: Muốn chạy pipeline trên mọi branch?

**Trả lời:**

**Cách 1**: Bỏ `rules` (mặc định chạy trên tất cả branches)
```yaml
pages:
  stage: deploy
  script:
    - echo "Deploying..."
  # Không có rules → chạy trên tất cả branches
```

**Cách 2**: Dùng wildcard rule
```yaml
rules:
  - if: $CI_COMMIT_BRANCH
    # Chạy nếu là branch (bất kỳ branch nào)
```

**Cách 3**: Dùng conditions khác
```yaml
rules:
  - if: $CI_COMMIT_TAG
    # Chạy trên tags

  - if: $CI_MERGE_REQUEST_ID
    # Chạy trên merge requests
```

---

## 📌 Câu hỏi 7: GitLab Pages là gì?

**Trả lời:**

**GitLab Pages** là dịch vụ **hosting miễn phí** cho **static websites**, tích hợp sẵn trong GitLab.

**Đặc điểm:**
| Tiêu chí | Chi tiết |
|---------|---------|
| Chi phí | Miễn phí 100% |
| Dung lượng | 10 GB/repository |
| Bandwidth | Không giới hạn |
| Custom domain | Hỗ trợ |
| SSL/HTTPS | Tự động (Let's Encrypt) |
| Runner | Dùng shared runner của GitLab |

**URL mặc định:**
```
https://[gitlab-username].gitlab.io/[project-name]/
```

**Cách deploy:**
- Đặt files HTML/CSS/JS trong thư mục `public/`
- Tạo job `pages` trong `.gitlab-ci.yml`
- Pipeline tự động deploy

---

## 📌 Câu hỏi 8: Các directive quan trọng trong .gitlab-ci.yml là gì?

**Trả lời:**

| Directive | Ý nghĩa | Ví dụ |
|-----------|---------|-------|
| `stages` | Danh sách stages | `- build, test, deploy` |
| `image` | Docker image chạy job | `image: ubuntu:latest` |
| `script` | Lệnh shell chạy | `script: echo "Hello"` |
| `artifacts` | File output từ job | `paths: [build/]` |
| `rules` | Điều kiện chạy job | `if: $CI_COMMIT_BRANCH == "main"` |
| `only/except` | Branch/tag filter (cũ) | `only: [main]` |
| `dependencies` | Lấy artifacts từ job khác | `dependencies: [build]` |
| `allow_failure` | Job fail nhưng pipeline continue | `allow_failure: true` |
| `cache` | Cache files giữa jobs | `cache: paths: [node_modules/]` |

---

## 📌 Câu hỏi 9: Làm sao để debug pipeline khi fail?

**Trả lời:**

1. **Xem job logs**: CI/CD > Jobs → Click job → Xem output
2. **Check syntax**: CI/CD > Editor → Validate syntax
3. **Test script locally**: Chạy script trên machine
4. **Enable debug**: Thêm `set -x` vào script:
   ```yaml
   script:
     - set -x  # Print mỗi command
     - echo "Debugging..."
   ```
5. **Check artifacts**: Verify artifacts generated
6. **Check rules**: Confirm điều kiện chạy job

---

## 📌 Câu hỏi 10: Pipeline vs Jobs vs Stages khác nhau như thế nào?

**Trả lời:**

```
Pipeline (toàn bộ quy trình)
├── Stage: Build
│   ├── Job: build (parallel có thể)
│   └── Job: compile
├── Stage: Test (chỉ chạy khi Build pass)
│   ├── Job: unit-test
│   └── Job: integration-test
└── Stage: Deploy (chỉ chạy khi Test pass)
    └── Job: pages
```

| Khái niệm | Định nghĩa | Ví dụ |
|----------|-----------|-------|
| **Pipeline** | Toàn bộ workflow CI/CD từ push đến deploy | 1 pipeline = 1 push event |
| **Stages** | Nhóm jobs chạy song song, thứ tự tuần tự | build → test → deploy |
| **Jobs** | Đơn vị nhỏ nhất, thực thi 1 task cụ thể | compile, test unit, deploy |

---

## 💡 Tips & Tricks

### Xem YAML syntax errors
- Truy cập CI/CD > Editor
- GitLab sẽ hiển thị error nếu YAML sai

### Tạo artifact test
```yaml
test:
  artifacts:
    paths:
      - coverage/
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml
```

### Skip specific job
```yaml
my_job:
  script: echo "skipped"
  rules:
    - when: never  # Never run
```

### Manual trigger
```yaml
deploy:
  rules:
    - when: manual  # Manual button in UI
```

---

## ✅ Kiểm tra hiểu biết

Trả lời những câu hỏi này để kiểm tra:

1. [ ] Hiểu CI khác CD?
2. [ ] Biết Runner là gì?
3. [ ] Biết Artifacts dùng làm gì?
4. [ ] Hiểu stage order?
5. [ ] Biết rules syntax?
6. [ ] Hiểu GitLab Pages?
7. [ ] Biết các directives chính?
8. [ ] Biết cách debug?
9. [ ] Phân biệt Pipeline/Stages/Jobs?
10. [ ] Thực hành xong không?

---

**Chúc bạn học tốt! 🎓**
