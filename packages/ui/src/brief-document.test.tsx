import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ZakelijkeBrief } from "./contracten";
import { BriefDocument } from "./componenten/BriefDocument";

const testBrief: ZakelijkeBrief = {
  afzender: {
    naam: "Mijn Bedrijf B.V.",
    adres: "Hoofdstraat 12",
    postcode: "1011 AB",
    plaats: "Amsterdam",
    kvk: "12345678",
    btwId: "NL123456789B01",
    iban: "NL91ABNA0417164300",
  },
  geadresseerde: {
    naam: "Klant Jansen",
    terAttentieVan: "Dhr. P. Jansen",
    adres: "Kerkstraat 5",
    postcode: "2500 AA",
    plaats: "Den Haag",
  },
  datum: "2026-10-16",
  kenmerk: "FACT-2026-001",
  betreft: "Betalingsherinnering factuur FACT-2026-001",
  aanhef: "Geachte heer/mevrouw Jansen,",
  inhoud: "Volgens onze administratie staat factuur FACT-2026-001 van 2026-10-01, groot € 250,00, nog open.\n\nGelieve het bedrag te voldoen.",
  sluiting: "Met vriendelijke groet,",
  ondertekening: "Mijn Bedrijf B.V.",
  factuurNummer: "FACT-2026-001",
  openstaandBedrag: "€\u00a0250,00",
  incassokostenBedrag: "€\u00a040,00",
};

describe("BriefDocument", () => {
  it("rendert de afzender-, geadresseerde- en inhoudsgegevens conform DIN 5008", () => {
    render(<BriefDocument brief={testBrief} />);

    expect(screen.getAllByText("Mijn Bedrijf B.V.").length).toBeGreaterThan(0);
    expect(screen.getByText("Klant Jansen")).toBeInTheDocument();
    expect(screen.getByText("T.a.v. Dhr. P. Jansen")).toBeInTheDocument();
    expect(screen.getByText("Betreft: Betalingsherinnering factuur FACT-2026-001")).toBeInTheDocument();
    expect(screen.getByText("Geachte heer/mevrouw Jansen,")).toBeInTheDocument();
    expect(screen.getByText(/Volgens onze administratie staat factuur FACT-2026-001/)).toBeInTheDocument();
    expect(screen.getByText("Met vriendelijke groet,")).toBeInTheDocument();
    // De bedragen staan er zoals de aanroeper ze opmaakte (formatBedrag), zonder extra euroteken.
    expect(screen.getByText("€ 250,00")).toBeInTheDocument();
    expect(screen.getByText("€ 40,00")).toBeInTheDocument();
    expect(screen.queryByText(/€\s*€/)).toBeNull();
  });

  it("toont een waarschuwing wanneer variabelen ontbreken", () => {
    const briefMetPlaceholder: ZakelijkeBrief = {
      ...testBrief,
      inhoud: "Factuur {factuurnummer} voor bedrag {ontbrekend_bedrag} is te laat.",
    };

    render(<BriefDocument brief={briefMetPlaceholder} waarschuwingen={["ontbrekend_bedrag"]} />);

    expect(screen.getByText("Sjabloonvariabelen ontbreken")).toBeInTheDocument();
    expect(screen.getAllByText(/ontbrekend_bedrag/).length).toBeGreaterThan(0);
  });

  it("toont de IBAN altijd in kop en voettekst (IBAN-BRIEF-1)", () => {
    render(<BriefDocument brief={testBrief} />);
    expect(screen.getAllByText(/NL91ABNA0417164300/).length).toBeGreaterThanOrEqual(2);
  });

  it("houdt twee kolommen bij A4-afdruk, zet vensterenvelop-marges en formatteert datums per taal/regio", () => {
    const { container } = render(
      <BriefDocument
        brief={{ ...testBrief, vervalDatum: "2026-10-30" }}
        huisstijl={{ margeMm: 18, regioProfiel: "DE", documentTaal: "de" }}
      />,
    );
    const artikel = container.querySelector("article.briefdocument") as HTMLElement;
    expect(artikel.style.getPropertyValue("--brief-pagina-marge-boven")).toBe("18mm");
    expect(artikel.style.getPropertyValue("--brief-pagina-marge-links")).toBe("18mm");

    const adresSectie = container.querySelector('[data-brief-sectie="adresblok"]') as HTMLElement;
    expect(adresSectie.parentElement?.className).toContain("print:grid-cols-2");
    expect(container.querySelector("address[data-adresblok]")).toBeInTheDocument();
    expect(artikel.textContent).toContain("16.10.2026");
    expect(artikel.textContent).toContain("30.10.2026");
  });
});
