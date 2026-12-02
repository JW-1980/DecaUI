import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Bedrag, Kerncijfer, Kerncijfers } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

describe("Statuslabel in een Kerncijfer", () => {
  it.each([
    ["goed", /succes/],
    ["slecht", /kritiek/],
    ["neutraal", /on-surface-variant/],
  ] as const)("zet bij beoordeling %s de toon op het pictogram en houdt het vlak neutraal", (beoordeling, toon) => {
    render(<Kerncijfer label="L" waarde="1" trend={{ tekst: "x", richting: "op", beoordeling }} />);
    const label = screen.getByText("x").closest("span[class*='rounded-full']");
    expect(label?.firstElementChild?.className).toMatch(toon);
    expect(label?.className).toMatch(/bg-on-surface/);
  });
});

describe("Kerncijfer", () => {
  it("toont label, waarde, trend en context als tekst", () => {
    render(
      <Kerncijfer
        label="Resultaat november"
        waarde={<Bedrag waarde="18420.00" variant="kerncijfer" />}
        trend={{ tekst: "12,4% t.o.v. oktober", richting: "op", beoordeling: "goed" }}
        context="uit de boekingen"
      />,
    );
    const kaart = screen.getByRole("article", { name: "Resultaat november" });
    expect(within(kaart).getByText("12,4% t.o.v. oktober")).toBeInTheDocument();
    expect(within(kaart).getByText("uit de boekingen")).toBeInTheDocument();
    expect(kaart.querySelector("[data-bedrag]")?.getAttribute("data-bedrag")).toBe("18420.00");
  });

  it("zet de toon van de trend op het label en niet op de kleur alleen: pictogram en tekst blijven", () => {
    render(<Kerncijfer label="Kosten" waarde="€ 28.780" trend={{ tekst: "4% hoger", richting: "op", beoordeling: "slecht" }} />);
    const label = screen.getByText("4% hoger");
    expect(label.closest("span[class*='rounded-full']")?.querySelector("svg")).not.toBeNull();
    expect(label.closest("span[class*='rounded-full']")?.firstElementChild?.className).toMatch(/kritiek/);
  });

  it("tekent een lijn alleen vanaf twee punten en houdt hem uit de toegankelijkheidsboom", () => {
    const { container, rerender } = render(<Kerncijfer label="Omzet" waarde="€ 1" reeks={[3]} />);
    expect(container.querySelector("[data-kerncijfer-reeks]")).toBeNull();
    rerender(<Kerncijfer label="Omzet" waarde="€ 1" reeks={[3, 5, 4, 9]} />);
    const lijn = container.querySelector("[data-kerncijfer-reeks]");
    expect(lijn?.getAttribute("aria-hidden")).toBe("true");
    // Hoogste punt bovenaan: de laatste waarde (9) staat op y=4, de laagste (3) op y=30.
    const d = lijn?.querySelector("path")?.getAttribute("d") ?? "";
    expect(d.startsWith("M0.0 30.0")).toBe(true);
    expect(d.endsWith("L92.0 4.0")).toBe(true);
  });

  it("een reeks met een ongeldig getal tekent geen lijn in plaats van een pad met NaN", () => {
    const { container } = render(<Kerncijfer label="Omzet" waarde="€ 1" reeks={[1, Number.NaN, 3]} />);
    expect(container.querySelector("[data-kerncijfer-reeks]")).toBeNull();
  });

  it("een vlakke reeks geeft geen deling door nul", () => {
    const { container } = render(<Kerncijfer label="Omzet" waarde="€ 1" reeks={[5, 5, 5]} />);
    expect(container.querySelector("path")?.getAttribute("d")).not.toMatch(/NaN|Infinity/);
  });

  it("wordt een link met de naam van het label als er een href is", () => {
    render(<Kerncijfer label="Openstaand" waarde="€ 36.915" href="#/verkoop/debiteuren" />);
    expect(screen.getByRole("link", { name: "Openstaand" })).toHaveAttribute("href", "#/verkoop/debiteuren");
  });

  it("is toegankelijk in een rij van vier", async () => {
    const { container } = render(
      <Kerncijfers label="Kerncijfers">
        <Kerncijfer label="Omzet dit jaar" waarde="€ 412.860" trend={{ tekst: "8,1%", richting: "op", beoordeling: "goed" }} reeks={[1, 2, 3]} />
        <Kerncijfer label="Openstaand" waarde="€ 36.915" context="11 facturen" href="#/verkoop/debiteuren" />
        <Kerncijfer label="Btw" waarde="€ 9.874" context="te betalen" />
        <Kerncijfer label="Liquide middelen" waarde="€ 71.023" trend={{ tekst: "gelijk", richting: "gelijk" }} />
      </Kerncijfers>,
    );
    expect(screen.getByRole("region", { name: "Kerncijfers" })).toBeInTheDocument();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("als hero: een kop als naam, inhoud eronder, en nooit zelf een link (de links staan in `onder`)", () => {
    render(<Kerncijfer formaat="hero" label="Winst deze maand" waarde="€ 1.000,10" href="#/genegeerd" onder={<a href="#/wv">Naar het rapport</a>} />);
    const hero = screen.getByRole("article", { name: "Winst deze maand" });
    expect(hero).toHaveAttribute("data-kerncijfer", "hero");
    expect(within(hero).getByRole("heading", { level: 2, name: "Winst deze maand" })).toBeInTheDocument();
    expect(within(hero).getAllByRole("link")).toHaveLength(1);
    expect(within(hero).getByRole("link", { name: "Naar het rapport" })).toBeInTheDocument();
  });

  it("als tegel: een label, geen kop, en `onder` wordt niet getoond", () => {
    render(<Kerncijfer label="Omzet" waarde="€ 1" onder={<span>niet tonen</span>} />);
    expect(screen.queryByRole("heading")).toBeNull();
    expect(screen.queryByText("niet tonen")).toBeNull();
    expect(screen.getByRole("article", { name: "Omzet" })).toHaveAttribute("data-kerncijfer", "tegel");
  });

  it("geeft het label een kop van niveau 3 in een raster van kaarten", () => {
    render(<Kerncijfer niveau={3} label="Omzet dit jaar" waarde="€ 1" />);
    expect(screen.getByRole("heading", { level: 3, name: "Omzet dit jaar" })).toBeInTheDocument();
  });
});
