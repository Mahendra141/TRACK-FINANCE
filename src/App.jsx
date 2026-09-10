import React from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import MobileHeader from './components/MobileHeader';
import BottomNav from './components/BottomNav';
import QuickAddModal from './components/QuickAddModal';

import OverviewTab from './components/OverviewTab';
import TransactionsTab from './components/TransactionsTab';
import BudgetsTab from './components/BudgetsTab';
import SubscriptionsTab from './components/SubscriptionsTab';
import AnalyticsTab from './components/AnalyticsTab';
import SettingsTab from './components/SettingsTab';

import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

function MainApp() {
  const { activeTab, toastMessage } = useFinance();

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'transactions':
        return <TransactionsTab />;
      case 'budgets':
        return <BudgetsTab />;
      case 'subscriptions':
        return <SubscriptionsTab />;
      case 'analytics':
        return <AnalyticsTab />;
      case 'settings':
        return <SettingsTab />;
      case 'overview':
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="app-container">
      {/* Toast Banner Notification */}
      {toastMessage && (
        <div className="toast-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {toastMessage.type === 'error' ? (
              <AlertCircle size={18} color="#f43f5e" />
            ) : toastMessage.type === 'info' ? (
              <Info size={18} color="#38bdf8" />
            ) : (
              <CheckCircle2 size={18} color="#34d399" />
            )}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}

      <MobileHeader />

      <main style={{ flex: 1 }}>{renderActiveTab()}</main>

      <BottomNav />
      <QuickAddModal />
    </div>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <MainApp />
    </FinanceProvider>
  );
}
