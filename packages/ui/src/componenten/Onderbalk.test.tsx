import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Onderbalk, type OnderbalkBestemming } from "./Onderbalk";

const vijf = (actief = "dashboard"): OnderbalkBestemming[] => [
  { sleutel: "dashboard", label: "Overzicht", icoon: <svg />, href: "#/dashboard", actief: actief === "dashboard" },
  { sleutel: "scans", label: "Scannen", icoon: <svg />, href: "#/inkoop/scans", actief: actief === "scans" },
  { sleutel: "assistent", label: "Code", icoon: <svg />, href: "#/assistent", nadruk: true, actief: actief === "assistent" },
  { sleutel: "hub", label: "Hub", icoon: <svg />, href: "#/gemeenschap/berichten" },
  { sleutel: "meer", label: "Meer", icoon: <svg />, onKies: vi.fn(), uitgeklapt: false, bestuurt: "menu" },
];

describe("Onderbalk", () => {
  it("is een benoemd navigatiegebied met vijf bestemmingen en markeert alleen het huidige scherm", () => {
    render(<Onderbalk label="Snelle navigatie" bestemmingen={vijf("scans")} />);
    const nav = screen.getByRole("navigation", { name: "Snelle navigatie" });
    expect(nav.querySelectorAll("li")).toHaveLength(5);
    expect(screen.getByRole("link", { name: "Scannen" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Overzicht" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "Code" })).toHaveAttribute("href", "#/assistent");
    expect(screen.getByRole("link", { name: "Code" })).toHaveAttribute("data-nadruk");
  });

  it("geeft Meer als knop met aria-expanded en aria-controls en roept onKies aan (ook met het toetsenbord)", () => {
    const b = vijf();
    render(<Onderbalk label="Snelle navigatie" bestemmingen={b} />);
    const meer = screen.getByRole("button", { name: "Meer" });
    expect(meer).toHaveAttribute("aria-expanded", "false");
    expect(meer).toHaveAttribute("aria-controls", "menu");
    meer.focus();
    expect(meer).toHaveFocus();
    fireEvent.click(meer);
    expect(b[4]!.onKies).toHaveBeenCalledTimes(1);
  });

  it("heeft aanraakdoelen van minstens 44 px en ruimte voor de veilige zone", () => {
    render(<Onderbalk label="Snelle navigatie" bestemmingen={vijf()} />);
    for (const el of [...screen.getAllByRole("link"), screen.getByRole("button")]) {
      expect(el.className).toMatch(/min-h-11/);
      expect(el.className).toMatch(/min-w-11/);
    }
    expect(screen.getByRole("navigation").className).toMatch(/safe-area-inset-bottom/);
  });

  it("weigert meer dan vijf bestemmingen en toont niets zonder bestemmingen", () => {
    const zes = [...vijf(), { sleutel: "x", label: "X", icoon: <svg />, href: "#/x" }];
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Onderbalk label="n" bestemmingen={zes} />)).toThrow(/hoogstens 5/);
    const { container } = render(<Onderbalk label="n" bestemmingen={[]} />);
    expect(container.querySelector("nav")).toBeNull();
  });

  it("houdt een lege plaats zodat Code in het midden blijft, en vult met Meer open alleen Meer", () => {
    const b: (OnderbalkBestemming | null)[] = vijf("assistent");
    b[3] = null;
    const meer = b[4]!;
    b[4] = { ...meer, uitgeklapt: true };
    const { container } = render(<Onderbalk label="n" bestemmingen={b} />);
    const items = container.querySelectorAll("li");
    expect(items).toHaveLength(5);
    expect(items[3]).toHaveAttribute("data-onderbalk-leeg");
    expect(items[3]).toHaveAttribute("aria-hidden", "true");
    expect(items[2]!.querySelector("a")).toHaveAttribute("href", "#/assistent");
    // Review N1: met Meer open is alleen Meer gevuld; Code houdt aria-current maar staat in rust.
    expect(items[2]!.querySelector("[data-gevuld]")).toBeNull();
    expect(items[2]!.querySelector("a")).toHaveAttribute("aria-current", "page");
    expect(items[4]!.querySelector("[data-gevuld]")).not.toBeNull();
    expect(items[0]!.querySelector("[data-gevuld]")).toBeNull();
  });

  it("toont niets als alle plaatsen leeg zijn", () => {
    const { container } = render(<Onderbalk label="n" bestemmingen={[null, null]} />);
    expect(container.querySelector("nav")).toBeNull();
  });

  it("vult het huidige scherm als er geen paneel open is", () => {
    const { container } = render(<Onderbalk label="n" bestemmingen={vijf("dashboard")} />);
    const items = container.querySelectorAll("li");
    expect(items[0]!.querySelector("[data-gevuld]")).not.toBeNull();
    expect(items[4]!.querySelector("[data-gevuld]")).toBeNull();
  });
});
