import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate, CATEGORIES } from '../utils/formatters';
import { Search, Filter, Trash2, Edit3, Plus, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export default function TransactionsTab() {
  const {
    transactions,
    currency,
    deleteTransaction,
    setEditingTransaction,
    setIsAddModalOpen
  } = useFinance();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (tx.notes && tx.notes.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (tx.paymentMethod && tx.paymentMethod.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || tx.category === selectedCategory;
    const matchesType = typeFilter === 'all' || tx.type === typeFilter;

    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Search Input Bar */}
      <div style={{ position: 'relative' }}>
        <Search
          size={18}
          color="var(--text-muted)"
          style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}
        />
        <input
          type="text"
          placeholder="Search merchant, notes, or payment..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="form-input"
          style={{ paddingLeft: '44px' }}
        />
      </div>

      {/* Type Filter Pills (All / Expense / Income) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          className={`glass-pill`}
          style={{
            padding: '8px 16px',
            fontSize: '0.82rem',
            fontWeight: 700,
            color: typeFilter === 'all' ? '#38bdf8' : 'var(--text-muted)',
            border: typeFilter === 'all' ? '1px solid #38bdf8' : '1px solid var(--border-light)',
            background: typeFilter === 'all' ? 'rgba(56, 189, 248, 0.12)' : 'none',
            cursor: 'pointer'
          }}
          onClick={() => setTypeFilter('all')}
        >
          All
        </button>

        <button
          className={`glass-pill`}
          style={{
            padding: '8px 16px',
            fontSize: '0.82rem',
            fontWeight: 700,
            color: typeFilter === 'expense' ? '#f43f5e' : 'var(--text-muted)',
            border: typeFilter === 'expense' ? '1px solid #f43f5e' : '1px solid var(--border-light)',
            background: typeFilter === 'expense' ? 'rgba(244, 63, 94, 0.12)' : 'none',
            cursor: 'pointer'
          }}
          onClick={() => setTypeFilter('expense')}
        >
          Expenses
        </button>

        <button
          className={`glass-pill`}
          style={{
            padding: '8px 16px',
            fontSize: '0.82rem',
            fontWeight: 700,
            color: typeFilter === 'income' ? '#34d399' : 'var(--text-muted)',
            border: typeFilter === 'income' ? '1px solid #34d399' : '1px solid var(--border-light)',
            background: typeFilter === 'income' ? 'rgba(52, 211, 153, 0.12)' : 'none',
            cursor: 'pointer'
          }}
          onClick={() => setTypeFilter('income')}
        >
          Income
        </button>
      </div>

      {/* Horizontal Category Scroll */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
          scrollbarWidth: 'none'
        }}
      >
        <button
          onClick={() => setSelectedCategory('All')}
          style={{
            padding: '6px 14px',
            borderRadius: '999px',
            border: '1px solid var(--border-light)',
            background: selectedCategory === 'All' ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.03)',
            color: selectedCategory === 'All' ? '#ffffff' : 'var(--text-muted)',
            fontSize: '0.78rem',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            cursor: 'pointer'
          }}
        >
          All Categories
        </button>

        {Object.keys(CATEGORIES).map((catKey) => (
          <button
            key={catKey}
            onClick={() => setSelectedCategory(catKey)}
            style={{
              padding: '6px 14px',
              borderRadius: '999px',
              border: selectedCategory === catKey ? `1px solid ${CATEGORIES[catKey].color}` : '1px solid var(--border-light)',
              background: selectedCategory === catKey ? CATEGORIES[catKey].bg : 'rgba(255,255,255,0.03)',
              color: selectedCategory === catKey ? CATEGORIES[catKey].color : 'var(--text-muted)',
              fontSize: '0.78rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
          >
            {catKey}
          </button>
        ))}
      </div>

      {/* Transactions List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filteredTransactions.length === 0 ? (
          <div className="glass-panel" style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <p>No matching transactions found.</p>
          </div>
        ) : (
          filteredTransactions.map((tx) => {
            const catMeta = CATEGORIES[tx.category] || CATEGORIES.Other;
            return (
              <div key={tx.id} className="tx-item">
                <div className="tx-left">
                  <div className="tx-icon-box" style={{ background: catMeta.bg, color: catMeta.color }}>
                    {tx.type === 'income' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                  </div>
                  <div className="tx-details">
                    <span className="tx-title">{tx.title}</span>
                    <span className="tx-sub">
                      <span>{formatDate(tx.date)}</span>
                      <span>•</span>
                      <span>{tx.category}</span>
                      <span>•</span>
                      <span>{tx.paymentMethod}</span>
                    </span>
                    {tx.notes && (
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontStyle: 'italic', marginTop: '2px' }}>
                        "{tx.notes}"
                      </span>
                    )}
                  </div>
                </div>

                <div className="tx-right">
                  <span className={`tx-amount ${tx.type === 'income' ? 'text-income' : 'text-expense'}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                  </span>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                    <button
                      onClick={() => {
                        setEditingTransaction(tx);
                        setIsAddModalOpen(true);
                      }}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                      title="Edit"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => deleteTransaction(tx.id)}
                      style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer' }}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
