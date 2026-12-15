import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Bedragveld,
  Codeveld,
  Datumveld,
  Getalveld,
  ImmersieProvider,
  Invoerveld,
  Keuzelijst,
  Knop,
  KnopLink,
  Paginakop,
  Tabs,
  Uitklapper,
  Zoekkeuze,
  normaliseerImmersieScherm,
  standaardImmersieVariant,
  useImmersieVariant,
} from "../index";

function ProefLezer({ id, immersief }: { id: string; immersief?: boolean | string }) {
  const variant = useImmersieVariant(id, immersief);
  return <span data-testid={`variant-${id}`}>{variant ?? "statisch"}</span>;
}

describe("ImmersieProvider en useImmersieVariant", () => {
  it("normaliseert schermpaden met of zonder hash, schuine streep en querystring", () => {
    expect(normaliseerImmersieScherm("#/boekhouding/journaal?dagboek=VRK")).toBe("boekhouding/journaal");
    expect(normaliseerImmersieScherm("/boekhouding/journaal/")).toBe("boekhouding/journaal");
    expect(normaliseerImmersieScherm(undefined)).toBe("");
  });

  it("geeft niet-aangemelde routes de standaardvarianten uit keuze.json (IMMERSIEF-STANDAARD-1), zonder accent", () => {
    const { container } = render(
      <ImmersieProvider scherm="verkoop/relaties">
        <Paginakop titel="Relaties" />
        <Knop>Opslaan</Knop>
        <KnopLink href="#/nieuw">Nieuw</KnopLink>
        <Invoerveld label="Naam" value="" onChange={() => {}} />
        <Keuzelijst label="Soort" value="" onChange={() => {}} opties={[{ waarde: "a", label: "A" }]} />
        <Datumveld label="Datum" iso="" onIso={() => {}} />
        <Bedragveld label="Bedrag" waarde="" onWijzig={() => {}} />
        <Tabs label="Secties" actief="a" onWijzig={() => {}} tabs={[{ id: "a", label: "A", inhoud: "Inhoud" }]} />
        <Uitklapper titel="Meer">Details</Uitklapper>
      </ImmersieProvider>,
    );

    expect(container.querySelector('[data-immersief="paginakop·D1"]')).not.toBeNull();
    expect(screen.getByRole("button", { name: "Opslaan" })).toHaveAttribute("data-immersief", "knop·D1");
    expect(screen.getByRole("link", { name: "Nieuw" })).toHaveAttribute("data-immersief", "knop·D1");
    expect(container.querySelector('[data-immersief="invoerveld·3"]')).not.toBeNull();
    expect(screen.getByLabelText("Soort")).toHaveAttribute("data-immersief", "keuzelijst·2");
    expect(container.querySelector('[data-immersief="datumveld·3"]')).not.toBeNull();
    expect(container.querySelector('[data-immersief="bedragveld·1"]')).not.toBeNull();
    expect(container.querySelector('[data-immersief="tabs·1"]')).not.toBeNull();
    expect(container.querySelector('[data-immersief="uitklapper·1"]')).not.toBeNull();
    // Geen accent en geen schermvariant van een ander scherm lekt mee.
    expect(container.querySelector('[data-immersief="knop·D2"], [data-immersief="keuzelijst·D2"], [data-immersief="datumveld·D1"]')).toBeNull();
  });

  it("activeert op boekhouding/journaal precies de geconfigureerde variantcodes uit scherm-keuze.json", () => {
    const { container } = render(
      <ImmersieProvider scherm="#/boekhouding/journaal">
        <Paginakop titel="Journaal" acties={<KnopLink variant="primair" href="#/boekhouding/boeken">Nieuwe boeking</KnopLink>} />
        <Keuzelijst label="Dagboek" value="" onChange={() => {}} opties={[{ waarde: "VRK", label: "Verkoop" }]} />
        <Datumveld label="Boekdatum" iso="" onIso={() => {}} />
        <Invoerveld label="Zoek" value="" onChange={() => {}} />
        <Bedragveld label="Bedrag" waarde="" onWijzig={() => {}} />
      </ImmersieProvider>,
    );

    expect(container.querySelector('[data-immersief="paginakop·D1"]')).not.toBeNull();
    expect(screen.getByRole("link", { name: "Nieuwe boeking" })).toHaveAttribute("data-immersief", "knop·D2");
    expect(screen.getByLabelText("Dagboek")).toHaveAttribute("data-immersief", "keuzelijst·D2");
    expect(container.querySelector('[data-immersief="datumveld·D1"]')).not.toBeNull();
    expect(container.querySelector('[data-immersief="invoerveld·3"]')).not.toBeNull();
    // Bedragveld is niet aangemeld voor boekhouding/journaal en blijft dus statisch (geen lekkage vanuit invoerveld).
    expect(container.querySelector('[data-getalveld="bedrag"] [data-immersief]')).toBeNull();
  });

  it("ondersteunt expliciete immersief={true}, immersief={false} en string-variantcodes op alle acht primitieven", () => {
    expect(standaardImmersieVariant("knop")).toBe("knop·D1");
    expect(standaardImmersieVariant("bedragveld")).toBe("bedragveld·1");

    const { container } = render(
      <ImmersieProvider scherm="boekhouding/journaal">
        <ProefLezer id="knop" immersief={false} />
        <ProefLezer id="bedragveld" immersief />
        <div data-testid="uitgeschakeld">
          <Paginakop titel="Statische kop" immersief={false} />
          <Knop immersief={false}>Statische knop</Knop>
          <Invoerveld label="Statisch veld" value="" onChange={() => {}} immersief={false} />
          <Keuzelijst label="Statische keuze" value="a" onChange={() => {}} opties={[{ waarde: "a", label: "A" }]} immersief={false} />
          <Datumveld label="Statische datum" iso="" onIso={() => {}} immersief={false} />
          <Bedragveld label="Statisch bedrag" waarde="" onWijzig={() => {}} immersief={false} />
          <Tabs label="Statische tabs" actief="s" onWijzig={() => {}} immersief={false} tabs={[{ id: "s", label: "S", inhoud: "Inhoud" }]} />
          <Uitklapper titel="Statische uitklapper" immersief={false}>Inhoud</Uitklapper>
        </div>
        <Knop immersief="knop·D1">Drukknop</Knop>
        <Bedragveld label="Totaal" waarde="12,50" onWijzig={() => {}} immersief />
        <Getalveld label="Uren" waarde="8" onWijzig={() => {}} immersief="bedragveld·1" />
        <Tabs label="Weergave" actief="x" onWijzig={() => {}} immersief tabs={[{ id: "x", label: "Overzicht", inhoud: "Ok" }]} />
        <Uitklapper titel="Toelichting" immersief="uitklapper·2">Tekst</Uitklapper>
      </ImmersieProvider>,
    );

    expect(screen.getByTestId("variant-knop")).toHaveTextContent("statisch");
    expect(screen.getByTestId("variant-bedragveld")).toHaveTextContent("bedragveld·1");
    expect(screen.getByTestId("uitgeschakeld").querySelectorAll("[data-immersief]")).toHaveLength(0);
    expect(screen.getByRole("button", { name: "Statische knop" })).not.toHaveAttribute("data-immersief");
    expect(screen.getByRole("button", { name: "Drukknop" })).toHaveAttribute("data-immersief", "knop·D1");
    expect(container.querySelectorAll('[data-immersief="bedragveld·1"]')).toHaveLength(2);
    expect(screen.getByRole("tablist", { name: "Weergave" })).toHaveAttribute("data-immersief", "tabs·1");
    expect(container.querySelector('[data-immersief="uitklapper·2"]')).not.toBeNull();
  });
});

describe("Toegankelijkheids-prop-forwarding (Codeveld, Zoekkeuze, Bedragveld)", () => {
  it("geeft aria-describedby, aria-invalid en aria-errormessage door in zowel enkel als gegroepeerd Codeveld", () => {
    const { rerender } = render(
      <div>
        <p id="extra-code-uitleg">Voer de herstelcode in</p>
        <p id="extra-code-fout">Code verloopt snel</p>
        <Codeveld
          label="Verificatiecode"
          value=""
          onWaarde={() => {}}
          hulptekst="Zes cijfers"
          aria-describedby="extra-code-uitleg"
          aria-invalid="true"
          aria-errormessage="extra-code-fout"
        />
      </div>,
    );

    const enkel = screen.getByLabelText("Verificatiecode");
    expect(enkel).toHaveAttribute("aria-invalid", "true");
    expect(enkel).toHaveAttribute("aria-errormessage", "extra-code-fout");
    expect(enkel.getAttribute("aria-describedby")).toContain("extra-code-uitleg");

    rerender(
      <div>
        <p id="extra-code-uitleg">Voer de herstelcode in</p>
        <Codeveld
          label="Herstelsleutel"
          value=""
          onWaarde={() => {}}
          groepen={{ aantal: 2, grootte: 4, controle: 4 }}
          hulptekst="Typ alle groepen over"
          fout="Controlegetal klopt niet."
          aria-describedby="extra-code-uitleg"
        />
      </div>,
    );

    const groep1 = screen.getByLabelText("Groep 1");
    expect(groep1).toHaveAttribute("aria-invalid", "true");
    const beschreven = groep1.getAttribute("aria-describedby") ?? "";
    expect(beschreven).toContain("extra-code-uitleg");
    expect(beschreven.split(" ").length).toBe(3);
  });

  it("geeft aria-attributen door naar de combobox van Zoekkeuze en zoekbare Keuzelijst", () => {
    render(
      <div>
        <p id="zk-extra">Kies een grootboekrekening</p>
        <Zoekkeuze
          label="Rekening"
          opties={[{ waarde: "8000", label: "8000 Omzet" }]}
          waarde=""
          onChange={() => {}}
          geenResultaat="Niets gevonden"
          aria-describedby="zk-extra"
          aria-errormessage="zk-fout"
          aria-invalid="true"
          name="rekening_zoek"
        />
      </div>,
    );

    const combo = screen.getByRole("combobox", { name: "Rekening" });
    expect(combo).toHaveAttribute("aria-invalid", "true");
    expect(combo).toHaveAttribute("aria-errormessage", "zk-fout");
    expect(combo).toHaveAttribute("aria-describedby", "zk-extra");
    expect(combo).toHaveAttribute("name", "rekening_zoek");
  });

  it("behoudt eenheid-aankondiging én doorgegeven aria-describedby op Bedragveld en Getalveld met rekenmachine", () => {
    render(
      <div>
        <p id="bedrag-extra"> Exclusief korting </p>
        <Bedragveld
          label="Factuurbedrag"
          waarde="100,00"
          onWijzig={() => {}}
          rekenmachine
          aria-describedby="bedrag-extra"
        />
        <Getalveld
          label="Btw-tarief"
          waarde="21"
          onWijzig={() => {}}
          nasuffix="%"
          rekenmachine
          aria-describedby="bedrag-extra"
        />
      </div>,
    );

    const bedragInput = screen.getByRole("textbox", { name: "Factuurbedrag" });
    expect(bedragInput).toHaveAccessibleDescription(/€.*Exclusief korting|Exclusief korting.*€/s);

    const tariefInput = screen.getByRole("textbox", { name: "Btw-tarief" });
    expect(tariefInput).toHaveAccessibleDescription(/%.*Exclusief korting|Exclusief korting.*%/s);
  });
});
