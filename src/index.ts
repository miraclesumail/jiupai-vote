import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { usersHandler } from './routes/users.js';
import { healthHandler } from './routes/health.js';
import { studentsHandler } from './routes/students.js';
import { loginHandler } from './routes/auth.js';
import { optionsHandler } from './routes/options.js';
import { voteHandler, voteResultsHandler, myVoteHandler } from './routes/vote.js';
import { connectToMongoDB, disconnectFromMongoDB, getDb } from './db/mongo.js';
import { ensureVoteCollections } from './db/seed.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', healthHandler);
app.get('/api/users', usersHandler);
app.get('/api/students', studentsHandler);

app.get('/api/options', optionsHandler);
app.post('/api/login', loginHandler);
app.post('/api/vote', voteHandler);
app.get('/api/vote/results', voteResultsHandler);
app.get('/api/vote/me', myVoteHandler);

app.get('/', (_req, res) => {
  res.json({
    message: 'jiupai-vote is running',
    endpoints: [
      'GET  /api/health',
      'GET  /api/options',
      'GET  /api/users',
      'POST /api/login',
      'POST /api/vote',
      'GET  /api/vote/results',
      'GET  /api/vote/me?name=',
      'GET  /api/students',
    ],
  });
});

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error('[boot] MONGODB_URI missing, cannot start vote service');
    process.exit(1);
  }

  try {
    await connectToMongoDB();
    const db = await getDb();
    await ensureVoteCollections(db);
  } catch (err) {
    console.error('[boot] mongo init failed', err);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

process.on('SIGINT', () => {
  void disconnectFromMongoDB().finally(() => process.exit(0));
});
process.on('SIGTERM', () => {
  void disconnectFromMongoDB().finally(() => process.exit(0));
});

void main();
