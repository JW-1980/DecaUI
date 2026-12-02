import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Takenlijst, type TaakItem } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

const TAKEN: TaakItem[] = [
  {
    id: "a",
    titel: "Btw-aangifte controleren",
    beschrijving: "De aangifte is nog niet verzonden.",
    status: { toon: "aandacht", tekst: "Open" },
    afgevinkt: false,
    onWissel: () => {},
  },
  {
    id: "b",
    titel: "Grootboek bijwerken",
    status: { toon: "succes", tekst: "Klaar" },
  },
];

describe("Takenlijst", () => {
  it("toont per taak een titel, status en beschrijving", () => {
    render(<Takenlijst taken={TAKEN} label="Afsluitlijst" />);
    expect(screen.getByRole("list", { name: "Afsluitlijst" })).toBeInTheDocument();
    expect(screen.getByText("Btw-aangifte controleren")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByText("De aangifte is nog niet verzonden.")).toBeInTheDocument();
  });

  it("laat een selectievakje alleen zien als de taak gewijzigd kan worden", async () => {
    const gebruiker = userEvent.setup();
    const wissel = vi.fn();
    render(
      <Takenlijst
        taken={[
          {
            id: "a",
            titel: "Btw-aangifte controleren",
            beschrijving: "De aangifte is nog niet verzonden.",
            status: { toon: "aandacht", tekst: "Open" },
            afgevinkt: false,
            onWissel: wissel,
          },
          { id: "b", titel: "Grootboek bijwerken", status: { toon: "succes", tekst: "Klaar" } },
        ]}
        label="Afsluitlijst"
      />,
    );
    const vak = screen.getByRole("checkbox", { name: "Btw-aangifte controleren" });
    await gebruiker.click(vak);
    expect(wissel).toHaveBeenCalledTimes(1);
    expect(screen.getAllByRole("checkbox")).toHaveLength(1);
  });

  it("toont de lege toestand en een voetregel", () => {
    render(<Takenlijst taken={[]} label="Afsluitlijst" leegTekst="Alles is klaar." voet={<p>Vinkjes worden niet bewaard.</p>} />);
    expect(screen.getByText("Alles is klaar.")).toBeInTheDocument();
    expect(screen.getByText("Vinkjes worden niet bewaard.")).toBeInTheDocument();
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("is toegankelijk", async () => {
    const { container } = render(<Takenlijst taken={TAKEN} label="Afsluitlijst" />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
