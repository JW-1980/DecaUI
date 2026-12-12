import { render } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { Codeveld } from "./componenten/Codeveld";
import { Invoerveld } from "./componenten/Invoer";
import { Zoekveld } from "./componenten/Zoekveld";

/**
 * PLACEHOLDER-1 (besluit operator 08-12-2026): placeholdertekst is gedempt (±4,5–5,5:1) zodat zij niet als
 * ingevulde tekst oogt, en haalt WCAG 1.4.3 (4,5:1) op het veldvlak, in licht en elk ander thema. Hoog contrast
 * houdt bewust maximaal contrast. De test leest de echte tokens en de echte klassen van de componenten.
 */
const CSS = readFileSync(resolve(process.cwd(), "src/tokens.css"), "utf8");
const TOKEN = /--color-([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})\s*;/g;

function tokens(selector: string): Map<string, string> {
  const begin = CSS.indexOf(selector);
  expect(begin, `selector ${selector} ontbreekt`).toBeGreaterThanOrEqual(0);
  const accolade = CSS.indexOf("{", begin);
  const gevonden = new Map<string, string>();
  for (const [, naam, waarde] of CSS.slice(accolade + 1, CSS.indexOf("}", accolade)).matchAll(TOKEN)) {
    if (naam && waarde) gevonden.set(naam, waarde);
  }
  return gevonden;
}

function helderheid(hex: string): number {
  const kanaal = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * kanaal(1) + 0.7152 * kanaal(3) + 0.0722 * kanaal(5);
}

function contrast(a: string, b: string): number {
  const [l, d] = [helderheid(a), helderheid(b)].sort((x, y) => y - x) as [number, number];
  return (l + 0.05) / (d + 0.05);
}

const THEMAS = ["dark", "colorblind", "navy", "vivid", "gradient", "nocturne", "orange", "zachtglas", "loop"] as const;
const SELECTORS = ["@theme static", ...THEMAS.map((t) => `:root[data-theme="${t}"] {`)];

function vereis(waarde: string | undefined, naam: string): string {
  if (waarde === undefined) throw new Error(`--color-${naam} ontbreekt`);
  return waarde;
}

describe("placeholderkleur (PLACEHOLDER-1)", () => {
  it.each(SELECTORS)("%s: gedempt en ≥ 4,5:1 op surface, surface-container-lowest, -low en surface-container", (selector) => {
    const t = tokens(selector);
    const ph = t.get("placeholder");
    const phKleur = vereis(ph, "placeholder");
    for (const vlak of ["surface", "surface-container-lowest", "surface-container-low", "surface-container"]) {
      const vlakKleur = vereis(t.get(vlak), vlak);
      const c = contrast(phKleur, vlakKleur);
      expect(c, `${selector} op ${vlak}`).toBeGreaterThanOrEqual(4.5);
      // Duidelijk zwakker dan ingevulde tekst (< 60% van on-surface contrast).
      expect(c, `${selector} op ${vlak} blijft gedempt`).toBeLessThan(
        contrast(vereis(t.get("on-surface"), "on-surface"), vlakKleur) * 0.6,
      );
    }
  });

  it("hoog contrast haalt AAA (>= 7:1) op #0a0a0a en verschilt visueel van ingevulde tekst (#ffffff)", () => {
    const t = tokens(':root[data-theme="high-contrast"] {');
    const ph = vereis(t.get("placeholder"), "placeholder").toLowerCase();
    const onSurface = vereis(t.get("on-surface"), "on-surface").toLowerCase();
    expect(ph).not.toBe(onSurface);
    for (const vlak of ["surface", "surface-container-lowest", "surface-container-low", "surface-container"]) {
      const vlakKleur = vereis(t.get(vlak), vlak);
      expect(contrast(ph, vlakKleur), `high-contrast op ${vlak}`).toBeGreaterThanOrEqual(7);
    }
  });

  it("Invoerveld, Codeveld en Zoekveld gebruiken de placeholdertoken", () => {
    const { container } = render(
      <>
        <Invoerveld label="i" placeholder="p1" />
        <Codeveld label="c" value="" onWaarde={() => {}} />
        <Zoekveld label="z" waarde="" onWijzig={() => {}} placeholder="p3" />
      </>,
    );
    const velden = Array.from(container.querySelectorAll("input"));
    expect(velden.length).toBeGreaterThanOrEqual(3);
    for (const veld of velden) {
      expect(veld.className).toContain("placeholder:text-placeholder");
      expect(veld.className).not.toContain("placeholder:text-on-surface-variant");
    }
  });
});
