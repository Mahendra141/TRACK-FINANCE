import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/formatters';
import { CreditCard, Plus, Trash2, CheckCircle2, PauseCircle, Calendar } from 'lucide-react';

export default function SubscriptionsTab() {
  const {
    subscriptions,
    monthlyRecurringExpense,
    toggleSubscription,
    deleteSubscription,
    addSubscription,
    currency
  } = useFinance();

  const [showAddSub, setShowAddSub] = useState(false);
  const [subName, setSubName] = useState('');
  const [subAmount, setSubAmount] = useState('');
  const [subCycle, setSubCycle] = useState('monthly');

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!subName.trim() || !subAmount) return;

    addSubscription({
      name: subName,
      amount: subAmount,
      cycle: subCycle,
      category: 'Subscriptions',
      color: '#c084fc'
    });

    setSubName('');
    setSubAmount('');
    setShowAddSub(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Total Subscription Burn Card */}
      <div className="hero-card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span className="hero-label" style={{ color: '#c084fc' }}>Recurring Monthly Burn</span>
          <button
            onClick={() => setShowAddSub(true)}
            style={{
              padding: '6px 12px',
              borderRadius: '999px',
              background: 'rgba(192, 132, 252, 0.2)',
              border: '1px solid rgba(192, 132, 252, 0.4)',
              color: '#c084fc',
              fontSize: '0.78rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer'
            }}
          >
            <Plus size={14} /> Add Sub
          </button>
        </div>
        <div className="hero-amount">{formatCurrency(monthlyRecurringExpense, currency)}</div>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Total active fixed costs billed automatically every month
        </p>
      </div>

      {/* Subscription List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {subscriptions.length === 0 ? (
          <div className="glass-panel" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No subscriptions tracked yet. Tap <strong>Add Sub</strong> to track one!
          </div>
        ) : (
          subscriptions.map((sub) => (
            <div
              key={sub.id}
              className="glass-panel"
              style={{
                padding: '16px',
                opacity: sub.active ? 1 : 0.55,
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      background: sub.color ? `${sub.color}25` : 'rgba(192, 132, 252, 0.15)',
                      color: sub.color || '#c084fc',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800
                    }}
                  >
                    <CreditCard size={20} />
                  </div>

                  <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700 }}>{sub.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={12} />
                      <span style={{ textTransform: 'capitalize' }}>{sub.cycle}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, fontFamily: 'var(--font-main)' }}>
                      {formatCurrency(sub.amount, currency)}
                    </div>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        color: sub.active ? '#34d399' : 'var(--text-muted)'
                      }}
                    >
                      {sub.active ? 'Active' : 'Paused'}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleSubscription(sub.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: sub.active ? '#34d399' : 'var(--text-muted)',
                      cursor: 'pointer'
                    }}
                    title={sub.active ? 'Pause' : 'Activate'}
                  >
                    {sub.active ? <CheckCircle2 size={20} /> : <PauseCircle size={20} />}
                  </button>

                  <button
                    onClick={() => deleteSubscription(sub.id)}
                    style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer' }}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Subscription Modal */}
      {showAddSub && (
        <div className="modal-overlay" onClick={() => setShowAddSub(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="drag-handle" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Track New Subscription</h3>

            <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Service Name</label>
                <input
                  type="text"
                  placeholder="e.g. Netflix, Spotify, Gym, iCloud"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  className="form-input"
                  autoFocus
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Cost ({currency})</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="14.99"
                    value={subAmount}
                    onChange={(e) => setSubAmount(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Cycle</label>
                  <select
                    value={subCycle}
                    onChange={(e) => setSubCycle(e.target.value)}
                    className="form-select"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="action-btn btn-primary">
                Confirm Subscription
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
