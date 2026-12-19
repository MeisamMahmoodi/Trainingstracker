import "./App.css";
import { trainingsZeiten } from "./trainingsZeiten.js";
import { useState } from "react";
import { useLocalStorage } from "./useLocalStorage.js";

function App() {
  const [trainings, setTrainings] = useLocalStorage("trainings", trainingsZeiten);
  const [tag, setTag] = useState("Montag");
  const [uhrzeit, setUhrzeit] = useState("00:00");
  const [bearbeitenId, setBearbeitenId] = useState(null);

  //Lösch funktion
  const handleDelete = (indexToDelete) => {
    setTrainings(trainings.filter((b) => b.id !== indexToDelete));
  };

  const handleEdit = (b) => {
    setBearbeitenId(b.id);
    setTag(b.tag);
    setUhrzeit(b.uhrzeit);
  };

  //Hinzufügen funktion
  const handleAdd = () => {
    const neuerEintrag = { id: Date.now(), tag: tag, uhrzeit: uhrzeit };
    setTrainings([...trainings, neuerEintrag]);
  };


  const handleSave = () => {
    setBearbeitenId(null)
   setTrainings( trainings.map((b) => (
      b.id === bearbeitenId ? {id: b.id, tag: tag, uhrzeit: uhrzeit} : b
    )))
  }

  return (
    <div>
      <h1>Trainingstracker</h1>
      <p>Bearbeite gerade: {bearbeitenId}</p>
      <input
        type="time"
        value={uhrzeit}
        onChange={(e) => setUhrzeit(e.target.value)}
      ></input>

      <select value={tag} onChange={(e) => setTag(e.target.value)}>
        <option>Montag</option>
        <option>Dienstag</option>
        <option>Mittwoch</option>
        <option>Donnerstag</option>
        <option>Freitag</option>
      </select>

      <button onClick={bearbeitenId === null ? handleAdd : handleSave}>{bearbeitenId === null ? "Hinzufügen" : "Speichern"}</button>

      {/* löschen */}
      <ul>
        {trainings.map((b) => (
          <li key={b.id}>
            {b.tag} - {b.uhrzeit}{" "}
            <button onClick={() => handleDelete(b.id)}>Löschen</button>
            <button onClick={() => handleEdit(b)}>Bearbeiten</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
