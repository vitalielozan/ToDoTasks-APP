import { useFilterTasks } from '../../hooks/useFilterTasks.js';
import NewTask from '../tasks/NewTask.jsx';

export default function EmptyMessage() {
  const { activeFilter, setActiveFilter } = useFilterTasks();
  const filtered = activeFilter !== 'all';
  return (
    <div className="empty">
      <svg width="54" height="54" viewBox="0 0 48 48" fill="none" stroke="currentColor"
        strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        <rect x="8" y="7" width="32" height="36" rx="7"/>
        <path d="M17 24l5 5 10-11M18 3h12"/>
      </svg>
      <h3>{filtered ? 'No matching tasks' : 'No tasks yet'}</h3>
      {filtered ? <button className="btn btn-outline-info" onClick={() => setActiveFilter('all')}>
        Show all tasks
      </button> : <NewTask />}
    </div>
  );
}
