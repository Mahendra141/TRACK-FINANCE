import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Home, List, Plus, NotebookPen, Bell } from 'lucide-react';

export default function BottomNav() {
  const { activeTab, setActiveTab, openHistoryWith, openQuickAdd, summary } = useFinance();

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <button
        className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
        onClick={() => setActiveTab('overview')}
      >
        <Home size={21} strokeWidth={activeTab === 'overview' ? 2.5 : 2} />
        <span>Home</span>
      </button>

      <button
        className={`nav-item ${activeTab === 'transactions' ? 'active' : ''}`}
        onClick={() => openHistoryWith('all', 'all')}
      >
        <List size={21} strokeWidth={activeTab === 'transactions' ? 2.5 : 2} />
        <span>History</span>
      </button>

      <div className="fab-wrap">
        <button
          className="fab-btn"
          onClick={() => openQuickAdd({ type: 'expense', scope: 'farm' })}
          aria-label="Add Expense or Income"
          title="Quick Add"
        >
          <Plus size={27} strokeWidth={2.8} />
        </button>
      </div>

      <button
        className={`nav-item ${activeTab === 'notes' ? 'active' : ''}`}
        onClick={() => setActiveTab('notes')}
      >
        <NotebookPen size={21} strokeWidth={activeTab === 'notes' ? 2.5 : 2} />
        <span>Notes</span>
      </button>

      <button
        className={`nav-item ${activeTab === 'alerts' ? 'active' : ''}`}
        onClick={() => setActiveTab('alerts')}
      >
        <Bell size={21} strokeWidth={activeTab === 'alerts' ? 2.5 : 2} />
        {summary.dueAlertCount > 0 && (
          <span className="nav-badge">{summary.dueAlertCount > 9 ? '9+' : summary.dueAlertCount}</span>
        )}
        <span>Alerts</span>
      </button>
    </nav>
  );
}
