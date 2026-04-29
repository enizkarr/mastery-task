import * as XLSX from "xlsx";

export const parseExcel = async (file) => {
    const data = await file.arrayBuffer();

    const wb = XLSX.read(data);

    const ws = wb.Sheets[wb.SheetNames[0]];

    return XLSX.utils.sheet_to_json(ws);
} 