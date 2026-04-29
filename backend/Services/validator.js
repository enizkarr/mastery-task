export const validateStructuredData = (data) => {
  const errors = [];

  if (!data.items.length) {
    errors.push("No items found");
  }

  data.items.forEach((item, i) => {
    if (!item.description) {
      errors.push(`Item ${i + 1}: Missing description`);
    }

    if (item.quantity <= 0) {
      errors.push(`Item ${i + 1}: Invalid quantity`);
    }

    if (item.unitPrice <= 0) {
      errors.push(`Item ${i + 1}: Invalid price`);
    }
  });

  if (data.totalAmount <= 0) {
    errors.push("Total must be greater than 0");
  }

  return errors;
};