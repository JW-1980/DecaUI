import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Animatievoorkeur en centrale lijst van uitschakelbare extra's (docs/ANIMATIES-FO.md §1, contract).
 *
 * Sinds besluit operator KEUZE-1-A6/B2 (docs/BESLUITEN.md) is er één schakelaar *Animaties*, standaard aan:
 * - `<html class="animaties-uit">` als de gebruiker animaties uitzet; dat zet alle beweging uit, ook de
 *   immersieve laag (`[data-immersief]`). Er zijn geen categorieën en geen premium-effecten meer;
 * - `useAnimatieVoorkeur()` is `true` als zowel *Animaties* aan staat als het systeem geen
 *   `prefers-reduced-motion: reduce` meldt (WCAG 2.1 niveau A); de opgeslagen waarde `boekhouder.animaties`
 *   blijft een onafhankelijke handmatige keuze;
 * - `isExtraAan(naam)` voor de extra functies (`EXTRA_FUNCTIES`), die geen animatie zijn.
 * De voorkeur geldt per computer (`localStorage`), net als thema en tekstgrootte.
 *
 * Migratie van de oude vorm (`alleUit`, `categorieen`, `extra.animaties`, `extra.premiumEffecten`):
 * stond `alleUit` op `true` of `extra.animaties` op `false`, dan blijven animaties uit; anders aan.
 * Uitgezette losse categorieën tellen niet mee (er is geen categorie meer).
 */

/** Extra functies die een gebruiker centraal kan uitzetten. Andere onderdelen sluiten hierop aan. */
export type ExtraFunctie = "tiles" | "widgetsGrid" | "aiGeheugen" | "aiGeplandeTaken" | "tooltips";
export const EXTRA_FUNCTIES: readonly ExtraFunctie[] = ["tiles", "widgetsGrid", "aiGeheugen", "aiGeplandeTaken", "tooltips"];

export interface AnimatieVoorkeur {
  /** De schakelaar *Animaties*. Standaard `true`. */
  aan: boolean;
  /** `false` = de extra functie staat uit. Standaard aan. */
  extra: Record<ExtraFunctie, boolean>;
}

export const ANIMATIE_OPSLAG = "boekhouder.animaties";

export function standaardAnimatieVoorkeur(): AnimatieVoorkeur {
  return {
    aan: true,
    extra: { tiles: true, widgetsGrid: true, aiGeheugen: true, aiGeplandeTaken: true, tooltips: true },
  };
}

function opslag(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Testvlag voor de end-to-endtests: het cookie `boekhouder_e2e_animaties=uit` (gezet door Playwright)
 * zet alle animaties uit, ook als een test `localStorage` leegmaakt. Het zet alleen beweging uit en
 * opent niets; daarom is het ook in een productiebuild onschadelijk.
 */
export const E2E_ANIMATIES_COOKIE = "boekhouder_e2e_animaties";

export function e2eAnimatiesUit(): boolean {
  try {
    return typeof document !== "undefined" && document.cookie.split(";").some((c) => c.trim() === `${E2E_ANIMATIES_COOKIE}=uit`);
  } catch {
    return false;
  }
}

/** Leest en valideert de bewaarde voorkeur (ook de oude vorm); ongeldige velden vallen terug op de standaard. */
export function leesAnimatieVoorkeur(): AnimatieVoorkeur {
  const v = standaardAnimatieVoorkeur();
  let ruw: unknown;
  try {
    const tekst = opslag()?.getItem(ANIMATIE_OPSLAG) ?? null;
    ruw = tekst === null ? null : JSON.parse(tekst);
  } catch {
    ruw = null;
  }
  if (ruw && typeof ruw === "object") {
    const r = ruw as Record<string, unknown>;
    const e = r.extra && typeof r.extra === "object" ? (r.extra as Record<string, unknown>) : undefined;
    if (typeof r.aan === "boolean") v.aan = r.aan;
    else if (r.alleUit === true || e?.animaties === false) v.aan = false; // oude vorm
    for (const k of EXTRA_FUNCTIES) if (e && typeof e[k] === "boolean") v.extra[k] = e[k];
  }
  if (e2eAnimatiesUit()) v.aan = false;
  return v;
}

let huidig: AnimatieVoorkeur | null = null;
const luisteraars = new Set<() => void>();

function lees(): AnimatieVoorkeur {
  if (!huidig) huidig = leesAnimatieVoorkeur();
  return huidig;
}

/** Oude data-attributen van de vervallen categorieën; worden opgeruimd als ze nog op `<html>` staan. */
const OUDE_ATTRIBUTEN = ["micro", "pagina", "grafieken", "tips", "premium"].map((c) => `data-anim-${c}`);

/** Zet de klasse op `<html>` volgens het contract. */
export function pasAnimatieVoorkeurToe(v: AnimatieVoorkeur = lees()): void {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  html.classList.toggle("animaties-uit", !v.aan);
  for (const a of OUDE_ATTRIBUTEN) html.removeAttribute(a);
}

/** Bewaart de voorkeur, past haar toe en meldt het aan alle hooks. `false` als opslag faalde. */
export function bewaarAnimatieVoorkeur(v: AnimatieVoorkeur): boolean {
  huidig = v;
  pasAnimatieVoorkeurToe(v);
  luisteraars.forEach((l) => l());
  try {
    const doel = opslag();
    if (!doel) return false;
    doel.setItem(ANIMATIE_OPSLAG, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}

/** Leest de voorkeur opnieuw uit de opslag (ander tabblad, tests). */
export function herlaadAnimatieVoorkeur(): void {
  huidig = null;
  luisteraars.forEach((l) => l());
}

/** Is deze extra functie aan? Zonder keuze: aan. */
export function isExtraAan(naam: ExtraFunctie): boolean {
  return lees().extra[naam] !== false;
}

function abonneer(l: () => void): () => void {
  luisteraars.add(l);
  return () => {
    luisteraars.delete(l);
  };
}

/** De hele voorkeur, reactief. */
export function useAnimatieInstellingen(): AnimatieVoorkeur {
  return useSyncExternalStore(abonneer, lees, lees);
}

/** `true` als het systeem om minder beweging vraagt (`prefers-reduced-motion: reduce`). */
export function systeemWilMinderBeweging(): boolean {
  try {
    return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

export function useMinderBeweging(): boolean {
  const [minder, setMinder] = useState(systeemWilMinderBeweging);
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wijzig = () => setMinder(mq.matches);
    mq.addEventListener?.("change", wijzig);
    return () => mq.removeEventListener?.("change", wijzig);
  }, []);
  return minder;
}

/**
 * Met *Alle animaties uit* of met minder beweging (OS) staat een glijdend vlak (de pil van
 * `knoppengroep·1` en `tabs·2`) direct op de nieuwe plek: geen FLIP. De CSS zet de overgang dan ook uit, maar zonder
 * deze controle ligt het vlak tot het volgende frame nog op de oude plek.
 */
export function magGlijden(): boolean {
  if (typeof document !== "undefined" && document.documentElement.classList.contains("animaties-uit")) return false;
  return !systeemWilMinderBeweging();
}

/** Zuivere beslisregel: mag er bewogen worden? Zowel de eigen schakelaar als het OS moeten beweging toestaan. */
export function animatieToegestaan(v: AnimatieVoorkeur, minderBeweging = systeemWilMinderBeweging()): boolean {
  return v.aan && !minderBeweging;
}

/** Mag er nu bewogen worden? Combineert de eigen schakelaar *Animaties* met `prefers-reduced-motion: reduce`. */
export function useAnimatieVoorkeur(): boolean {
  const v = useAnimatieInstellingen();
  const minder = useMinderBeweging();
  return animatieToegestaan(v, minder);
}

/** Zet de voorkeur op `<html>` bij het opstarten en bij wijziging (ook vanuit een ander tabblad). */
export function useAnimatieVoorkeurToepassen(): void {
  const v = useAnimatieInstellingen();
  useEffect(() => {
    pasAnimatieVoorkeurToe(v);
  }, [v]);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const wijzig = (e: StorageEvent) => {
      if (e.key === ANIMATIE_OPSLAG) herlaadAnimatieVoorkeur();
    };
    window.addEventListener("storage", wijzig);
    return () => window.removeEventListener("storage", wijzig);
  }, []);
}
