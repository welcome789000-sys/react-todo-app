import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addTodo,
  toggleTodo,
  editTodo,
  deleteTodo,
  clearCompleted,
  filterTodos,
  remainingCount,
} from "../src/todoLogic.js";

test("addTodo adds a trimmed task on top", () => {
  let todos = addTodo([], "first");
  todos = addTodo(todos, "  second  ");
  assert.equal(todos.length, 2);
  assert.equal(todos[0].text, "second");
  assert.equal(todos[1].text, "first");
  assert.equal(todos[0].done, false);
});

test("addTodo ignores empty text", () => {
  assert.deepEqual(addTodo([], "   "), []);
});

test("toggleTodo flips done without changing the old array", () => {
  const todos = addTodo([], "task");
  const toggled = toggleTodo(todos, todos[0].id);
  assert.equal(toggled[0].done, true);
  assert.equal(todos[0].done, false); // original untouched
});

test("editTodo updates the text and trims it", () => {
  const todos = addTodo([], "old");
  const edited = editTodo(todos, todos[0].id, "  new text ");
  assert.equal(edited[0].text, "new text");
});

test("editTodo ignores empty text", () => {
  const todos = addTodo([], "keep me");
  const edited = editTodo(todos, todos[0].id, "   ");
  assert.equal(edited[0].text, "keep me");
});

test("deleteTodo removes the task", () => {
  let todos = addTodo([], "a");
  todos = addTodo(todos, "b");
  todos = deleteTodo(todos, todos[1].id);
  assert.equal(todos.length, 1);
  assert.equal(todos[0].text, "b");
});

test("clearCompleted removes only finished tasks", () => {
  let todos = addTodo([], "a");
  todos = addTodo(todos, "b");
  todos = toggleTodo(todos, todos[1].id); // "a" is done
  const cleaned = clearCompleted(todos);
  assert.equal(cleaned.length, 1);
  assert.equal(cleaned[0].text, "b");
});

test("filterTodos returns the right subset", () => {
  let todos = addTodo([], "a");
  todos = addTodo(todos, "b");
  todos = toggleTodo(todos, todos[1].id); // "a" done, "b" active
  assert.equal(filterTodos(todos, "all").length, 2);
  assert.equal(filterTodos(todos, "active").length, 1);
  assert.equal(filterTodos(todos, "active")[0].text, "b");
  assert.equal(filterTodos(todos, "done").length, 1);
  assert.equal(filterTodos(todos, "done")[0].text, "a");
});

test("remainingCount counts unfinished tasks", () => {
  let todos = addTodo([], "a");
  todos = addTodo(todos, "b");
  todos = toggleTodo(todos, todos[0].id);
  assert.equal(remainingCount(todos), 1);
});
