import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { Revisie } from "@boekhouder/contracts";
import { Revisiehistorie } from "../index";

function revisie(over: Partial<Revisie> = {}): Revisie {
  return {
    id: "r1",
    versie: 1,
    tijdstipUtc: "2026-11-06T10:00:00Z",
    gebruikerNaam: "Anne Jansen",
    rol: "eigenaar",
    snapshot: JSON.stringify({ naam: "Oude naam", plaats: "Utrecht" }),
    reden: null,
    ...over,
  } as Revisie;
}

describe("Revisiehistorie", () => {
  it("toont de lege toestand", () => {
    render(<Revisiehistorie revisies={[]} veldLabels={{}} magHerstellen={false} onHerstel={() => null} />);
    expect(screen.getByText("Nog geen bewaarde versies.")).toBeInTheDocument();
  });

  it("toont versies en de gewijzigde velden", () => {
    const nieuw = revisie({ id: "r2", versie: 2, snapshot: JSON.stringify({ naam: "Nieuwe naam", plaats: "Utrecht" }) });
    render(<Revisiehistorie revisies={[nieuw, revisie()]} veldLabels={{ naam: "Naam", plaats: "Plaats" }} magHerstellen={false} onHerstel={() => null} />);
    expect(screen.getByText("Versie 2")).toBeInTheDocument();
    expect(screen.getByText("Nieuwe naam")).toBeInTheDocument();
    expect(screen.getByText("1 gewijzigd veld")).toBeInTheDocument();
  });

  it("herstelt met een verplichte reden en toont de melding", async () => {
    const gebruiker = userEvent.setup();
    const herstel = vi.fn(async () => "Versie 3 is hersteld en als nieuwe versie bewaard.");
    render(<Revisiehistorie revisies={[revisie()]} veldLabels={{}} magHerstellen onHerstel={herstel} />);
    await gebruiker.click(screen.getByRole("button", { name: "Deze versie herstellen" }));
    const reden = screen.getByLabelText("Reden van het herstel");
    expect(reden).toHaveValue("");
    expect(screen.getByRole("button", { name: "Herstellen" })).toBeDisabled();
    await gebruiker.type(reden, "Typefout hersteld");
    await gebruiker.click(screen.getByRole("button", { name: "Herstellen" }));
    await waitFor(() => expect(herstel).toHaveBeenCalledWith(expect.objectContaining({ id: "r1" }), "Typefout hersteld"));
    expect(await screen.findByText("Versie 3 is hersteld en als nieuwe versie bewaard.")).toBeInTheDocument();
  });

  it("toont een fout bij het laden", () => {
    render(<Revisiehistorie revisies={null} veldLabels={{}} magHerstellen={false} onHerstel={() => null} fout="De server is niet bereikbaar." />);
    expect(screen.getByText("De server is niet bereikbaar.")).toBeInTheDocument();
    expect(screen.getByText("De bewaarde versies konden niet worden geladen.")).toBeInTheDocument();
  });

  it("houdt een herstelfout gescheiden van een laadfout", async () => {
    const gebruiker = userEvent.setup();
    render(
      <Revisiehistorie
        revisies={[revisie()]}
        veldLabels={{}}
        magHerstellen
        onHerstel={async () => {
          throw new Error("De periode is afgesloten.");
        }}
      />,
    );
    await gebruiker.click(screen.getByRole("button", { name: "Deze versie herstellen" }));
    await gebruiker.type(screen.getByLabelText("Reden van het herstel"), "Typefout hersteld");
    await gebruiker.click(screen.getByRole("button", { name: "Herstellen" }));
    expect(await screen.findByText("Herstellen is niet gelukt.")).toBeInTheDocument();
    expect(screen.queryByText("De bewaarde versies konden niet worden geladen.")).toBeNull();
  });

  it("zet de focus terug op de herstelknop na annuleren", async () => {
    const gebruiker = userEvent.setup();
    render(<Revisiehistorie revisies={[revisie()]} veldLabels={{}} magHerstellen onHerstel={() => null} />);
    const openen = screen.getByRole("button", { name: "Deze versie herstellen" });
    await gebruiker.click(openen);
    await gebruiker.click(screen.getByRole("button", { name: "Annuleren" }));
    expect(screen.getByRole("button", { name: "Deze versie herstellen" })).toHaveFocus();
  });
});
