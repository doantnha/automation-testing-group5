const fs = require('fs');
const path = require('path');
const winston = require('winston');
const EnvConfig = require('../config/env.config');

const logDir = path.resolve(__dirname, '../logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const today = new Date().toISOString().slice(0, 10);

const customFormat = winston.format.printf(({ level, message, timestamp }) => {
  return `[${timestamp}] [${level.toUpperCase()}]: ${message}`;
});

const logger = winston.createLogger({
  level: EnvConfig.logLevel,
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    customFormat
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: path.join(logDir, `automation-${today}.log`),
    }),
    new winston.transports.File({
      filename: path.join(logDir, 'error.log'),
      level: 'error',
    }),
  ],
});

module.exports = {
  logger,
  logStep: (stepMessage) => logger.info(`[STEP] ${stepMessage}`),
  logAction: (actionMessage) => logger.info(`[ACTION] ${actionMessage}`),
  logAssert: (assertMessage) => logger.info(`[ASSERT] ${assertMessage}`),
  logPass: (testTitle) => logger.info(`[PASS] Kịch bản thành công: ${testTitle}`),
  logFail: (testTitle, errorMsg) =>
    logger.error(`[FAIL] Kịch bản thất bại: ${testTitle} | Lý do: ${errorMsg}`),
};
