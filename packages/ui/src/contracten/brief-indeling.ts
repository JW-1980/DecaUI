/**
 * De indeling van de zakelijke brief in de sjablooneditor: welke DIN 5008-zones zichtbaar zijn en in
 * welke volgorde. De huisstijl (kleuren, lettertype, marge, kop-layout, logo en voetnoot) wordt gedeeld
 * met de factuur, het drukwerk en de loonstrook. Alleen vorm: geen bedragen en geen berekening (I5).
 *
 * De opslaglaag in Rust (`crates/boekhoud-infra/src/huisstijl.rs`, `controleer_brief`) past exact
 * dezelfde regels toe; beide kanten lezen `data/sjablonen/brief-testgevallen.json`.
 *
 * Verplicht (altijd zichtbaar) zijn de onderdelen die een zakelijke brief of aanmaning eenduidig
 * identificeerbaar en rechtsgeldig leesbaar houden: briefhoofd (afzender), geadresseerde (adresblok),
 * datum & kenmerk, betreft-regel, aanhef & brieftekst en ondertekening.
 */

export const BRIEF_SECTIES = [
  "logo",
  "briefhoofd",
  "adresblok",
  "datum_kenmerk",
  "betreft",
  "aanhef_inhoud",
  "vordering_overzicht",
  "ondertekening",
  "bijlagen",
  "voettekst",
] as const;
export type BriefSectieId = (typeof BRIEF_SECTIES)[number];

export const BRIEF_VERPLICHT: Readonly<Record<BriefSectieId, boolean>> = {
  logo: false,
  briefhoofd: true,
  adresblok: true,
  datum_kenmerk: true,
  betreft: true,
  aanhef_inhoud: true,
  vordering_overzicht: false,
  ondertekening: true,
  bijlagen: false,
  voettekst: false,
};

export interface BriefSectie {
  id: BriefSectieId;
  zichtbaar: boolean;
}

export interface BriefIndeling {
  secties: BriefSectie[];
}

export function standaardBriefIndeling(): BriefSectie[] {
  return BRIEF_SECTIES.map((id) => ({ id, zichtbaar: true }));
}

/** Een bewaarde indeling zonder een later toegevoegd onderdeel wordt achteraan aangevuld. */
export function vulBriefIndelingAan(secties: readonly BriefSectie[] | undefined | null): BriefSectie[] {
  if (!secties || !Array.isArray(secties)) return standaardBriefIndeling();
  const uit = secties
    .filter((s): s is BriefSectie => (BRIEF_SECTIES as readonly string[]).includes(s.id))
    .map((s) => ({ id: s.id, zichtbaar: BRIEF_VERPLICHT[s.id] ? true : s.zichtbaar }));
  for (const id of BRIEF_SECTIES) {
    if (!uit.some((s) => s.id === id)) {
      uit.push({ id, zichtbaar: true });
    }
  }
  return uit;
}

/** Controleert een briefindeling; geeft de fouten in het Nederlands (leeg = geldig). */
export function valideerBriefIndeling(indeling: unknown): string[] {
  if (typeof indeling !== "object" || indeling === null || Array.isArray(indeling)) {
    return ["De indeling van de brief is geen object."];
  }
  const sleutels = Object.keys(indeling);
  if (sleutels.length !== 1 || sleutels[0] !== "secties") {
    return ["De indeling van de brief heeft andere velden dan secties."];
  }
  const lijst = (indeling as { secties: unknown }).secties;
  if (!Array.isArray(lijst)) {
    return ["De onderdelen van de brief zijn geen lijst."];
  }
  if (lijst.length > BRIEF_SECTIES.length) {
    return ["De brief heeft te veel onderdelen."];
  }
  const fouten: string[] = [];
  const gezien = new Set<string>();
  for (const ruw of lijst) {
    if (typeof ruw !== "object" || ruw === null || Array.isArray(ruw)) {
      fouten.push("Een onderdeel van de brief is geen object.");
      continue;
    }
    const velden = Object.keys(ruw).sort();
    if (velden.length !== 2 || velden[0] !== "id" || velden[1] !== "zichtbaar") {
      fouten.push("Een onderdeel van de brief heeft andere velden dan id en zichtbaar.");
      continue;
    }
    const { id, zichtbaar } = ruw as { id: unknown; zichtbaar: unknown };
    if (typeof id !== "string" || !(BRIEF_SECTIES as readonly string[]).includes(id)) {
      fouten.push(`Onbekend onderdeel van de brief: ${String(id)}.`);
      continue;
    }
    if (typeof zichtbaar !== "boolean") {
      fouten.push(`Het onderdeel ${id} heeft geen geldige zichtbaarheid.`);
      continue;
    }
    if (gezien.has(id)) {
      fouten.push(`Het onderdeel ${id} staat er meer dan één keer in.`);
    }
    gezien.add(id);
    if (BRIEF_VERPLICHT[id as BriefSectieId] && !zichtbaar) {
      fouten.push(`Het onderdeel ${id} is verplicht op een zakelijke brief en kan niet worden verborgen.`);
    }
  }
  return fouten;
}

/** Verplaatst een onderdeel naar `index` (begrensd). Geeft dezelfde lijst terug als er niets verandert. */
export function verplaatsBriefSectie(secties: BriefSectie[], id: BriefSectieId, index: number): BriefSectie[] {
  const van = secties.findIndex((s) => s.id === id);
  if (van < 0) return secties;
  const naar = Math.max(0, Math.min(secties.length - 1, index));
  if (naar === van) return secties;
  const uit = secties.slice();
  const [s] = uit.splice(van, 1);
  if (s === undefined) return secties;
  uit.splice(naar, 0, s);
  return uit;
}

/** Zet een onderdeel aan of uit; een verplicht onderdeel blijft altijd zichtbaar. */
export function zetBriefSectieZichtbaar(secties: BriefSectie[], id: BriefSectieId, zichtbaar: boolean): BriefSectie[] {
  if (BRIEF_VERPLICHT[id] && !zichtbaar) return secties;
  return secties.map((s) => (s.id === id ? { ...s, zichtbaar } : s));
}
