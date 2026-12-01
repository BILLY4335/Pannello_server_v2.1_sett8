import { useState } from 'react'

function TodoItem({ task, onToggle, onElimina, onModifica }) {
  const [inModifica, setInModifica] = useState(false)
  const [bozza, setBozza] = useState(task.title)

  function apri() {
    setBozza(task.title)
    setInModifica(true)
  }

  function salva() {
    if (bozza.trim() !== '') {
      onModifica(task.id, bozza.trim())
    }
    setInModifica(false)
  }

  return (
    <li className={task.completed ? 'fatto' : ''}>
      {inModifica ? (
        <input
          className="edit-input"
          value={bozza}
          onChange={(e) => setBozza(e.target.value)}
          onBlur={salva}
          onKeyDown={(e) => {
            if (e.key === 'Enter') salva()
            if (e.key === 'Escape') setInModifica(false)
          }}
          autoFocus
        />
      ) : (
        <span className="titolo" onClick={() => onToggle(task.id)}>
          {task.title}
        </span>
      )}
      <button
        type="button"
        className="elimina"
        title="Rinomina task"
        onClick={apri}
      >
        ✎
      </button>
      <button
        type="button"
        className="elimina"
        title="Elimina task"
        onClick={() => onElimina(task.id)}
      >
        ×
      </button>
    </li>
  )
}

export default TodoItem
