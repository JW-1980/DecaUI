/**
 * De indeling van de loonstrook in de sjablooneditor: welke onderdelen zichtbaar zijn en in welke
 * volgorde. De huisstijl (kleuren, lettertype, marge, logo) is dezelfde als die van de factuur en het
 * drukwerk. Alleen vorm: geen bedragen, geen tekst van de gebruiker. Elk bedrag op de strook komt uit
 * de loonrekenkern (I5).
 *
 * De opslaglaag in Rust (`crates/boekhoud-infra/src/huisstijl.rs`, `controleer_loonstrook`) past
 * exact dezelfde regels toe; beide kanten lezen `data/sjablonen/loonstrook-testgevallen.json`.
 *
 * Verplicht (altijd zichtbaar) zijn de onderdelen die de loonstrook volgens art. 7:626 BW moet
 * bevatten (werkgever, werknemer, periode en de specificatie van loon, inhoudingen en netto) en de
 * meldingen over voorlopige of te valideren parameters (eerlijkheid over de berekening, G3).
 */

export const LOONSTROOK_SECTIES = [
  "logo",
  "werkgever",
  "medewerker",
  "periode",
  "bedragen",
  "werkgeverslasten",
  "cumulatieven",
  "anders",
  "meldingen",
  "voettekst",
] as const;
export type LoonstrookSectieId = (typeof LOONSTROOK_SECTIES)[number];

export const LOONSTROOK_VERPLICHT: Readonly<Record<LoonstrookSectieId, boolean>> = {
  logo: false,
  werkgever: true,
  medewerker: true,
  periode: true,
  bedragen: true,
  werkgeverslasten: false,
  cumulatieven: false,
  anders: false,
  meldingen: true,
  voettekst: false,
};

export interface LoonstrookSectie {
  id: LoonstrookSectieId;
  zichtbaar: boolean;
}

export interface LoonstrookIndeling {
  secties: LoonstrookSectie[];
}

export function standaardLoonstrook(): LoonstrookSectie[] {
  return LOONSTROOK_SECTIES.map((id) => ({ id, zichtbaar: true }));
}

/** Een bewaarde indeling zonder een later toegevoegd onderdeel wordt achteraan aangevuld. */
export function vulLoonstrookAan(secties: readonly LoonstrookSectie[] | undefined | null): LoonstrookSectie[] {
  if (!secties || !Array.isArray(secties)) return standaardLoonstrook();
  const uit = secties.filter((s) => (LOONSTROOK_SECTIES as readonly string[]).includes(s.id)).map((s) => ({ id: s.id, zichtbaar: s.zichtbaar }));
  for (const id of LOONSTROOK_SECTIES) if (!uit.some((s) => s.id === id)) uit.push({ id, zichtbaar: true });
  return uit;
}

/** Controleert een indeling; geeft de fouten in het Nederlands (leeg = geldig). */
export function valideerLoonstrook(indeling: unknown): string[] {
  if (typeof indeling !== "object" || indeling === null || Array.isArray(indeling)) return ["De indeling van de loonstrook is geen object."];
  const sleutels = Object.keys(indeling);
  if (sleutels.length !== 1 || sleutels[0] !== "secties") return ["De indeling van de loonstrook heeft andere velden dan secties."];
  const lijst = (indeling as { secties: unknown }).secties;
  if (!Array.isArray(lijst)) return ["De onderdelen van de loonstrook zijn geen lijst."];
  if (lijst.length > LOONSTROOK_SECTIES.length) return ["De loonstrook heeft te veel onderdelen."];
  const fouten: string[] = [];
  const gezien = new Set<string>();
  for (const ruw of lijst) {
    if (typeof ruw !== "object" || ruw === null || Array.isArray(ruw)) {
      fouten.push("Een onderdeel van de loonstrook is geen object.");
      continue;
    }
    const velden = Object.keys(ruw).sort();
    if (velden.length !== 2 || velden[0] !== "id" || velden[1] !== "zichtbaar") {
      fouten.push("Een onderdeel van de loonstrook heeft andere velden dan id en zichtbaar.");
      continue;
    }
    const { id, zichtbaar } = ruw as { id: unknown; zichtbaar: unknown };
    if (typeof id !== "string" || !(LOONSTROOK_SECTIES as readonly string[]).includes(id)) {
      fouten.push(`Onbekend onderdeel van de loonstrook: ${String(id)}.`);
      continue;
    }
    if (typeof zichtbaar !== "boolean") {
      fouten.push(`Het onderdeel ${id} heeft geen geldige zichtbaarheid.`);
      continue;
    }
    if (gezien.has(id)) fouten.push(`Het onderdeel ${id} staat er meer dan één keer in.`);
    gezien.add(id);
    if (LOONSTROOK_VERPLICHT[id as LoonstrookSectieId] && !zichtbaar) fouten.push(`Het onderdeel ${id} is wettelijk verplicht en kan niet worden verborgen.`);
  }
  return fouten;
}

/** Verplaatst een onderdeel naar `index` (begrensd). Geeft dezelfde lijst terug als er niets verandert. */
export function verplaatsLoonstrookSectie(secties: LoonstrookSectie[], id: LoonstrookSectieId, index: number): LoonstrookSectie[] {
  const van = secties.findIndex((s) => s.id === id);
  if (van < 0) return secties;
  const naar = Math.max(0, Math.min(secties.length - 1, index));
  if (naar === van) return secties;
  const uit = secties.slice();
  const [s] = uit.splice(van, 1);
  uit.splice(naar, 0, s!);
  return uit;
}

/** Zet een onderdeel aan of uit; een verplicht onderdeel blijft altijd zichtbaar. */
export function zetLoonstrookSectieZichtbaar(secties: LoonstrookSectie[], id: LoonstrookSectieId, zichtbaar: boolean): LoonstrookSectie[] {
  if (LOONSTROOK_VERPLICHT[id] && !zichtbaar) return secties;
  return secties.map((s) => (s.id === id ? { ...s, zichtbaar } : s));
}
