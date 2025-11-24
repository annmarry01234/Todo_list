import { createContext, useState } from "react";
import type { TodoItem } from "./TodoItem";

export interface TodoContextType {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  todo: TodoItem[];
  setTodo: React.Dispatch<React.SetStateAction<TodoItem[]>>;
}

export const TodoContext = createContext<TodoContextType | null>(null);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [input, setInput] = useState("");
  const [todo, setTodo] = useState<TodoItem[]>(() => {
    const saved = localStorage.getItem("todo");
    return saved ? JSON.parse(saved) : [];
  });

  return (
    <TodoContext.Provider value={{ todo, setTodo, input, setInput }}>
      {children}
    </TodoContext.Provider>
  );
};
