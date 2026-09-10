import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  loadFromStorage,
  saveToStorage,
  exportBackupData,
  clearAllStorage,
} from '../utils/storage';
import {
  INITIAL_TRANSACTIONS,
  INITIAL_BUDGETS,
  INITIAL_SUBSCRIPTIONS,
} from '../utils/initialData';

const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() =>
    loadFromStorage('aura_finance_transactions_v1', INITIAL_TRANSACTIONS)
  );

  const [budgets, setBudgets] = useState(() =>
    loadFromStorage('aura_finance_budgets_v1', INITIAL_BUDGETS)
  );

  const [subscriptions, setSubscriptions] = useState(() =>
    loadFromStorage('aura_finance_subscriptions_v1', INITIAL_SUBSCRIPTIONS)
  );

  const [currency, setCurrency] = useState(() =>
    loadFromStorage('aura_finance_currency_v1', 'USD')
  );

  const [activeTab, setActiveTab] = useState('overview');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync to local storage on changes
  useEffect(() => {
    saveToStorage('aura_finance_transactions_v1', transactions);
  }, [transactions]);

  useEffect(() => {
    saveToStorage('aura_finance_budgets_v1', budgets);
  }, [budgets]);

  useEffect(() => {
    saveToStorage('aura_finance_subscriptions_v1', subscriptions);
  }, [subscriptions]);

  useEffect(() => {
    saveToStorage('aura_finance_currency_v1', currency);
  }, [currency]);

  // Toast Helper
  const showToast = (msg, type = 'success') => {
    setToastMessage({ text: msg, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti triggered');
    }
  };

  // Transaction Actions
  const addTransaction = (newTx) => {
    const item = {
      ...newTx,
      id: `tx-${Date.now()}`,
      amount: parseFloat(newTx.amount) || 0,
      date: newTx.date || new Date().toISOString().split('T')[0]
    };
    setTransactions((prev) => [item, ...prev]);
    showToast(newTx.type === 'income' ? 'Income logged successfully!' : 'Expense added');
    if (newTx.type === 'income' && parseFloat(newTx.amount) >= 500) {
      triggerCelebration();
    }
  };

  const updateTransaction = (id, updatedFields) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields, amount: parseFloat(updatedFields.amount) || 0 } : t))
    );
    showToast('Transaction updated');
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    showToast('Transaction removed', 'info');
  };

  // Budget Actions
  const updateBudget = (category, limit) => {
    const val = parseFloat(limit);
    setBudgets((prev) => ({
      ...prev,
      [category]: isNaN(val) ? 0 : val
    }));
    showToast(`${category} budget set to limit`);
  };

  // Subscription Actions
  const addSubscription = (newSub) => {
    const item = {
      ...newSub,
      id: `sub-${Date.now()}`,
      amount: parseFloat(newSub.amount) || 0,
      active: true
    };
    setSubscriptions((prev) => [item, ...prev]);
    showToast('Subscription added to tracker');
  };

  const toggleSubscription = (id) => {
    setSubscriptions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
    showToast('Subscription status updated');
  };

  const deleteSubscription = (id) => {
    setSubscriptions((prev) => prev.filter((s) => s.id !== id));
    showToast('Subscription removed', 'info');
  };

  // Reset to default seed data
  const resetToDemoData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setBudgets(INITIAL_BUDGETS);
    setSubscriptions(INITIAL_SUBSCRIPTIONS);
    setCurrency('USD');
    showToast('Demo data restored');
  };

  // Clear all data
  const clearAllData = () => {
    clearAllStorage();
    setTransactions([]);
    setBudgets({});
    setSubscriptions([]);
    showToast('All app storage cleared', 'info');
  };

  // Export Data
  const exportBackup = () => {
    exportBackupData({
      transactions,
      budgets,
      subscriptions,
      currency,
      exportedAt: new Date().toISOString()
    });
    showToast('Backup JSON downloaded');
  };

  // Import Data
  const importBackup = (jsonString) => {
    try {
      const data = JSON.parse(jsonString);
      if (data.transactions) setTransactions(data.transactions);
      if (data.budgets) setBudgets(data.budgets);
      if (data.subscriptions) setSubscriptions(data.subscriptions);
      if (data.currency) setCurrency(data.currency);
      showToast('Data imported successfully!');
      triggerCelebration();
    } catch (e) {
      showToast('Invalid backup JSON file', 'error');
    }
  };

  // Financial Computations
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + (t.amount || 0), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + (t.amount || 0), 0);

  const netBalance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? Math.max(0, ((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  const monthlyRecurringExpense = subscriptions
    .filter((s) => s.active)
    .reduce((acc, s) => {
      const val = s.amount || 0;
      return acc + (s.cycle === 'yearly' ? val / 12 : val);
    }, 0);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budgets,
        subscriptions,
        currency,
        setCurrency,
        activeTab,
        setActiveTab,
        isAddModalOpen,
        setIsAddModalOpen,
        editingTransaction,
        setEditingTransaction,
        toastMessage,
        showToast,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        updateBudget,
        addSubscription,
        toggleSubscription,
        deleteSubscription,
        resetToDemoData,
        clearAllData,
        exportBackup,
        importBackup,
        totalIncome,
        totalExpense,
        netBalance,
        savingsRate,
        monthlyRecurringExpense,
        triggerCelebration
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
