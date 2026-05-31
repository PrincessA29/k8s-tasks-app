import React, { useState } from 'react';
import { useTasks } from './hooks/useTasks';
import TaskCard from './components/TaskCard';
import AddTaskForm from './components/AddTaskForm';

const FILTERS = ['all', 'todo', 'in-progress', 'done'];
const FILTER_LABEL = { all: 'All', todo: 'To Do', 'in-progress': 'In Progress', done: 'Done' };

export default function App() {
  const { tasks, loading, error, createTask, updateTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);
  const counts = {
    all: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    'in-progress': tasks.filter(t => t.status === 'in-progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <header style={{
        borderBottom: '1px solid var(--border)',
        padding: '20px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        background: 'rgba(13,13,13,0.92)',
        backdropFilter: 'blur(12px)',
        zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: 32, height: 32, background: 'var(--accent)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '18px' }}>⚡</span>
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '20px', letterSpacing: '-0.02em' }}>TaskFlow</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: error ? 'var(--danger)' : 'var(--done)', boxShadow: `0 0 8px ${error ? 'var(--danger)' : 'var(--done)'}` }} />
          <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{error ? 'API Error' : 'Connected'}</span>
        </div>
      </header>

      <main style={{ maxWidth: 960, margin: '0 auto', padding: '40px 24px', display: 'grid', gridTemplateColumns: '300px 1fr', gap: '32px', alignItems: 'start' }}>
        {/* Sidebar */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'sticky', top: '88px' }}>
          <AddTaskForm onCreate={createTask} />
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>Filter</p>
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                background: filter === f ? 'var(--accent-dim)' : 'transparent',
                color: filter === f ? 'var(--accent)' : 'var(--text-muted)',
                border: filter === f ? '1px solid rgba(232,255,71,0.3)' : '1px solid transparent',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '13px',
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'all 0.15s',
              }}>
                {FILTER_LABEL[f]}
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '12px' }}>{counts[f]}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Task grid */}
        <section>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '20px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '28px', letterSpacing: '-0.03em' }}>{FILTER_LABEL[filter]}</h1>
            <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{filtered.length} task{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[1,2,3].map(i => (
                <div key={i} style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', height: '100px', animation: 'pulse 1.5s ease-in-out infinite', opacity: 0.5 }} />
              ))}
            </div>
          ) : error ? (
            <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius)', padding: '24px', textAlign: 'center' }}>
              <p style={{ color: 'var(--danger)', fontWeight: 600, marginBottom: '8px' }}>Could not connect to backend</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{error}</p>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius)', padding: '48px', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No tasks here yet. Add one!</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '12px' }}>
              {filtered.map(task => (
                <TaskCard key={task.id} task={task} onUpdate={updateTask} onDelete={deleteTask} />
              ))}
            </div>
          )}
        </section>
      </main>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 0.8; } }
      `}</style>
    </div>
  );
}