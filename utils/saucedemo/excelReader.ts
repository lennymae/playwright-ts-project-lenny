// utils/excelReader.ts
import * as XLSX from 'xlsx';

export function getFirstRow(filePath: string, sheetName: string): Record<string, any> {
  const workbook = XLSX.readFile(filePath);
  const worksheet = workbook.Sheets[sheetName];
  const data = XLSX.utils.sheet_to_json<Record<string, any>>(worksheet);
  return data[0]; // return just the first row
}
