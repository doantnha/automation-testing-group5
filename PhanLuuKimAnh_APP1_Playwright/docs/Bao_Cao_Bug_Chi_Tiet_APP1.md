# 🐞 BÁO CÁO RÀ SOÁT TOÀN DIỆN 18 BUG THỰC TẾ TRÊN CYBERSOFT APP 1

- **Hệ thống kiểm thử (SUT):** `https://demo1.cybersoft.edu.vn/`
- **Phương pháp phát hiện:** Rà soát thăm dò (Exploratory) bằng Playwright kết hợp phân tích Network API, Console Logs và DOM/CSS; kết quả thô được lưu tại `docs/bug_audit_results.json` (script quét nháp đã được gỡ khỏi repo sau khi xuất báo cáo).
- **File Excel Bug Report đính kèm:** `docs/CyberSoft_APP1_Bug_Report.xlsx`
- **Thư mục ảnh chụp bằng chứng:** `docs/bug-screenshots/`

---

## Tổng Hợp 18 Bug Phát Hiện Thực Tế

| Bug ID | Mức độ | Phân hệ | Tiêu đề lỗi & Nguyên nhân gốc | Jira Tham chiếu | Ảnh bằng chứng |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **BUG-01** | **Critical** | Account (`/account`) | Biến mất hoàn toàn form "Cài đặt tài khoản chung" khi Họ tên có khoảng trắng (do API `TimKiemNguoiDung?tuKhoa=Nguyen+Van+...` trả về `[]`). | Mới (Critical) | `10_account_multiword_missing_form_bug.png` |
| **BUG-02** | **High** | Account (`/account`) | Dropdown "Mã Loại Người Dùng" không khóa quyền Khách hàng và báo "Cập nhật thành công" giả khi chọn "Quản Trị". | Mới (`ACC-08`) | `12_account_privilege_escalation_result.png` |
| **BUG-03** | **High** | Register (`/sign-up`) | Không kiểm tra định dạng Email thiếu `@`, lưu chuỗi bẩn thẳng vào CSDL. | `CYB-6` | `08_register_invalid_email_bug.png` |
| **BUG-04** | **High** | Account (`/account`) | Cập nhật tài khoản cho phép lưu địa chỉ Email sai định dạng thiếu `@` vào hồ sơ. | `CYB-12` | `11_account_privilege_escalation_select.png` |
| **BUG-05** | **High** | Register (`/sign-up`) | Cho phép đăng ký thành công khi "Họ Tên" chỉ toàn dấu cách (`"     "`); API trả mã lỗi `500` khi trùng dữ liệu. | Mới | `07_register_whitespace_name_bug.png` |
| **BUG-06** | **High** | Register & Account | Form `/sign-up` thiếu trường "Số điện thoại" (`soDT = null`), gây rỗng trường bắt buộc ở trang `/account`. | `CYB-15/16/17` | `11_account_privilege_escalation_select.png` |
| **BUG-07** | **High** | Booking (`/purchase`) | Không giới hạn tối đa 10 ghế/lần đặt (chọn 12 ghế liên tiếp không có cảnh báo). | `CYB-5` | `13_seatmap_12_seats_no_limit_bug.png` |
| **BUG-08** | **Medium** | Auth & Route Guard | Đã đăng nhập vẫn vào lại được `/sign-in`; khách chưa đăng nhập vẫn chọn được ghế rồi bấm Đặt vé mới báo lỗi. | Mới | `04_booking_seatmap.spec.js` (BKG-01) |
| **BUG-09** | **Medium** | Header (Trang con) | Gãy ảnh Logo CyberSoft ở mọi trang con (`/detail/:id`, `/purchase/:id`) do dùng đường dẫn tương đối `./logo.png`. | Mới | `05_movie_detail.png` |
| **BUG-10** | **Medium** | Banner & Tin tức | 16 lỗi Console `ERR_NAME_NOT_RESOLVED` do ảnh trỏ về domain chết `s3img.vcdn.vn`. | `CYB-8 / CYB-14` | `01_home_banner_broken_img.png` |
| **BUG-11** | **Medium** | Tin tức (`Review`, `KM`) | Chuyển sang tab "Review" và "Khuyến mãi" trống rỗng bài viết và giữ nút "RÚT GỌN" của tab trước. | Mới | `02_news_review_tab.png` |
| **BUG-12** | **Medium** | Mobile (`375px` Seat Map) | Vỡ bố cục & tràn ngang (`457px > 375px`), dãy ghế bị bóp thành 3 ghế/hàng và cắt mất chữ tổng tiền. | Mới | `14_mobile_seatmap_layout.png` |
| **BUG-13** | **Medium** | Mobile (`375px` Home) | Lưới phim trên Mobile mất ảnh Poster và bị cắt lẹm chữ mô tả ở sát lề trái. | Mới | `15_mobile_home_layout.png` |
| **BUG-14** | **Medium** | Movie Detail & App | Khung điện thoại mục Ứng Dụng trắng rỗng đè lên Header; logo rạp ở `/detail/8898` bị cắt nửa hình; nút "Mua vé" rỗng `href`. | Mới | `04_footer_links.png`, `05_movie_detail.png` |
| **BUG-15** | **Medium** | Cụm Rạp & Footer Links | `[chi tiết]` rạp trỏ về `/`; 4 link cột TIX rỗng `href`; icon Facebook/Zalo trỏ nhầm sang App Store/Google Play; logo Agribank trỏ sang `payoo.vn`. | `CYB-7 / 9 / 11` | `04_footer_links.png` |
| **BUG-16** | **Low** | Account UX | Mục "Lịch sử đặt vé" chỉ hiện khung trắng rỗng khi chưa mua vé, thiếu thông báo Empty State. | Mới | `10_account_multiword_missing_form_bug.png` |
| **BUG-17** | **Low** | Data Quality | Dropdown Phim chứa dữ liệu rác `"####...3333"` và lịch chiếu hiển thị năm quá khứ `2000`, `2019`. | Mới | `bug_audit_results.json` |
| **BUG-18** | **Low** | Typography | Dính chữ `"phiên bảnIOS&Android"`, `"120phút"` và tổng tiền `"930000VND"` thiếu dấu phân cách hàng nghìn. | Mới | `13_seatmap_12_seats_no_limit_bug.png` |
