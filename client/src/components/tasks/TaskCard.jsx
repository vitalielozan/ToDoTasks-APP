import StatusBadge from './StatusBadge.jsx';
import TaskActions from './TaskActions.jsx';

export default function TaskCard({ task, overdue }) {
  return (
    <article className="task-card">
      <div className="d-flex justify-content-between align-items-center">
        <code>#{task._id.slice(-6).toUpperCase()}</code>
        <StatusBadge status={task.status} id={task._id} />
      </div>
      <h3>{task.taskName}</h3>
      <p>{task.taskDetails}</p>
      <footer>
        <TaskActions {...task} id={task._id} overdue={overdue} />
      </footer>
    </article>
  );
}
