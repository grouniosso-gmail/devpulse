import { useEffect, useState } from 'react';
import { INITIAL_TASKS } from './data/tasks';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';

const STORAGE_KEY = 'devpulse.tasks.v1';

function loadInitialTasks() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return INITIAL_TASKS;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : INITIAL_TASKS;
  } catch {
    return INITIAL_TASKS;
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadInitialTasks);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore les erreurs de quota ou de stockage bloqué
    }
  }, [tasks]);

  function handleAddTask(newTask) {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  }

  function handleToggleTask(taskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;
        const nextStatus = task.status === 'done' ? 'todo' : 'done';
        return { ...task, status: nextStatus };
      })
    );
  }

  function handleDeleteTask(taskId) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  }

  const visibleTasks = tasks.filter((task) => {
    if (statusFilter === 'all') return true;
    return task.status === statusFilter;
  });

  return (
    <main>
      <h1>DevPulse</h1>
      <p>Suivi de veille et tâches techniques.</p>

      <TaskForm onAddTask={handleAddTask} />

      <div>
        <span>Filtrer : </span>
        <button type="button" onClick={() => setStatusFilter('all')}>
          Toutes ({tasks.length})
        </button>
        <button type="button" onClick={() => setStatusFilter('todo')}>
          À faire
        </button>
        <button type="button" onClick={() => setStatusFilter('done')}>
          Terminées
        </button>
      </div>

      <TaskList
        tasks={visibleTasks}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </main>
  );
}