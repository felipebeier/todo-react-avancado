import { useTodos } from "../context/TodoContext";

const FILTER_OPTIONS = [
  { value: "all", label: "Todas" },
  { value: "pending", label: "Pendentes" },
  { value: "completed", label: "Concluídas" },
];

export function TodoFilters() {
  const { filter, setFilter } = useTodos();

  return (
    <div role="group" aria-label="Filtrar tarefas">
      {FILTER_OPTIONS.map((option) => {
        const isActive = filter === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => setFilter(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}