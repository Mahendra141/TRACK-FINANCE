import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, CATEGORIES } from '../utils/formatters';
import { Target, AlertTriangle, CheckCircle, Edit2, ShieldAlert } from 'lucide-react';

export default function BudgetsTab() {
  const { transactions, budgets, updateBudget, currency } = useFinance();
  const [editingCategory, setEditingCategory] = useState(null);
  const [newLimitInput, setNewLimitInput] = useState('');

  // Calculate spent amount per category for current month/total expenses
  const categorySpentMap = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      const cat = t.category || 'Other';
      acc[cat] = (acc[cat] || 0) + (t.amount || 0);
      return acc;
    }, {});

  const handleEditClick = (catName, currentLimit) => {
    setEditingCategory(catName);
    setNewLimitInput(currentLimit ? String(currentLimit) : '0');
  };

  const handleSaveBudget = (e) => {
    e.preventDefault();
    if (editingCategory) {
      updateBudget(editingCategory, newLimitInput);
      setEditingCategory(null);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Header Info */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'rgba(56, 189, 248, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38bdf8'
            }}
          >
            <Target size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Category Budget Limits</h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Set caps per category & avoid overspending
            </p>
          </div>
        </div>
      </div>

      {/* Budget Category List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {Object.keys(CATEGORIES)
          .filter((cat) => cat !== 'Income' && cat !== 'Freelance' && cat !== 'Investment')
          .map((catName) => {
            const catMeta = CATEGORIES[catName];
            const limit = budgets[catName] || 0;
            const spent = categorySpentMap[catName] || 0;
            const percent = limit > 0 ? Math.min(100, (spent / limit) * 100) : 0;

            let statusColor = '#34d399';
            let statusText = 'On Track';
            if (limit > 0 && spent >= limit) {
              statusColor = '#f43f5e';
              statusText = 'Over Budget';
            } else if (limit > 0 && percent >= 75) {
              statusColor = '#fbbf24';
              statusText = 'Warning 75%+';
            }

            return (
              <div key={catName} className="glass-panel" style={{ padding: '16px 18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '10px',
                        background: catMeta.bg,
                        color: catMeta.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.85rem',
                        fontWeight: 700
                      }}
                    >
                      {catName.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700 }}>{catName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Spent: {formatCurrency(spent, currency)}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '4px 8px',
                        borderRadius: '999px',
                        background: `${statusColor}20`,
                        color: statusColor,
                        border: `1px solid ${statusColor}40`
                      }}
                    >
                      {statusText}
                    </span>

                    <button
                      onClick={() => handleEditClick(catName, limit)}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid var(--border-light)',
                        borderRadius: '8px',
                        padding: '6px 10px',
                        color: 'var(--text-main)',
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Edit2 size={12} />
                      <span>{limit > 0 ? formatCurrency(limit, currency) : 'Set Cap'}</span>
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="progress-container">
                  <div
                    className="progress-bar"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: statusColor
                    }}
                  />
                </div>
              </div>
            );
          })}
      </div>

      {/* Edit Limit Modal Sheet */}
      {editingCategory && (
        <div className="modal-overlay" onClick={() => setEditingCategory(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="drag-handle" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Set Budget Cap for {editingCategory}</h3>

            <form onSubmit={handleSaveBudget} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Monthly Limit ({currency})</label>
                <input
                  type="number"
                  step="10"
                  placeholder="e.g. 500"
                  value={newLimitInput}
                  onChange={(e) => setNewLimitInput(e.target.value)}
                  className="form-input"
                  autoFocus
                  required
                />
              </div>

              <button type="submit" className="action-btn btn-primary">
                Save Limit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
