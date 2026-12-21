import express from 'express';
import Task from './taskModel.js';
import mongoose from 'mongoose';

const router = express.Router();

router.get('/', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid task ID' });
  }

  const task = await Task.findById(id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json(task);
});

router.post('/', async (req, res) => {
  const { title, description, deadline, priority } = req.body ?? {};

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'Title is required' });
  }

  const task = await Task.create({
  title: title.trim(),
  description,
  deadline,
  priority,
  done: false
});

  res.status(201).json(task);
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid task ID' });
  }

  const { title, done } = req.body ?? {};

  if (typeof title !== 'string' || !title.trim() ||
      typeof done !== 'boolean') {
    return res.status(400).json({ message: 'Invalid task data' });
  }

  const task = await Task.findByIdAndUpdate(
    id,
    { title: title.trim(), done },
    { returnDocument: 'after', runValidators: true }
  );

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json(task);
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid task ID' });
  }

  const task = await Task.findByIdAndDelete(id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.status(204).send();
});

export default router;