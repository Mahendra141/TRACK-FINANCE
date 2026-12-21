import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { NOTE_TAGS, formatRelativeDateTime } from '../utils/formatters';
import { Plus, Search, Pin, Trash2, Edit3, X, Check, NotebookPen } from 'lucide-react';

export default function NotesTab() {
  const { notes, addNote, updateNote, togglePinNote, deleteNote } = useFinance();

  const [searchQuery, setSearchQuery] = useState('');
  const [tagFilter, setTagFilter] = useState('All');
  const [showEditor, setShowEditor] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tag, setTag] = useState('Farm');
  const [pinned, setPinned] = useState(false);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes
      .filter((n) => {
        const matchesTag = tagFilter === 'All' || n.tag === tagFilter;
        const matchesSearch =
          !q ||
          (n.title || '').toLowerCase().includes(q) ||
          (n.content || '').toLowerCase().includes(q);
        return matchesTag && matchesSearch;
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return (b.updatedAt || '').localeCompare(a.updatedAt || '');
      });
  }, [notes, searchQuery, tagFilter]);

  const openNewNote = () => {
    setEditingNote(null);
    setTitle('');
    setContent('');
    setTag(tagFilter !== 'All' ? tagFilter : 'Farm');
    setPinned(false);
    setShowEditor(true);
  };

  const openEditNote = (note) => {
    setEditingNote(note);
    setTitle(note.title || '');
    setContent(note.content || '');
    setTag(note.tag || 'General');
    setPinned(Boolean(note.pinned));
    setShowEditor(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;
    const payload = {
      title: title.trim() || content.trim().slice(0, 32),
      content: content.trim(),
      tag,
      pinned
    };
    if (editingNote) {
      updateNote(editingNote.id, payload);
    } else {
      addNote(payload);
    }
    setShowEditor(false);
  };

  const badgeClass = (t) => (t === 'Farm' ? 'farm' : t === 'Family' ? 'family' : 'general');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Search + Add Note */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <div className="search-wrap" style={{ flex: 1 }}>
          <Search size={17} className="search-icon" />
          <input
            type="text"
            className="form-input"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ padding: '11px 14px 11px 40px' }}
          />
        </div>
        <button className="btn btn-primary" onClick={openNewNote} style={{ padding: '11px 14px' }}>
          <Plus size={18} />
          <span>Note</span>
        </button>
      </div>

      {/* Tag filter pills */}
      <div className="pill-row">
        {['All', ...NOTE_TAGS].map((t) => (
          <button
            key={t}
            className={`pill-btn ${tagFilter === t ? (t === 'Family' ? 'active-family' : 'active') : ''}`}
            onClick={() => setTagFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Notes list */}
      {filteredNotes.length === 0 ? (
        <div className="card empty-box">
          <NotebookPen size={26} color="var(--text-muted)" />
          <p>No notes yet. Save crop plans, udhar details, shopping lists, or daily reminders here.</p>
          <button className="btn btn-soft btn-sm" onClick={openNewNote}>
            <Plus size={15} /> Write First Note
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="card"
              style={{
                padding: '14px',
                borderColor: note.pinned ? 'var(--warn-border)' : 'var(--border)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                <div style={{ minWidth: 0, flex: 1 }} onClick={() => openEditNote(note)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
                    {note.pinned && <Pin size={13} color="var(--warn)" fill="var(--warn)" />}
                    <strong style={{ fontSize: '0.94rem', color: 'var(--text-main)' }}>{note.title}</strong>
                    <span className={`scope-badge ${badgeClass(note.tag)}`}>{note.tag}</span>
                  </div>
                  {note.content && (
                    <p
                      style={{
                        fontSize: '0.84rem',
                        color: 'var(--text-secondary)',
                        marginTop: '6px',
                        whiteSpace: 'pre-wrap',
                        lineHeight: 1.45
                      }}
                    >
                      {note.content}
                    </p>
                  )}
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                    Updated {formatRelativeDateTime(note.updatedAt)}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flexShrink: 0 }}>
                  <button
                    className="tiny-icon-btn"
                    title={note.pinned ? 'Unpin' : 'Pin to top'}
                    style={{ color: note.pinned ? 'var(--warn)' : 'var(--text-muted)' }}
                    onClick={() => togglePinNote(note.id)}
                  >
                    <Pin size={16} />
                  </button>
                  <button className="tiny-icon-btn" title="Edit note" onClick={() => openEditNote(note)}>
                    <Edit3 size={15} />
                  </button>
                  <button
                    className="tiny-icon-btn"
                    title="Delete note"
                    style={{ color: 'var(--expense)' }}
                    onClick={() => {
                      if (window.confirm(`Delete note "${note.title}"?`)) {
                        deleteNote(note.id);
                      }
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Note Editor Modal */}
      {showEditor && (
        <div className="modal-overlay" onClick={() => setShowEditor(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="drag-handle" />
            <div className="modal-head">
              <h2>{editingNote ? 'Edit Note' : 'New Daily Note'}</h2>
              <button type="button" className="icon-btn" onClick={() => setShowEditor(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Tag</label>
                <div className="chip-grid">
                  {NOTE_TAGS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`cat-chip ${tag === t ? (t === 'Family' ? 'selected-family' : 'selected') : ''}`}
                      onClick={() => setTag(t)}
                    >
                      {t}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="cat-chip"
                    onClick={() => setPinned(!pinned)}
                    style={{
                      marginLeft: 'auto',
                      background: pinned ? 'var(--warn-soft)' : 'var(--bg-input)',
                      borderColor: pinned ? 'var(--warn-border)' : 'var(--border)',
                      color: pinned ? 'var(--warn)' : 'var(--text-secondary)'
                    }}
                  >
                    <Pin size={13} /> {pinned ? 'Pinned' : 'Pin'}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Spray date, Shop udhar, Grocery list"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label className="form-label">Details</label>
                <textarea
                  className="form-textarea"
                  placeholder="Write anything you want to remember..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={5}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Check size={18} />
                <span>{editingNote ? 'Update Note' : 'Save Note'}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
