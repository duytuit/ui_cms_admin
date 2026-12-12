// Formatted input uses dots as thousands separators; API numbers retain decimals.
export const parseReceiptAmount = (value: unknown): number => {
  const amount = typeof value === "string"
    ? Number(value.replace(/\./g, "").replace(/,/g, "."))
    : Number(value);
  return Number.isFinite(amount) ? amount : 0;
};

export const receiptTotal = (amount: unknown, vat: unknown): number =>
  Math.round(parseReceiptAmount(amount) * (1 + (Number(vat) || 0) / 100));

// Phiếu chi nhập theo đồng. Làm tròn phần lẻ trước khi định dạng hàng nghìn.
export const normalizeExpenseInput = (input: string, previous: string): string => {
  // Khi xóa chữ số, dấu chấm cũ vẫn là dấu phân cách hàng nghìn.
  if (input.length < previous.length && !input.includes(",")) return input;
  const value = input.trim().replace(/\s/g, "");
  const decimal = /^(-?\d+(?:[.,]\d{3})*)[.,](\d{1,2})$/.exec(value);
  if (!decimal) return value;
  const whole = decimal[1].replace(/[.,]/g, "");
  return String(Math.round(Number(whole + "." + decimal[2])));
};
