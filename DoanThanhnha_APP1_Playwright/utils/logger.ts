import path from 'path';
import winston from 'winston';
import { test } from '@playwright/test';

const { combine, timestamp, printf } = winston.format;

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    printf((info) => `[${info.timestamp}] [${info.level.toUpperCase()}] ${info.message}`),
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: path.resolve(__dirname, '../logs/automation.log') }),
  ],
});

/** Ghi một bước vừa vào file log, vừa thành một step trong HTML/Allure report. */
export async function step<T>(name: string, action: () => Promise<T>): Promise<T> {
  logger.info(`[STEP] ${name}`);
  return test.step(name, action);
}
