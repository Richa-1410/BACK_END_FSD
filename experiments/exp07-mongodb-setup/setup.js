import { MongoClient } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = 'studentDB';
const COLLECTION_NAME = 'students';

async function setupDatabase() {
  const client = new MongoClient(MONGODB_URI);
  try {
    await client.connect();
    console.log('Connected to MongoDB:', MONGODB_URI);

    const db = client.db(DB_NAME);
    const existing = await db.listCollections({ name: COLLECTION_NAME }).toArray();

    if (existing.length === 0) {
      await db.createCollection(COLLECTION_NAME);
      console.log(`Created collection '${COLLECTION_NAME}' in database '${DB_NAME}'.`);
    } else {
      console.log(`Collection '${COLLECTION_NAME}' already exists in '${DB_NAME}'.`);
    }

    const collections = await db.listCollections().toArray();
    console.log(
      'Collections in studentDB:',
      collections.map((c) => c.name)
    );
  } finally {
    await client.close();
  }
}

setupDatabase().catch((err) => {
  console.error('MongoDB setup error:', err.message);
  process.exitCode = 1;
});
