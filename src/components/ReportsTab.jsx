import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, CATEGORIES, getCurrentMonthISO } from '../utils/formatters';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Sprout, Home, ArrowLeft, Edit2, Download, AlertTriangle } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function ReportsTab() {
  const {
    transactions,
    budgets,
    updateBudgets,
    currency,
    summary,
    theme,
    setActiveTab,
    exportCSV
  } = useFinance();

  const [editingScope, setEditingScope] = useState(null);
  const [limitValue, setLimitValue] = useState('');

  const thisMonth = getCurrentMonthISO();
  const textColor = theme === 'dark' ? '#b7cbbd' : '#3f5849';
  const gridColor = theme === 'dark' ? 'rgba(255,255,255,0.07)' : 'rgba(16,36,24,0.08)';

  const monthCategoryTotals = useMemo(() => {
    const map = {};
    transactions.forEach((tx) => {
      if (tx.type !== 'expense') return;
      if (!(tx.date || '').startsWith(thisMonth)) return;
      map[tx.category] = (map[tx.category] || 0) + (Number(tx.amount) || 0);
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [transactions, thisMonth]);

  const doughnutData = {
    labels: monthCategoryTotals.map(([c]) => c),
    datasets: [
      {
        data: monthCategoryTotals.map(([, v]) => v),
        backgroundColor: monthCategoryTotals.map(([c]) => CATEGORIES[c]?.color || '#64748b'),
        borderColor: theme === 'dark' ? '#15211b' : '#ffffff',
        borderWidth: 2
      }
    ]
  };

  const doughnutOptions = {
    maintainAspectRatio: false,
    cutout: '66%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: textColor,
          font: { size: 11, weight: '600' },
          usePointStyle: true,
          padding: 12
        }
      },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.label}: ${formatCurrency(ctx.raw, currency)}`
        }
      }
    }
  };

  const barData = {
    labels: ['Farm', 'Family'],
    datasets: [
      {
        label: 'Income',
        data: [summary.monthFarmIncome, summary.monthFamilyIncome],
        backgroundColor: '#16a34a',
        borderRadius: 8
      },
      {
        label: 'Spent',
        data: [summary.monthFarmExpense, summary.monthFamilyExpense],
        backgroundColor: '#dc2626',
        borderRadius: 8
      }
    ]
  };

  const barOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: textColor, font: { size: 11, weight: '600' } }
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: textColor } },
      y: { grid: { color: gridColor }, ticks: { color: textColor } }
    }
  };

  const openEditLimit = (scope) => {
    setEditingScope(scope);
    const val = scope === 'farm' ? budgets.farmMonthly : budgets.familyMonthly;
    setLimitValue(val ? String(val) : '');
  };

  const saveLimit = (e) => {
    e.preventDefault();
    const num = parseFloat(limitValue) || 0;
    if (editingScope === 'farm') updateBudgets({ farmMonthly: num });
    if (editingScope === 'family') updateBudgets({ familyMonthly: num });
    setEditingScope(null);
  };

  const renderLimitCard = (scope, spent, limit) => {
    const isFarm = scope === 'farm';
    const pct = limit > 0 ? Math.min(100, (spent / limit) * 100) : 0;
    const isOver = limit > 0 && spent > limit;
    const isWarn = limit > 0 && !isOver && pct >= 75;
    const barColor = isOver ? 'var(--expense)' : isWarn ? 'var(--warn)' : isFarm ? 'var(--farm)' : 'var(--family)';

    return (
      <div className="card" style={{ padding: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              className="split-dot"
              style={{
                background: isFarm ? 'var(--farm-soft)' : 'var(--family-soft)',
                color: isFarm ? 'var(--farm)' : 'var(--family)'
              }}
            >
              {isFarm ? <Sprout size={15} /> : <Home size={15} />}
            </span>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 800 }}>
                {isFarm ? 'Farm' : 'Family'} Monthly Limit
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Spent {formatCurrency(spent, currency)}
                {limit > 0 ? ` of ${formatCurrency(limit, currency)}` : ''}
              </div>
            </div>
          </div>

          <button className="btn btn-secondary btn-sm" onClick={() => openEditLimit(scope)}>
            <Edit2 size={12} /> {limit > 0 ? 'Edit' : 'Set Limit'}
          </button>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%`, background: barColor }} />
        </div>

        {(isOver || isWarn) && (
          <div
            style={{
              marginTop: '8px',
              fontSize: '0.74rem',
              fontWeight: 700,
              color: isOver ? 'var(--expense)' : 'var(--warn)',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            <AlertTriangle size={13} />
            {isOver
              ? `Over monthly limit by ${formatCurrency(spent - limit, currency)}`
              : `Reached ${pct.toFixed(0)}% of your monthly limit`}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="section-head">
        <button className="btn btn-secondary btn-sm" onClick={() => setActiveTab('overview')}>
          <ArrowLeft size={14} /> Back
        </button>
        <button className="btn btn-soft btn-sm" onClick={exportCSV}>
          <Download size={14} /> Export CSV
        </button>
      </div>

      {/* Monthly Budget Limits */}
      {renderLimitCard('farm', summary.monthFarmExpense, Number(budgets.farmMonthly) || 0)}
      {renderLimitCard('family', summary.monthFamilyExpense, Number(budgets.familyMonthly) || 0)}

      {/* Farm vs Family Bar */}
      <div className="card" style={{ padding: '16px' }}>
        <h3 className="section-title" style={{ marginBottom: '12px' }}>
          This Month: Farm vs Family
        </h3>
        <div style={{ height: '210px' }}>
          <Bar data={barData} options={barOptions} />
        </div>
      </div>

      {/* Category Doughnut */}
      <div className="card" style={{ padding: '16px' }}>
        <h3 className="section-title" style={{ marginBottom: '12px' }}>
          Spending by Category
        </h3>
        {monthCategoryTotals.length === 0 ? (
          <div className="empty-box">No expenses logged this month yet.</div>
        ) : (
          <div style={{ height: '250px' }}>
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        )}
      </div>

      {/* Top Categories Breakdown */}
      {monthCategoryTotals.length > 0 && (
        <div className="card" style={{ padding: '14px' }}>
          <h3 className="section-title" style={{ marginBottom: '10px' }}>
            Top Categories This Month
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {monthCategoryTotals.slice(0, 6).map(([cat, amt]) => (
              <div
                key={cat}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.85rem',
                  paddingBottom: '6px',
                  borderBottom: '1px solid var(--border)'
                }}
              >
                <span style={{ fontWeight: 700 }}>{cat}</span>
                <span style={{ fontWeight: 800, color: 'var(--expense)' }}>
                  {formatCurrency(amt, currency)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Limit Modal */}
      {editingScope && (
        <div className="modal-overlay" onClick={() => setEditingScope(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="drag-handle" />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800 }}>
              Set {editingScope === 'farm' ? 'Farm' : 'Family'} Monthly Limit
            </h2>
            <form onSubmit={saveLimit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Monthly Budget ({currency})</label>
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  className="form-input"
                  placeholder="e.g. 15000"
                  value={limitValue}
                  onChange={(e) => setLimitValue(e.target.value)}
                  autoFocus
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Save Limit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
