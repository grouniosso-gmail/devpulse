export function TaskItem({ task, onDeleteTask }) {
  return (
    <li>
      <strong>{task.title}</strong> — <span>{task.tag}</span> ({task.status})
      <button type="button" onClick={() => onDeleteTask(task.id)}>
        Supprimer
      </button>
    </li>
  );
}