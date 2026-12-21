import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  exportBackupData,
  clearAllStorage
} from '../utils/storage';
import {
  INITIAL_TRANSACTIONS,
  INITIAL_NOTES,
  INITIAL_ALERTS,
  INITIAL_BUDGETS
} from '../utils/initialData';
import {
  getTodayISO,
  getCurrentMonthISO,
  getNextDueDate,
  getAlertStatus,
  exportTransactionsToCSV
} from '../utils/formatters';

const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() =>
    loadFromStorage(STORAGE_KEYS.TRANSACTIONS, INITIAL_TRANSACTIONS)
  );
  const [notes, setNotes] = useState(() =>
    loadFromStorage(STORAGE_KEYS.NOTES, INITIAL_NOTES)
  );
  const [alerts, setAlerts] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ALERTS, INITIAL_ALERTS)
  );
  const [budgets, setBudgets] = useState(() =>
    loadFromStorage(STORAGE_KEYS.BUDGETS, INITIAL_BUDGETS)
  );
  const [currency, setCurrency] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CURRENCY, 'INR')
  );
  const [theme, setTheme] = useState(() =>
    loadFromStorage(STORAGE_KEYS.THEME, 'light')
  );
  const [notifyEnabled, setNotifyEnabled] = useState(() =>
    loadFromStorage(STORAGE_KEYS.NOTIFY_ENABLED, false)
  );

  const [activeTab, setActiveTab] = useState('overview');
  const [historyFilter, setHistoryFilter] = useState({ scope: 'all', type: 'all' });
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addModalDefaults, setAddModalDefaults] = useState(null);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const openHistoryWith = (scope = 'all', type = 'all') => {
    setHistoryFilter({ scope, type });
    setActiveTab('transactions');
  };

  // Sync theme to document root for CSS variables & status bar tint
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0f1714' : '#059669');
    }
    const metaStatus = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (metaStatus) {
      metaStatus.setAttribute('content', theme === 'dark' ? 'black-translucent' : 'default');
    }
    saveToStorage(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions), [transactions]);
  useEffect(() => saveToStorage(STORAGE_KEYS.NOTES, notes), [notes]);
  useEffect(() => saveToStorage(STORAGE_KEYS.ALERTS, alerts), [alerts]);
  useEffect(() => saveToStorage(STORAGE_KEYS.BUDGETS, budgets), [budgets]);
  useEffect(() => saveToStorage(STORAGE_KEYS.CURRENCY, currency), [currency]);
  useEffect(() => saveToStorage(STORAGE_KEYS.NOTIFY_ENABLED, notifyEnabled), [notifyEnabled]);

  const showToast = (msg, type = 'success') => {
    const id = Date.now();
    setToastMessage({ text: msg, type, id });
    setTimeout(() => {
      setToastMessage((prev) => (prev && prev.id === id ? null : prev));
    }, 3000);
  };

  // Optional live browser notification check while app is open
  useEffect(() => {
    if (!notifyEnabled || typeof Notification === 'undefined' || Notification.permission !== 'granted') {
      return;
    }
    const checkDue = () => {
      const now = new Date();
      const today = getTodayISO();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      alerts.forEach((a) => {
        if (a.done || a.dueDate !== today || a.dueTime !== hhmm) return;
        const firedKey = `fh_fired_${a.id}_${today}_${hhmm}`;
        if (!sessionStorage.getItem(firedKey)) {
          sessionStorage.setItem(firedKey, '1');
          try {
            new Notification(`Reminder: ${a.title}`, {
              body: a.notes || `${a.tag} alert`,
              icon: './icon-192.png'
            });
          } catch {
            // Safari on some iOS versions requires service worker notification
          }
        }
      });
    };
    const interval = setInterval(checkDue, 25000);
    return () => clearInterval(interval);
  }, [notifyEnabled, alerts]);

  const toggleBrowserNotifications = async () => {
    if (notifyEnabled) {
      setNotifyEnabled(false);
      showToast('In-app reminders turned off', 'info');
      return;
    }
    if (typeof Notification === 'undefined') {
      showToast('Use "Add to Calendar" for iPhone alarms', 'info');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        setNotifyEnabled(true);
        showToast('Live browser alerts enabled!');
      } else {
        showToast('Permission denied — use Calendar export', 'error');
      }
    } catch {
      showToast('Use "Add to Calendar" for iPhone alarms', 'info');
    }
  };

  const openQuickAdd = (defaults = null) => {
    setEditingTransaction(null);
    setAddModalDefaults(defaults);
    setIsAddModalOpen(true);
  };

  // Transactions CRUD
  const addTransaction = (newTx) => {
    const item = {
      ...newTx,
      id: `tx-${Date.now()}`,
      amount: parseFloat(newTx.amount) || 0,
      scope: newTx.scope === 'farm' ? 'farm' : 'family',
      date: newTx.date || getTodayISO()
    };
    setTransactions((prev) => [item, ...prev].sort((a, b) => (b.date || '').localeCompare(a.date || '')));
    showToast(item.type === 'income' ? 'Income saved' : 'Expense saved');
  };

  const updateTransaction = (id, updatedFields) => {
    setTransactions((prev) =>
      prev
        .map((t) =>
          t.id === id
            ? {
                ...t,
                ...updatedFields,
                amount: parseFloat(updatedFields.amount) || 0,
                scope: updatedFields.scope === 'farm' ? 'farm' : 'family'
              }
            : t
        )
        .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    );
    showToast('Entry updated');
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    showToast('Entry deleted', 'info');
  };

  // Notes CRUD
  const addNote = (note) => {
    const item = {
      id: `note-${Date.now()}`,
      title: note.title.trim() || 'Quick Note',
      content: note.content || '',
      tag: note.tag || 'General',
      pinned: Boolean(note.pinned),
      updatedAt: new Date().toISOString()
    };
    setNotes((prev) => [item, ...prev]);
    showToast('Note saved');
  };

  const updateNote = (id, fields) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...fields, updatedAt: new Date().toISOString() } : n))
    );
    showToast('Note updated');
  };

  const togglePinNote = (id) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)));
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    showToast('Note deleted', 'info');
  };

  // Alerts CRUD
  const addAlert = (alert) => {
    const item = {
      id: `alert-${Date.now()}`,
      title: alert.title.trim(),
      notes: alert.notes || '',
      tag: alert.tag || 'Farm',
      amount: alert.amount ? parseFloat(alert.amount) || '' : '',
      dueDate: alert.dueDate || getTodayISO(),
      dueTime: alert.dueTime || '09:00',
      repeat: alert.repeat || 'none',
      done: false
    };
    setAlerts((prev) => [item, ...prev]);
    showToast('Alert saved');
    return item;
  };

  const updateAlert = (id, fields) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, ...fields, amount: fields.amount ? parseFloat(fields.amount) || '' : '' }
          : a
      )
    );
    showToast('Alert updated');
  };

  const toggleAlertDone = (id) => {
    setAlerts((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        if (!a.done && a.repeat && a.repeat !== 'none') {
          const nextDate = getNextDueDate(a.dueDate, a.repeat);
          showToast(`Done! Next alert set for ${nextDate}`);
          return { ...a, dueDate: nextDate, done: false };
        }
        showToast(!a.done ? 'Marked as done' : 'Alert reopened', 'info');
        return { ...a, done: !a.done };
      })
    );
  };

  const completeAlertAndLog = (alert) => {
    if (alert.amount && Number(alert.amount) > 0) {
      const isFarm = alert.tag === 'Farm';
      addTransaction({
        title: alert.title,
        amount: alert.amount,
        type: 'expense',
        scope: isFarm ? 'farm' : 'family',
        category: isFarm ? 'Farm Other' : alert.tag === 'Bill/EMI' ? 'Loan / EMI' : 'Family Other',
        paymentMethod: 'Cash',
        date: getTodayISO(),
        notes: alert.notes ? `From alert: ${alert.notes}` : 'Logged from alert'
      });
    }
    toggleAlertDone(alert.id);
  };

  const deleteAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    showToast('Alert deleted', 'info');
  };

  // Budgets
  const updateBudgets = (nextBudgets) => {
    setBudgets((prev) => ({ ...prev, ...nextBudgets }));
    showToast('Monthly limit updated');
  };

  // Backup / CSV / Reset
  const exportBackup = () => {
    exportBackupData({
      app: 'Farm & Home Daily Tracker',
      version: 1,
      transactions,
      notes,
      alerts,
      budgets,
      currency,
      exportedAt: new Date().toISOString()
    });
    showToast('Backup JSON downloaded');
  };

  const exportCSV = () => {
    exportTransactionsToCSV(transactions, currency);
    showToast('CSV spreadsheet downloaded');
  };

  const importBackup = (jsonString) => {
    try {
      const data = JSON.parse(jsonString);
      if (Array.isArray(data.transactions)) setTransactions(data.transactions);
      if (Array.isArray(data.notes)) setNotes(data.notes);
      if (Array.isArray(data.alerts)) setAlerts(data.alerts);
      if (data.budgets && typeof data.budgets === 'object') setBudgets(data.budgets);
      if (data.currency) setCurrency(data.currency);
      showToast('Backup restored!');
    } catch {
      showToast('Invalid backup file', 'error');
    }
  };

  const resetToDemoData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setNotes(INITIAL_NOTES);
    setAlerts(INITIAL_ALERTS);
    setBudgets(INITIAL_BUDGETS);
    setCurrency('INR');
    showToast('Sample data loaded');
  };

  const clearAllData = () => {
    clearAllStorage();
    setTransactions([]);
    setNotes([]);
    setAlerts([]);
    setBudgets({ farmMonthly: 0, familyMonthly: 0 });
    showToast('All data cleared', 'info');
  };

  // Derived Financial Summaries
  const summary = useMemo(() => {
    const today = getTodayISO();
    const thisMonth = getCurrentMonthISO();

    let todayExpense = 0;
    let monthIncome = 0;
    let monthExpense = 0;
    let monthFarmExpense = 0;
    let monthFamilyExpense = 0;
    let monthFarmIncome = 0;
    let monthFamilyIncome = 0;
    let totalCreditPending = 0;

    transactions.forEach((tx) => {
      const amt = Number(tx.amount) || 0;
      const scope = tx.scope === 'farm' ? 'farm' : 'family';

      if (tx.type === 'expense' && tx.date === today) {
        todayExpense += amt;
      }
      if (tx.type === 'expense' && tx.paymentMethod === 'Credit / Udhar') {
        totalCreditPending += amt;
      }
      if ((tx.date || '').startsWith(thisMonth)) {
        if (tx.type === 'income') {
          monthIncome += amt;
          if (scope === 'farm') monthFarmIncome += amt;
          else monthFamilyIncome += amt;
        } else {
          monthExpense += amt;
          if (scope === 'farm') monthFarmExpense += amt;
          else monthFamilyExpense += amt;
        }
      }
    });

    const overdueAlerts = alerts.filter((a) => getAlertStatus(a) === 'overdue');
    const todayAlerts = alerts.filter((a) => getAlertStatus(a) === 'today');
    const dueAlertCount = overdueAlerts.length + todayAlerts.length;

    return {
      todayExpense,
      monthIncome,
      monthExpense,
      monthBalance: monthIncome - monthExpense,
      monthFarmExpense,
      monthFamilyExpense,
      monthFarmIncome,
      monthFamilyIncome,
      totalCreditPending,
      overdueAlerts,
      todayAlerts,
      dueAlertCount
    };
  }, [transactions, alerts]);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        notes,
        alerts,
        budgets,
        currency,
        setCurrency,
        theme,
        setTheme,
        toggleTheme: () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
        notifyEnabled,
        toggleBrowserNotifications,
        activeTab,
        setActiveTab,
        historyFilter,
        setHistoryFilter,
        openHistoryWith,
        isAddModalOpen,
        setIsAddModalOpen,
        addModalDefaults,
        setAddModalDefaults,
        openQuickAdd,
        editingTransaction,
        setEditingTransaction,
        toastMessage,
        showToast,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        addNote,
        updateNote,
        togglePinNote,
        deleteNote,
        addAlert,
        updateAlert,
        toggleAlertDone,
        completeAlertAndLog,
        deleteAlert,
        updateBudgets,
        exportBackup,
        exportCSV,
        importBackup,
        resetToDemoData,
        clearAllData,
        summary
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
