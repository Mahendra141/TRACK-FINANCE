import { getRelativeDateISO } from './formatters';

// Realistic starter examples for Farming & Family daily tracking.
// Users can clear all data in one tap from Settings anytime.

export const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-fh-1',
    title: 'Urea & DAP Fertilizer (2 Bags)',
    amount: 2700,
    type: 'expense',
    scope: 'farm',
    category: 'Fertilizer',
    paymentMethod: 'Cash',
    date: getRelativeDateISO(0),
    notes: 'For north plot paddy crop'
  },
  {
    id: 'tx-fh-2',
    title: 'Morning Groceries & Vegetables',
    amount: 460,
    type: 'expense',
    scope: 'family',
    category: 'Groceries',
    paymentMethod: 'UPI (PhonePe/GPay)',
    date: getRelativeDateISO(0),
    notes: 'Rice, dal, oil & vegetables'
  },
  {
    id: 'tx-fh-3',
    title: 'Milk Collection Payment',
    amount: 3200,
    type: 'income',
    scope: 'farm',
    category: 'Milk / Dairy',
    paymentMethod: 'Bank Transfer',
    date: getRelativeDateISO(-1),
    notes: 'Weekly dairy cooperative payout'
  },
  {
    id: 'tx-fh-4',
    title: 'Field Workers (3 Helpers)',
    amount: 1500,
    type: 'expense',
    scope: 'farm',
    category: 'Labor',
    paymentMethod: 'Cash',
    date: getRelativeDateISO(-1),
    notes: 'Weeding & bund cleaning'
  },
  {
    id: 'tx-fh-5',
    title: 'Tractor Diesel',
    amount: 1850,
    type: 'expense',
    scope: 'farm',
    category: 'Diesel',
    paymentMethod: 'UPI (PhonePe/GPay)',
    date: getRelativeDateISO(-3),
    notes: '20 litres diesel for ploughing'
  },
  {
    id: 'tx-fh-6',
    title: 'Home Electricity Bill',
    amount: 920,
    type: 'expense',
    scope: 'family',
    category: 'Bills',
    paymentMethod: 'UPI (PhonePe/GPay)',
    date: getRelativeDateISO(-4),
    notes: 'Monthly power bill'
  },
  {
    id: 'tx-fh-7',
    title: 'Medical Store & Checkup',
    amount: 650,
    type: 'expense',
    scope: 'family',
    category: 'Health',
    paymentMethod: 'Cash',
    date: getRelativeDateISO(-6),
    notes: 'Tablets for parents'
  },
  {
    id: 'tx-fh-8',
    title: 'Local Vegetable Harvest Sale',
    amount: 8500,
    type: 'income',
    scope: 'farm',
    category: 'Crop Sale',
    paymentMethod: 'Cash',
    date: getRelativeDateISO(-7),
    notes: 'Tomato & chili crates at mandi'
  }
];

export const INITIAL_NOTES = [
  {
    id: 'note-fh-1',
    title: 'North Plot Spray Schedule',
    content: 'Check leaves after 3 days of rainfall. Next pesticide spray planned for early morning around 7 AM when wind is low.',
    tag: 'Farm',
    pinned: true,
    updatedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString()
  },
  {
    id: 'note-fh-2',
    title: 'Udhar / Credit to Track',
    content: 'Ramesh fertilizer shop: ₹1,200 pending (will settle after next milk payout).',
    tag: 'Farm',
    pinned: true,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
  },
  {
    id: 'note-fh-3',
    title: 'Monthly Home Shopping List',
    content: 'Cooking oil 2L, sugar 2kg, tea powder, soap, notebooks for kids.',
    tag: 'Family',
    pinned: false,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString()
  }
];

export const INITIAL_ALERTS = [
  {
    id: 'alert-fh-1',
    title: 'Water pump motor check & irrigation',
    notes: 'Run east borewell line for 2 hours',
    tag: 'Farm',
    amount: '',
    dueDate: getRelativeDateISO(0),
    dueTime: '06:30',
    repeat: 'daily',
    done: false
  },
  {
    id: 'alert-fh-2',
    title: 'Pay Ramesh fertilizer balance',
    notes: 'Pending credit from last week',
    tag: 'Bill/EMI',
    amount: 1200,
    dueDate: getRelativeDateISO(2),
    dueTime: '10:00',
    repeat: 'none',
    done: false
  },
  {
    id: 'alert-fh-3',
    title: 'School fee & bus pass',
    notes: 'Pay before the 10th of next month',
    tag: 'Family',
    amount: 2500,
    dueDate: getRelativeDateISO(6),
    dueTime: '09:30',
    repeat: 'monthly',
    done: false
  }
];

export const INITIAL_BUDGETS = {
  farmMonthly: 20000,
  familyMonthly: 12000
};
