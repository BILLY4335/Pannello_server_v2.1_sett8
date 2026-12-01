import { useState } from 'react'
import Contatore from './components/Contatore'
import Domotica from './components/Domotica'
import ListaMaterie from './components/ListaMaterie'
import TodoApp from './components/TodoApp'

const SCHEDE = [
  { id: 'es1', label: 'Es 1 · Contatore' },
  { id: 'es2', label: 'Es 2 · Domotica' },
  { id: 'es3-4', label: 'Es 3–4 · Lista Materie' },
  { id: 'lab10', label: 'Lab 10.1 · To-Do List' },
]

function App() {
  const [schedaAttiva, setSchedaAttiva] = useState('es1')

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Settimana 8 · Esercizi React</h1>
        <p className="subtitle">useState, eventi, liste con key, input controllati e Lab 10.1</p>
      </header>

      <nav className="tabs" aria-label="Seleziona esercizio">
        {SCHEDE.map((scheda) => (
          <button
            key={scheda.id}
            type="button"
            className={schedaAttiva === scheda.id ? 'tab active' : 'tab'}
            onClick={() => setSchedaAttiva(scheda.id)}
          >
            {scheda.label}
          </button>
        ))}
      </nav>

      {schedaAttiva === 'es1' && <Contatore />}
      {schedaAttiva === 'es2' && <Domotica />}
      {schedaAttiva === 'es3-4' && <ListaMaterie />}
      {schedaAttiva === 'lab10' && <TodoApp />}
    </main>
  )
}

export default App
