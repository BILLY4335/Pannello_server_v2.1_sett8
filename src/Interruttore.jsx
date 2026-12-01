import { useState } from 'react'

function Interruttore({ stanza }) {
  const [isAccesa, setIsAccesa] = useState(false)

  function cambiaStato() {
    setIsAccesa(!isAccesa)
  }

  return (
    <div>
      <h3>{stanza}</h3>
      <p style={{ color: isAccesa ? 'orange' : 'gray' }}>
        Stato: {isAccesa ? 'ON' : 'OFF'}
      </p>
      <button onClick={cambiaStato}>
        {isAccesa ? 'Spegni' : 'Accendi'}
      </button>
    </div>
  )
}

export default Interruttore
