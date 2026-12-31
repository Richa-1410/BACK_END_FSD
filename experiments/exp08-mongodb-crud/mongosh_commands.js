// Run inside mongosh: mongosh < mongosh_commands.js

use studentDB;

// 1. Insert 5 student records
db.students.insertMany([
  { name: "Aarav", age: 19, course: "B.Tech CSE" },
  { name: "Diya", age: 22, course: "B.Tech IT" },
  { name: "Kabir", age: 21, course: "B.Tech ECE" },
  { name: "Meera", age: 20, course: "B.Tech CSE" },
  { name: "Rohan", age: 23, course: "B.Tech AI" }
]);

// 2. Find all students older than 20
db.students.find({ age: { $gt: 20 } });

// 3. Update a student's age using $set
db.students.updateOne({ name: "Aarav" }, { $set: { age: 21 } });

// 4. Delete one student
db.students.deleteOne({ name: "Meera" });
