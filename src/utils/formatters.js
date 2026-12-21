// Helpers, categories, currencies, CSV and iPhone Calendar (.ics) builders

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', locale: 'en-IN' },
  { code: 'USD', symbol: '$', name: 'US Dollar', locale: 'en-US' },
  { code: 'EUR', symbol: '€', name: 'Euro', locale: 'de-DE' },
  { code: 'GBP', symbol: '£', name: 'British Pound', locale: 'en-GB' },
  { code: 'AED', symbol: 'AED', name: 'UAE Dirham', locale: 'en-AE' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', locale: 'en-AU' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', locale: 'en-CA' }
];

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getCurrentMonthISO() {
  return getTodayISO().slice(0, 7);
}

export function getRelativeDateISO(daysOffset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatCurrency(amount, currencyCode = 'INR') {
  const num = Number(amount) || 0;
  const currencyObj = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
  const hasDecimals = Math.abs(num % 1) > 0.004;
  try {
    return new Intl.NumberFormat(currencyObj.locale, {
      style: 'currency',
      currency: currencyObj.code,
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: hasDecimals ? 2 : 0
    }).format(num);
  } catch {
    return `${currencyObj.symbol}${hasDecimals ? num.toFixed(2) : Math.round(num)}`;
  }
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const parts = String(dateString).split('-');
  if (parts.length !== 3) return dateString;
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (isNaN(date.getTime())) return dateString;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.round((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === -1) return 'Yesterday';
  if (diffDays === 1) return 'Tomorrow';

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
  }).format(date);
}

export function formatTime12(timeStr) {
  if (!timeStr) return '';
  const [hStr, mStr] = timeStr.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (isNaN(h) || isNaN(m)) return timeStr;
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${ampm}`;
}

export function formatRelativeDateTime(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return '';
  const datePart = formatDate(
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  );
  const timePart = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  return `${datePart}, ${timePart}`;
}

export const SCOPES = {
  farm: {
    id: 'farm',
    label: 'Farm',
    color: '#059669',
    bg: 'rgba(5, 150, 105, 0.12)',
    border: 'rgba(5, 150, 105, 0.35)'
  },
  family: {
    id: 'family',
    label: 'Family',
    color: '#2563eb',
    bg: 'rgba(37, 99, 235, 0.12)',
    border: 'rgba(37, 99, 235, 0.35)'
  }
};

export const CATEGORIES = {
  // Farm Expenses
  Seeds: { scope: 'farm', type: 'expense', icon: 'Sprout', color: '#059669', bg: 'rgba(5, 150, 105, 0.14)' },
  Fertilizer: { scope: 'farm', type: 'expense', icon: 'FlaskConical', color: '#0d9488', bg: 'rgba(13, 148, 136, 0.14)' },
  Spray: { scope: 'farm', type: 'expense', icon: 'SprayCan', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.14)' },
  Labor: { scope: 'farm', type: 'expense', icon: 'Users', color: '#d97706', bg: 'rgba(217, 119, 6, 0.14)' },
  Diesel: { scope: 'farm', type: 'expense', icon: 'Fuel', color: '#ea580c', bg: 'rgba(234, 88, 12, 0.14)' },
  Tractor: { scope: 'farm', type: 'expense', icon: 'Tractor', color: '#65a30d', bg: 'rgba(101, 163, 13, 0.14)' },
  Irrigation: { scope: 'farm', type: 'expense', icon: 'Droplets', color: '#0891b2', bg: 'rgba(8, 145, 178, 0.14)' },
  Livestock: { scope: 'farm', type: 'expense', icon: 'Wheat', color: '#ca8a04', bg: 'rgba(202, 138, 4, 0.14)' },
  Transport: { scope: 'farm', type: 'expense', icon: 'Truck', color: '#4f46e5', bg: 'rgba(79, 70, 229, 0.14)' },
  'Farm Other': { scope: 'farm', type: 'expense', icon: 'Tag', color: '#64748b', bg: 'rgba(100, 116, 139, 0.14)' },

  // Farm Income
  'Crop Sale': { scope: 'farm', type: 'income', icon: 'Wheat', color: '#16a34a', bg: 'rgba(22, 163, 74, 0.15)' },
  'Milk / Dairy': { scope: 'farm', type: 'income', icon: 'Droplets', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.15)' },
  Subsidy: { scope: 'farm', type: 'income', icon: 'Landmark', color: '#0d9488', bg: 'rgba(13, 148, 136, 0.15)' },
  'Farm Income': { scope: 'farm', type: 'income', icon: 'TrendingUp', color: '#15803d', bg: 'rgba(21, 128, 61, 0.15)' },

  // Family Expenses
  Groceries: { scope: 'family', type: 'expense', icon: 'ShoppingCart', color: '#d97706', bg: 'rgba(217, 119, 6, 0.14)' },
  Bills: { scope: 'family', type: 'expense', icon: 'Zap', color: '#eab308', bg: 'rgba(234, 179, 8, 0.14)' },
  Health: { scope: 'family', type: 'expense', icon: 'HeartPulse', color: '#e11d48', bg: 'rgba(225, 29, 72, 0.14)' },
  School: { scope: 'family', type: 'expense', icon: 'GraduationCap', color: '#2563eb', bg: 'rgba(37, 99, 235, 0.14)' },
  Travel: { scope: 'family', type: 'expense', icon: 'Bike', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.14)' },
  Home: { scope: 'family', type: 'expense', icon: 'Home', color: '#7c3aed', bg: 'rgba(124, 58, 237, 0.14)' },
  Shopping: { scope: 'family', type: 'expense', icon: 'ShoppingBag', color: '#db2777', bg: 'rgba(219, 39, 119, 0.14)' },
  'Loan / EMI': { scope: 'family', type: 'expense', icon: 'Landmark', color: '#dc2626', bg: 'rgba(220, 38, 38, 0.14)' },
  Festival: { scope: 'family', type: 'expense', icon: 'Sparkles', color: '#9333ea', bg: 'rgba(147, 51, 234, 0.14)' },
  'Family Other': { scope: 'family', type: 'expense', icon: 'Tag', color: '#64748b', bg: 'rgba(100, 116, 139, 0.14)' },

  // Family Income
  Salary: { scope: 'family', type: 'income', icon: 'Wallet', color: '#16a34a', bg: 'rgba(22, 163, 74, 0.15)' },
  'Rent / Side': { scope: 'family', type: 'income', icon: 'Home', color: '#2563eb', bg: 'rgba(37, 99, 235, 0.15)' },
  'Other Income': { scope: 'family', type: 'income', icon: 'TrendingUp', color: '#059669', bg: 'rgba(5, 150, 105, 0.15)' }
};

export function getCategoriesFor(scope, type) {
  return Object.entries(CATEGORIES)
    .filter(([, meta]) => meta.scope === scope && meta.type === type)
    .map(([name]) => name);
}

export const PAYMENT_METHODS = [
  'Cash',
  'UPI (PhonePe/GPay)',
  'Bank Transfer',
  'Credit / Udhar',
  'Card'
];

export const NOTE_TAGS = ['Farm', 'Family', 'General'];
export const ALERT_TAGS = ['Farm', 'Family', 'Bill/EMI'];
export const REPEAT_OPTIONS = [
  { value: 'none', label: 'Once' },
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' }
];

export function getNextDueDate(dateStr, repeat) {
  if (!dateStr || !repeat || repeat === 'none') return dateStr;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (isNaN(dt.getTime())) return dateStr;
  if (repeat === 'daily') dt.setDate(dt.getDate() + 1);
  else if (repeat === 'weekly') dt.setDate(dt.getDate() + 7);
  else if (repeat === 'monthly') dt.setMonth(dt.getMonth() + 1);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, '0');
  const nd = String(dt.getDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

export function getAlertStatus(alert) {
  if (alert.done) return 'done';
  const today = getTodayISO();
  if (alert.dueDate < today) return 'overdue';
  if (alert.dueDate === today) return 'today';
  return 'upcoming';
}

export function exportTransactionsToCSV(transactions, currencyCode = 'INR') {
  const headers = ['Date', 'Scope', 'Type', 'Title', 'Category', `Amount (${currencyCode})`, 'Payment Method', 'Notes'];
  const escapeCell = (val) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const rows = transactions.map((tx) =>
    [
      tx.date,
      tx.scope === 'farm' ? 'Farm' : 'Family',
      tx.type === 'income' ? 'Income' : 'Expense',
      tx.title,
      tx.category,
      tx.amount,
      tx.paymentMethod,
      tx.notes || ''
    ]
      .map(escapeCell)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Farm_Home_Expenses_${getTodayISO()}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function escapeICSText(text) {
  return String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function downloadAlertAsICS(alert, currencyCode = 'INR') {
  const dateCompact = (alert.dueDate || getTodayISO()).replace(/-/g, '');
  const timeParts = (alert.dueTime || '09:00').split(':');
  const hh = String(Number(timeParts[0] || 9)).padStart(2, '0');
  const mm = String(Number(timeParts[1] || 0)).padStart(2, '0');
  const dtStart = `${dateCompact}T${hh}${mm}00`;

  const endDate = new Date(
    Number(dateCompact.slice(0, 4)),
    Number(dateCompact.slice(4, 6)) - 1,
    Number(dateCompact.slice(6, 8)),
    Number(hh),
    Number(mm) + 30
  );
  const dtEnd = `${endDate.getFullYear()}${String(endDate.getMonth() + 1).padStart(2, '0')}${String(
    endDate.getDate()
  ).padStart(2, '0')}T${String(endDate.getHours()).padStart(2, '0')}${String(endDate.getMinutes()).padStart(2, '0')}00`;

  const now = new Date();
  const dtStamp = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(
    now.getUTCDate()
  ).padStart(2, '0')}T${String(now.getUTCHours()).padStart(2, '0')}${String(now.getUTCMinutes()).padStart(
    2,
    '0'
  )}${String(now.getUTCSeconds()).padStart(2, '0')}Z`;

  let rrule = '';
  if (alert.repeat === 'daily') rrule = 'RRULE:FREQ=DAILY\r\n';
  else if (alert.repeat === 'weekly') rrule = 'RRULE:FREQ=WEEKLY\r\n';
  else if (alert.repeat === 'monthly') rrule = 'RRULE:FREQ=MONTHLY\r\n';

  const descParts = [`Category: ${alert.tag || 'General'}`];
  if (alert.amount && Number(alert.amount) > 0) {
    descParts.push(`Amount: ${formatCurrency(alert.amount, currencyCode)}`);
  }
  if (alert.notes) descParts.push(alert.notes);

  const summary = escapeICSText(
    alert.amount && Number(alert.amount) > 0
      ? `${alert.title} (${formatCurrency(alert.amount, currencyCode)})`
      : alert.title
  );

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Farm and Home Tracker//Daily Alerts//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${alert.id || Date.now()}@farm-home-tracker`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${escapeICSText(descParts.join('\n'))}`,
    rrule.trim(),
    'BEGIN:VALARM',
    'TRIGGER:PT0M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${summary}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT15M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${summary}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ]
    .filter(Boolean)
    .join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const slug = (alert.title || 'reminder').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32);
  a.download = `${slug || 'reminder'}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
