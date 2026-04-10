# Team Report  BaiTap4

## 1) Thành viên và vai trò

- Đỗ Trung Duy     | Dev A | Student CRUD nâng cao, UX polish + toast + loading state      | `feature/student-crud`, `feature/ux-polish`
- Nguyễn Hùng Dũng | Dev B | Bộ lọc & sắp xếp đa điều kiện, Keyboard shortcuts             | `feature/filter-sort`, `feature/keyboard-shortcuts`
- Phùng Văn Hiếu   | Dev C | Import/Export JSON, Accessibility pass                        | `feature/import-export`, `feature/a11y-pass`        |
- Nguyễn Tấn Phát  | Dev D | Bulk actions (chọn nhiều sinh viên), Client-side smoke test   | `feature/bulk-actions`, `feature/smoke-test`        |


## 2) Danh sách MR

MR8 chức năng CRUD
MR9 chức năng filter-sort

## 3) Minh chứng use case

### Use case A - Conflict

- Link MR:https://gitlab.com/22th_n1_29-30_ccmtptpm/2280600399_nguyenhungdung/-/merge_requests/9
- Ảnh conflict:![alt text](image.png)
- Commit resolve:fix: resolve theme conflict after rebase with develop
- Kết quả test:code chạy ổn không có bug và đã giải quyết conflict

### Use case B - release

- Link MR:https://gitlab.com/22th_n1_29-30_ccmtptpm/2280600399_nguyenhungdung/-/merge_requests/13
- Tag:v1.1.0
- Back-merge:main -> develop


### Use case C - hotfix
- link MR: 
- tag :v1.1.1
- impact: sữa lỗi UI nặng của code khiến cho 2 nút hành động nằm ở nhầm cột
## 4) Bài học rút ra

- ...