import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { Knop, type KnopVariant } from "./componenten/Knop";

/**
 * Een uitgeschakelde knop moet in elk thema leesbaar blijven (audit 20-11-2026). `on-disabled` is in het thema
 * Hoog contrast zwart en hoort op `disabled-vlak` (wit); de secundaire knop, de tekstknop en de gevaarknop dragen
 * dat vlak niet en stonden daar zwart op zwart (1,00:1). De test leest de echte tokens en de echte klassen van
 * `Knop`, bepaalt het vlak onder de uitgeschakelde tekst en meet het contrast.
 */
const CSS = readFileSync(resolve(fileURLToPath(new URL(".", import.meta.url)), "tokens.css"), "utf8");
const TOKEN = /--color-([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})\s*;/g;

function tokens(selector: string): Map<string, string> {
  const begin = CSS.indexOf(selector);
  expect(begin, `selector ${selector} ontbreekt in tokens.css`).toBeGreaterThanOrEqual(0);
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
  const [licht, donker] = [helderheid(a), helderheid(b)].sort((x, y) => y - x) as [number, number];
  return (licht + 0.05) / (donker + 0.05);
}

const THEMAS = ["dark", "high-contrast", "colorblind", "navy", "vivid", "gradient", "nocturne", "orange", "zachtglas", "loop"] as const;
const VARIANTEN: KnopVariant[] = ["primair", "secundair", "tekst", "gevaar"];

/** De regel die in een thema het uitgeschakelde vlak onder de uitgeschakelde tekstkleur legt. */
function legtVlakOnderUitgeschakeldeTekst(thema: string): boolean {
  const regel = new RegExp(
    `:root\\[data-theme="${thema}"\\]\\s*:is\\(([^)]*)\\)\\s*\\{\\s*background-color:\\s*var\\(--color-disabled-vlak\\)`,
  ).exec(CSS);
  return regel !== null && (regel[1] ?? "").includes(".disabled\\:text-on-disabled:disabled");
}

/** Het vlak onder de tekst van een uitgeschakelde knop: `disabled:bg-*`, anders `bg-*`, anders de pagina. */
function vlakToken(klassen: string[], thema: string): string {
  const uit = klassen.find((k) => k.startsWith("disabled:bg-"));
  if (uit) return uit.slice("disabled:bg-".length);
  if (klassen.includes("disabled:text-on-disabled") && legtVlakOnderUitgeschakeldeTekst(thema)) return "disabled-vlak";
  const basis = klassen.find((k) => k.startsWith("bg-"));
  return basis ? basis.slice("bg-".length) : "surface";
}

describe("uitgeschakelde Knop: leesbaar in elk thema", () => {
  const licht = tokens("@theme");

  it.each(VARIANTEN)("variant %s houdt het label zichtbaar (minstens 3:1), ook in Hoog contrast", (variant) => {
    render(
      <Knop variant={variant} disabled>
        Opslaan
      </Knop>,
    );
    const klassen = screen.getByRole("button", { name: "Opslaan" }).className.split(/\s+/);
    expect(klassen).toContain("disabled:text-on-disabled");
    const sets: [string, Map<string, string>][] = [["licht", licht], ...THEMAS.map((t): [string, Map<string, string>] => [t, new Map([...licht, ...tokens(`:root[data-theme="${t}"]`)])])];
    for (const [thema, set] of sets) {
      const vlak = set.get(vlakToken(klassen, thema));
      const tekst = set.get("on-disabled");
      expect(vlak, `${thema}: vlak van ${variant}`).toBeTruthy();
      expect(tekst, `${thema}: on-disabled`).toBeTruthy();
      expect(contrast(tekst as string, vlak as string), `${thema}, ${variant}: on-disabled op ${vlakToken(klassen, thema)}`).toBeGreaterThanOrEqual(3);
    }
  });

  it("de regel voor Hoog contrast dekt ook de losse klasse en een uitgeschakeld menu-item", () => {
    const regel = /:root\[data-theme="high-contrast"\]\s*:is\(([^)]*)\)\s*\{\s*background-color:\s*var\(--color-disabled-vlak\)/.exec(CSS);
    expect(regel).not.toBeNull();
    const selectoren = (regel?.[1] ?? "").split(",").map((s) => s.trim());
    expect(selectoren).toEqual([
      ".text-on-disabled",
      ".disabled\\:text-on-disabled:disabled",
      ".data-\\[disabled\\]\\:text-on-disabled[data-disabled]",
    ]);
  });
});
