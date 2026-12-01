import { useState } from 'react'

function ListaMaterie() {
  const [materie, setMaterie] = useState([
    { id: 1, nome: 'TPSIT' },
    { id: 2, nome: 'Sistemi e reti' },
    { id: 3, nome: 'Informatica' },
  ])

  function elimina(id) {
    const rimaste = materie.filter((m) => m.id !== id)
    setMaterie(rimaste)
  }

  function aggiungi() {
    const nuova = { id: Date.now(), nome: 'Materia ' + materie.length }
    setMaterie([...materie, nuova])
  }

  return (
    <div>
      <h1>Le mie materie</h1>
      <button onClick={aggiungi}>Aggiungi materia di prova</button>
      <ul>
        {materie.map((m) => (
          <li key={m.id}>
            {m.nome}{' '}
            <button onClick={() => elimina(m.id)}>Elimina</button>
          </li>
        ))}
      </ul>
      <p>Materie rimaste: {materie.length}</p>
    </div>
  )
}

export default ListaMaterie
