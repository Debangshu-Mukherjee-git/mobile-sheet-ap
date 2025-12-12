import * as XLSX from "xlsx";

type CellValue = string | number | "";
const today = new Date();
const formattedDate = today.toLocaleDateString('en-GB');

export const exportToExcel = (columns: string[], rows: CellValue[][], filename = `Shortlist(${formattedDate}).xlsx`) => {
    const data = rows.map((row) => {
      const obj: Record<string, any> = {};
      columns.forEach((col, i) => {
        obj[col] = row[i] ?? "";
      });
      return obj;
    });
  
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, filename);
  };