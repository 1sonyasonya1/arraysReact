import { useState } from "react";
import './TaskList.css'

const initialTodos = [
  { id: 0, title: 'Buy milk', done: false },
  { id: 1, title: 'Eat tacos', done: false },
  { id: 2, title: 'Brew tea', done: false },
];

export default function TaskList() {
  const [notes, setNotes] = useState(initialTodos);

  function handleCheckNote(noteId) {
    setNotes(notes.map(note =>
      note.id === noteId ? { ...note, done: !note.done } : note
    ))
  }

  return (
    <>
      {notes.map(note => (
        <label htmlFor={note.id}>
          <input type="checkbox" checked={note.done} id={note.id} onChange={() => handleCheckNote(note.id)} />
          <span className={note.done ? 'done' : ''}>
            {note.title}
          </span>
        </label>
      ))}
    </>
  )
}