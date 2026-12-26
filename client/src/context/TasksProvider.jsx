import React, { useState, useEffect } from 'react';
import { TasksContext } from './context.js';
import * as tasks from '../services/taskService.js';

import toast from 'react-hot-toast';

function errorMessage(error) {
  if (error.response?.status === 400 && typeof error.response.data?.message === 'string') {
    return error.response.data.message;
  }
  if (error.response?.status === 429) return 'Too many requests. Please try again later.';
  if (!error.response) return 'Unable to connect to the server.';
  return 'Something went wrong. Please try again.';
}

async function save(change, message) {
  try {
    await change();
    toast.success(message);
    return true;
  } catch (error) {
    toast.error(errorMessage(error));
    return false;
  }
}

function TasksProvider({ children }) {
  const [taskList, setTaskList] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const retryTasks = () => {
    toast.dismiss('load-tasks');
    setLoading(true);
    setError(null);
    setAttempt((prev) => prev + 1);
  };

  useEffect(() => {
    const controller = new AbortController();
    async function fetchTasks() {
      try {
        const list = await tasks.listTasks(controller.signal);
        if (!controller.signal.aborted) setTaskList(list);
      } catch (err) {
        if (!controller.signal.aborted) {
          const message = errorMessage(err);
          setError(message);
          toast.error(message, { id: 'load-tasks' });
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    fetchTasks();
    return () => controller.abort();
  }, [attempt]);

  const onNewTaskAdd = (formData) =>
    save(async () => {
      const task = await tasks.createTask(formData);
      setTaskList((prev) => [task, ...prev]);
    }, 'Task created successfully!');

  const onStatusChange = (taskId, newStatus) =>
    save(async () => {
      const updated = await tasks.updateStatus(taskId, newStatus);
      setTaskList((prev) => prev.map((task) => task._id === taskId ? updated : task));
    }, 'Task status updated!');

  const deleteTaskById = (id) =>
    save(async () => {
      await tasks.removeTask(id);
      setTaskList((prev) => prev.filter((task) => task._id !== id));
    }, 'Task deleted successfully!');

  const editTaskById = (id, updatedList) =>
    save(async () => {
      const updatedTask = await tasks.updateTask(id, updatedList);
      setTaskList((prevTasks) =>
        prevTasks.map((task) => (task._id === id ? updatedTask : task))
      );
    }, 'Task updated successfully!');

  return (
    <TasksContext.Provider
      value={{
        taskList,
        loading,
        error,
        retryTasks,
        onNewTaskAdd,
        onStatusChange,
        deleteTaskById,
        editTaskById,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}

export default TasksProvider;
