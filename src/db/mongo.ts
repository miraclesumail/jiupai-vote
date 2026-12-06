import { MongoClient, type Db } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'test';

if (!uri) {
  console.warn('[mongo] MONGODB_URI is not set');
}

const client = uri ? new MongoClient(uri) : null;
let connectPromise: Promise<MongoClient> | null = null;

export async function connectToMongoDB(): Promise<MongoClient> {
  if (!client) {
    throw new Error('MONGODB_URI is not configured');
  }
  if (!connectPromise) {
    connectPromise = client.connect().then((c) => {
      console.log('You successfully connected to MongoDB!');
      return c;
    });
  }
  return connectPromise;
}

export async function getDb(): Promise<Db> {
  const c = await connectToMongoDB();
  return c.db(dbName);
}

export async function disconnectFromMongoDB(): Promise<void> {
  if (!client) return;
  await client.close();
  connectPromise = null;
}
