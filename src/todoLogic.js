// Pure helper functions for the todo list.
// "Pure" means they never change the old array - they always return a NEW array.
// React needs this to notice that something changed and re-render the screen.

export function addTodo(todos, text) {
  const trimmed = text.trim();
  if (trimmed === "") return todos; // ignore empty tasks
  const todo = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    text: trimmed,
    done: false,
    createdAt: Date.now(),
  };
  return [todo, ...todos]; // newest task goes on top
}

export function toggleTodo(todos, id) {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
}

export function editTodo(todos, id, newText) {
  const trimmed = newText.trim();
  if (trimmed === "") return todos; // never save an empty task
  return todos.map((todo) =>
    todo.id === id ? { ...todo, text: trimmed } : todo
  );
}

export function deleteTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id);
}

export function clearCompleted(todos) {
  return todos.filter((todo) => !todo.done);
}

// filter can be "all", "active" (not done yet) or "done"
export function filterTodos(todos, filter) {
  if (filter === "active") return todos.filter((todo) => !todo.done);
  if (filter === "done") return todos.filter((todo) => todo.done);
  return todos;
}

export function remainingCount(todos) {
  return todos.filter((todo) => !todo.done).length;
}
