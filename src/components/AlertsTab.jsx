import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import {
  ALERT_TAGS,
  REPEAT_OPTIONS,
  getTodayISO,
  getAlertStatus,
  formatDate,
  formatTime12,
  formatCurrency,
  downloadAlertAsICS
} from '../utils/formatters';
import {
  Plus,
  Bell,
  BellRing,
  CalendarPlus,
  CheckCircle2,
  Circle,
  Trash2,
  Edit3,
  Repeat,
  X,
  Check,
  Receipt
} from 'lucide-react';

export default function AlertsTab() {
  const {
    alerts,
    currency,
    notifyEnabled,
    toggleBrowserNotifications,
    addAlert,
    updateAlert,
    toggleAlertDone,
    completeAlertAndLog,
    deleteAlert,
    showToast
  } = useFinance();

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('Farm');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState(getTodayISO());
  const [dueTime, setDueTime] = useState('08:00');
  const [repeat, setRepeat] = useState('none');
  const [notes, setNotes] = useState('');

  const groups = useMemo(() => {
    const dueNow = [];
    const upcoming = [];
    const done = [];

    alerts.forEach((a) => {
      const st = getAlertStatus(a);
      if (st === 'overdue' || st === 'today') dueNow.push(a);
      else if (st === 'upcoming') upcoming.push(a);
      else done.push(a);
    });

    const byDateTime = (a, b) =>
      `${a.dueDate || ''} ${a.dueTime || ''}`.localeCompare(`${b.dueDate || ''} ${b.dueTime || ''}`);

    return {
      dueNow: dueNow.sort(byDateTime),
      upcoming: upcoming.sort(byDateTime),
      done
    };
  }, [alerts]);

  const openNew = () => {
    setEditing(null);
    setTitle('');
    setTag('Farm');
    setAmount('');
    setDueDate(getTodayISO());
    setDueTime('08:00');
    setRepeat('none');
    setNotes('');
    setShowModal(true);
  };

  const openEdit = (a) => {
    setEditing(a);
    setTitle(a.title || '');
    setTag(a.tag || 'Farm');
    setAmount(a.amount ? String(a.amount) : '');
    setDueDate(a.dueDate || getTodayISO());
    setDueTime(a.dueTime || '08:00');
    setRepeat(a.repeat || 'none');
    setNotes(a.notes || '');
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const payload = { title, tag, amount, dueDate, dueTime, repeat, notes };
    if (editing) {
      updateAlert(editing.id, payload);
    } else {
      addAlert(payload);
    }
    setShowModal(false);
  };

  const handleAddToCalendar = (a) => {
    downloadAlertAsICS(a, currency);
    showToast('Calendar file downloaded — tap to add iPhone alarm');
  };

  const tagClass = (t) => (t === 'Farm' ? 'farm' : t === 'Family' ? 'family' : 'bill');

  const renderAlertCard = (a) => {
    const status = getAlertStatus(a);
    const repeatLabel = REPEAT_OPTIONS.find((r) => r.value === a.repeat)?.label || 'Once';
    const isOverdue = status === 'overdue';
    const isToday = status === 'today';

    return (
      <div
        key={a.id}
        className="card"
        style={{
          padding: '13px 14px',
          opacity: a.done ? 0.65 : 1,
          borderColor: isOverdue
            ? 'rgba(220, 38, 38, 0.45)'
            : isToday
            ? 'var(--warn-border)'
            : 'var(--border)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <button
            className="tiny-icon-btn"
            style={{
              marginTop: '1px',
              color: a.done ? 'var(--farm)' : isOverdue ? 'var(--expense)' : 'var(--text-muted)'
            }}
            onClick={() => toggleAlertDone(a.id)}
            aria-label={a.done ? 'Reopen alert' : 'Mark done'}
          >
            {a.done ? <CheckCircle2 size={21} /> : <Circle size={21} />}
          </button>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <strong
                style={{
                  fontSize: '0.92rem',
                  textDecoration: a.done ? 'line-through' : 'none',
                  color: 'var(--text-main)'
                }}
              >
                {a.title}
              </strong>
              <span className={`scope-badge ${tagClass(a.tag)}`}>{a.tag}</span>
            </div>

            <div
              style={{
                fontSize: '0.75rem',
                marginTop: '4px',
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '6px',
                color: isOverdue ? 'var(--expense)' : isToday ? 'var(--warn)' : 'var(--text-muted)',
                fontWeight: isOverdue || isToday ? 700 : 500
              }}
            >
              <span>
                {isOverdue ? 'Overdue • ' : ''}
                {formatDate(a.dueDate)} at {formatTime12(a.dueTime)}
              </span>
              {a.repeat && a.repeat !== 'none' && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', color: 'var(--text-secondary)' }}>
                  <Repeat size={11} /> {repeatLabel}
                </span>
              )}
              {a.amount && Number(a.amount) > 0 && (
                <span style={{ color: 'var(--text-main)', fontWeight: 700 }}>
                  • {formatCurrency(a.amount, currency)}
                </span>
              )}
            </div>

            {a.notes && (
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {a.notes}
              </p>
            )}

            {/* Action buttons */}
            {!a.done && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
                <button className="btn btn-soft btn-sm" onClick={() => handleAddToCalendar(a)}>
                  <CalendarPlus size={13} /> Add to iPhone Calendar
                </button>

                {a.amount && Number(a.amount) > 0 && (
                  <button className="btn btn-secondary btn-sm" onClick={() => completeAlertAndLog(a)}>
                    <Receipt size={13} /> Done &amp; Log
                  </button>
                )}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flexShrink: 0 }}>
            <button className="tiny-icon-btn" onClick={() => openEdit(a)} title="Edit alert">
              <Edit3 size={15} />
            </button>
            <button
              className="tiny-icon-btn"
              style={{ color: 'var(--expense)' }}
              title="Delete alert"
              onClick={() => {
                if (window.confirm(`Delete alert "${a.title}"?`)) {
                  deleteAlert(a.id);
                }
              }}
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Info Banner + Add Alert */}
      <div
        className="card"
        style={{
          padding: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px'
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <BellRing size={16} color="var(--farm)" /> Daily Reminders
          </div>
          <p style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Tap <strong>Add to iPhone Calendar</strong> on any alert for a real phone alarm even offline.
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={openNew} style={{ padding: '10px 13px', flexShrink: 0 }}>
          <Plus size={16} /> Alert
        </button>
      </div>

      {/* Live in-app notification toggle */}
      <div
        className="card"
        style={{
          padding: '11px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px'
        }}
      >
        <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          In-app alert popups while open
        </div>
        <button
          className={`btn btn-sm ${notifyEnabled ? 'btn-soft' : 'btn-secondary'}`}
          onClick={toggleBrowserNotifications}
        >
          <Bell size={13} /> {notifyEnabled ? 'On' : 'Enable'}
        </button>
      </div>

      {alerts.length === 0 ? (
        <div className="card empty-box">
          <Bell size={26} color="var(--text-muted)" />
          <p>No reminders yet. Set alerts for irrigation, spray dates, bills, EMIs, or family errands.</p>
          <button className="btn btn-soft btn-sm" onClick={openNew}>
            <Plus size={15} /> Create First Alert
          </button>
        </div>
      ) : (
        <>
          {groups.dueNow.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 className="section-title" style={{ color: 'var(--expense)', fontSize: '0.86rem' }}>
                Due Now ({groups.dueNow.length})
              </h3>
              {groups.dueNow.map(renderAlertCard)}
            </div>
          )}

          {groups.upcoming.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 className="section-title" style={{ fontSize: '0.86rem' }}>
                Upcoming ({groups.upcoming.length})
              </h3>
              {groups.upcoming.map(renderAlertCard)}
            </div>
          )}

          {groups.done.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 className="section-title" style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Completed ({groups.done.length})
              </h3>
              {groups.done.map(renderAlertCard)}
            </div>
          )}
        </>
      )}

      {/* Add / Edit Alert Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="drag-handle" />
            <div className="modal-head">
              <h2>{editing ? 'Edit Alert' : 'Set New Alert'}</h2>
              <button type="button" className="icon-btn" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Reminder Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Spray plot 2, Tractor EMI, Milk bill"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label className="form-label">Type</label>
                <div className="chip-grid">
                  {ALERT_TAGS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`cat-chip ${tag === t ? (t === 'Family' ? 'selected-family' : 'selected') : ''}`}
                      onClick={() => setTag(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    className="form-input"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Time</label>
                  <input
                    type="time"
                    className="form-input"
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="form-group">
                  <label className="form-label">Repeat</label>
                  <select
                    className="form-select"
                    value={repeat}
                    onChange={(e) => setRepeat(e.target.value)}
                  >
                    {REPEAT_OPTIONS.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Amount (optional)</label>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="any"
                    min="0"
                    className="form-input"
                    placeholder="e.g. 1200"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Note (optional)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Extra details..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Check size={18} />
                <span>{editing ? 'Save Alert' : 'Create Alert'}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
