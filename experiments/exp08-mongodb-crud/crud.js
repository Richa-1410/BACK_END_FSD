import { MongoClient } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = 'studentDB';
const COLLECTION_NAME = 'students';

async function runCrud() {
  const client = new MongoClient(MONGODB_URI);

  try {
    await client.connect();
    const students = client.db(DB_NAME).collection(COLLECTION_NAME);

    // Clear previous demo data so repeated runs stay deterministic
    await students.deleteMany({});

    // 1. Insert 5 student records
    const sampleStudents = [
      { name: 'Aarav', age: 19, course: 'B.Tech CSE' },
      { name: 'Diya', age: 22, course: 'B.Tech IT' },
      { name: 'Kabir', age: 21, course: 'B.Tech ECE' },
      { name: 'Meera', age: 20, course: 'B.Tech CSE' },
      { name: 'Rohan', age: 23, course: 'B.Tech AI' }
    ];
    const insertResult = await students.insertMany(sampleStudents);
    console.log(`[1. INSERT] Inserted ${insertResult.insertedCount} student records.`);

    // 2. Find all students older than 20
    const olderThan20 = await students.find({ age: { $gt: 20 } }).toArray();
    console.log('[2. FIND age > 20]', olderThan20);

    // 3. Update a student's age using $set
    const updateResult = await students.updateOne(
      { name: 'Aarav' },
      { $set: { age: 21 } }
    );
    console.log(
      `[3. UPDATE $set] Matched: ${updateResult.matchedCount}, Modified: ${updateResult.modifiedCount}`
    );

    // 4. Delete one student
    const deleteResult = await students.deleteOne({ name: 'Meera' });
    console.log(`[4. DELETE] Deleted count: ${deleteResult.deletedCount}`);

    // Print remaining students
    const remaining = await students.find({}).toArray();
    console.log('[FINAL COLLECTION]', remaining);
  } finally {
    await client.close();
  }
}

runCrud().catch((err) => {
  console.error('MongoDB CRUD error:', err.message);
  process.exitCode = 1;
});
