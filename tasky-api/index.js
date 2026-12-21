import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

const port = process.env.PORT;
const host = process.env.HOST;

app.get('/', (req, res) => {
  res.send('Welcome to the Tasky API!');
});

app.listen(port, host, () => {
  console.info(`Server running at http://${host}:${port}`);
});