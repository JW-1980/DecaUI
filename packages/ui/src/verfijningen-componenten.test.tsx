import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { BannerCarrousel, BannerKaart } from "./componenten/BannerKaart";
import { Bedrag } from "./componenten/Bedrag";
import { Bedragveld, Getalveld } from "./componenten/Bedragveld";
import { Adresblok, BriefDocument } from "./componenten/BriefDocument";
import { Dialoog, useBevestigDialoog } from "./componenten/Dialoog";
import { Aantal, Percentage } from "./componenten/Getal";
import { HulpKnop } from "./componenten/HulpKnop";
import { HulpPaneel } from "./componenten/HulpPaneel";
import { Invoerveld, Keuzelijst, MeervoudigeKeuzelijst, Tekstvak, Datumveld } from "./componenten/Invoer";
import { Kaart } from "./componenten/Kaart";
import { Keuzekaarten } from "./componenten/Keuzekaarten";
import { Knop } from "./componenten/Knop";
import { Paginakop } from "./componenten/Paginakop";
import { Paginering } from "./componenten/Paginering";
import { RapportContainer } from "./componenten/RapportContainer";
import { Revisiehistorie } from "./componenten/Revisiehistorie";
import { SleepZones } from "./componenten/SleepZones";
import { Stapper } from "./componenten/Stapper";
import { Melding, Statuslabel } from "./componenten/Status";
import { Tabel, TabelCel, TabelRij, TabelKop, TabelScroller } from "./componenten/Tabel";
import { Sorteerbaar, TabelGeenResultaat, TabelWerkbalk } from "./componenten/Tabelhulp";
import { Takenlijst } from "./componenten/Takenlijst";
import { FoutToestand, TabelLeeg } from "./componenten/Toestanden";
import { TipPromptKaart } from "./componenten/TipPromptKaart";
import { Voortgangsbalk } from "./componenten/Voortgangsbalk";
import { Watermerk } from "./componenten/Watermerk";
import { Wizard } from "./componenten/Wizard";
import { Zoekkeuze } from "./componenten/Zoekkeuze";
import { DataTabel } from "./tabel/DataTabel";
import { STANDAARD_TABEL } from "./tabel/tabelLogica";
import { KleurKiezer } from "./grafiek/KleurKiezer";
import { bouwOptie } from "./grafiek/optie";
import type { Revisie } from "./contracten";
import { LaadSkelet } from "./componenten/LaadSkelet";

describe("Knop, Kaart en Paginakop", () => {
  it("zet bij bezig zelf aria-busy, spinner en disabled", () => {
    render(<Knop bezig>Opslaan</Knop>);
    const knop = screen.getByRole("button", { name: "Opslaan" });
    expect(knop).toBeDisabled();
    expect(knop).toHaveAttribute("aria-busy", "true");
  });

  it("zet een vaste pijl vóór of na de tekst", () => {
    const { container, rerender } = render(<Knop pijl="vorige">Terug</Knop>);
    expect(screen.getByRole("button", { name: "Terug" })).toBeInTheDocument();
    expect(container.querySelector("svg.lucide-arrow-left")).not.toBeNull();
    rerender(<Knop pijl="volgende">Verder</Knop>);
    expect(screen.getByRole("button", { name: "Verder" })).toBeInTheDocument();
    expect(container.querySelector("svg.lucide-arrow-right")).not.toBeNull();
  });

  it("maakt de kaart klikbaar en toont een vaste samenvatting en lege toestand", () => {
    render(
      <Kaart titel="Relaties" samenvatting="24 relaties" alsLink href="#/relaties" accent="aandacht" accentLabel="Te laat" leeg="Nog geen relaties." />,
    );
    const link = screen.getByRole("link", { name: "Relaties" });
    expect(link).toHaveAttribute("href", "#/relaties");
    expect(link).toHaveAccessibleDescription("Te laat");
    expect(screen.getByText("24 relaties")).toBeInTheDocument();
    expect(screen.getByText("Nog geen relaties.")).toBeInTheDocument();
  });

  it("toont terug, status en een compacte titel", () => {
    render(<Paginakop titel="Instellingen" status={<span>Concept</span>} terug={{ label: "Terug naar overzicht", href: "#/overzicht" }} compact />);
    expect(screen.getByRole("link", { name: "Terug naar overzicht" })).toHaveAttribute("href", "#/overzicht");
    expect(screen.getByText("Concept")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass("text-headline-md");
  });
});

describe("Invoer", () => {
  it("levert een Tekstvak met dezelfde foutkoppeling", () => {
    render(<Tekstvak label="Notitie" fout="Vul een notitie in." />);
    const veld = screen.getByLabelText("Notitie");
    expect(screen.getByRole("alert")).toHaveTextContent("Vul een notitie in.");
    expect(veld).toHaveAttribute("aria-invalid", "true");
    expect(veld).toHaveAccessibleDescription("Vul een notitie in.");
  });

  it("leest een datum met een vaste notatie en meldt een onmogelijke datum", async () => {
    const gebruiker = userEvent.setup();
    function Proef() {
      const [waarde, setWaarde] = useState("");
      return <Datumveld label="Datum" waarde={waarde} onWijzig={setWaarde} />;
    }
    render(<Proef />);
    const veld = screen.getByLabelText("Datum");
    await gebruiker.type(veld, "31022026");
    expect(veld).toHaveValue("31-02-2026");
    await gebruiker.tab();
    expect(screen.getByRole("alert")).toHaveTextContent("bestaat niet");
  });

  it("controleert een alleen-bovengrens en laat een lege optionele datum met rust", async () => {
    const gebruiker = userEvent.setup();
    function Proef() {
      const [waarde, setWaarde] = useState("");
      return <Datumveld label="Datum" waarde={waarde} onWijzig={setWaarde} max="2026-12-31" />;
    }
    render(<Proef />);
    const veld = screen.getByLabelText("Datum");
    await gebruiker.type(veld, "01012027");
    await gebruiker.tab();
    expect(screen.getByRole("alert")).toHaveTextContent("tussen");
    await gebruiker.clear(veld);
    await gebruiker.tab();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("kiest automatisch een zoekbare lijst boven twaalf opties", () => {
    const opties = Array.from({ length: 13 }, (_, i) => ({ waarde: String(i), label: `Optie ${i}` }));
    const { container } = render(<Keuzelijst label="Rekening" opties={opties} value="" onChange={() => {}} zoekbaar="automatisch" name="rekening" />);
    expect(screen.getByRole("combobox", { name: "Rekening" })).toBeInTheDocument();
    expect(container.querySelector("input[type='hidden'][name='rekening']")).not.toBeNull();
  });

  it("laat een uitgeschakelde zoekbare keuzelijst niet meesturen", () => {
    const opties = Array.from({ length: 13 }, (_, i) => ({ waarde: String(i), label: `Optie ${i}` }));
    const { container } = render(
      <Keuzelijst label="Rekening" opties={opties} value="3" onChange={() => {}} zoekbaar name="rekening" disabled form="boeking" />,
    );
    const verborgen = container.querySelector("input[type='hidden'][name='rekening']");
    expect(verborgen).toBeDisabled();
    expect(verborgen).toHaveAttribute("form", "boeking");
    expect(verborgen).toHaveValue("3");
  });

  it("houdt een ongecontroleerde zoekbare keuzelijst met defaultValue synchroon", () => {
    const opties = Array.from({ length: 13 }, (_, i) => ({ waarde: String(i), label: `Optie ${i}` }));
    const { container } = render(<Keuzelijst label="Rekening" opties={opties} defaultValue="3" zoekbaar name="rekening" />);
    expect(screen.getByRole("combobox", { name: "Rekening" })).toHaveValue("Optie 3");
    expect(container.querySelector("input[type='hidden'][name='rekening']")).toHaveValue("3");
  });

  it("toont een echte lege optie met leegLabel", () => {
    render(<Keuzelijst label="Soort" opties={[{ waarde: "klant", label: "Klant" }]} value="" onChange={() => {}} leegLabel="Kies een soort" zoekbaar={false} />);
    expect(screen.getByRole("option", { name: "Kies een soort" })).toHaveValue("");
  });

  it("toont een meervoudige keuze als chips met een verwijderknop", async () => {
    const gebruiker = userEvent.setup();
    const wijzig = vi.fn();
    render(
      <MeervoudigeKeuzelijst
        label="Talen"
        opties={[
          { waarde: "nl", label: "Nederlands" },
          { waarde: "en", label: "Engels" },
        ]}
        waarden={["nl"]}
        onWijzig={wijzig}
      />,
    );
    expect(screen.getAllByText("Nederlands").length).toBeGreaterThan(0);
    await gebruiker.click(screen.getByRole("button", { name: "Verwijder Nederlands" }));
    expect(wijzig).toHaveBeenCalledWith([]);
  });
});

describe("Bedrag en getal", () => {
  it("toont de contractvorm en normaliseert een geplakt eurobedrag", async () => {
    const gebruiker = userEvent.setup();
    function Proef() {
      const [waarde, setWaarde] = useState("");
      return <Bedragveld label="Bedrag" waarde={waarde} onWijzig={setWaarde} toonContractvorm />;
    }
    render(<Proef />);
    const veld = screen.getByLabelText("Bedrag");
    await gebruiker.click(veld);
    await gebruiker.paste("€ 1.234,56");
    expect(veld).toHaveValue("1.234,56");
    expect(screen.getByText("Contractvorm: 1234.56")).toBeInTheDocument();
  });

  it("gebruikt de rekenmachine en zet de uitkomst in het veld", async () => {
    const gebruiker = userEvent.setup();
    function Proef() {
      const [waarde, setWaarde] = useState("");
      return <Getalveld label="Aantal" waarde={waarde} onWijzig={setWaarde} rekenmachine />;
    }
    render(<Proef />);
    await gebruiker.click(screen.getByRole("button", { name: "Rekenmachine" }));
    await gebruiker.type(screen.getByLabelText("Reken uit"), "12,50 * 3");
    await gebruiker.click(screen.getByRole("button", { name: "Gebruik" }));
    expect(screen.getByLabelText("Aantal")).toHaveValue("37,5");
  });

  it("toont een eenheid als achtervoegsel en bewaakt min, max en stap", async () => {
    const gebruiker = userEvent.setup();
    function Proef() {
      const [waarde, setWaarde] = useState("0");
      return <Getalveld label="Uren" waarde={waarde} onWijzig={setWaarde} eenheid="uur" min={0} max={10} stap={0.5} />;
    }
    render(<Proef />);
    const veld = screen.getByLabelText("Uren");
    expect(screen.getAllByText("uur").length).toBeGreaterThan(0);
    await gebruiker.clear(veld);
    await gebruiker.type(veld, "12");
    await gebruiker.tab();
    expect(screen.getByRole("alert")).toHaveTextContent("hoogstens 10");
  });

  it("toont een leeg bedrag, een valutacode na het getal en een kopieerknop", () => {
    const { rerender } = render(<Bedrag waarde="" leeg="Nog geen bedrag" />);
    expect(screen.getByText("Nog geen bedrag")).toBeInTheDocument();
    rerender(<Bedrag waarde="1234.56" valuta="USD" valutapositie="na" kopieerbaar />);
    expect(screen.getByText(/1\.234,56\sUSD/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Bedrag kopiëren" })).toBeInTheDocument();
  });

  it("toont een aantal met eenheid en een percentage in tabelvorm zonder teken", () => {
    render(
      <div>
        <Aantal waarde="1234" eenheid="uur" compact />
        <Percentage waarde="-6.2" variant="tabel" zonderTeken />
        <Percentage waarde="0.21" basis="fractie" />
      </div>,
    );
    expect(screen.getByText(/1\.234\s?uur/)).toBeInTheDocument();
    expect(screen.getByText("6,2%")).toBeInTheDocument();
    expect(screen.getByText("21%")).toBeInTheDocument();
  });
});

describe("Status en meldingen", () => {
  it("leidt de toon uit een domeinstatus af en toont een teller en verwijderknop", async () => {
    const gebruiker = userEvent.setup();
    const verwijder = vi.fn();
    render(
      <Statuslabel status="betaald" teller={3} verwijderbaar onVerwijderen={verwijder}>
        Betaald
      </Statuslabel>,
    );
    expect(screen.getByText("3")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Verwijder Betaald" }));
    expect(verwijder).toHaveBeenCalled();
  });

  it("toont een sluitbare melding met foutcode", async () => {
    const gebruiker = userEvent.setup();
    render(<Melding toon="kritiek" titel="Mislukt" foutcode="E-42" sluitbaar />);
    expect(screen.getByText("Foutcode: E-42")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Melding sluiten" }));
    expect(screen.queryByText("Mislukt")).toBeNull();
  });

  it("combineert een fout met een lege toestand en een tabelrij", () => {
    render(
      <div>
        <FoutToestand titel="Laden mislukt" foutcode="E-1" onOpnieuw={() => {}}>
          Probeer het later opnieuw.
        </FoutToestand>
        <table>
          <tbody>
            <TabelLeeg kolommen={2} actie={<button type="button">Opnieuw</button>}>
              Nog geen gegevens.
            </TabelLeeg>
          </tbody>
        </table>
        <LaadSkelet regels={1} minHoogte={120} />
      </div>,
    );
    expect(screen.getByText("Laden mislukt")).toBeInTheDocument();
    expect(screen.getByText("Nog geen gegevens.")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Opnieuw" })).toHaveLength(1);
  });
});

describe("Tabellen en paginering", () => {
  it("toont een kaartvariant met kolomlabels en een lege rij", () => {
    render(
      <Tabel caption="Facturen" variant="kaarten">
        <thead>
          <tr>
            <TabelKop>Klant</TabelKop>
            <TabelKop bedrag>Bedrag</TabelKop>
          </tr>
        </thead>
        <tbody>
          <TabelRij focusSleutel="1">
            <TabelCel label="Klant">Zon</TabelCel>
            <TabelCel label="Bedrag" variant="bedrag">€ 100,00</TabelCel>
          </TabelRij>
          <TabelRij>
            <TabelKop scope="row">Totaal</TabelKop>
            <TabelCel label="Bedrag" variant="bedrag">€ 100,00</TabelCel>
          </TabelRij>
        </tbody>
      </Tabel>,
    );
    expect(screen.getByRole("table")).toHaveAttribute("data-variant", "kaarten");
    const cel = screen.getByRole("cell", { name: /Zon/ });
    expect(cel).toHaveAttribute("data-label", "Klant");
    expect(cel.querySelector("[data-cel-label]")).toHaveClass("hidden");
    expect(screen.getByRole("rowheader", { name: "Totaal" })).toBeInTheDocument();
  });

  it("toont een export- en kolomkeuzeknop in de werkbalk en de actieve filters", () => {
    render(
      <div>
        <TabelWerkbalk
          filters={<span>Filter</span>}
          onExporteren={() => {}}
          kolomkeuze={<span>Kolommen</span>}
        />
        <TabelGeenResultaat onWis={() => {}} filters={[{ label: "Status", waarde: "Open" }]} />
      </div>,
    );
    expect(screen.getByRole("button", { name: "Exporteren" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Kolommen" })).toBeInTheDocument();
    expect(screen.getByText("Status:")).toBeInTheDocument();
  });

  it("bewaart de sorteerstand in de URL en toont een eigen lege toestand", async () => {
    const gebruiker = userEvent.setup();
    window.history.replaceState({}, "", "/?sorteer=naam:oplopend");
    render(
      <Sorteerbaar
        rijen={[{ naam: "Zon" }]}
        kolommen={{ naam: { waarde: (r) => r.naam } }}
        zoek={(r) => [r.naam]}
        urlSleutel="sorteer"
        leeg={({ term }) => <p>Geen resultaat voor {term}</p>}
      >
        {({ rijen, kop }) => (
          <div>
            <button type="button" onClick={kop("naam").onSorteer}>
              Sorteer
            </button>
            <p>{rijen.map((r) => r.naam).join(",")}</p>
          </div>
        )}
      </Sorteerbaar>,
    );
    expect(screen.getByText("Zon")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Sorteer" }));
    expect(new URLSearchParams(window.location.search).get("sorteer")).toBe("naam:aflopend");
  });

  it("toont een compacte paginering, ga-naar en meer-laden", async () => {
    const gebruiker = userEvent.setup();
    const naar = vi.fn();
    const meer = vi.fn();
    const { rerender } = render(<Paginering pagina={1} aantalPaginas={3} onPagina={naar} compact />);
    expect(screen.getByRole("button", { name: "Vorige" })).toBeInTheDocument();
    rerender(<Paginering pagina={2} aantalPaginas={30} onPagina={naar} gaNaar />);
    const veld = screen.getByLabelText("Ga naar");
    await gebruiker.clear(veld);
    await gebruiker.type(veld, "12{Enter}");
    expect(naar).toHaveBeenCalledWith(12);
    await gebruiker.clear(veld);
    await gebruiker.type(veld, "99{Enter}");
    expect(screen.getByRole("alert")).toHaveTextContent("tussen 1 en 30");
    naar.mockClear();
    await gebruiker.clear(veld);
    await gebruiker.type(veld, "1.5{Enter}");
    expect(screen.getByRole("alert")).toHaveTextContent("heel paginanummer");
    expect(naar).not.toHaveBeenCalled();
    await gebruiker.clear(veld);
    await gebruiker.tab();
    expect(screen.queryByRole("alert")).toBeNull();
    await gebruiker.type(veld, "99{Enter}");
    await gebruiker.click(screen.getByRole("button", { name: "Volgende" }));
    expect(screen.queryByRole("alert")).toBeNull();
    rerender(<Paginering pagina={1} aantalPaginas={1} onPagina={naar} oneindig onMeer={meer} />);
    await gebruiker.click(screen.getByRole("button", { name: "Meer laden" }));
    expect(meer).toHaveBeenCalled();
  });
});

describe("DataTabel en taken", () => {
  it("bewaart de focus op dezelfde rij na een update", () => {
    function Proef({ versie }: { versie: number }) {
      return (
        <TabelScroller label="Rijen">
          <table>
            <tbody>
              <TabelRij focusSleutel="rij-1">
                <TabelCel>
                  <button type="button">Rij {versie}</button>
                </TabelCel>
              </TabelRij>
            </tbody>
          </table>
        </TabelScroller>
      );
    }
    const { container, rerender } = render(<Proef versie={1} />);
    const eerste = container.querySelector("tr");
    eerste?.focus();
    expect(document.activeElement).toBe(eerste);
    rerender(<Proef versie={2} />);
    expect(document.activeElement).toBe(container.querySelector("tr"));
  });

  it("ondersteunt eigen cellen, rijacties en subtotalen", () => {
    render(
      <DataTabel
        titel="Omzet"
        kolommen={[
          { id: "plaats", label: "Plaats", type: "tekst" },
          { id: "omzet", label: "Omzet", type: "bedrag" },
        ]}
        rijen={[
          { plaats: "Utrecht", omzet: "1000.00" },
          { plaats: "Almere", omzet: "500.00" },
        ]}
        instellingen={{ ...STANDAARD_TABEL, paginagrootte: 25 }}
        onWijzig={() => {}}
        variant="kaarten"
        celWeergave={(kolom, waarde) => (kolom.id === "plaats" ? <strong>{String(waarde)}</strong> : String(waarde))}
        rijActies={() => <button type="button">Open</button>}
        subtotaalNa={(_rij, index) => (index === 1 ? "Totaal € 1.500,00" : null)}
      />,
    );
    expect(screen.getAllByText("Utrecht").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button", { name: "Open" })).toHaveLength(2);
    expect(screen.getByText("Totaal € 1.500,00")).toBeInTheDocument();
    expect(screen.getAllByText("Plaats").length).toBeGreaterThan(0);
  });

  it("sorteert de kaartvariant via een zichtbare keuze", async () => {
    const gebruiker = userEvent.setup();
    const wijzig = vi.fn();
    render(
      <DataTabel
        titel="Omzet"
        kolommen={[
          { id: "plaats", label: "Plaats", type: "tekst" },
          { id: "omzet", label: "Omzet", type: "bedrag" },
        ]}
        rijen={[{ plaats: "Utrecht", omzet: "1000.00" }]}
        instellingen={{ ...STANDAARD_TABEL, paginagrootte: 25 }}
        onWijzig={wijzig}
        variant="kaarten"
      />,
    );
    await gebruiker.selectOptions(screen.getByLabelText("Sorteren"), "plaats:af");
    expect(wijzig).toHaveBeenCalledWith(expect.objectContaining({ sortering: { kolom: "plaats", richting: "af" } }));
  });

  it("groepeert taken en sorteert op prioriteit", () => {
    render(
      <Takenlijst
        label="Taken"
        taken={[
          { id: "1", titel: "Laag", groep: "Later", prioriteit: "laag", onWissel: () => {} },
          { id: "2", titel: "Hoog", groep: "Vandaag", prioriteit: "hoog", onWissel: () => {} },
          { id: "3", titel: "Normaal", groep: "Deze week", prioriteit: "normaal", onWissel: () => {} },
        ]}
      />,
    );
    expect(screen.getByRole("heading", { name: "Vandaag" })).toBeInTheDocument();
    const titels = screen.getAllByText(/Hoog|Normaal|Laag/).map((e) => e.textContent);
    expect(titels[0]).toBe("Hoog");
    expect(screen.queryByRole("button", { name: "Taak omlaag: Hoog" })).toBeNull();
  });

  it("verplaatst een taak als de prioriteitssortering uit staat", async () => {
    const gebruiker = userEvent.setup();
    const verplaats = vi.fn();
    render(
      <Takenlijst
        label="Taken"
        sorteerOpPrioriteit={false}
        verschuifbaar
        onVerplaats={verplaats}
        taken={[
          { id: "1", titel: "Een", onWissel: () => {} },
          { id: "2", titel: "Twee", onWissel: () => {} },
        ]}
      />,
    );
    const omlaag = screen.getAllByRole("button", { name: "Taak omlaag: Een" }).at(0);
    if (!omlaag) throw new Error("De knop om de taak omlaag te verplaatsen ontbreekt.");
    await gebruiker.click(omlaag);
    expect(verplaats).toHaveBeenCalledWith("1", 1);
  });
});

describe("Revisiehistorie, wizard en stapper", () => {
  const revisies: Revisie[] = [
    {
      id: "r2",
      entiteit: "relatie",
      entiteitId: "1",
      versie: 2,
      snapshot: JSON.stringify({ naam: "Nieuwe naam" }),
      gebruikerId: 1,
      gebruikerNaam: "Anne",
      rol: "eigenaar",
      tijdstipUtc: "2026-11-17T09:00:00Z",
      reden: "Naam gecorrigeerd",
    },
    {
      id: "r1",
      entiteit: "relatie",
      entiteitId: "1",
      versie: 1,
      snapshot: JSON.stringify({ naam: "Oude naam" }),
      gebruikerId: 2,
      gebruikerNaam: "Bram",
      rol: null,
      tijdstipUtc: "2026-11-16T14:00:00Z",
      reden: null,
    },
  ];

  it("vergelijk naast elkaar, filtert op gebruiker en draait een herstel terug", async () => {
    const gebruiker = userEvent.setup();
    const terug = vi.fn().mockResolvedValue(null);
    render(
      <Revisiehistorie
        revisies={revisies}
        veldLabels={{ naam: "Naam" }}
        magHerstellen
        vergelijk="naast"
        filterbaar
        onHerstel={() => null}
        onTerugdraaien={terug}
      />,
    );
    const toon = screen.getAllByText("Gewijzigde velden tonen").at(0);
    if (!toon) throw new Error("De samenvatting van de gewijzigde velden ontbreekt.");
    await gebruiker.click(toon);
    expect(screen.getAllByRole("columnheader", { name: "Oud" }).length).toBeGreaterThan(0);
    await gebruiker.selectOptions(screen.getByLabelText("Gebruiker"), "Bram");
    expect(screen.getByText("Versie 1")).toBeInTheDocument();
    expect(screen.queryByText("Versie 2")).toBeNull();
    await gebruiker.selectOptions(screen.getByLabelText("Gebruiker"), "");
    const ongedaan = screen.getAllByRole("button", { name: "Herstel ongedaan maken" }).at(0);
    if (!ongedaan) throw new Error("De knop om het herstel ongedaan te maken ontbreekt.");
    await gebruiker.click(ongedaan);
    await gebruiker.type(screen.getByLabelText("Reden van het terugdraaien"), "Toch terug");
    await gebruiker.click(screen.getByRole("button", { name: "Terugdraaien" }));
    expect(terug).toHaveBeenCalled();
  });

  it("bouwt een voet met validatie, concept bewaren en voltooien", async () => {
    const gebruiker = userEvent.setup();
    const voltooi = vi.fn();
    const bewaar = vi.fn();
    render(
      <Wizard
        stappen={["Basis", "Controle"]}
        huidig={2}
        label="Stappen"
        onVoltooien={voltooi}
        onVorige={() => {}}
        conceptBewaren={{ onBewaar: bewaar }}
        stapValidatie={{ 2: "Los de fout op." }}
      >
        <p>Controle</p>
      </Wizard>,
    );
    expect(screen.getByText("Los de fout op.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Voltooien" })).toBeDisabled();
    await gebruiker.click(screen.getByRole("button", { name: "Concept bewaren" }));
    expect(bewaar).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Concept bewaard" })).toBeInTheDocument();
  });

  it("markeert fouten en toont een compacte teller", () => {
    render(<Stapper stappen={["Een", "Twee", "Drie"]} huidig={1} label="Stappen" fouten={[2]} compacteTeller />);
    expect(screen.getByText("1/3")).toBeInTheDocument();
    expect(screen.getByText("(fout)")).toBeInTheDocument();
  });

  it("toont markers, een schatting en een annuleerknop", () => {
    const { container } = render(<Voortgangsbalk label="Bezig" percentage={40} stappen={4} schatting="Nog 2 minuten" onAnnuleer={() => {}} />);
    expect(container.querySelectorAll("[data-markering]")).toHaveLength(3);
    expect(screen.getByText("Nog 2 minuten")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Annuleren" })).toBeInTheDocument();
  });
});

describe("Dialoog, zoekkeuze en keuzekaarten", () => {
  it("geeft een bevestiging als promise en sluit veilig", async () => {
    const gebruiker = userEvent.setup();
    const klaar = vi.fn();
    function Proef() {
      const { vraag, laag } = useBevestigDialoog();
      return (
        <div>
          <button type="button" onClick={() => void vraag({ vraag: "Verwijderen?", label: "Verwijderen", gevaar: true }).then(klaar)}>
            Start
          </button>
          {laag}
        </div>
      );
    }
    render(<Proef />);
    await gebruiker.click(screen.getByRole("button", { name: "Start" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await gebruiker.click(screen.getByRole("button", { name: "Verwijderen" }));
    await waitFor(() => expect(klaar).toHaveBeenCalledWith(true));
  });

  it("ondersteunt een niet-modaal zijpaneel en een uitgeschakelde Escape", async () => {
    const gebruiker = userEvent.setup();
    const sluit = vi.fn();
    render(
      <Dialoog open onOpenChange={sluit} titel="Uitleg" variant="zijpaneel" sluitOpEscape={false}>
        <p>Inhoud</p>
      </Dialoog>,
    );
    const dialoog = screen.getByRole("dialog");
    expect(dialoog).not.toHaveAttribute("aria-modal", "true");
    await gebruiker.keyboard("{Escape}");
    expect(sluit).not.toHaveBeenCalled();
  });

  it("ondersteunt een modaal zijpaneel met focusval en focusherstel (WCAG 2.4.3)", async () => {
    const gebruiker = userEvent.setup();
    function Proef() {
      const [open, setOpen] = useState(false);
      return (
        <div>
          <button type="button" onClick={() => setOpen(true)}>
            Instellingen openen
          </button>
          <button type="button">Achtergrondknop</button>
          <Dialoog open={open} onOpenChange={setOpen} titel="Bankinstellingen" variant="zijpaneel" modaal>
            <label htmlFor="proef-veld">Rekening</label>
            <input id="proef-veld" defaultValue="1100" />
          </Dialoog>
        </div>
      );
    }
    render(<Proef />);
    const trigger = screen.getByRole("button", { name: "Instellingen openen" });
    await gebruiker.click(trigger);
    const dialoog = screen.getByRole("dialog", { name: "Bankinstellingen" });
    expect(dialoog).toHaveAttribute("aria-modal", "true");
    expect(dialoog).toHaveAttribute("data-variant", "zijpaneel");
    // Focusval: Tab blijft binnen het modale zijpaneel en bereikt niet de achtergrondpagina.
    await gebruiker.tab();
    expect(dialoog.contains(document.activeElement)).toBe(true);
    await gebruiker.tab();
    expect(dialoog.contains(document.activeElement)).toBe(true);
    // Escape sluit het paneel en herstelt de focus naar de triggerknop.
    await gebruiker.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(trigger).toHaveFocus();
  });

  it("voegt een ontbrekende optie toe, toont recent en een meervoudige keuze", async () => {
    const gebruiker = userEvent.setup();
    const maak = vi.fn();
    const wijzig = vi.fn();
    render(
      <Zoekkeuze
        label="Relatie"
        opties={[
          { waarde: "zon", label: "Zon" },
          { waarde: "appel", label: "Appel" },
        ]}
        waarde=""
        onChange={() => {}}
        geenResultaat="Geen resultaten"
        recent={["appel"]}
        recentLabel="Recent"
        maakNieuw={{ label: "Maak {tekst} aan", onMaak: maak }}
      />,
    );
    const veld = screen.getByRole("combobox", { name: "Relatie" });
    await gebruiker.click(veld);
    expect(screen.getByText("Recent")).toBeInTheDocument();
    await gebruiker.type(veld, "Bakker");
    await gebruiker.click(screen.getByRole("option", { name: "Maak Bakker aan" }));
    expect(maak).toHaveBeenCalledWith("Bakker");
    render(
      <Zoekkeuze
        label="Talen"
        opties={[{ waarde: "nl", label: "Nederlands" }]}
        waarde=""
        onChange={() => {}}
        geenResultaat="Geen resultaten"
        meervoudig
        waarden={["nl"]}
        onWijzig={wijzig}
      />,
    );
    expect(screen.getAllByText("Nederlands").length).toBeGreaterThan(0);
  });

  it("slaat een uitgeschakelde optie over met de pijltjestoetsen", async () => {
    const gebruiker = userEvent.setup();
    render(
      <Zoekkeuze
        label="Code"
        opties={[
          { waarde: "oud", label: "Vervallen code", uitgeschakeld: true },
          { waarde: "nieuw", label: "Nieuwe code" },
        ]}
        waarde=""
        onChange={() => {}}
        geenResultaat="Geen resultaten"
      />,
    );
    const veld = screen.getByRole("combobox", { name: "Code" });
    await gebruiker.click(veld);
    await gebruiker.keyboard("{ArrowDown}");
    expect(veld.getAttribute("aria-activedescendant")).toMatch(/-optie-1$/);
  });

  it("kiest na typen direct de nieuwe eerste treffer met Enter", async () => {
    const gebruiker = userEvent.setup();
    const kies = vi.fn();
    render(
      <Zoekkeuze
        label="Code"
        opties={[
          { waarde: "oud", label: "Vervallen code", uitgeschakeld: true },
          { waarde: "nieuw", label: "Nieuwe code" },
        ]}
        waarde=""
        onChange={kies}
        geenResultaat="Geen resultaten"
      />,
    );
    const veld = screen.getByRole("combobox", { name: "Code" });
    await gebruiker.click(veld);
    await gebruiker.type(veld, "Nieuw");
    await gebruiker.keyboard("{Enter}");
    expect(kies).toHaveBeenCalledWith("nieuw");
  });

  it("blokkeert een verplichte keuze zonder geldige optie bij verzenden", () => {
    const { container, rerender } = render(
      <form onSubmit={() => {}}>
        <Zoekkeuze
          label="Relatie"
          opties={[{ waarde: "zon", label: "Zon" }]}
          waarde=""
          onChange={() => {}}
          geenResultaat="Geen resultaten"
          required
        />
      </form>,
    );
    const geblokkeerd = fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    expect(geblokkeerd).toBe(false);
    rerender(
      <form onSubmit={() => {}}>
        <Zoekkeuze
          label="Relatie"
          opties={[{ waarde: "zon", label: "Zon" }]}
          waarde="zon"
          onChange={() => {}}
          geenResultaat="Geen resultaten"
          required
        />
      </form>,
    );
    const toegestaan = fireEvent.submit(container.querySelector("form") as HTMLFormElement);
    expect(toegestaan).toBe(true);
  });

  it("blokkeert een uitgeschakelde verplichte keuze niet", () => {
    const { container } = render(
      <form onSubmit={() => {}}>
        <Zoekkeuze
          label="Relatie"
          opties={[{ waarde: "zon", label: "Zon" }]}
          waarde=""
          onChange={() => {}}
          geenResultaat="Geen resultaten"
          required
          disabled
        />
      </form>,
    );
    expect(fireEvent.submit(container.querySelector("form") as HTMLFormElement)).toBe(true);
  });

  it("markeert een aanbevolen keuze met uitleg en een vergelijkingsregel", () => {
    render(
      <Keuzekaarten
        legenda="Methode"
        naam="methode"
        waarde="a"
        onChange={() => {}}
        compact
        keuzes={[
          {
            waarde: "a",
            titel: "Vier stappen",
            inhoud: "Eerst bruto.",
            aanbevolen: true,
            aanbevolenUitleg: "Meest gebruikt.",
            vergelijking: "€ 12 per maand",
          },
        ]}
      />,
    );
    expect(screen.getByText("Aanbevolen")).toBeInTheDocument();
    expect(screen.getByText("Meest gebruikt.")).toBeInTheDocument();
    expect(screen.getByText("€ 12 per maand")).toBeInTheDocument();
  });
});

describe("AI, tips, banners en hulp", () => {
  it("verbergt een gelezen tip en toont een rapportformulier", async () => {
    const gebruiker = userEvent.setup();
    const rapporteer = vi.fn();
    const { rerender } = render(
      <TipPromptKaart
        id="t1"
        label="Partneraanbod"
        titel="Tip"
        beschrijving="Uitleg"
        onDismiss={() => {}}
        sluitLabel="Sluiten"
        gelezen
      />,
    );
    expect(screen.queryByText("Tip")).toBeNull();
    rerender(
      <TipPromptKaart
        id="t1"
        label="Partneraanbod"
        titel="Tip"
        beschrijving="Uitleg"
        onDismiss={() => {}}
        sluitLabel="Sluiten"
        rapporterenLabel="Rapporteren"
        rapporteerVraag="Waarom?"
        onRapporteren={rapporteer}
        compact
      />,
    );
    expect(screen.queryByText("Uitleg")).toBeNull();
    await gebruiker.click(screen.getByRole("button", { name: "Rapporteren" }));
    await gebruiker.type(screen.getByLabelText("Waarom?"), "Onjuist");
    await gebruiker.click(screen.getByRole("button", { name: "Melding versturen" }));
    expect(rapporteer).toHaveBeenCalledWith("Onjuist");
  });

  it("blijft zichtbaar terwijl de gebruiker de uitleg leest, ook als de tip als gelezen geldt", async () => {
    const gebruiker = userEvent.setup();
    function Proef() {
      const [gelezen, setGelezen] = useState(false);
      return (
        <TipPromptKaart
          id="t2"
          label="Partneraanbod"
          titel="Tip"
          beschrijving="Uitleg"
          onDismiss={() => {}}
          sluitLabel="Sluiten"
          gelezen={gelezen}
          onGelezen={() => setGelezen(true)}
          uitleg={{
            knopLabel: "Waarom zie ik dit?",
            tekst: "Past bij uw branche.",
            instellingenLabel: "Instellingen",
            instellingenHref: "#/instellingen",
            verbergenLabel: "Verbergen",
          }}
        />
      );
    }
    render(<Proef />);
    await gebruiker.click(screen.getByRole("button", { name: "Waarom zie ik dit?" }));
    expect(screen.getByText("Past bij uw branche.")).toBeInTheDocument();
    expect(screen.getByText("Tip")).toBeInTheDocument();
  });

  it("toont een video, een vertoningslimiet en een carrousel", () => {
    const basis = {
      label: "Advertentie",
      titel: "Aanbieding",
      afbeelding: "plaatshouder-1" as const,
      afbeeldingAlt: "Plaatshouder",
      actieTekst: "Bekijken",
      onActieClick: () => {},
      uitleg: {
        knopLabel: "Waarom?",
        tekst: "Past bij u.",
        instellingenLabel: "Instellingen",
        instellingenHref: "#/instellingen",
        verbergenLabel: "Verbergen",
      },
      onDismiss: () => {},
    };
    const { container } = render(<BannerKaart {...basis} id="b1" video={{ src: "#video", alt: "Video" }} vertoningslimiet={{ resterend: 2, maximum: 3 }} />);
    expect(container.querySelector("video")).not.toBeNull();
    expect(screen.getByText(/Nog 2 van 3 vertoningen/)).toBeInTheDocument();
    render(<BannerCarrousel banners={[{ ...basis, id: "b1" }, { ...basis, id: "b2", titel: "Tweede" }]} />);
    expect(screen.getByRole("button", { name: "Volgende advertentie" })).toBeInTheDocument();
  });

  it("zoekt in het hulppaneel, zet geen bronnen in de DOM en opent bij een alinea", async () => {
    const { baseElement } = render(
      <HulpPaneel
        open
        onOpenChange={() => {}}
        titel="Uitleg"
        kort="Kort."
        uitgebreid={["Eerste alinea.", "Tweede alinea."]}
        zoekbaar
        beginBijAlinea={2}
      />,
    );
    expect(screen.getByLabelText("Zoeken in de uitleg")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText("Tweede alinea.")).toBeInTheDocument());
    expect(baseElement.querySelector("[data-bronnen]")).toBeNull();
    expect(baseElement.textContent).not.toMatch(/Bronnen/);
  });

  it("rendert geen hulpknop als de pagina geen hulp heeft", () => {
    const { container } = render(<HulpKnop titel="X" kort="Kort" uitgebreid={["Lang"]} onzichtbaar />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("Uitgesproken vorm (Stitch 23-11-2026)", () => {
  it("geeft een kaart een accentrand en een icoonvlak", () => {
    const { container } = render(
      <Kaart titel="Openstaand" icoon={<span>i</span>} accent="aandacht" accentLabel="Te laat">
        € 12.450,00
      </Kaart>,
    );
    expect(container.querySelector("[data-kaart]")).toHaveAttribute("data-accent", "aandacht");
    expect(container.querySelector("[data-kaart-accent]")).not.toBeNull();
    expect(screen.getByText("Te laat")).toBeInTheDocument();
    expect(screen.getByText("Te laat")).toHaveAttribute("data-kaart-status");
    const tegel = container.querySelector("[data-kaart] span[aria-hidden='true'].text-primary");
    expect(tegel).toHaveClass("size-10", "rounded-lg");
  });

  it("geeft een dialoog een icoonvlak, label en accentlijn", () => {
    const { container } = render(
      <Dialoog open onOpenChange={() => {}} titel="Factuur verwijderen" icoon={<span>i</span>} label="Definitief">
        <p>Weet u het zeker?</p>
      </Dialoog>,
    );
    expect(screen.getByText("Definitief")).toBeInTheDocument();
    expect(container.ownerDocument.querySelector("[data-dialoog-accent]")).not.toBeNull();
    const tegel = container.ownerDocument.querySelector("[role='dialog'] .size-11");
    expect(tegel).not.toBeNull();
  });

  it("toont de wizard als paneel en de stapper met expliciete standen", () => {
    const { container } = render(
      <Wizard stappen={["Basis", "Controle"]} huidig={1} label="Stappen" onVolgende={() => {}}>
        <p>Inhoud</p>
      </Wizard>,
    );
    expect(container.querySelector("[data-wizard]")).toHaveClass("rounded-xl", "border");
    expect(container.querySelector("[data-stap='1']")).toHaveAttribute("data-stap-stand", "actief");
    expect(container.querySelector("[data-stap='2']")).toHaveAttribute("data-stap-stand", "wacht");
  });

  it("toont labelmeta, een fouticoon en een kalenderpictogram", () => {
    const { container } = render(
      <div>
        <Invoerveld label="Naam" labelMeta="Standaard gevuld" value="De Korf" onChange={() => {}} />
        <Invoerveld label="Bedrag" value="12.34" onChange={() => {}} fout="Gebruik een komma." />
        <Datumveld label="Datum" waarde="23-11-2026" onWijzig={() => {}} />
      </div>,
    );
    expect(screen.getByText("Standaard gevuld")).toBeInTheDocument();
    expect(container.querySelectorAll("svg.lucide-calendar-days")).toHaveLength(1);
    expect(container.querySelector("[role='alert'] svg")).not.toBeNull();
  });

  it("geeft een melding een icoontegel en een linkeraccentrand", () => {
    const { container } = render(<Melding toon="aandacht" titel="Let op">Controleer de rubrieken.</Melding>);
    const melding = container.firstElementChild;
    expect(melding).toHaveClass("border-l-4");
    expect(container.querySelector(".rounded-full")).not.toBeNull();
  });
});

describe("Documenten, grafieken en sleepzones", () => {
  it("toont paginanummer en watermerk in een rapport", () => {
    render(
      <RapportContainer
        titel="Proefbalans"
        administratieLabel="Administratie"
        administratie="De Korf"
        paginanummer={2}
        totaalPaginas={3}
        watermerk={<span>CONCEPT</span>}
      >
        <p>Inhoud</p>
      </RapportContainer>,
    );
    expect(screen.getByText("Pagina 2 van 3")).toBeInTheDocument();
    expect(screen.getByText("CONCEPT")).toBeInTheDocument();
  });

  it("herhaalt een watermerk, toont het alleen in de afdruk en is decoratief", () => {
    const { container } = render(<Watermerk watermerk={{ tekst: "CONCEPT", soort: "digitaal" }} herhaal alleenAfdruk />);
    expect(container.querySelectorAll("[data-watermerk-herhaal] span")).toHaveLength(6);
    const lagen = container.querySelectorAll("[data-watermerk-medium]");
    expect(lagen).toHaveLength(1);
    expect(lagen[0]).toHaveAttribute("aria-hidden", "true");
    expect(lagen[0]).toHaveAttribute("data-watermerk-medium", "afdruk");
  });

  it("voegt een adresblok, ondertekening en bijlagen toe aan een brief", () => {
    render(
      <BriefDocument
        brief={{
          datum: "2026-11-23",
          kenmerk: "K-1",
          betreft: "Herinnering",
          aanhef: "Geachte heer,",
          inhoud: "Betaling.",
          sluiting: "Met vriendelijke groet,",
          ondertekening: "Anne",
          afzender: { naam: "De Korf", adres: "Straat 1", postcode: "1234 AB", plaats: "Utrecht", land: "NL" },
          geadresseerde: { naam: "Jansen", adres: "Laan 2", postcode: "5678 CD", plaats: "Almere", land: "NL" },
        }}
        ondertekening={<span>Handtekening</span>}
        bijlagen={["Factuur", "Specificatie"]}
      />,
    );
    expect(screen.getByText("Handtekening")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Bijlagen" })).toBeInTheDocument();
    render(<Adresblok naam="Jansen" adres="Laan 2" postcode="5678 CD" plaats="Almere" land="BE" />);
    expect(screen.getByText("BE")).toBeInTheDocument();
  });

  it("voegt zoom en een vergelijkingsreeks aan de grafiekoptie toe", () => {
    const optie = bouwOptie({
      soort: "staaf",
      gegevens: { categorieen: ["jan"], reeksen: [{ sleutel: "a", naam: "Omzet", waarden: ["10"] }] },
      bewegen: false,
      zoom: true,
    });
    expect(optie?.dataZoom).toBeDefined();
    expect(Array.isArray(optie?.series)).toBe(true);
  });

  it("waarschuwt bij weinig contrast en valideert een hexkleur", async () => {
    const gebruiker = userEvent.setup();
    const wijzig = vi.fn();
    render(<KleurKiezer items={[{ sleutel: "omzet", naam: "Omzet" }]} kleuren={{ omzet: "#ffe08a" }} onWijzig={wijzig} />);
    expect(screen.getByText("Weinig contrast")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Gebruik #/ })).toBeInTheDocument();
    const hex = screen.getByLabelText("Hexkleur van Omzet");
    await gebruiker.clear(hex);
    await gebruiker.type(hex, "geen");
    await gebruiker.tab();
    expect(screen.getByRole("alert")).toHaveTextContent("hexkleur");
  });

  it("biedt een verticale lijstvariant met teller", () => {
    function Proef() {
      const [boven, setBoven] = useState([{ id: "a" }, { id: "b" }]);
      return (
        <SleepZones
          variant="lijst"
          boven={boven}
          onder={[{ id: "c" }]}
          plekken={3}
          onWijzig={(ids) => {
            setBoven(ids.map((id) => ({ id })));
          }}
          renderItem={(item) => <span>{item.id}</span>}
          naam={(item) => item.id}
          teksten={{
            boven: "Boven",
            onder: "Onder",
            legePlek: "Leeg",
            ondersteLeeg: "Niets",
            greep: "Greep {naam}",
            instructie: "Sleep",
            opgepakt: "Opgepakt {naam}",
            verplaatst: "Verplaatst {naam} naar {doel}",
            neergezet: "Neergezet {naam}",
            geannuleerd: "Geannuleerd {naam}",
            vol: "Vol",
          }}
        />
      );
    }
    const { container } = render(<Proef />);
    expect(screen.getByText("2 van 3 plekken bezet")).toBeInTheDocument();
    expect(container.querySelector("[data-testid='zone-boven']")).toHaveClass("flex-col");
  });
});
