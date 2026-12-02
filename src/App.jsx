import { INITIAL_TASKS } from './data/tasks';
import { TaskList } from './components/TaskList';

export default function App() {
  return (
    <main>
      <h1>DevPulse</h1>
      <p>Suivi de veille et tâches techniques.</p>
      <TaskList tasks={INITIAL_TASKS} />
    </main>
  );
}