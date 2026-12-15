import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Schermhulp, type Schermhulpinhoud } from "./componenten/Schermhulp";
import { controleerSchermhulpinhoud } from "./schermhulp-controle";
import { controleerToegankelijkheid } from "./test/axe";

const inhoud: Schermhulpinhoud = {
  kort: "Hier ziet u het concept van uw aangifte. U dient zelf in.",
  velden: [
    { veld: "Tijdvak", uitleg: "De periode waarover u aangifte doet." },
    { veld: "Afronding", uitleg: "Rekenkundig of in uw voordeel." },
  ],
  regels: [{ onderwerp: "Hele euro's", uitleg: "Op het formulier staan alleen hele euro's." }],
  letOp: ["Ook zonder omzet moet u aangifte doen."],
};

beforeEach(() => {
  window.localStorage.clear();
});

describe("Schermhulp", () => {
  it("is standaard dicht: korte tekst zichtbaar, uitleg verborgen en niet bereikbaar", () => {
    render(<Schermhulp inhoud={inhoud} />);
    const knop = screen.getByRole("button", { name: "Meer uitleg" });
    expect(knop).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText(inhoud.kort)).toBeVisible();
    expect(screen.queryByText("De periode waarover u aangifte doet.")).toBeNull();
    expect(screen.queryByRole("heading", { name: "Wat vult u hier in?" })).toBeNull();
  });

  it("klapt open en dicht en houdt aria-expanded en aria-controls gelijk aan de werkelijkheid", async () => {
    const gebruiker = userEvent.setup();
    render(<Schermhulp inhoud={inhoud} />);
    const knop = screen.getByRole("button", { name: "Meer uitleg" });
    const paneelId = knop.getAttribute("aria-controls");
    expect(paneelId).toBeTruthy();
    await gebruiker.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    expect(knop).toHaveTextContent("Minder uitleg");
    const paneel = document.getElementById(paneelId ?? "");
    expect(paneel).toBeVisible();
    expect(screen.getByRole("heading", { name: "Wat vult u hier in?" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Welke regels gelden?" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Let op" })).toBeVisible();
    expect(screen.getByText("Tijdvak")).toBeVisible();
    expect(screen.getByText("Op het formulier staan alleen hele euro's.")).toBeVisible();
    expect(screen.getByText("Ook zonder omzet moet u aangifte doen.")).toBeVisible();
    await gebruiker.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "false");
    expect(paneel).not.toBeVisible();
  });

  it("werkt met het toetsenbord: Tab bereikt de knop, Enter en spatie schakelen, Escape klapt in en houdt de focus", async () => {
    const gebruiker = userEvent.setup();
    render(<Schermhulp inhoud={inhoud} />);
    await gebruiker.tab();
    const knop = screen.getByRole("button", { name: "Meer uitleg" });
    expect(knop).toHaveFocus();
    await gebruiker.keyboard("{Enter}");
    expect(knop).toHaveAttribute("aria-expanded", "true");
    await gebruiker.keyboard(" ");
    expect(knop).toHaveAttribute("aria-expanded", "false");
    await gebruiker.keyboard("{Enter}");
    expect(knop).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(screen.getByText("Tijdvak"), { key: "Escape" });
    expect(knop).toHaveAttribute("aria-expanded", "false");
    expect(knop).toHaveFocus();
  });

  it("laat de uitleg buiten de tabvolgorde zolang de hulp dicht is", async () => {
    const gebruiker = userEvent.setup();
    render(
      <>
        <Schermhulp inhoud={{ ...inhoud, letOp: undefined }} />
        <button type="button">Daarna</button>
      </>,
    );
    await gebruiker.tab();
    await gebruiker.tab();
    expect(screen.getByRole("button", { name: "Daarna" })).toHaveFocus();
  });

  it("onthoudt per scherm of de hulp open stond, en niet voor een ander scherm", async () => {
    const gebruiker = userEvent.setup();
    const { unmount } = render(<Schermhulp inhoud={inhoud} onthoudSleutel="BtwAangiftePagina" />);
    await gebruiker.click(screen.getByRole("button", { name: "Meer uitleg" }));
    unmount();
    render(<Schermhulp inhoud={inhoud} onthoudSleutel="BtwAangiftePagina" />);
    expect(screen.getByRole("button", { name: "Minder uitleg" })).toHaveAttribute("aria-expanded", "true");
    render(<Schermhulp inhoud={inhoud} onthoudSleutel="AnderScherm" />);
    expect(screen.getAllByRole("button", { name: "Meer uitleg" })).toHaveLength(1);
  });

  it("werkt ook als de browseropslag ontbreekt of een fout geeft", async () => {
    const gebruiker = userEvent.setup();
    const lees = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("geblokkeerd");
    });
    const schrijf = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("geblokkeerd");
    });
    render(<Schermhulp inhoud={inhoud} onthoudSleutel="BtwAangiftePagina" />);
    const knop = screen.getByRole("button", { name: "Meer uitleg" });
    await gebruiker.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    lees.mockRestore();
    schrijf.mockRestore();
  });

  it("toont geen knop als er niets uit te klappen valt", () => {
    render(<Schermhulp inhoud={{ kort: "Alleen een korte tekst.", velden: [], regels: [] }} />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("heeft geen toegankelijkheidsschendingen, dicht en open", async () => {
    const gebruiker = userEvent.setup();
    const { container } = render(
      <main>
        <h1>Btw-aangifte</h1>
        <Schermhulp inhoud={inhoud} />
      </main>,
    );
    expect(await controleerToegankelijkheid(container)).toEqual([]);
    await gebruiker.click(screen.getByRole("button", { name: "Meer uitleg" }));
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

describe("controleerSchermhulpinhoud", () => {
  it("laat schone gewone taal door", () => {
    expect(controleerSchermhulpinhoud(inhoud)).toEqual([]);
  });

  it.each([
    ["een webadres", "Kijk op https://wetten.overheid.nl/BWBR0002629 voor de wet."],
    ["een webadres zonder protocol", "Zie www.belastingdienst.nl voor meer."],
    ["art. met nummer", "Dit staat in art. 13 van de wet."],
    ["artikel met nummer", "Volgens artikel 25a mag het."],
    ["lid met nummer", "Zie lid 2 van de bepaling."],
    ["een wetsidentificatie", "Wet BWBR0002629 geldt."],
    ["een interne documentnaam", "Zie docs/BESLUITEN-FISCAAL.md voor het besluit."],
    ["een bestandsnaam", "Staat in btw-codes-2026.csv."],
  ])("keurt %s af", (_naam, tekst) => {
    for (const plek of ["kort", "veld", "regel", "letOp"] as const) {
      const slecht: Schermhulpinhoud = {
        kort: plek === "kort" ? tekst : "Een nette korte tekst.",
        velden: [{ veld: "Veld", uitleg: plek === "veld" ? tekst : "Uitleg." }],
        regels: [{ onderwerp: "Onderwerp", uitleg: plek === "regel" ? tekst : "Uitleg." }],
        letOp: [plek === "letOp" ? tekst : "Let hierop."],
      };
      expect(controleerSchermhulpinhoud(slecht).length, plek).toBeGreaterThan(0);
    }
  });

  it("keurt een lege tekst en een te lange korte tekst af", () => {
    expect(controleerSchermhulpinhoud({ ...inhoud, kort: "Een. Twee. Drie. Vier." })).not.toEqual([]);
    expect(controleerSchermhulpinhoud({ ...inhoud, kort: "" })).not.toEqual([]);
    expect(controleerSchermhulpinhoud({ ...inhoud, velden: [{ veld: "A", uitleg: "  " }] })).not.toEqual([]);
  });

  it("keurt gewone woorden als 'kwartaal 3' en 'partij 2' niet onterecht af", () => {
    const ok: Schermhulpinhoud = { ...inhoud, regels: [{ onderwerp: "Kwartaal", uitleg: "Het 3e kwartaal 2026 loopt tot en met september; deel 2 volgt." }] };
    expect(controleerSchermhulpinhoud(ok)).toEqual([]);
  });

  it("wordt niet mee afgedrukt (print:hidden op het hulpgebied)", () => {
    render(<Schermhulp inhoud={inhoud} />);
    expect(screen.getByText(inhoud.kort).closest("section")).toHaveClass("print:hidden");
  });
});
