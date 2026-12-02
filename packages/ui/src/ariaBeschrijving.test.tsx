import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Codeveld } from "./componenten/Codeveld";
import { Tekstvak } from "./componenten/Invoer";

function ids(el: HTMLElement): string[] {
  return (el.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean);
}

describe("doorgegeven aria-describedby (C3)", () => {
  it("Tekstvak voegt een eigen beschrijving samen met hint en foutmelding", () => {
    render(
      <>
        <p id="extra">Extra uitleg</p>
        <Tekstvak label="Notitie" hulptekst="Hoogstens 200 tekens" fout="Vul een notitie in" aria-describedby="extra" />
      </>,
    );
    const lijst = ids(screen.getByLabelText("Notitie"));
    expect(lijst).toContain("extra");
    expect(lijst.some((id) => document.getElementById(id)?.textContent === "Hoogstens 200 tekens")).toBe(true);
    expect(lijst.some((id) => document.getElementById(id)?.textContent?.includes("Vul een notitie in"))).toBe(true);
  });

  it("Codeveld voegt een eigen beschrijving samen met hint en foutmelding", () => {
    render(
      <>
        <p id="extra">Extra uitleg</p>
        <Codeveld label="Code" value="" onWaarde={() => {}} hulptekst="Zes cijfers" fout="Code klopt niet" aria-describedby="extra" />
      </>,
    );
    const lijst = ids(screen.getByLabelText("Code"));
    expect(lijst).toContain("extra");
    expect(lijst.some((id) => document.getElementById(id)?.textContent === "Zes cijfers")).toBe(true);
    expect(lijst.some((id) => document.getElementById(id)?.textContent?.includes("Code klopt niet"))).toBe(true);
  });

  it("zonder doorgegeven waarde en zonder hint geen aria-describedby", () => {
    render(<Codeveld label="Code" value="" onWaarde={() => {}} />);
    expect(screen.getByLabelText("Code").hasAttribute("aria-describedby")).toBe(false);
  });
});
