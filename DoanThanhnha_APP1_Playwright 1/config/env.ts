import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true });

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Thiếu biến môi trường ${name}. Hãy copy .env.example thành .env rồi điền giá trị.`);
  }
  return value;
}

function toNumber(name: string, fallback: number): number {
  const value = Number(process.env[name]);
  return process.env[name]?.trim() && Number.isFinite(value) ? value : fallback;
}

export const env = {
  baseUrl: required('BASE_URL'),
  apiUrl: required('API_URL'),
  maNhom: required('MA_NHOM'),
  testPassword: required('TEST_PASSWORD'),
  browser: process.env.BROWSER || 'chromium',
  headless: process.env.HEADLESS !== 'false',
  // Chỉ cần khi máy ra internet qua proxy (mạng công ty, một số máy CI)
  proxy: process.env.HTTPS_PROXY,
  workers: toNumber('WORKERS', 3),
  retries: toNumber('RETRIES', 0),
  timeout: {
    test: toNumber('TEST_TIMEOUT', 90_000),
    expect: toNumber('EXPECT_TIMEOUT', 20_000),
    action: toNumber('ACTION_TIMEOUT', 15_000),
    navigation: toNumber('NAVIGATION_TIMEOUT', 45_000),
  },
};
