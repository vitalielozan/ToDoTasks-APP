import { useState, useMemo, useEffect } from 'react';
import { useTasksContext } from '../hooks/useTasksContext';
import { FilterTasksContext } from './context';
import { today } from '../../../taskRules.mjs';
import { summarize, isOverdue } from '../utils/functions.js';

export default function FilterTasksProvider({ children }) {
  const { taskList } = useTasksContext();
  const [activeFilter, setActiveFilter] = useState('all');
  const [day, setDay] = useState(today);

  useEffect(() => {
    const timer = setInterval(() => setDay(today()), 60000);
    return () => clearInterval(timer);
  }, []);

  const counts = useMemo(() => summarize(taskList, day), [taskList, day]);
  const filteredTasks = useMemo(() => {
    if (activeFilter === 'all') return taskList;
    return taskList.filter((task) => activeFilter === 'overdue'
      ? isOverdue(task, day) : task.status === activeFilter);
  }, [taskList, activeFilter, day]);

  return (
    <FilterTasksContext.Provider value={{ day, counts, activeFilter, setActiveFilter, filteredTasks }}>
      {children}
    </FilterTasksContext.Provider>
  );
}
