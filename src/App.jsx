import React from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import MobileHeader from './components/MobileHeader';
import BottomNav from './components/BottomNav';
import QuickAddModal from './components/QuickAddModal';
import OverviewTab from './components/OverviewTab';
import TransactionsTab from './components/TransactionsTab';
import NotesTab from './components/NotesTab';
import AlertsTab from './components/AlertsTab';
import ReportsTab from './components/ReportsTab';
import SettingsTab from './components/SettingsTab';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

function MainApp() {
  const { activeTab, toastMessage } = useFinance();

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'transactions':
        return <TransactionsTab />;
      case 'notes':
        return <NotesTab />;
      case 'alerts':
        return <AlertsTab />;
      case 'reports':
        return <ReportsTab />;
      case 'settings':
        return <SettingsTab />;
      case 'overview':
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="app-container">
      {toastMessage && (
        <div className="toast-banner" role="status">
          {toastMessage.type === 'error' ? (
            <AlertCircle size={17} color="#f87171" />
          ) : toastMessage.type === 'info' ? (
            <Info size={17} color="#60a5fa" />
          ) : (
            <CheckCircle2 size={17} color="#34d399" />
          )}
          <span>{toastMessage.text}</span>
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
