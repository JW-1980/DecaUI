import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  Grafiek,
  Kerncijfer,
  RapportContainer,
  Trendlijn,
  VectorMarkering,
  VectorSchaal,
  Voortgangsbalk,
} from "../index";
import { controleerToegankelijkheid } from "../test/axe";

function relatieveLuminantie(hex: string): number {
  const kanalen = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r = 0, g = 0, b = 0] = kanalen.map((v) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(voor: string, achter: string): number {
  const l1 = relatieveLuminantie(voor);
  const l2 = relatieveLuminantie(achter);
  const hoogste = Math.max(l1, l2);
  const laagste = Math.min(l1, l2);
  return (hoogste + 0.05) / (laagste + 0.05);
}

describe("VectorSchaal", () => {
  it("tekent een schaalbare SVG met viewBox en non-scaling-stroke op spoor en vulling", async () => {
    const { container } = render(
      <VectorSchaal
        waarde="750.00"
        referentie="1500.00"
        toon="primair"
        label="Zakelijke rekening: saldo € 750,00 ten opzichte van hoogste saldo € 1.500,00"
      />,
    );
    const svg = screen.getByRole("img", {
      name: /Zakelijke rekening: saldo € 750,00/,
    });
    expect(svg.tagName.toLowerCase()).toBe("svg");
    expect(svg).toHaveAttribute("viewBox", "0 0 200 10");
    expect(svg).toHaveAttribute("preserveAspectRatio", "none");
    expect(svg.querySelector("title")?.textContent).toMatch(/Zakelijke rekening: saldo € 750,00/);

    const spoor = svg.querySelector("[data-vector-spoor]");
    const vulling = svg.querySelector("[data-vector-vulling]");
    expect(spoor).toHaveAttribute("vector-effect", "non-scaling-stroke");
    expect(vulling).toHaveAttribute("vector-effect", "non-scaling-stroke");
    expect(vulling).toHaveAttribute("data-toon", "primair");
    expect(Number(vulling?.getAttribute("width"))).toBeCloseTo(99.5, 1);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("ondersteunt negatieve saldi met een scherpe nulas en plaatst roodstand links van nul", () => {
    const { container } = render(
      <VectorSchaal
        waarde="-500.00"
        referentie="1500.00"
        minimum="-500.00"
        label="Betaalrekening: saldo -€ 500,00"
      />,
    );
    const as = container.querySelector("[data-vector-as]");
    const vulling = container.querySelector("[data-vector-vulling]");
    expect(as).not.toBeNull();
    expect(as).toHaveAttribute("vector-effect", "non-scaling-stroke");
    expect(vulling).toHaveAttribute("data-toon", "kritiek");

    const nulX = Number(as?.getAttribute("x1"));
    const balkX = Number(vulling?.getAttribute("x"));
    const balkBreedte = Number(vulling?.getAttribute("width"));
    expect(balkX).toBeLessThan(nulX);
    expect(balkX + balkBreedte).toBeCloseTo(nulX, 1);
  });

  it("rendert bij waarde nul alleen het spoor en verzint bij ongeldige invoer geen schaal (I5)", () => {
    const nulRender = render(<VectorSchaal waarde="0.00" referentie="1000.00" />);
    expect(nulRender.container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(nulRender.container.querySelector("[data-vector-vulling]")).toBeNull();

    expect(render(<VectorSchaal waarde="onbekend" referentie="100" />).container.firstChild).toBeNull();
    expect(render(<VectorSchaal waarde="" referentie="100" />).container.firstChild).toBeNull();
    expect(render(<VectorSchaal waarde={Number.NaN} referentie={100} />).container.firstChild).toBeNull();
  });
});

describe("VectorMarkering", () => {
  it.each([
    "rapport-lijn",
    "sectie",
    "sluitend",
    "betalen",
    "terugvragen",
    "neutraal",
  ] as const)("tekent variant %s met viewBox en non-scaling-stroke op elk vectorpad", async (soort) => {
    const { container } = render(
      <VectorMarkering soort={soort} label={`Markering ${soort}`} />,
    );
    const svg = screen.getByRole("img", { name: `Markering ${soort}` });
    expect(svg).toHaveAttribute("data-markering-soort", soort);
    expect(svg.getAttribute("viewBox")).toBeTruthy();

    const vormen = svg.querySelectorAll("line, rect, circle, path");
    expect(vormen.length).toBeGreaterThan(0);
    for (const vorm of vormen) {
      expect(vorm).toHaveAttribute("vector-effect", "non-scaling-stroke");
    }
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

describe("Bestaande UI-indicatoren en rapportkop op inline SVG en afdrukregels", () => {
  it("Voortgangsbalk gebruikt een SVG-viewBox met non-scaling-stroke en verbergt annuleren op papier", async () => {
    const onAnnuleer = vi.fn();
    const { container } = render(
      <Voortgangsbalk
        label="Controle voortgang"
        percentage={60}
        stappen={4}
        streepjes
        onAnnuleer={onAnnuleer}
      />,
    );
    const balk = screen.getByRole("progressbar", { name: "Controle voortgang" });
    const svg = balk.querySelector('svg[data-vector-grafiek="voortgang"]');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute("viewBox", "0 0 100 10");
    expect(svg?.querySelector("[data-vector-spoor]")).toHaveAttribute("vector-effect", "non-scaling-stroke");
    expect(svg?.querySelector("[data-vector-vulling]")).toHaveAttribute("vector-effect", "non-scaling-stroke");
    expect(svg?.querySelectorAll("[data-markering]")).toHaveLength(3);
    for (const stap of svg?.querySelectorAll("[data-markering]") ?? []) {
      expect(stap).toHaveAttribute("vector-effect", "non-scaling-stroke");
    }
    expect(balk.querySelector(".voortgang-streepjes")).toHaveClass("print:hidden");
    expect(screen.getByRole("button", { name: "Annuleren" })).toHaveClass("print:hidden");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("Kerncijfer en Trendlijn zetten non-scaling-stroke op hun SVG-paden", () => {
    const { container: kernContainer } = render(
      <Kerncijfer label="Omzet" waarde="€ 12.000" reeks={[10, 20, 15, 30]} />,
    );
    const kernPad = kernContainer.querySelector("[data-kerncijfer-reeks] path");
    expect(kernPad).toHaveAttribute("vector-effect", "non-scaling-stroke");
    expect(kernPad).toHaveAttribute("data-vector-lijn", "");

    const { container: trendContainer } = render(
      <Trendlijn
        titel="Resultaat per maand"
        punten={[
          { label: "jan", waarde: "200.00", tekst: "€ 200,00" },
          { label: "feb", waarde: "450.00", tekst: "€ 450,00" },
        ]}
      />,
    );
    expect(trendContainer.querySelector("[data-vector-vlak]")).not.toBeNull();
    expect(trendContainer.querySelector("[data-vector-gloed]")).not.toBeNull();
    expect(trendContainer.querySelector("[data-vector-lijn]")).toHaveAttribute(
      "vector-effect",
      "non-scaling-stroke",
    );
  });

  it("RapportContainer tekent een schaalbare SVG-rapportlijn in de kop zonder taal toe te voegen", () => {
    const { container } = render(
      <RapportContainer titel="Balans" administratieLabel="Administratie" administratie="Voorbeeld BV">
        <p>Inhoud</p>
      </RapportContainer>,
    );
    const lijn = container.querySelector("header svg[data-rapport-lijn]");
    expect(lijn).not.toBeNull();
    expect(lijn).toHaveAttribute("aria-hidden", "true");
    expect(lijn).toHaveAttribute("viewBox", "0 0 600 2");
    expect(lijn?.querySelector("line")).toHaveAttribute("vector-effect", "non-scaling-stroke");
  });

  it("Grafiek verbergt interactieve weergaveknoppen op papier", () => {
    const { container } = render(
      <Grafiek
        soort="staaf3d"
        titel="Omzet per maand"
        gegevens={{
          categorieen: ["jan", "feb"],
          reeksen: [{ sleutel: "omzet", naam: "Omzet", waarden: ["1000.00", "1200.00"] }],
        }}
      />,
    );
    expect(screen.getByRole("button", { name: "Cijfers als tabel" })).toHaveClass("print:hidden");
    expect(screen.getByRole("switch").closest('[data-immersief="schakelaar·4"]')).toHaveClass("print:hidden");
    expect(container.querySelector('[data-vector-grafiek="echarts"]')).toHaveClass("print:pointer-events-none");
  });
});

describe("Hoge-DPI @media print vectortokens in tokens.css", () => {
  const css = readFileSync(resolve(process.cwd(), "src/tokens.css"), "utf8");
  const printStart = css.indexOf("@media print");
  const printCss = printStart >= 0 ? css.slice(printStart) : "";

  it("begrenst afdruklijndiktes op maximaal 0.75pt en dwingt non-scaling-stroke af", () => {
    expect(printStart).toBeGreaterThanOrEqual(0);
    const lijnMaten = [...printCss.matchAll(/--print-vector-[a-z-]*lijnbreedte:\s*([\d.]+)pt\s*;/g)];
    expect(lijnMaten.length).toBeGreaterThanOrEqual(2);
    for (const [, maat] of lijnMaten) {
      const pt = Number(maat);
      expect(pt).toBeGreaterThan(0);
      expect(pt).toBeLessThanOrEqual(0.75);
    }
    expect(printCss).toContain("vector-effect: non-scaling-stroke !important;");
    expect(printCss).toMatch(/\[data-vector-grafiek\]\s+\[data-vector-gloed\]\s*\{\s*display:\s*none\s*!important;/);
  });

  it("geeft elke afdrukomtrek ten minste 4,5:1 contrast op wit papier én >= 3:1 op de lichte eco-inktvulling", () => {
    const omtrekTokens = [...printCss.matchAll(/--print-vector-([a-z-]+)-omtrek:\s*(#[0-9a-fA-F]{6})\s*;/g)];
    const vlakTokens = new Map(
      [...printCss.matchAll(/--print-vector-([a-z-]+)-vulling:\s*(#[0-9a-fA-F]{6})\s*;/g)].map(([, naam, hex]) => [
        naam,
        hex,
      ]),
    );
    expect(omtrekTokens.length).toBeGreaterThanOrEqual(6);
    expect(vlakTokens.size).toBeGreaterThanOrEqual(5);
    for (const [, naam, omtrekHex] of omtrekTokens) {
      if (!naam || !omtrekHex) continue;
      expect(contrastRatio(omtrekHex, "#ffffff"), `${naam} omtrek op wit`).toBeGreaterThanOrEqual(4.5);
      const vlakHex = vlakTokens.get(naam);
      if (vlakHex) {
        // Eco-inkt: vulling is zeer licht op papier (dicht bij wit) en de omtrek steekt scherp af.
        expect(contrastRatio(vlakHex, "#ffffff"), `${naam} vulling spaart inkt`).toBeLessThan(1.25);
        expect(contrastRatio(omtrekHex, vlakHex), `${naam} omtrek op vulling`).toBeGreaterThanOrEqual(3.5);
      }
    }
  });
});
