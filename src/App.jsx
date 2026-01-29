import { useState } from 'react'
import './App.css'

export default function App() {
  const [notes, setNotes] = useState([
    { id: 1, title: "Hello World", content: "lorem ipsum dolor" },
    { id: 2, title: "Goodbye World", content: "lorem ipsum sit" },
    { id: 3, title: "Hello Moon", content: "lorem ipsum amet" },
    { id: 4, title: "Goodbye Moon", content: "lorem ipsum elit" },
  ]);

  const [titleValue, setTitleValue] = useState("");
  
  const [contentValue, setContentValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newNote = {
      id: notes.length + 1,
      title: titleValue,
      content: contentValue,
    };

    setNotes([...notes, newNote]);
    setTitleValue('');
    setContentValue('');
  }

  function deleteNote(noteId) {
    setNotes(notes.filter(n => n.id !== noteId))
  }

  return (
    <>
      <main className="main">
        <h1 className="title">Notes App</h1>

        <form className='form' onSubmit={handleSubmit}>
          <input 
            className='note-title'
            name='title'
            type='text'
            value={titleValue}
            onChange={(e) => setTitleValue(e.target.value)}
          />
          <textarea 
            className='note-content'
            name='content'
            type='textarea'
            value={contentValue}
            onChange={(e) => setContentValue(e.target.value)}
          />
          <button className="add-btn">Add Note</button>
        </form>

          <ul className="notes-list">
            {notes.map(note => (
              <li key={note.id} className="title-list">
                <h2 className="note-title-h2">{note.title}</h2>
                <p className="note-content-p">{note.content}</p>
                <button 
                  className="delete-btn"
                  onClick={() => deleteNote(note.id)}>
                    Delete
                  </button>
              </li>
            ))}
          </ul>

      </main>
    </>
  )
}


