import { useState } from 'react'
import Contatore from './components/Contatore'
import Domotica from './components/Domotica'
import ListaMaterie from './components/ListaMaterie'
import TodoApp from './components/TodoApp'

function App() {
  const [esercizio, setEsercizio] = useState('es1')

  return (
    <div>
      <nav>
        <button onClick={() => setEsercizio('es1')}>Es 1 - Contatore</button>
        <button onClick={() => setEsercizio('es2')}>Es 2 - Domotica</button>
        <button onClick={() => setEsercizio('es3-4')}>Es 3-4 - Materie</button>
        <button onClick={() => setEsercizio('lab10')}>Lab 10.1 - To-Do List</button>
      </nav>

      <hr />

      {esercizio === 'es1' && <Contatore />}
      {esercizio === 'es2' && <Domotica />}
      {esercizio === 'es3-4' && <ListaMaterie />}
      {esercizio === 'lab10' && <TodoApp />}
    </div>
  )
}

export default App
