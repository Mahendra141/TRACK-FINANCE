import React, { useRef } from 'react';
import { useFinance } from '../context/FinanceContext';
import { CURRENCIES } from '../utils/formatters';
import {
  Download,
  Upload,
  RefreshCw,
  Trash2,
  Smartphone,
  Share,
  PlusSquare,
  ShieldCheck,
  Globe
} from 'lucide-react';

export default function SettingsTab() {
  const {
    currency,
    setCurrency,
    exportBackup,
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
      const content = event.target?.result;
      if (typeof content === 'string') {
        importBackup(content);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* iOS Installation Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '20px',
          background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(129, 140, 248, 0.08))',
          border: '1px solid rgba(56, 189, 248, 0.25)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
          <Smartphone size={22} color="#38bdf8" />
          <h3 style={{ fontSize: '1rem', fontWeight: 800 }}>Install on iPhone (iOS)</h3>
        </div>

        <ol
          style={{
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.6',
            paddingLeft: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
          }}
        >
          <li>Open this link in <strong>Safari</strong> on your iPhone.</li>
          <li>
            Tap the <strong>Share <Share size={14} style={{ verticalAlign: 'middle' }} /></strong> icon at the bottom.
          </li>
          <li>
            Select <strong>Add to Home Screen <PlusSquare size={14} style={{ verticalAlign: 'middle' }} /></strong>.
          </li>
          <li>Launch Aura full-screen as a free native-feeling iOS app!</li>
        </ol>
      </div>

      {/* Currency Preference */}
      <div className="glass-panel" style={{ padding: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <Globe size={18} color="#38bdf8" />
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Base Currency</h3>
        </div>

        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="form-select"
        >
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name} ({c.symbol} - {c.code})
            </option>
          ))}
        </select>
      </div>

      {/* Backup & Restore Data */}
      <div className="glass-panel" style={{ padding: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <ShieldCheck size={18} color="#34d399" />
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Vault Data Backup & Sync</h3>
        </div>

        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
          Your data lives 100% locally in your device storage. Export a JSON backup to save in iCloud Drive or Files.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <button className="action-btn btn-secondary" onClick={exportBackup}>
            <Download size={16} />
            <span>Export JSON</span>
          </button>

          <button className="action-btn btn-secondary" onClick={() => fileInputRef.current?.click()}>
            <Upload size={16} />
            <span>Import JSON</span>
          </button>

          <input
            type="file"
            accept=".json"
            ref={fileInputRef}
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </div>
      </div>

      {/* Reset & Storage Clear Actions */}
      <div className="glass-panel" style={{ padding: '18px' }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px', color: '#f43f5e' }}>
          Danger Zone & Utilities
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            onClick={() => {
              if (window.confirm('Reset all transactions and budgets back to sample demo data?')) {
                resetToDemoData();
              }
            }}
            style={{
              padding: '12px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid var(--border-light)',
              color: 'var(--text-main)',
              fontSize: '0.85rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer'
            }}
          >
            <RefreshCw size={16} />
            <span>Restore Demo Seed Data</span>
          </button>

          <button
            onClick={() => {
              if (window.confirm('Are you sure? This will delete all saved transactions permanently.')) {
                clearAllData();
              }
            }}
            style={{
              padding: '12px',
              borderRadius: '12px',
              background: 'rgba(244, 63, 94, 0.12)',
              border: '1px solid rgba(244, 63, 94, 0.3)',
              color: '#f43f5e',
              fontSize: '0.85rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer'
            }}
          >
            <Trash2 size={16} />
            <span>Wipe Local Storage</span>
          </button>
        </div>
      </div>
    </div>
  );
}
