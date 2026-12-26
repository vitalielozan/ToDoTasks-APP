import { useFilterTasks } from '../../hooks/useFilterTasks.js';
import { labels } from '../../utils/functions.js';

export default function TaskFilter() {
  const { activeFilter, setActiveFilter, counts } = useFilterTasks();
  return (
    <div className="filters" role="group" aria-label="Filter tasks">
      {Object.entries(labels).map(([key, label]) => (
        <button key={key} aria-pressed={activeFilter === key} onClick={() => setActiveFilter(key)}>
          {label} <span>{counts[key]}</span>
        </button>
      ))}
    </div>
  );
}
