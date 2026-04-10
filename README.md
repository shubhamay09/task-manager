# Task Manager

A full-stack task management app built with Node.js/Express (backend) and plain HTML/CSS/JS (frontend).

## Stack

| Layer    | Tech                        |
|----------|-----------------------------|
| Backend  | Node.js · Express · in-memory store |
| Frontend | HTML · CSS · Vanilla JS     |

## Project Structure

```
taskmanager/
├── backend/
│   ├── src/
│   │   ├── server.js          # Entry point
│   │   ├── store.js           # In-memory data layer
│   │   └── routes/
│   │       └── tasks.js       # Task CRUD router
│   └── package.json
├── frontend/
│   └── index.html             # Single-file SPA
└── README.md
```

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
npm start
# API runs on http://localhost:3001
```

For dev mode with auto-restart (Node 18+):
```bash
npm run dev
```

### 2. Frontend

Open `frontend/index.html` directly in your browser — no build step needed.

> The frontend expects the API at `http://localhost:3001`. Start the backend first.

---

## API Reference

| Method | Endpoint        | Description              |
|--------|-----------------|--------------------------|
| GET    | `/tasks`        | List all tasks           |
| GET    | `/tasks?status=completed` | Filter tasks |
| GET    | `/tasks?status=incomplete` | Filter tasks |
| POST   | `/tasks`        | Create a task            |
| PATCH  | `/tasks/:id`    | Update title / completed |
| DELETE | `/tasks/:id`    | Delete a task            |

**POST /tasks body:**
```json
{ "title": "My task" }
```

**PATCH /tasks/:id body (any/all fields):**
```json
{ "completed": true, "title": "Updated title" }
```

---

## Features

- Create, view, complete, edit, and delete tasks
- Filter by All / Active / Done
- Loading and error states
- Edit task title inline (click ✎)
- Validation on both frontend and backend
- Clean JSON error responses from API

## Assumptions & Trade-offs

- **In-memory storage**: Tasks reset on server restart. A real deployment would swap `store.js` for a database (e.g. SQLite or PostgreSQL) with minimal changes to the rest of the codebase.
- **No auth**: Out of scope for this exercise; would add JWT middleware in `server.js`.
- **Single HTML file frontend**: Avoids a Node/bundler dependency for the frontend, keeping setup to one step. A React version would follow the same API contract.
- **CORS open**: `cors()` allows all origins; in production this would be locked to the frontend's domain.
