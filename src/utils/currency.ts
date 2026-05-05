/**
 * utils/currency.ts
 * Always use this function for displaying any monetary value in ₹.
 */
export function formatINR(amount: number | string, options: { showSymbol?: boolean; decimals?: number } = {}) {
  const { showSymbol = true, decimals = 2 } = options;
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  const value = isNaN(num) ? 0 : num;
  
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
  
  return showSymbol ? `₹${formatted}` : formatted;
}
