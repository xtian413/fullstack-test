import { useState, useEffect } from 'react'
import noteServices from './services/note'

const App = () => {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')

  useEffect(() => {
    noteServices.getAll().then(initialNotes => {
      setNotes(initialNotes)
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

  return (
    <div>
      <form onSubmit={addNote}>
        <input
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      <ul>
        {notes.map(note => (
          <li key={note.id}>
            {note.content}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
