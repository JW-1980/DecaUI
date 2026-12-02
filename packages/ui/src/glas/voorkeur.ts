import { useEffect, useSyncExternalStore } from "react";

/**
 * Glasvoorkeur voor de grote vensters (verzoek van de operator 10-11-2026; `design/REVIEW.md`,
 * sectie *Frostglas in grote vensters*).
 *
 * Contract voor alle schermen en agents:
 * - `<html data-glas="uit">` als de gebruiker het glaseffect uitzet; zonder dat attribuut staat het aan;
 * - `packages/ui/src/tokens.css` leest het attribuut: het venster is dan effen en heeft geen
 *   `backdrop-filter`;
 * - de voorkeur geldt per computer (`localStorage`), net als thema, tekstgrootte en animaties;
 * - het thema Hoog contrast, `prefers-reduced-transparency` en geforceerde systeemkleuren zetten het
 *   effect zelf ook uit; dat staat in de stylesheet, niet in deze module.
 */
export const GLAS_OPSLAG = "boekhouder.glas";
export const GLAS_ATTRIBUUT = "data-glas";
export const GLAS_UIT = "uit";

function opslag(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

/** Leest de bewaarde keuze. Zonder (geldige) keuze staat het effect aan. */
export function leesGlasAan(): boolean {
  try {
    return opslag()?.getItem(GLAS_OPSLAG) !== GLAS_UIT;
  } catch {
    return true;
  }
}

let huidig: boolean | null = null;
const luisteraars = new Set<() => void>();

function lees(): boolean {
  if (huidig === null) huidig = leesGlasAan();
  return huidig;
}

/** Zet of wist het attribuut op `<html>` volgens het contract. */
export function pasGlasToe(aan: boolean = lees()): void {
  if (typeof document === "undefined") return;
  if (aan) document.documentElement.removeAttribute(GLAS_ATTRIBUUT);
  else document.documentElement.setAttribute(GLAS_ATTRIBUUT, GLAS_UIT);
}

/** Bewaart de keuze, past haar toe en meldt het aan alle hooks. `false` als opslag faalde. */
export function bewaarGlasAan(aan: boolean): boolean {
  huidig = aan;
  pasGlasToe(aan);
  luisteraars.forEach((l) => l());
  try {
    const doel = opslag();
    if (!doel) return false;
    if (aan) doel.removeItem(GLAS_OPSLAG);
    else doel.setItem(GLAS_OPSLAG, GLAS_UIT);
    return true;
  } catch {
    return false;
  }
}

/** Leest de voorkeur opnieuw uit de opslag (ander tabblad, tests). */
export function herlaadGlasVoorkeur(): void {
  huidig = null;
  luisteraars.forEach((l) => l());
}

function abonneer(l: () => void): () => void {
  luisteraars.add(l);
  return () => {
    luisteraars.delete(l);
  };
}

/** Staat het glaseffect aan? Reactief, met de standaard `true`. */
export function useGlasAan(): boolean {
  return useSyncExternalStore(abonneer, lees, lees);
}

/** Zet de voorkeur op `<html>` bij het opstarten en bij wijziging (ook vanuit een ander tabblad). */
export function useGlasToepassen(): void {
  const aan = useGlasAan();
  useEffect(() => {
    pasGlasToe(aan);
  }, [aan]);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const wijzig = (e: StorageEvent) => {
      if (e.key === GLAS_OPSLAG) herlaadGlasVoorkeur();
    };
    window.addEventListener("storage", wijzig);
    return () => window.removeEventListener("storage", wijzig);
  }, []);
}
