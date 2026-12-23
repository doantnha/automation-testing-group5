# CyberSoft Automation Testing - APP 1

- Học viên: Phan Lưu Kim Anh
- Hệ thống kiểm thử: https://demo1.cybersoft.edu.vn/
- Công nghệ: Playwright, JavaScript, Page Object Model, Winston, HTML & Allure Report

## Cấu trúc thư mục

```text
PhanLuuKimAnh_APP1_Playwright/
├── .github/workflows/
├── config/
├── data/
├── fixtures/
├── pages/
├── tests/
├── utils/
├── .env.example
├── .gitlab-ci.yml
├── package.json
└── playwright.config.js
```

## Cài đặt

```bash
npm install
npx playwright install chromium
```

## Cấu hình môi trường

Sao chép `.env.example` thành `.env` và điền giá trị cho `TEST_PASSWORD`:

```bash
cp .env.example .env
```

## Chạy kiểm thử và xem báo cáo

```bash
npm test
npm run test:headed
npm run report:html
npm run report:allure
```
