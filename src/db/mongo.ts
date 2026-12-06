import { MongoClient, type Db } from 'mongodb';

const uri =
  'mongodb+srv://bfwzking10_db_user:bPeDsCtPFIWqfR4K@cluster0.wk4hwgk.mongodb.net/?appName=Cluster0';
const dbName = 'test';

const client = new MongoClient(uri);
let connectPromise: Promise<MongoClient> | null = null;

export async function connectToMongoDB(): Promise<MongoClient> {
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
  await client.close();
  connectPromise = null;
}
