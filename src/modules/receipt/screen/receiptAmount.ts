// Formatted input uses dots as thousands separators; API numbers retain decimals.
export const parseReceiptAmount = (value: unknown): number => {
  const amount = typeof value === "string"
    ? Number(value.replace(/\./g, "").replace(/,/g, "."))
    : Number(value);
  return Number.isFinite(amount) ? amount : 0;
};

export const receiptTotal = (amount: unknown, vat: unknown): number =>
  Math.round(parseReceiptAmount(amount) * (1 + (Number(vat) || 0) / 100));

// Phiếu chi nhập theo đồng. Bỏ phần lẻ trước khi định dạng hàng nghìn.
export const normalizeExpenseInput = (input: string, previous: string): string => {
  // Khi xóa chữ số, dấu chấm cũ vẫn là dấu phân cách hàng nghìn.
  if (input.length < previous.length && !input.includes(",")) return input;
  const value = input.trim().replace(/\s/g, "").split(",")[0];
  const decimal = /^(-?\d+(?:\.\d{3})*)\.\d{1,2}$/.exec(value);
  if (!decimal) return value;
  const whole = decimal[1].replace(/[.,]/g, "");
  return whole;
};

// API trả số hoặc chuỗi thập phân. Bỏ phần thập phân trước khi định dạng theo đồng.
export const truncateReceiptApiAmount = (value: unknown): number => {
  const amount = Number(value);
  return Number.isFinite(amount) ? Math.trunc(amount) : Math.trunc(parseReceiptAmount(value));
};

export const expenseTotal = (amount: unknown, vat: unknown): number =>
  Math.trunc((parseReceiptAmount(amount) * (100 + (Number(vat) || 0))) / 100);

// Phiếu chi khác (loại 8) bỏ phần lẻ từng dòng trước khi cộng.
export const expenseListTotal = (row: any): number => {
  const fallback = truncateReceiptApiAmount(row.total);
  if (Number(row.type_receipt) !== 8) return fallback;

  let lines = row.receipt_details ?? row.receiptDetails;
  if (!Array.isArray(lines) || !lines.length) {
    try {
      const data = typeof row.data === "string" ? JSON.parse(row.data) : row.data;
      lines = data?.listProduct;
    } catch {
      return fallback;
    }
  }
  if (!Array.isArray(lines) || !lines.length) return fallback;

  let total = 0;
  for (const line of lines) {
    if (line?.amount == null || line.vat == null ||
        !Number.isFinite(Number(line.amount)) || !Number.isFinite(Number(line.vat))) {
      return fallback;
    }
    total += expenseTotal(truncateReceiptApiAmount(line.amount), line.vat);
  }
  return total;
};
