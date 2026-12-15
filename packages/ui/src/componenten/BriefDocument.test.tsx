import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ZakelijkeBrief } from "../contracten";
import { BriefDocument } from "./BriefDocument";

const VOORBEELD_BRIEF: ZakelijkeBrief = {
  afzender: {
    naam: "Studio Noord BV",
    adres: "Herengracht 100",
    postcode: "1015 BS",
    plaats: "Amsterdam",
    land: "NL",
    kvk: "12345678",
    btwId: "NL123456789B01",
    iban: "NL91ABNA0417164300",
    email: "info@studionoord.nl",
    telefoon: "020-1234567",
  },
  geadresseerde: {
    naam: "Bakkerij De Korst",
    terAttentieVan: "Mevr. De Vries",
    adres: "Kerkstraat 12",
    postcode: "3511 AA",
    plaats: "Utrecht",
    land: "NL",
  },
  datum: "2026-11-27",
  kenmerk: "BRF-2026-01",
  betreft: "Bevestiging prijsafspraak 2027",
  aanhef: "Geachte mevrouw De Vries,",
  inhoud: "Hierbij bevestigen wij de gemaakte afspraken voor het komende boekjaar.",
  sluiting: "Met vriendelijke groet,",
  ondertekening: "J. Jansen",
  factuurNummer: "2026-0042",
  openstaandBedrag: "€ 1.210,00",
  incassokostenBedrag: "€ 181,50",
  vervalDatum: "14-11-2026",
};

const GELDIG_PNG_LOGO =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

describe("BriefDocument", () => {
  it("rendert gelokaliseerde documentlabels voor NL, BE, DE en EU", () => {
    const { rerender } = render(
      <BriefDocument brief={VOORBEELD_BRIEF} regio="NL" bijlagen={["Specificatie.pdf"]} />,
    );
    expect(screen.getAllByText(/KvK: 12345678/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Betreft: Bevestiging prijsafspraak 2027/)).toBeInTheDocument();
    expect(screen.getByText(/Ons kenmerk:/)).toBeInTheDocument();
    expect(screen.getByText("Overzicht vordering")).toBeInTheDocument();

    rerender(<BriefDocument brief={VOORBEELD_BRIEF} regio="BE" bijlagen={["Specificatie.pdf"]} />);
    expect(screen.getAllByText(/KBO: 12345678/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Btw-nr\.: NL123456789B01/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Schadebeding \/ invorderingskosten:/)).toBeInTheDocument();

    rerender(<BriefDocument brief={VOORBEELD_BRIEF} regio="DE" bijlagen={["Specificatie.pdf"]} />);
    expect(screen.getAllByText(/HRB: 12345678/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/USt-IdNr\.: NL123456789B01/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Betreff: Bevestiging prijsafspraak 2027/)).toBeInTheDocument();
    expect(screen.getByText(/Unser Zeichen:/)).toBeInTheDocument();
    expect(screen.getByText("Forderungsübersicht")).toBeInTheDocument();
    expect(screen.getByText("Anlagen")).toBeInTheDocument();

    rerender(<BriefDocument brief={VOORBEELD_BRIEF} regio="EU" bijlagen={["Specificatie.pdf"]} />);
    expect(screen.getAllByText(/Reg\. No\.: 12345678/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/VAT ID: NL123456789B01/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Subject: Bevestiging prijsafspraak 2027/)).toBeInTheDocument();
    expect(screen.getByText(/Our reference:/)).toBeInTheDocument();
    expect(screen.getByText("Statement of claim")).toBeInTheDocument();
    expect(screen.getByText("Enclosures")).toBeInTheDocument();
  });

  it("past ActieveHuisstijl-tokens en veilig PNG-logo toe en weigert externe logo-URLs", () => {
    const { container, rerender } = render(
      <BriefDocument
        brief={VOORBEELD_BRIEF}
        huisstijl={{
          primaireKleur: "#1e3a8a",
          accentKleur: "#0f766e",
          lettertype: "serif",
          margeMm: 22,
          kopLayout: "gecentreerd",
          voetnoot: "Statutair gevestigd te Amsterdam",
          logoDataUrl: GELDIG_PNG_LOGO,
        }}
      />,
    );

    const artikel = container.querySelector("article.briefdocument") as HTMLElement;
    expect(artikel).toBeTruthy();
    expect(artikel.style.fontFamily).toContain("Georgia");
    expect(artikel.style.padding).toBe("22mm");

    const logo = container.querySelector("img.document-logo") as HTMLImageElement;
    expect(logo).toBeTruthy();
    expect(logo.getAttribute("src")).toBe(GELDIG_PNG_LOGO);
    expect(screen.getByText("Statutair gevestigd te Amsterdam")).toBeInTheDocument();

    const kopNaam = screen.getAllByText("Studio Noord BV")[0] as HTMLElement;
    expect(kopNaam.style.color).toBe("rgb(30, 58, 138)");

    // Externe URL wordt genegeerd (SJ-13).
    rerender(
      <BriefDocument
        brief={VOORBEELD_BRIEF}
        huisstijl={{
          primaireKleur: "#1e3a8a",
          logoDataUrl: "https://example.com/tracker.png",
        }}
      />,
    );
    expect(container.querySelector("img.document-logo")).toBeNull();
  });

  it("respecteert zichtbaarheid en volgorde van optionele onderdelen in briefIndeling", () => {
    const { container } = render(
      <BriefDocument
        brief={VOORBEELD_BRIEF}
        huisstijl={{ logoDataUrl: GELDIG_PNG_LOGO, voetnoot: "Voettekst zichtbaar?" }}
        briefIndeling={{
          secties: [
            { id: "logo", zichtbaar: false },
            { id: "briefhoofd", zichtbaar: true },
            { id: "adresblok", zichtbaar: true },
            { id: "datum_kenmerk", zichtbaar: true },
            { id: "betreft", zichtbaar: true },
            { id: "aanhef_inhoud", zichtbaar: true },
            { id: "vordering_overzicht", zichtbaar: false },
            { id: "ondertekening", zichtbaar: true },
            { id: "bijlagen", zichtbaar: false },
            { id: "voettekst", zichtbaar: false },
          ],
        }}
        bijlagen={["Bijlage A.pdf"]}
      />,
    );

    expect(container.querySelector("img.document-logo")).toBeNull();
    expect(screen.queryByText("Overzicht vordering")).toBeNull();
    expect(screen.queryByText("Bijlage A.pdf")).toBeNull();
    expect(screen.queryByText("Voettekst zichtbaar?")).toBeNull();
  });

  it("rendert Franstalige Belgische (fr) en Duitse (de) brieven met regioRegisters en onderdrukt KvK buiten NL", () => {
    const { rerender } = render(
      <BriefDocument
        brief={{
          ...VOORBEELD_BRIEF,
          afzender: {
            ...VOORBEELD_BRIEF.afzender,
            naam: "Cabinet Van der Meer SRL",
            land: "BE",
            btwId: "BE0412.345.678",
          },
        }}
        regio="BE"
        taal="fr"
        huisstijl={{
          toonKvk: false,
          regioProfiel: "BE",
          documentTaal: "fr",
          regioRegisters: {
            kboNummer: "0412345678",
            rprRechtbank: "RPM Bruxelles",
          },
        }}
        bijlagen={["Annexe.pdf"]}
      />,
    );

    expect(screen.queryByText(/12345678/)).toBeNull();
    expect(screen.getAllByText(/BCE \/ KBO: 0412\.345\.678/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/RPM Bruxelles/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Objet: Bevestiging prijsafspraak 2027/)).toBeInTheDocument();
    expect(screen.getByText(/Notre référence:/)).toBeInTheDocument();
    expect(screen.getByText("Aperçu de la créance")).toBeInTheDocument();
    expect(screen.getByText("Annexes")).toBeInTheDocument();
    expect(screen.getByText(/Code de droit économique, Livre III, art\. III\.25/)).toBeInTheDocument();

    rerender(
      <BriefDocument
        brief={{
          ...VOORBEELD_BRIEF,
          afzender: {
            ...VOORBEELD_BRIEF.afzender,
            naam: "Weber & Partner GmbH",
            land: "DE",
            btwId: "DE298451203",
          },
        }}
        regio="DE"
        taal="de"
        huisstijl={{
          toonKvk: false,
          regioProfiel: "DE",
          documentTaal: "de",
          regioRegisters: {
            handelsregister: "HRB 204812 B",
            registergericht: "Amtsgericht Charlottenburg",
            geschaeftsfuehrer: "Dr. H. Weber",
            steuernummer: "27/451/08152",
          },
        }}
      />,
    );

    expect(screen.queryByText(/12345678/)).toBeNull();
    expect(screen.getAllByText(/HRB 204812 B/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Amtsgericht Charlottenburg/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Geschäftsführung: Dr\. H\. Weber/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/27\/451\/08152/).length).toBeGreaterThan(0);
  });

  it("klemt middentoon-merkkleur voor 12pt Betreft in OKLCH, houdt grote kop intact en zet vorderingkop in donkere inkt (HUI-B3, HUI-B4)", () => {
    const { container, rerender } = render(
      <BriefDocument
        brief={VOORBEELD_BRIEF}
        huisstijl={{
          primaireKleur: "#0284c7",
          accentKleur: "#e0f2fe",
        }}
      />,
    );

    const kopNaam = screen.getAllByText("Studio Noord BV")[0] as HTMLElement;
    expect(kopNaam.style.color).toBe("rgb(2, 132, 199)");

    const betreftKop = screen.getByRole("heading", { level: 1, name: /Betreft:/ });
    expect(betreftKop.style.color).toBe("rgb(0, 125, 188)");

    const vorderingKop = screen.getByRole("heading", { level: 2, name: "Overzicht vordering" });
    expect(vorderingKop.style.color).toBe("rgb(27, 27, 27)");
    const vorderingKader = vorderingKop.parentElement as HTMLElement;
    expect(vorderingKader.style.borderColor).toBe("rgb(224, 242, 254)");
    expect(container.querySelector("article.sjabloon-document-preview")).not.toBeNull();

    // Onder 3:1 valt alle tekst terug op neutrale donkere inkt (#1b1b1b), terwijl randen de gekozen kleur behouden.
    rerender(
      <BriefDocument
        brief={VOORBEELD_BRIEF}
        huisstijl={{
          primaireKleur: "#e0f2fe",
          accentKleur: "#fef3c7",
        }}
      />,
    );
    expect((screen.getAllByText("Studio Noord BV")[0] as HTMLElement).style.color).toBe("rgb(27, 27, 27)");
    expect(screen.getByRole("heading", { level: 1, name: /Betreft:/ }).style.color).toBe("rgb(27, 27, 27)");
  });

  it("rendert huisstijl.kopregel onder afzender.naam en onderdrukt duplicaten of lege waarden", () => {
    const { rerender } = render(
      <BriefDocument
        brief={VOORBEELD_BRIEF}
        huisstijl={{ kopregel: "Strategisch Advies & Administratie" }}
      />,
    );
    expect(screen.getByTestId("brief-kopregel")).toHaveTextContent(
      "Strategisch Advies & Administratie",
    );

    rerender(
      <BriefDocument
        brief={VOORBEELD_BRIEF}
        huisstijl={{ kopregel: "  studio noord bv  " }}
      />,
    );
    expect(screen.queryByTestId("brief-kopregel")).toBeNull();

    rerender(<BriefDocument brief={VOORBEELD_BRIEF} huisstijl={{ kopregel: "   " }} />);
    expect(screen.queryByTestId("brief-kopregel")).toBeNull();
  });

  it("past gedeeld A4DocumentBlad-afdrukcontract en print-layoutregels toe en verbergt waarschuwingen op papier", () => {
    const { container, rerender } = render(
      <BriefDocument
        brief={{ ...VOORBEELD_BRIEF, inhoud: "Openstaand bedrag: {ontbrekend_veld}" }}
        huisstijl={{ margeMm: 25, kopLayout: "standaard" }}
      />,
    );

    const artikel = container.querySelector("article.briefdocument") as HTMLElement;
    expect(artikel).toHaveAttribute("data-a4-blad", "");
    expect(artikel).toHaveClass(
      "briefdocument",
      "sjabloon-document-preview",
      "max-w-[210mm]",
      "min-h-[297mm]",
      "print:min-h-0",
      "print:max-w-none",
      "print:p-0",
      "print:border-0",
      "print:shadow-none",
      "print:rounded-none",
    );
    expect(artikel.style.padding).toBe("25mm");

    // Waarschuwingsbanner voor niet-ingevulde variabelen is verborgen op papier.
    const melding = screen.getByRole("alert");
    expect(melding.closest(".print\\:hidden")).not.toBeNull();

    // DIN 5008 adres- en datumraster en uitlijning blijven overeind op afdrukbreedte.
    const datumKenmerk = container.querySelector('[data-brief-sectie="datum_kenmerk"]') as HTMLElement;
    expect(datumKenmerk).toHaveClass("print:text-right");
    expect(datumKenmerk.parentElement).toHaveClass("print:grid-cols-2");

    // Briefhoofd houdt zijn kolom-/rij-uitlijning bij 25mm paginamarge.
    const briefhoofd = container.querySelector('[data-brief-sectie="briefhoofd"]') as HTMLElement;
    expect(briefhoofd).toHaveClass("print:flex-row");
    const metaBlok = briefhoofd.lastElementChild as HTMLElement;
    expect(metaBlok).toHaveClass("print:text-right");

    rerender(
      <BriefDocument
        brief={VOORBEELD_BRIEF}
        huisstijl={{ kopLayout: "gecentreerd" }}
      />,
    );
    const gecentreerdHoofd = container.querySelector('[data-brief-sectie="briefhoofd"]') as HTMLElement;
    expect(gecentreerdHoofd).toHaveClass("print:flex-col", "print:items-center", "print:text-center");

    rerender(
      <BriefDocument
        brief={VOORBEELD_BRIEF}
        huisstijl={{ kopLayout: "links" }}
      />,
    );
    const linksHoofd = container.querySelector('[data-brief-sectie="briefhoofd"]') as HTMLElement;
    expect(linksHoofd).toHaveClass("print:flex-col", "print:items-start", "print:text-left");
  });
});
