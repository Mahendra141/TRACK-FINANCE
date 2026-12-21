import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate, CATEGORIES } from '../utils/formatters';
import CategoryIcon from './CategoryIcon';
import {
  TrendingUp,
  TrendingDown,
  Sprout,
  Home,
  Plus,
  NotebookPen,
  Bell,
  BarChart3,
  Pin,
  ChevronRight,
  AlertTriangle
} from 'lucide-react';

export default function OverviewTab() {
  const {
    transactions,
    notes,
    currency,
    summary,
    openQuickAdd,
    openHistoryWith,
    setActiveTab,
    setEditingTransaction,
    setIsAddModalOpen
  } = useFinance();

  const currentMonthName = new Date().toLocaleDateString('en-IN', { month: 'long' });
  const recentTx = transactions.slice(0, 5);
  const pinnedNotes = notes.filter((n) => n.pinned).slice(0, 2);
  const hasOverdue = summary.overdueAlerts.length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Hero Monthly Card */}
      <div className="hero-card">
        <div className="hero-top">
          <span className="hero-label">{currentMonthName} Balance</span>
          <span className="hero-today-pill">
            Today: {formatCurrency(summary.todayExpense, currency)}
          </span>
        </div>

        <div className="hero-amount">
          {summary.monthBalance < 0 ? '-' : ''}
          {formatCurrency(Math.abs(summary.monthBalance), currency)}
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-lbl">
              <TrendingUp size={13} /> Income (Month)
            </span>
            <span className="hero-stat-val">+{formatCurrency(summary.monthIncome, currency)}</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-lbl">
              <TrendingDown size={13} /> Spent (Month)
            </span>
            <span className="hero-stat-val">-{formatCurrency(summary.monthExpense, currency)}</span>
          </div>
        </div>
      </div>

      {/* Due / Overdue Alert Banner */}
      {summary.dueAlertCount > 0 && (
        <div
          className={`alert-strip ${hasOverdue ? 'overdue' : ''}`}
          onClick={() => setActiveTab('alerts')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
            <AlertTriangle
              size={19}
              color={hasOverdue ? 'var(--expense)' : 'var(--warn)'}
              style={{ flexShrink: 0 }}
            />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.86rem', fontWeight: 800 }}>
                {hasOverdue
                  ? `${summary.overdueAlerts.length} Overdue Alert${summary.overdueAlerts.length > 1 ? 's' : ''}`
                  : `${summary.todayAlerts.length} Alert${summary.todayAlerts.length > 1 ? 's' : ''} Today`}
              </div>
              <div
                style={{
                  fontSize: '0.74rem',
                  color: 'var(--text-secondary)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {(summary.overdueAlerts[0] || summary.todayAlerts[0])?.title}
              </div>
            </div>
          </div>
          <ChevronRight size={18} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
        </div>
      )}

      {/* Farm vs Family Split */}
      <div className="split-grid">
        <button className="split-card" onClick={() => openHistoryWith('farm', 'all')}>
          <div className="split-head">
            <span className="split-dot" style={{ background: 'var(--farm-soft)', color: 'var(--farm)' }}>
              <Sprout size={15} />
            </span>
            <span>Farm Spent</span>
          </div>
          <div className="split-amount" style={{ color: 'var(--farm)' }}>
            {formatCurrency(summary.monthFarmExpense, currency)}
          </div>
          <div className="split-sub">
            Earned {formatCurrency(summary.monthFarmIncome, currency)}
          </div>
        </button>

        <button className="split-card" onClick={() => openHistoryWith('family', 'all')}>
          <div className="split-head">
            <span className="split-dot" style={{ background: 'var(--family-soft)', color: 'var(--family)' }}>
              <Home size={15} />
            </span>
            <span>Family Spent</span>
          </div>
          <div className="split-amount" style={{ color: 'var(--family)' }}>
            {formatCurrency(summary.monthFamilyExpense, currency)}
          </div>
          <div className="split-sub">
            Earned {formatCurrency(summary.monthFamilyIncome, currency)}
          </div>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="quick-grid">
        <button
          className="quick-tile"
          onClick={() => openQuickAdd({ type: 'expense', scope: 'farm' })}
        >
          <span className="quick-tile-icon" style={{ background: 'var(--farm-soft)', color: 'var(--farm)' }}>
            <Plus size={19} strokeWidth={2.6} />
          </span>
          <span>Farm Spend</span>
        </button>

        <button
          className="quick-tile"
          onClick={() => openQuickAdd({ type: 'expense', scope: 'family' })}
        >
          <span className="quick-tile-icon" style={{ background: 'var(--family-soft)', color: 'var(--family)' }}>
            <Plus size={19} strokeWidth={2.6} />
          </span>
          <span>Home Spend</span>
        </button>

        <button className="quick-tile" onClick={() => setActiveTab('notes')}>
          <span className="quick-tile-icon" style={{ background: 'var(--warn-soft)', color: 'var(--warn)' }}>
            <NotebookPen size={18} />
          </span>
          <span>Add Note</span>
        </button>

        <button className="quick-tile" onClick={() => setActiveTab('reports')}>
          <span className="quick-tile-icon" style={{ background: 'var(--bg-subtle)', color: 'var(--text-main)' }}>
            <BarChart3 size={18} />
          </span>
          <span>Reports</span>
        </button>
      </div>

      {/* Udhar / Credit Reminder Pill if any */}
      {summary.totalCreditPending > 0 && (
        <div
          className="card"
          style={{
            padding: '11px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.8rem',
            cursor: 'pointer'
          }}
          onClick={() => openHistoryWith('all', 'udhar')}
        >
          <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
            Credit / Udhar logged total
          </span>
          <strong style={{ color: 'var(--warn)' }}>
            {formatCurrency(summary.totalCreditPending, currency)}
          </strong>
        </div>
      )}

      {/* Pinned Notes Preview */}
      {pinnedNotes.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="section-head">
            <h3 className="section-title">
              <Pin size={16} color="var(--warn)" /> Pinned Notes
            </h3>
            <button className="link-btn" onClick={() => setActiveTab('notes')}>
              All Notes
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {pinnedNotes.map((note) => (
              <div
                key={note.id}
                className="card"
                style={{ padding: '12px 14px', cursor: 'pointer' }}
                onClick={() => setActiveTab('notes')}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <strong style={{ fontSize: '0.88rem' }}>{note.title}</strong>
                  <span className={`scope-badge ${note.tag === 'Farm' ? 'farm' : note.tag === 'Family' ? 'family' : 'general'}`}>
                    {note.tag}
                  </span>
                </div>
                {note.content && (
                  <p
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--text-secondary)',
                      marginTop: '4px',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}
                  >
                    {note.content}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Entries */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="section-head">
          <h3 className="section-title">Recent Entries</h3>
          <button className="link-btn" onClick={() => setActiveTab('transactions')}>
            See All
          </button>
        </div>

        {recentTx.length === 0 ? (
          <div className="card empty-box">
            <Bell size={24} color="var(--text-muted)" />
            <p>No entries yet. Tap the <strong>+</strong> button below to add today&apos;s spending.</p>
          </div>
        ) : (
          <div className="tx-list">
            {recentTx.map((tx) => {
              const cat = CATEGORIES[tx.category] || { icon: 'Tag', color: '#64748b', bg: 'rgba(100,116,139,0.14)' };
              return (
                <div
                  key={tx.id}
                  className="tx-item"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    setEditingTransaction(tx);
                    setIsAddModalOpen(true);
                  }}
                >
                  <div className="tx-left">
                    <div className="tx-icon" style={{ background: cat.bg, color: cat.color }}>
                      <CategoryIcon name={cat.icon} size={19} />
                    </div>
                    <div className="tx-info">
                      <span className="tx-title">{tx.title}</span>
                      <span className="tx-meta">
                        <span className={`scope-badge ${tx.scope === 'farm' ? 'farm' : 'family'}`}>
                          {tx.scope === 'farm' ? 'Farm' : 'Family'}
                        </span>
                        <span>{formatDate(tx.date)}</span>
                        <span>•</span>
                        <span>{tx.paymentMethod.replace(' (PhonePe/GPay)', '')}</span>
                      </span>
                    </div>
                  </div>
                  <div className="tx-right">
                    <span className={`tx-amount ${tx.type === 'income' ? 'text-income' : 'text-expense'}`}>
                      {tx.type === 'income' ? '+' : '-'}
                      {formatCurrency(tx.amount, currency)}
                    </span>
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
