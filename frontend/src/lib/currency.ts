const SYMBOLS: Record<string, string> = { INR: '₹', USD: '$', EUR: '€', GBP: '£' };

export function currencySymbol(currency: string = 'INR'): string {
  return SYMBOLS[currency.toUpperCase()] ?? `${currency} `;
}

export function formatMoney(amount: number, currency: string = 'INR', decimals = 0): string {
  return `${currencySymbol(currency)}${Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

/** Convert a subscription amount to its per-month equivalent. */
export function toMonthly(amount: number, frequency: string): number {
  switch (frequency?.toLowerCase()) {
    case 'annual':
    case 'yearly':
      return amount / 12;
    case 'semi_annual':
      return amount / 6;
    case 'quarterly':
      return amount / 3;
    case 'weekly':
      return amount * 4.33;
    default:
      return amount;
  }
}

export function timeAgo(dateStr: string): string {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
