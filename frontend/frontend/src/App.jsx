import React, { useEffect, useState } from 'react';
import api from './api/api';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      setError('Impossible de charger les tâches');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!newTitle.trim()) return;
    try {
      const res = await api.post('/tasks', { title: newTitle.trim() });
      setTasks(prev => [res.data, ...prev]);
      setNewTitle('');
    } catch (err) {
      setError('Erreur lors de l\'ajout');
      console.error(err);
    }
  };

  const toggleComplete = async (task) => {
    try {
      const res = await api.put(`/tasks/${task._id}`, { completed: !task.completed });
      setTasks(prev => prev.map(t => t._id === res.data._id ? res.data : t));
    } catch (err) {
      setError('Erreur lors de la mise à jour');
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      setError('Erreur lors de la suppression');
      console.error(err);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Liste des tâches</h1>

      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Nouvelle tâche"
          style={{ width: '70%', padding: 8 }}
        />
        <button onClick={addTask} style={{ padding: '8px 12px', marginLeft: 8 }}>Ajouter</button>
      </div>

      {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}
      {loading ? <p>Chargement...</p> : (
        tasks.length === 0 ? <p>Aucune tâche.</p> : (
          <ul>
            {tasks.map(task => (
              <li key={task._id} style={{ marginBottom: 8 }}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task)}
                />
                <span style={{ marginLeft: 8, textDecoration: task.completed ? 'line-through' : 'none' }}>
                  {task.title}
                </span>
                <button onClick={() => deleteTask(task._id)} style={{ marginLeft: 12 }}>Supprimer</button>
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}
