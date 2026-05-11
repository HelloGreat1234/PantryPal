export const DMartParser = (ocrText) => {
  const lines = ocrText.split('\n');
  const items = [];

  for (let line of lines) {
    // Clean common OCR errors
    let cleaned = line
      .replace(/^\(/, '0')
      .replace(/\)/g, '0')
      .trim();

    // Skip empty lines
    if (!cleaned) continue;

    // Look for pattern: 6-digit code, followed by text, then numbers
    // More lenient pattern that captures everything
    const match = cleaned.match(/^(\d{6})\s+(.+?)\s+(\d+)\s+([\d.]+)\s+([\d.]+)/);

    if (match) {
      const sku = match[1];
      let name = match[2].trim();
      const quantity = parseInt(match[3]);
      const unitPrice = parseFloat(match[4]);
      const total = parseFloat(match[5]);

      // Strip size suffixes like -500mL, -100g, -750ml
      name = name.replace(/-[\d.]+\s*(ml|mL|g|kg|L|l)\b/gi, '').trim();
      name = name.replace(/\s+/g, ' ');

      items.push({
        sku,
        name,
        quantity,
        unitPrice,
        total
      });
    }
  }

  return items;
};
