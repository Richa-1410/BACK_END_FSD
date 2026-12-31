import { Router } from 'express';
import { ObjectId } from 'mongodb';
import { getStudentsCollection } from '../db.js';

const router = Router();

function parseObjectId(id) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

// POST /students - Add a new student
router.post('/', async (req, res) => {
  try {
    const { name, age, course } = req.body;
    if (!name || age === undefined || !course) {
      return res.status(400).json({ error: 'Fields "name", "age", and "course" are required.' });
    }

    const doc = {
      name: String(name).trim(),
      age: Number(age),
      course: String(course).trim(),
      createdAt: new Date()
    };

    const result = await getStudentsCollection().insertOne(doc);
    return res.status(201).json({ _id: result.insertedId, ...doc });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /students - Retrieve all students
router.get('/', async (_req, res) => {
  try {
    const students = await getStudentsCollection().find({}).toArray();
    return res.status(200).json(students);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// PUT /students/:id - Update a student by ID
router.put('/:id', async (req, res) => {
  try {
    const objectId = parseObjectId(req.params.id);
    if (!objectId) {
      return res.status(400).json({ error: 'Invalid student ID format.' });
    }

    const updates = {};
    if (req.body.name !== undefined) updates.name = String(req.body.name).trim();
    if (req.body.age !== undefined) updates.age = Number(req.body.age);
    if (req.body.course !== undefined) updates.course = String(req.body.course).trim();

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'Provide at least one field to update.' });
    }

    const updated = await getStudentsCollection().findOneAndUpdate(
      { _id: objectId },
      { $set: updates },
      { returnDocument: 'after' }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    return res.status(200).json(updated);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// DELETE /students/:id - Delete a student
router.delete('/:id', async (req, res) => {
  try {
    const objectId = parseObjectId(req.params.id);
    if (!objectId) {
      return res.status(400).json({ error: 'Invalid student ID format.' });
    }

    const result = await getStudentsCollection().deleteOne({ _id: objectId });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    return res.status(200).json({ message: 'Student deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
