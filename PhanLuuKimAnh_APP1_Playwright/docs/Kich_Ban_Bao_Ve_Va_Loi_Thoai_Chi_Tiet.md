# 🎤 CẨM NANG XEM LẠI BÀI LÀM, MỞ DEMO & LỜI THOẠI BẢO VỆ (BỘ 12 TEST CASES CHUẨN)

Bộ dự án đã được tinh gọn tối ưu xuống **đúng 12 Test Cases trọng tâm trong 5 file**, cực kỳ dễ nhớ, chạy siêu nhanh (~45 giây) và vẫn đảm bảo **tuyệt đối 100% mọi yêu cầu kỹ thuật + điểm cộng Bonus của CyberSoft**.

---

## 1. BẢNG TÓM TẮT 12 TEST CASES (HỌC THUỘC TRONG 3 PHÚT)

| STT | File trong `tests/` | Mã TC | Luồng kiểm thử | Kỹ thuật chứng minh | Kết quả |
| :-: | :--- | :---: | :--- | :--- | :---: |
| 1 | `01_home_quick_booking.spec.js` | `HDR-01` | Giao diện Trang chủ, Header, Phim & Cụm Rạp | Smoke Test / UI | ✅ PASS |
| 2 | `01_home_quick_booking.spec.js` | `QBK-01` | Đặt vé nhanh: Chọn Phim → Rạp → Giờ → Mua vé ngay | Happy Path + Auto-waiting `toPass()` | ✅ PASS |
| 3 | `02_register.spec.js` | `REG-01` | Đăng ký tài khoản mới hợp lệ | Happy Path + Dynamic User | ✅ PASS |
| 4 | `02_register.spec.js` | `REG-02` | Đăng ký bỏ trống các trường bắt buộc | Client Validation + **JSON DDT** | ✅ PASS |
| 5 | `02_register.spec.js` | `REG-03` | Đăng ký nhập Email sai định dạng thiếu `@` | Format Validation + **JSON DDT** | ❌ FAIL (`CYB-6`) |
| 6 | `02_register.spec.js` | `REG-04` | Đăng ký bằng Email đã tồn tại | Server Validation (Trùng dữ liệu) | ✅ PASS |
| 7 | `03_login_logout.spec.js` | `LOG-01` | Đăng nhập hợp lệ & Đăng xuất trên Header | Smoke / Happy Path | ✅ PASS |
| 8 | `03_login_logout.spec.js` | `LOG-02` | Đăng nhập bỏ trống Tài khoản & Mật khẩu | Client Validation + **CSV DDT** | ✅ PASS |
| 9 | `03_login_logout.spec.js` | `LOG-03` | Đăng nhập đúng Tài khoản nhưng sai Mật khẩu | Server Validation + **CSV DDT** | ✅ PASS |
| 10 | `04_booking_seatmap.spec.js` | `BKG-01` | Chọn ghế trống trên Sơ đồ ghế & Đặt vé thành công | Smoke / Happy Path | ✅ PASS |
| 11 | `04_booking_seatmap.spec.js` | `BKG-02` | Chọn quá giới hạn tối đa 10 ghế (chọn 11 ghế) | Boundary Validation | ❌ FAIL (`CYB-5`) |
| 12 | `05_account_profile.spec.js` | `ACC-01` | Xem hồ sơ (khóa sửa ID) & Cập nhật thông tin cá nhân | Happy Path & Bảo vệ trường ID | ✅ PASS |

---

## 2. CHUẨN BỊ MÀN HÌNH TRƯỚC GIỜ BẢO VỆ 10 PHÚT

1. **Trên Chrome / PowerPoint mở sẵn 4 Tab:**
   - **Tab 1:** Bộ 10 Slide thuyết trình (`docs/Slide_Bao_Ve_Do_An_APP1.pptx` — bao gồm Kiến trúc POM 4 tầng, Cây thư mục, Code minh họa, Ảnh HTML Report & Winston Log, 2 Bug tự động và Tổng hợp 18 Bug QA).
   - **Tab 2:** Google Sheets Test Cases (upload từ `docs/CyberSoft_APP1_TestCases_Automation.xlsx` — gồm đúng **12 Test Cases chia 5 Feature Sheets**) kèm Bug Report (`docs/CyberSoft_APP1_Bug_Report.xlsx` — **18 Bugs**).
   - **Tab 3:** GitHub Public Repo (hiển thị `README.md`).
   - **Tab 4:** Báo cáo HTML Report (`npm run report:html` — hiển thị đúng **12 tests: 10 Passed, 2 Failed**).
2. **Trên VS Code mở sẵn thư mục repo `cybersoft-app1-playwright-capstone/`:**
   - Ghim sẵn: `playwright.config.js`, `pages/BasePage.js`, `fixtures/baseTest.js`, `tests/02_register.spec.js`, `tests/03_login_logout.spec.js`.
   - Mở sẵn Terminal tại thư mục gốc của repo.

---

## 3. LỜI THOẠI BẢO VỆ CHI TIẾT ("TAY BẤM GÌ — MIỆNG NÓI GÌ")

### Bước 1: Giới thiệu Google Sheets & GitHub (1 phút)
- **Mở Tab Google Sheets & GitHub:**
  > *"Em chào thầy/cô ạ. Em xin trình bày đồ án cuối khóa Automation Testing trên hệ thống **APP 1 — Website Đặt Vé Xem Phim** bằng **Playwright và JavaScript**.*
  > *Trên Google Sheets, em đã chọn lọc và chuẩn hóa **12 Test Cases trọng tâm nhất** chia vào **5 Sheet chức năng độc lập** (Trang chủ & Đặt vé nhanh, Đăng ký, Đăng nhập & Đăng xuất, Sơ đồ ghế & Đặt vé, và Quản lý tài khoản), đảm bảo phủ trọn vẹn từ **Smoke Test, Happy Path luồng chính đến Client-side và Server-side Validation** (bỏ trống, sai định dạng, trùng dữ liệu và giá trị biên). Kế bên là **GitHub Public Repo** chứa toàn bộ mã nguồn và `README.md` hướng dẫn chi tiết ạ."*

### Bước 2: Mở VS Code giải thích Kiến trúc Framework (1.5 phút)
- **Mở VS Code chỉ vào `pages/BasePage.js`, `fixtures/baseTest.js`, `.env`, `data/`:**
  > *"Về kỹ thuật, em tuân thủ đầy đủ 4 yêu cầu cốt lõi và 2 yêu cầu nâng cao của đồ án:*
  > *1. **Kiến trúc POM:** Tách biệt rõ `pages/` (gồm `BasePage` và các Page Objects), `fixtures/baseTest.js` (quản lý Hooks Setup/Teardown) và `tests/` (chứa 5 file kịch bản kiểm thử).*
  > *2. **Waits & Locators:** Tuyệt đối **0% hard-sleep** và **0% XPath tuyệt đối**, dùng 100% Auto-waiting của Playwright và bộ định danh `getByRole`, `name` bền vững.*
  > *3. **Config & Data-Driven Testing:** Tách biến môi trường ra file `.env`; đọc dữ liệu test từ file **JSON** (`registerData.json`) cho Đăng ký và từ file **CSV** (`loginData.csv`) cho Đăng nhập, kết hợp hàm sinh tài khoản động theo timestamp.*
  > *4. **Logs, Report & Bonus:** Ghi log từng bước bằng **Winston**, tích hợp **HTML Report & Allure Report** tự động chụp **Full-page Screenshot** khi Fail, bật chạy song song **Parallel Execution** và tích hợp **CI/CD GitHub Actions** ạ."*

### Bước 3: Gõ lệnh chạy Live Demo toàn bộ 12 Test Cases (1 phút)
- **Vì bộ test đã tinh gọn còn đúng 12 kịch bản chạy song song rất nhanh (~45 giây), bạn có thể chạy luôn CẢ BỘ 12 TEST trước mặt thầy cô!**
- Tại Terminal gõ:
  ```powershell
  npm run test:headed
  ```
  *(Hoặc chạy ẩn cực nhanh: `npm test`)*
- **Miệng nói khi trình duyệt chạy:**
  > *"Bây giờ em chạy trực tiếp toàn bộ 12 kịch bản với 3 workers song song ở chế độ mở trình duyệt ạ. Thầy/cô có thể thấy hệ thống tự động thực thi đầy đủ các luồng từ Đặt vé nhanh, Đăng ký, Đăng nhập/Đăng xuất, Chọn ghế Đặt vé đến Cập nhật tài khoản, đồng thời Winston Logger đang ghi log từng thao tác dưới Terminal ạ."*

### Bước 4: Mở HTML Report giải thích 10 PASS & 2 FAIL có Screenshot lỗi (1 phút)
- **Mở Tab HTML Report (`npm run report:html`), click mở case đỏ `REG-03` và `BKG-02`:**
  > *"Kết quả chạy 12 kịch bản đạt **10 PASS** và **2 FAIL** — 2 kịch bản Fail này chính là **2 Bug thực tế của web APP 1** mà Automation của em tự động phát hiện, khớp với bug trên Jira:*
  > *- Một là `REG-03` (`CYB-6`): Nhập Email thiếu ký tự `@` nhưng hệ thống vẫn cho phép tạo tài khoản thành công (như thấy rõ ngay trên **Screenshot tự động đính kèm** trong báo cáo).*
  > *- Hai là `BKG-02` (`CYB-5`): Chọn đến ghế thứ 11 liên tiếp trên sơ đồ ghế nhưng hệ thống không hiển thị cảnh báo giới hạn tối đa 10 vé.*
  > *Trong báo cáo của cả 2 case Fail đều tự động đính kèm đầy đủ **Full-page Screenshot, Video và Trace** để truy vết lỗi. Em xin kết thúc phần trình bày, mong nhận được góp ý từ thầy/cô ạ!"*

---

## 4. CÂU HỎI PHẢN BIỆN VỀ CÁC ĐIỂM KỸ THUẬT ĐÃ HOÀN THIỆN

### Câu 1: "Suất chiếu demo bị đặt hết ghế dần thì test Đặt vé có bị hỏng không?"
> *"Dạ không ạ. Em không click cứng vào suất chiếu đầu tiên mà viết hàm `openShowtimeWithMinSeats()` trong `pages/CinemaClusterPage.js`: framework thu thập danh sách suất chiếu, lần lượt mở từng suất và đếm ghế trống, chỉ dừng lại ở suất còn đủ số ghế yêu cầu. `BKG-01` cần tối thiểu 2 ghế, còn `BKG-02` cần tối thiểu 12 ghế để chắc chắn chọn được đúng 11 ghế. Nếu không suất nào đủ ghế, framework báo lỗi rõ ràng chứ không âm thầm chọn thiếu ghế, nên kết luận bug `CYB-5` luôn đúng bản chất ạ."*

### Câu 2: "Tài khoản và mật khẩu test em để ở đâu? Có gán cứng trong code không?"
> *"Dạ không gán cứng ạ. Mật khẩu nằm trong biến `TEST_PASSWORD` của file `.env` (file này không đẩy lên GitHub), còn trên CI thì khai báo bằng Secret. Nếu thiếu biến bắt buộc, `config/env.config.js` sẽ dừng ngay và báo rõ thiếu biến nào. Tài khoản test được sinh mới mỗi lần chạy và tạo qua Page Object `RegisterPage` trong `fixtures/userSetup.js`, nên file test không còn URL cứng hay locator thô nào ạ."*

### Câu 3: "Muốn chạy trên Firefox thì làm sao?"
> *"Dạ chỉ cần đổi `BROWSER=firefox` trong `.env` (hoặc `BROWSER=chromium,firefox` để chạy cả hai), cài trình duyệt bằng `npx playwright install firefox` rồi chạy `npm test`. `playwright.config.js` đọc biến này để tạo project tương ứng, không cần sửa code ạ."*
