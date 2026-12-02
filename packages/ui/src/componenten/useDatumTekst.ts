import { useEffect, useRef, useState } from "react";
import { datumAlsInvoer, leesDatum } from "../datum-invoer";

/**
 * Houdt de getypte Nederlandse tekst (`dd-mm-jjjj`) naast de ISO-waarde van de aanroeper. Een
 * onvolledige of ongeldige tekst blijft staan terwijl de aanroeper een lege ISO-waarde krijgt; een
 * wijziging van buiten (voorinstelling, server) ververst het veld.
 */
export function useDatumTekst(iso: string): [string, (tekst: string) => void] {
  const [tekst, setTekst] = useState(() => (iso ? datumAlsInvoer(iso) : ""));
  const vorigeIso = useRef(iso);

  useEffect(() => {
    if (iso === vorigeIso.current) return;
    vorigeIso.current = iso;
    setTekst((huidig) => {
      const gelezen = leesDatum(huidig);
      if (gelezen.ok && gelezen.iso === iso) return huidig;
      if (!gelezen.ok && iso === "" && huidig !== "") return huidig;
      return iso ? datumAlsInvoer(iso) : "";
    });
  }, [iso]);

  return [tekst, setTekst];
}

