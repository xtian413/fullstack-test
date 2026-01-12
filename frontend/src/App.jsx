import { useState, useEffect } from 'react'
import noteServices from './services/note'

const App = () => {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')

  useEffect(() => {
    noteServices.getAll().then(initialNotes => {
      // DEBUG: Check your console to see what the API is actually sending
      console.log('Data from server:', initialNotes) 

      // SAFETY CHECK: Only set notes if it is actually an array
      if (Array.isArray(initialNotes)) {
         setNotes(initialNotes)
      } else {
         console.error('API did not return an array!', initialNotes)
      }
    })
  }, [])

  const addNote = (e) => {
    e.preventDefault()
    const noteObject = {
      content: newNote,
      important: Math.random() < 0.5
    }
    noteServices.create(noteObject).then(returnedNote => {
      setNotes(notes.concat(returnedNote))
      setNewNote('')
    })
  }

  const toggleImportance = (id) => {
    const note = notes.find(n => n.id === id)
    const updatedNote = { ...note, important: !note.important }

    noteServices
      .update(id, updatedNote)
      .then(returnedNote => {
        setNotes(notes.map(n => n.id !== id ? n : returnedNote))
      })
      .catch(error => {
        // ERROR HANDLING HERE
        alert(
          `The note '${note.content}' was already deleted from server`
        )
        // Remove the note from the local state since it doesn't exist on server
        setNotes(notes.filter(n => n.id !== id))
      })
  }

  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {/* FIX: Changed { to ( for implicit return */}
        {notes.map(note => (
          <li key={note.id}>
            {note.content}
            <button onClick={() => toggleImportance(note.id)}>
              {note.important ? 'make not important' : 'make important'}
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={addNote}>
        <input
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />
        <button type="submit">save</button>
      </form>
    </div>
  )
}

export default App