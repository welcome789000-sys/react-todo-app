import { useState } from "react";

// One row in the list: a checkbox, the task text, edit and delete buttons.
// "todo", "onToggle", "onEdit" and "onDelete" are props coming from App.
export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  // editing === true means the row shows an input instead of plain text.
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  function saveEdit() {
    if (draft.trim() !== "") onEdit(draft);
    setEditing(false);
  }

  function cancelEdit() {
    setDraft(todo.text); // forget the changes
    setEditing(false);
  }

  if (editing) {
    return (
      <li className="todo editing">
        <input
          className="edit-input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") saveEdit();
            if (event.key === "Escape") cancelEdit();
          }}
          maxLength={120}
          autoFocus
        />
        <div className="actions">
          <button className="save" onClick={saveEdit}>Save</button>
          <button className="cancel" onClick={cancelEdit}>Cancel</button>
        </div>
      </li>
    );
  }

  return (
    <li className={todo.done ? "todo done" : "todo"}>
      <label className="todo-label">
        <input type="checkbox" checked={todo.done} onChange={onToggle} />
        <span className="todo-text">{todo.text}</span>
      </label>
      <div className="actions">
        <button
          className="edit"
          onClick={() => {
            setDraft(todo.text);
            setEditing(true);
          }}
          aria-label="Edit task"
        >
          Edit
        </button>
        <button className="delete" onClick={onDelete} aria-label="Delete task">
          Delete
        </button>
      </div>
    </li>
  );
}
