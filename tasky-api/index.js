import express from 'express';
import dotenv from 'dotenv';
import tasksRouter from './api/tasks/index.js';
import usersRouter from './api/users/index.js';
import connectDB from './db/index.js';
import authenticate from './middleware/auth.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use('/api/tasks', authenticate, tasksRouter);
app.use('/api/users', usersRouter);

const port = process.env.PORT;
const host = process.env.HOST;

app.get('/', (req, res) => {
  res.send('Welcome to the Tasky API!');
});

connectDB().then(() => {
  app.listen(port, host, () => {
    console.info(`Server running at http://${host}:${port}`);
  });
});