import api from '../lib/axios.js';

export async function listTasks(signal) {
  const { data } = await api.get('/get', { signal, timeout: 15000 });
  if (!Array.isArray(data)) throw new Error('Invalid task list');
  return data;
}

export async function createTask(task) {
  const { data } = await api.post('/add', task);
  return data.task;
}

export async function updateTask(id, changes) {
  const { data } = await api.put('/edit/' + id, changes);
  return data.task;
}

export async function updateStatus(id, status) {
  const { data } = await api.patch('/status/' + id, { status });
  return data;
}

export const removeTask = (id) => api.delete('/delete/' + id);
