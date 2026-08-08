# Task Manager — Full-Stack JavaScript App

A basic full-stack task manager built to practice the core React + Node/Express workflow:
a REST API backend serving JSON, and a React frontend consuming it via `fetch`.

## Tech Stack
- **Frontend:** React 18 (via CDN, JSX compiled in-browser with Babel standalone — no build tooling needed to run it)
- **Backend:** Node.js + Express
- **Data:** In-memory store (no database — kept intentionally simple)

## Features
- Add a new task
- Mark a task as done / undo
- Delete a task
- Full CRUD REST API: `GET /api/tasks`, `GET /api/tasks/:id`, `POST /api/tasks`, `PUT /api/tasks/:id`, `DELETE /api/tasks/:id`

## Project Structure
```
task-manager/
├── server/
│   ├── server.js       # Express app + REST routes + Task class
│   └── package.json
└── client/
    └── index.html       # React frontend (CDN-based, single file)
```

## How to Run

**1. Start the backend:**
```bash
cd server
npm install
npm start
```
This runs the Express API on `http://localhost:4000`.

**2. Open the frontend:**
Just open `client/index.html` directly in your browser (or serve it with any static
file server). It calls the API at `http://localhost:4000/api/tasks`.

## What This Demonstrates
- Building a RESTful API with Express (routing, request/response handling, status codes)
- Basic OOP in JavaScript (a `Task` class modeling the data)
- A React frontend using hooks (`useState`, `useEffect`) to fetch and manage state
- Connecting a frontend to a backend over HTTP (fetch, JSON, CORS)
- Full CRUD lifecycle end-to-end
