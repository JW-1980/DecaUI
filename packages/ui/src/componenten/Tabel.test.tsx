import { render, screen } from "@testing-library/react";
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
});
