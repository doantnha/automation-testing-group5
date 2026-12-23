# 🎤 NỘI DUNG BỘ 10 SLIDE THUYẾT TRÌNH & KỊCH BẢN DEMO BẢO VỆ ĐỒ ÁN CUỐI KHÓA
**Đề tài:** Xây dựng Automation Testing Framework cho Hệ thống Đặt Vé Xem Phim CyberSoft (APP 1)  
**Công nghệ:** Playwright v1.65 + JavaScript | Page Object Model (POM) | Data-Driven Testing | Winston Logger | HTML & Allure Report | CI/CD

---

## Slide 1: Trang Bìa Hiện Đại (Dark Navy / Tech Theme)
- **Tiêu đề chính:** ĐỒ ÁN CUỐI KHÓA • TESTING CAPSTONE PROJECT
- **Đề tài:** Xây Dựng Automation Testing Framework Cho Hệ Thống Đặt Vé Xem Phim (APP 1)
- **Tech Stack Badges:** `Playwright v1.65` • `JavaScript (Node.js)` • `POM + Custom Fixtures` • `DDT (JSON & CSV)` • `Winston Logger` • `HTML & Allure Report` • `GitHub Actions & GitLab CI` • `Parallel (3 Workers)`
- **Hệ thống kiểm thử (SUT):** `https://demo1.cybersoft.edu.vn/`
- **Học viên thực hiện:** Phan Lưu Kim Anh — CyberSoft Academy
- **Hồ sơ bàn giao:** GitHub Repo (`github.com/phanluukimanh/cybersoft-app1-playwright`), Bộ 12 Test Cases chuẩn hóa (`5 Feature Sheets`), Báo cáo rà soát 18 Bug thực tế.

---

## Slide 2: Tổng Quan SUT & Chiến Lược Bao Phủ 12 Test Cases
- **Bảng phân bổ 5 phân hệ nghiệp vụ cốt lõi (`12 Core Test Cases`):**
  1. **Trang chủ & Đặt vé nhanh (`2 TC` — `HDR-01`, `QBK-01`):** Smoke UI (Header 4 menu, Phim, Cụm Rạp) & luồng `Phim -> Rạp -> Ngày giờ -> MUA VÉ NGAY`.
  2. **Đăng ký tài khoản (`4 TC` — `REG-01` → `REG-04`):** Đăng ký động, bỏ trống bắt buộc (**JSON DDT**), sai định dạng Email (**JSON DDT** — bắt `CYB-6`), và trùng Email trên Server.
  3. **Đăng nhập & Đăng xuất (`3 TC` — `LOG-01` → `LOG-03`):** Đăng nhập hợp lệ + Đăng xuất, bỏ trống trường (**CSV DDT**), và sai mật khẩu Server (**CSV DDT**).
  4. **Sơ đồ ghế & Đặt vé (`2 TC` — `BKG-01`, `BKG-02`):** Chọn ghế trống + Đặt vé E2E, và kiểm tra biên tối đa 10 ghế/lần đặt (bắt `CYB-5`).
  5. **Quản lý tài khoản (`1 TC` — `ACC-01`):** Xem hồ sơ, khóa sửa ID Tài khoản & Cập nhật thông tin cá nhân thành công.
- **Tỷ lệ loại kiểm thử:** Smoke UI & Happy Path E2E (`50%` — 6 TC) • Client & Format Validation (`25%` — 3 TC) • Server & Boundary Validation (`25%` — 3 TC).
- **Quy trình chuẩn hóa Manual → Automation:** Tách 5 Feature Sheets độc lập (cột chuẩn Tiếng Anh) → Sắp xếp `UI → Happy → Negative` → Ánh xạ 1–1 giữa Excel ↔ Spec ↔ Jira.

---

## Slide 3: Kiến Trúc POM 4 Tầng & Cấu Trúc Thư Mục Dự Án
- **Cột trái — Cây thư mục chuẩn (`cybersoft-app1-playwright-capstone/`):** Phân tách rõ `.github/workflows/`, `config/`, `data/`, `fixtures/`, `pages/`, `tests/`, `utils/`, `docs/` và `logs/`.
- **Cột phải — Sơ đồ luồng tương tác 4 tầng:**
  1. **Tầng 1 — Config & External Test Data:** `.env`, `config/env.config.js`, `data/*.json`, `data/*.csv`, `utils/dataReader.js`.
  2. **Tầng 2 — Test Suites & Web-First Assertions:** `tests/01..05_*.spec.js` (12 kịch bản kiểm thử, **0% CSS/XPath thô**).
  3. **Tầng 3 — Custom Fixtures, Hooks & Logging:** `fixtures/baseTest.js` (DI, Auto FullPage Screenshot), `fixtures/userSetup.js` (`beforeAll`), `utils/logger.js` (Winston).
  4. **Tầng 4 — Page Object Model → Multi-Browser SUT:** `pages/BasePage.js` + 9 Page Objects tương tác trực tiếp Chromium / Firefox / WebKit.

---

## Slide 4: Điểm Nhấn Kỹ Thuật 1 — Đồng Bộ Hóa & Chống Flaky Test
- **Chỉ số Clean Code:** **0% Hard-sleep** (`waitForTimeout`) • **0% XPath tuyệt đối** • **100% Web-First Assertions & State Wait** • **0 Flaky Tests**.
- **Minh họa Code 1 (`01_home_quick_booking.spec.js` & `BasePage.js`):**
  - Dùng `expect(async () => ...).toPass({ timeout: EnvConfig.timeouts.expect })` chờ API nạp chuỗi dropdown phụ thuộc.
  - Hàm `isVisibleWithin()` dùng `waitFor({ state: 'visible', timeout })` tránh bẫy kiểm tra tức thời của `locator.isVisible()`.
- **Minh họa Code 2 (`pages/CinemaClusterPage.js`):**
  - Thuật toán `openShowtimeWithMinSeats(bookingPage, minSeats)` tự động quét và chọn suất chiếu còn đủ ghế trống (`≥ 2` ghế cho `BKG-01`, `≥ 12` ghế cho `BKG-02`), chống hỏng test khi dữ liệu môi trường demo bị đặt cạn ghế.

---

## Slide 5: Điểm Nhấn Kỹ Thuật 2 — Bảo Mật Config (`.env`) & Data-Driven Testing
- **Quản lý cấu hình bảo mật (`config/env.config.js`):** Hàm `requireEnv('TEST_PASSWORD')` dừng sớm và báo lỗi rõ nếu thiếu biến bắt buộc, đảm bảo **0% mật khẩu hay URL gán cứng** trong mã nguồn.
- **Cô lập dữ liệu chạy song song (`fixtures/userSetup.js`):** `createRegisteredUser(browser, prefix)` tạo tài khoản sạch riêng biệt cho từng bộ test ở `beforeAll`.
- **DDT hai chiều (Input + Expected Output):**
  - **JSON DDT (`data/registerData.json` → `02_register.spec.js`):** Đối chiếu trực tiếp `item.expectedErrorKeyword` bằng `.toContainText(...)`.
  - **CSV DDT (`data/loginData.csv` → `03_login_logout.spec.js`):** Tự động thay `USE_DYNAMIC_USER` bằng tài khoản động và kiểm chứng `row.expectedMessage`.

---

## Slide 6: Hệ Thống Logging, Reporting & Điểm Cộng Bonus (Parallel + CI/CD)
- **Winston Logger (`utils/logger.js` + `BasePage.fillInput`):** Ghi log chi tiết `[STEP]`, `[ACTION]`, `[ASSERT]`, `[PASS/FAIL]` ra Console và file `logs/`, tự động che mật khẩu thành `"********"`.
- **Playwright HTML Report & Allure Report:** Hiển thị trực quan `All 12 | Passed 10 | Failed 2 | Flaky 0`, tự động đính kèm **Full-page Screenshot, Video và Trace** khi Fail.
- **Bonus — Parallel Execution & 7-Step CI/CD Pipeline (`.github/workflows/playwright-ci.yml` & `.gitlab-ci.yml`):** `Checkout` → `Verify Secret` → `Node.js LTS` → `npm ci` → `Install Chromium` → `Parallel Run (3 workers)` → `Upload Artifacts`.

---

## Slide 7: Kết Quả Thực Thi & Phân Tích 2 Bug Thực Tế Bắt Tự Động
- **Tổng kết thực thi:** **12 Test Cases** | **10 PASS (83.3% — 0 Flaky)** ✅ | **2 FAIL (16.7% — Bắt đúng 2 Bug Jira thật)** 📸:
  1. **`REG-03` (Jira `CYB-6`):** Nhập Email thiếu ký tự `@` (`email.sai.dinh.dang.khong.a.cong...`) không báo lỗi định dạng dưới ô Email và vẫn cho tạo tài khoản *(kèm ảnh chụp lỗi tự động)*.
  2. **`BKG-02` (Jira `CYB-5`):** Chọn liên tiếp ghế thứ 11 trên Sơ đồ ghế (11 ghế xanh — tổng tiền `855000VND`) nhưng hệ thống không hiển thị cảnh báo giới hạn tối đa 10 vé *(kèm ảnh chụp lỗi tự động khớp đúng 11 ghế)*.

---

## Slide 8: Mở Rộng Giá Trị QA — Tổng Hợp 18 Bug Thực Tế Phát Hiện Trên APP 1
- **Phân bố mức độ nghiêm trọng (`docs/CyberSoft_APP1_Bug_Report.xlsx`):** **1 Critical (5.6%)** • **6 High (33.3%)** • **8 Medium (44.4%)** • **3 Low (16.7%)**.
- **Các lỗi nghiệp vụ & kỹ thuật trọng điểm:**
  - **`BUG-01` [Critical]:** Mất trắng toàn bộ form Hồ sơ `/account` khi Họ tên có khoảng trắng (do API `TimKiemNguoiDung` trả về mảng rỗng `[]`).
  - **`BUG-02` & `BUG-06` [High]:** Dropdown `"Mã Loại Người Dùng"` không khóa quyền Khách hàng (báo cập nhật `"Quản Trị"` thành công giả); form `/sign-up` thiếu trường Số điện thoại gây lệch với `/account` (`CYB-15/16/17`).
  - **`BUG-08` & `BUG-12` [Medium]:** Thiếu Route Guard ở `/purchase/:id` và `/sign-in`; vỡ bố cục tràn ngang `457px > 375px` trên màn hình Mobile và 16 lỗi ảnh hỏng `s3img.vcdn.vn` (`CYB-8/14`).

---

## Slide 9: Lộ Trình Live Demo 4 Bước Trước Hội Đồng
1. **Bước 01 — Đối chiếu Hồ sơ & Test Cases:** Mở Google Sheets (`12 Core TCs • 5 Feature Sheets`), Báo cáo 18 Bugs & GitHub Public Repo.
2. **Bước 02 — Trình diễn Kiến trúc POM:** Mở VS Code đối chiếu 4 tầng `config/`, `data/`, `fixtures/`, `pages/`, `tests/`.
3. **Bước 03 — Chạy Live 12 Test Cases:** Thực thi `npm run test:headed` (hoặc `npm test`) với 3 workers song song & xem Winston log trực tiếp.
4. **Bước 04 — Phân tích HTML & Allure Report:** Mở `npm run report:html`, kiểm tra `10 PASS / 2 FAIL` cùng Screenshot, Video & Trace của `REG-03` và `BKG-02`.

---

## Slide 10: Tổng Kết & Cảm Ơn Hội Đồng (Q&A)
- **4 giá trị cốt lõi đạt được:** `POM 4 Tầng Chuẩn Mực` • `Zero Flaky (0% Hard-sleep & Hardcode)` • `10 PASS / 2 Real Jira Bugs` • `18 Bugs QA Audit + CI/CD`.
- Lời cảm ơn và phần hỏi đáp phản biện cùng Hội đồng.
