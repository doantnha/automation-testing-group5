# 🎤 NỘI DUNG SLIDE THUYẾT TRÌNH & KỊCH BẢN DEMO BẢO VỆ ĐỒ ÁN CUỐI KHÓA
**Đề tài:** Xây dựng Automation Testing Framework cho Hệ thống Đặt Vé Xem Phim CyberSoft (APP 1)  
**Công nghệ:** Playwright + JavaScript | Page Object Model (POM) | Data-Driven Testing | Winston Logger | HTML & Allure Report | CI/CD

---

## Slide 1: Trang Bìa (Title Slide)
- **Tiêu đề chính:** ĐỒ ÁN CUỐI KHÓA KIỂM THỬ PHẦN MỀM (TESTING CAPSTONE PROJECT)
- **Đề tài:** Xây dựng Automation Testing Framework với Playwright & JavaScript trên Hệ thống Đặt Vé Xem Phim (APP 1)
- **Hệ thống kiểm thử (SUT):** `https://demo1.cybersoft.edu.vn/`
- **Thực hiện bởi:** [Họ và Tên của bạn]

---

## Slide 2: Phạm Vi & Độ Bao Phủ Kiểm Thử (12 Core Test Cases)
- **Chiến lược lựa chọn kịch bản:** Tinh lọc **12 Test Cases trọng tâm nhất** chia vào **5 phân hệ độc lập**, bao phủ trọn vẹn toàn bộ luồng nghiệp vụ cốt lõi của ứng dụng đặt vé xem phim:
  1. **Trang chủ & Đặt vé nhanh (`2 TC`):** Kiểm tra Smoke UI (Header, Phim, Cụm Rạp) & luồng chọn `Phim -> Rạp -> Ngày giờ -> MUA VÉ NGAY`.
  2. **Đăng ký tài khoản (`4 TC`):** Đăng ký mới thành công, bỏ trống bắt buộc (**JSON DDT**), sai định dạng Email (**JSON DDT**), và trùng Email trên Server.
  3. **Đăng nhập & Đăng xuất (`3 TC`):** Đăng nhập hợp lệ + Đăng xuất, bỏ trống trường (**CSV DDT**), và sai mật khẩu (**CSV DDT**).
  4. **Sơ đồ ghế & Đặt vé (`2 TC`):** Chọn ghế trống + Đặt vé thành công, và kiểm tra biên tối đa 10 ghế/giao dịch.
  5. **Hồ sơ Tài khoản (`1 TC`):** Kiểm tra khóa sửa ID Tài khoản, Lịch sử đặt vé & Cập nhật thông tin cá nhân thành công.

---

## Slide 3: Kiến Trúc Automation Framework (Architecture)
- **Mô hình:** **Page Object Model (POM)** + **Playwright Custom Fixtures** + **Data-Driven Testing (DDT)**.
- **4 Tầng độc lập:**
  1. **Config & Data Layer (`.env`, `config/`, `data/`):** Tách biệt cấu hình môi trường và dữ liệu kiểm thử ngoài (`JSON`, `CSV`).
  2. **Core & Hooks Layer (`pages/BasePage.js`, `fixtures/baseTest.js`, `utils/`):** Quản lý vòng đời Browser, Setup/Teardown Hooks, Winston Logger & Auto Screenshot khi Fail.
  3. **Page Objects Layer (`pages/*.js`):** Đóng gói Locators bền vững (`getByRole`, `name`, CSS tối ưu) và các hàm Actions.
  4. **Test Suites & Reporting Layer (`tests/*.spec.js`):** Chứa kịch bản kiểm thử, Assertions và xuất HTML/Allure Report.

---

## Slide 4: Các Kỹ Thuật Cốt Lõi Đã Áp Dụng
1. **Đồng bộ hóa chuẩn (Zero Flaky Tests):**
   - **0% Hard-sleep** (`waitForTimeout`) & **0% XPath tuyệt đối**.
   - Dùng 100% **Auto-waiting** và **Web-First Assertions** của Playwright.
2. **Data-Driven Testing (DDT) & Sinh dữ liệu động:**
   - Đọc dữ liệu từ **JSON** (`registerData.json`) và **CSV** (`loginData.csv`).
   - Hàm `generateUniqueUser()` tự sinh tài khoản sạch mỗi lần chạy, không hardcode tài khoản và không bao giờ đụng dữ liệu cũ.
3. **Logging, Reporting & Bonus:**
   - Ghi log chi tiết từng bước qua **Winston** (`logs/`).
   - Tự động đính kèm **Full-page Screenshot + Video + Trace** vào **HTML Report & Allure Report** khi test Fail.
   - ⚡ **Parallel Execution** (3 workers chạy xong toàn bộ 12 kịch bản trong ~45 giây) + 🔄 **CI/CD GitHub Actions & GitLab CI**.

---

## Slide 5: Kết Quả Thực Thi & Phát Hiện Lỗi Thực Tế
- **Tổng số kịch bản thực thi:** **12 Test Cases** | **Thời gian chạy song song:** ~45 giây.
- **Kết quả:** **10 PASS (83.3%)** ✅ | **2 FAIL (16.7% — Bắt đúng 2 Bug thực tế của hệ thống)** 📸:
  - **`REG-03`** *(Jira `CYB-6`)*: Nhập Email thiếu ký tự `@` nhưng hệ thống vẫn cho phép tạo tài khoản thành công.
  - **`BKG-02`** *(Jira `CYB-5`)*: Chọn liên tiếp ghế thứ 11 trên Sơ đồ ghế nhưng hệ thống không cảnh báo giới hạn tối đa 10 vé.

---

## Slide 6: Live Demo Trước Hội Đồng
1. Mở cấu trúc dự án trên VS Code (`config`, `data`, `pages`, `fixtures`, `tests`).
2. Chạy trực tiếp toàn bộ 12 kịch bản mở trình duyệt: `npm run test:headed` (hoặc chạy song song nhanh: `npm test`).
3. Mở **HTML Report** (`npm run report:html`) trình diễn 10 case PASS và bấm vào 2 case FAIL để xem **Screenshot & Video lỗi** tự động đính kèm.
