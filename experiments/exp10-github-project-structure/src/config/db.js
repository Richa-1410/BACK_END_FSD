import { MongoClient } from 'mongodb';

let db;

export async function connectDB() {
  if (db) return db;
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
  const dbName = process.env.DB_NAME || 'studentDB';

  const client = new MongoClient(uri);
  await client.connect();
  db = client.db(dbName);
  console.log(`MongoDB connected: ${dbName}`);
  return db;
}

export function getCollection(name = 'students') {
  if (!db) {
    throw new Error('Database connection not initialized.');
  }
  return db.collection(name);
}
