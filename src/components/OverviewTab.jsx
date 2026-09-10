import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate, CATEGORIES } from '../utils/formatters';
import {
  TrendingUp,
  TrendingDown,
  PlusCircle,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Zap,
  Activity,
  Layers
} from 'lucide-react';

export default function OverviewTab() {
  const {
    transactions,
    currency,
    netBalance,
    totalIncome,
    totalExpense,
    savingsRate,
    monthlyRecurringExpense,
    setIsAddModalOpen,
    setActiveTab,
    deleteTransaction,
    setEditingTransaction
  } = useFinance();

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Hero Financial Summary Card */}
      <div className="hero-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span className="hero-label">Net Available Wealth</span>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '999px',
              background: 'rgba(52, 211, 153, 0.15)',
              color: '#34d399',
              border: '1px solid rgba(52, 211, 153, 0.3)'
            }}
          >
            {savingsRate.toFixed(1)}% Saved
          </span>
        </div>

        <div className="hero-amount">{formatCurrency(netBalance, currency)}</div>

        <div className="hero-grid">
          <div className="hero-stat-item">
            <span className="stat-lbl" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <TrendingUp size={12} color="#34d399" /> Income
            </span>
            <span className="stat-val text-income">+{formatCurrency(totalIncome, currency)}</span>
          </div>

          <div className="hero-stat-item">
            <span className="stat-lbl" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <TrendingDown size={12} color="#f43f5e" /> Expenses
            </span>
            <span className="stat-val text-expense">-{formatCurrency(totalExpense, currency)}</span>
          </div>
        </div>
      </div>

      {/* Quick Action Grid */}
      <div className="quick-actions-row">
        <button
          className="action-btn btn-primary"
          onClick={() => setIsAddModalOpen(true)}
        >
          <PlusCircle size={18} />
          <span>New Entry</span>
        </button>

        <button
          className="action-btn btn-secondary"
          onClick={() => setActiveTab('budgets')}
        >
          <Zap size={18} color="#38bdf8" />
          <span>Check Budgets</span>
        </button>
      </div>

      {/* Monthly Recurring Subscription Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer'
        }}
        onClick={() => setActiveTab('subscriptions')}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'rgba(192, 132, 252, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#c084fc'
            }}
          >
            <CreditCard size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>Monthly Subscriptions</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              {formatCurrency(monthlyRecurringExpense, currency)} / month recurring
            </div>
          </div>
        </div>
        <ArrowRight size={18} color="var(--text-muted)" />
      </div>

      {/* Recent Activity Feed Header */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="#38bdf8" />
            Recent Activity
          </h3>
          <button
            onClick={() => setActiveTab('transactions')}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent-cyan)',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            See All
          </button>
        </div>

        {recentTransactions.length === 0 ? (
          <div className="glass-panel" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No transactions yet. Tap <strong>New Entry</strong> to log one!
          </div>
        ) : (
          <div className="tx-list">
            {recentTransactions.map((tx) => {
              const catMeta = CATEGORIES[tx.category] || CATEGORIES.Other;
              return (
                <div key={tx.id} className="tx-item">
                  <div className="tx-left">
                    <div
                      className="tx-icon-box"
                      style={{ background: catMeta.bg, color: catMeta.color }}
                    >
                      <Layers size={20} />
                    </div>
                    <div className="tx-details">
                      <span className="tx-title">{tx.title}</span>
                      <span className="tx-sub">
                        <span>{formatDate(tx.date)}</span>
                        <span>•</span>
                        <span>{tx.paymentMethod}</span>
                      </span>
                    </div>
                  </div>

                  <div className="tx-right">
                    <span className={`tx-amount ${tx.type === 'income' ? 'text-income' : 'text-expense'}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                    </span>
                    <button
                      onClick={() => {
                        setEditingTransaction(tx);
                        setIsAddModalOpen(true);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        fontSize: '0.72rem',
                        cursor: 'pointer'
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
