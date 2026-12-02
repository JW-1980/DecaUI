/**
 * Logica van de gegevenstabel (docs/RAPPORTAGE-FO.md §8a): filteren, sorteren en pagineren. Puur en
 * zonder DOM. Bedragen en aantallen worden exact vergeleken (`bigint` via `leesDecimaal`), datums
 * chronologisch (ISO-tekst), tekst met de Nederlandse sortering.
 */
import { leesDecimaal } from "../grafiek/decimaal";

export type KolomType = "tekst" | "bedrag" | "aantal" | "datum";

export interface TabelKolom {
  id: string;
  label: string;
  type: KolomType;
}

export type TabelWaarde = string | number | null;
/** Eén gegevenstransport voor `DataTabel`; niet te verwarren met het component `TabelRij`. */
export type TabelGegevens = Record<string, TabelWaarde>;

export type TabelFilter =
  | { soort: "bevat"; waarde: string }
  | { soort: "vergelijk"; operator: "=" | ">=" | "<="; waarde: string }
  | { soort: "datum"; van: string | null; tot: string | null }
  | { soort: "keuze"; waarden: string[] };

export const PAGINAGROOTTES = [10, 25, 50, 100] as const;
export type Paginagrootte = (typeof PAGINAGROOTTES)[number];

export interface TabelInstellingen {
  zebra: boolean;
  /** Volgorde en zichtbaarheid; een kolom die hier ontbreekt staat achteraan en is zichtbaar. */
  kolommen: { id: string; zichtbaar: boolean }[];
  sortering: { kolom: string; richting: "op" | "af" } | null;
  filters: Record<string, TabelFilter>;
  paginagrootte: Paginagrootte;
}

export const STANDAARD_TABEL: TabelInstellingen = { zebra: true, kolommen: [], sortering: null, filters: {}, paginagrootte: 25 };

/** De kolommen in de gekozen volgorde, met zichtbaarheid. */
export function geordendeKolommen(kolommen: readonly TabelKolom[], inst: TabelInstellingen): (TabelKolom & { zichtbaar: boolean })[] {
  const bekend = new Map(kolommen.map((k) => [k.id, k]));
  const uit: (TabelKolom & { zichtbaar: boolean })[] = [];
  for (const k of inst.kolommen) {
    const kolom = bekend.get(k.id);
    if (kolom) {
      uit.push({ ...kolom, zichtbaar: k.zichtbaar });
      bekend.delete(k.id);
    }
  }
  for (const kolom of bekend.values()) uit.push({ ...kolom, zichtbaar: true });
  return uit;
}

function tekst(w: TabelWaarde): string {
  return w === null || w === undefined ? "" : String(w);
}

function getal(w: TabelWaarde): bigint | null {
  return leesDecimaal(typeof w === "number" ? String(w) : w);
}

export function voldoet(w: TabelWaarde, f: TabelFilter): boolean {
  switch (f.soort) {
    case "bevat":
      return f.waarde === "" || tekst(w).toLocaleLowerCase("nl").includes(f.waarde.toLocaleLowerCase("nl"));
    case "vergelijk": {
      if (f.waarde.trim() === "") return true;
      const a = getal(w);
      const b = leesDecimaal(f.waarde.trim().replace(",", "."));
      if (a === null || b === null) return false;
      return f.operator === "=" ? a === b : f.operator === ">=" ? a >= b : a <= b;
    }
    case "datum": {
      const d = tekst(w);
      if (f.van && d < f.van) return false;
      if (f.tot && d > f.tot) return false;
      return true;
    }
    case "keuze":
      return f.waarden.length === 0 || f.waarden.includes(tekst(w));
  }
}

const sorteerder = new Intl.Collator("nl", { numeric: true, sensitivity: "base" });

function vergelijk(a: TabelWaarde, b: TabelWaarde, type: KolomType): number {
  const leegA = a === null || a === "";
  const leegB = b === null || b === "";
  if (leegA || leegB) return leegA === leegB ? 0 : leegA ? 1 : -1; // leeg altijd achteraan
  if (type === "bedrag" || type === "aantal") {
    const x = getal(a);
    const y = getal(b);
    if (x !== null && y !== null) return x < y ? -1 : x > y ? 1 : 0;
  }
  if (type === "datum") return tekst(a) < tekst(b) ? -1 : tekst(a) > tekst(b) ? 1 : 0;
  return sorteerder.compare(tekst(a), tekst(b));
}

/** Filtert en sorteert (stabiel). */
export function verwerk(rijen: readonly TabelGegevens[], kolommen: readonly TabelKolom[], inst: TabelInstellingen): TabelGegevens[] {
  const gefilterd = rijen.filter((r) => Object.entries(inst.filters).every(([id, f]) => voldoet(r[id] ?? null, f)));
  const s = inst.sortering;
  const kolom = s ? kolommen.find((k) => k.id === s.kolom) : undefined;
  if (!s || !kolom) return gefilterd;
  const teken = s.richting === "op" ? 1 : -1;
  return gefilterd
    .map((r, i) => ({ r, i }))
    .sort((x, y) => {
      const leegX = x.r[kolom.id] === null || x.r[kolom.id] === "";
      const leegY = y.r[kolom.id] === null || y.r[kolom.id] === "";
      if (leegX !== leegY) return leegX ? 1 : -1;
      return teken * vergelijk(x.r[kolom.id] ?? null, y.r[kolom.id] ?? null, kolom.type) || x.i - y.i;
    })
    .map((x) => x.r);
}

/** Volgende sortering bij een klik: op → af → uit. */
export function volgendeSortering(huidig: TabelInstellingen["sortering"], kolom: string): TabelInstellingen["sortering"] {
  if (!huidig || huidig.kolom !== kolom) return { kolom, richting: "op" };
  return huidig.richting === "op" ? { kolom, richting: "af" } : null;
}

export function pagina<T>(rijen: readonly T[], nummer: number, grootte: number): { rijen: T[]; aantalPaginas: number; nummer: number } {
  const aantalPaginas = Math.max(1, Math.ceil(rijen.length / grootte));
  const n = Math.min(Math.max(1, nummer), aantalPaginas);
  return { rijen: rijen.slice((n - 1) * grootte, n * grootte), aantalPaginas, nummer: n };
}
