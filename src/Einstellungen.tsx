import {EinstellungenContext} from "./EinstellungenContext.tsx";
import {useContext} from "react"

function Einstellungen() {

  const werte = useContext(EinstellungenContext)

  if (werte === null) {
    return null;
  }
  
  return (
    <div className="flex flex-col gap-3 mt-4">
    <h1 className="text-center mt-5 mb-15 text-3xl font-bold">Einstellungen</h1>
    <input className="bg-gray-800 text-white border border-gray-600 px-3 py-2 rounded-md" placeholder="Startadresse" value={werte.start} onChange={(e) => werte.setStart(e.target.value)}/>
    <input className="bg-gray-800 text-white border border-gray-600 px-3 py-2 rounded-md" placeholder="Gym Adresse" value={werte.gym} onChange={(e) => werte.setGym(e.target.value)}/>
    <input className="bg-gray-800 text-white border border-gray-600 px-3 py-2 rounded-md" type="number" value={werte.puffer} onChange={(e) => werte.setPuffer(Number(e.target.value))}/>
    <button className="bg-green-500 px-3 py-1 rounded-md hover:bg-green-600 mt-4">Hinzufügen</button>
    </div>
  )
}

export default Einstellungen

