/**
 * Vrije plaatsing van elementen op drukwerk: briefpapier, envelop en visitekaartje (besluiten SJ-12
 * en SJ-17; ontwerp `docs/SJABLONEN-HUISSTIJL-FO.md` §6f).
 *
 * Maten zijn gehele **tienden van millimeters** (geen drijvende komma in de opslag). Alleen vorm:
 * geen tekst van de gebruiker, geen bedragen. De opslaglaag in Rust (`crates/boekhoud-infra/src/
 * huisstijl.rs`) past exact dezelfde regels toe; beide kanten lezen
 * `data/sjablonen/drukwerk-testgevallen.json`.
 */

export const DRUKWERK_SOORTEN = ["briefpapier", "envelop", "visitekaartje"] as const;
export type DrukwerkSoort = (typeof DRUKWERK_SOORTEN)[number];

export type DrukwerkElementId = "logo" | "bedrijfsnaam" | "contactblok" | "wettelijkegegevens" | "adresvenster";

export interface DrukwerkElement {
  id: DrukwerkElementId;
  /** Linkerkant in tienden van mm vanaf de linkerrand van het papier. */
  x: number;
  /** Bovenkant in tienden van mm vanaf de bovenrand. */
  y: number;
  /** Breedte in tienden van mm. */
  b: number;
  /** Hoogte in tienden van mm. */
  h: number;
  zichtbaar: boolean;
}

export interface DrukwerkIndeling {
  elementen: DrukwerkElement[];
}

export interface DrukwerkElementRegel {
  /** Verplicht: altijd zichtbaar. */
  verplicht: boolean;
  /** Het venster van een vensterenvelop: geen ander zichtbaar element mag het overlappen. */
  venster?: boolean;
}

export interface DrukwerkPapier {
  /** Breedte en hoogte in tienden van mm. */
  breedte: number;
  hoogte: number;
  /** Bron van de maat; `TE VALIDEREN` waar niet tegen een norm gecontroleerd. */
  bron: string;
  elementen: Readonly<Partial<Record<DrukwerkElementId, DrukwerkElementRegel>>>;
  /** De standaardindeling, ook gebruikt als terugval voor een versie zonder deze soort. */
  standaard: readonly DrukwerkElement[];
}

/** De kleinste breedte en hoogte van een element: 5 mm. */
export const DRUKWERK_MIN_MAAT = 50;

/**
 * Papiermaten en standaardindelingen. De maten van briefpapier (A4) en envelop (DL) zijn de
 * ISO 216- en ISO 269-maten; de positie van het adresvenster is een **ontwerpkeuze** en is niet
 * tegen een norm gecontroleerd (`TE VALIDEREN`): de gebruiker legt het venster op de eigen
 * vensterenvelop. De maat van het visitekaartje (85 × 55 mm) is een gangbare Nederlandse maat, geen
 * norm (`TE VALIDEREN`).
 */
export const DRUKWERK_PAPIER: Readonly<Record<DrukwerkSoort, DrukwerkPapier>> = {
  briefpapier: {
    breedte: 2100,
    hoogte: 2970,
    bron: "A4, ISO 216; de plaats van het adresvenster is een ontwerpkeuze (TE VALIDEREN)",
    elementen: {
      logo: { verplicht: false },
      bedrijfsnaam: { verplicht: true },
      contactblok: { verplicht: false },
      wettelijkegegevens: { verplicht: true },
      adresvenster: { verplicht: true, venster: true },
    },
    standaard: [
      { id: "logo", x: 200, y: 150, b: 400, h: 200, zichtbaar: true },
      { id: "bedrijfsnaam", x: 200, y: 360, b: 800, h: 70, zichtbaar: true },
      { id: "contactblok", x: 1300, y: 150, b: 600, h: 280, zichtbaar: true },
      { id: "adresvenster", x: 200, y: 450, b: 850, h: 450, zichtbaar: true },
      { id: "wettelijkegegevens", x: 200, y: 2800, b: 1700, h: 80, zichtbaar: true },
    ],
  },
  envelop: {
    breedte: 2200,
    hoogte: 1100,
    bron: "DL, ISO 269; positie van het venster TE VALIDEREN",
    elementen: {
      logo: { verplicht: false },
      bedrijfsnaam: { verplicht: true },
      contactblok: { verplicht: false },
      adresvenster: { verplicht: true, venster: true },
    },
    standaard: [
      { id: "logo", x: 150, y: 150, b: 300, h: 150, zichtbaar: true },
      { id: "bedrijfsnaam", x: 150, y: 320, b: 700, h: 60, zichtbaar: true },
      { id: "contactblok", x: 150, y: 390, b: 700, h: 100, zichtbaar: true },
      { id: "adresvenster", x: 200, y: 500, b: 900, h: 450, zichtbaar: true },
    ],
  },
  visitekaartje: {
    breedte: 850,
    hoogte: 550,
    bron: "85 × 55 mm, gangbare Nederlandse maat (TE VALIDEREN)",
    elementen: {
      logo: { verplicht: false },
      bedrijfsnaam: { verplicht: true },
      contactblok: { verplicht: true },
    },
    standaard: [
      { id: "logo", x: 50, y: 50, b: 250, h: 150, zichtbaar: true },
      { id: "bedrijfsnaam", x: 50, y: 230, b: 750, h: 70, zichtbaar: true },
      { id: "contactblok", x: 50, y: 320, b: 750, h: 180, zichtbaar: true },
    ],
  },
};

export function standaardDrukwerk(soort: DrukwerkSoort): DrukwerkElement[] {
  return DRUKWERK_PAPIER[soort].standaard.map((e) => ({ ...e }));
}

function overlapt(a: DrukwerkElement, b: DrukwerkElement): boolean {
  return a.x < b.x + b.b && b.x < a.x + a.b && a.y < b.y + b.h && b.y < a.y + a.h;
}

const SLEUTELS = "b,h,id,x,y,zichtbaar";

/**
 * Controleert de indeling van één soort drukwerk. Geeft Nederlandse fouten; leeg = geldig. Dezelfde
 * regels en meldingen als `controleer_drukwerk` in Rust.
 */
export function valideerDrukwerk(soort: DrukwerkSoort, indeling: unknown): string[] {
  const papier = DRUKWERK_PAPIER[soort];
  if (typeof indeling !== "object" || indeling === null || Array.isArray(indeling)) return ["De indeling is geen object."];
  if (Object.keys(indeling).join(",") !== "elementen") return ["De indeling heeft andere velden dan elementen."];
  const lijst = (indeling as { elementen: unknown }).elementen;
  if (!Array.isArray(lijst)) return ["De elementen zijn geen lijst."];
  if (lijst.length > 16) return ["De indeling heeft te veel elementen."];
  const fouten: string[] = [];
  const gezien: DrukwerkElement[] = [];
  for (const ruw of lijst) {
    if (typeof ruw !== "object" || ruw === null || Array.isArray(ruw)) {
      fouten.push("Een element is geen object.");
      continue;
    }
    const e = ruw as Record<string, unknown>;
    if (Object.keys(e).sort().join(",") !== SLEUTELS) {
      fouten.push("Een element heeft andere velden dan id, x, y, b, h en zichtbaar.");
      continue;
    }
    const id = e.id;
    if (typeof id !== "string" || !Object.hasOwn(papier.elementen, id)) {
      fouten.push(`Onbekend element voor ${soort}: ${String(id)}.`);
      continue;
    }
    if (gezien.some((g) => g.id === id)) {
      fouten.push(`Het element ${id} staat er meer dan één keer in.`);
      continue;
    }
    const maten = [e.x, e.y, e.b, e.h];
    if (!maten.every((m) => typeof m === "number" && Number.isInteger(m) && m >= 0 && m <= 100000)) {
      fouten.push(`De maten van ${id} zijn geen gehele tienden van millimeters.`);
      continue;
    }
    if (typeof e.zichtbaar !== "boolean") {
      fouten.push(`Bij ${id} is zichtbaar geen ja/nee-waarde.`);
      continue;
    }
    const el = e as unknown as DrukwerkElement;
    if (el.b < DRUKWERK_MIN_MAAT || el.h < DRUKWERK_MIN_MAAT) fouten.push(`Het element ${id} is kleiner dan 5 mm.`);
    if (el.x + el.b > papier.breedte || el.y + el.h > papier.hoogte) fouten.push(`Het element ${id} valt buiten het papier.`);
    const regel = papier.elementen[id as DrukwerkElementId];
    if (regel?.verplicht && !el.zichtbaar) fouten.push(`Het element ${id} is verplicht en kan niet worden verborgen.`);
    gezien.push(el);
  }
  for (const id of Object.keys(papier.elementen)) {
    if (!gezien.some((g) => g.id === id)) fouten.push(`Het element ${id} ontbreekt.`);
  }
  const venster = gezien.find((g) => papier.elementen[g.id]?.venster);
  if (venster) {
    for (const g of gezien) {
      if (g !== venster && g.zichtbaar && overlapt(g, venster)) fouten.push(`Het element ${g.id} staat in het adresvenster.`);
    }
  }
  return fouten;
}

/**
 * Verplaatst of vergroot een element binnen het papier; houdt de minimale maat aan.
 *
 * - Alleen `x`/`y`: verplaatsen; het element blijft volledig op het papier.
 * - Met `b` of `h`: vergroten vanaf de linkerbovenhoek; de positie blijft staan en de maat wordt begrensd op de
 *   ruimte tot de rand (review 07-11-2026, punt 2). Met `verhouding` wordt één schaalfactor begrensd, zodat de
 *   verhouding van het element niet stil verandert.
 */
export function zetDrukwerkElement(
  soort: DrukwerkSoort,
  elementen: readonly DrukwerkElement[],
  id: DrukwerkElementId,
  maat: Partial<Pick<DrukwerkElement, "x" | "y" | "b" | "h">>,
  verhouding = false,
): DrukwerkElement[] {
  const papier = DRUKWERK_PAPIER[soort];
  const geheel = (v: number | undefined, terugval: number) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v) : terugval);
  return elementen.map((e) => {
    if (e.id !== id) return e;
    const vergroot = maat.b !== undefined || maat.h !== undefined;
    if (!vergroot) {
      const x = Math.min(papier.breedte - e.b, Math.max(0, geheel(maat.x, e.x)));
      const y = Math.min(papier.hoogte - e.h, Math.max(0, geheel(maat.y, e.y)));
      return { ...e, x: Math.max(0, x), y: Math.max(0, y) };
    }
    // De linkerbovenhoek blijft staan, maar laat altijd ruimte voor de minimale maat.
    const x = Math.min(papier.breedte - DRUKWERK_MIN_MAAT, Math.max(0, geheel(maat.x, e.x)));
    const y = Math.min(papier.hoogte - DRUKWERK_MIN_MAAT, Math.max(0, geheel(maat.y, e.y)));
    const maxB = papier.breedte - x;
    const maxH = papier.hoogte - y;
    let b = Math.max(1, geheel(maat.b, e.b));
    let h = Math.max(1, geheel(maat.h, e.h));
    if (verhouding) {
      const groter = Math.min(1, maxB / b, maxH / h);
      const kleiner = Math.max(1, DRUKWERK_MIN_MAAT / b, DRUKWERK_MIN_MAAT / h);
      const factor = groter < 1 ? groter : kleiner;
      b = Math.round(b * factor);
      h = Math.round(h * factor);
    }
    return { ...e, x, y, b: Math.min(maxB, Math.max(DRUKWERK_MIN_MAAT, b)), h: Math.min(maxH, Math.max(DRUKWERK_MIN_MAAT, h)) };
  });
}

/**
 * Vult een opgeslagen indeling aan met de elementen die erin ontbreken (bijvoorbeeld een later toegevoegd
 * element), uit de standaardindeling. Zo blijft een oude indeling bewerkbaar en te bewaren (review punt 5).
 */
export function vulDrukwerkAan(soort: DrukwerkSoort, elementen: readonly DrukwerkElement[] | undefined): DrukwerkElement[] {
  const papier = DRUKWERK_PAPIER[soort];
  const bekend = (elementen ?? []).filter((e) => Object.hasOwn(papier.elementen, e.id)).map((e) => ({ ...e }));
  for (const std of papier.standaard) if (!bekend.some((e) => e.id === std.id)) bekend.push({ ...std });
  return bekend;
}
