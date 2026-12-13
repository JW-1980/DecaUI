import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AiToverknop } from "./componenten/AiToverknop";
import { Knop, KnopLink, type KnopVariant } from "./componenten/Knop";

/**
 * KNOP-D1-SCHADUW-1 (bevinding N4 van FLYOUT-CATALOGUS-1): `box-shadow: var(--immersie-schaduw)` is ongeldig, want dat
 * token is alleen een kleur. De browser maakt er dan `none` van, en omdat de regel buiten een laag stond, wiste zij ook
 * elke ring of `shadow-*` op de knop. Deze toets leest elke stylesheet van de bibliotheek en weigert een schaduwlaag die
 * alleen uit een kleurtoken bestaat.
 */
const map = __dirname;
const bladen = readdirSync(map)
  .filter((n) => n.endsWith(".css"))
  .map((n) => ({ naam: n, tekst: readFileSync(resolve(map, n), "utf8").replace(/\/\*[\s\S]*?\*\//g, "") }));

/** Een eigen eigenschap is een kleurtoken als elke definitie een kleur is (geen lengte, geen schaduwlijst). */
function kleurtokens(): Set<string> {
  const defs = new Map<string, string[]>();
  for (const { tekst } of bladen) {
    for (const m of tekst.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)) {
      const naam = m[1] ?? "";
      const lijst = defs.get(naam) ?? [];
      lijst.push((m[2] ?? "").trim());
      defs.set(naam, lijst);
    }
  }
  const kleur = /^(color-mix\(|#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|transparent\b|Canvas\b|GrayText\b|var\(--color-[\w-]+\)$|var\(--immersie-(thema-)?[\w-]+(,\s*var\(--color-[\w-]+\))?\)$)/i;
  const uit = new Set<string>();
  for (const [naam, waarden] of defs) {
    if (waarden.every((w) => kleur.test(w) && !/\d+px/.test(w))) uit.add(naam);
  }
  return uit;
}

/** Splitst een waarde op komma's op het hoogste niveau (niet binnen haakjes). */
function lagen(waarde: string): string[] {
  const uit: string[] = [];
  let diepte = 0;
  let huidig = "";
  for (const t of waarde) {
    if (t === "(") diepte += 1;
    if (t === ")") diepte -= 1;
    if (t === "," && diepte === 0) {
      uit.push(huidig.trim());
      huidig = "";
    } else huidig += t;
  }
  uit.push(huidig.trim());
  return uit;
}

interface Regel {
  selector: string;
  body: string;
  /** De omringende at-regels, van buiten naar binnen (bijv. `@layer components`, `@media screen`). */
  blokken: string[];
}

/** Ontleedt een stylesheet zonder commentaar tot regels met hun omringende at-regels. */
function ontleed(tekst: string): Regel[] {
  const uit: Regel[] = [];
  const stapel: string[] = [];
  let kop = "";
  let i = 0;
  while (i < tekst.length) {
    const t = tekst[i];
    if (t === "{") {
      const k = kop.trim();
      if (k.startsWith("@")) {
        stapel.push(k);
        kop = "";
        i += 1;
        continue;
      }
      const eind = tekst.indexOf("}", i);
      uit.push({ selector: k, body: tekst.slice(i + 1, eind), blokken: [...stapel] });
      kop = "";
      i = eind + 1;
      continue;
    }
    if (t === "}") {
      stapel.pop();
      kop = "";
    } else if (t === ";" && kop.trim().startsWith("@")) kop = "";
    else kop += t;
    i += 1;
  }
  return uit;
}

describe("geen kleurtoken als volledige schaduw (KNOP-D1-SCHADUW-1)", () => {
  const kleuren = kleurtokens();

  it("herkent --immersie-schaduw als kleurtoken (anders toetst de proef niets)", () => {
    expect(kleuren.has("--immersie-schaduw")).toBe(true);
    expect(kleuren.has("--immersie-gloed")).toBe(true);
    expect(kleuren.has("--pn-schaduw-1")).toBe(false);
  });

  it("geen box-shadow-laag die alleen var(--kleurtoken) is, in elke stylesheet van packages/ui", () => {
    const fout: string[] = [];
    for (const { naam, tekst } of bladen) {
      for (const m of tekst.matchAll(/box-shadow\s*:\s*([^;{}]+);/g)) {
        for (const laag of lagen(m[1] ?? "")) {
          const kaal = /^var\((--[\w-]+)\)$/.exec(laag);
          if (kaal && kleuren.has(kaal[1] ?? "")) fout.push(`${naam}: box-shadow: ${(m[1] ?? "").trim()}`);
          // Ook als terugval binnen een var(): `var(--pn-schaduw-1, var(--immersie-schaduw))` is net zo ongeldig.
          const terugval = /^var\(--[\w-]+,\s*var\((--[\w-]+)\)\)$/.exec(laag);
          if (terugval && kleuren.has(terugval[1] ?? "")) fout.push(`${naam}: box-shadow: ${(m[1] ?? "").trim()} (terugval)`);
        }
      }
    }
    expect(fout).toEqual([]);
  });

  it("de D1- en D2-schaduw staan in @layer components, met de waarden uit de catalogus, zonder box-shadow-overgang", () => {
    const anim = bladen.find((b) => b.naam === "animaties.css")?.tekst ?? "";
    const regels = ontleed(anim);
    const inLaag = (r: Regel) => r.blokken.some((x) => x.startsWith("@layer components"));
    const vlak = ':is(button, a)[data-immersief="knop·D1"]:is([data-knop-variant="primair"], [data-knop-variant="secundair"]):not(:disabled, [aria-disabled="true"], [aria-pressed], [data-verloop], [data-knop-alleen-icoon])';
    const d2 = ':is(button, a)[data-immersief="knop·D2"][data-knop-variant="primair"]:not(:disabled, [aria-disabled="true"], [aria-pressed], [data-verloop], [data-knop-alleen-icoon])';
    const waarde = (sel: string) => regels.find((r) => inLaag(r) && r.selector.trim() === sel && /box-shadow/.test(r.body))?.body.replace(/\s+/g, " ") ?? "";
    const k = (a: number) => `color-mix(in srgb, var(--diepte-kleur) ${a}%, transparent)`;
    // diepte/knop.mjs r.9, r.11, r.17 en r.31.
    expect(waarde(vlak)).toContain(`box-shadow: 0 1px 2px ${k(14)}, 0 1px 3px ${k(10)};`);
    expect(waarde(vlak.replace(':is([data-knop-variant="primair"], [data-knop-variant="secundair"])', '[data-knop-variant="secundair"]'))).toContain(`box-shadow: 0 1px 2px ${k(10)}, 0 1px 3px ${k(8)};`);
    expect(waarde(`${vlak}:active`)).toContain(`box-shadow: inset 0 2px 3px ${k(14)};`);
    expect(waarde(d2)).toContain(`box-shadow: 0 4px 8px ${k(12)}, 0 12px 28px ${k(16)}, 0 0 0 1px var(--immersie-rand) inset;`);
    // Buiten de laag zet geen enkele D1- of D2-regel nog een schaduw (die zou een ring of shadow-utility wissen). Een
    // regel die de D-knoppen juist uitsluit (`:not([data-immersief="knop·D1"], …)`) telt niet.
    const buiten = regels.filter((r) => !inLaag(r) && /knop·D[12]/.test(r.selector.replace(/:not\(\[data-immersief="knop·D1"\], \[data-immersief="knop·D2"\]\)/g, "")));
    expect(buiten.length).toBeGreaterThan(0);
    for (const r of buiten) expect(`${r.selector} { ${r.body} }`).not.toMatch(/box-shadow/);
    for (const r of regels.filter((x) => /knop·D[12]/.test(x.selector))) expect(r.body).not.toMatch(/transition[^;]*box-shadow/);
  });

  it("Animaties uit en minder beweging wissen de schaduw van een ingedrukte D-knop niet (R4)", () => {
    const anim = bladen.find((b) => b.naam === "animaties.css")?.tekst ?? "";
    const plat = ontleed(anim).filter((r) => /\.anim-druk:active/.test(r.selector) && /box-shadow:\s*none/.test(r.body));
    expect(plat.length).toBe(2);
    for (const r of plat)
      for (const deel of r.selector.split(/,(?![^(]*\))/).filter((x) => /\.anim-druk:active/.test(x)))
        expect(deel).toContain(':not([data-immersief="knop·D1"], [data-immersief="knop·D2"])');
  });

  const donkereThemas = ':root:is([data-theme="dark"], [data-theme="navy"], [data-theme="nocturne"], [data-theme="custom"][data-kleurschema="dark"])';

  it("donker volgt de catalogus in elk donker thema: witte binnenrand (diepte/knop.mjs r.48), ook navy, nocturne en eigen donker (F10)", () => {
    const anim = bladen.find((b) => b.naam === "animaties.css")?.tekst ?? "";
    const regels = ontleed(anim);
    const donker = regels.filter((r) => r.selector.startsWith(`${donkereThemas} :is(button, a)[data-immersief="knop·D1"]`) && /inset 0 1px 0/.test(r.body));
    expect(donker.length).toBe(1);
    expect(donker[0]?.body).toMatch(/inset 0 1px 0 color-mix\(in srgb, var\(--color-on-surface\) 16%, transparent\)/);
    // Geen donkere diepteregel meer die alleen `data-theme="dark"` kent.
    const alleenDark = regels.filter((r) => /:root\[data-theme="dark"\] /.test(r.selector) && /knop·D|keuzelijst·D|datumveld·D/.test(r.selector));
    expect(alleenDark.map((r) => r.selector)).toEqual([]);
    expect(anim).not.toMatch(/light-dark\(/);
  });

  it("de schaduwkleur van een diepteknop is in licht én donker de inktkleur rgba(15,42,92) van de catalogus, hoog contrast transparant (F3, N4)", () => {
    const anim = bladen.find((b) => b.naam === "animaties.css")?.tekst ?? "";
    const tokens = bladen.find((b) => b.naam === "tokens.css")?.tekst ?? "";
    const regels = ontleed(anim);
    // Eén regel zonder themavoorwaarde: geldt dus in licht en in elk donker thema.
    const regel = regels.find((r) => r.selector === ':is(button, a)[data-immersief^="knop·"]');
    expect(regel?.body.replace(/\s+/g, " ").trim()).toBe("--diepte-kleur: var(--knopdiepte-inkt);");
    expect(regels.filter((r) => /--diepte-kleur:\s*var\(--knopdiepte/.test(r.body)).length).toBe(1);
    expect(anim).not.toMatch(/knopdiepte-inkt-donker/);
    const def = /--knopdiepte-inkt:\s*#([0-9a-f]{6});/i.exec(tokens);
    expect(def).not.toBeNull();
    const hex = def?.[1] ?? "";
    expect([0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))).toEqual([15, 42, 92]);
    // Hoog contrast zet de dieptekleur transparant en is specifieker dan de knopregel.
    const hc = regels.find((r) => r.selector.startsWith(':root[data-theme="high-contrast"]') && /--diepte-kleur:\s*transparent/.test(r.body));
    expect(hc?.selector).toContain("[data-immersief]");
  });

  it("aanwijzen tilt alleen met @media (hover: hover), zodat de knop op een aanraakscherm niet blijft hangen (F9)", () => {
    const anim = bladen.find((b) => b.naam === "animaties.css")?.tekst ?? "";
    const regels = ontleed(anim).filter((r) => /knop·D[12]/.test(r.selector) && /:hover/.test(r.selector) && !r.blokken.some((b) => /prefers-reduced-motion/.test(b)) && !/html\.animaties-uit/.test(r.selector));
    expect(regels.length).toBeGreaterThan(3);
    for (const r of regels) expect(r.blokken, r.selector).toContain("@media (hover: hover)");
  });
});

describe("Knop zegt zijn variant, zodat alleen een knop met een vlak diepte krijgt", () => {
  const varianten: KnopVariant[] = ["primair", "secundair", "tekst", "gevaar", "link", "rij", "tegel", "kaal"];
  it.each(varianten)("variant %s staat in data-knop-variant", (variant) => {
    const { getByRole } = render(<Knop variant={variant}>Opslaan</Knop>);
    const knop = getByRole("button");
    expect(knop).toHaveAttribute("data-knop-variant", variant);
    expect(knop).toHaveAttribute("data-immersief", "knop·D1");
  });

  it("KnopLink zegt zijn variant ook", () => {
    const { getByRole } = render(<KnopLink href="/facturen">Naar facturen</KnopLink>);
    expect(getByRole("link")).toHaveAttribute("data-knop-variant", "secundair");
  });

  it("alleen-icoon zegt dat, zodat hij de diepte niet krijgt (extra/knop-varianten.mjs r.102)", () => {
    const { getByRole } = render(<Knop alleenIcoon icoon={<span>+</span>} aria-label="Toevoegen" />);
    expect(getByRole("button")).toHaveAttribute("data-knop-alleen-icoon", "");
  });

  it("KnopLink en de link-variant zetten zelf geen focusrand meer, zodat de focus uit de catalogus wint (F1, F11)", () => {
    const { getByRole } = render(
      <>
        <KnopLink href="/facturen" variant="primair">Naar facturen</KnopLink>
        <Knop variant="link">Voorwaarden</Knop>
      </>,
    );
    expect(getByRole("link").className).not.toMatch(/focus-visible:outline/);
    expect(getByRole("button").className).not.toMatch(/focus-visible:outline/);
  });

  it("uitgeschakeld én gedrukt: vlak outline-variant, tekst on-surface-variant en een vinkje (knoppengroep.mjs r.68 en r.71) (F8)", () => {
    const { getAllByRole } = render(
      <>
        <Knop gedrukt disabled>Open</Knop>
        <Knop gedrukt={false} disabled>Betaald</Knop>
      </>,
    );
    const [aan, uit] = getAllByRole("button");
    expect(aan?.className).toContain("disabled:bg-outline-variant");
    expect(aan?.className).toContain("disabled:text-on-surface-variant");
    expect(aan?.className).toContain("disabled:before:content-['✓']");
    expect(uit?.className).toContain("disabled:bg-disabled-vlak");
    expect(uit?.className).not.toContain("disabled:before:content");
  });

  it("de AI-knop draagt geen knopvariant en dus geen D1-schaduw", () => {
    const { container } = render(<AiToverknop functie="A01" label="Met AI invullen" watAiDoet="maakt een omschrijving" toestand="ingeschakeld" onStart={() => {}} />);
    const knop = container.querySelector("button.ai-toverknop");
    expect(knop).not.toBeNull();
    expect(knop?.hasAttribute("data-knop-variant")).toBe(false);
    expect(container.querySelector('[data-immersief^="knop·"]')).toBeNull();
  });
});
