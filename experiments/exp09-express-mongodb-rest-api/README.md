# Experiment 9: Express + MongoDB REST API

## Endpoints
- `POST /students` — Add a new student (`{ "name": "Aarav", "age": 20, "course": "B.Tech CSE" }`)
- `GET /students` — Retrieve all students
- `PUT /students/:id` — Update a student by ID
- `DELETE /students/:id` — Delete a student by ID

## Setup & Run
```bash
cp .env.example .env
npm install
npm start
```
