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
    const nuova = { id: Date.now(), nome: 'Materia ' + (materie.length + 1) }
    setMaterie([...materie, nuova])
  }

  return (
    <section className="card">
      <h2>Es 3 &amp; 4 · Le mie materie</h2>
      <div className="btn-group" style={{ marginBottom: '1rem' }}>
        <button type="button" onClick={aggiungi}>
          Aggiungi materia di prova
        </button>
      </div>
      {materie.length === 0 ? (
        <p className="empty-msg">Nessuna materia in lista.</p>
      ) : (
        <ul className="item-list">
          {materie.map((m) => (
            <li key={m.id}>
              <span className="titolo">{m.nome}</span>
              <button type="button" className="elimina" onClick={() => elimina(m.id)}>
                Elimina
              </button>
            </li>
          ))}
        </ul>
      )}
      <p id="info-materie" className="info-bar">
        Materie rimaste: {materie.length}
      </p>
    </section>
  )
}

export default ListaMaterie
