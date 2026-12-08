import { memo } from "react";

export const TodoItem = memo(function TodoItem({ todo, onToggle, onRemove }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span>{todo.text}</span>
      </label>
      <button
        type="button"
        onClick={() => onRemove(todo.id)}
        aria-label={`Remover tarefa: ${todo.text}`}
      >
        Remover
      </button>
    </li>
  );
});