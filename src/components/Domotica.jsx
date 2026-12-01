import Interruttore from '../Interruttore'

function Domotica() {
  return (
    <div>
      <h1>Domotica</h1>
      <Interruttore stanza="Cucina" />
      <Interruttore stanza="Salotto" />
      <Interruttore stanza="Garage" />
    </div>
  )
}

export default Domotica
