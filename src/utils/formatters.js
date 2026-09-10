// Formatters & Utility Functions for Aura Finance

export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar', locale: 'en-US' },
  { code: 'EUR', symbol: '€', name: 'Euro', locale: 'de-DE' },
  { code: 'GBP', symbol: '£', name: 'British Pound', locale: 'en-GB' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', locale: 'en-IN' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', locale: 'ja-JP' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', locale: 'en-CA' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', locale: 'en-AU' },
];

export function formatCurrency(amount, currencyCode = 'USD') {
  const currencyObj = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
  try {
    return new Intl.NumberFormat(currencyObj.locale, {
      style: 'currency',
      currency: currencyObj.code,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch (e) {
    return `${currencyObj.symbol}${Number(amount).toFixed(2)}`;
  }
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }
  
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
  }).format(date);
}

export const CATEGORIES = {
  Housing: { icon: 'Home', color: '#818cf8', bg: 'rgba(129, 140, 248, 0.12)' },
  Food: { icon: 'Utensils', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.12)' },
  Transportation: { icon: 'Car', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.12)' },
  Subscriptions: { icon: 'Tv', color: '#c084fc', bg: 'rgba(192, 132, 252, 0.12)' },
  Shopping: { icon: 'ShoppingBag', color: '#f43f5e', bg: 'rgba(244, 63, 94, 0.12)' },
  Utilities: { icon: 'Zap', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.12)' },
  Entertainment: { icon: 'Gamepad2', color: '#a855f7', bg: 'rgba(168, 85, 247, 0.12)' },
  Health: { icon: 'HeartPulse', color: '#34d399', bg: 'rgba(52, 211, 153, 0.12)' },
  Income: { icon: 'TrendingUp', color: '#10b981', bg: 'rgba(16, 185, 129, 0.12)' },
  Freelance: { icon: 'Briefcase', color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.12)' },
  Investment: { icon: 'LineChart', color: '#6366f1', bg: 'rgba(99, 102, 241, 0.12)' },
  Other: { icon: 'Tag', color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.12)' }
};

export const PAYMENT_METHODS = [
  'Credit Card',
  'Debit Card',
  'Apple Pay',
  'Bank Transfer',
  'Cash',
  'Crypto'
];
