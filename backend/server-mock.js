const express = require('express');
const cors = require('cors');

const app = express();
const port = 5001;

app.use(cors());
app.use(express.json());

// Mock data
let tasks = [
  { _id: '1', title: 'Apprendre React', completed: false, createdAt: new Date() },
  { _id: '2', title: 'Créer une Todo App', completed: true, createdAt: new Date() },
];

// GET all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// POST a new task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: 'Titre requis' });
  
  const newTask = {
    _id: Date.now().toString(),
    title,
    completed: false,
    createdAt: new Date()
  };
  tasks.unshift(newTask);
  res.status(201).json(newTask);
});

// PUT update a task
app.put('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t._id === req.params.id);
  if (!task) return res.status(404).json({ message: 'Tâche non trouvée' });
  
  Object.assign(task, req.body);
  res.json(task);
});

// DELETE a task
app.delete('/api/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t._id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Tâche non trouvée' });
  
  tasks.splice(index, 1);
  res.json({ message: 'Tâche supprimée' });
});

// Health check
app.get('/', (req, res) => res.send('API ToDo OK'));

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
  console.log(`📋 API disponible sur http://localhost:${port}/api/tasks`);
});
