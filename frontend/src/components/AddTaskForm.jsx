import React, { useState } from 'react';

export default function AddTaskForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!title.trim()) { setError('Title is required'); return; }
    setLoading(true);
    setError('');
    try {
      await onCreate(title.trim(), description.trim());
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }}>
      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '13px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)' }}>New Task</p>
      <input
        value={title}
        onChange={e => { setTitle(e.target.value); setError(''); }}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
        placeholder="Task title…"
        style={{ background: 'var(--surface2)', border: `1px solid ${error ? 'var(--danger)' : 'var(--border)'}`, borderRadius: '8px', padding: '10px 14px', color: 'var(--text)', fontSize: '15px', width: '100%', transition: 'border-color 0.2s' }}
      />
      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Description (optional)…"
        rows={2}
        style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 14px', color: 'var(--text)', fontSize: '13px', width: '100%', resize: 'vertical' }}
      />
      {error && <p style={{ color: 'var(--danger)', fontSize: '12px' }}>{error}</p>}
      <button onClick={handleSubmit} disabled={loading} style={{
        background: loading ? 'var(--surface2)' : 'var(--accent)',
        color: loading ? 'var(--text-muted)' : '#000',
        borderRadius: '8px',
        padding: '11px',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '14px',
        transition: 'all 0.2s',
        letterSpacing: '0.03em',
      }}>
        {loading ? 'Adding…' : '+ Add Task'}
      </button>
    </div>
  );
}