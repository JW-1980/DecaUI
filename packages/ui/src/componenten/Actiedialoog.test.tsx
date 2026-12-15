import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Actiedialoog } from "./Actiedialoog";

describe("Actiedialoog", () => {
  it("vraagt om bevestiging en roept onBevestig of onSluit aan", async () => {
    const gebruiker = userEvent.setup();
    const bevestig = vi.fn();
    const sluit = vi.fn();
    render(<Actiedialoog open titel="Verwijderen?" tekst="Dit kan niet ongedaan worden." bevestigLabel="Verwijderen" gevaar onBevestig={bevestig} onSluit={sluit} />);
    expect(screen.getByRole("dialog", { name: "Verwijderen?" })).toBeInTheDocument();
    expect(screen.getByText("Dit kan niet ongedaan worden.")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Annuleren" }));
    expect(sluit).toHaveBeenCalledTimes(1);
    await gebruiker.click(screen.getByRole("button", { name: "Verwijderen" }));
    expect(bevestig).toHaveBeenCalledTimes(1);
  });

  it("toont zonder inhoud geen lege balk tussen kop en voet, en met een fout wel een inhoudsvak", () => {
    const { unmount } = render(<Actiedialoog open titel="Gesprek wissen?" tekst="Alles verdwijnt." bevestigLabel="Wissen" onBevestig={() => {}} onSluit={() => {}} />);
    expect(screen.getByRole("dialog").querySelector("[data-dialoog-inhoud]")).toBeNull();
    unmount();
    render(<Actiedialoog open titel="Bewaren" bevestigLabel="Bewaren" fout="Het netwerk is weg." onBevestig={() => {}} onSluit={() => {}} />);
    expect(screen.getByRole("dialog").querySelector("[data-dialoog-inhoud]")).not.toBeNull();
  });

  it("is tijdens bezig niet te sluiten en de knoppen zijn uitgeschakeld", async () => {
    const gebruiker = userEvent.setup();
    const sluit = vi.fn();
    const bevestig = vi.fn();
    render(<Actiedialoog open titel="Intrekken?" bevestigLabel="Intrekken" bezig onBevestig={bevestig} onSluit={sluit} />);
    expect(screen.getByRole("button", { name: "Annuleren" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Intrekken" })).toBeDisabled();
    await gebruiker.keyboard("{Escape}");
    expect(sluit).not.toHaveBeenCalled();
    expect(bevestig).not.toHaveBeenCalled();
  });

  it("toont een fout van de aanroeper als kritieke melding", () => {
    render(<Actiedialoog open titel="Bewaren" bevestigLabel="Bewaren" fout="Het netwerk is weg." foutTitel="Bewaren mislukt" onBevestig={() => {}} onSluit={() => {}} />);
    const melding = screen.getByRole("alert");
    expect(melding).toHaveTextContent("Bewaren mislukt");
    expect(melding).toHaveTextContent("Het netwerk is weg.");
  });

  it("toont een weigering als aandachtsmelding met alleen een titel", () => {
    render(<Actiedialoog open titel="Vastleggen" bevestigLabel="Vastleggen" fout={{ titel: "U mag dit niet vastleggen.", toon: "aandacht" }} onBevestig={() => {}} onSluit={() => {}} />);
    const melding = screen.getByRole("alert");
    expect(melding).toHaveTextContent("U mag dit niet vastleggen.");
    expect(melding).not.toHaveTextContent("De handeling is mislukt.");
  });

  it("beheert bezig en fout zelf bij een promise en roept onKlaar niet aan na een fout", async () => {
    const gebruiker = userEvent.setup();
    const klaar = vi.fn();
    let weiger: (f: unknown) => void = () => {};
    const bevestig = vi.fn(() => new Promise((_, w) => (weiger = w)));
    render(<Actiedialoog open titel="Bewaren" bevestigLabel="Bewaren" onBevestig={bevestig} onSluit={() => {}} onKlaar={klaar} foutTekst={() => "Bewaren lukte niet."} />);
    await gebruiker.click(screen.getByRole("button", { name: "Bewaren" }));
    expect(screen.getByRole("button", { name: "Bewaren" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Annuleren" })).toBeDisabled();
    weiger(new Error("kapot"));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Bewaren lukte niet."));
    expect(klaar).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Bewaren" })).toBeEnabled();
  });

  it("roept onKlaar aan na een geslaagde promise", async () => {
    const gebruiker = userEvent.setup();
    const klaar = vi.fn();
    render(<Actiedialoog open titel="Bewaren" bevestigLabel="Bewaren" onBevestig={() => Promise.resolve()} onSluit={() => {}} onKlaar={klaar} />);
    await gebruiker.click(screen.getByRole("button", { name: "Bewaren" }));
    await waitFor(() => expect(klaar).toHaveBeenCalledTimes(1));
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("laat de hoofdknop uit zolang kanBevestigen onwaar is", async () => {
    const gebruiker = userEvent.setup();
    const bevestig = vi.fn();
    render(
      <Actiedialoog open titel="Nieuwe lijst" bevestigLabel="Bewaren" kanBevestigen={false} onBevestig={bevestig} onSluit={() => {}}>
        <label>
          Naam <input />
        </label>
      </Actiedialoog>,
    );
    const knop = screen.getByRole("button", { name: "Bewaren" });
    expect(knop).toBeDisabled();
    await gebruiker.click(knop);
    expect(bevestig).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Naam")).toBeInTheDocument();
  });
});
