import { useEffect, useState } from "react";
import {
  addTodo,
  toggleTodo,
  editTodo,
  deleteTodo,
  clearCompleted,
  filterTodos,
  remainingCount,
} from "./todoLogic.js";
import AddTodoForm from "./components/AddTodoForm.jsx";
import TodoItem from "./components/TodoItem.jsx";
import FilterBar from "./components/FilterBar.jsx";

const STORAGE_KEY = "react-todo-app-todos";

// Read the saved tasks from the browser's localStorage (runs once at start).
function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function App() {
  // useState: the list of tasks is the "state" of the app.
  // When we call setTodos with a new list, React re-renders the page.
  const [todos, setTodos] = useState(loadTodos);
  const [filter, setFilter] = useState("all"); // all | active | done

  // useEffect: after every change to todos, save the list in localStorage
  // so the tasks survive a page refresh.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const visibleTodos = filterTodos(todos, filter);
  const remaining = remainingCount(todos);
  const doneCount = todos.length - remaining;

  return (
    <div className="app">
      <header className="app-header">
        <h1>My Tasks</h1>
        <p className="subtitle">Stay organized, one task at a time.</p>
      </header>

      <AddTodoForm onAdd={(text) => setTodos((current) => addTodo(current, text))} />

      {todos.length > 0 && (
        <FilterBar filter={filter} onChange={setFilter} />
      )}

      {visibleTodos.length === 0 ? (
        <p className="empty">
          {todos.length === 0
            ? "No tasks yet. Add your first one above!"
            : filter === "done"
              ? "Nothing finished yet. You got this!"
              : "Nothing here. All done!"}
        </p>
      ) : (
        <ul className="todo-list">
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => setTodos((current) => toggleTodo(current, todo.id))}
              onEdit={(newText) => setTodos((current) => editTodo(current, todo.id, newText))}
              onDelete={() => setTodos((current) => deleteTodo(current, todo.id))}
            />
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <footer className="app-footer">
          <span>
            {remaining} {remaining === 1 ? "task" : "tasks"} left
          </span>
          {doneCount > 0 && (
            <button
              className="clear-done"
              onClick={() => setTodos((current) => clearCompleted(current))}
            >
              Clear finished ({doneCount})
            </button>
          )}
        </footer>
      )}
    </div>
  );
}
