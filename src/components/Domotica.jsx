import Interruttore from '../Interruttore'

function Domotica() {
  return (
    <section className="card">
      <h2>Es 2 · Sfida domotica (Interruttore)</h2>
      <div className="switch-grid">
        <Interruttore stanza="Cucina" />
        <Interruttore stanza="Salotto" />
        <Interruttore stanza="Garage" />
      </div>
    </section>
  )
}

export default Domotica
