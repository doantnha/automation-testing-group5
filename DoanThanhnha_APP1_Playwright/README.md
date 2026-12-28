# APP 1 Automation: Playwright + TypeScript

- Học viên: Đoàn Thanh Nhã
- Web được test: https://demo1.cybersoft.edu.vn/ (đặt vé xem phim)
- Công nghệ: Playwright, TypeScript, Page Object Model, Winston, HTML Report, Allure Report

## Phạm vi: 12 test case

| File | Mã | Nội dung |
|---|---|---|
| `01_movie_detail.spec.ts` | DTL-001, DTL-002 | Chi tiết phim, giờ chiếu khớp với trang đặt vé |
| `02_cinema_schedule.spec.ts` | CIN-001 | Lịch chiếu theo hệ thống rạp |
| `03_quick_booking_validation.spec.ts` | QBV-001 đến QBV-003 | Giao diện mặc định, bỏ trống thông tin khi đặt vé nhanh |
| `04_seat_booking.spec.ts` | SEAT-001 đến SEAT-003 | Tính tiền ghế, chặn khách, chặn chưa chọn ghế |
| `05_register_validation.spec.ts` | RGV-001 đến RGV-003 | Giao diện mặc định, mật khẩu quá ngắn, tài khoản bị trùng |

## Cài đặt

Cần Node.js 20 trở lên. Allure cần thêm Java 8 trở lên.

```bash
git clone https://github.com/doantnha/automation-testing-group5.git
cd automation-testing-group5/DoanThanhnha_APP1_Playwright
npm install
npx playwright install chromium
cp .env.example .env
```

Trên Windows CMD, thay `cp` bằng `copy`. Sau đó mở `.env` và điền `TEST_PASSWORD` (từ 6 ký tự). Đây là mật khẩu cho các tài khoản test được tạo tự động, không dùng mật khẩu thật.

## Chạy test

```bash
npm test                  # chạy tất cả, song song 3 workers
npm run test:headed       # mở trình duyệt để xem test chạy
npm run test:smoke        # chỉ chạy nhóm @smoke
npm run test:validation   # chỉ chạy nhóm @validation
npx playwright test -g SEAT-001   # chạy một test
```

## Xem báo cáo

```bash
npm run report            # Playwright HTML Report
npm run report:allure     # Allure Report
```

Khi test fail, report tự đính kèm ảnh chụp toàn trang và trace. Log từng bước nằm ở `logs/automation.log`.

## Cấu trúc

```text
config/     đọc cấu hình từ .env
data/       dữ liệu test (JSON, CSV)
fixtures/   khởi tạo page object, ghi log trước và sau mỗi test
pages/      Page Object: locator và thao tác của từng trang
tests/      kịch bản và assertion
utils/      logger, đọc dữ liệu, tạo user, gọi API chuẩn bị dữ liệu
```

## Lỗi đã phát hiện

`DTL-002` fail vì web có lỗi thật: suất chiếu 06:00 hiện thành 06:12 ở trang đặt vé. API `LayDanhSachPhongVe` trả `gioChieu` là `06:12`, trong khi giờ gốc là `06:00` ngày `07/12`. Số phút bị thay bằng số tháng, nhiều khả năng do dùng sai định dạng `HH:MM` thay vì `HH:mm`.

## CI/CD

Có sẵn file cấu hình `.github/workflows/playwright.yml`, chưa chạy thật. GitHub chỉ đọc workflow ở thư mục gốc của repo, nên muốn bật cần chuyển file này ra gốc và thêm `working-directory: DoanThanhnha_APP1_Playwright`. Cần tạo secret `TEST_PASSWORD` trên GitHub.
