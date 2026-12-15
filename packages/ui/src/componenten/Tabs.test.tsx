import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Tabs } from "./Tabs";

afterEach(cleanup);

describe("Tabs foutAantal badge", () => {
  it("toont een foutbadge en vult de toegankelijke naam aan wanneer foutAantal groter dan 0 is", () => {
    render(
      <Tabs
        label="Documenten"
        actief="factuur"
        onWijzig={vi.fn()}
        tabs={[
          { id: "factuur", label: "Factuur", foutAantal: 1, inhoud: <p>Factuur</p> },
          { id: "brief", label: "Brief", foutAantal: 3, inhoud: <p>Brief</p> },
          { id: "loonstrook", label: "Loonstrook", foutAantal: 0, inhoud: <p>Loonstrook</p> },
          { id: "pakbon", label: "Pakbon", inhoud: <p>Pakbon</p> },
        ]}
      />,
    );

    const factuurTab = screen.getByRole("tab", { name: "Factuur, 1 fout" });
    expect(factuurTab.querySelector("[data-tab-foutbadge]")).toHaveTextContent("1");

    const briefTab = screen.getByRole("tab", { name: "Brief, 3 fouten" });
    expect(briefTab.querySelector("[data-tab-foutbadge]")).toHaveTextContent("3");

    const loonstrookTab = screen.getByRole("tab", { name: "Loonstrook" });
    expect(loonstrookTab.querySelector("[data-tab-foutbadge]")).toBeNull();

    const pakbonTab = screen.getByRole("tab", { name: "Pakbon" });
    expect(pakbonTab.querySelector("[data-tab-foutbadge]")).toBeNull();
  });

  it("toont de foutbadge ook in de kaarten-variant", () => {
    render(
      <Tabs
        label="Documenten"
        variant="kaarten"
        actief="factuur"
        onWijzig={vi.fn()}
        tabs={[
          { id: "factuur", label: "Factuur", status: "Actief", foutAantal: 2, inhoud: <p>Factuur</p> },
        ]}
      />,
    );

    const tab = screen.getByRole("tab", { name: /Factuur.*2 fouten/ });
    expect(tab.querySelector("[data-tab-foutbadge]")).toHaveTextContent("2");
  });
});

describe("Tabs afdrukgedrag", () => {
  it.each(["onderstreept", "pil", "kaarten"] as const)(
    "verbergt de tablijst standaard op afdruk en heft bovenmarge van het paneel op bij variant '%s'",
    (variant) => {
      render(
        <Tabs
          label="Rapportonderdelen"
          variant={variant}
          actief="overzicht"
          onWijzig={vi.fn()}
          tabs={[
            { id: "overzicht", label: "Overzicht", foutAantal: 2, inhoud: <p>Inhoud</p> },
            { id: "details", label: "Details", inhoud: <p>Details</p> },
          ]}
        />,
      );

      const tablist = screen.getByRole("tablist", { name: "Rapportonderdelen" });
      expect(tablist).toHaveClass("print:hidden");
      expect(tablist.querySelector("[data-tab-foutbadge]")).toHaveTextContent("2");

      const tabpanel = screen.getByRole("tabpanel");
      expect(tabpanel).toHaveClass("mt-4", "print:mt-0");
      expect(tabpanel).not.toHaveClass("print:hidden");
    },
  );

  it("laat de tablijst op afdruk staan en behoudt mt-4 wanneer toonBijAfdruk waar is", () => {
    render(
      <Tabs
        label="Rapportonderdelen"
        actief="overzicht"
        onWijzig={vi.fn()}
        toonBijAfdruk
        tabs={[
          { id: "overzicht", label: "Overzicht", inhoud: <p>Inhoud</p> },
          { id: "details", label: "Details", inhoud: <p>Details</p> },
        ]}
      />,
    );

    const tablist = screen.getByRole("tablist", { name: "Rapportonderdelen" });
    expect(tablist).not.toHaveClass("print:hidden");

    const tabpanel = screen.getByRole("tabpanel");
    expect(tabpanel).toHaveClass("mt-4");
    expect(tabpanel).not.toHaveClass("print:mt-0");
  });

  it("ondersteunt alleenLijst met standaard print:hidden en opt-in toonBijAfdruk", () => {
    const { rerender } = render(
      <Tabs
        label="Secties"
        actief="een"
        onWijzig={vi.fn()}
        alleenLijst
        tabs={[{ id: "een", label: "Een" }]}
      />,
    );

    expect(screen.getByRole("tablist", { name: "Secties" })).toHaveClass("print:hidden");
    expect(screen.queryByRole("tabpanel")).toBeNull();

    rerender(
      <Tabs
        label="Secties"
        actief="een"
        onWijzig={vi.fn()}
        alleenLijst
        toonBijAfdruk
        tabs={[{ id: "een", label: "Een" }]}
      />,
    );

    expect(screen.getByRole("tablist", { name: "Secties" })).not.toHaveClass("print:hidden");
  });
});

