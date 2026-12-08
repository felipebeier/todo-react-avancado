import { createContext, useContext, useState, useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  const [todos, setTodos] = useLocalStorage("todo-react-avancado:todos", []);
  const [filter, setFilter] = useState("all"); // "all" | "completed" | "pending"

  const addTodo = useCallback(
    (text) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const newTodo = {
        id: crypto.randomUUID(),
        text: trimmed,
        completed: false,
      };

      setTodos((prevTodos) => [...prevTodos, newTodo]);
    },
    [setTodos]
  );

  const toggleTodo = useCallback(
    (id) => {
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    },
    [setTodos]
  );

  const removeTodo = useCallback(
    (id) => {
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    },
    [setTodos]
  );

  return (
    <TodoContext.Provider
      value={{
        todos,
        filter,
        setFilter,
        addTodo,
        toggleTodo,
        removeTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos deve ser usado dentro de um TodoProvider");
  }
  return context;
}