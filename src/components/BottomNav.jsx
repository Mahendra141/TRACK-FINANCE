import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Home, ArrowLeftRight, Plus, PieChart, Target, Settings } from 'lucide-react';

export default function BottomNav() {
  const { activeTab, setActiveTab, setIsAddModalOpen } = useFinance();

  return (
    <nav className="bottom-nav">
      <button
        className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
        onClick={() => setActiveTab('overview')}
      >
        <Home size={22} />
        <span>Home</span>
      </button>

      <button
        className={`nav-item ${activeTab === 'transactions' ? 'active' : ''}`}
        onClick={() => setActiveTab('transactions')}
      >
        <ArrowLeftRight size={22} />
        <span>Activity</span>
      </button>

      <button
        className="fab-btn"
        onClick={() => setIsAddModalOpen(true)}
        aria-label="Add Transaction"
        title="Quick Add"
      >
        <Plus size={28} strokeWidth={2.8} />
      </button>

      <button
        className={`nav-item ${activeTab === 'budgets' ? 'active' : ''}`}
        onClick={() => setActiveTab('budgets')}
      >
        <Target size={22} />
        <span>Budgets</span>
      </button>

      <button
        className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
        onClick={() => setActiveTab('analytics')}
      >
        <PieChart size={22} />
        <span>Insights</span>
      </button>
    </nav>
  );
}
