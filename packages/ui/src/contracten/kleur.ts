/**
 * Kleurcontrast en perceptuele OKLCH-lichtheidsklemming (WCAG 2.1 SC 1.4.3, besluiten HUI-B3 en HUI-B4).
 *
 * De numerieke constanten, sRGB- en OKLab-matrices (Björn Ottosson) en het aantal binaire-zoekstappen
 * komen exact overeen met de Rust-implementatie in `crates/boekhoud-app/src/salaris_verloning.rs`, zodat
 * webvoorvertoning, drukwerk en gegenereerde loonstroken byte-voor-byte dezelfde `#rrggbb`-kleur leveren.
 */

/** Standaard wit afdrukpapier waartegen documentkleuren worden gemeten. */
export const WIT_ACHTERGROND = "#ffffff";

/** Neutrale donkere drukinkt voor tekst onder 3:1 en voor niet-merkkoppen/voetteksten (17,1:1 op wit). */
export const DONKERE_INKT = "#1b1b1b";

/** WCAG 2.1 AA minimumcontrast voor normale tekst (< 14pt vet / < 18pt regulier). */
export const WCAG_AA_TEKST = 4.5;

/** WCAG 2.1 AA minimumcontrast voor grote tekst (>= 14pt vet of >= 18pt regulier). */
export const WCAG_AA_GROOT = 3.0;

const HEX_PATROON = /^#[0-9a-f]{6}$/i;

export interface OklchKleur {
  /** Perceptuele lichtheid L in [0, 1]. */
  l: number;
  /** Chroma C >= 0. */
  c: number;
  /** Tinthoek h in graden [0, 360). */
  h: number;
}

export type MerkTekstGrootte = "groot" | "normaal";

export function isGeldigeHexKleur(waarde: unknown): waarde is string {
  return typeof waarde === "string" && HEX_PATROON.test(waarde);
}

function srgbNaarLineair(v: number): number {
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function lineairNaarSrgb(v: number): number {
  return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
}

/** Relatieve luminantie volgens WCAG 2.1 §1.4.3 voor een geldige `#rrggbb`-kleur. */
export function relatieveLuminantie(hex: string): number {
  const r = srgbNaarLineair(parseInt(hex.slice(1, 3), 16) / 255);
  const g = srgbNaarLineair(parseInt(hex.slice(3, 5), 16) / 255);
  const b = srgbNaarLineair(parseInt(hex.slice(5, 7), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrastverhouding tussen twee `#rrggbb`-kleuren volgens WCAG 2.1 §1.4.3. */
export function contrastVerhouding(a: string, b: string): number {
  const x = relatieveLuminantie(a);
  const y = relatieveLuminantie(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Zet een `#rrggbb`-kleur om naar perceptuele OKLCH-coördinaten. */
export function hexNaarOklch(hex: string): OklchKleur {
  const lr = srgbNaarLineair(parseInt(hex.slice(1, 3), 16) / 255);
  const lg = srgbNaarLineair(parseInt(hex.slice(3, 5), 16) / 255);
  const lb = srgbNaarLineair(parseInt(hex.slice(5, 7), 16) / 255);

  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;

  const lWortel = Math.cbrt(l);
  const mWortel = Math.cbrt(m);
  const sWortel = Math.cbrt(s);

  const okL = 0.2104542553 * lWortel + 0.793617785 * mWortel - 0.0040720468 * sWortel;
  const okA = 1.9779984951 * lWortel - 2.428592205 * mWortel + 0.4505937099 * sWortel;
  const okB = 0.0259040371 * lWortel + 0.7827717662 * mWortel - 0.808675766 * sWortel;

  const c = Math.hypot(okA, okB);
  const h = c < 1e-7 ? 0 : ((Math.atan2(okB, okA) * 180) / Math.PI + 360) % 360;
  return { l: okL, c, h };
}

function oklchNaarLineairSrgb(okL: number, c: number, hRad: number): [number, number, number] {
  const okA = c * Math.cos(hRad);
  const okB = c * Math.sin(hRad);

  const lWortel = okL + 0.3963377774 * okA + 0.2158037573 * okB;
  const mWortel = okL - 0.1055613458 * okA - 0.0638541728 * okB;
  const sWortel = okL - 0.0894841775 * okA - 1.291485548 * okB;

  const l = lWortel * lWortel * lWortel;
  const m = mWortel * mWortel * mWortel;
  const s = sWortel * sWortel * sWortel;

  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

function oklchNaarKanalen(okL: number, c: number, h: number): [number, number, number] {
  if (okL <= 0) return [0, 0, 0];
  if (okL >= 1) return [255, 255, 255];
  if (c < 1e-7) {
    const lin = Math.min(1, Math.max(0, okL * okL * okL));
    const byte = Math.min(255, Math.max(0, Math.floor(lineairNaarSrgb(lin) * 255 + 0.5)));
    return [byte, byte, byte];
  }

  const hRad = (h * Math.PI) / 180;
  const binnenGamut = (lr: number, lg: number, lb: number) =>
    lr >= -1e-7 &&
    lr <= 1 + 1e-7 &&
    lg >= -1e-7 &&
    lg <= 1 + 1e-7 &&
    lb >= -1e-7 &&
    lb <= 1 + 1e-7;

  let [lr, lg, lb] = oklchNaarLineairSrgb(okL, c, hRad);
  if (!binnenGamut(lr, lg, lb)) {
    let loC = 0;
    let hiC = c;
    for (let i = 0; i < 24; i += 1) {
      const midC = (loC + hiC) * 0.5;
      const [mr, mg, mb] = oklchNaarLineairSrgb(okL, midC, hRad);
      if (binnenGamut(mr, mg, mb)) {
        loC = midC;
      } else {
        hiC = midC;
      }
    }
    [lr, lg, lb] = oklchNaarLineairSrgb(okL, loC, hRad);
  }

  const naarByte = (lin: number) => {
    const begrensd = Math.min(1, Math.max(0, lin));
    return Math.min(255, Math.max(0, Math.floor(lineairNaarSrgb(begrensd) * 255 + 0.5)));
  };

  return [naarByte(lr), naarByte(lg), naarByte(lb)];
}

function contrastKanalenMetWit(r: number, g: number, b: number): number {
  const lum =
    0.2126 * srgbNaarLineair(r / 255) +
    0.7152 * srgbNaarLineair(g / 255) +
    0.0722 * srgbNaarLineair(b / 255);
  return 1.05 / (lum + 0.05);
}

function kanalenNaarHex(r: number, g: number, b: number): string {
  const deel = (v: number) => v.toString(16).padStart(2, "0");
  return `#${deel(r)}${deel(g)}${deel(b)}`;
}

/**
 * Verlaagt zo nodig uitsluitend de perceptuele OKLCH-lichtheid `L` (met behoud van tint `h` en
 * gamutveilige chroma `C`) totdat de kleur op `#ffffff` ten minste `doelRatio` behaalt.
 */
export function klemOklchVoorWit(hex: string, doelRatio = WCAG_AA_TEKST): string {
  if (!isGeldigeHexKleur(hex)) return DONKERE_INKT;
  const schoon = hex.toLowerCase();
  if (contrastVerhouding(schoon, WIT_ACHTERGROND) >= doelRatio) return schoon;

  const { l: lOrig, c, h } = hexNaarOklch(schoon);
  let lo = 0;
  let hi = lOrig;
  let beste: [number, number, number] = [0, 0, 0];

  for (let i = 0; i < 40; i += 1) {
    const mid = (lo + hi) * 0.5;
    const kandidaat = oklchNaarKanalen(mid, c, h);
    if (contrastKanalenMetWit(kandidaat[0], kandidaat[1], kandidaat[2]) >= doelRatio) {
      beste = kandidaat;
      lo = mid;
    } else {
      hi = mid;
    }
  }

  return kanalenNaarHex(beste[0], beste[1], beste[2]);
}

/**
 * Bepaalt de tekstkleur op wit papier voor een primaire merkkleur:
 * - ongeldig of contrast `< 3:1` -> `terugval` (`#1b1b1b`, HUI-B4)
 * - `groot` (`>= 14pt` vet of `>= 18pt` regulier) bij `>= 3:1` -> exacte merkkleur
 * - `normaal` bij `3:1 <= ratio < 4.5:1` -> verdonkerd in OKLCH tot `4.5:1`
 * - `>= 4.5:1` -> exacte merkkleur
 */
export function merkTekstKleur(
  hex: string | null | undefined,
  grootte: MerkTekstGrootte,
  terugval = DONKERE_INKT,
): string {
  if (!isGeldigeHexKleur(hex)) return terugval;
  const schoon = hex.toLowerCase();
  const ratio = contrastVerhouding(schoon, WIT_ACHTERGROND);
  if (ratio < WCAG_AA_GROOT) return terugval;
  if (grootte === "groot" || ratio >= WCAG_AA_TEKST) return schoon;
  return klemOklchVoorWit(schoon, WCAG_AA_TEKST);
}
