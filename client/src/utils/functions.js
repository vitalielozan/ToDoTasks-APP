export const labels = {
  all: 'All', todo: 'To Do', inprogress: 'In Progress',
  pending: 'Pending', completed: 'Completed', overdue: 'Overdue',
};

export function isOverdue(task, day) {
  const due = task.dueDate?.slice(0, 10);
  return Boolean(due && due < day && task.status !== 'completed');
}

export function summarize(tasks, day) {
  const counts = { all: tasks.length, todo: 0, inprogress: 0, pending: 0, completed: 0, overdue: 0 };
  for (const task of tasks) {
    if (['todo', 'inprogress', 'pending', 'completed'].includes(task.status)) {
      counts[task.status]++;
    }
    if (isOverdue(task, day)) counts.overdue++;
  }
  return counts;
}
