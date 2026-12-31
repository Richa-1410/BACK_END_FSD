# Experiment 8: MongoDB CRUD Operations on `studentDB.students`

Performs:
1. Insert 5 student records (`insertMany`)
2. Find all students older than 20 (`age: { $gt: 20 }`)
3. Update a student's age using `$set`
4. Delete one student (`deleteOne`)

## Run via Node.js
```bash
npm install
npm start
```

## Run via `mongosh`
```bash
mongosh < mongosh_commands.js
```
