import { useState } from 'react'
import './App.css'

export default function App() {
  const [notes, setNotes] = useState([]);

  const [titleValue, setTitleValue] = useState("");
  
  const [contentValue, setContentValue] = useState("");

  const [editingId, setEditingId] = useState(null);

  function clearForm() {
    setTitleValue('');
    setContentValue('');
    setEditingId(null);
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!titleValue.trim() || !contentValue.trim()) {
      return;
    }

    if (editingId === null) {
      const newNote = {
        id: notes.length + 1,
        title: titleValue,
        content: contentValue,
      };

      setNotes([...notes, newNote]);
        clearForm()
    } else {
      setNotes(notes.map(note =>
        note.id === editingId
          ? { ...note, title: titleValue, content: contentValue }
          : note
      ));
        clearForm();
      }
    }
  

  function editNote(noteId) {
    const note = notes.find(n => n.id === noteId);
    setTitleValue(note.title);
    setContentValue(note.content);
    setEditingId(noteId);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  function cancelEdit() {
    clearForm();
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
            placeholder='Enter note title'
            name='title'
            type='text'
            value={titleValue}
            onChange={(e) => setTitleValue(e.target.value)}
          />
          <textarea 
            className='note-content'
            placeholder='Enter note content'
            name='content'
            type='textarea'
            value={contentValue}
            onChange={(e) => setContentValue(e.target.value)}
          />
          <button className="add-btn">{
            editingId === null 
            ? 'Add Note' 
            : 'Edit Note'}
          </button>

          <button 
            type='button'
            className="delete-btn"
            onClick={cancelEdit}>
              Cancel
          </button>
        </form>

            {notes.length === 0 ? (
              <p>No notes yet. Create your first note above!</p>
            ) : (
              <ul className="notes-list">
                {notes.map(note => (
                  <li key={note.id} className="title-list">
                    <h2 className="note-title-h2">{note.title}</h2>
                    <p className="note-content-p">{note.content}</p>
                    <button
                    onClick={() => editNote(note.id)}>
                      Edit
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => deleteNote(note.id)}>
                        Delete
                      </button>
                  </li>
                ))}
              </ul>  
            )}

      </main>
    </>
  )
}


