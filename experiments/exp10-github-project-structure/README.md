# Experiment 10: MongoDB + Express GitHub Project

Cleanly organized Node.js + Express + MongoDB REST API structured for GitHub version control.

## Folder Structure
```text
exp10-github-project-structure/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── studentController.js
    └── routes/
        └── studentRoutes.js
```

## Setup & Run
```bash
cp .env.example .env
npm install
npm start
```

## API Endpoints
- `GET /health` — Health check
- `POST /students` — Create student
- `GET /students` — List all students
- `PUT /students/:id` — Update student by ID
- `DELETE /students/:id` — Delete student by ID
