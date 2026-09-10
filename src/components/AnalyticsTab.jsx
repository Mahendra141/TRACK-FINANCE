import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, CATEGORIES } from '../utils/formatters';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { PieChart, BarChart2, Award, Zap } from 'lucide-react';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function AnalyticsTab() {
  const { transactions, totalIncome, totalExpense, savingsRate, currency } = useFinance();

  // Expenses per Category
  const expenseTx = transactions.filter((t) => t.type === 'expense');
  const categoryTotals = expenseTx.reduce((acc, t) => {
    const cat = t.category || 'Other';
    acc[cat] = (acc[cat] || 0) + (t.amount || 0);
    return acc;
  }, {});

  const catLabels = Object.keys(categoryTotals);
  const catData = Object.values(categoryTotals);
  const catColors = catLabels.map((cat) => CATEGORIES[cat]?.color || '#94a3b8');

  // Doughnut Chart Configuration
  const doughnutChartData = {
    labels: catLabels,
    datasets: [
      {
        data: catData,
        backgroundColor: catColors,
        borderColor: '#121826',
        borderWidth: 3,
        hoverOffset: 6
      }
    ]
  };

  const doughnutOptions = {
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#94a3b8',
          font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' },
          padding: 12,
          usePointStyle: true
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const val = context.raw || 0;
            return ` ${context.label}: ${formatCurrency(val, currency)}`;
          }
        }
      }
    },
    cutout: '70%',
    maintainAspectRatio: false
  };

  // Cashflow Comparison Bar Chart
  const barChartData = {
    labels: ['Cash Flow Summary'],
    datasets: [
      {
        label: 'Total Income',
        data: [totalIncome],
        backgroundColor: '#34d399',
        borderRadius: 8
      },
      {
        label: 'Total Expenses',
        data: [totalExpense],
        backgroundColor: '#f43f5e',
        borderRadius: 8
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#94a3b8',
          font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' }
        }
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } }
    }
  };

  // Top spending category
  let topCategory = 'None';
  let maxSpent = 0;
  Object.entries(categoryTotals).forEach(([cat, val]) => {
    if (val > maxSpent) {
      maxSpent = val;
      topCategory = cat;
    }
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Category Spending Donut Chart Card */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <PieChart size={20} color="#38bdf8" />
          <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Expense Share by Category</h3>
        </div>

        {catData.length === 0 ? (
          <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No expense data available for charts.
          </div>
        ) : (
          <div style={{ height: '260px', position: 'relative' }}>
            <Doughnut data={doughnutChartData} options={doughnutOptions} />
          </div>
        )}
      </div>

      {/* Cashflow Bar Chart */}
      <div className="glass-panel" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <BarChart2 size={20} color="#34d399" />
          <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Income vs Expense Comparison</h3>
        </div>

        <div style={{ height: '200px' }}>
          <Bar data={barChartData} options={barOptions} />
        </div>
      </div>

      {/* Financial Health Highlights */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="glass-panel" style={{ padding: '16px' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
            Top Expense Sector
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>
            {topCategory}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            {formatCurrency(maxSpent, currency)} total
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '16px' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
            Net Savings Rate
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#34d399' }}>
            {savingsRate.toFixed(1)}%
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Target: &gt; 20%
          </div>
        </div>
      </div>
    </div>
  );
}
