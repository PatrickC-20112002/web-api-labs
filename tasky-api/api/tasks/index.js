import express from 'express';

const router = express.Router();

const tasks = [
  {
    id: 1,
    title: 'Complete API Lab 1',
    completed: false
  },
  {
    id: 2,
    title: 'Learn Express',
    completed: true
  },
  {
    id: 3,
    title: 'Complete Assignment 2',
    completed: false
  }
];

router.get('/', (req, res) => {
  res.json(tasks);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json(task);
});

router.post('/', (req, res) => {
  const { title } = req.body ?? {};

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'Title is required' });
  }

  const task = {
    id: Math.max(0, ...tasks.map(task => task.id)) + 1,
    title: title.trim(),
    completed: false
  };

  tasks.push(task);

  res.status(201).json(task);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const { title, completed } = req.body ?? {};

  if (typeof title !== 'string' || !title.trim() ||
      typeof completed !== 'boolean') {
    return res.status(400).json({ message: 'Invalid task data' });
  }

  task.title = title.trim();
  task.completed = completed;

  res.json(task);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex(task => task.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  tasks.splice(index, 1);

  res.status(204).send();
});

export default router;