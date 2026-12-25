import "./App.css";
import { trainingsZeiten } from "./trainingsZeiten.js";
import { useState, useRef } from "react";
import { useLocalStorage } from "./useLocalStorage.js";
import type { Training } from "./trainingsZeiten.js";
import { Routes, Route, Link, useLocation } from "react-router";
import Einstellungen from "./Einstellungen.tsx";

function App() {
  const [trainings, setTrainings] = useLocalStorage("trainings", trainingsZeiten);
  const [tag, setTag] = useState("Montag");
  const [uhrzeit, setUhrzeit] = useState("00:00");
  const [bearbeitenId, setBearbeitenId] = useState<number | null>(null);
  const uhrzeitRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const istEinstellungen = location.pathname === "/Einstellungen"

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
