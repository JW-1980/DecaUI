import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Kbd } from "./Kbd";

describe("Kbd (KBD-1)", () => {
  it("rendert een semantisch kbd-element met de toets", () => {
    render(<Kbd>Ctrl K</Kbd>);
    const el = screen.getByText("Ctrl K");
    expect(el.tagName).toBe("KBD");
    expect(el.className).toContain("border");
    expect(el.className).toContain("text-label-sm");
  });

  it("kent de grootte md en de variant tekst zonder rand", () => {
    render(
      <>
        <Kbd grootte="md">Esc</Kbd>
        <Kbd variant="tekst">Ctrl S</Kbd>
      </>,
    );
    expect(screen.getByText("Esc").className).toContain("text-body-sm");
    const tekst = screen.getByText("Ctrl S");
    expect(tekst.className).not.toContain("border");
    expect(tekst.className).toContain("text-on-surface-variant");
  });

  it("geeft aria-hidden en extra klassen door", () => {
    render(
      <Kbd aria-hidden="true" className="hidden sm:inline">
        ?
      </Kbd>,
    );
    const el = screen.getByText("?");
    expect(el).toHaveAttribute("aria-hidden", "true");
    expect(el.className).toContain("sm:inline");
  });
});
