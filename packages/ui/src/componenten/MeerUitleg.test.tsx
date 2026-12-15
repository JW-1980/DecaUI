import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { MeerUitleg } from "./MeerUitleg";
import { Sectiekop } from "./Sectiekop";
import { controleerToegankelijkheid } from "../test/axe";

describe("MeerUitleg", () => {
  it("toont eerst alleen de korte zin en klapt de rest ter plaatse uit en weer in", async () => {
    const gebruiker = userEvent.setup();
    render(<MeerUitleg kort="Korte zin." meer="De lange uitleg." />);
    expect(screen.getByText("Korte zin.", { exact: false })).toBeInTheDocument();
    expect(screen.queryByText("De lange uitleg.")).toBeNull();
    const link = screen.getByRole("button", { name: "meer…" });
    expect(link).toHaveAttribute("aria-expanded", "false");
    await gebruiker.click(link);
    const minder = screen.getByRole("button", { name: "minder" });
    expect(minder).toHaveAttribute("aria-expanded", "true");
    const paneel = screen.getByText("De lange uitleg.");
    expect(minder.getAttribute("aria-controls")).toBe(paneel.id);
    await gebruiker.click(minder);
    expect(screen.queryByText("De lange uitleg.")).toBeNull();
  });

  it("is met het toetsenbord te bedienen en gebruikt eigen labels", async () => {
    const gebruiker = userEvent.setup();
    render(<MeerUitleg kort="Kort." meer="Lang." meerLabel="more" minderLabel="less" grootte="inleiding" />);
    await gebruiker.tab();
    expect(screen.getByRole("button", { name: "more" })).toHaveFocus();
    await gebruiker.keyboard("{Enter}");
    expect(screen.getByRole("button", { name: "less" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Lang.")).toBeInTheDocument();
  });

  it("geeft de link een aanraakdoel van minstens 44px via een pseudo-element, zonder de regelhoogte te wijzigen", async () => {
    const gebruiker = userEvent.setup();
    render(<MeerUitleg kort="Kort." meer="Lang." />);
    const link = screen.getByRole("button", { name: "meer…" });
    // Tailwind-klassen van het pseudo-element: 44px hoog en breed, gecentreerd rond de link.
    for (const klasse of ["before:absolute", "before:h-11", "before:min-w-11", "before:w-full", "before:content-['']"]) {
      expect(link.className).toContain(klasse);
    }
    // De regelhoogte blijft die van de omringende tekst: de minimummaten van de linkvariant staan uit.
    for (const klasse of ["max-sm:min-h-0!", "pointer-coarse:min-h-0!"]) expect(link.className).toContain(klasse);
    expect(link.className).not.toMatch(/(^|\s)(py-|p-|h-|leading-)/);
    await gebruiker.click(link);
    expect(screen.getByRole("button", { name: "minder" }).className).toContain("before:h-11");
  });

  it("kan open beginnen en heeft geen toegankelijkheidsfouten", async () => {
    const { container } = render(<MeerUitleg kort="Kort." meer="Lang." standaardOpen />);
    expect(screen.getByText("Lang.")).toBeInTheDocument();
    await controleerToegankelijkheid(container);
  });
});

describe("Sectiekop", () => {
  it("zet de titel in het gevraagde kopniveau en de acties ernaast", () => {
    render(<Sectiekop titel="Signaleringen" kopNiveau={3} acties={<button type="button">Vernieuwen</button>} id="kop-1" />);
    const kop = screen.getByRole("heading", { level: 3, name: "Signaleringen" });
    expect(kop).toHaveAttribute("id", "kop-1");
    expect(screen.getByRole("button", { name: "Vernieuwen" })).toBeInTheDocument();
    expect(kop.parentElement?.className).toContain("flex-wrap");
  });

  it("is standaard een h2 en toont zonder acties geen leeg rechterdeel", () => {
    const { container } = render(<Sectiekop titel="Overzicht" />);
    expect(screen.getByRole("heading", { level: 2, name: "Overzicht" })).toBeInTheDocument();
    expect(container.firstElementChild?.children).toHaveLength(1);
  });
});
