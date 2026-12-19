// Wir holen uns zwei Werkzeuge aus React:
// - useState:  speichert einen Wert und rendert neu, wenn er sich ändert
// - useEffect: führt Code aus, NACHDEM React gerendert hat
import { useState, useEffect } from "react";
import type {Training} from './trainingsZeiten.ts'

// Unser eigener Hook. Er bekommt zwei Dinge von App:
// - key:       der Name, unter dem gespeichert wird   → hier "trainings"
// - startwert: der Wert, wenn noch nichts gespeichert ist → hier trainingsZeiten
export function useLocalStorage(key: string, startwert: Training[]) {

  // ===== SCHRITT 1: LADEN (passiert nur EINMAL, beim allerersten Öffnen der Seite) =====
  // Wir geben useState eine Funktion: () => { ... }
  // React führt diese Funktion nur beim allerersten Rendern aus, danach nie wieder.
  const [wert, setWert] = useState(() => {

    // Schau im localStorage nach, ob unter dem Namen "trainings" etwas liegt.
    // Ergebnis ist entweder ein TEXT oder null (= nichts da).
    const gespeichert = localStorage.getItem(key);

    // Fall A: Es ist noch nichts gespeichert (z. B. allererster Besuch).
    // → Dann nimm den Startwert (deine trainingsZeiten).
    if (gespeichert === null) {
      return startwert;
    }

    // Fall B: Es ist etwas gespeichert.
    // Das ist aber nur TEXT (wie "[{"id":1,"tag":"Montag",...}]").
    // JSON.parse verwandelt den Text zurück in eine echte Liste.
    // Diese Liste wird der Startwert von "wert".
    return JSON.parse(gespeichert);
  });


  // ===== SCHRITT 2: SPEICHERN (passiert JEDES MAL, wenn sich "wert" ändert) =====
  useEffect(() => {

    // Verwandle die Liste in Text (localStorage kann nur Text!)
    // und speichere sie unter dem Namen "trainings".
    localStorage.setItem(key, JSON.stringify(wert));

  }, [key, wert]);
  // ↑ Das ist das Abhängigkeits-Array.
  //   Es bedeutet: "Führe den Code oben nur aus, wenn sich key oder wert geändert hat."
  //   Beispiel: Du klickst auf Löschen → setTrainings(...) → wert ändert sich
  //   → React rendert neu → useEffect merkt "wert ist anders!" → speichert.


  // ===== SCHRITT 3: ZURÜCKGEBEN =====
  // Wir geben genau dasselbe zurück wie useState: [Wert, Funktion zum Ändern].
  // In App kommt das an als:  const [trainings, setTrainings] = ...
  //   wert    → trainings
  //   setWert → setTrainings
  return [wert, setWert];
}
