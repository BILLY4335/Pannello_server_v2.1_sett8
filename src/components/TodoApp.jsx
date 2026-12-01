import { useState } from 'react'
import TodoInput from './TodoInput'
import TodoList from './TodoList'

const CHIAVE = 'todo-tasks'

function caricaStato() {
  const testo = localStorage.getItem(CHIAVE)
  if (testo === null) return []
  try {
    const parsed = JSON.parse(testo)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function salvaStato(tasks) {
  localStorage.setItem(CHIAVE, JSON.stringify(tasks))
}

function TodoApp() {
  const [tasks, setTasks] = useState(caricaStato)

  function aggiorna(nuoviTasks) {
    setTasks(nuoviTasks)
    salvaStato(nuoviTasks)
  }

  function aggiungiTask(title) {
    aggiorna([...tasks, { id: Date.now(), title, completed: false }])
  }

  function toggleTask(id) {
    aggiorna(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    )
  }

  function eliminaTask(id) {
    aggiorna(tasks.filter((t) => t.id !== id))
  }

  function modificaTask(id, nuovoTitolo) {
    aggiorna(
      tasks.map((t) =>
        t.id === id ? { ...t, title: nuovoTitolo } : t
      )
    )
  }

  const completati = tasks.filter((t) => t.completed).length

  return (
    <section className="card">
      <h2>Lab 10.1 · I miei task</h2>
      <TodoInput onAggiungi={aggiungiTask} />
      <TodoList
        tasks={tasks}
        onToggle={toggleTask}
        onElimina={eliminaTask}
        onModifica={modificaTask}
      />
      <p id="info" className="info-bar">
        Totali: {tasks.length} · Completati: {completati}
      </p>
    </section>
  )
}

export default TodoApp
