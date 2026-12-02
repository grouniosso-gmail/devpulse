import { TaskItem } from './TaskItem';

export function TaskList({ tasks, onDeleteTask }) {
  if (tasks.length === 0) {
    return <p>Aucune tâche à afficher pour le moment.</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem key={task.id} 
        task={task} 
        onDeleteTask={onDeleteTask}
        />
        
      ))}
    </ul>
  );
}