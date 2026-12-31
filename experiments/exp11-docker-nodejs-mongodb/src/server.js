import express from 'express';
import { MongoClient, ObjectId } from 'mongodb';

const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'studentDB';

const app = express();
app.use(express.json());

let studentsCollection;

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', databaseConnected: Boolean(studentsCollection) });
});

app.get('/students', async (_req, res) => {
  try {
    const list = await studentsCollection.find({}).toArray();
    res.status(200).json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/students', async (req, res) => {
  try {
    const { name, age, course } = req.body;
    if (!name || age === undefined || !course) {
      return res.status(400).json({ error: 'name, age, and course are required.' });
    }
    const doc = { name: String(name).trim(), age: Number(age), course: String(course).trim() };
    const result = await studentsCollection.insertOne(doc);
    return res.status(201).json({ _id: result.insertedId, ...doc });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.delete('/students/:id', async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid student ID.' });
    }
    const result = await studentsCollection.deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'Student not found.' });
    return res.status(200).json({ message: 'Student deleted.' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

async function start() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  studentsCollection = client.db(DB_NAME).collection('students');
  console.log(`Connected to MongoDB at ${MONGODB_URI}/${DB_NAME}`);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dockerized Node.js app listening on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start app:', err.message);
  process.exit(1);
});
