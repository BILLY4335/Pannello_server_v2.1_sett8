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
    <div>
      <h1 style={{ color: conteggio === 0 ? 'gray' : 'darkblue' }}>
        Conteggio: {conteggio}
      </h1>
      <button onClick={aumenta}>+1</button>
      <button onClick={diminuisci}>-1</button>
      <button onClick={azzera}>Azzera</button>
    </div>
  )
}

export default Contatore
