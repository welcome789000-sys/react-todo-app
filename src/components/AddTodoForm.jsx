import { useState } from "react";

// A small component: the input box + Add button.
// It receives "onAdd" from App (this is called a "prop").
export default function AddTodoForm({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    onAdd(text);
    setText(""); // clear the input
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="What do you need to do?"
        maxLength={120}
        autoFocus
      />
      <button type="submit">+ Add</button>
    </form>
  );
}
