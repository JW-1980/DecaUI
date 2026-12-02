import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { HulpKnop } from "./HulpKnop";
import { Invoerveld, Keuzelijst } from "./Invoer";
import { Keuzerondjegroep } from "./Keuzevelden";
import { Selectievakje } from "./Selectievakje";
import { VeldUitlegKnop } from "./VeldUitleg";

describe("VeldUitleg (HULP-3)", () => {
  it("toont de korte uitleg na een klik en opent met 'Meer uitleg' de lange uitleg", async () => {
    const gebruiker = userEvent.setup();
    const meer = vi.fn();
    render(<VeldUitlegKnop label="Factuurdatum" uitleg={{ kort: "De datum op de factuur.", onMeer: meer, anker: "verkoop/facturen.factuurdatum" }} />);
    const knop = screen.getByRole("button", { name: "Uitleg over Factuurdatum" });
    expect(knop).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("De datum op de factuur.")).toBeNull();

    await gebruiker.click(knop);
    expect(knop).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("De datum op de factuur.")).toBeInTheDocument();
    expect(document.querySelector('[data-hulpanker="verkoop/facturen.factuurdatum"]')).not.toBeNull();

    await gebruiker.click(screen.getByRole("button", { name: "Meer uitleg" }));
    expect(meer).toHaveBeenCalledTimes(1);
    // Na doorklikken sluit de korte uitleg; de lange staat in het paneel.
    expect(screen.queryByText("De datum op de factuur.")).toBeNull();
  });

  it("zet de knoppen zelf vlak, ook zonder Tailwind-preflight (mobiele app)", async () => {
    const gebruiker = userEvent.setup();
    render(<VeldUitlegKnop label="Factuurdatum" uitleg={{ kort: "De datum op de factuur.", onMeer: vi.fn() }} />);
    const knop = screen.getByRole("button", { name: /Factuurdatum/ });
    for (const klasse of ["border-0", "bg-transparent", "p-0"]) expect(knop).toHaveClass(klasse);
    await gebruiker.click(knop);
    const meer = screen.getByRole("button", { name: "Meer uitleg" });
    for (const klasse of ["border-0", "bg-transparent"]) expect(meer).toHaveClass(klasse);
  });

  it("sluit met Escape en zet de focus terug op het icoon", async () => {
    const gebruiker = userEvent.setup();
    render(<VeldUitlegKnop label="Btw-code" uitleg={{ kort: "Het tarief van de regel." }} />);
    const knop = screen.getByRole("button", { name: "Uitleg over Btw-code" });
    await gebruiker.click(knop);
    expect(screen.getByText("Het tarief van de regel.")).toBeInTheDocument();
    // Zonder onMeer is er geen doorklikknop.
    expect(screen.queryByRole("button", { name: "Meer uitleg" })).toBeNull();
    await gebruiker.keyboard("{Escape}");
    expect(screen.queryByText("Het tarief van de regel.")).toBeNull();
    expect(knop).toHaveFocus();
  });

  it("sluit bij een klik buiten de uitleg", async () => {
    const gebruiker = userEvent.setup();
    render(
      <>
        <p>Buiten</p>
        <VeldUitlegKnop label="Aantal" uitleg={{ kort: "Het aantal eenheden." }} />
      </>,
    );
    await gebruiker.click(screen.getByRole("button", { name: "Uitleg over Aantal" }));
    await gebruiker.click(screen.getByText("Buiten"));
    expect(screen.queryByText("Het aantal eenheden.")).toBeNull();
  });

  it("zet het icoon naast het label van de standaardvelden zonder het label of de koppeling te breken", () => {
    render(
      <>
        <Invoerveld label="Omschrijving" uitleg={{ kort: "Wat u levert." }} />
        <Keuzelijst label="Soort" opties={[{ waarde: "a", label: "A" }]} uitleg={{ kort: "De soort." }} />
        <Keuzelijst label="Rekening" zoekbaar opties={[{ waarde: "a", label: "A" }]} uitleg={{ kort: "De rekening." }} />
        <Selectievakje label="Klant" uitleg={{ kort: "Factureren aan deze relatie." }} />
        <Keuzerondjegroep label="Richting" opties={[{ waarde: "bij", label: "Bij" }]} waarde={null} onWijzig={() => {}} uitleg={{ kort: "Bij of af." }} />
      </>,
    );
    expect(screen.getByLabelText("Omschrijving")).toBeInTheDocument();
    expect(screen.getByLabelText("Soort")).toBeInTheDocument();
    for (const naam of ["Omschrijving", "Soort", "Rekening", "Klant", "Richting"]) {
      expect(screen.getByRole("button", { name: `Uitleg over ${naam}` })).toBeInTheDocument();
    }
  });

  it("houdt de groepsnaam van een Keuzerondjegroep schoon: de uitlegknop staat buiten de legend", () => {
    render(
      <Keuzerondjegroep
        label="Richting"
        opties={[
          { waarde: "bij", label: "Bij" },
          { waarde: "af", label: "Af" },
        ]}
        waarde={null}
        onWijzig={() => {}}
        uitleg={{ kort: "Bij of af." }}
      />,
    );
    const groep = screen.getByRole("group", { name: "Richting" });
    // De naam is precies het label, zonder "Uitleg over Richting".
    expect(groep).toHaveAccessibleName("Richting");
    expect(groep.querySelector("legend")?.textContent).toBe("Richting");
    expect(groep.querySelector("legend button")).toBeNull();
    // De knop heeft zijn eigen naam en ligt niet in de naam van de rondjes.
    expect(screen.getByRole("button", { name: "Uitleg over Richting" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Bij" })).toHaveAccessibleName("Bij");
    // Het zichtbare label staat er één keer voor ogen (de legend is dan alleen voor hulpmiddelen).
    expect(screen.getAllByText("Richting")).toHaveLength(2);
  });

  it("laat de uitleg bruikbaar bij een uitgeschakelde Keuzerondjegroep", async () => {
    const gebruiker = userEvent.setup();
    render(
      <Keuzerondjegroep label="Soort" opties={[{ waarde: "a", label: "A" }]} waarde="a" onWijzig={() => {}} disabled uitleg={{ kort: "De soort aangifte." }} />,
    );
    expect(screen.getByRole("radio", { name: "A" })).toBeDisabled();
    const knop = screen.getByRole("button", { name: "Uitleg over Soort" });
    expect(knop).toBeEnabled();
    await gebruiker.click(knop);
    expect(screen.getByText("De soort aangifte.")).toBeInTheDocument();
  });

  it("houdt de groepsnaam ook zonder uitleg gelijk aan het label", () => {
    render(<Keuzerondjegroep label="Periode" opties={[{ waarde: "m", label: "Maand" }]} waarde={null} onWijzig={() => {}} />);
    expect(screen.getByRole("group", { name: "Periode" })).toHaveAccessibleName("Periode");
    expect(screen.getAllByText("Periode")).toHaveLength(1);
  });

  it("toont zonder uitleg geen icoon", () => {
    render(<Invoerveld label="Naam" />);
    expect(screen.queryByRole("button", { name: /Uitleg over/ })).toBeNull();
  });
});

describe("HulpKnop gestuurd (HULP-3, HULP-8)", () => {
  function Gestuurd() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          Van buiten openen
        </button>
        <HulpKnop titel="Facturen" kort="Kort." uitgebreid={["Eerste.", "Tweede."]} open={open} onOpenChange={setOpen} beginBijAlinea={open ? 2 : undefined} />
      </>
    );
  }

  it("opent van buitenaf bij de gevraagde alinea en sluit via de eigen sluitknop", async () => {
    const gebruiker = userEvent.setup();
    render(<Gestuurd />);
    expect(screen.queryByRole("dialog")).toBeNull();
    await gebruiker.click(screen.getByRole("button", { name: "Van buiten openen" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Tweede.")).toBeInTheDocument();
    const [sluit] = screen.getAllByRole("button", { name: "Uitleg sluiten" });
    if (!sluit) throw new Error("Geen sluitknop gevonden");
    await gebruiker.click(sluit);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
