import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, startwert: T) {
  const [wert, setWert] = useState(() => {
    const gespeichert = localStorage.getItem(key);
    if (gespeichert === null) {
      return startwert;
    }
    return JSON.parse(gespeichert);
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(wert));
  }, [key, wert]);

  return [wert, setWert];
}