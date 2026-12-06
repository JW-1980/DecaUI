import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Uitklapper } from "./Uitklapper";
import { controleerToegankelijkheid } from "../test/axe";

describe("Uitklapper", () => {
  it("is ongecontroleerd standaard dicht en klapt open met aria-expanded en aria-controls", async () => {
    const gebruiker = userEvent.setup();
    const bij = vi.fn();
    render(
      <Uitklapper titel="Toelichting" onOpenChange={bij}>
        <p>Inhoud</p>
      </Uitklapper>,
    );
    const kop = screen.getByRole("button", { name: "Toelichting" });
    expect(kop).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Inhoud")).toBeNull();
    await gebruiker.click(kop);
    expect(kop).toHaveAttribute("aria-expanded", "true");
    const paneel = screen.getByText("Inhoud").parentElement as HTMLElement;
    expect(kop.getAttribute("aria-controls")).toBe(paneel.id);
    expect(bij).toHaveBeenLastCalledWith(true);
    await gebruiker.click(kop);
    expect(screen.queryByText("Inhoud")).toBeNull();
    expect(bij).toHaveBeenLastCalledWith(false);
  });

  it("volgt gecontroleerd alleen de prop open", async () => {
    const gebruiker = userEvent.setup();
    const bij = vi.fn();
    render(
      <Uitklapper titel="Vast" open={false} onOpenChange={bij}>
        <p>Inhoud</p>
      </Uitklapper>,
    );
    await gebruiker.click(screen.getByRole("button", { name: "Vast" }));
    expect(bij).toHaveBeenCalledWith(true);
    // De ouder heeft open niet veranderd: het paneel blijft dicht.
    expect(screen.queryByText("Inhoud")).toBeNull();
  });

  it("werkt gecontroleerd samen met de ouder", async () => {
    const gebruiker = userEvent.setup();
    function Ouder() {
      const [open, setOpen] = useState(true);
      return (
        <>
          <Uitklapper titel="Gedeeld" open={open} onOpenChange={setOpen}>
            <p>Inhoud</p>
          </Uitklapper>
          <span data-testid="stand">{open ? "open" : "dicht"}</span>
        </>
      );
    }
    render(<Ouder />);
    expect(screen.getByText("Inhoud")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Gedeeld" }));
    expect(screen.getByTestId("stand")).toHaveTextContent("dicht");
    expect(screen.queryByText("Inhoud")).toBeNull();
  });

  it("staat als kaart in een kop met telling en heeft geen toegankelijkheidsfouten", async () => {
    const { container } = render(
      <Uitklapper titel="Dubbele facturen" meta="3 treffers" alsKaart kopNiveau={3} standaardOpen>
        <p>Inhoud</p>
      </Uitklapper>,
    );
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Dubbele facturen");
    expect(screen.getByText("3 treffers")).toBeInTheDocument();
    expect(screen.getByText("Inhoud")).toBeInTheDocument();
    await controleerToegankelijkheid(container);
  });
});
