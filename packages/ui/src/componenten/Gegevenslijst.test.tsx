import { fireEvent, render, screen, within } from "@testing-library/react";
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

  it("begrenst dd en lange waarden met max-w-full en overflow-wrap:anywhere tegen zijbalk-overflow", () => {
    const langeReferentie = "ENDTOENDID-NL91ABNA0417164300-20261205-00009876543210";
    const { container } = render(
      <Gegevenslijst items={[{ sleutel: "kenmerk", term: "Kenmerk", waarde: langeReferentie }]} />,
    );
    const dd = container.querySelector('[data-veld="kenmerk"] dd') as HTMLElement;
    const waardeSpan = screen.getByText(langeReferentie);
    expect(dd.className).toContain("max-w-full");
    expect(waardeSpan.className).toContain("max-w-full");
    expect(waardeSpan.className).toContain("[overflow-wrap:anywhere]");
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

  it("toont foutUitleg en foutActies bij een laadfout van het beeld en herstelt bij een nieuwe bron", async () => {
    const gebruiker = userEvent.setup();
    const herupload = vi.fn();
    const { container, rerender } = render(
      <Documentviewer
        bron={{ soort: "beeld", url: "data:image/png;base64,kapot" }}
        titel="Bon van de bakker"
        foutTekst="De afbeelding kon niet worden getoond."
        foutUitleg="Uw ingevulde gegevens blijven bewaard."
        foutActies={<Knop onClick={herupload}>Afbeelding opnieuw uploaden…</Knop>}
      />,
    );
    const img = screen.getByRole("img", { name: "Bon van de bakker" });
    fireEvent.error(img);

    expect(screen.getByRole("alert")).toHaveTextContent("De afbeelding kon niet worden getoond.");
    expect(screen.getByText("Uw ingevulde gegevens blijven bewaard.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Inzoomen" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Een kwartslag draaien" })).toBeDisabled();
    await gebruiker.click(screen.getByRole("button", { name: "Afbeelding opnieuw uploaden…" }));
    expect(herupload).toHaveBeenCalledOnce();
    expect(await controleerToegankelijkheid(container)).toEqual([]);

    rerender(
      <Documentviewer
        bron={{ soort: "beeld", url: "data:image/png;base64,nieuw" }}
        titel="Bon van de bakker"
        foutTekst="De afbeelding kon niet worden getoond."
        foutUitleg="Uw ingevulde gegevens blijven bewaard."
        foutActies={<Knop onClick={herupload}>Afbeelding opnieuw uploaden…</Knop>}
      />,
    );
    expect(screen.getByRole("img", { name: "Bon van de bakker" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Inzoomen" })).toBeEnabled();
  });

  it("meldt onFout bij een kapot beeld en herstelt ook bij opnieuw laden van dezelfde URL", () => {
    const onFout = vi.fn();
    const dezelfdeBron = { soort: "beeld" as const, url: "data:image/png;base64,zelfde" };
    const { rerender } = render(
      <Documentviewer
        bron={dezelfdeBron}
        status="klaar"
        titel="Kassabon"
        foutTekst="De afbeelding kon niet worden getoond."
        onFout={onFout}
      />,
    );
    fireEvent.error(screen.getByRole("img", { name: "Kassabon" }));
    expect(onFout).toHaveBeenCalledOnce();
    expect(screen.getByRole("alert")).toHaveTextContent("De afbeelding kon niet worden getoond.");

    rerender(<Documentviewer bron={undefined} status="laden" titel="Kassabon" onFout={onFout} />);
    expect(screen.getByRole("status")).toHaveTextContent("Het document wordt geladen.");

    rerender(<Documentviewer bron={dezelfdeBron} status="klaar" titel="Kassabon" onFout={onFout} />);
    expect(screen.getByRole("img", { name: "Kassabon" })).toBeInTheDocument();
  });
});
