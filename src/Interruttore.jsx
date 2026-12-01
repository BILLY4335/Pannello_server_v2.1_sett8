import { useState } from 'react'

function Interruttore({ stanza }) {
  const [isAccesa, setIsAccesa] = useState(false)

  function cambiaStato() {
    setIsAccesa(!isAccesa)
  }

  return (
    <div className="switch-card">
      <h3>{stanza}</h3>
      <p style={{ color: isAccesa ? '#c64a4aff' : '#64748b', fontWeight: 700 }}>
        Stato: {isAccesa ? 'ON' : 'OFF'}
      </p>
      <button type="button" onClick={cambiaStato}>
        {isAccesa ? 'Spegni' : 'Accendi'}
      </button>
    </div>
  )
}

export default Interruttore
