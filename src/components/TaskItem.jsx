export function TaskItem({ task, onToggleTask, onDeleteTask }) {
  const isDone = task.status === 'done';

  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={isDone}
          onChange={() => onToggleTask(task.id)}
        />{' '}
        <strong>{task.title}</strong>
      </label>{' '}
      — <span>{task.tag}</span> ({task.status}){' '}
      <button type="button" onClick={() => onDeleteTask(task.id)}>
        Supprimer
      </button>
    </li>
  );
}