import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Bedrag, Kerncijfer, Knop, QrCode, RapportContainer, Tabs, Trendlijn } from "./index";
import { controleerToegankelijkheid } from "./test/axe";

const TOKENS_CSS = readFileSync(resolve(__dirname, "tokens.css"), "utf8");

/** Haalt alle `@media print { ... }`-blokken met gebalanceerde accolades op uit tokens.css. */
function leesPrintBlokken(css: string): string {
  const blokken: string[] = [];
  let zoekVanaf = 0;
  while (zoekVanaf < css.length) {
    const start = css.indexOf("@media print", zoekVanaf);
    if (start < 0) break;
    const open = css.indexOf("{", start);
    if (open < 0) break;
    let diepte = 1;
    let i = open + 1;
    while (i < css.length && diepte > 0) {
      if (css[i] === "{") diepte += 1;
      else if (css[i] === "}") diepte -= 1;
      i += 1;
    }
    blokken.push(css.slice(open + 1, i - 1));
    zoekVanaf = i;
  }
  return blokken.join("\n");
}

describe("tokens.css @media print vector- en lijnregels", () => {
  const printCss = leesPrintBlokken(TOKENS_CSS);

  it("zet vector-effect: non-scaling-stroke op SVG-paden en vormen onder @media print", () => {
    expect(printCss).toMatch(/svg\s+:is\(path,\s*line,\s*polyline,\s*polygon,\s*rect,\s*circle,\s*ellipse\)\s*\{[^}]*vector-effect:\s*non-scaling-stroke;/s);
  });

  it("zet zware indicator- en grafiekvullingen bij afdrukken om naar scherpe 1px-vectorlijnen en onderscheidt negatieve saldostaven", () => {
    expect(printCss).toMatch(/\[data-vector-indicator\]\s+\[data-vector-vulling\]:not\(\[data-saldografiek-negatief\]\),\s*\[data-saldografiek\]\s+rect:not\(\[data-saldografiek-negatief\]\)\s*\{[^}]*fill:\s*none\s*!important;[^}]*stroke-width:\s*1px\s*!important;[^}]*vector-effect:\s*non-scaling-stroke;/s);
    expect(printCss).toMatch(/\[data-saldografiek\]\s+rect\[data-saldografiek-negatief\]\s*\{[^}]*fill:\s*var\(--color-error-container,\s*#fde8e8\)\s*!important;[^}]*stroke-dasharray:\s*3\s+1\.5;[^}]*vector-effect:\s*non-scaling-stroke;/s);
    expect(printCss).toMatch(/\[data-trendlijn\]\s+\[data-trendlijn-vlak\],\s*\[data-trendlijn\]\s+\[data-trendlijn-gloed\]\s*\{[^}]*display:\s*none\s*!important;/s);
    expect(printCss).toMatch(/\[data-trendlijn\]\s+\[data-trendlijn-pad\],\s*\[data-kerncijfer-reeks\]\s+path\s*\{[^}]*fill:\s*none\s*!important;[^}]*stroke-width:\s*1px\s*!important;[^}]*vector-effect:\s*non-scaling-stroke;/s);
  });

  it("past afdrukvectorregels toe op .rapportdocument en spaart QR-codes ([data-qrcode]) en grafieken (figure.grafiek svg)", () => {
    expect(printCss).toMatch(/\.rapportdocument,\s*\[data-rapport-vector\]\s*\{[^}]*background:\s*#ffffff\s*!important;[^}]*background-image:\s*none\s*!important;/s);
    expect(printCss).toMatch(/\.rapportdocument\s+svg:not\(\[data-qrcode\]\):not\(figure\.grafiek\s+svg\)/);
  });

  it("zet print-color-adjust: economy op html, body en beperkt print-color-adjust: exact tot expliciete opt-in-selectors", () => {
    expect(printCss).toMatch(
      /html,\s*body\s*\{[^}]*-webkit-print-color-adjust:\s*economy;[^}]*print-color-adjust:\s*economy;/s,
    );
    expect(printCss).not.toMatch(/html,\s*body\s*\{[^}]*print-color-adjust:\s*exact/s);

    const exactRegels = [...printCss.matchAll(/([^{}]+)\{[^}]*print-color-adjust:\s*exact;[^}]*\}/gs)];
    expect(exactRegels).toHaveLength(1);
    const selector = exactRegels[0]?.[1]?.replace(/\s+/g, " ").trim();
    expect(selector).toBe("[data-print-exact], figure.grafiek svg, svg[data-qrcode]");
  });

  it("vervangt verzadigde containervullingen in @media print door wit met donkere hoog-contrasttekst", () => {
    expect(printCss).toContain("--color-primary-container: #ffffff;");
    expect(printCss).toContain("--color-on-primary-container: #000000;");
    expect(printCss).toContain("--color-secondary-container: #ffffff;");
    expect(printCss).toContain("--color-on-secondary-container: #000000;");
    expect(printCss).toContain("--color-tertiary-container: #ffffff;");
    expect(printCss).toContain("--color-on-tertiary-container: #000000;");
    expect(printCss).toContain("--color-error-container: #ffffff;");
    expect(printCss).toContain("--color-on-error-container: #93000a;");
    expect(printCss).toContain("--color-on-primary: #000000;");
    expect(printCss).toContain("--color-on-error: #93000a;");
  });

  it("verwijdert kleurvulling op primaire Knop en foutbadge in Tabs bij afdrukken", () => {
    const { container } = render(
      <div>
        <Knop variant="primair">Opslaan</Knop>
        <Tabs
          label="Secties"
          actief="a"
          onWijzig={() => {}}
          tabs={[{ id: "a", label: "Overzicht", foutAantal: 2 }]}
        />
      </div>,
    );

    const knop = screen.getByRole("button", { name: "Opslaan" });
    expect(knop).toHaveClass("print:bg-transparent", "print:border", "print:text-on-surface");

    const badge = container.querySelector("[data-tab-foutbadge]");
    expect(badge).not.toBeNull();
    expect(badge).toHaveClass("print:bg-transparent", "print:border", "print:border-error", "print:text-error");
  });
});

describe("SVG-vectorweergave en toegankelijkheid in gedeelde UI-componenten", () => {
  it("RapportContainer past vectorregels toe, gebruikt inline SVG-lijnen met viewBox en is toegankelijk", async () => {
    const { container } = render(
      <RapportContainer
        titel="Balans"
        subtitel="Per 31 december 2026"
        administratieLabel="Administratie"
        administratie="Voorbeeld B.V."
        bron="24 boekingen"
        indelingTitel="Toelichting"
        indelingTekst="Bedragen in euro."
        paginanummer={1}
        totaalPaginas={2}
        kopHerhalen
      >
        <p>Activa: <Bedrag waarde="12500.00" /></p>
      </RapportContainer>,
    );

    const rapport = screen.getByRole("article", { name: "Balans" });
    expect(rapport).toHaveAttribute("data-rapport-vector", "");
    expect(rapport).toHaveClass("rapportdocument", "print:bg-white", "print:shadow-none", "print:border-0");

    const lijnen = rapport.querySelectorAll("svg[data-rapport-lijn]");
    expect(lijnen).toHaveLength(3);
    for (const svg of lijnen) {
      expect(svg).toHaveAttribute("aria-hidden", "true");
      expect(svg).toHaveAttribute("viewBox", "0 0 600 2");
      const line = svg.querySelector("line");
      expect(line).not.toBeNull();
      expect(line?.getAttribute("vector-effect")).toBe("non-scaling-stroke");
    }

    expect(rapport.querySelector('[data-bedrag="12500.00"]')?.textContent).toBe("€\u00a012.500,00");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("Kerncijfer en Trendlijn combineren aria-hidden inline SVG met non-scaling-stroke en semantische cijfers", async () => {
    const { container } = render(
      <div>
        <Kerncijfer
          label="Omzet dit kwartaal"
          waarde={<Bedrag waarde="48200.50" variant="kerncijfer" />}
          reeks={[120, 180, 160, 240]}
        />
        <Trendlijn
          titel="Maandresultaat"
          punten={[
            { label: "jan", waarde: "1200.00", tekst: "€ 1.200,00" },
            { label: "feb", waarde: "1850.25", tekst: "€ 1.850,25" },
          ]}
        />
        <QrCode waarde="https://voorbeeld.nl/koppel" label="QR-code om te koppelen" />
      </div>,
    );

    const kernSvg = container.querySelector("svg[data-kerncijfer-reeks]");
    expect(kernSvg).toHaveAttribute("aria-hidden", "true");
    expect(kernSvg).toHaveAttribute("viewBox", "0 0 92 34");
    expect(kernSvg?.querySelector("path")?.getAttribute("vector-effect")).toBe("non-scaling-stroke");

    const trendSvg = container.querySelector("figure[data-trendlijn] svg");
    expect(trendSvg).toHaveAttribute("aria-hidden", "true");
    expect(trendSvg).toHaveAttribute("viewBox", "0 0 800 100");
    expect(trendSvg?.querySelector("[data-trendlijn-pad]")?.getAttribute("vector-effect")).toBe("non-scaling-stroke");

    const tabel = screen.getByRole("table", { name: "Maandresultaat" });
    expect(within(tabel).getByText("€ 1.850,25")).toBeInTheDocument();
    expect(container.querySelector('[data-bedrag="48200.50"]')?.textContent).toBe("€\u00a048.200,50");
    expect(container.querySelector("svg[data-qrcode]")).not.toBeNull();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
