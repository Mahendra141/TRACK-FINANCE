// Realistic seed data for immediate visual delight

const getRecentDate = (daysAgo) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
};

export const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-1',
    title: 'Monthly Salary Deposit',
    amount: 4850.00,
    type: 'income',
    category: 'Income',
    paymentMethod: 'Bank Transfer',
    date: getRecentDate(1),
    notes: 'Primary monthly compensation deposit'
  },
  {
    id: 'tx-2',
    title: 'App Store - iCloud & Apple Music',
    amount: 14.99,
    type: 'expense',
    category: 'Subscriptions',
    paymentMethod: 'Apple Pay',
    date: getRecentDate(1),
    notes: 'Family storage + Lossless audio stream'
  },
  {
    id: 'tx-3',
    title: 'Whole Foods Market',
    amount: 142.50,
    type: 'expense',
    category: 'Food',
    paymentMethod: 'Credit Card',
    date: getRecentDate(2),
    notes: 'Organic groceries & produce'
  },
  {
    id: 'tx-4',
    title: 'Uber Ride to Airport',
    amount: 38.20,
    type: 'expense',
    category: 'Transportation',
    paymentMethod: 'Credit Card',
    date: getRecentDate(3),
    notes: 'Early flight transportation'
  },
  {
    id: 'tx-5',
    title: 'Freelance UI Design Project',
    amount: 1200.00,
    type: 'income',
    category: 'Freelance',
    paymentMethod: 'Bank Transfer',
    date: getRecentDate(4),
    notes: 'Milestone 2 payout'
  },
  {
    id: 'tx-6',
    title: 'Netflix Premium 4K',
    amount: 22.99,
    type: 'expense',
    category: 'Subscriptions',
    paymentMethod: 'Credit Card',
    date: getRecentDate(5),
    notes: 'Monthly streaming plan'
  },
  {
    id: 'tx-7',
    title: 'Electric & Power Grid',
    amount: 98.40,
    type: 'expense',
    category: 'Utilities',
    paymentMethod: 'Debit Card',
    date: getRecentDate(7),
    notes: 'Monthly electricity bill'
  },
  {
    id: 'tx-8',
    title: 'Blue Bottle Specialty Coffee',
    amount: 18.75,
    type: 'expense',
    category: 'Food',
    paymentMethod: 'Apple Pay',
    date: getRecentDate(8),
    notes: 'Single origin espresso beans'
  },
  {
    id: 'tx-9',
    title: 'Equinox Gym Membership',
    amount: 180.00,
    type: 'expense',
    category: 'Health',
    paymentMethod: 'Credit Card',
    date: getRecentDate(10),
    notes: 'Monthly access & personal training pass'
  },
  {
    id: 'tx-10',
    title: 'Keychron Mechanical Keyboard',
    amount: 129.00,
    type: 'expense',
    category: 'Shopping',
    paymentMethod: 'Credit Card',
    date: getRecentDate(12),
    notes: 'Wireless RGB desk setup upgrade'
  }
];

export const INITIAL_BUDGETS = {
  Food: 600,
  Housing: 1800,
  Transportation: 300,
  Subscriptions: 150,
  Shopping: 400,
  Entertainment: 250,
  Utilities: 200,
  Health: 250,
};

export const INITIAL_SUBSCRIPTIONS = [
  {
    id: 'sub-1',
    name: 'Netflix Ultra HD',
    amount: 22.99,
    cycle: 'monthly',
    category: 'Subscriptions',
    nextBilling: getRecentDate(-20),
    active: true,
    color: '#e50914'
  },
  {
    id: 'sub-2',
    name: 'Spotify Premium',
    amount: 11.99,
    cycle: 'monthly',
    category: 'Subscriptions',
    nextBilling: getRecentDate(-12),
    active: true,
    color: '#1db954'
  },
  {
    id: 'sub-3',
    name: 'ChatGPT Plus',
    amount: 20.00,
    cycle: 'monthly',
    category: 'Subscriptions',
    nextBilling: getRecentDate(-5),
    active: true,
    color: '#10a37f'
  },
  {
    id: 'sub-4',
    name: 'iCloud 2TB Storage',
    amount: 9.99,
    cycle: 'monthly',
    category: 'Subscriptions',
    nextBilling: getRecentDate(-18),
    active: true,
    color: '#38bdf8'
  },
  {
    id: 'sub-5',
    name: 'Equinox Fitness Club',
    amount: 180.00,
    cycle: 'monthly',
    category: 'Health',
    nextBilling: getRecentDate(-2),
    active: true,
    color: '#34d399'
  }
];
