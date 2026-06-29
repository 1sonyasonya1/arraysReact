import { useId, useState } from "react"

export default function Notes() {
    const id = useId();
    const [notes, setNotes] = useState([]);
    const [text, setText] = useState('');

    function handleAddNote() {
        if (!text.trim()) return;
        setNotes([...notes,
            text
        ]);
        setText('');
    }

    function handleDeleteNote(indexToDelete) {
        setNotes(notes.filter((note, index) => {
            return index !== indexToDelete;
        }))
    }

    return (
        <>
            <label htmlFor={id}>Notes</label>
            <input
                type="text"
                id={id}
                placeholder="Add note"
                value={text}
                onChange={e => setText(e.target.value)} />
            <button onClick={handleAddNote}>Add Note</button>
            <ul>
                {notes.map((note, index) => {
                    return <>
                        <li key={index}>
                            {note}
                            <button onClick={() => handleDeleteNote(index)}>Delete Note</button>
                        </li>
                    </>
                })}
            </ul>
        </>
    )
}