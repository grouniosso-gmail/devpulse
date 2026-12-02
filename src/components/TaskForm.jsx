import { useState } from 'react';

export function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('React');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onAddTask({
      id: `task-${crypto.randomUUID()}`,
      title: trimmedTitle,
      tag,
      status: 'todo',
    });

    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="task-title">Nouvelle tâche</label>
      <input
        id="task-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Ex. Réviser useEffect et les dépendances"
      />

      <label htmlFor="task-tag">Catégorie</label>
      <select
        id="task-tag"
        value={tag}
        onChange={(event) => setTag(event.target.value)}
      >
        <option value="React">React</option>
        <option value="Git">Git</option>
        <option value="Entretien">Entretien</option>
      </select>

      <button type="submit">Ajouter</button>
    </form>
  );
}