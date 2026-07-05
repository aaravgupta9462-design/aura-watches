/**
 * Formats a numeric price value into Indian Rupees (₹) with local Indian comma grouping.
 * Example: 145000 => ₹1,45,000
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}
