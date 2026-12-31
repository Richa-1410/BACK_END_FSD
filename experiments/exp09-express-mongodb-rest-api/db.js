import { MongoClient } from 'mongodb';

let client;
let studentsCollection;

export async function connectDB() {
  if (studentsCollection) return studentsCollection;

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
  const dbName = process.env.DB_NAME || 'studentDB';

  client = new MongoClient(uri);
  await client.connect();
  studentsCollection = client.db(dbName).collection('students');
  console.log(`Connected to MongoDB (${dbName}.students)`);
  return studentsCollection;
}

export function getStudentsCollection() {
  if (!studentsCollection) {
    throw new Error('Database not connected. Call connectDB() first.');
  }
  return studentsCollection;
}

export async function closeDB() {
  if (client) {
    await client.close();
    client = null;
    studentsCollection = null;
  }
}
