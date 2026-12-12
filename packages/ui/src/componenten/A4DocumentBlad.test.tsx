import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { A4DocumentBlad } from "./A4DocumentBlad";

describe("A4DocumentBlad", () => {
  it("rendert een article met data-a4-blad, A4-schermmaten en afdrukresets", () => {
    const { container } = render(
      <A4DocumentBlad margeMm={18} className="factuurdocument" data-testid="blad">
        <p>Inhoud</p>
      </A4DocumentBlad>,
    );

    const blad = container.querySelector("article[data-a4-blad]") as HTMLElement;
    expect(blad).not.toBeNull();
    expect(blad).toHaveAttribute("data-a4-blad", "");
    expect(blad).toHaveAttribute("data-testid", "blad");
    expect(blad).toHaveClass(
      "factuurdocument",
      "max-w-[210mm]",
      "min-h-[297mm]",
      "overflow-visible",
      "print:min-h-0",
      "print:max-w-none",
      "print:p-0",
      "print:m-0",
      "print:border-0",
      "print:shadow-none",
      "print:rounded-none",
      "print:overflow-visible",
    );
    expect(blad.style.padding).toBe("18mm");
  });

  it("laat min-h-[297mm] en max-w-[210mm] weg wanneer volledigBlad of beperkBreedte uit staat", () => {
    const { container } = render(
      <A4DocumentBlad volledigBlad={false} beperkBreedte={false}>
        <p>Compact</p>
      </A4DocumentBlad>,
    );

    const blad = container.querySelector("article[data-a4-blad]") as HTMLElement;
    expect(blad).not.toBeNull();
    expect(blad.className.split(/\s+/)).not.toContain("min-h-[297mm]");
    expect(blad.className.split(/\s+/)).not.toContain("max-w-[210mm]");
    expect(blad).toHaveClass("print:min-h-0", "print:max-w-none", "print:p-0");
    expect(blad.style.padding).toBe("");
  });
});
