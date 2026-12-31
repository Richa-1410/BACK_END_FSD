import { ObjectId } from 'mongodb';
import { getCollection } from '../config/db.js';

export async function createStudent(req, res) {
  try {
    const { name, age, course } = req.body;
    if (!name || age === undefined || !course) {
      return res.status(400).json({ error: 'name, age, and course are required.' });
    }
    const student = { name: String(name).trim(), age: Number(age), course: String(course).trim() };
    const result = await getCollection('students').insertOne(student);
    return res.status(201).json({ _id: result.insertedId, ...student });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getAllStudents(_req, res) {
  try {
    const students = await getCollection('students').find({}).toArray();
    return res.status(200).json(students);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function updateStudent(req, res) {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid student ID.' });
    }
    const updates = {};
    if (req.body.name !== undefined) updates.name = String(req.body.name).trim();
    if (req.body.age !== undefined) updates.age = Number(req.body.age);
    if (req.body.course !== undefined) updates.course = String(req.body.course).trim();

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No valid update fields provided.' });
    }

    const updated = await getCollection('students').findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $set: updates },
      { returnDocument: 'after' }
    );

    if (!updated) return res.status(404).json({ error: 'Student not found.' });
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function deleteStudent(req, res) {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid student ID.' });
    }
    const result = await getCollection('students').deleteOne({
      _id: new ObjectId(req.params.id)
    });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    return res.status(200).json({ message: 'Student deleted.' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
