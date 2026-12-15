import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FormulierVoet, Knop, Wizard } from "../index";

describe("Wizard", () => {
  it("toont de stappen, de inhoud en de actiebalk", () => {
    render(
      <Wizard
        stappen={["Basis", "Afschrijving", "Controle"]}
        huidig={2}
        label="Stappen"
        voortgang={{ label: "Voortgang", percentage: 66, waardetekst: "stap 2 van 3" }}
        voet={
          <FormulierVoet
            links={<Knop variant="secundair">Vorige</Knop>}
            rechts={<Knop>Volgende</Knop>}
          />
        }
      >
        <p>Inhoud van stap 2</p>
      </Wizard>,
    );
    expect(screen.getByRole("navigation", { name: "Stappen" })).toBeInTheDocument();
    expect(screen.getByText("Inhoud van stap 2")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "Voortgang" })).toHaveAttribute("aria-valuenow", "66");
    expect(screen.getByRole("button", { name: "Vorige" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Volgende" })).toBeInTheDocument();
  });

  it("laat alleen een toegankelijke stap kiezen", async () => {
    const gebruiker = userEvent.setup();
    const kies = vi.fn();
    render(
      <Wizard stappen={["Een", "Twee", "Drie"]} huidig={2} label="Stappen" onKies={kies}>
        <p>Inhoud</p>
      </Wizard>,
    );
    await gebruiker.click(screen.getByRole("button", { name: "Een (afgerond)" }));
    expect(kies).toHaveBeenCalledWith(1);
    expect(screen.getByRole("button", { name: "Drie (nog niet afgerond)" })).toBeDisabled();
  });

  it("maakt de actieve stap herkenbaar voor een schermlezer", () => {
    render(
      <Wizard stappen={["Een", "Twee"]} huidig={1} label="Stappen">
        <p>Inhoud</p>
      </Wizard>,
    );
    expect(screen.getByText("Een").closest("[aria-current]")).toHaveAttribute("aria-current", "step");
  });
});

describe("Wizard als venster", () => {
  function Venster({ onSluiten = () => {}, bezig = false }: { onSluiten?: () => void; bezig?: boolean }) {
    return (
      <Wizard
        stappen={["Basis", "Afschrijving", "Controle", "Bevestigen"]}
        huidig={2}
        label="Stappen"
        titel="Nieuw vast actief"
        onSluiten={onSluiten}
        onVolgende={() => {}}
        onVorige={() => {}}
        bezig={bezig}
      >
        <label>
          Omschrijving
          <input />
        </label>
      </Wizard>
    );
  }

  it("is een modaal venster met de titel als naam en de stap als omschrijving", () => {
    render(<Venster />);
    const venster = screen.getByRole("dialog", { name: "Nieuw vast actief" });
    expect(venster).toHaveAttribute("aria-modal", "true");
    expect(venster).toHaveAccessibleDescription("Stap 2 van 4");
    expect(venster).toHaveAttribute("data-wizard-venster");
    // Telefoon: het venster vult het scherm; vanaf 640 px het gecentreerde venster.
    expect(venster).toHaveClass("fixed", "inset-0", "h-dvh", "w-full", "sm:max-h-[90vh]", "sm:rounded-xl");
    expect(venster.querySelector("[data-wizard-teller]")).toHaveTextContent("2/4");
    expect(screen.getByRole("navigation", { name: "Stappen" })).toBeInTheDocument();
  });

  it("vervaagt de pagina erachter met de glasdeklaag", () => {
    render(<Venster />);
    const deklaag = document.querySelector("[data-wizard-deklaag]");
    expect(deklaag).toHaveClass("glas-deklaag", "bg-overlay/30", "fixed", "inset-0");
  });

  it("sluit met Escape en met de sluitknop, niet met een klik op de achtergrond", async () => {
    const gebruiker = userEvent.setup();
    const sluit = vi.fn();
    render(<Venster onSluiten={sluit} />);
    await gebruiker.keyboard("{Escape}");
    expect(sluit).toHaveBeenCalledTimes(1);
    await gebruiker.click(screen.getByRole("button", { name: "Sluiten" }));
    expect(sluit).toHaveBeenCalledTimes(2);
    const deklaag = document.querySelector("[data-wizard-deklaag]") as HTMLElement;
    await gebruiker.click(deklaag);
    expect(sluit).toHaveBeenCalledTimes(2);
  });

  it("sluit niet tijdens een handeling", async () => {
    const gebruiker = userEvent.setup();
    const sluit = vi.fn();
    render(<Venster onSluiten={sluit} bezig />);
    await gebruiker.keyboard("{Escape}");
    expect(sluit).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Sluiten" })).toBeDisabled();
  });

  it("houdt de focus in het venster en zet hem terug na sluiten", async () => {
    const gebruiker = userEvent.setup();
    function Pagina() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button onClick={() => setOpen(true)}>Openen</button>
          <button>Erachter</button>
          {open ? <Venster onSluiten={() => setOpen(false)} /> : null}
        </>
      );
    }
    render(<Pagina />);
    const opener = screen.getByRole("button", { name: "Openen" });
    await gebruiker.click(opener);
    const venster = screen.getByRole("dialog");
    expect(venster).toContainElement(document.activeElement as HTMLElement);
    for (let i = 0; i < 8; i += 1) {
      await gebruiker.tab();
      expect(venster).toContainElement(document.activeElement as HTMLElement);
    }
    // De pagina erachter is voor een schermlezer verborgen.
    expect(screen.queryByRole("button", { name: "Erachter" })).toBeNull();
    await gebruiker.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(opener).toHaveFocus();
  });

  it("legt de voet vast onderaan het venster zonder tweede rand", () => {
    render(<Venster />);
    const voet = document.querySelector("[data-wizard-voet]");
    expect(voet).toContainElement(screen.getByRole("button", { name: "Volgende" }));
    expect(voet?.firstElementChild).not.toHaveClass("border-t");
  });

  it("toont op een telefoon een compacte stapregel in plaats van de stapper", () => {
    render(<Venster />);
    const band = document.querySelector("[data-wizard-stapper]");
    expect(band).toHaveClass("max-sm:hidden");
    const regel = document.querySelector("[data-wizard-stapregel]");
    expect(regel).toHaveClass("sm:hidden");
    expect(regel).toHaveTextContent("Stap 2: Afschrijving");
    expect(regel).toHaveTextContent("Volgende: Controle");
  });

    it("blijft ingebed met weergave ingebed", () => {
    render(
      <Wizard stappen={["Een", "Twee"]} huidig={1} label="Stappen" weergave="ingebed" onAnnuleren={() => {}}>
        <p>Inhoud</p>
      </Wizard>,
    );
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: "Annuleren" })).toBeInTheDocument();
  });
});
