// Storage and Data Management Helpers for Aura Finance

const STORAGE_KEYS = {
  TRANSACTIONS: 'aura_finance_transactions_v1',
  BUDGETS: 'aura_finance_budgets_v1',
  SUBSCRIPTIONS: 'aura_finance_subscriptions_v1',
  SETTINGS: 'aura_finance_settings_v1',
};

export function loadFromStorage(key, fallbackValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallbackValue;
  } catch (error) {
    console.error(`Error loading key "${key}" from localStorage:`, error);
    return fallbackValue;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving key "${key}" to localStorage:`, error);
  }
}

export function exportBackupData(state) {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
  const downloadAnchor = document.createElement('a');
  const dateTag = new Date().toISOString().split('T')[0];
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `Aura_Finance_Backup_${dateTag}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function clearAllStorage() {
  Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
}
