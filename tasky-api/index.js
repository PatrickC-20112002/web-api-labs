import express from 'express';
import dotenv from 'dotenv';
import tasksRouter from './api/tasks/index.js';
import connectDB from './db/index.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use('/api/tasks', tasksRouter);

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

const port = process.env.PORT;
const host = process.env.HOST;

app.get('/', (req, res) => {
  res.send('Welcome to the Tasky API!');
});

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.get('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json(task);
});

app.post('/api/tasks', (req, res) => {
  const { title } = req.body;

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

app.put('/api/tasks/:id', (req, res) => {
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

app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex(task => task.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  tasks.splice(index, 1);

  res.status(204).send();
});

connectDB().then(() => {
  app.listen(port, host, () => {
    console.info(`Server running at http://${host}:${port}`);
  });
});