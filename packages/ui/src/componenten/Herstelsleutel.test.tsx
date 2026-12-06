import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HerstelsleutelBlok, herstelsleutelGroepen } from "../index";

const SLEUTEL = "7K3M-Q9XT-2BR4-HW8P-C6ZD-1NF5-V0GE-J7SA-4TQ9";

describe("herstelsleutelGroepen", () => {
  it("maakt negen groepen van vier in hoofdletters en negeert streepjes en spaties", () => {
    expect(herstelsleutelGroepen(SLEUTEL)).toEqual(["7K3M", "Q9XT", "2BR4", "HW8P", "C6ZD", "1NF5", "V0GE", "J7SA", "4TQ9"]);
    expect(herstelsleutelGroepen("7k3m q9xt")).toEqual(["7K3M", "Q9XT"]);
  });
});

describe("HerstelsleutelBlok", () => {
  it("nummert de acht groepen en markeert alleen de laatste als controlegroep", () => {
    render(<HerstelsleutelBlok waarde={SLEUTEL} label="Herstelsleutel" />);
    const blok = screen.getByRole("group", { name: "Herstelsleutel" });
    const groepen = within(blok).getAllByText(/^[0-9A-Z]{4}$/);
    expect(groepen.map((g) => g.textContent)).toEqual(["7K3M", "Q9XT", "2BR4", "HW8P", "C6ZD", "1NF5", "V0GE", "J7SA", "4TQ9"]);
    expect(within(blok).getByText("groep 1")).toBeInTheDocument();
    expect(within(blok).getByText("groep 8")).toBeInTheDocument();
    expect(within(blok).queryByText("groep 9")).toBeNull();
    const controle = within(blok).getByText("controle").parentElement;
    expect(controle).toHaveAttribute("data-controle");
    expect(controle).toHaveTextContent("4TQ9");
    expect(blok.querySelectorAll("[data-controle]")).toHaveLength(1);
    for (const g of groepen) expect(g).toHaveClass("font-mono", "select-all");
  });

  it("gebruikt de meegegeven woorden", () => {
    render(<HerstelsleutelBlok waarde="AAAA-BBBB" label="Kort" groepWoord="deel" controleWoord="check" />);
    expect(screen.getByText("deel 1")).toBeInTheDocument();
    expect(screen.getByText("check")).toBeInTheDocument();
  });
});
