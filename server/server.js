// server.js
// Simple full-stack Task Manager - Express REST API backend
// Demonstrates: Node.js, Express, RESTful routes, basic OOP (Task class), in-memory data store

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// --- OOP: Task model ---
class Task {
  constructor(id, title, done = false) {
    this.id = id;
    this.title = title;
    this.done = done;
    this.createdAt = new Date().toISOString();
  }
}

// --- In-memory data store (acts as our "database" for this basic project) ---
let tasks = [
  new Task(1, 'Learn React basics'),
  new Task(2, 'Build Express REST API'),
  new Task(3, 'Connect frontend to backend'),
];
let nextId = 4;

// --- Routes (CRUD) ---

// GET all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// GET single task
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// POST create a task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const newTask = new Task(nextId++, title.trim());
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT update a task (toggle done / edit title)
app.put('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });

  const { title, done } = req.body;
  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;

  res.json(task);
});

// DELETE a task
app.delete('/api/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Task not found' });

  tasks.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Task Manager API running on http://localhost:${PORT}`);
});
