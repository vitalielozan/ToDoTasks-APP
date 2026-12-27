import { validateTask, statuses } from '../../../taskRules.mjs';
import mongoose from 'mongoose';
import Task from '../models/Task.js';

function invalidTask(res, errors) {
  return res.status(400).json({ message: Object.values(errors)[0], errors });
}

export async function getAllTasks(req, res) {
  try {
    const tasks = await Task.find({}).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error fetching notes', error: error.message });
  }
}

export async function createTask(req, res) {
  const result = validateTask({ status: 'todo', ...req.body });
  if (!result.isValid) return invalidTask(res, result.errors);
  try {
    const newTask = await Task.create(result.data);
    res
      .status(201)
      .json({ message: 'Task created successfully', task: newTask });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({ message: 'Please check the task fields.' });
    }
    res.status(500).json({ message: 'Error creating task' });
  }
}

export async function updateStatus(req, res) {
  const { id } = req.params;
  const status = req.body?.status;
  if (!statuses.includes(status)) {
    return invalidTask(res, { status: 'Choose a valid status.' });
  }
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: 'Task not found' });
    }
    const task = await Task.findByIdAndUpdate(
      id,
      { status },
      { returnDocument: 'after', runValidators: true }
    );
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json(task);
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({ message: 'Please check the task fields.' });
    }
    res.status(500).json({ message: 'Error fetching task' });
  }
}

export async function updateTask(req, res) {
  const { id } = req.params;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const current = await Task.findById(id).select('dueDate status');
    if (!current) return res.status(404).json({ message: 'Task not found' });

    const originalDate = current.dueDate?.toISOString().slice(0, 10);
    const result = validateTask({ status: current.status, ...req.body }, originalDate);
    if (!result.isValid) return invalidTask(res, result.errors);

    const updatedTask = await Task.findOneAndUpdate(
      { _id: id },
      result.data,
      { returnDocument: 'after', runValidators: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res
      .status(200)
      .json({ message: 'Task updated successfully', task: updatedTask });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({ message: 'Please check the task fields.' });
    }
    res.status(500).json({ message: 'Error updating task' });
  }
}

export async function deleteTask(req, res) {
  const { id } = req.params;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ error: 'Task not found' });
    }
    const deletedTask = await Task.findByIdAndDelete({ _id: id });
    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res
      .status(200)
      .json({ message: 'Task deleted successfully', task: deletedTask });
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error deleting task', error: error.message });
  }
}
