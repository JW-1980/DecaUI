import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { WizardVenster } from "../index";

describe("WizardVenster", () => {
  it("is een modaal venster met de titel als naam; sluitknop en Escape roepen onSluiten aan", async () => {
    const onSluiten = vi.fn();
    render(
      <WizardVenster titel="Btw-aangifte" huidig={2} totaal={5} onSluiten={onSluiten}>
        <button type="button">Iets</button>
      </WizardVenster>,
    );
    const venster = screen.getByRole("dialog", { name: "Btw-aangifte" });
    expect(venster).toHaveAttribute("aria-modal", "true");
    expect(venster).toHaveTextContent("Stap 2 van 5");
    await userEvent.keyboard("{Escape}");
    expect(onSluiten).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole("button", { name: "Sluiten" }));
    expect(onSluiten).toHaveBeenCalledTimes(2);
  });

  it("zonder onSluiten: geen sluitknop en Escape laat het venster staan", async () => {
    render(
      <WizardVenster titel="Welkom">
        <button type="button">Volgende</button>
      </WizardVenster>,
    );
    expect(screen.queryByRole("button", { name: "Sluiten" })).toBeNull();
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("dialog", { name: "Welkom" })).toBeInTheDocument();
  });

  it("zet print-klassen op achtergrond, chrome, inhoud en venster zonder schermklassen te wijzigen", () => {
    render(
      <WizardVenster
        titel="Fiscale eenheid"
        huidig={2}
        totaal={3}
        stappen={["Soort", "Voorwaarden", "Overzicht"]}
        stapper={<div>Stapper</div>}
        voet={<button type="button">Afdrukken</button>}
        onSluiten={() => {}}
      >
        <p>Samenvatting</p>
      </WizardVenster>,
    );
    const venster = screen.getByRole("dialog", { name: "Fiscale eenheid" });
    expect(venster).toHaveClass("sm:max-h-[90vh]", "print:static", "print:max-h-none", "print:border-0", "print:translate-x-0", "print:translate-y-0");
    expect(document.querySelector("[data-wizard-deklaag]")).toHaveClass("print:hidden");
    expect(screen.getByRole("button", { name: "Sluiten" })).toHaveClass("print:hidden");
    expect(document.querySelector("[data-wizard-teller]")).toHaveClass("print:hidden");
    expect(document.querySelector("[data-wizard-accent]")).toHaveClass("print:hidden");
    expect(document.querySelector("[data-wizard-stapper]")).toHaveClass("print:hidden");
    expect(document.querySelector("[data-wizard-stapregel]")).toHaveClass("print:hidden");
    expect(document.querySelector("[data-wizard-voet]")).toHaveClass("print:hidden");
    expect(document.querySelector("[data-wizard-inhoud]")).toHaveClass("print:overflow-visible");
  });
});
