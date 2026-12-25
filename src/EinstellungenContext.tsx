import { createContext } from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "./useLocalStorage.ts";

export type EinstellungenWerte = {
  start: string;
  gym: string;
  puffer: number;
  setStart: (wert: string) => void;
  setGym: (wert: string) => void;
  setPuffer: (wert: number) => void;
};

export const EinstellungenContext = createContext<EinstellungenWerte | null>(null);

export function EinstellungenProvider({ children }: { children: ReactNode }) {
  const [start, setStart] = useLocalStorage("start", "");
  const [gym, setGym] = useLocalStorage("gym", "");
  const [puffer, setPuffer] = useLocalStorage("puffer", 0);

  return (
    <EinstellungenContext.Provider value={{ start: start, gym: gym, puffer: puffer, setStart: setStart, setGym: setGym, setPuffer: setPuffer }}>
      {children}
    </EinstellungenContext.Provider>
  );
}