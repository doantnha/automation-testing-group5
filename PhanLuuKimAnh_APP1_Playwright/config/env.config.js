const path = require('path');
const dotenv = require('dotenv');

// Load biến môi trường từ file .env ở thư mục gốc dự án
dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true });

/**
 * Đọc biến môi trường BẮT BUỘC. Không có giá trị mặc định gán cứng trong mã nguồn:
 * nếu thiếu, framework dừng ngay và báo rõ cần khai báo biến nào trong .env.
 */
function requireEnv(name) {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(
      `[CONFIG] Thiếu biến môi trường bắt buộc "${name}". ` +
        'Hãy sao chép .env.example thành .env (hoặc khai báo Secret trên CI) và điền giá trị.'
    );
  }
  return value.trim();
}

function numberEnv(name, defaultValue) {
  const parsed = Number(process.env[name]);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : defaultValue;
}

const EnvConfig = {
  env: process.env.ENV || 'staging',
  baseUrl: requireEnv('BASE_URL'),

  // Danh sách trình duyệt chạy test, có thể khai báo nhiều: BROWSER=chromium,firefox
  browsers: (process.env.BROWSER || 'chromium')
    .split(',')
    .map((b) => b.trim().toLowerCase())
    .filter(Boolean),

  headless: process.env.HEADLESS !== 'false',
  workers: numberEnv('WORKERS', 2),
  retries: numberEnv('RETRIES', 0),

  timeouts: {
    test: numberEnv('TEST_TIMEOUT', 60000),
    expect: numberEnv('EXPECT_TIMEOUT', 15000),
    action: numberEnv('ACTION_TIMEOUT', 15000),
    navigation: numberEnv('NAVIGATION_TIMEOUT', 30000),
  },

  // Mật khẩu dùng cho các tài khoản kiểm thử được sinh động mỗi lần chạy
  credentials: {
    password: requireEnv('TEST_PASSWORD'),
  },

  logLevel: process.env.LOG_LEVEL || 'info',
};

module.exports = EnvConfig;
