/*
 * PASSKEY-COMP-1 (F24 van docs/PASSKEY-AANMELDEN-FO.md): Scheidingslijn, uitgeschakelde Knop, rand van de
 * gevaarknop, uitgeschakeld Wachtwoordveld en de controlecode van VingerafdrukBlok.
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Invoerveld, Knop, Scheidingslijn, Vergelijkcode, vergelijkcodeGroepen, Wachtwoordveld } from "../index";

describe("Scheidingslijn", () => {
  it("is zonder tekst een horizontale separator zonder naam", () => {
    render(<Scheidingslijn />);
    const lijn = screen.getByRole("separator");
    expect(lijn).toHaveAttribute("aria-orientation", "horizontal");
    expect(lijn).not.toHaveAttribute("aria-label");
    expect(lijn.textContent).toBe("");
  });

  it("toont de tekst in het midden en gebruikt hem als naam", () => {
    render(<Scheidingslijn tekst="of" />);
    const lijn = screen.getByRole("separator", { name: "of" });
    expect(lijn).toHaveAttribute("aria-orientation", "horizontal");
    expect(lijn).toHaveTextContent("of");
  });

  it("is decoratief verborgen voor de schermlezer en geen separator", () => {
    const { container } = render(<Scheidingslijn tekst="of" decoratief />);
    expect(screen.queryByRole("separator")).toBeNull();
    const el = container.querySelector("[data-scheidingslijn]");
    expect(el).toHaveAttribute("aria-hidden", "true");
    expect(el).not.toHaveAttribute("aria-orientation");
  });

  it("behandelt een tekst van alleen spaties als geen tekst", () => {
    render(<Scheidingslijn tekst="   " />);
    expect(screen.getByRole("separator")).not.toHaveAttribute("aria-label");
  });
});

describe("Knop uitgeschakeld (alle hoofdvarianten)", () => {
  const varianten = ["primair", "secundair", "tekst", "gevaar"] as const;

  it.each(varianten)("%s: disabled, uitgeschakeld vlak en geen hover als hij uit staat", (variant) => {
    render(
      <Knop variant={variant} disabled>
        Actie
      </Knop>,
    );
    const knop = screen.getByRole("button", { name: "Actie" });
    expect(knop).toBeDisabled();
    for (const klasse of ["disabled:bg-disabled-vlak", "disabled:text-on-disabled", "disabled:border-transparent", "disabled:cursor-not-allowed"]) {
      expect(knop.className).toContain(klasse);
    }
    // Hover mag een uitgeschakelde knop niet verkleuren: alleen `enabled:hover:`.
    expect(knop.className).not.toMatch(/(^|\s)hover:/);
  });

  it.each(varianten)("%s: zonder disabled is de knop bruikbaar en niet disabled", (variant) => {
    render(<Knop variant={variant}>Actie</Knop>);
    expect(screen.getByRole("button", { name: "Actie" })).toBeEnabled();
  });

  it("bezig zet de knop ook uit, met dezelfde uitgeschakelde stand", () => {
    render(
      <Knop variant="secundair" bezig>
        Bewaren
      </Knop>,
    );
    const knop = screen.getByRole("button", { name: "Bewaren" });
    expect(knop).toBeDisabled();
    expect(knop).toHaveAttribute("aria-busy", "true");
  });
});

describe("Knop gevaar: rand", () => {
  it("heeft de rand in error (≥ 3:1), niet meer status-kritiek-rand", () => {
    render(<Knop variant="gevaar">Verwijderen</Knop>);
    const knop = screen.getByRole("button", { name: "Verwijderen" });
    expect(knop.className).toMatch(/(^|\s)border-error(\s|$)/);
    expect(knop.className).not.toContain("border-status-kritiek-rand");
  });
});

describe("Wachtwoordveld uitgeschakeld", () => {
  it("zet veld en Tonen uit, met de stand van Invoerveld", () => {
    render(<Wachtwoordveld label="Wachtwoord" soort="huidig" value="geheim" onWaarde={() => {}} disabled />);
    const veld = screen.getByLabelText("Wachtwoord");
    expect(veld).toBeDisabled();
    for (const klasse of ["disabled:bg-disabled-vlak", "disabled:text-on-disabled", "disabled:cursor-not-allowed"]) {
      expect(veld.className).toContain(klasse);
    }
    const tonen = screen.getByRole("button", { name: /Tonen/ });
    expect(tonen).toBeDisabled();
    expect(tonen.className).toContain("disabled:text-on-disabled");
  });

  it("zet bij een nieuw wachtwoord ook Sterk wachtwoord maken uit", () => {
    render(<Wachtwoordveld label="Nieuw wachtwoord" soort="nieuw" value="" onWaarde={() => {}} disabled />);
    expect(screen.getByRole("button", { name: /Sterk wachtwoord maken/ })).toBeDisabled();
  });

  it("laat veld en knoppen bruikbaar zonder disabled", () => {
    render(<Wachtwoordveld label="Nieuw wachtwoord" soort="nieuw" value="" onWaarde={() => {}} />);
    expect(screen.getByLabelText("Nieuw wachtwoord")).toBeEnabled();
    expect(screen.getByRole("button", { name: /Tonen/ })).toBeEnabled();
    expect(screen.getByRole("button", { name: /Sterk wachtwoord maken/ })).toBeEnabled();
  });
});

describe("Invoerveld uitgeschakeld (INVOER-STREEP, besluit operator 09-12-2026)", () => {
  it("krijgt een gestreepte rand, gelijk aan Wachtwoordveld", () => {
    render(<Invoerveld label="Naam" disabled />);
    expect(screen.getByLabelText("Naam").className).toContain("disabled:border-dashed");
  });

  it("de invoergroep met voorvoegsel toont de gestreepte rand op de groep", () => {
    render(<Invoerveld label="Bedrag" voorvoegsel="€" disabled />);
    const groep = screen.getByLabelText("Bedrag").parentElement;
    expect(groep?.className).toContain("has-[input:disabled]:border-dashed");
  });
});

describe("Controlecode met het bestaande Vergelijkcode (F24 punt 5, geen componentwijziging)", () => {
  it("toont 6W58-LQ43 met groepGrootte 4 als twee groepen", () => {
    expect(vergelijkcodeGroepen("6W58-LQ43", 4)).toEqual(["6W58", "LQ43"]);
    render(<Vergelijkcode code="6W58-LQ43" groepGrootte={4} label="Controlecode" />);
    const blok = screen.getByRole("group", { name: "Controlecode" });
    const groepen = [...blok.querySelectorAll("[data-groep]")].map((g) => g.textContent);
    expect(groepen).toEqual(["6W58", "LQ43"]);
    expect(blok).toHaveTextContent("6W58 LQ43");
  });

  it("maakt met de standaard groepGrootte 5 geen twee groepen van vier", () => {
    expect(vergelijkcodeGroepen("6W58-LQ43")).toEqual(["6W58L", "Q43"]);
  });
});
