import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LaadSkelet } from "./LaadSkelet";
import { Laden } from "./Toestanden";

// COMPONENT-LADEN-1 (08-12-2026): `aria-busy` hoort op de container die laadt, niet op de live-regio.
describe("Laden", () => {
  it("kondigt het label aan in een status zonder aria-busy", () => {
    render(
      <Laden label="Back-ups worden geladen">
        <div data-testid="skelet" />
      </Laden>,
    );
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Back-ups worden geladen");
    expect(status).toHaveAttribute("aria-live", "polite");
    expect(status).not.toHaveAttribute("aria-busy");
    expect(status.closest("[aria-busy]")).toBeNull();
    expect(screen.getByTestId("skelet")).toBeInTheDocument();
    expect(status).not.toContainElement(screen.getByTestId("skelet"));
  });

  it("laat de container die laadt aria-busy dragen", () => {
    render(
      <section aria-busy="true" aria-label="Kaart">
        <Laden label="Laden…" />
      </section>,
    );
    expect(screen.getByRole("region", { name: "Kaart" })).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).not.toHaveAttribute("aria-busy");
  });

  it("LaadSkelet zet evenmin aria-busy en houdt de minimale hoogte", () => {
    const { container } = render(<LaadSkelet regels={2} minHoogte={120} label="Even geduld" />);
    expect(screen.getByRole("status")).toHaveTextContent("Even geduld");
    expect(container.querySelector("[aria-busy]")).toBeNull();
    expect((container.firstElementChild as HTMLElement).style.minHeight).toBe("120px");
  });
});
