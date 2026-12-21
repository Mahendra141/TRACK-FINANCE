import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate, CATEGORIES } from '../utils/formatters';
import CategoryIcon from './CategoryIcon';
import { Search, Download, Trash2, Edit3, Sprout, Home } from 'lucide-react';

export default function TransactionsTab() {
  const {
    transactions,
    currency,
    historyFilter,
    setHistoryFilter,
    deleteTransaction,
    setEditingTransaction,
    setIsAddModalOpen,
    exportCSV
  } = useFinance();

  const [searchQuery, setSearchQuery] = useState('');
  const scopeFilter = historyFilter.scope;
  const typeFilter = historyFilter.type;
  const setScopeFilter = (scope) => setHistoryFilter((prev) => ({ ...prev, scope }));
  const setTypeFilter = (type) => setHistoryFilter((prev) => ({ ...prev, type }));

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return transactions.filter((tx) => {
      const matchesScope = scopeFilter === 'all' || tx.scope === scopeFilter;
      const matchesType =
        typeFilter === 'all' ||
        (typeFilter === 'udhar' ? tx.paymentMethod === 'Credit / Udhar' : tx.type === typeFilter);
      const matchesSearch =
        !q ||
        (tx.title || '').toLowerCase().includes(q) ||
        (tx.category || '').toLowerCase().includes(q) ||
        (tx.notes || '').toLowerCase().includes(q) ||
        (tx.paymentMethod || '').toLowerCase().includes(q);
      return matchesScope && matchesType && matchesSearch;
    });
  }, [transactions, searchQuery, scopeFilter, typeFilter]);

  const filteredTotals = useMemo(() => {
    let income = 0;
    let expense = 0;
    filtered.forEach((t) => {
      if (t.type === 'income') income += Number(t.amount) || 0;
      else expense += Number(t.amount) || 0;
    });
    return { income, expense };
  }, [filtered]);

  // Group filtered entries by date
  const grouped = useMemo(() => {
    const map = {};
    filtered.forEach((tx) => {
      const key = tx.date || 'Other';
      if (!map[key]) map[key] = [];
      map[key].push(tx);
    });
    return Object.entries(map).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Search + Export Row */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <div className="search-wrap" style={{ flex: 1 }}>
          <Search size={17} className="search-icon" />
          <input
            type="text"
            className="form-input"
            placeholder="Search item, category, note..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ padding: '11px 14px 11px 40px' }}
          />
        </div>
        <button
          className="icon-btn"
          onClick={exportCSV}
          title="Export CSV for Excel / WhatsApp"
          aria-label="Export CSV"
          style={{ width: '44px', height: '44px' }}
        >
          <Download size={18} />
        </button>
      </div>

      {/* Scope Pills */}
      <div className="pill-row">
        <button
          className={`pill-btn ${scopeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setScopeFilter('all')}
        >
          All
        </button>
        <button
          className={`pill-btn ${scopeFilter === 'farm' ? 'active' : ''}`}
          onClick={() => setScopeFilter('farm')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
        >
          <Sprout size={14} /> Farm
        </button>
        <button
          className={`pill-btn ${scopeFilter === 'family' ? 'active-family' : ''}`}
          onClick={() => setScopeFilter('family')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
        >
          <Home size={14} /> Family
        </button>
        <span style={{ width: '1px', height: '20px', background: 'var(--border)', flexShrink: 0 }} />
        <button
          className={`pill-btn ${typeFilter === 'expense' ? 'active-expense' : ''}`}
          onClick={() => setTypeFilter(typeFilter === 'expense' ? 'all' : 'expense')}
        >
          Spent
        </button>
        <button
          className={`pill-btn ${typeFilter === 'income' ? 'active' : ''}`}
          onClick={() => setTypeFilter(typeFilter === 'income' ? 'all' : 'income')}
        >
          Income
        </button>
        <button
          className={`pill-btn ${typeFilter === 'udhar' ? 'active-expense' : ''}`}
          onClick={() => setTypeFilter(typeFilter === 'udhar' ? 'all' : 'udhar')}
        >
          Udhar
        </button>
      </div>

      {/* Totals Strip */}
      <div
        className="card"
        style={{
          padding: '11px 14px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '8px',
          textAlign: 'center'
        }}
      >
        <div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 700 }}>Entries</div>
          <div style={{ fontSize: '0.92rem', fontWeight: 800 }}>{filtered.length}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 700 }}>Income</div>
          <div style={{ fontSize: '0.92rem', fontWeight: 800 }} className="text-income">
            +{formatCurrency(filteredTotals.income, currency)}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 700 }}>Spent</div>
          <div style={{ fontSize: '0.92rem', fontWeight: 800 }} className="text-expense">
            -{formatCurrency(filteredTotals.expense, currency)}
          </div>
        </div>
      </div>

      {/* Date-grouped list */}
      {grouped.length === 0 ? (
        <div className="card empty-box">
          <p>No matching entries found.</p>
        </div>
      ) : (
        grouped.map(([dateKey, items]) => {
          const daySpent = items
            .filter((i) => i.type === 'expense')
            .reduce((s, i) => s + (Number(i.amount) || 0), 0);
          return (
            <div key={dateKey} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="section-head" style={{ padding: '0 2px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-secondary)' }}>
                  {formatDate(dateKey)}
                </span>
                {daySpent > 0 && (
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                    Spent {formatCurrency(daySpent, currency)}
                  </span>
                )}
              </div>

              <div className="tx-list">
                {items.map((tx) => {
                  const cat = CATEGORIES[tx.category] || {
                    icon: 'Tag',
                    color: '#64748b',
                    bg: 'rgba(100,116,139,0.14)'
                  };
                  return (
                    <div key={tx.id} className="tx-item">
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
                            <span>{tx.category}</span>
                            <span>•</span>
                            <span>{tx.paymentMethod.replace(' (PhonePe/GPay)', '')}</span>
                          </span>
                          {tx.notes && (
                            <span
                              style={{
                                fontSize: '0.72rem',
                                color: 'var(--text-secondary)',
                                marginTop: '2px'
                              }}
                            >
                              {tx.notes}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="tx-right">
                        <span className={`tx-amount ${tx.type === 'income' ? 'text-income' : 'text-expense'}`}>
                          {tx.type === 'income' ? '+' : '-'}
                          {formatCurrency(tx.amount, currency)}
                        </span>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button
                            className="tiny-icon-btn"
                            aria-label="Edit entry"
                            onClick={() => {
                              setEditingTransaction(tx);
                              setIsAddModalOpen(true);
                            }}
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            className="tiny-icon-btn"
                            style={{ color: 'var(--expense)' }}
                            aria-label="Delete entry"
                            onClick={() => {
                              if (window.confirm(`Delete "${tx.title}"?`)) {
                                deleteTransaction(tx.id);
                              }
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
