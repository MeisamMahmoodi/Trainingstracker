import "./App.css";
import { trainingsZeiten } from "./trainingsZeiten.js";
import { useState, useRef, useContext } from "react";
import { useLocalStorage } from "./useLocalStorage.js";
import type { Training } from "./trainingsZeiten.js";
import { Routes, Route, Link, useLocation } from "react-router";
import Einstellungen from "./Einstellungen.tsx";
import { EinstellungenContext } from "./EinstellungenContext.tsx";

function App() {
  const [trainings, setTrainings] = useLocalStorage("trainings", trainingsZeiten);
  const [tag, setTag] = useState("Montag");
  const [uhrzeit, setUhrzeit] = useState("00:00");
  const [bearbeitenId, setBearbeitenId] = useState<number | null>(null);
  const uhrzeitRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const istEinstellungen = location.pathname === "/Einstellungen"
  const [abfahrt, setAbfahrt] = useState<string>("")
  const werte = useContext(EinstellungenContext)
  const [laden, setLaden] = useState(false);

  async function routeLaden() {
    if (werte === null) return;
    setLaden(true);

    // Koordinaten der Startadresse holen
    const startAntwort = await fetch(`https://api.transitous.org/api/v1/geocode?text=${werte.start}`);
    const startDaten = await startAntwort.json();

    // Koordinaten vom Gym holen
    const gymAntwort = await fetch(`https://api.transitous.org/api/v1/geocode?text=${werte.gym}`);
    const gymDaten = await gymAntwort.json();

    // Nichts gefunden (z. B. Feld leer): aufhören
    if (startDaten.length === 0 || gymDaten.length === 0) {
      setLaden(false);
      return;
    }

    // Route von Start zum Gym holen
    const start = `${startDaten[0].lat},${startDaten[0].lon}`;
    const gym = `${gymDaten[0].lat},${gymDaten[0].lon}`;
    const antwort = await fetch(`https://api.transitous.org/api/v1/plan?fromPlace=${start}&toPlace=${gym}`);
    const daten = await antwort.json();

    setAbfahrt(daten.itineraries[0].startTime);
    setLaden(false);
  }

  //Eintrag löschen
  const handleDelete = (idToDelete: number) => {
    setTrainings(trainings.filter((b: Training) => b.id !== idToDelete));
  };

  const handleEdit = (b: Training) => {
    setBearbeitenId(b.id);
    setTag(b.tag);
    setUhrzeit(b.uhrzeit);
  };

  //Eintrag hinzufügen
  const handleAdd = () => {
    const neuerEintrag = { id: Date.now(), tag: tag, uhrzeit: uhrzeit };
    setTrainings([...trainings, neuerEintrag]);
    uhrzeitRef.current?.focus(); // springt wieder in den input
  };

  const handleSave = () => {
    setBearbeitenId(null);
    setTrainings(
      trainings.map((b: Training) =>
        b.id === bearbeitenId ? { id: b.id, tag: tag, uhrzeit: uhrzeit } : b,
      ),
    );
  };

  //Nächstes Training anzeigen
  function nextTraining() {
    const wochentage = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
    const now = new Date();
    const currentDay = now.getDay();
    return wochentage[currentDay]
  }

  if (werte === null) {
    return null;
  }

  const losIn = Math.round((new Date(abfahrt).getTime() - Date.now()) / 60000) - werte.puffer

  return (
    <div className="min-h-screen bg-[#212327] text-white">
      <div className="max-w-md mx-auto">
        <div className="flex justify-end pt-4 mb-6">
          <Link className="inline-block" to={istEinstellungen ? "/" : "/Einstellungen"}>
            {istEinstellungen ? "Home" : "Einstellungen"}
          </Link>
        </div>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1 className="text-center mt-5 mb-15 text-3xl font-bold">Trainingstracker</h1>
                <div className="flex justify-between mb-4">
                  <input
                    className="bg-gray-800 text-white border border-gray-600 px-3 py-1 rounded-md [&::-webkit-calendar-picker-indicator]:invert"
                    type="time"
                    value={uhrzeit}
                    onChange={(e) => setUhrzeit(e.target.value)}
                    ref={uhrzeitRef}
                  ></input>

                  <select className="bg-gray-800 text-white border border-gray-600 px-3 py-1 rounded-md" value={tag} onChange={(e) => setTag(e.target.value)}>
                    <option>Montag</option>
                    <option>Dienstag</option>
                    <option>Mittwoch</option>
                    <option>Donnerstag</option>
                    <option>Freitag</option>
                  </select>

                  <button className="bg-green-500 px-3 py-1 rounded-md hover:bg-green-600" onClick={bearbeitenId === null ? handleAdd : handleSave}>
                    {bearbeitenId === null ? "Hinzufügen" : "Speichern"}
                  </button>
                </div>

                {/* löschen */}
                <ul>
                  {trainings.map((b: Training) => (
                    <li key={b.id} className="flex items-center justify-between border-b border-gray-700 py-2">
                      <span>{b.tag} - {b.uhrzeit}</span>
                      <div className="flex gap-3">
                        <button className="bg-rose-500 px-3 py-1 rounded-md hover:bg-red-600" onClick={() => handleDelete(b.id)}>Löschen</button>
                        <button className="bg-blue-500 px-3 py-1 rounded-md hover:bg-blue-600" onClick={() => handleEdit(b)}>Bearbeiten</button>
                      </div>
                    </li>
                  ))}
                </ul>
                <h2 className="mt-6 text-3xl font-bold">Nächstes Training: {nextTraining()}</h2>
                <button className="bg-blue-500 px-3 py-1 rounded-md hover:bg-blue-600 mt-4" onClick={routeLaden}>{laden ? "lädt..." : "Route laden"}</button>
                {abfahrt !== "" && <p className="mt-4">Abfahrt: {new Date(abfahrt).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}</p>}
                {abfahrt !== "" && (losIn >= 0 ? <p>Los in {losIn} Min</p> : <p>Fahrt verpasst</p>)}
              </>
            }
          />
          <Route path="/Einstellungen" element={<Einstellungen />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
