import { parseExcel } from "../services/excelParser.js";
import { mapToStructuredData } from "../services/mapper.js";
import { validateStructuredData } from "../services/validator.js";

export const handleUpload = async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // ==============================
    // 1. Parse file
    // ==============================
    const rawData = parseExcel(file.buffer);

    if (!rawData || rawData.length === 0) {
      return res.status(400).json({ error: "Empty or invalid Excel file" });
    }

    // ==============================
    // 2. Extract structured data
    // ==============================
    const structuredData = await mapToStructuredData(rawData);

    // ==============================
    // 3. Validate
    // ==============================
    const validations = await validateStructuredData(structuredData);

    // ==============================
    // 4. Determine status (important for task)
    // ==============================
    let status = "validated";

    if (validations.length > 0) {
      status = "needs_review";
    }

    // ==============================
    // 5. Response
    // ==============================
    return res.json({
      status,
      rawData,
      structuredData,
      validations,
    });

  } catch (error) {
    console.error("Upload error:", error);

    return res.status(500).json({
      error: "Processing failed",
    });
  }
};