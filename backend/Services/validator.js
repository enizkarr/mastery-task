export const validateStructuredData = (data) => {
  const errors = [];

  // ==============================
  // 1. Validate items
  // ==============================
  data.items.forEach((item, index) => {
    const expectedTotal = item.quantity * item.unitPrice;
    const providedTotal = item.total;

    // ⚠️ Allow small floating errors (important)
    const isMismatch = Math.abs(expectedTotal - providedTotal) > 0.01;

    if (isMismatch) {
      errors.push({
        field: `items[${index}].total`,
        message: `Incorrect total for item ${index + 1}`,
        details: {
          expected: expectedTotal,
          provided: providedTotal,
        },
        severity: "error",
      });
    }

    // Basic checks
    if (!item.description) {
      errors.push({
        field: `items[${index}].description`,
        message: "Missing description",
        severity: "error",
      });
    }

    if (item.quantity <= 0) {
      errors.push({
        field: `items[${index}].quantity`,
        message: "Invalid quantity",
        severity: "error",
      });
    }

    if (item.unitPrice <= 0) {
      errors.push({
        field: `items[${index}].unitPrice`,
        message: "Invalid price",
        severity: "error",
      });
    }
  });

  // ==============================
  // 2. Validate totals (document-level)
  // ==============================
  const calculatedTotal = data.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );

  const providedTotal = data.total;

  if (Math.abs(calculatedTotal - providedTotal) > 0.01) {
    errors.push({
      field: "total",
      message: "Total amount mismatch",
      details: {
        expected: calculatedTotal,
        provided: providedTotal,
      },
      severity: "error",
    });
  }

  // ==============================
  // 3. Missing fields (future-proof)
  // ==============================
  if (!data.supplier) {
    errors.push({
      field: "supplier",
      message: "Missing supplier",
      severity: "warning",
    });
  }

  if (!data.documentNumber) {
    errors.push({
      field: "documentNumber",
      message: "Missing document number",
      severity: "warning",
    });
  }

  return errors;
};