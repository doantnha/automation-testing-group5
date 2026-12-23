# 📘 HƯỚNG DẪN TỪ A ĐẾN Z: CÀI ĐẶT, TỔ CHỨC CODE & KIỂM SOÁT BỘ 12 TEST CASES (APP 1)

Tài liệu này hướng dẫn chi tiết cách kiểm soát bộ **12 Test Cases trọng tâm** của dự án **Automation Testing (Playwright + JavaScript)** trong thư mục repo `cybersoft-app1-playwright-capstone/`.

---

## 1. MỞ ỨNG DỤNG & CÀI ĐẶT TRONG VS CODE

1. Mở **Visual Studio Code** → **File → Open Folder...** → chọn thư mục repo **`cybersoft-app1-playwright-capstone/`** (thư mục vừa `git clone` về máy).
2. Cài 3 Extension trong VS Code (`Ctrl + Shift + X`):
   - **Playwright Test for VSCode** *(Microsoft)*
   - **Prettier - Code formatter**
   - **DotENV**
3. Mở Terminal (`Ctrl + ~`), nếu chạy trên máy mới thì gõ:
   ```powershell
   npm install
   npx playwright install chromium
   npm install -D allure-commandline
   ```

---

## 2. CẤU TRÚC 4 TẦNG DỄ KIỂM SOÁT

- **Tầng 1 — Cấu hình & Dữ liệu (`.env`, `config/env.config.js`, `data/`):**
  - `.env`: Chứa `BASE_URL=https://demo1.cybersoft.edu.vn`, `WORKERS=3`, `TIMEOUTS`.
  - `data/registerData.json`: Dữ liệu **JSON DDT** cho 2 kịch bản Validation Đăng ký (`REG-02`, `REG-03`).
  - `data/loginData.csv`: Dữ liệu **CSV DDT** cho 2 kịch bản Validation Đăng nhập (`LOG-02`, `LOG-03`).
  - `data/accountData.json`: Dữ liệu cập nhật thông tin tài khoản (`ACC-01`).
- **Tầng 2 — Công cụ & Hooks (`utils/`, `fixtures/baseTest.js`):**
  - `utils/logger.js`: Ghi log từng thao tác bằng **Winston** ra `logs/`.
  - `utils/dataReader.js`: Đọc JSON, CSV, Excel & hàm `generateUniqueUser()` tự sinh tài khoản sạch mỗi lần chạy.
  - `fixtures/baseTest.js`: Quản lý Hooks `beforeEach` / `afterEach` và **tự động chụp Full-page Screenshot khi test Fail**.
- **Tầng 3 — Page Objects (`pages/BasePage.js` & các Page con):**
  - Tách riêng **Locators** (`getByRole`, `name`, CSS tối ưu — **0% XPath tuyệt đối**) và **Actions** (**0% hard-sleep**).
- **Tầng 4 — Bộ 12 Test Scripts (`tests/01_...` → `tests/05_...`):**
  - Chỉ chứa kịch bản nghiệp vụ và câu lệnh kiểm chứng `expect(...)`.

---

## 3. CHI TIẾT BỘ 12 TEST CASES TRỌNG TÂM (5 FILE)

1. **`tests/01_home_quick_booking.spec.js` (2 TC):**
   - `HDR-01` *(Smoke / UI)*: Kiểm tra Trang chủ, Header, Danh sách Phim và Cụm Rạp.
   - `QBK-01` *(Happy Path)*: Đặt vé nhanh chọn chuỗi `Phim -> Rạp -> Ngày giờ -> MUA VÉ NGAY`.
2. **`tests/02_register.spec.js` (4 TC):**
   - `REG-01` *(Happy Path)*: Đăng ký tài khoản mới thành công.
   - `REG-02` *(Client Validation - JSON DDT)*: Bỏ trống các trường bắt buộc báo lỗi.
   - `REG-03` *(Format Validation - JSON DDT)*: Nhập Email thiếu `@` *(Bắt Bug thực tế `CYB-6` + chụp Screenshot)*.
   - `REG-04` *(Server Validation - Duplicate)*: Đăng ký trùng Email đã tồn tại báo lỗi.
3. **`tests/03_login_logout.spec.js` (3 TC):**
   - `LOG-01` *(Smoke / Happy Path)*: Đăng nhập hợp lệ và Đăng xuất thành công trên Header.
   - `LOG-02` *(Client Validation - CSV DDT)*: Bỏ trống Tài khoản & Mật khẩu báo lỗi.
   - `LOG-03` *(Server Validation - CSV DDT)*: Nhập đúng Tài khoản nhưng sai Mật khẩu bị từ chối.
4. **`tests/04_booking_seatmap.spec.js` (2 TC):**
   - `BKG-01` *(Smoke / Happy Path)*: Chọn ghế trống, cập nhật thông tin vé và Đặt vé thành công.
   - `BKG-02` *(Boundary Validation)*: Chọn 11 ghế liên tiếp *(Bắt Bug thực tế `CYB-5` không chặn tối đa 10 vé + chụp Screenshot)*.
5. **`tests/05_account_profile.spec.js` (1 TC):**
   - `ACC-01` *(Smoke / Happy Path)*: Kiểm tra khóa chỉnh sửa ID Tài khoản, Lịch sử đặt vé và Cập nhật thông tin cá nhân thành công.

---

## 4. CÁC LỆNH CHẠY & ĐẨY CODE LÊN GITHUB

```powershell
# Chạy toàn bộ 12 kịch bản song song (Headless ~45s)
npm test

# Chạy toàn bộ 12 kịch bản mở trình duyệt trực quan (Dùng khi Live Demo)
npm run test:headed

# Mở báo cáo HTML Report (10 Passed / 2 Failed kèm Screenshot & Video)
npm run report:html

# Mở báo cáo Allure Report
npm run report:allure
```
