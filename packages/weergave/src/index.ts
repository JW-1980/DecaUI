/**
 * Weergave: thema's en lettertypen, gedeeld door de browserversie, de desktop (die de browserversie laadt) en de
 * mobiele app. Besluiten THEMA-1 (25-10-2026), THEMA-3 en LETTER-1 (02-11-2026); ontwerp `docs/THEMA-MOBIEL-FO.md`.
 *
 * Dit pakket kiest alleen *welk* tokenblok en *welke* lettertypen gelden. De kleuren, verlopen en de lettertypen per
 * thema staan in `packages/ui/src/tokens.css`; de tabellen hieronder moeten daaraan gelijk zijn (getest in
 * `apps/web/src/app/tokensContrast.test.ts`). Een voorkeur is een weergavekeuze per apparaat zonder bedrijfsgegevens.
 */

// ---------------------------------------------------------------------------------------------------------------
// Thema's
// ---------------------------------------------------------------------------------------------------------------

export type ThemaKeuze =
  | "systeem"
  | "licht"
  | "donker"
  | "hoog-contrast"
  | "kleurenblind"
  | "marine"
  | "levendig"
  | "verloop-licht"
  | "nocturne-ledger"
  | "warm-oranje"
  | "zacht-glas"
  | "loop"
  | "eigen";

/** Het tokenblok in `tokens.css` (`data-theme` op het document). */
export type OpgelostThema = "light" | "dark" | "high-contrast" | "colorblind" | "navy" | "vivid" | "gradient" | "nocturne" | "orange" | "zachtglas" | "loop" | "custom";
/** Een vast tokenblok; het eigen thema begint altijd bij een van deze. */
export type VastThema = Exclude<OpgelostThema, "custom">;
export type Kleurschema = "light" | "dark";

/** Opslagsleutel; de waarde is de keuze, niet het opgeloste thema. */
export const THEMA_OPSLAG = "boekhouder.thema";

export const THEMA_KEUZES: readonly ThemaKeuze[] = [
  "systeem",
  "licht",
  "donker",
  "hoog-contrast",
  "kleurenblind",
  "marine",
  "levendig",
  "verloop-licht",
  "nocturne-ledger",
  "warm-oranje",
  "zacht-glas",
  "loop",
  "eigen",
];

export const VASTE_THEMAS: readonly VastThema[] = ["light", "dark", "high-contrast", "colorblind", "navy", "vivid", "gradient", "nocturne", "orange", "zachtglas", "loop"];
export const OPGELOSTE_THEMAS: readonly OpgelostThema[] = [...VASTE_THEMAS, "custom"];

/** Vaste keuze → tokenblok. */
export const VAST_BLOK: Readonly<Record<Exclude<ThemaKeuze, "systeem" | "eigen">, VastThema>> = {
  licht: "light",
  donker: "dark",
  "hoog-contrast": "high-contrast",
  kleurenblind: "colorblind",
  marine: "navy",
  levendig: "vivid",
  "verloop-licht": "gradient",
  "nocturne-ledger": "nocturne",
  "warm-oranje": "orange",
  "zacht-glas": "zachtglas",
  loop: "loop",
};

/** Licht of donker per vast thema (gelijk aan `color-scheme` in elk tokenblok). */
export const KLEURSCHEMA: Readonly<Record<VastThema, Kleurschema>> = {
  light: "light",
  dark: "dark",
  "high-contrast": "dark",
  colorblind: "light",
  navy: "dark",
  vivid: "light",
  gradient: "light",
  nocturne: "dark",
  orange: "light",
  zachtglas: "light",
  loop: "light",
};

/** Naam en uitleg van elke keuze, zoals de gebruiker ze ziet; gelijk aan de browserversie (getest), behalve bij `systeem` (browser: "Windows") en `eigen` (browser: verwijst naar de editor). */
export const THEMA_TEKSTEN: Readonly<Record<ThemaKeuze, { naam: string; uitleg: string }>> = {
  systeem: { naam: "Volg het systeem", uitleg: "Licht of donker, net als de instelling van het apparaat." },
  licht: { naam: "Licht", uitleg: "Lichte vlakken en donkere tekst." },
  donker: { naam: "Donker", uitleg: "Donkere vlakken en lichte tekst." },
  "hoog-contrast": { naam: "Hoog contrast", uitleg: "Zwarte vlakken, witte tekst en felle randen." },
  kleurenblind: {
    naam: "Kleurenblindvriendelijk",
    uitleg: "Statuskleuren blauw, oranjebruin, magenta en bijna zwart, ook bij kleurenblindheid te onderscheiden.",
  },
  marine: { naam: "Marine en amber", uitleg: "Donkere marineblauwe vlakken met amberkleurige accenten." },
  levendig: { naam: "Levendig", uitleg: "Violet en zeegroen, met kleurverlopen en korte animaties bij knoppen en kaarten." },
  "verloop-licht": {
    naam: "Verloop Licht",
    uitleg: "Koele lichte vlakken met zachte kleurverlopen in koningsblauw en zeegroen.",
  },
  "nocturne-ledger": {
    naam: "Nocturne Ledger",
    uitleg: "Diep marineblauwe lagen met een zachte gloed, kleurverlopen en lichtblauwe en lavendelkleurige accenten.",
  },
  "warm-oranje": {
    naam: "Warm Oranje",
    uitleg: "Warme crèmewitte vlakken, witte kaarten en oranje accenten.",
  },
  "zacht-glas": {
    naam: "Zacht glas",
    uitleg: "Zandkleurige achtergrond met matglazen vlakken en een zachte gloed in het huisblauw.",
  },
  loop: {
    naam: "Loop",
    uitleg: "Warm grijs papier met witte, afgeronde vlakken, ronde knoppen en violet als accent; Geist als lettertype.",
  },
  eigen: { naam: "Eigen thema", uitleg: "Uw eigen kleuren." },
};

export function isThemaKeuze(waarde: unknown): waarde is ThemaKeuze {
  return typeof waarde === "string" && (THEMA_KEUZES as readonly string[]).includes(waarde);
}

/**
 * De keuze vertaald naar het tokenblok. Het eigen thema geldt alleen als er een geldig eigen thema is; anders
 * licht. `systeem` volgt de licht/donker-instelling van het apparaat.
 */
export function opgelostThema(keuze: ThemaKeuze, systeemDonker: boolean, heeftEigen = false): OpgelostThema {
  if (keuze === "systeem") return systeemDonker ? "dark" : "light";
  if (keuze === "eigen") return heeftEigen ? "custom" : "light";
  return VAST_BLOK[keuze];
}

// ---------------------------------------------------------------------------------------------------------------
// Lettertypen (LETTER-1)
// ---------------------------------------------------------------------------------------------------------------

/** De drie rollen waarvoor de interface een lettertype gebruikt. */
export type LettertypeRol = "tekst" | "koppen" | "cijfers";
export const LETTERTYPE_ROLLEN: readonly LettertypeRol[] = ["tekst", "koppen", "cijfers"];

/** De lettertypen die met de app worden meegeleverd (geen downloads van derden), plus het systeemlettertype. */
export type Lettertype = "inter" | "manrope" | "hanken-grotesk" | "plus-jakarta-sans" | "geist" | "jetbrains-mono" | "systeem";

export const LETTERTYPEN: Readonly<Record<Lettertype, { naam: string; familie: string }>> = {
  inter: { naam: "Inter", familie: '"Inter Variable", "Inter", system-ui, "Segoe UI", sans-serif' },
  manrope: { naam: "Manrope", familie: '"Manrope Variable", "Manrope", system-ui, "Segoe UI", sans-serif' },
  "hanken-grotesk": { naam: "Hanken Grotesk", familie: '"Hanken Grotesk Variable", "Hanken Grotesk", system-ui, "Segoe UI", sans-serif' },
  "plus-jakarta-sans": {
    naam: "Plus Jakarta Sans",
    familie: '"Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, "Segoe UI", sans-serif',
  },
  geist: { naam: "Geist", familie: '"Geist Variable", "Geist", system-ui, "Segoe UI", sans-serif' },
  "jetbrains-mono": { naam: "JetBrains Mono", familie: '"JetBrains Mono", ui-monospace, "Cascadia Mono", monospace' },
  systeem: { naam: "Systeemlettertype", familie: 'system-ui, "Segoe UI", Roboto, sans-serif' },
};

/**
 * Welke lettertypen per rol mogen. Voor bedragen en nummers alleen lettertypen waarvan gemeten is dat alle cijfers
 * even breed zijn (02-11-2026, fontTools op de meegeleverde woff2-bestanden): Inter en Manrope via de OpenType-functie
 * `tnum`, Hanken Grotesk en JetBrains Mono standaard. Plus Jakarta Sans (29-11-2026, ZACHTGLAS-8, fontTools op
 * `plus-jakarta-sans-latin-wght-normal.woff2` van `@fontsource-variable/plus-jakarta-sans` 5.3.0): zonder `tnum` negen
 * verschillende cijferbreedtes (371 tot 732), met `tnum` alle tien de cijfers 600 breed; de interface zet `tnum` overal aan.
 * Geist (30-11-2026, THEMA-LOOP-1, fontTools op `geist-latin-wght-normal.woff2` van `@fontsource-variable/geist` 5.3.0, OFL-1.1):
 * zonder `tnum` negen verschillende cijferbreedtes (384 tot 663 bij wght 400), met `tnum` alle tien de cijfers 600 breed (400),
 * ook bij wght 100 (600) en wght 900 (660); dezelfde regel geldt dus: de interface zet `tnum` overal aan. Het systeemlettertype verschilt per apparaat en valt daarom af.
 * Een lettertype met vaste breedte (JetBrains Mono) is voor lopende tekst en koppen te breed en valt daar af.
 */
export const TOEGESTANE_LETTERTYPEN: Readonly<Record<LettertypeRol, readonly Lettertype[]>> = {
  tekst: ["inter", "manrope", "hanken-grotesk", "plus-jakarta-sans", "geist", "systeem"],
  koppen: ["inter", "manrope", "hanken-grotesk", "plus-jakarta-sans", "geist", "systeem"],
  cijfers: ["jetbrains-mono", "inter", "manrope", "hanken-grotesk", "plus-jakarta-sans", "geist"],
};

/** De CSS-variabele per rol (gebruikt door `tokens.css` en de hulpklassen `font-sans`, `font-kop`, `font-mono`). */
export const ROL_VARIABELE: Readonly<Record<LettertypeRol, `--font-${string}`>> = {
  tekst: "--font-sans",
  koppen: "--font-kop",
  cijfers: "--font-mono",
};

/** Lettertypen per thema; gelijk aan de `--font-*`-tokens van elk blok in `tokens.css` (getest). */
export const THEMA_LETTERTYPEN: Readonly<Record<OpgelostThema, Readonly<Record<LettertypeRol, Lettertype>>>> = {
  light: { tekst: "inter", koppen: "inter", cijfers: "inter" },
  dark: { tekst: "inter", koppen: "inter", cijfers: "inter" },
  "high-contrast": { tekst: "inter", koppen: "inter", cijfers: "inter" },
  colorblind: { tekst: "inter", koppen: "inter", cijfers: "inter" },
  navy: { tekst: "inter", koppen: "inter", cijfers: "inter" },
  vivid: { tekst: "inter", koppen: "inter", cijfers: "inter" },
  gradient: { tekst: "manrope", koppen: "manrope", cijfers: "manrope" },
  nocturne: { tekst: "hanken-grotesk", koppen: "manrope", cijfers: "jetbrains-mono" },
  orange: { tekst: "manrope", koppen: "manrope", cijfers: "manrope" },
  zachtglas: { tekst: "inter", koppen: "plus-jakarta-sans", cijfers: "plus-jakarta-sans" },
  loop: { tekst: "geist", koppen: "geist", cijfers: "geist" },
  custom: { tekst: "inter", koppen: "inter", cijfers: "inter" },
};

const STANDAARD_REDEN: Readonly<Record<LettertypeRol, string>> = {
  tekst: "Inter is gemaakt voor schermen: ook klein goed leesbaar, met duidelijk verschil tussen 1, l en I.",
  koppen: "Koppen in Inter, hetzelfde lettertype als de tekst maar zwaarder gezet: rustig en zonder stijlbreuk.",
  cijfers: "Inter met tabelcijfers: alle cijfers even breed, zodat bedragen in kolommen precies onder elkaar staan en in dezelfde stijl blijven als de tekst.",
};

/** Waarom een thema voor een rol dit lettertype gebruikt; getoond onder de keuze. */
export const THEMA_LETTERTYPE_REDEN: Readonly<Record<OpgelostThema, Readonly<Record<LettertypeRol, string>>>> = {
  light: STANDAARD_REDEN,
  dark: STANDAARD_REDEN,
  "high-contrast": STANDAARD_REDEN,
  colorblind: STANDAARD_REDEN,
  navy: STANDAARD_REDEN,
  vivid: STANDAARD_REDEN,
  custom: STANDAARD_REDEN,
  zachtglas: {
    tekst: "Zacht glas zet lopende tekst en labels in Inter: ook klein goed leesbaar, met duidelijk verschil tussen 1, l en I.",
    koppen: "Koppen in Plus Jakarta Sans, zwaarder gezet: een vriendelijke, ronde letter die de rangorde duidelijk maakt.",
    cijfers: "Bedragen in Plus Jakarta Sans met tabelcijfers (alle cijfers even breed, gemeten), stevig en strak gezet, zodat kolommen uitlijnen en bedragen rustig en zelfverzekerd ogen.",
  },
  loop: {
    tekst: "Loop zet tekst in Geist: een rustige, moderne letter met veel ruimte, ook klein goed leesbaar.",
    koppen: "Koppen in Geist, zwaarder gezet: dezelfde letter als de tekst, zonder stijlbreuk.",
    cijfers: "Bedragen en nummers ook in Geist, met tabelcijfers (tnum): alle cijfers even breed, zodat kolommen recht onder elkaar staan (LETTER-1).",
  },
  orange: {
    tekst: "Warm Oranje gebruikt één lettertype voor alles: Manrope is geometrisch en vriendelijk, en blijft in drukke overzichten goed leesbaar.",
    koppen: "Manrope, zwaarder gezet, geeft koppen een duidelijke rangorde zonder een tweede lettertype.",
    cijfers: "Manrope met tabelcijfers: alle cijfers even breed, zodat kolommen uitlijnen en bedragen in dezelfde stijl blijven als de tekst.",
  },
  gradient: {
    tekst: "Verloop Licht gebruikt één lettertype voor alles: Manrope is geometrisch en toch vriendelijk, en blijft in drukke overzichten licht leesbaar.",
    koppen: "Manrope, strak gezet en iets dichter op elkaar, geeft koppen een duidelijke rangorde zonder een tweede lettertype.",
    cijfers: "Manrope met tabelcijfers: alle cijfers even breed, zodat kolommen uitlijnen en bedragen toch in dezelfde stijl blijven als de tekst.",
  },
  nocturne: {
    tekst: "Nocturne Ledger zet tekst in Hanken Grotesk: een neutrale, open letter die lange boekingsregels op een donkere achtergrond rustig houdt.",
    koppen: "Koppen in Manrope: geometrisch en stevig, zodat ze zich duidelijk van de tekst onderscheiden.",
    cijfers: "Bedragen en nummers in JetBrains Mono: elk teken even breed, zodat kolommen recht onder elkaar staan en een afwijking direct opvalt.",
  },
};

/** Per rol: volg het thema, of een vast lettertype. */
export type LettertypeKeuze = "thema" | Lettertype;
export type LettertypeVoorkeur = Readonly<Record<LettertypeRol, LettertypeKeuze>>;

export const LETTERTYPE_OPSLAG = "boekhouder.lettertypen";
export const STANDAARD_LETTERTYPEN: LettertypeVoorkeur = { tekst: "thema", koppen: "thema", cijfers: "thema" };

function isObject(waarde: unknown): waarde is Record<string, unknown> {
  return typeof waarde === "object" && waarde !== null && !Array.isArray(waarde);
}

/** Leest een bewaarde voorkeur; een onbekend of niet-toegestaan lettertype voor een rol wordt "thema". */
export function valideerLettertypen(waarde: unknown): LettertypeVoorkeur {
  if (!isObject(waarde)) return STANDAARD_LETTERTYPEN;
  const uit = { ...STANDAARD_LETTERTYPEN } as Record<LettertypeRol, LettertypeKeuze>;
  for (const rol of LETTERTYPE_ROLLEN) {
    const keuze = waarde[rol];
    if (typeof keuze === "string" && (TOEGESTANE_LETTERTYPEN[rol] as readonly string[]).includes(keuze)) {
      uit[rol] = keuze as Lettertype;
    }
  }
  return uit;
}

/** De lettertypen die werkelijk gelden: de eigen keuze, of anders die van het thema. */
export function effectieveLettertypen(voorkeur: LettertypeVoorkeur, thema: OpgelostThema): Record<LettertypeRol, Lettertype> {
  const vanThema = THEMA_LETTERTYPEN[thema];
  return {
    tekst: voorkeur.tekst === "thema" ? vanThema.tekst : voorkeur.tekst,
    koppen: voorkeur.koppen === "thema" ? vanThema.koppen : voorkeur.koppen,
    cijfers: voorkeur.cijfers === "thema" ? vanThema.cijfers : voorkeur.cijfers,
  };
}

/**
 * Zet de eigen keuzes als CSS-variabelen op het element (standaard het document) en haalt een variabele weg als de
 * rol het thema volgt; dan geldt het `--font-*`-token van het actieve tokenblok. Alleen bekende families uit
 * `LETTERTYPEN` komen in de pagina.
 */
export function pasLettertypenToe(voorkeur: LettertypeVoorkeur, element?: HTMLElement): void {
  const doel = element ?? (typeof document === "undefined" ? null : document.documentElement);
  if (!doel) return;
  const geldig = valideerLettertypen(voorkeur);
  for (const rol of LETTERTYPE_ROLLEN) {
    const keuze = geldig[rol];
    if (keuze === "thema") doel.style.removeProperty(ROL_VARIABELE[rol]);
    else doel.style.setProperty(ROL_VARIABELE[rol], LETTERTYPEN[keuze].familie);
  }
}
