/**
 * Blokken en zones van de factuurindeling (besluiten SJ-11 en SJ-12, `docs/SJABLONEN-HUISSTIJL-FO.md` §6e).
 *
 * Alleen vorm: welk blok in welke zone staat, in welke volgorde en of het zichtbaar is. Geen bedragen,
 * geen tekst van de gebruiker en geen posities in millimeters. De opslaglaag in Rust
 * (`crates/boekhoud-infra/src/huisstijl.rs`) past exact dezelfde regels toe; beide kanten lezen de
 * testgevallen uit `data/sjablonen/blokken-testgevallen.json`.
 */

export const SJABLOON_ZONES = ["kop", "adres", "documentgegevens", "regels", "totalen", "voet"] as const;
export type SjabloonZone = (typeof SJABLOON_ZONES)[number];

export type SjabloonBlokId =
  | "logo"
  | "bedrijfsgegevens"
  | "titel"
  | "klantadres"
  | "factuurgegevens"
  | "creditverwijzing"
  | "vervaldatum"
  | "kenmerk"
  | "regels"
  | "totalen"
  | "vermeldingen"
  | "betaalinstructie"
  | "betaalcode"
  | "wettelijkegegevens"
  | "voettekst";

export interface SjabloonBlok {
  id: SjabloonBlokId;
  zone: SjabloonZone;
  zichtbaar: boolean;
}

export interface SjabloonBlokRegel {
  /** De zones waarin het blok mag staan; de eerste is de standaardzone. */
  zones: readonly SjabloonZone[];
  /** Verplicht: altijd zichtbaar en alleen binnen de eigen zone(s) te verplaatsen. */
  verplicht: boolean;
}

/** De vaste lijst, in de standaardvolgorde. */
export const SJABLOON_BLOKREGELS: Readonly<Record<SjabloonBlokId, SjabloonBlokRegel>> = {
  logo: { zones: ["kop", "voet"], verplicht: false },
  bedrijfsgegevens: { zones: ["kop"], verplicht: true },
  titel: { zones: ["kop"], verplicht: true },
  klantadres: { zones: ["adres"], verplicht: true },
  factuurgegevens: { zones: ["documentgegevens"], verplicht: true },
  /** De verwijzing van een creditfactuur naar de oorspronkelijke factuur en de reden; alleen getekend bij een creditfactuur. */
  creditverwijzing: { zones: ["documentgegevens"], verplicht: true },
  vervaldatum: { zones: ["documentgegevens", "totalen"], verplicht: false },
  kenmerk: { zones: ["documentgegevens", "totalen"], verplicht: false },
  regels: { zones: ["regels"], verplicht: true },
  totalen: { zones: ["totalen"], verplicht: true },
  vermeldingen: { zones: ["totalen", "voet"], verplicht: true },
  betaalinstructie: { zones: ["voet", "totalen"], verplicht: false },
  betaalcode: { zones: ["voet", "totalen"], verplicht: false },
  wettelijkegegevens: { zones: ["voet"], verplicht: true },
  voettekst: { zones: ["voet", "totalen"], verplicht: false },
};

export const SJABLOON_BLOK_IDS = Object.keys(SJABLOON_BLOKREGELS) as SjabloonBlokId[];

/** Hoogstens zoveel blokken in een layout (ruim boven de vaste lijst; grens tegen misbruik). */
export const SJABLOON_MAX_BLOKKEN = 32;

/** De standaardindeling: elk blok in zijn eerste zone, zichtbaar, in de vaste volgorde. */
export function standaardBlokken(): SjabloonBlok[] {
  return SJABLOON_BLOK_IDS.map((id) => ({ id, zone: standaardZone(id), zichtbaar: true }));
}

function standaardZone(id: SjabloonBlokId): SjabloonZone {
  return SJABLOON_BLOKREGELS[id].zones[0]!;
}

const HEX64 = /^[0-9a-f]{64}$/;

/** Of de tekst een geldige logoverwijzing is (SHA-256 in kleine hexadecimale tekens). */
export function isLogoSha256(waarde: unknown): waarde is string {
  return typeof waarde === "string" && HEX64.test(waarde);
}

/**
 * Controleert de blokken van een layout. Geeft een lijst met Nederlandse fouten; leeg = geldig. De
 * meldingen zijn gelijk aan die van de Rust-kant, zodat een fout op beide plekken hetzelfde leest.
 */
export function valideerSjabloonBlokken(blokken: unknown): string[] {
  if (!Array.isArray(blokken)) return ["De blokken zijn geen lijst."];
  if (blokken.length > SJABLOON_MAX_BLOKKEN) return ["De layout heeft te veel blokken."];
  const fouten: string[] = [];
  const gezien = new Set<string>();
  for (const ruw of blokken) {
    if (typeof ruw !== "object" || ruw === null || Array.isArray(ruw)) {
      fouten.push("Een blok is geen object.");
      continue;
    }
    const blok = ruw as Record<string, unknown>;
    const sleutels = Object.keys(blok).sort().join(",");
    if (sleutels !== "id,zichtbaar,zone") {
      fouten.push("Een blok heeft andere velden dan id, zone en zichtbaar.");
      continue;
    }
    const { id, zone, zichtbaar } = blok;
    if (typeof id !== "string" || !Object.hasOwn(SJABLOON_BLOKREGELS, id)) {
      fouten.push(`Onbekend blok: ${String(id)}.`);
      continue;
    }
    const regel = SJABLOON_BLOKREGELS[id as SjabloonBlokId];
    if (gezien.has(id)) {
      fouten.push(`Het blok ${id} staat er meer dan één keer in.`);
      continue;
    }
    gezien.add(id);
    if (typeof zone !== "string" || !(SJABLOON_ZONES as readonly string[]).includes(zone)) {
      fouten.push(`Onbekende zone bij ${id}: ${String(zone)}.`);
      continue;
    }
    if (!(regel.zones as readonly string[]).includes(zone)) {
      fouten.push(`Het blok ${id} mag niet in de zone ${zone} staan.`);
    }
    if (typeof zichtbaar !== "boolean") {
      fouten.push(`Bij ${id} is zichtbaar geen ja/nee-waarde.`);
    } else if (regel.verplicht && !zichtbaar) {
      fouten.push(`Het blok ${id} is wettelijk verplicht en kan niet worden verborgen.`);
    }
  }
  for (const id of SJABLOON_BLOK_IDS) {
    if (!gezien.has(id)) fouten.push(`Het blok ${id} ontbreekt.`);
  }
  return fouten;
}

/** De blokken per zone, in volgorde. Een verplicht blok is altijd zichtbaar (verdediging in de diepte). */
export function blokkenPerZone(blokken: readonly SjabloonBlok[]): Record<SjabloonZone, SjabloonBlok[]> {
  const uit = Object.fromEntries(SJABLOON_ZONES.map((z) => [z, [] as SjabloonBlok[]])) as Record<SjabloonZone, SjabloonBlok[]>;
  for (const b of blokken) {
    if (!Object.hasOwn(SJABLOON_BLOKREGELS, b.id)) continue;
    const regel = SJABLOON_BLOKREGELS[b.id];
    uit[b.zone].push(regel.verplicht ? { ...b, zichtbaar: true } : b);
  }
  return uit;
}

/**
 * Verplaatst een blok naar een zone en positie (index binnen die zone). Een niet-toegestane zone
 * laat de lijst ongewijzigd. Geeft altijd een nieuwe lijst terug.
 */
export function verplaatsBlok(
  blokken: readonly SjabloonBlok[],
  id: SjabloonBlokId,
  naarZone: SjabloonZone,
  index: number,
): SjabloonBlok[] {
  if (!Object.hasOwn(SJABLOON_BLOKREGELS, id)) return [...blokken];
  const regel = SJABLOON_BLOKREGELS[id];
  if (!(regel.zones as readonly string[]).includes(naarZone)) return [...blokken];
  const blok = blokken.find((b) => b.id === id);
  if (!blok) return [...blokken];
  const rest = blokken.filter((b) => b.id !== id);
  const inZone = rest.filter((b) => b.zone === naarZone);
  const doel = Math.max(0, Math.min(index, inZone.length));
  const nieuw: SjabloonBlok = { ...blok, zone: naarZone };
  if (inZone.length === 0) {
    // Plaats het blok na het laatste blok van een eerdere zone, zodat de lijst op zonevolgorde blijft.
    const zoneIndex = SJABLOON_ZONES.indexOf(naarZone);
    let invoeg = rest.length;
    for (let i = 0; i < rest.length; i += 1) {
      if (SJABLOON_ZONES.indexOf(rest[i]!.zone) > zoneIndex) {
        invoeg = i;
        break;
      }
    }
    return [...rest.slice(0, invoeg), nieuw, ...rest.slice(invoeg)];
  }
  const anker = doel < inZone.length ? rest.indexOf(inZone[doel]!) : rest.indexOf(inZone[inZone.length - 1]!) + 1;
  return [...rest.slice(0, anker), nieuw, ...rest.slice(anker)];
}

/** Zet de zichtbaarheid van een niet-verplicht blok; een verplicht blok blijft zichtbaar. */
export function zetBlokZichtbaar(blokken: readonly SjabloonBlok[], id: SjabloonBlokId, zichtbaar: boolean): SjabloonBlok[] {
  const verplicht = Object.hasOwn(SJABLOON_BLOKREGELS, id) && SJABLOON_BLOKREGELS[id].verplicht;
  return blokken.map((b) => (b.id === id ? { ...b, zichtbaar: verplicht ? true : zichtbaar } : b));
}
