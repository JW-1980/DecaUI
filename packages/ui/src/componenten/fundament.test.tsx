import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import {
  Binnenvak,
  Gegevenslijst,
  OnbekendWaarde,
  Statusregel,
  Veldgroep,
} from "../index";

describe("Gegevenslijst", () => {
  it("gebruikt echte dl/dt/dd en toont een lege waarde met spraaktekst", () => {
    render(
      <Gegevenslijst
        items={[
          { term: "Factuurnummer", waarde: "2026-0142" },
          { term: "Klant", waarde: null, leeg: true },
          { term: "Totaal", waarde: "€ 1.512,50", bedrag: true },
        ]}
        totaal
      />,
    );
    const lijst = screen.getAllByRole("definition")[0]?.closest("dl");
    expect(lijst).not.toBeNull();
    expect(screen.getByText("Factuurnummer").tagName).toBe("DT");
    expect(screen.getByText("2026-0142").closest("dd")).not.toBeNull();
    expect(screen.getByText("niet ingevuld")).toHaveClass("sr-only");
    expect(screen.getByText("€ 1.512,50")).toBeInTheDocument();
  });

  it("toont een skelet met aria-busy", () => {
    render(<Gegevenslijst items={[]} laden />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
  });

  it("geeft een actie een toegankelijke naam met de term", () => {
    const klik = vi.fn();
    render(
      <Gegevenslijst
        items={[{ term: "Klant", waarde: "Bakkerij", actie: { label: "Openen", onKlik: klik } }]}
      />,
    );
    expect(screen.getByRole("button", { name: "Openen: Klant" })).toBeInTheDocument();
  });
});

describe("Veldgroep", () => {
  it("is een fieldset met zichtbare legenda en fout als alert", () => {
    render(
      <Veldgroep legenda="Adres" hulp="Straat en plaats" fout="Postcode ontbreekt">
        <input aria-label="Straat" />
      </Veldgroep>,
    );
    expect(screen.getByRole("group", { name: "Adres" })).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Postcode ontbreekt");
  });
});

describe("Statusregel", () => {
  it("is stil zonder live en een beleefde status met live", () => {
    const { rerender } = render(<Statusregel>Opgeslagen</Statusregel>);
    expect(screen.getByText("Opgeslagen").closest("p")).not.toHaveAttribute("role");
    rerender(<Statusregel live="status">Opgeslagen</Statusregel>);
    expect(screen.getByRole("status")).toHaveTextContent("Opgeslagen");
  });
});

describe("OnbekendWaarde", () => {
  it("toont een streepje en leest onbekend voor", () => {
    render(<OnbekendWaarde />);
    expect(screen.getByText("onbekend")).toHaveClass("sr-only");
    expect(screen.getByText("—")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("Binnenvak", () => {
  it("toont een titel en de inhoud", () => {
    render(
      <Binnenvak titel="Betaalgegevens">
        <span>IBAN</span>
      </Binnenvak>,
    );
    expect(screen.getByText("Betaalgegevens")).toBeInTheDocument();
    expect(screen.getByText("IBAN")).toBeInTheDocument();
  });
});
