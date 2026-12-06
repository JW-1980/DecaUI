import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Documentviewer, Gegevenslijst, Knop } from "../index";
import { controleerToegankelijkheid } from "../test/axe";

describe("Gegevenslijst", () => {
  it("bouwt een echte dl met dt en dd per regel, met status en actie", async () => {
    const klik = vi.fn();
    const { container } = render(
      <Gegevenslijst
        label="Wat de app las"
        items={[
          { sleutel: "totaal", term: "Totaal", waarde: "€ 12,10", bedrag: true, status: { toon: "succes", tekst: "Letterlijk gevonden" } },
          { sleutel: "datum", term: "Factuurdatum", status: { toon: "aandacht", tekst: "Hulp nodig" } },
          { sleutel: "ref", term: "Referentie", actie: <Knop variant="tekst" onClick={klik}>Wijzigen</Knop> },
        ]}
      />,
    );
    const lijst = container.querySelector("dl");
    expect(lijst).not.toBeNull();
    expect(lijst?.querySelectorAll(":scope > div > dt")).toHaveLength(3);
    expect(lijst?.querySelectorAll(":scope > div > dd")).toHaveLength(3);
    const totaal = container.querySelector('[data-veld="totaal"]') as HTMLElement;
    expect(within(totaal).getByText("€ 12,10").className).toContain("tabular-nums");
    expect(within(totaal).getByText("Letterlijk gevonden")).toBeInTheDocument();
    // Een lege waarde met status toont geen verzonnen streepje of waarde, alleen de status.
    const datum = container.querySelector('[data-veld="datum"]') as HTMLElement;
    expect(within(datum).queryByText("—")).toBeNull();
    expect(within(datum).getByText("Hulp nodig")).toBeInTheDocument();
    // Een lege waarde zonder status krijgt een streepje met spraaktekst.
    const ref = container.querySelector('[data-veld="ref"]') as HTMLElement;
    expect(within(ref).getByText("niet ingevuld")).toHaveClass("sr-only");
    await userEvent.setup().click(within(ref).getByRole("button", { name: "Wijzigen" }));
    expect(klik).toHaveBeenCalledOnce();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("varieert de dichtheid en de uitlijning", () => {
    const { container, rerender } = render(<Gegevenslijst items={[{ sleutel: "a", term: "A", waarde: "1" }]} />);
    expect(container.querySelector('[data-veld="a"]')?.className).toContain("py-2.5");
    rerender(<Gegevenslijst variant="dicht" uitlijning="onder" scheiding={false} items={[{ sleutel: "a", term: "A", waarde: "1" }]} />);
    const rij = container.querySelector('[data-veld="a"]') as HTMLElement;
    expect(rij.className).toContain("py-1.5");
    expect(rij.className).toContain("flex-col");
    expect(container.querySelector("dl")?.className).not.toContain("divide-y");
  });
});

describe("Documentviewer", () => {
  const bron = { soort: "beeld" as const, url: "blob:bon" };

  it("zoomt, draait en is met het toetsenbord te bedienen", async () => {
    const gebruiker = userEvent.setup();
    const { container } = render(<Documentviewer bron={bron} titel="Bon van de bakker" />);
    expect(screen.getByRole("img", { name: "Bon van de bakker" })).toBeInTheDocument();
    const laag = container.querySelector("[data-zoom]") as HTMLElement;
    expect(screen.getByText("100%")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Inzoomen" }));
    expect(laag.dataset.zoom).toBe("125");
    expect(laag.style.width).toBe("125%");
    await gebruiker.click(screen.getByRole("button", { name: "Uitzoomen" }));
    await gebruiker.click(screen.getByRole("button", { name: "Uitzoomen" }));
    expect(laag.dataset.zoom).toBe("75");
    await gebruiker.click(screen.getByRole("button", { name: "Een kwartslag draaien" }));
    expect(laag.style.transform).toBe("rotate(90deg)");
    const vlak = screen.getByRole("region", { name: "Bon van de bakker" });
    vlak.focus();
    await gebruiker.keyboard("0");
    expect(laag.dataset.zoom).toBe("100");
    await gebruiker.keyboard("+");
    expect(laag.dataset.zoom).toBe("125");
    await gebruiker.keyboard("-");
    expect(laag.dataset.zoom).toBe("100");
    await gebruiker.keyboard("r");
    expect(laag.dataset.draai).toBe("180");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("begrenst de zoom en toont geen markeringen zonder de prop", async () => {
    const gebruiker = userEvent.setup();
    const { container } = render(<Documentviewer bron={bron} titel="Bon" />);
    const knop = screen.getByRole("button", { name: "Uitzoomen" });
    await gebruiker.click(knop);
    await gebruiker.click(knop);
    expect(knop).toBeDisabled();
    expect((container.querySelector("[data-zoom]") as HTMLElement).dataset.zoom).toBe("50");
    expect(container.querySelector("[data-soort]")).toBeNull();
  });

  it("tekent markeringen in relatieve coördinaten, begrensd tot de pagina", async () => {
    const { container } = render(
      <Documentviewer
        bron={bron}
        titel="Bon"
        markeringen={[
          { x: 0.1, y: 0.8, breedte: 0.3, hoogte: 0.05, soort: "gevonden", label: "Totaal € 12,10" },
          { x: -1, y: 2, breedte: 0.2, hoogte: 0.1, soort: "hulp", label: "Datum" },
        ]}
      />,
    );
    const vakken = Array.from(container.querySelectorAll<HTMLElement>("[data-soort]"));
    expect(vakken).toHaveLength(2);
    const gevonden = vakken[0] as HTMLElement;
    const hulp = vakken[1] as HTMLElement;
    expect(gevonden.style.left).toBe("10%");
    expect(gevonden.style.top).toBe("80%");
    expect(gevonden.style.width).toBe("30%");
    expect(gevonden).toHaveTextContent("Gevonden: Totaal € 12,10");
    expect(hulp.style.left).toBe("0%");
    expect(hulp.style.top).toBe("100%");
    expect(hulp).toHaveTextContent("Hulp nodig: Datum");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("toont laden en fout zonder bediening die iets doet", () => {
    const { rerender } = render(<Documentviewer titel="Bon" status="laden" />);
    expect(screen.getByRole("status")).toHaveTextContent("Het document wordt geladen.");
    expect(screen.getByRole("button", { name: "Inzoomen" })).toBeDisabled();
    rerender(<Documentviewer titel="Bon" status="fout" foutTekst="Kapot" />);
    expect(screen.getByText("Kapot")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Een kwartslag draaien" })).toBeDisabled();
  });
});
