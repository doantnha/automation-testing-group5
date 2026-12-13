# automation-testing-group5
Automation Testing Project - Group Assignment (CyberSoft Academy)

## Danh sách Thành viên & Thư mục Mã nguồn

| STT | Thành viên | Hệ thống (APP) | Công cụ / Framework | Thư mục mã nguồn |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Phan Lưu Kim Anh** | APP 1 — Đặt vé xem phim (`https://demo1.cybersoft.edu.vn/`) | Playwright + JavaScript (POM, DDT, Winston, HTML/Allure Report, CI/CD) | [`PhanLuuKimAnh_APP1_Playwright/`](./PhanLuuKimAnh_APP1_Playwright) |

*(Các thành viên khác thêm thư mục riêng theo tên mình và bổ sung dòng thông tin vào bảng trên.)*

---

## Hướng dẫn chạy nhanh (APP 1 — Phan Lưu Kim Anh)
```bash
cd PhanLuuKimAnh_APP1_Playwright
npm install
npx playwright install chromium
cp .env.example .env
# Điền TEST_PASSWORD trong file .env
npm test
npm run report:html
```
Chi tiết xem tại [`PhanLuuKimAnh_APP1_Playwright/README.md`](./PhanLuuKimAnh_APP1_Playwright/README.md).
