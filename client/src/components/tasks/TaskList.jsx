import TaskFilter from './TaskFilter.jsx';
import TaskCard from './TaskCard.jsx';
import EmptyMessage from '../ui/EmptyMessage.jsx';
import { useFilterTasks } from '../../hooks/useFilterTasks.js';
import { isOverdue } from '../../utils/functions.js';

export default function TaskList() {
  const { filteredTasks, day } = useFilterTasks();
  return (
    <section id="tasks" aria-labelledby="tasks-title">
      <div className="section-title">
        <h2 id="tasks-title">My tasks</h2>
        <TaskFilter />
      </div>
      {filteredTasks.length ? (
        <div className="task-grid">
          {filteredTasks.map((task) => (
            <TaskCard key={task._id} task={task} overdue={isOverdue(task, day)} />
          ))}
        </div>
      ) : <EmptyMessage />}
    </section>
  );
}
