import { describe, expect, it } from "vitest";
import {
  catalogusBriefNaarBriefSjabloon,
  contrastVerhouding,
  DONKERE_INKT,
  hexNaarOklch,
  klemOklchVoorWit,
  merkTekstKleur,
  vindOnopgelosteBriefVariabelen,
  WCAG_AA_TEKST,
  WIT_ACHTERGROND,
} from "./index";
import {
  SJABLOON_SECTOREN,
  filterSjablonen,
  kiesSectorFactuurSjabloon,
  laadSjablonenCatalogus,
  sjabloonStatus,
  telSjabloonFilterOpties,
  type DocumentSjabloon,
  type SjabloonCatalogusManifest,
  type SjabloonDocumentType,
  type SjabloonRegio,
  type SjabloonSector,
  valideerDocumentMetSjabloon,
  valideerSjabloon,
  zoekRegioBasissjabloon,
} from "./sjablonen";

const ALLE_SECTOREN: readonly SjabloonSector[] = [
  "bouw",
  "consulting",
  "zorg",
  "detailhandel",
  "transport",
  "vastgoed",
  "ict",
  "horeca",
  "landbouw",
  "energie",
  "creatief",
  "juridisch",
  "financieel",
  "onderwijs",
  "automotive",
  "industrie",
  "non_profit",
  "e_commerce",
  "freelance",
  "installatie",
  "schoonmaak",
  "beveiliging",
  "recycling",
  "cultuur",
  "persoonlijke_verzorging",
  "notaris",
  "catering",
  "uitzend",
];

const ALLE_REGIOS: readonly SjabloonRegio[] = ["NL", "BE", "DE", "EU"];

const ALLE_DOCUMENT_TYPEN: readonly SjabloonDocumentType[] = [
  "factuur",
  "creditnota",
  "offerte",
  "herinnering",
  "proforma",
  "termijnfactuur",
  "brief",
];

describe("Declaratieve Sjablonencatalogus", () => {
  it("bevat unieke, valide sjablonen met herkomst en status voor NL, BE, DE en EU", () => {
    const catalogus = laadSjablonenCatalogus();
    expect(ALLE_SECTOREN).toHaveLength(28);
    expect(SJABLOON_SECTOREN).toEqual(ALLE_SECTOREN);
    expect(catalogus.aantalSjablonen).toBe(catalogus.sjablonen.length);
    expect(catalogus.sjablonen.length).toBeGreaterThanOrEqual(
      ALLE_SECTOREN.length * ALLE_REGIOS.length * ALLE_DOCUMENT_TYPEN.length,
    );

    const ids = new Set<string>();
    const regioSet = new Set<string>();
    const sectorSet = new Set<string>();

    for (const sjabloon of catalogus.sjablonen) {
      expect(ids.has(sjabloon.id), `dubbel sjabloon-ID '${sjabloon.id}'`).toBe(false);
      ids.add(sjabloon.id);
      regioSet.add(sjabloon.regio);
      sectorSet.add(sjabloon.sector);

      expect(sjabloon.herkomst?.trim().length).toBeGreaterThan(0);
      expect(["geverifieerd", "te-valideren"]).toContain(sjabloon.status);

      const res = valideerSjabloon(sjabloon);
      expect(res.geldig, `fouten op ${sjabloon.id}: ${res.fouten.join("; ")}`).toBe(true);
      expect(res.fouten).toEqual([]);
    }

    for (const regio of ALLE_REGIOS) {
      expect(regioSet.has(regio)).toBe(true);
    }
    expect(sectorSet.size).toBe(28);
  });

  it("dekt elke combinatie van (sector, regio, documentType) over alle 28 sectoren", () => {
    const catalogus = laadSjablonenCatalogus();

    for (const sector of ALLE_SECTOREN) {
      for (const regio of ALLE_REGIOS) {
        for (const documentType of ALLE_DOCUMENT_TYPEN) {
          const lijst = filterSjablonen(catalogus, { sector, regio, documentType });
          expect(
            lijst.length,
            `lege cel voor (${sector}, ${regio}, ${documentType})`,
          ).toBeGreaterThanOrEqual(1);
          expect(valideerSjabloon(lijst[0]!).geldig).toBe(true);
        }
      }
    }
  });

  it("behoudt alle bestaande ID's 001 t/m 110 (inclusief SJ-16 starters) en 201 t/m 227", () => {
    const catalogus = laadSjablonenCatalogus();
    const ids = catalogus.sjablonen.map((s) => s.id);

    for (let n = 1; n <= 110; n++) {
      const suffix = `-${String(n).padStart(3, "0")}`;
      const match = catalogus.sjablonen.find((s) => s.id.endsWith(suffix));
      expect(match, `ontbrekend bestaand ID met achtervoegsel ${suffix}`).toBeDefined();
      expect(valideerSjabloon(match!).geldig).toBe(true);
    }

    for (let n = 201; n <= 227; n++) {
      const suffix = `-${String(n).padStart(3, "0")}`;
      const match = catalogus.sjablonen.find((s) => s.id.endsWith(suffix));
      expect(match, `ontbrekend brief-ID met achtervoegsel ${suffix}`).toBeDefined();
      expect(match!.documentType).toBe("brief");
      expect(valideerSjabloon(match!).geldig).toBe(true);
    }

    expect(ids).toContain("nl-bouw-001");
    expect(ids).toContain("nl-bouw-g-rekening-geavanceerd-101");
    expect(ids).toContain("nl-notaris-109");
    expect(ids).toContain("nl-catering-110");

    for (const sector of ["notaris", "catering"] as const) {
      const lijst = filterSjablonen(catalogus, { sector, regio: "NL", documentType: "factuur" });
      expect(lijst.length).toBeGreaterThanOrEqual(1);
      expect(valideerSjabloon(lijst[0]!).geldig).toBe(true);
    }
  });

  it("bevat gespecialiseerde NL non-profit factuursjablonen voor contributie en fondswerving zonder Peppol O bij btw-nummers", () => {
    const catalogus = laadSjablonenCatalogus();
    const nonProfitFacturen = filterSjablonen(catalogus, {
      sector: "non_profit",
      regio: "NL",
      documentType: "factuur",
    });

    expect(nonProfitFacturen.length).toBeGreaterThanOrEqual(2);

    const contributie = nonProfitFacturen.find((s) => s.id === "nl-non-profit-contributie");
    const fondswerving = nonProfitFacturen.find((s) => s.id === "nl-non-profit-fondswerving");
    expect(contributie).toBeDefined();
    expect(fondswerving).toBeDefined();

    expect(contributie!.status).toBe("te-valideren");
    expect(fondswerving!.status).toBe("te-valideren");
    expect(contributie!.statutaireMededelingen.join(" ")).toMatch(/art\.\s*11 lid 1 onderdeel t/i);
    expect(fondswerving!.herkomst).toContain("data/belasting/btw-parameters.csv");
    expect(fondswerving!.statutaireMededelingen.join(" ")).toMatch(/wettelijke jaarplafonds van het betreffende kalenderjaar/i);
    expect(fondswerving!.statutaireMededelingen.join(" ")).toMatch(/01-01-2026 t\/m 31-12-2026/);
    expect(fondswerving!.statutaireMededelingen.join(" ")).toMatch(/68\.067/);
    expect(fondswerving!.statutaireMededelingen.join(" ")).toMatch(/22\.689/);

    for (const s of nonProfitFacturen) {
      expect(s.peppolMapping).toBeDefined();
      expect(s.peppolMapping!.btwCategorieCode).not.toBe("O");
    }

    // Valideer dat Peppol-categorie 'O' gecombineerd met btw-schema door valideerSjabloon wordt afgewezen (BR-O-02).
    const ongeldigPeppolO = {
      ...contributie!,
      peppolMapping: {
        ...contributie!.peppolMapping!,
        btwCategorieCode: "O" as unknown as "E",
      },
    };
    const resPeppolO = valideerSjabloon(ongeldigPeppolO);
    expect(resPeppolO.geldig).toBe(false);
    expect(resPeppolO.fouten.some((f) => f.includes("BR-O-02"))).toBe(true);
  });

  it("bevat Wtta uitzend-sjablonen met optionele G-rekening, instelbare btw-grondslag en geen vrijwaringsclaim", () => {
    const catalogus = laadSjablonenCatalogus();
    const uitzendFacturen = filterSjablonen(catalogus, {
      sector: "uitzend",
      regio: "NL",
      documentType: "factuur",
    });

    expect(uitzendFacturen.length).toBeGreaterThanOrEqual(2);

    const wttaSjabloon = uitzendFacturen.find((s) => s.id === "nl-uitzend-g-rekening-wtta")!;
    expect(wttaSjabloon).toBeDefined();
    expect(wttaSjabloon.status).toBe("te-valideren");
    expect(wttaSjabloon.schema.required).not.toContain("gRekeningIban");
    expect(wttaSjabloon.schema.required).not.toContain("gRekeningPercentage");
    expect(wttaSjabloon.schema.properties.gRekeningGrondslag?.enum).toEqual([
      "exclusief_btw",
      "inclusief_btw",
    ]);

    const mededelingen = wttaSjabloon.statutaireMededelingen.join(" ");
    expect(mededelingen).toMatch(/geen juridische vrijwaring/i);
    expect(mededelingen).toMatch(/34a Invorderingswet 1990/i);
    expect(mededelingen).toMatch(/inclusief of exclusief btw/i);

    // Geldig zowel zonder als met optionele G-rekeninggegevens.
    expect(
      valideerDocumentMetSjabloon(wttaSjabloon, {
        factuurnummer: "U2026-001",
        factuurdatum: "2026-11-01",
      }).geldig,
    ).toBe(true);
    expect(
      valideerDocumentMetSjabloon(wttaSjabloon, {
        factuurnummer: "U2026-002",
        factuurdatum: "2026-11-01",
        gRekeningIban: "NL91ABNA0417164300",
        gRekeningPercentage: 35,
        gRekeningGrondslag: "inclusief_btw",
      }).geldig,
    ).toBe(true);
  });

  it("weigert sjablonen zonder herkomst of met ongeldige validatiestatus (D8)", () => {
    const catalogus = laadSjablonenCatalogus();
    const basis = catalogus.sjablonen[0]!;

    const zonderHerkomst = valideerSjabloon({ ...basis, herkomst: "" });
    expect(zonderHerkomst.geldig).toBe(false);
    expect(zonderHerkomst.fouten.some((f) => f.includes("Herkomstvermelding"))).toBe(true);

    const zonderStatus = valideerSjabloon({ ...basis, status: undefined });
    expect(zonderStatus.geldig).toBe(false);
    expect(zonderStatus.fouten.some((f) => f.includes("validatiestatus"))).toBe(true);
  });

  it("valideert zuivere Peppol categorie O (VATEX-EU-O zonder btw-nummers) en weigert ongeldige combinaties (BR-O-02 / BR-O-10)", () => {
    const catalogus = laadSjablonenCatalogus();
    const basis = catalogus.sjablonen.find((s) => s.id === "nl-non-profit-contributie")!;
    expect(basis).toBeDefined();

    const zuiverBuitenBtw: DocumentSjabloon = {
      ...basis,
      id: "test-zuiver-buiten-btw-o",
      layout: { ...basis.layout, toonViesVerificatie: false },
      peppolMapping: {
        btwCategorieCode: "O",
        btwSchemeId: "",
        vrijstellingRedenCode: "VATEX-EU-O",
        vrijstellingRedenTekst: "Buiten de heffing van omzetbelasting",
        betaalwijzeCode: "30",
      },
    };
    expect(valideerSjabloon(zuiverBuitenBtw).geldig).toBe(true);

    // Zonder reden of met btwSchemeId / verkeerde code / VIES faalt validatie.
    expect(
      valideerSjabloon({
        ...zuiverBuitenBtw,
        peppolMapping: { btwCategorieCode: "O", btwSchemeId: "", betaalwijzeCode: "30" },
      }).geldig,
    ).toBe(false);
    expect(
      valideerSjabloon({
        ...zuiverBuitenBtw,
        peppolMapping: {
          btwCategorieCode: "O",
          btwSchemeId: "",
          vrijstellingRedenCode: "VATEX-EU-AE",
          betaalwijzeCode: "30",
        },
      }).geldig,
    ).toBe(false);
    expect(
      valideerSjabloon({
        ...zuiverBuitenBtw,
        layout: { ...zuiverBuitenBtw.layout, toonViesVerificatie: true },
      }).geldig,
    ).toBe(false);

    // Wtta uitzend bevat geen BSN-velden.
    const wtta = catalogus.sjablonen.find((s) => s.id === "nl-uitzend-g-rekening-wtta")!;
    expect(Object.keys(wtta.schema.properties).join(" ").toLowerCase()).not.toContain("bsn");
  });

  it("filtert sjablonen, berekent exacte filtertellers, biedt regionale terugval en kiest standaard-btw sectorfacturen", () => {
    const catalogus = laadSjablonenCatalogus();

    const bouwNL = filterSjablonen(catalogus, { sector: "bouw", regio: "NL" });
    expect(bouwNL.length).toBeGreaterThan(0);
    expect(bouwNL.every((s) => s.sector === "bouw" && s.regio === "NL")).toBe(true);

    const beIntra = filterSjablonen(catalogus, { regio: "BE", zoektekst: "intracommunautaire" });
    expect(beIntra.every((s) => s.regio === "BE")).toBe(true);

    const off = filterSjablonen(catalogus, { documentType: "offerte" });
    expect(off.length).toBeGreaterThan(0);
    expect(off.every((s) => s.documentType === "offerte")).toBe(true);

    // Tellers komen exact overeen met de losse filterresultaten.
    const tellingen = telSjabloonFilterOpties(catalogus, {
      sector: "catering",
      regio: "DE",
      documentType: "termijnfactuur",
    });
    expect(tellingen.perRegio.DE).toBe(
      filterSjablonen(catalogus, { sector: "catering", regio: "DE", documentType: "termijnfactuur" }).length,
    );
    expect(tellingen.perRegio.NL).toBe(
      filterSjablonen(catalogus, { sector: "catering", regio: "NL", documentType: "termijnfactuur" }).length,
    );
    expect(tellingen.perDocumentType.factuur).toBe(
      filterSjablonen(catalogus, { sector: "catering", regio: "DE", documentType: "factuur" }).length,
    );
    expect(tellingen.perSector.alle).toBe(
      filterSjablonen(catalogus, { sector: "alle", regio: "DE", documentType: "termijnfactuur" }).length,
    );

    // Zoekopdracht die binnen (catering, DE) 0 treffers heeft maar elders in DE wel voorkomt valt terug op DE.
    const deZoekTerugval = zoekRegioBasissjabloon(catalogus, {
      sector: "catering",
      regio: "DE",
      documentType: "factuur",
      zoektekst: "§ 13b",
    });
    expect(deZoekTerugval).not.toBeNull();
    expect(deZoekTerugval?.regio).toBe("DE");

    // In een deelcatalogus zonder buitenlandse sectorcellen kiest zoekRegioBasissjabloon het geverifieerde basissjabloon.
    const deelCatalogus: SjabloonCatalogusManifest = {
      ...catalogus,
      sjablonen: catalogus.sjablonen
        .filter((s) => !(s.regio === "DE" && s.sector === "catering"))
        .map((s) => (s.id === "de-creatief-061" ? { ...s, status: "geverifieerd" as const } : s)),
    };
    deelCatalogus.aantalSjablonen = deelCatalogus.sjablonen.length;
    const deTerugval = zoekRegioBasissjabloon(deelCatalogus, {
      sector: "catering",
      regio: "DE",
      documentType: "factuur",
    });
    expect(deTerugval?.id).toBe("de-creatief-061");
    expect(sjabloonStatus(deTerugval!)).toBe("geverifieerd");
    expect(deTerugval?.layout.toonGAccount).toBe(false);

    // Bij bestaande exacte resultaten of onbekende zoektekst geen terugval.
    expect(zoekRegioBasissjabloon(catalogus, { sector: "catering", regio: "NL", documentType: "factuur" })).toBeNull();
    expect(
      zoekRegioBasissjabloon(catalogus, {
        sector: "catering",
        regio: "DE",
        documentType: "factuur",
        zoektekst: "onbestaandezoekterm999",
      }),
    ).toBeNull();

    // Sector-specifieke NL-factuurkeuze voor huisstijlvoorbeelden verkiest geverifieerde S-btw boven margeregeling/KOR.
    for (const sector of SJABLOON_SECTOREN) {
      const gekozen = kiesSectorFactuurSjabloon(catalogus.sjablonen, sector);
      expect(gekozen?.sector).toBe(sector);
      expect(gekozen?.regio).toBe("NL");
      expect(gekozen?.documentType).toBe("factuur");
    }
    expect(kiesSectorFactuurSjabloon(catalogus.sjablonen, "detailhandel")?.id).toBe("nl-detailhandel-factuur");
    expect(kiesSectorFactuurSjabloon(catalogus.sjablonen, "freelance")?.id).toBe("nl-freelance-019");
    expect(kiesSectorFactuurSjabloon(catalogus.sjablonen, "notaris")?.id).toBe("nl-notaris-109");
  });

  it("valideert documentinvoer tegen het JSON Schema van een sjabloon", () => {
    const catalogus = laadSjablonenCatalogus();
    const gRekeningSjabloon = catalogus.sjablonen.find((s) => s.id === "nl-bouw-g-rekening-geavanceerd-101")!;
    expect(gRekeningSjabloon).toBeDefined();

    // Geldige data
    const geldigeData = {
      factuurnummer: "F2026-001",
      factuurdatum: "2026-10-16",
      gRekeningIban: "NL91ABNA0417123456",
      gRekeningPercentage: 35,
    };
    const resGeldig = valideerDocumentMetSjabloon(gRekeningSjabloon, geldigeData);
    expect(resGeldig.geldig).toBe(true);

    // Ongeldige data (verplicht veld gRekeningIban ontbreekt)
    const ongeldigeData = {
      factuurnummer: "F2026-001",
      factuurdatum: "2026-10-16",
    };
    const resOngeldig = valideerDocumentMetSjabloon(gRekeningSjabloon, ongeldigeData);
    expect(resOngeldig.geldig).toBe(false);
    expect(resOngeldig.fouten.some((f) => f.includes("gRekeningIban"))).toBe(true);
  });

  it("bevat briefsjablonen voor NL, BE, DE, EU en alle 28 sectoren zonder verplichte Peppol-mapping", () => {
    const catalogus = laadSjablonenCatalogus();
    const brieven = filterSjablonen(catalogus, { documentType: "brief" });
    expect(brieven.length).toBeGreaterThanOrEqual(ALLE_SECTOREN.length * ALLE_REGIOS.length);

    for (const regio of ALLE_REGIOS) {
      const perRegio = filterSjablonen(catalogus, { documentType: "brief", regio });
      expect(perRegio.length, `regio ${regio}`).toBeGreaterThanOrEqual(ALLE_SECTOREN.length);
    }

    for (const sector of ALLE_SECTOREN) {
      const perSector = filterSjablonen(catalogus, { documentType: "brief", sector });
      expect(perSector.length, `sector ${sector}`).toBeGreaterThanOrEqual(ALLE_REGIOS.length);
    }

    for (const briefDoc of brieven) {
      expect(briefDoc.peppolMapping).toBeUndefined();
      expect(valideerSjabloon(briefDoc).geldig).toBe(true);
      const omgezet = catalogusBriefNaarBriefSjabloon(briefDoc);
      expect(omgezet).not.toBeNull();
      expect(omgezet?.inhoud).not.toMatch(/dagtekening|na heden|na verzending/i);
    }

    // Voor factuurdocumenten blijft Peppol UBL-mapping verplicht.
    const factuurZonderPeppol = { ...catalogus.sjablonen[0]!, peppolMapping: undefined };
    const foutFactuur = valideerSjabloon(factuurZonderPeppol);
    expect(foutFactuur.geldig).toBe(false);
    expect(foutFactuur.fouten).toContain("Peppol UBL-mapping ontbreekt.");

    expect(
      vindOnopgelosteBriefVariabelen("Betreft {kenmerk}", "Geachte {naam}, bedrag {bedrag} en {naam}"),
    ).toEqual(["kenmerk", "naam", "bedrag"]);
  });

  it("waarborgt >= 4,5:1 contrast voor alle catalogussjablonen en weigert te lichte primaire kleuren", () => {
    const catalogus = laadSjablonenCatalogus();
    expect(catalogus.sjablonen).toHaveLength(catalogus.aantalSjablonen);
    expect(catalogus.sjablonen.length).toBeGreaterThanOrEqual(
      ALLE_SECTOREN.length * ALLE_REGIOS.length * ALLE_DOCUMENT_TYPEN.length,
    );

    for (const s of catalogus.sjablonen) {
      expect(
        contrastVerhouding(s.layout.primaireKleur, WIT_ACHTERGROND),
        `${s.id} (${s.layout.primaireKleur})`,
      ).toBeGreaterThanOrEqual(WCAG_AA_TEKST);
    }

    expect(catalogus.sjablonen.find((s) => s.id === "nl-kor-vrijgesteld-105")?.layout.primaireKleur).toBe("#0369a1");
    expect(catalogus.sjablonen.find((s) => s.id === "be-schoonmaak-brief-herinnering-214")?.layout.primaireKleur).toBe(
      "#0369a1",
    );

    // Middentoon als primaire kleur in een nieuw catalogussjabloon wordt geweigerd; lichte accentkleur blijft toegestaan.
    const basis = catalogus.sjablonen[0]!;
    const teLichtPrimair = valideerSjabloon({
      ...basis,
      layout: { ...basis.layout, primaireKleur: "#0284c7" },
    });
    expect(teLichtPrimair.geldig).toBe(false);
    expect(teLichtPrimair.fouten.some((f) => f.includes("4,5:1"))).toBe(true);

    const lichtAccentWelGeldig = valideerSjabloon({
      ...basis,
      layout: { ...basis.layout, primaireKleur: "#0369a1", accentKleur: "#e0f2fe" },
    });
    expect(lichtAccentWelGeldig.geldig).toBe(true);
  });

  it("klemt lichtheid perceptueel in OKLCH zonder tintverschuiving en komt overeen met de Rust-testvectoren", () => {
    const vectoren: ReadonlyArray<[string, string, string, string]> = [
      ["#0284c7", "#007dbc", "#007dbc", "#0284c7"],
      ["#0284C7", "#007dbc", "#007dbc", "#0284c7"],
      ["#0ea5e9", "#007eb5", DONKERE_INKT, DONKERE_INKT],
      ["#10b981", "#00875d", DONKERE_INKT, DONKERE_INKT],
      ["#f59e0b", "#a76900", DONKERE_INKT, DONKERE_INKT],
      ["#f97316", "#c35600", DONKERE_INKT, DONKERE_INKT],
      ["#06b6d4", "#008299", DONKERE_INKT, DONKERE_INKT],
      ["#8b5cf6", "#8757f1", "#8757f1", "#8b5cf6"],
      ["#f43f5e", "#e12950", "#e12950", "#f43f5e"],
      ["#84cc16", "#528400", DONKERE_INKT, DONKERE_INKT],
      ["#94a3b8", "#69788c", DONKERE_INKT, DONKERE_INKT],
      ["#e0f2fe", "#697983", DONKERE_INKT, DONKERE_INKT],
      ["#ffffff", "#767676", DONKERE_INKT, DONKERE_INKT],
      ["#0369a1", "#0369a1", "#0369a1", "#0369a1"],
      ["#1e3a8a", "#1e3a8a", "#1e3a8a", "#1e3a8a"],
      ["#123abc", "#123abc", "#123abc", "#123abc"],
      ["#777777", "#767676", "#767676", "#777777"],
      ["geenkleur", DONKERE_INKT, DONKERE_INKT, DONKERE_INKT],
    ];

    for (const [invoer, verwachtKlem, verwachtNormaal, verwachtGroot] of vectoren) {
      const geklemd = klemOklchVoorWit(invoer, WCAG_AA_TEKST);
      expect(geklemd, `klem(${invoer})`).toBe(verwachtKlem);
      expect(contrastVerhouding(geklemd, WIT_ACHTERGROND)).toBeGreaterThanOrEqual(WCAG_AA_TEKST);
      expect(merkTekstKleur(invoer, "normaal"), `normaal(${invoer})`).toBe(verwachtNormaal);
      expect(merkTekstKleur(invoer, "groot"), `groot(${invoer})`).toBe(verwachtGroot);
    }

    // Tinthoek van #0284c7 blijft vrijwel onveranderd bij OKLCH-klemming naar #007dbc (< 1,5 graad sRGB-kwantisatie).
    const voor = hexNaarOklch("#0284c7");
    const na = hexNaarOklch("#007dbc");
    const deltaH = Math.min(Math.abs(voor.h - na.h), 360 - Math.abs(voor.h - na.h));
    expect(deltaH).toBeLessThan(1.5);
  });
});
