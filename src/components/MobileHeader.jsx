import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { CURRENCIES } from '../utils/formatters';
import { Sparkles, Globe, ChevronDown } from 'lucide-react';

export default function MobileHeader() {
  const { currency, setCurrency, activeTab } = useFinance();
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);

  const activeCurrencyObj = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  const getTabTitle = () => {
    switch (activeTab) {
      case 'transactions': return 'All Transactions';
      case 'budgets': return 'Budgets & Health';
      case 'subscriptions': return 'Sub Tracker';
      case 'analytics': return 'Financial Insights';
      case 'settings': return 'App Preferences';
      default: return 'Overview';
    }
  };

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  return (
    <header className="mobile-header">
      <div className="user-badge">
        <div className="avatar-ring">
          <div className="avatar-inner">
            <Sparkles size={20} color="#38bdf8" />
          </div>
        </div>
        <div className="header-title-group">
          <h1>{getTabTitle()}</h1>
          <p>{todayFormatted} • Private Vault</p>
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        <button
          className="currency-pill-btn"
          onClick={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
          title="Change Currency"
        >
          <Globe size={14} color="#38bdf8" />
          <span>{activeCurrencyObj.symbol} {activeCurrencyObj.code}</span>
          <ChevronDown size={14} color="#94a3b8" />
        </button>

        {showCurrencyDropdown && (
          <div
            className="glass-panel"
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              right: 0,
              zIndex: 150,
              minWidth: '170px',
              padding: '6px',
              boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
              borderRadius: '16px'
            }}
          >
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                onClick={() => {
                  setCurrency(c.code);
                  setShowCurrencyDropdown(false);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  background: currency === c.code ? 'rgba(56, 189, 248, 0.15)' : 'none',
                  border: 'none',
                  borderRadius: '10px',
                  color: currency === c.code ? '#38bdf8' : '#f8fafc',
                  fontSize: '0.85rem',
                  fontWeight: currency === c.code ? '700' : '500',
                  cursor: 'pointer'
                }}
              >
                <span>{c.name}</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{c.symbol}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
