import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { Tabel, TabelCel, TabelKop, TabelRij, TabelScroller } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

describe("Tabel", () => {
  it("heeft een bijschrift en een semantische kop", () => {
    render(
      <Tabel caption="Facturen">
        <thead>
          <tr>
            <TabelKop>Klant</TabelKop>
            <TabelKop bedrag>Totaal</TabelKop>
          </tr>
        </thead>
        <tbody>
          <TabelRij>
            <TabelCel>Zon</TabelCel>
            <TabelCel variant="bedrag">€ 10,00</TabelCel>
          </TabelRij>
        </tbody>
      </Tabel>,
    );
    expect(screen.getByRole("table", { name: "Facturen" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Klant" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Totaal" })).toHaveClass("text-right");
  });

  it("markeert een rij zonder de kolombreedte te veranderen", () => {
    render(
      <Tabel caption="Journaal">
        <tbody>
          <TabelRij gemarkeerd>
            <TabelCel>1</TabelCel>
          </TabelRij>
        </tbody>
      </Tabel>,
    );
    expect(screen.getByRole("row")).toHaveAttribute("data-gemarkeerd", "");
  });

  it("maakt een breed tabelgebied met het toetsenbord bereikbaar", () => {
    render(
      <TabelScroller label="Facturen">
        <Tabel caption="Facturen">
          <tbody>
            <TabelRij>
              <TabelCel>Zon</TabelCel>
            </TabelRij>
          </tbody>
        </Tabel>
      </TabelScroller>,
    );
    const gebied = screen.getByRole("region", { name: "Facturen" });
    expect(gebied).toHaveAttribute("tabindex", "0");
  });

  it("is toegankelijk", async () => {
    const { container } = render(
      <Tabel caption="Facturen">
        <thead>
          <tr>
            <TabelKop>Klant</TabelKop>
          </tr>
        </thead>
        <tbody>
          <TabelRij>
            <TabelCel>Zon</TabelCel>
          </TabelRij>
        </tbody>
      </Tabel>,
    );
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("zet meerkolomstabellen standaard op kaarten en geeft kolomkoppen automatisch door aan TabelCel", async () => {
    const { container } = render(
      <Tabel caption="Loonstroken">
        <thead>
          <tr>
            <TabelKop>Medewerker</TabelKop>
            <TabelKop bedrag>Netto</TabelKop>
            <TabelKop>
              <span className="sr-only">Bekijken</span>
            </TabelKop>
          </tr>
        </thead>
        <tbody>
          <TabelRij>
            <TabelCel>Jansen</TabelCel>
            <TabelCel variant="bedrag">€ 2.400,00</TabelCel>
            <TabelCel>Open</TabelCel>
          </TabelRij>
        </tbody>
      </Tabel>,
    );
    const tabel = screen.getByRole("table", { name: "Loonstroken" });
    expect(tabel).toHaveAttribute("data-variant", "kaarten");
    const cellen = screen.getAllByRole("cell");
    expect(cellen[0]).toHaveAttribute("data-label", "Medewerker");
    expect(cellen[1]).toHaveAttribute("data-label", "Netto");
    expect(cellen[2]).toHaveAttribute("data-label", "Bekijken");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("houdt TabelScroller overflow-visible wanneer de tabel past zodat thead sticky blijft", () => {
    render(
      <TabelScroller label="Smalle tabel">
        <Tabel caption="Smalle tabel" variant="tabel">
          <thead>
            <tr>
              <TabelKop>Omschrijving</TabelKop>
              <TabelKop bedrag>Bedrag</TabelKop>
            </tr>
          </thead>
          <tbody>
            <TabelRij>
              <TabelCel>Huur</TabelCel>
              <TabelCel variant="bedrag">€ 500,00</TabelCel>
            </TabelRij>
          </tbody>
        </Tabel>
      </TabelScroller>,
    );
    const scroller = screen.getByRole("region", { name: "Smalle tabel" });
    expect(scroller).toHaveClass("overflow-visible");
    expect(scroller).not.toHaveAttribute("data-overflow-x");
  });

  it("geeft geen automatische data-label door aan een TabelCel met colSpan > 1", () => {
    render(
      <Tabel caption="Detailtabel">
        <thead>
          <tr>
            <TabelKop>Nummer</TabelKop>
            <TabelKop>Omschrijving</TabelKop>
          </tr>
        </thead>
        <tbody>
          <TabelRij>
            <TabelCel colSpan={2}>Geen regels gevonden</TabelCel>
          </TabelRij>
        </tbody>
      </Tabel>,
    );
    expect(screen.getByRole("cell", { name: "Geen regels gevonden" })).not.toHaveAttribute("data-label");
  });

  describe("variant gestapeld (COMPONENT-TABEL-STAPEL-1)", () => {
    function gestapeld() {
      return render(
        <Tabel caption="Back-ups" variant="gestapeld">
          <thead>
            <TabelRij>
              <TabelKop>Telefoon</TabelKop>
              <TabelKop>Gemaakt</TabelKop>
            </TabelRij>
          </thead>
          <tbody>
            <TabelRij>
              <TabelCel>Pixel</TabelCel>
              <TabelCel label="Gemaakt op">1 dec</TabelCel>
            </TabelRij>
          </tbody>
        </Tabel>,
      );
    }

    it("houdt de tabelsemantiek en de kolomkoppen in de toegankelijkheidsboom", () => {
      gestapeld();
      const tabel = screen.getByRole("table", { name: "Back-ups" });
      expect(tabel).toHaveAttribute("data-variant", "gestapeld");
      expect(screen.getAllByRole("columnheader").map((k) => k.textContent)).toEqual(["Telefoon", "Gemaakt"]);
      expect(screen.getAllByRole("row")).toHaveLength(2);
      expect(screen.getAllByRole("cell")).toHaveLength(2);
    });

    it("geeft elke cel het kolomlabel en verbergt een expliciet label voor schermlezers", () => {
      gestapeld();
      const [telefoon, gemaakt] = screen.getAllByRole("cell");
      expect(telefoon).toHaveAttribute("data-label", "Telefoon");
      expect(gemaakt).toHaveAttribute("data-label", "Gemaakt op");
      if (gemaakt === undefined || gemaakt === null) throw new Error("cel 'Gemaakt op' ontbreekt");
      const zichtbaarLabel = gemaakt.querySelector("[data-cel-label]");
      expect(zichtbaarLabel).toHaveAttribute("aria-hidden", "true");
    });

    it("laat het label in de kaartvariant wel voorlezen (de kop is daar verborgen)", () => {
      render(
        <Tabel caption="Kaarten" variant="kaarten">
          <thead>
            <TabelRij>
              <TabelKop>A</TabelKop>
              <TabelKop>B</TabelKop>
            </TabelRij>
          </thead>
          <tbody>
            <TabelRij>
              <TabelCel>1</TabelCel>
              <TabelCel label="B">2</TabelCel>
            </TabelRij>
          </tbody>
        </Tabel>,
      );
      const tweedeCel = screen.getAllByRole("cell")[1];
      if (tweedeCel === undefined) throw new Error("tweede cel ontbreekt");
      expect(tweedeCel.querySelector("[data-cel-label]")).not.toHaveAttribute("aria-hidden");
    });

    it("verbergt de kopregel alleen visueel en geeft het pseudolabel een lege alternatieve tekst", () => {
      const css = readFileSync(resolve(process.cwd(), "src/tokens.css"), "utf8");
      const kop = /table\[data-variant="gestapeld"\] thead \{([^}]*)\}/.exec(css)?.[1] ?? "";
      expect(kop).toContain("clip-path: inset(50%)");
      expect(kop).not.toContain("display: none");
      expect(css).toMatch(/table\[data-variant="gestapeld"\][^{]*::before \{[^}]*content: attr\(data-label\) \/ "";/);
    });

    it("is toegankelijk volgens axe", async () => {
      const { container } = gestapeld();
      expect(await controleerToegankelijkheid(container)).toEqual([]);
    });
  });
});
