import { parseExcel } from "../services/excelParser.js";
import { mapToStructuredData } from "../services/mapper.js";
import { validateStructuredData } from "../services/validator.js";

export const handleUpload = async (req , res) => {
    try {
        const file = req.file;

        if(!file) {
            return res.status(400).json({error:"No file uploaded"});
        }

        const rawData = parseExcel(file.buffer);

        const structuredData = mapToStructuredData(rawData);

        const validations = validateStructuredData(structuredData);

        return res.json({
            rawData, structuredData, validations
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({error:"Processing failed"})
        
    }
}