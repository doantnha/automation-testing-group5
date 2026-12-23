const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const ExcelJS = require('exceljs');
const EnvConfig = require('../config/env.config');

class DataReader {

  static readJson(relativeFilePath) {
    const fullPath = path.resolve(__dirname, '../data', relativeFilePath);
    const rawContent = fs.readFileSync(fullPath, 'utf-8');
    return JSON.parse(rawContent);
  }

  static readCsv(relativeFilePath) {
    const fullPath = path.resolve(__dirname, '../data', relativeFilePath);
    const rawContent = fs.readFileSync(fullPath, 'utf-8');
    return parse(rawContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
      bom: true,
    });
  }

  static async readExcel(absoluteOrRelativePath, sheetName) {
    const fullPath = path.isAbsolute(absoluteOrRelativePath)
      ? absoluteOrRelativePath
      : path.resolve(__dirname, '../data', absoluteOrRelativePath);

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(fullPath);
    const worksheet = workbook.getWorksheet(sheetName);
    if (!worksheet) {
      throw new Error(`Không tìm thấy sheet "${sheetName}" trong file ${fullPath}`);
    }

    const headers = [];
    const rows = [];

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) {
        row.eachCell((cell, colNumber) => {
          headers[colNumber] = String(cell.value || '').trim();
        });
      } else {
        const record = {};
        row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
          const key = headers[colNumber];
          if (key) {
            record[key] = cell.value !== null && cell.value !== undefined ? String(cell.text || cell.value).trim() : '';
          }
        });
        rows.push(record);
      }
    });

    return rows;
  }

  static toTextPattern(text) {
    const escaped = String(text ?? '').trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(escaped, 'i');
  }

  static generateUniqueUser(prefix = 'cybauto') {
    const cleanPrefix = prefix.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    const digits = `${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 90 + 10)}`;
    const letters = digits
      .split('')
      .map((d) => String.fromCharCode(65 + Number(d)))
      .join('');
    const password = EnvConfig.credentials.password;
    return {
      taiKhoan: `${cleanPrefix}${digits}`,
      matKhau: password,
      nhapLaiMatKhau: password,
      hoTen: `Tester${letters}`,
      email: `${cleanPrefix}${digits}@gmail.com`,
    };
  }
}

module.exports = DataReader;
