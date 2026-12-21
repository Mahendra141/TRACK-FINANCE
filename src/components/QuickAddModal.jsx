import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import {
  CURRENCIES,
  CATEGORIES,
  PAYMENT_METHODS,
  getCategoriesFor,
  getTodayISO
} from '../utils/formatters';
import CategoryIcon from './CategoryIcon';
import { X, Check, Sprout, Home } from 'lucide-react';

export default function QuickAddModal() {
  const {
    isAddModalOpen,
    setIsAddModalOpen,
    addModalDefaults,
    setAddModalDefaults,
    editingTransaction,
    setEditingTransaction
  } = useFinance();

  if (!isAddModalOpen) return null;

  const formKey = editingTransaction
    ? `edit-${editingTransaction.id}`
    : `new-${addModalDefaults?.scope || 'farm'}-${addModalDefaults?.type || 'expense'}`;

  const handleClose = () => {
    setIsAddModalOpen(false);
    setEditingTransaction(null);
    setAddModalDefaults(null);
  };

  return (
    <QuickAddForm
      key={formKey}
      editingTransaction={editingTransaction}
      addModalDefaults={addModalDefaults}
      onClose={handleClose}
    />
  );
}

function QuickAddForm({ editingTransaction, addModalDefaults, onClose }) {
  const { addTransaction, updateTransaction, currency } = useFinance();

  const initialType = editingTransaction?.type || addModalDefaults?.type || 'expense';
  const initialScope = editingTransaction
    ? editingTransaction.scope === 'family'
      ? 'family'
      : 'farm'
    : addModalDefaults?.scope || 'farm';
  const initialCats = getCategoriesFor(initialScope, initialType);

  const [type, setType] = useState(initialType);
  const [scope, setScope] = useState(initialScope);
  const [amount, setAmount] = useState(editingTransaction?.amount ? String(editingTransaction.amount) : '');
  const [title, setTitle] = useState(editingTransaction?.title || '');
  const [category, setCategory] = useState(editingTransaction?.category || initialCats[0] || 'Farm Other');
  const [paymentMethod, setPaymentMethod] = useState(editingTransaction?.paymentMethod || 'Cash');
  const [date, setDate] = useState(editingTransaction?.date || getTodayISO());
  const [notes, setNotes] = useState(editingTransaction?.notes || '');

  const currencySymbol = (CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0]).symbol;
  const availableCategories = getCategoriesFor(scope, type);

  const handleScopeChange = (nextScope) => {
    setScope(nextScope);
    const cats = getCategoriesFor(nextScope, type);
    if (!cats.includes(category)) {
      setCategory(cats[0] || '');
    }
  };

  const handleTypeChange = (nextType) => {
    setType(nextType);
    const cats = getCategoriesFor(scope, nextType);
    if (!cats.includes(category)) {
      setCategory(cats[0] || '');
    }
  };

  const handleClose = onClose;

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!numericAmount || numericAmount <= 0) return;
    const finalTitle = title.trim() || category || (type === 'income' ? 'Income' : 'Expense');

    const payload = {
      title: finalTitle,
      amount: numericAmount,
      type,
      scope,
      category,
      paymentMethod,
      date: date || getTodayISO(),
      notes: notes.trim()
    };

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, payload);
    } else {
      addTransaction(payload);
    }
    handleClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="drag-handle" />

        <div className="modal-head">
          <h2>{editingTransaction ? 'Edit Entry' : 'Add Daily Entry'}</h2>
          <button type="button" className="icon-btn" onClick={handleClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Expense vs Income */}
          <div className="segment-group">
            <button
              type="button"
              className={`segment-btn ${type === 'expense' ? 'active-expense' : ''}`}
              onClick={() => handleTypeChange('expense')}
            >
              Expense (Spent)
            </button>
            <button
              type="button"
              className={`segment-btn ${type === 'income' ? 'active-income' : ''}`}
              onClick={() => handleTypeChange('income')}
            >
              Income (Got)
            </button>
          </div>

          {/* Farm vs Family */}
          <div className="segment-group">
            <button
              type="button"
              className={`segment-btn ${scope === 'farm' ? 'active-farm' : ''}`}
              onClick={() => handleScopeChange('farm')}
            >
              <Sprout size={16} /> Farm
            </button>
            <button
              type="button"
              className={`segment-btn ${scope === 'family' ? 'active-family' : ''}`}
              onClick={() => handleScopeChange('family')}
            >
              <Home size={16} /> Family
            </button>
          </div>

          {/* Amount */}
          <div className="form-group">
            <label className="form-label">Amount ({currencySymbol})</label>
            <div style={{ position: 'relative' }}>
              <span
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  color: type === 'income' ? 'var(--income)' : 'var(--expense)'
                }}
              >
                {currencySymbol}
              </span>
              <input
                type="number"
                inputMode="decimal"
                step="any"
                min="0"
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="form-input"
                style={{
                  paddingLeft: currencySymbol.length > 1 ? '56px' : '38px',
                  fontSize: '1.5rem',
                  fontWeight: 800
                }}
                required
                autoFocus
              />
            </div>
          </div>

          {/* One-tap Category Chips */}
          <div className="form-group">
            <label className="form-label">Category</label>
            <div className="chip-grid">
              {availableCategories.map((catName) => {
                const meta = CATEGORIES[catName] || {};
                const isSelected = category === catName;
                return (
                  <button
                    key={catName}
                    type="button"
                    className={`cat-chip ${
                      isSelected ? (scope === 'family' ? 'selected-family' : 'selected') : ''
                    }`}
                    onClick={() => setCategory(catName)}
                  >
                    <CategoryIcon name={meta.icon} size={13} />
                    <span>{catName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Short description */}
          <div className="form-group">
            <label className="form-label">What for? (optional — defaults to category)</label>
            <input
              type="text"
              placeholder={
                scope === 'farm'
                  ? 'e.g. 2 bags urea, tractor diesel, 3 helpers'
                  : 'e.g. milk, vegetables, school book, medicine'
              }
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
            />
          </div>

          {/* Payment & Date */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: '10px' }}>
            <div className="form-group">
              <label className="form-label">Paid By</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="form-select"
              >
                {PAYMENT_METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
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

          {/* Extra Note */}
          <div className="form-group">
            <label className="form-label">Note (optional)</label>
            <input
              type="text"
              placeholder="Shop name, plot, person, or remark..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="form-input"
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '15px' }}>
            <Check size={19} />
            <span>{editingTransaction ? 'Save Changes' : 'Save Entry'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
