// LocalStorage helpers for Farm & Home Daily Tracker

export const STORAGE_KEYS = {
  TRANSACTIONS: 'fh_tracker_transactions_v1',
  NOTES: 'fh_tracker_notes_v1',
  ALERTS: 'fh_tracker_alerts_v1',
  BUDGETS: 'fh_tracker_budgets_v1',
  CURRENCY: 'fh_tracker_currency_v1',
  THEME: 'fh_tracker_theme_v1',
  NOTIFY_ENABLED: 'fh_tracker_notify_v1'
};

export function loadFromStorage(key, fallbackValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallbackValue;
  } catch (error) {
    console.error(`Error loading "${key}" from storage:`, error);
    return fallbackValue;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving "${key}" to storage:`, error);
  }
}

export function exportBackupData(state) {
  const json = JSON.stringify(state, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const downloadAnchor = document.createElement('a');
  const now = new Date();
  const dateTag = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
  downloadAnchor.href = url;
  downloadAnchor.download = `Farm_Home_Backup_${dateTag}.json`;
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function clearAllStorage() {
  Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
}
