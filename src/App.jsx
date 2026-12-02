import { useState } from 'react';
import { INITIAL_TASKS } from './data/tasks';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [statusFilter, setStatusFilter] = useState('all');

  function handleAddTask(newTask) {
    setTasks((prevTasks) => [...prevTasks, newTask]);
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
        onDeleteTask={handleDeleteTask}
      />
    </main>
  );
}