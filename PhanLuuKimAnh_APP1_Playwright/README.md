# 🎬 CyberSoft Testing Capstone Project — APP 1 (Movie Booking Automation)

Dự án **Automation Testing Framework** cuối khóa xây dựng bằng **Playwright + JavaScript** cho hệ thống đặt vé xem phim trực tuyến **CyberSoft Movie Booking (APP 1)** (`https://demo1.cybersoft.edu.vn/`).

## 🔗 Hồ Sơ Bàn Giao & Liên Kết Nhanh

| Hạng mục nộp bài | Liên kết trực tiếp | Ghi chú |
| :--- | :--- | :--- |
| **1. GitHub Public Repository** | [`github.com/phanluukimanh/cybersoft-app1-playwright`](https://github.com/phanluukimanh/cybersoft-app1-playwright) | Mã nguồn sạch chuẩn POM 4 tầng + CI/CD |
| **2. Bộ 12 Test Cases chuẩn hóa** | [`docs/CyberSoft_APP1_TestCases_Automation.xlsx`](docs/CyberSoft_APP1_TestCases_Automation.xlsx) | 5 Feature Sheets độc lập (`UI → Happy → Negative`) |
| **3. Slide Bảo Vệ Đồ Án (10 Slides)** | [`docs/Slide_Bao_Ve_Do_An_APP1.pptx`](docs/Slide_Bao_Ve_Do_An_APP1.pptx) | Tỷ lệ 16:9 kèm sơ đồ POM, Code, HTML Report & Ảnh Bug |
| **4. Báo Cáo Rà Soát 18 Bug Thực Tế** | [`docs/CyberSoft_APP1_Bug_Report.xlsx`](docs/CyberSoft_APP1_Bug_Report.xlsx) | 1 Critical, 6 High, 8 Medium, 3 Low + [`docs/bug-screenshots/`](docs/bug-screenshots/) |

---

## 📌 1. Điểm Nổi Bật Của Kiến Trúc Framework

| Hạng mục kỹ thuật | Triển khai thực tế trong dự án |
| :--- | :--- |
| **Page Object Model (POM)** | Phân tách rành mạch 3 tầng: `pages/` (Locators & Page Actions), `fixtures/` (Setup/Teardown & Lifecycle), `tests/` (Test Scripts & Assertions). |
| **BasePage & BaseTest** | `pages/BasePage.js` đóng gói mọi thao tác chuẩn hóa kèm log; `fixtures/baseTest.js` quản lý vòng đời Browser/Page, Hooks và đính kèm Screenshot lỗi tự động. |
| **Đồng bộ hóa (Waits) & Locators** | Sử dụng **100% cơ chế Auto-waiting & Web-First Assertions** của Playwright. **Tuyệt đối không dùng hard-sleep** (`waitForTimeout`) và **không dùng XPath tuyệt đối**. Ưu tiên `getByRole`, `name`, `id`, CSS Selector tối ưu. |
| **Quản lý Config & Môi trường** | Tách biệt hoàn toàn `BASE_URL`, `BROWSER`, `HEADLESS`, `WORKERS`, `TIMEOUTS` và `TEST_PASSWORD` qua `.env` + `config/env.config.js`. **Không có tài khoản/mật khẩu gán cứng** trong mã nguồn: thiếu biến bắt buộc framework sẽ dừng và báo rõ. Đổi `BROWSER=firefox` (hoặc `chromium,firefox`) là đổi trình duyệt chạy test. |
| **Data-Driven Testing (DDT)** | Đọc dữ liệu kiểm thử từ bên ngoài qua `utils/dataReader.js` (**JSON**, **CSV**, **Excel**). Tài khoản kiểm thử được sinh động mỗi lần chạy và tạo qua Page Object trong `fixtures/userSetup.js`. |
| **Logging chi tiết (Winston)** | Ghi nhận chi tiết từng bước `[START TEST]`, `[STEP]`, `[ACTION]`, `[ASSERT]`, `[PASS]`, `[FAIL]` ra cả Console lẫn file `logs/automation-YYYY-MM-DD.log` & `logs/error.log`. |
| **Reporting & Failure Screenshot** | Tích hợp song song **Playwright HTML Report** và **Allure Report**. Tự động chụp **Full-page Screenshot**, ghi **Video** và **Trace** đính kèm ngay vào Report khi Test bị Fail. |
| **Parallel Execution & CI/CD (Bonus)** | Thực thi chạy song song đa luồng (`fullyParallel: true`) và cấu hình sẵn pipeline tự động hóa cho cả **GitHub Actions** (`.github/workflows/playwright-ci.yml`) và **GitLab CI** (`.gitlab-ci.yml`). |

---

## 🎯 2. Phạm Vi 12 Kịch Bản Kiểm Thử Cốt Lõi (Coverage)

Bộ **12 Test Cases trọng tâm** bao phủ đầy đủ các luồng chức năng cốt lõi của ứng dụng đặt vé xem phim cùng toàn bộ tiêu chí kiểm thử (*Smoke Test, Happy Path, Client-side & Server-side Validation: bỏ trống, sai định dạng, trùng dữ liệu, biên*):

| File kịch bản | Mã TC | Loại kiểm thử | Nội dung kiểm thử |
| :--- | :---: | :--- | :--- |
| `01_home_quick_booking.spec.js` | `HDR-01` | Smoke / UI | Giao diện Trang chủ, Header, Danh sách Phim & Hệ thống Cụm Rạp |
| `01_home_quick_booking.spec.js` | `QBK-01` | Happy Path | Đặt vé nhanh theo chuỗi phụ thuộc `Phim -> Rạp -> Ngày giờ -> MUA VÉ NGAY` |
| `02_register.spec.js` | `REG-01` | Happy Path | Đăng ký tài khoản mới thành công với dữ liệu hợp lệ động |
| `02_register.spec.js` | `REG-02` | Client Validation (JSON DDT) | Báo lỗi bắt buộc nhập khi bỏ trống các trường trên form Đăng ký |
| `02_register.spec.js` | `REG-03` | Format Validation (JSON DDT) | Báo lỗi khi nhập Email sai định dạng thiếu `@` *(Bắt Bug thực tế `CYB-6`)* |
| `02_register.spec.js` | `REG-04` | Server Validation (Duplicate) | Báo lỗi `"Email đã tồn tại!"` khi đăng ký trùng Email trong hệ thống |
| `03_login_logout.spec.js` | `LOG-01` | Smoke / Happy Path | Đăng nhập thành công tài khoản hợp lệ và Đăng xuất về trạng thái Khách |
| `03_login_logout.spec.js` | `LOG-02` | Client Validation (CSV DDT) | Báo lỗi bắt buộc nhập khi bỏ trống Tài khoản & Mật khẩu Đăng nhập |
| `03_login_logout.spec.js` | `LOG-03` | Server Validation (CSV DDT) | Báo lỗi xác thực khi nhập đúng Tài khoản nhưng sai Mật khẩu |
| `04_booking_seatmap.spec.js` | `BKG-01` | Smoke / Happy Path | Tự tìm suất chiếu còn ghế, chọn ghế trống, cập nhật thông tin vé và Đặt vé thành công |
| `04_booking_seatmap.spec.js` | `BKG-02` | Boundary Validation | Mở suất còn ≥ 12 ghế, chọn đúng 11 ghế để kiểm tra giới hạn tối đa 10 vé *(Bắt Bug thực tế `CYB-5`)* |
| `05_account_profile.spec.js` | `ACC-01` | Smoke / Happy Path | Xem hồ sơ (khóa sửa ID Tài khoản), Lịch sử đặt vé & Cập nhật thông tin thành công |

---

## 📂 3. Cấu Trúc Thư Mục Dự Án

```text
cybersoft-app1-playwright-capstone/
├── .github/workflows/
│   └── playwright-ci.yml                  # GitHub Actions CI/CD Pipeline (Bonus)
├── config/
│   └── env.config.js                      # Đọc & quản lý cấu hình môi trường từ .env
├── data/
│   ├── registerData.json                  # Dữ liệu DDT (JSON) cho phân hệ Đăng ký
│   ├── loginData.csv                      # Dữ liệu DDT (CSV) cho phân hệ Đăng nhập
│   └── accountData.json                   # Dữ liệu DDT (JSON) cho phân hệ Tài khoản
├── docs/
│   ├── CyberSoft_APP1_TestCases_Automation.xlsx  # Bộ 12 Test Cases đa Sheet (Upload Google Sheets)
│   ├── Slide_Thuyet_Trinh_Bao_Ve_Do_An.md        # Nội dung Slide bảo vệ đồ án cuối khóa
│   └── Kich_Ban_Bao_Ve_Va_Loi_Thoai_Chi_Tiet.md  # Lời thoại thuyết trình & câu hỏi vấn đáp
├── fixtures/
│   ├── baseTest.js                        # BaseTest Fixture, Hooks Setup/Teardown & Auto Screenshot
│   └── userSetup.js                       # Tạo tài khoản kiểm thử sạch qua RegisterPage (dùng trong beforeAll)
├── logs/                                  # File log chi tiết từng ngày do Winston xuất ra
├── pages/                                 # BasePage & các Page Objects chuẩn POM
├── scripts/
│   ├── generateTestCasesExcel.js          # Script xuất tự động file Excel 12 Test Cases
│   └── generateBugReportExcel.js          # Script xuất tự động file Excel Bug Report
├── tests/
│   ├── 01_home_quick_booking.spec.js      # 2 TC: Trang chủ, Phim, Cụm Rạp & Đặt vé nhanh
│   ├── 02_register.spec.js                # 4 TC: Đăng ký (Happy + JSON DDT + Trùng Email)
│   ├── 03_login_logout.spec.js            # 3 TC: Đăng nhập & Đăng xuất (Happy + CSV DDT)
│   ├── 04_booking_seatmap.spec.js         # 2 TC: Sơ đồ ghế, Đặt vé & Biên số lượng ghế
│   └── 05_account_profile.spec.js         # 1 TC: Quản lý Tài khoản & Cập nhật hồ sơ
├── utils/
│   ├── logger.js                          # Cấu hình Winston Logger
│   └── dataReader.js                      # Bộ đọc dữ liệu ngoài (JSON, CSV, Excel) & tạo user động
├── .env.example                           # File mẫu biến môi trường
├── .gitlab-ci.yml                         # GitLab CI Pipeline (Bonus)
├── package.json                           # Danh sách thư viện và câu lệnh thực thi nhanh
└── playwright.config.js                   # Cấu hình trung tâm của Playwright
```

---

## ⚙️ 4. Hướng Dẫn Cài Đặt & Chạy Kiểm Thử

```bash
# 1. Cài đặt thư viện
npm install

# 2. Cài đặt trình duyệt Chromium
npx playwright install chromium

# 3. Tạo file .env từ file mẫu rồi điền TEST_PASSWORD
cp .env.example .env

# (Tuỳ chọn) Chạy trên Firefox: đổi BROWSER=firefox trong .env và cài trình duyệt
npx playwright install firefox

# 4. Chạy toàn bộ 12 kịch bản song song (Headless)
npm test

# 5. Chạy mở trình duyệt trực quan (Dùng khi Live Demo bảo vệ đồ án)
npm run test:headed

# 6. Mở báo cáo HTML Report (kèm Screenshot, Video & Trace lỗi)
npm run report:html

# 7. Mở báo cáo Allure Report
npm run report:allure
```

---

## 🔄 5. Chạy trên CI/CD (GitHub Actions / GitLab CI)

Framework không chứa mật khẩu trong mã nguồn, vì vậy cần khai báo biến bí mật trước khi pipeline chạy:

- **GitHub Actions:** `Settings` → `Secrets and variables` → `Actions` → `New repository secret` → tên `TEST_PASSWORD`.
- **GitLab CI:** `Settings` → `CI/CD` → `Variables` → thêm `TEST_PASSWORD` (bật *Masked*).

Pipeline tự kiểm tra biến này trước khi chạy, cài Chromium, chạy toàn bộ kịch bản và lưu HTML Report, Allure Results, video/trace và logs làm artifact.

> Lưu ý: 2 kịch bản `REG-03` và `BKG-02` được thiết kế để phát hiện 2 lỗi thật của hệ thống (`CYB-6`, `CYB-5`), nên pipeline sẽ báo đỏ cho tới khi hệ thống APP 1 sửa các lỗi này.
