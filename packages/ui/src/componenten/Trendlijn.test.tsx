import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Trendlijn } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

const PUNTEN = [
  { label: "jan", waarde: "420.00", tekst: "€ 420,00" },
  { label: "feb", waarde: "610.50", tekst: "€ 610,50" },
  { label: "mrt", waarde: "380.00", tekst: "€ 380,00" },
  { label: "apr", waarde: "1180.00", tekst: "€ 1.180,00" },
];

describe("Trendlijn", () => {
  it("geeft elke waarde als tabel voor schermlezers; de tekening zelf is aria-hidden", () => {
    const { container } = render(<Trendlijn punten={PUNTEN} titel="Resultaat per maand" />);
    const tabel = screen.getByRole("table", { name: "Resultaat per maand" });
    expect(within(tabel).getByRole("row", { name: /apr.*€ 1\.180,00/ })).toBeInTheDocument();
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("zet een hoger punt hoger in de tekening dan een lager punt, ook als het verloop negatief is", () => {
    const { container } = render(<Trendlijn punten={[{ label: "a", waarde: "-50.00", tekst: "-50" }, { label: "b", waarde: "-10.00", tekst: "-10" }]} titel="t" />);
    const d = container.querySelectorAll("path")[1]?.getAttribute("d") ?? "";
    const eerste = Number(/^M[\d.]+ ([\d.]+)/.exec(d)?.[1]);
    const laatste = Number(/ ([\d.]+)$/.exec(d)?.[1]);
    expect(eerste).toBeGreaterThan(laatste);
  });

  it("tekent een vlakke reeks als rechte lijn zonder NaN", () => {
    const { container } = render(<Trendlijn punten={[{ label: "a", waarde: "5.00", tekst: "5" }, { label: "b", waarde: "5.00", tekst: "5" }, { label: "c", waarde: "5.00", tekst: "5" }]} titel="t" />);
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
    expect(container.querySelector("linearGradient")?.getAttribute("gradientUnits")).toBe("userSpaceOnUse");
    expect(container.querySelector("filter")?.getAttribute("filterUnits")).toBe("userSpaceOnUse");
  });

  it("tekent één enkel punt (bijvoorbeeld in januari van een nieuw boekjaar) zonder NaN en toont niets bij nul of ongeldige punten", () => {
    const enkel = render(<Trendlijn punten={[{ label: "jan", waarde: "420.00", tekst: "€ 420,00", isLopendeMaand: true }]} titel="Resultaat per maand" />);
    expect(enkel.container.firstChild).not.toBeNull();
    expect(enkel.container.innerHTML).not.toMatch(/NaN|Infinity/);
    const tabel = screen.getByRole("table", { name: "Resultaat per maand" });
    expect(within(tabel).getByRole("row", { name: /jan \(lopende maand\).*€ 420,00/ })).toBeInTheDocument();

    expect(render(<Trendlijn punten={[]} titel="t" />).container.firstChild).toBeNull();
    expect(render(<Trendlijn punten={[PUNTEN[0] as (typeof PUNTEN)[number], { label: "x", waarde: "n.v.t.", tekst: "?" }]} titel="t" />).container.firstChild).toBeNull();
  });

  it("markeert Start boekjaar (alleen na het eerste punt) en tekent een lopende maand als open ring met onderbroken eindstuk", async () => {
    const reeks = [
      { label: "jun", waarde: "500.00", tekst: "€ 500,00", isBoekjaarStart: true },
      { label: "jul", waarde: "700.00", tekst: "€ 700,00", isBoekjaarStart: true },
      { label: "aug", waarde: "650.00", tekst: "€ 650,00", isLopendeMaand: true },
    ];
    const { container } = render(<Trendlijn punten={reeks} titel="Resultaat per maand" />);
    const markers = container.querySelectorAll("[data-trendlijn-boekjaar-start]");
    expect(markers).toHaveLength(1);
    expect(container.textContent).toContain("Start boekjaar");
    expect(container.querySelector("[data-trendlijn-lopend]")?.getAttribute("stroke-dasharray")).toBe("5 4");
    expect(container.querySelector('[data-lopend="true"]')).not.toBeNull();
    const tabel = screen.getByRole("table", { name: "Resultaat per maand" });
    expect(within(tabel).getByRole("row", { name: /aug \(lopende maand\).*€ 650,00/ })).toBeInTheDocument();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("toont min- en max-eurolabels uit de aangeleverde puntteksten zonder eigen berekening", () => {
    const { container } = render(<Trendlijn punten={PUNTEN} titel="Resultaat per maand" />);
    const schaal = container.querySelector("[data-trendlijn-schaal]");
    expect(schaal).not.toBeNull();
    expect(schaal?.getAttribute("aria-hidden")).toBe("true");
    expect(schaal).toHaveTextContent("Min € 380,00");
    expect(schaal).toHaveTextContent("Max € 1.180,00");
  });

  it("is toegankelijk", async () => {
    const { container } = render(<Trendlijn punten={PUNTEN} titel="Resultaat per maand" />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("tekent bij een onvolledige slotmaand een gestippeld eindsegment, open ring en lopende toelichting", async () => {
    const metLopend = [
      ...PUNTEN.slice(0, 3),
      { label: "jan", waarde: "950.00", tekst: "€ 950,00", onvolledig: true, onvolledigLabel: "t/m 16 jan (lopend)" },
    ];
    const { container, unmount } = render(<Trendlijn punten={metLopend} titel="Resultaat per maand" />);
    const gestippeld = container.querySelector("[data-trendlijn-onvolledig]");
    expect(gestippeld).not.toBeNull();
    expect(gestippeld?.getAttribute("stroke-dasharray")).toBe("5 5");
    expect(container.querySelector('[data-trendlijn-eind][data-onvolledig="true"]')).not.toBeNull();
    expect(container.querySelector("[data-trendlijn-lopend]")?.textContent).toBe("t/m 16 jan (lopend)");
    const tabel = screen.getByRole("table", { name: "Resultaat per maand" });
    expect(within(tabel).getByRole("rowheader", { name: "jan (t/m 16 jan (lopend))" })).toBeInTheDocument();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
    unmount();

    const afgerond = [
      ...PUNTEN.slice(0, 3),
      { label: "jan", waarde: "950.00", tekst: "€ 950,00", onvolledig: false },
    ];
    const eindMaand = render(<Trendlijn punten={afgerond} titel="Resultaat per maand" />);
    expect(eindMaand.container.querySelector("[data-trendlijn-onvolledig]")).toBeNull();
    expect(eindMaand.container.querySelector("[data-trendlijn-lopend]")).toBeNull();
  });
});
