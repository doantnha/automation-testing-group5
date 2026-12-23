const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true });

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
  const raw = process.env[name];
  if (raw === undefined || raw.trim() === '') return defaultValue;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : defaultValue;
}

const EnvConfig = {
  env: process.env.ENV || 'staging',
  baseUrl: requireEnv('BASE_URL'),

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
    shortExpect: numberEnv('SHORT_EXPECT_TIMEOUT', 5000),
    action: numberEnv('ACTION_TIMEOUT', 15000),
    navigation: numberEnv('NAVIGATION_TIMEOUT', 30000),
  },

  credentials: {
    password: requireEnv('TEST_PASSWORD'),
  },

  logLevel: process.env.LOG_LEVEL || 'info',
};

module.exports = EnvConfig;
