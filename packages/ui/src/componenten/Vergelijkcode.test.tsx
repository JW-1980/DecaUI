import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Vergelijkcode, vergelijkcodeGroepen } from "./Vergelijkcode";
import { controleerToegankelijkheid } from "../test/axe";

function moet<T>(waarde: T | null | undefined): T {
  if (waarde === null || waarde === undefined) throw new Error("Verwacht een waarde");
  return waarde;
}

const CODE = "482019375610482665192703485197306427185856093147209836520471";

describe("vergelijkcodeGroepen", () => {
  it("maakt van 60 cijfers 12 groepen van 5", () => {
    const groepen = vergelijkcodeGroepen(CODE, 5);
    expect(CODE).toHaveLength(60);
    expect(groepen).toHaveLength(12);
    expect(groepen.every((g) => g.length === 5)).toBe(true);
    expect(groepen.join("")).toBe(CODE);
  });

  it("negeert spaties en streepjes en houdt een korte laatste groep", () => {
    expect(vergelijkcodeGroepen("123-456 78", 4)).toEqual(["1234", "5678"]);
    expect(vergelijkcodeGroepen("1234567", 3)).toEqual(["123", "456", "7"]);
  });

  it("valt bij een onzinnige groepsgrootte terug op een geldige in plaats van te blijven hangen", () => {
    expect(vergelijkcodeGroepen("123", 0)).toEqual(["1", "2", "3"]);
    expect(vergelijkcodeGroepen("123", Number.NaN)).toEqual(["123"]);
    expect(vergelijkcodeGroepen("", 5)).toEqual([]);
  });
});

describe("Vergelijkcode", () => {
  it("is voor een schermlezer één tekst met de groepen gescheiden door spaties, onder de naam van het label", () => {
    render(<Vergelijkcode code={CODE} label="Code van het andere apparaat" />);
    const groep = screen.getByRole("group", { name: "Code van het andere apparaat" });
    const verwacht = vergelijkcodeGroepen(CODE, 5).join(" ");
    expect(groep.querySelector(".sr-only")?.textContent).toBe(verwacht);
    // Het raster zelf staat niet in de leesboom, anders las de lezer elke groep dubbel voor.
    expect(groep.querySelector("ol")).toHaveAttribute("aria-hidden", "true");
  });

  it("toont 12 groepen in een raster van twee kolommen (smal) en vier (breed) met tabelcijfers", () => {
    const { container } = render(<Vergelijkcode code={CODE} label="Code" />);
    expect(container.querySelectorAll("[data-groep]")).toHaveLength(12);
    const raster = moet(container.querySelector("ol"));
    expect(raster.className).toMatch(/grid-cols-2/);
    expect(raster.className).toMatch(/sm:grid-cols-4/);
    expect(moet(container.querySelector("[data-groep]")).className).toMatch(/tabular-nums/);
    expect(moet(container.querySelector("[data-groep]")).className).not.toMatch(/font-mono/);
  });

  it("volgt de groepsgrootte", () => {
    const { container } = render(<Vergelijkcode code="12345678" groepGrootte={4} label="Code" />);
    expect([...container.querySelectorAll("[data-groep]")].map((g) => g.textContent)).toEqual(["1234", "5678"]);
  });

  it("toont een korte code van twee groepen groot en naast elkaar (G55)", () => {
    const { container } = render(<Vergelijkcode code="6W58-LQ43" groepGrootte={4} label="Controlecode" />);
    const raster = moet(container.querySelector("ol"));
    expect(raster).toHaveAttribute("data-kort");
    expect(raster.className).toMatch(/(^|\s)grid-cols-2(\s|$)/);
    expect(raster.className).not.toMatch(/sm:grid-cols-4/);
    const groepen = [...container.querySelectorAll("[data-groep]")];
    expect(groepen.map((g) => g.textContent)).toEqual(["6W58", "LQ43"]);
    for (const g of groepen) {
      expect(g.className).toMatch(/text-headline-lg/);
      expect(g.className).not.toMatch(/text-headline-md|cqw/);
    }
  });

  it("houdt 12 groepen bij het bestaande raster en formaat (negatief geval G55)", () => {
    const { container } = render(<Vergelijkcode code={CODE} label="Code" />);
    const raster = moet(container.querySelector("ol"));
    expect(raster).not.toHaveAttribute("data-kort");
    expect(moet(container.querySelector("[data-groep]")).className).toMatch(/text-headline-md/);
    expect(moet(container.querySelector("[data-groep]")).className).not.toMatch(/text-headline-lg/);
  });

  it("is toegankelijk", async () => {
    const { container } = render(<Vergelijkcode code={CODE} label="Code van het andere apparaat" />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});
