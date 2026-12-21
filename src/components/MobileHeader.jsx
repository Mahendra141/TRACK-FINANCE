import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Sun, Moon, Settings } from 'lucide-react';

export default function MobileHeader() {
  const { activeTab, setActiveTab, theme, toggleTheme } = useFinance();

  const getTitle = () => {
    switch (activeTab) {
      case 'transactions':
        return 'Daily History';
      case 'notes':
        return 'My Notes';
      case 'alerts':
        return 'Alerts & Bills';
      case 'reports':
        return 'Reports & Limits';
      case 'settings':
        return 'Settings';
      case 'overview':
      default:
        return 'Farm & Home';
    }
  };

  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });

  return (
    <header className="mobile-header">
      <div className="brand-group" onClick={() => setActiveTab('overview')} style={{ cursor: 'pointer' }}>
        <div className="brand-icon">
          <img src="./icon-180.png" alt="Farm & Home" />
        </div>
        <div className="header-titles">
          <h1>{getTitle()}</h1>
          <p>{todayFormatted} • Offline Ready</p>
        </div>
      </div>

      <div className="header-actions">
        <button
          className="icon-btn"
          onClick={toggleTheme}
          title={theme === 'light' ? 'Switch to Dark mode' : 'Switch to Sunlight mode'}
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <button
          className={`icon-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab(activeTab === 'settings' ? 'overview' : 'settings')}
          title="Settings & iPhone Install"
          aria-label="Settings"
        >
          <Settings size={18} />
        </button>
      </div>
    </header>
  );
}
