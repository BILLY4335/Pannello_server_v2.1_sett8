import { useState } from 'react'

function Contatore() {
  const [conteggio, setConteggio] = useState(0)

  function aumenta() {
    setConteggio(conteggio + 1)
  }

  function diminuisci() {
    if (conteggio > 0) {
      setConteggio(conteggio - 1)
    }
  }

  function azzera() {
    setConteggio(0)
  }

  return (
    <section className="card">
      <h2>Es 1 · Contatore</h2>
      <p className="counter-value">Conteggio: <strong>{conteggio}</strong></p>
      <div className="btn-group">
        <button type="button" onClick={aumenta}>+1</button>
        <button type="button" onClick={diminuisci} disabled={conteggio === 0}>-1</button>
        <button type="button" onClick={azzera}>Azzera</button>
      </div>
    </section>
  )
}

export default Contatore
