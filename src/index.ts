import express from 'express';
import { listHandler } from './routes/list.js';
import { usersHandler } from './routes/users.js';
import { healthHandler } from './routes/health.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get('/api/health', healthHandler);
app.get('/api/list', listHandler);
app.get('/api/users', usersHandler);

app.get('/', (_req, res) => {
  res.json({
    message: 'render-demo-api is running',
    endpoints: ['/api/health', '/api/list', '/api/users'],
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
