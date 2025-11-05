import { useEffect, useState } from "react";
import TodoContext from "./TodoContext";

const TODOS = "todos";

export function TodoProvider({ children }) {
  const savedTodos = localStorage.getItem(TODOS);
  const [todos, setTodos] = useState(savedTodos ? JSON.parse(savedTodos) : []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [selectedTodo, setSelectedTodo] = useState();

  const editTodo = (formData) => {
    setTodos((prevState) => {
      return prevState.map((t) => {
        if (t.id === selectedTodo.id) {
          return { ...t, description: formData.get("description")};
        }
        return t;
      });
    });
  };

  const openFormTodoDialog = (todo) => {
    if (todo) {
      setSelectedTodo(todo);
    }
    setIsDialogOpen(true);
  };

  const closeFormTodoDialog = () => {
    setIsDialogOpen(false);
    selectedTodo(null);
  };

  useEffect(() => {
    localStorage.setItem(TODOS, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (description) => {
    setTodos((prevState) => {
      const todo = {
        id: prevState.length + 1,
        description,
        completed: false,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      return [...prevState, todo];
    });
  };

  const toggleTodoCompleted = (todo) => {
    setTodos((prevState) => {
      return prevState.map((t) => {
        if (t.id === todo.id) {
          return { ...t, completed: !t.completed };
        }
        return t;
      });
    });
  };

  const deleteTodo = (todo) => {
    setTodos((prevState) => {
      return prevState.filter((t) => t.id != todo.id);
    });
  };

  return (
    <TodoContext
      value={{
        todos,
        addTodo,
        toggleTodoCompleted,
        deleteTodo,
        isDialogOpen,
        closeFormTodoDialog,
        openFormTodoDialog,
        selectedTodo,
        editTodo
      }}
    >
      {children}
    </TodoContext>
  );
}

