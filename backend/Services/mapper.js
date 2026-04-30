// ==============================
// Map rows → line items
// ==============================
const mapRowsToItems = (rows) => {
  return rows.map((row, index) => {
    const quantity = Number(row.qty) || 0;
    const unitPrice = Number(row.price) || 0;

    return {
      id: index + 1,
      description: row.desc || "",
      quantity,
      unitPrice,

      // raw value from Excel (do NOT override)
      total: Number(row.total) || 0,

      // calculated value (used for validation)
      calculatedTotal: quantity * unitPrice,
    };
  });
};

// ==============================
// Detect document type
// ==============================
const detectDocumentType = (rows) => {
  const text = JSON.stringify(rows).toLowerCase();

  if (text.includes("invoice")) return "invoice";

  if (text.includes("po") || text.includes("purchase")) {
    return "purchase_order";
  }

  return "unknown";
};

// ==============================
// MAIN MAPPER
// ==============================
export const mapToStructuredData = (rows) => {
  const items = mapRowsToItems(rows);

  const documentType = detectDocumentType(rows);

  return {
    documentType,

    // document-level fields (explicitly present for validation)
    supplier: null,
    documentNumber: null,
    issueDate: null,
    dueDate: null,
    currency: null,

    items,

    // ❗ No totals calculated here anymore
    // Validation layer will handle consistency checks
    subtotal: null,
    tax: null,
    total: null,
  };
};