import { limits, statuses } from '../../../taskRules.mjs';
import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    taskName: {
      type: String,
      trim: true,
      minlength: limits.taskName[0],
      maxlength: limits.taskName[1],
      required: true,
    },
    taskDetails: {
      type: String,
      trim: true,
      minlength: limits.taskDetails[0],
      maxlength: limits.taskDetails[1],
      required: true,
    },
    dueDate: { type: Date, required: true },
    status: {
      enum: statuses,
      default: 'todo',
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Task = mongoose.model('Task', taskSchema);

export default Task;
