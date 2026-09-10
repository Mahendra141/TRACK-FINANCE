import React, { useState, useEffect } from 'react';
import { useFinance } from '../context/FinanceContext';
import { CATEGORIES, PAYMENT_METHODS } from '../utils/formatters';
import { X, Check } from 'lucide-react';

export default function QuickAddModal() {
  const {
    isAddModalOpen,
    setIsAddModalOpen,
    addTransaction,
    editingTransaction,
    setEditingTransaction,
    updateTransaction
  } = useFinance();

  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [paymentMethod, setPaymentMethod] = useState('Apple Pay');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingTransaction) {
      setType(editingTransaction.type || 'expense');
      setTitle(editingTransaction.title || '');
      setAmount(editingTransaction.amount ? String(editingTransaction.amount) : '');
      setCategory(editingTransaction.category || 'Food');
      setPaymentMethod(editingTransaction.paymentMethod || 'Apple Pay');
      setDate(editingTransaction.date || new Date().toISOString().split('T')[0]);
      setNotes(editingTransaction.notes || '');
    } else {
      resetForm();
    }
  }, [editingTransaction, isAddModalOpen]);

  const resetForm = () => {
    setType('expense');
    setTitle('');
    setAmount('');
    setCategory('Food');
    setPaymentMethod('Apple Pay');
    setDate(new Date().toISOString().split('T')[0]);
    setNotes('');
  };

  const handleClose = () => {
    setIsAddModalOpen(false);
    setEditingTransaction(null);
    resetForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || parseFloat(amount) <= 0) return;

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, {
        title,
        amount,
        type,
        category,
        paymentMethod,
        date,
        notes
      });
    } else {
      addTransaction({
        title,
        amount,
        type,
        category,
        paymentMethod,
        date,
        notes
      });
    }

    handleClose();
  };

  if (!isAddModalOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="drag-handle" />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>
            {editingTransaction ? 'Edit Entry' : 'Log Transaction'}
          </h2>
          <button
            onClick={handleClose}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              color: '#94a3b8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Expense vs Income Toggle */}
          <div className="type-toggle-group">
            <button
              type="button"
              className={`type-toggle-btn ${type === 'expense' ? 'active-expense' : ''}`}
              onClick={() => {
                setType('expense');
                if (category === 'Income' || category === 'Freelance') setCategory('Food');
              }}
            >
              Expense
            </button>
            <button
              type="button"
              className={`type-toggle-btn ${type === 'income' ? 'active-income' : ''}`}
              onClick={() => {
                setType('income');
                setCategory('Income');
              }}
            >
              Income
            </button>
          </div>

          {/* Amount Display Input */}
          <div className="form-group">
            <label className="form-label">Amount</label>
            <div style={{ position: 'relative' }}>
              <span
                style={{
                  position: 'absolute',
                  left: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  color: type === 'income' ? '#34d399' : '#f43f5e'
                }}
              >
                {type === 'income' ? '+' : '-'}
              </span>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="form-input"
                style={{
                  paddingLeft: '40px',
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-mono)'
                }}
                required
                autoFocus
              />
            </div>
          </div>

          {/* Merchant / Description */}
          <div className="form-group">
            <label className="form-label">Title / Merchant</label>
            <input
              type="text"
              placeholder="e.g. Starbucks Coffee, Apple Store, Salary"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
              required
            />
          </div>

          {/* Category Selector Grid */}
          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="form-select"
            >
              {Object.keys(CATEGORIES).map((catName) => (
                <option key={catName} value={catName}>
                  {catName}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Method & Date */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="form-select"
              >
                {PAYMENT_METHODS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          {/* Notes Optional */}
          <div className="form-group">
            <label className="form-label">Notes (Optional)</label>
            <input
              type="text"
              placeholder="Add details, tags, or memory..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="form-input"
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="action-btn btn-primary" style={{ marginTop: '8px', padding: '16px' }}>
            <Check size={20} />
            <span>{editingTransaction ? 'Save Changes' : 'Confirm Entry'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
