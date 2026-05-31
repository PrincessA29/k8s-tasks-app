import React, { useState } from 'react';

const STATUS_CYCLE = ['todo', 'in-progress', 'done'];
const STATUS_LABEL = { 'todo': 'To Do', 'in-progress': 'In Progress', 'done': 'Done' };
const STATUS_COLOR = { 'todo': 'var(--todo)', 'in-progress': 'var(--in-progress)', 'done': 'var(--done)' };

export default function TaskCard({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || '');
  const [saving, setSaving] = useState(false);

  const cycleStatus = async () => {
    const next = STATUS_CYCLE[(STATUS_CYCLE.indexOf(task.status) + 1) % STATUS_CYCLE.length];
    await onUpdate(task.id, { status: next });
  };

  const saveEdit = async () => {
    if (!editTitle.trim()) return;
    setSaving(true);
    try {
      await onUpdate(task.id, { title: editTitle.trim(), description: editDesc.trim() });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const cancelEdit = () => {
    setEditTitle(task.title);
    setEditDesc(task.description || '');
    setEditing(false);
  };

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      transition: 'border-color 0.2s, transform 0.2s',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      {editing ? (
        <>
          <input value={editTitle} onChange={e => setEditTitle(e.target.value)}
            style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text)', fontSize: '15px', width: '100%' }} />
          <textarea value={editDesc} onChange={e => setEditDesc(e.target.value)} rows={3}
            placeholder="Description (optional)"
            style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text)', fontSize: '13px', width: '100%', resize: 'vertical' }} />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={saveEdit} disabled={saving}
              style={{ flex: 1, background: 'var(--accent)', color: '#000', borderRadius: '8px', padding: '8px', fontWeight: 600, fontSize: '13px' }}>
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button onClick={cancelEdit}
              style={{ flex: 1, background: 'var(--surface2)', color: 'var(--text-muted)', borderRadius: '8px', padding: '8px', fontSize: '13px' }}>
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '15px', lineHeight: 1.3 }}>{task.title}</span>
            <button onClick={() => onDelete(task.id)}
              style={{ background: 'none', color: 'var(--text-muted)', fontSize: '18px', lineHeight: 1, flexShrink: 0, padding: '2px 6px', borderRadius: '6px', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--danger)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
              ×
            </button>
          </div>
          {task.description && (
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', lineHeight: 1.5 }}>{task.description}</p>
          )}
          <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
            <button onClick={cycleStatus} style={{
              background: 'transparent',
              border: `1px solid ${STATUS_COLOR[task.status]}`,
              color: STATUS_COLOR[task.status],
              borderRadius: '20px',
              padding: '4px 12px',
              fontSize: '12px',
              fontWeight: 500,
              transition: 'all 0.2s',
            }}>
              {STATUS_LABEL[task.status]}
            </button>
            <button onClick={() => setEditing(true)}
              style={{ background: 'var(--surface2)', color: 'var(--text-muted)', borderRadius: '8px', padding: '4px 12px', fontSize: '12px' }}>
              Edit
            </button>
          </div>
        </>
      )}
    </div>
  );
}