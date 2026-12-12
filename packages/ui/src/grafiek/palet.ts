import { useSyncExternalStore, type RefObject } from "react";

/**
 * Het standaardpalet voor lichte grafiekvlakken: acht categorische tinten op vaste volgorde, nagerekend op
 * kleurenblindheid en minimaal 3:1 contrast (WCAG 1.4.11) tegen alle lichte kaartvlakken
 * (`#ffffff`, `#fffefb`, `#fbf9f4` en zachtglas). Een negende reeks krijgt geen verzonnen tint: de
 * rapportbouwer vouwt die in "Overig".
 */
export const STANDAARD_PALET: readonly string[] = [
  "#2a78d6",
  "#c44d16",
  "#0f7f56",
  "#9a6700",
  "#b83b72",
  "#008300",
  "#6250d6",
  "#d13837",
];

/** Categorische tinten voor donkere kaartvlakken (`dark`, `navy`, `nocturne`, `high-contrast`), elk ≥ 3:1. */
export const DONKER_PALET: readonly string[] = [
  "#58a6ff",
  "#ff944d",
  "#34d399",
  "#fbbf24",
  "#f472b6",
  "#4ade80",
  "#a78bfa",
  "#f87171",
];

/**
 * Categorische omtreklijnkleuren voor afdrukken en PDF-uitvoer op wit papier (`#ffffff`): acht
 * onderscheidende tinten die elk minstens 4,5:1 contrast halen op wit papier én scherp afsteken op
 * hun bijbehorende tonerbesparende vultint.
 */
export const AFDRUK_PALET: readonly string[] = [
  "#1d5bbf",
  "#a83b0c",
  "#0b6b48",
  "#7d5100",
  "#9b275c",
  "#006d00",
  "#4d3cb8",
  "#b32424",
];

export const MAX_REEKSEN = STANDAARD_PALET.length;

/** Zet `#rrggbb`, `#rgb` of `rgb(r, g, b)` om naar kleine letters `#rrggbb`, of `null` bij ongeldige invoer. */
export function naarHex(kleur: string): string | null {
  const schoon = kleur.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(schoon)) return schoon;
  if (/^#[0-9a-f]{3}$/.test(schoon)) {
    return `#${schoon[1]}${schoon[1]}${schoon[2]}${schoon[2]}${schoon[3]}${schoon[3]}`;
  }
  const rgb = /^rgba?\(\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*[, ]\s*(\d{1,3})(?:\s*[,/]\s*([0-9.]+))?\s*\)$/.exec(schoon);
  if (!rgb) return null;
  if (rgb[4] !== undefined && Number(rgb[4]) === 0) return null;
  const kanalen = [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  if (kanalen.some((k) => Number.isNaN(k) || k < 0 || k > 255)) return null;
  return `#${kanalen.map((k) => Math.round(k).toString(16).padStart(2, "0")).join("")}`;
}

export function kleurVoor(volgorde: number, vlak = "#ffffff"): string {
  const vlakHex = naarHex(vlak) ?? "#ffffff";
  const bron = luminantie(vlakHex) < 0.5 ? DONKER_PALET : STANDAARD_PALET;
  const n = bron.length;
  const basis = bron[((volgorde % n) + n) % n] ?? "#2a78d6";
  return contrastAdvies(basis, vlakHex) ?? basis;
}

/** Relatieve luminantie (WCAG 2.x) van `#rrggbb`. */
export function luminantie(hex: string): number {
  const schoon = naarHex(hex) ?? "#ffffff";
  const kanaal = (i: number) => {
    const c = parseInt(schoon.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * kanaal(1) + 0.7152 * kanaal(3) + 0.0722 * kanaal(5);
}

/** Contrastverhouding tussen twee kleuren (WCAG 2.x), bv. 4.5. */
export function contrast(a: string, b: string): number {
  const hexA = naarHex(a);
  const hexB = naarHex(b);
  if (!hexA || !hexB) return 1;
  const [la, lb] = [luminantie(hexA), luminantie(hexB)];
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Of een zelfgekozen kleur genoeg contrast (3:1, WCAG 1.4.11) met het grafiekvlak heeft. */
export function genoegContrast(kleur: string, vlak = "#ffffff"): boolean {
  const k = naarHex(kleur);
  const v = naarHex(vlak) ?? "#ffffff";
  return k !== null && contrast(k, v) >= 3;
}

/**
 * Een aangepaste variant van `kleur` die minstens `minimaal` contrast (standaard 3:1) haalt tegen
 * `vlak` (donkerder op lichte vlakken, lichter op donkere vlakken). Geeft `null` als de invoer geen
 * geldige kleur is.
 */
export function contrastAdvies(kleur: string, vlak = "#ffffff", minimaal = 3): string | null {
  const k = naarHex(kleur);
  const v = naarHex(vlak) ?? "#ffffff";
  if (!k) return null;
  if (contrast(k, v) >= minimaal) return k;
  const donkerVlak = luminantie(v) < 0.5;
  const naar = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  let [r, g, b] = [parseInt(k.slice(1, 3), 16), parseInt(k.slice(3, 5), 16), parseInt(k.slice(5, 7), 16)];
  for (let i = 0; i < 32; i += 1) {
    if (donkerVlak) {
      r = naar(r + (255 - r) * 0.16);
      g = naar(g + (255 - g) * 0.16);
      b = naar(b + (255 - b) * 0.16);
    } else {
      r = naar(r * 0.88);
      g = naar(g * 0.88);
      b = naar(b * 0.88);
    }
    const kandidaat = `#${[r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
    if (contrast(kandidaat, v) >= minimaal) return kandidaat;
  }
  return donkerVlak ? "#ffffff" : "#000000";
}

export function mengHex(van: string, naar: string, verhouding: number): string {
  const a = naarHex(van) ?? "#ffffff";
  const b = naarHex(naar) ?? "#2a78d6";
  const kanaal = (offset: number) => {
    const va = parseInt(a.slice(offset, offset + 2), 16);
    const vb = parseInt(b.slice(offset, offset + 2), 16);
    return Math.max(0, Math.min(255, Math.round(va + (vb - va) * verhouding)))
      .toString(16)
      .padStart(2, "0");
  };
  return `#${kanaal(1)}${kanaal(3)}${kanaal(5)}`;
}

/** Omtrekkleur voor afdrukken met minstens 4,5:1 contrast tegen wit papier (`#ffffff`). */
export function afdrukOmtrek(kleur: string): string {
  return contrastAdvies(kleur, "#ffffff", 4.5) ?? "#14162b";
}

/**
 * Tonerbesparende lichte vultint op wit papier voor grote gevulde grafiekvormen, met behoud van de
 * kleurfamilie en hoog contrast voor donkere tekst en de bijbehorende omtrek.
 */
export function afdrukVulling(kleur: string): string {
  return mengHex("#ffffff", afdrukOmtrek(kleur), 0.12);
}

/** Acht lichte tonerbesparende vultinten die één-op-één bij `AFDRUK_PALET` horen. */
export const AFDRUK_VULLINGEN: readonly string[] = AFDRUK_PALET.map(afdrukVulling);

/** Het palet uit het actieve thema, voor zover de CSS-variabelen beschikbaar zijn. */
export function themaPalet(doel?: Element | null): readonly string[] {
  if (typeof document === "undefined" || typeof getComputedStyle !== "function") return STANDAARD_PALET;
  const stijl = getComputedStyle(doel ?? document.documentElement);
  const vlak = naarHex(stijl.getPropertyValue("--color-surface-container-lowest")) ?? "#ffffff";
  const kandidaten = [
    "--color-primary",
    "--color-secondary",
    "--color-tertiary",
    "--color-status-info-tekst",
    "--color-status-succes-tekst",
    "--color-status-aandacht-tekst",
    "--color-status-kritiek-tekst",
    "--color-on-surface",
  ];
  const kleuren = kandidaten
    .map((naam) => naarHex(stijl.getPropertyValue(naam)))
    .filter((waarde): waarde is string => waarde !== null);
  if (kleuren.length >= 3) return kleuren;
  return luminantie(vlak) < 0.5 ? DONKER_PALET : STANDAARD_PALET;
}

export interface GrafiekThema {
  /** Kaartachtergrond (`--color-surface-container-lowest`). */
  vlak: string;
  /** Primaire tekstkleur voor assen, legenda en tooltips (`--color-on-surface`). */
  tekst: string;
  /** Secundaire tekstkleur (`--color-on-surface-variant`). */
  tekstZwak: string;
  /** Aslijnen en kaders (`--color-outline`). */
  rand: string;
  /** Subtiele hulplijnen (`--color-outline-variant`). */
  rasterlijn: string;
  /** Hoofdaccent (`--color-primary`). */
  primair: string;
  /** Of het actieve grafiekvlak donker is. */
  donker: boolean;
  /** Of het thema voor afdrukken / PDF-export op wit papier geldt. */
  afdruk?: boolean;
  /** Acht categorische reekskleuren met elk ≥ 3:1 contrast tegen `vlak` (≥ 4,5:1 in afdrukmodus). */
  palet: readonly string[];
  /** Bijbehorende lichte vultinten voor tonerbesparende afdrukweergave. */
  vullingen?: readonly string[];
  /** Sequentiële kleurschaal van laag naar hoog voor hittekaarten en 3D-oppervlakken. */
  reeksRamp: readonly [string, string, string];
  /** Themaswatches uit CSS-variabelen voor `KleurKiezer` met `thema={true}`. */
  themaSwatches: readonly string[];
}

export const STANDAARD_GRAFIEK_THEMA: GrafiekThema = {
  vlak: "#ffffff",
  tekst: "#14162b",
  tekstZwak: "#3d4056",
  rand: "#757684",
  rasterlijn: "#ddd9e3",
  primair: "#2a78d6",
  donker: false,
  afdruk: false,
  palet: STANDAARD_PALET,
  reeksRamp: ["#cde2fb", "#2a78d6", "#0d366b"],
  themaSwatches: STANDAARD_PALET,
};

/** Vast afdrukthema op wit papier met hoog contrast voor tekst, lijnen en tonerbesparende vultinten. */
export const AFDRUK_GRAFIEK_THEMA: GrafiekThema = {
  vlak: "#ffffff",
  tekst: "#14162b",
  tekstZwak: "#3d4056",
  rand: "#525466",
  rasterlijn: "#d4d6e2",
  primair: "#1d5bbf",
  donker: false,
  afdruk: true,
  palet: AFDRUK_PALET,
  vullingen: AFDRUK_VULLINGEN,
  reeksRamp: ["#f5f8fd", "#8cb0e6", "#1d5bbf"],
  themaSwatches: AFDRUK_PALET,
};

let laatsteSleutel = "";
let laatsteThema: GrafiekThema = STANDAARD_GRAFIEK_THEMA;
let laatsteAfdrukSleutel = "";
let laatsteAfdrukThema: GrafiekThema = AFDRUK_GRAFIEK_THEMA;
let actiefVoorAfdruk = false;

function isAfdrukMediaActief(): boolean {
  if (actiefVoorAfdruk) return true;
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return Boolean(window.matchMedia("print")?.matches);
  }
  return false;
}

/** Leest de actieve CSS-tokens voor grafieken en geeft een referentiestabiele snapshot terug. */
export function leesGrafiekThema(doel?: Element | null, afdruk = false): GrafiekThema {
  if (afdruk || isAfdrukMediaActief()) {
    if (typeof document === "undefined" || typeof getComputedStyle !== "function") {
      return AFDRUK_GRAFIEK_THEMA;
    }
    const el = doel ?? document.documentElement;
    const stijl = getComputedStyle(el);
    const ruwVlak = naarHex(stijl.getPropertyValue("--color-surface-container-lowest"));
    if (!ruwVlak || luminantie(ruwVlak) < 0.5) {
      return AFDRUK_GRAFIEK_THEMA;
    }
    const leesAfdruk = (naam: string, terugval: string) => naarHex(stijl.getPropertyValue(naam)) ?? terugval;
    const tekst = leesAfdruk("--color-on-surface", AFDRUK_GRAFIEK_THEMA.tekst);
    const tekstZwak = leesAfdruk("--color-on-surface-variant", AFDRUK_GRAFIEK_THEMA.tekstZwak);
    const rand = leesAfdruk("--color-outline", AFDRUK_GRAFIEK_THEMA.rand);
    const rasterlijn = leesAfdruk("--color-outline-variant", AFDRUK_GRAFIEK_THEMA.rasterlijn);
    const sleutel = `${ruwVlak}|${tekst}|${tekstZwak}|${rand}|${rasterlijn}`;
    if (sleutel === laatsteAfdrukSleutel) return laatsteAfdrukThema;
    laatsteAfdrukSleutel = sleutel;
    laatsteAfdrukThema = {
      ...AFDRUK_GRAFIEK_THEMA,
      vlak: ruwVlak,
      tekst,
      tekstZwak,
      rand,
      rasterlijn,
    };
    return laatsteAfdrukThema;
  }
  if (typeof document === "undefined" || typeof getComputedStyle !== "function") {
    return STANDAARD_GRAFIEK_THEMA;
  }
  const el = doel ?? document.documentElement;
  const stijl = getComputedStyle(el);
  const lees = (naam: string, terugval: string) => naarHex(stijl.getPropertyValue(naam)) ?? terugval;
  const vlak = lees("--color-surface-container-lowest", "#ffffff");
  const donker = luminantie(vlak) < 0.5;
  const tekst = lees("--color-on-surface", donker ? "#eef0fb" : "#14162b");
  const tekstZwak = lees("--color-on-surface-variant", donker ? "#c5cae3" : "#3d4056");
  const rand = lees("--color-outline", donker ? "#8d93b0" : "#757684");
  const rasterlijn = lees("--color-outline-variant", donker ? "#2b3256" : "#ddd9e3");
  const ruwPrimair = lees("--color-primary", donker ? "#58a6ff" : "#2a78d6");
  const primair = contrastAdvies(ruwPrimair, vlak) ?? ruwPrimair;
  const basisPalet = donker ? DONKER_PALET : STANDAARD_PALET;
  const palet = basisPalet.map((tint) => contrastAdvies(tint, vlak) ?? tint);
  const laag = mengHex(vlak, primair, donker ? 0.35 : 0.24);
  const hoog = mengHex(primair, tekst, 0.55);
  const reeksRamp: readonly [string, string, string] = [laag, primair, contrastAdvies(hoog, vlak) ?? hoog];
  const swatches = themaPalet(el);
  const sleutel = `${vlak}|${tekst}|${tekstZwak}|${rand}|${rasterlijn}|${primair}|${swatches.join(",")}`;
  if (sleutel === laatsteSleutel) return laatsteThema;
  laatsteSleutel = sleutel;
  laatsteThema = { vlak, tekst, tekstZwak, rand, rasterlijn, primair, donker, afdruk: false, palet, reeksRamp, themaSwatches: swatches };
  return laatsteThema;
}

function abonneerGrafiekThema(melden: () => void): () => void {
  const opruimen: (() => void)[] = [];
  if (typeof MutationObserver === "function" && typeof document !== "undefined") {
    const waarnemer = new MutationObserver(melden);
    waarnemer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-kleurschema", "style", "class"],
    });
    opruimen.push(() => waarnemer.disconnect());
  }
  if (typeof window !== "undefined") {
    if (typeof window.matchMedia === "function") {
      for (const query of ["(prefers-color-scheme: dark)", "print"]) {
        const mql = window.matchMedia(query);
        if (typeof mql?.addEventListener === "function") {
          mql.addEventListener("change", melden);
          opruimen.push(() => mql.removeEventListener("change", melden));
        }
      }
    }
    const voorAfdruk = () => {
      actiefVoorAfdruk = true;
      melden();
    };
    const naAfdruk = () => {
      actiefVoorAfdruk = false;
      melden();
    };
    window.addEventListener("beforeprint", voorAfdruk);
    window.addEventListener("afterprint", naAfdruk);
    opruimen.push(() => {
      window.removeEventListener("beforeprint", voorAfdruk);
      window.removeEventListener("afterprint", naAfdruk);
    });
  }
  return () => opruimen.forEach((fn) => fn());
}

/**
 * Volgt live de CSS-kleurtokens van het actieve thema (`data-theme`, `data-kleurschema`, `style`,
 * `prefers-color-scheme`, `@media print`, `beforeprint` en `afterprint`), met ondersteuning voor
 * lokale rapportcontainers en expliciete afdrukmodus.
 */
export function useGrafiekThema(elementRef?: RefObject<Element | null>, afdruk = false): GrafiekThema {
  return useSyncExternalStore(
    abonneerGrafiekThema,
    () => {
      const container = elementRef?.current?.closest?.(".rapportdocument") ?? null;
      return leesGrafiekThema(container, afdruk);
    },
    () => (afdruk ? AFDRUK_GRAFIEK_THEMA : STANDAARD_GRAFIEK_THEMA),
  );
}
