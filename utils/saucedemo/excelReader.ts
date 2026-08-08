// utils/excelReader.ts
import * as XLSX from 'xlsx';

export function getFirstRow(filePath: string, sheetName: string): Record<string, any> {
  const workbook = XLSX.readFile(filePath);
  const worksheet = workbook.Sheets[sheetName];
  const data = XLSX.utils.sheet_to_json<Record<string, any>>(worksheet);
  return data[0]; // return just the first row
}

export function getRow(filePath: string, sheetName: string, rowNum: integer): Record<string, any> {
  const workbook = XLSX.readFile(filePath);
  const worksheet = workbook.Sheets[sheetName];
  const data = XLSX.utils.sheet_to_json<Record<string, any>>(worksheet);
  return data[rowNum]; // Use rowNum to access the correct row
}

export function getAllRows(filePath: string, sheetName: string): Record<string, any>[] {
  const workbook = XLSX.readFile(filePath);
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json<Record<string, any>>(worksheet); // Return all rows as an array
}