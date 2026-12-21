import { createContext, useState, } from "react";
import type { ReactNode } from "react"

export type EinstellungenWerte = {
  start: string;
  gym: string;
  puffer: number;
  setStart: (wert: string) => void;
  setGym: (wert: string) => void;
  setPuffer: (wert: number) => void;
};

export const EinstellungenContext = createContext<EinstellungenWerte | null>(null)

export function EinstellungenProvider({ children }: {children: ReactNode}) {

  const [start, setStart] = useState<string>("")
  const [gym, setGym] = useState<string>("")
  const [puffer, setPuffer] = useState<number>(0)
  
  return (
    <EinstellungenContext.Provider value={{start: start, gym: gym, puffer: puffer, setStart: setStart, setGym: setGym, setPuffer: setPuffer}}>
      {children}
    </EinstellungenContext.Provider>
  );
}