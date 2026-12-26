import { useFilterTasks } from '../../hooks/useFilterTasks.js';
import { labels } from '../../utils/functions.js';
import NewTask from '../tasks/NewTask.jsx';

const icons = {
  all: 'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  inprogress: 'M12 3a9 9 0 1 1-9 9M12 7v5l4 2M4 8l.1-.1M7 5l.1-.1',
  completed: 'M21 12a9 9 0 1 1-4-7M8 11l4 4 9-10',
  overdue: 'M12 3 2 21h20L12 3ZM12 10v4m0 3v.2',
};

export default function Dashboard() {
  const { counts, activeFilter, setActiveFilter } = useFilterTasks();
  const percent = counts.all ? Math.round(counts.completed / counts.all * 100) : 0;
  return (
    <section id="dashboard" aria-labelledby="dashboard-title">
      <div className="section-title">
        <h1 id="dashboard-title">Dashboard</h1>
        <NewTask />
      </div>
      <div className="metrics">
        {Object.entries(icons).map(([key, path]) => (
          <button key={key} className={'metric ' + key} aria-pressed={activeFilter === key}
            onClick={() => setActiveFilter(key)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={path} />
            </svg>
            <span>{key === 'all' ? 'Total Tasks' : labels[key]}</span>
            <strong>{counts[key]}</strong>
          </button>
        ))}
      </div>
      <div className="completion">
        <label htmlFor="completion">Overall progress</label>
        <progress id="completion" value={counts.completed} max={counts.all || 1} />
        <strong>{percent}%</strong>
        <span>{counts.completed} of {counts.all} completed</span>
      </div>
    </section>
  );
}
