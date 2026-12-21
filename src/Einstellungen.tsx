import {EinstellungenContext} from "./EinstellungenContext.tsx";
import {useContext} from "react"

function Einstellungen() {

  const werte = useContext(EinstellungenContext)

  if (werte === null) {
    return null;
  }
  
  return (
    <div>
    <h1>Einstellungen</h1>
    <input placeholder="Startadresse" value={werte.start} onChange={(e) => werte.setStart(e.target.value)}/>
    <input placeholder="Gym Adresse" value={werte.gym} onChange={(e) => werte.setGym(e.target.value)}/>
    <input type="number" value={werte.puffer} onChange={(e) => werte.setPuffer(Number(e.target.value))}/>
    <button>Hinzufügen</button>
    </div>
  )
}

export default Einstellungen