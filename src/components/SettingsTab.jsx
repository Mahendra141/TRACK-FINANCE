import React, { useRef } from 'react';
import { useFinance } from '../context/FinanceContext';
import { CURRENCIES } from '../utils/formatters';
import {
  Smartphone,
  Share,
  PlusSquare,
  Globe,
  Sun,
  Moon,
  Download,
  Upload,
  FileSpreadsheet,
  RefreshCw,
  Trash2,
  ShieldCheck,
  Bell
} from 'lucide-react';

export default function SettingsTab() {
  const {
    currency,
    setCurrency,
    theme,
    toggleTheme,
    notifyEnabled,
    toggleBrowserNotifications,
    exportBackup,
    exportCSV,
    importBackup,
    resetToDemoData,
    clearAllData
  } = useFinance();

  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        importBackup(event.target.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* iPhone Home Screen Install Guide */}
      <div
        className="card"
        style={{
          padding: '18px',
          background: 'var(--farm-soft)',
          borderColor: 'var(--farm-border)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '10px' }}>
          <Smartphone size={20} color="var(--farm)" />
          <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Install on your iPhone (Free App)
          </h3>
        </div>
        <ol
          style={{
            paddingLeft: '20px',
            fontSize: '0.84rem',
            lineHeight: 1.65,
            color: 'var(--text-secondary)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}
        >
          <li>Open this link in <strong>Safari</strong> on your iPhone.</li>
          <li>
            Tap the <strong>Share <Share size={14} style={{ verticalAlign: 'middle' }} /></strong> button at the bottom.
          </li>
          <li>
            Tap <strong>Add to Home Screen <PlusSquare size={14} style={{ verticalAlign: 'middle' }} /></strong>.
          </li>
          <li>Tap <strong>Add</strong> — the green Farm &amp; Home icon appears like a real app and works offline!</li>
        </ol>
      </div>

      {/* Display & Currency */}
      <div className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {theme === 'light' ? <Sun size={18} color="var(--warn)" /> : <Moon size={18} color="var(--family)" />}
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>Screen Mode</div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                {theme === 'light' ? 'Sunlight mode (best outdoors)' : 'Dark mode (best at night)'}
              </div>
            </div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark' : 'Sunlight'}
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bell size={18} color="var(--farm)" />
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>Browser Alert Popups</div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Works while app is open
              </div>
            </div>
          </div>
          <button
            className={`btn btn-sm ${notifyEnabled ? 'btn-soft' : 'btn-secondary'}`}
            onClick={toggleBrowserNotifications}
          >
            {notifyEnabled ? 'On' : 'Enable'}
          </button>
        </div>

        <div className="form-group" style={{ paddingTop: '10px', borderTop: '1px solid var(--border)' }}>
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Globe size={15} /> Currency
          </label>
          <select className="form-select" value={currency} onChange={(e) => setCurrency(e.target.value)}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name} ({c.symbol} - {c.code})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Backup & Export */}
      <div className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={19} color="var(--farm)" />
          <h3 style={{ fontSize: '0.95rem', fontWeight: 800 }}>Backup &amp; Export (100% Private)</h3>
        </div>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
          All your data stays safely on your iPhone. Save a backup to iCloud Drive or export a spreadsheet anytime.
        </p>

        <button className="btn btn-soft" style={{ width: '100%' }} onClick={exportCSV}>
          <FileSpreadsheet size={17} /> Export Expenses as CSV (Excel)
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <button className="btn btn-secondary btn-sm" style={{ padding: '11px' }} onClick={exportBackup}>
            <Download size={15} /> Save Backup
          </button>
          <button
            className="btn btn-secondary btn-sm"
            style={{ padding: '11px' }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={15} /> Restore Backup
          </button>
          <input
            type="file"
            accept=".json,application/json"
            ref={fileInputRef}
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </div>
      </div>

      {/* Manage Sample / Clear Data */}
      <div className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h3 style={{ fontSize: '0.92rem', fontWeight: 800 }}>Data Reset</h3>
        <button
          className="btn btn-secondary"
          style={{ width: '100%' }}
          onClick={() => {
            if (window.confirm('Load Farm & Family sample entries? This replaces current entries.')) {
              resetToDemoData();
            }
          }}
        >
          <RefreshCw size={16} /> Load Sample Data
        </button>
        <button
          className="btn btn-danger"
          style={{ width: '100%' }}
          onClick={() => {
            if (window.confirm('Clear all expenses, notes, and alerts to start fresh?')) {
              clearAllData();
            }
          }}
        >
          <Trash2 size={16} /> Clear All Data (Start Fresh)
        </button>
      </div>
    </div>
  );
}
