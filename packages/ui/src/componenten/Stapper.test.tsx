import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Stapper } from "./Stapper";

describe("Stapper", () => {
  it("markeert de actieve stap en houdt een nog niet bezochte stap gesloten", () => {
    const onKies = vi.fn();
    render(
      <Stapper
        stappen={["Een", "Twee", "Drie"]}
        huidig={2}
        label="Stappen"
        onKies={onKies}
      />,
    );

    expect(screen.getByRole("navigation", { name: "Stappen" })).toBeInTheDocument();
    const huidigeKnop = screen.getByRole("button", { name: "Twee (huidige stap)" });
    expect(huidigeKnop).toHaveAttribute("aria-current", "step");
    expect(huidigeKnop).not.toHaveAttribute("aria-label");
    const toekomst = screen.getByRole("button", { name: "Drie (nog niet afgerond)" });
    expect(toekomst).toBeDisabled();
    fireEvent.click(toekomst);
    expect(onKies).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Een (afgerond)" }));
    expect(onKies).toHaveBeenCalledWith(1);
  });

  it("noemt de actieve stap niet afgerond, ook niet als hij in de afgeronde lijst staat", () => {
    render(
      <Stapper
        stappen={["Een", "Twee", "Drie"]}
        huidig={2}
        label="Stappen"
        afgerond={[1, 2]}
      />,
    );

    expect(screen.getByText("(huidige stap)")).toHaveClass("sr-only");
    expect(screen.queryByText("(afgerond)")).toHaveTextContent("(afgerond)");
    expect(screen.getByText("Een")).toBeInTheDocument();
  });

  it("toont een afgeronde stap met een vinkje en het woord Afgerond voor een schermlezer", () => {
    render(
      <Stapper
        stappen={["Een", "Twee", "Drie"]}
        huidig={2}
        label="Stappen"
        afgerond={[1]}
      />,
    );

    expect(screen.getByText("(afgerond)")).toHaveClass("sr-only");
    expect(screen.getByText("Een")).toBeInTheDocument();
  });

  it("geeft een afgeronde stap in de kaartvariant een dekkende achtergrond, zodat de verbindingslijn er niet doorheen schijnt", () => {
    render(
      <Stapper
        variatie="cards"
        stappen={["Een", "Twee", "Drie"]}
        huidig={3}
        label="Stappen"
        afgerond={[1, 2]}
      />,
    );

    for (const naam of ["Een", "Twee"]) {
      const kaart = screen.getByText(naam).closest("span[class*='bg-status-succes-vlak'], button");
      expect(kaart).not.toBeNull();
      const klassen = (kaart as HTMLElement).className;
      expect(klassen).toContain("bg-status-succes-vlak");
      // Een achtergrond met dekking (`/60`) laat de lijn erdoor zien.
      expect(klassen).not.toMatch(/bg-status-succes-vlak\/\d+/);
    }
  });
});
