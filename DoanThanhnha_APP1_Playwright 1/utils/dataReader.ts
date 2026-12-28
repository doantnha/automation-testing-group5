import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

const dataDir = path.resolve(__dirname, '../data');

export function readJson<T>(fileName: string): T {
  return JSON.parse(fs.readFileSync(path.join(dataDir, fileName), 'utf-8')) as T;
}

export function readCsv<T>(fileName: string): T[] {
  const content = fs.readFileSync(path.join(dataDir, fileName), 'utf-8');
  return parse(content, { columns: true, skip_empty_lines: true, trim: true, bom: true }) as T[];
}
