export const mapToStructuredData = (rows) => {
  const items = rows.map((row, index) => ({
    id: index + 1,
    description: row.desc || "",
    quantity: Number(row.qty) || 0,
    unitPrice: Number(row.price) || 0,
    total:
      Number(row.total) ||
      (Number(row.qty || 0) * Number(row.price || 0)),
  }));

  const totalAmount = items.reduce((sum, i) => sum + i.total, 0);

  return {
    items,
    totalAmount,
  };
};