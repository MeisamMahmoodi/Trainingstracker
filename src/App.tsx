import "./App.css";
import { trainingsZeiten } from "./trainingsZeiten.js";
import { useState, useRef } from "react";
import { useLocalStorage } from "./useLocalStorage.js";
import type { Training } from "./trainingsZeiten.js";
import { Routes, Route, Link } from "react-router";
import Einstellungen from "./Einstellungen.tsx";

function App() {
  const [trainings, setTrainings] = useLocalStorage("trainings", trainingsZeiten);
  const [tag, setTag] = useState("Montag");
  const [uhrzeit, setUhrzeit] = useState("00:00");
  const [bearbeitenId, setBearbeitenId] = useState<number | null>(null);
  const uhrzeitRef = useRef<HTMLInputElement>(null);

  //Lösch funktion
  const handleDelete = (indexToDelete: number) => {
    setTrainings(trainings.filter((b: Training) => b.id !== indexToDelete));
  };

  const handleEdit = (b: Training) => {
    setBearbeitenId(b.id);
    setTag(b.tag);
    setUhrzeit(b.uhrzeit);
  };

  //Hinzufügen funktion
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

  return (
    <div>
      <Link to="/Einstellungen">Einstellungen</Link>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>Trainingstracker</h1>
              <input
                type="time"
                value={uhrzeit}
                onChange={(e) => setUhrzeit(e.target.value)}
                ref={uhrzeitRef}
              ></input>

              <select value={tag} onChange={(e) => setTag(e.target.value)}>
                <option>Montag</option>
                <option>Dienstag</option>
                <option>Mittwoch</option>
                <option>Donnerstag</option>
                <option>Freitag</option>
              </select>

              <button onClick={bearbeitenId === null ? handleAdd : handleSave}>
                {bearbeitenId === null ? "Hinzufügen" : "Speichern"}
              </button>

              {/* löschen */}
              <ul>
                {trainings.map((b: Training) => (
                  <li key={b.id}>
                    {b.tag} - {b.uhrzeit}{" "}
                    <button onClick={() => handleDelete(b.id)}>Löschen</button>
                    <button onClick={() => handleEdit(b)}>Bearbeiten</button>
                  </li>
                ))}
              </ul>
            </>
          }
        />
        <Route path="/Einstellungen" element={<Einstellungen />} />
      </Routes>
    </div>
  );
}

export default App;
