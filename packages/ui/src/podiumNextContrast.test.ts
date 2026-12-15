import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/* PODIUMNEXT-1: de --pn-*-tekstkleuren halen WCAG 2.1 AA (4,5:1) op hun ondergrond, licht en donker. */
const css = readFileSync(resolve(__dirname, "podium-next.css"), "utf8");

function blok(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`blok ${selector} ontbreekt`);
  const inhoud = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries([...inhoud.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1] ?? "", (m[2] ?? "").trim()]));
}
function lum(hex: string | undefined): number {
  if (!hex) throw new Error("token ontbreekt");
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string | undefined, b: string | undefined): number {
  const [la, lb] = [lum(a), lum(b)];
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function tint(hex: string | undefined): number {
  if (!hex) throw new Error("token ontbreekt");
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d === 0) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}
function tintVerschil(a: string | undefined, b: string | undefined): number {
  const v = Math.abs(tint(a) - tint(b));
  return Math.min(v, 360 - v);
}

/* Vlakken uit tokens.css (licht = :root, donker = [data-theme="dark"]); het hero-vlak licht is 4% primair op de kaart. */
const basis = {
  licht: { kaart: "#fffefb", laag: "#f3f0f7", oppervlak: "#f6f2ec", hero: "#f7f6f9", tekst: "#14162b", tekstVariant: "#3d4056", primair: "#2b3bc4" },
  donker: { kaart: "#121738", laag: "#181e48", oppervlak: "#0a0d1c", hero: "#181e48", tekst: "#eef0fb", tekstVariant: "#c4c9e4", primair: "#9aa8ff" },
};
const thema = {
  licht: { t: blok(':root:is([data-theme="light"], :not([data-theme]))'), kaart: basis.licht.kaart, b: basis.licht },
  donker: { t: blok(':root[data-theme="dark"]'), kaart: basis.donker.kaart, b: basis.donker },
};

describe.each(Object.entries(thema))("PodiumNext %s: elke tekstkleur op elk vlak", (_naam, { t, b }) => {
  const teksten = { tekst: b.tekst, tekstVariant: b.tekstVariant, primair: b.primair, inkt3: t["--pn-inkt-3"], debet: t["--pn-debet"], credit: t["--pn-credit"], ai: t["--pn-ai"], goud: t["--pn-goud"] };
  const vlakken = { kaart: b.kaart, laag: b.laag, oppervlak: b.oppervlak, hero: b.hero, schil: t["--pn-schil-vlak"], aiVlak: t["--pn-ai-vlak"], goudVlak: t["--pn-goud-vlak"] };
  for (const [tn, tv] of Object.entries(teksten)) {
    for (const [vn, vv] of Object.entries(vlakken)) {
      it(`${tn} op ${vn} haalt 4,5:1`, () => {
        expect(contrast(tv, vv)).toBeGreaterThanOrEqual(4.5);
      });
    }
  }
  it("debet en credit verschillen zichtbaar van elkaar (tint), naast de tekstmarkering D/C", () => {
    expect(t["--pn-debet"]).not.toBe(t["--pn-credit"]);
    // F-I: de kleurtoon ligt minstens 60 graden uit elkaar (blauw tegenover blauwgroen, licht en donker).
    expect(tintVerschil(t["--pn-debet"], t["--pn-credit"])).toBeGreaterThanOrEqual(60);
  });
  it("--pn-ai-rand is de grens van een bedieningselement en haalt 3:1 op kaart en AI-vlak (WCAG 1.4.11)", () => {
    expect(contrast(t["--pn-ai-rand"], b.kaart)).toBeGreaterThanOrEqual(3);
    expect(contrast(t["--pn-ai-rand"], t["--pn-ai-vlak"])).toBeGreaterThanOrEqual(3);
  });
});

describe.each(Object.entries(thema))("PodiumNext %s", (_naam, { t, kaart }) => {
  it.each(["--pn-inkt-3", "--pn-debet", "--pn-credit"])("%s op de kaart haalt 4,5:1", (token) => {
    expect(contrast(t[token], kaart)).toBeGreaterThanOrEqual(4.5);
  });
  it("AI-tekst op AI-vlak en goud op goudvlak halen 4,5:1", () => {
    expect(contrast(t["--pn-ai"], t["--pn-ai-vlak"])).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t["--pn-goud"], t["--pn-goud-vlak"])).toBeGreaterThanOrEqual(4.5);
  });
  it("zachte schilrand is geen tekstkleur maar wijkt af van het schilvlak", () => {
    expect(contrast(t["--pn-schil-rand"], t["--pn-schil-vlak"])).toBeGreaterThan(1.05);
  });
});
