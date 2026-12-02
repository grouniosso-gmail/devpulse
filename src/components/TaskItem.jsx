export function TaskItem({ task }) {
  return (
    <li>
      <strong>{task.title}</strong> — <span>{task.tag}</span> ({task.status})
    </li>
  );
}