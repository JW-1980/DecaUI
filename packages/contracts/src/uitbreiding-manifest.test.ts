import { describe, expect, it } from "vitest";
import schema from "../uitbreiding-manifest.schema.json";
import {
  UITBREIDING_MANIFEST_SCHEMA_ID,
  type UitbreidingManifest,
} from "./uitbreiding-manifest";

/**
 * Het contractschema en de TypeScript-spiegel moeten gelijk blijven. Deze test vangt drift: een veld
 * dat alleen in het schema staat, een `$ref` buiten het document of een verplicht veld zonder
 * eigenschap.
 */
describe("UitbreidingManifest-contract", () => {
  const eigenschappen = Object.keys(schema.properties);
  const verplicht = schema.required;

  it("is een JSON-Schema 2020-12 met de vaste $id", () => {
    expect(schema.$schema).toBe("https://json-schema.org/draft/2020-12/schema");
    expect(schema.$id).toBe(UITBREIDING_MANIFEST_SCHEMA_ID);
    expect(schema.type).toBe("object");
    expect(schema.additionalProperties).toBe(false);
  });

  it("noemt elk verplicht veld ook als eigenschap", () => {
    for (const veld of verplicht) {
      expect(eigenschappen, `verplicht veld ${veld} ontbreekt`).toContain(veld);
    }
  });

  it("verwijst alleen binnen het eigen document", () => {
    const tekst = JSON.stringify(schema);
    for (const match of tekst.matchAll(/"\$ref":"([^"]+)"/g)) {
      expect(match[1]?.startsWith("#/$defs/"), match[1]).toBe(true);
    }
    const definities = Object.keys(schema.$defs);
    for (const definitie of definities) {
      expect(tekst).toContain(`#/$defs/${definitie}`);
    }
  });

  it("kent verkoop- en inkoopfacturen als aparte rechten en weigert het oude facturen-recht (BESL-RECHT-5)", () => {
    const patroon = new RegExp(schema.$defs.recht.properties.recht.pattern);
    for (const recht of [
      "verkoopfacturen:lezen",
      "verkoopfacturen:voorstellen",
      "inkoopfacturen:lezen",
      "inkoopfacturen:voorstellen",
    ]) {
      expect(patroon.test(recht), recht).toBe(true);
    }
    for (const recht of ["facturen:lezen", "facturen:voorstellen"]) {
      expect(patroon.test(recht), recht).toBe(false);
    }
  });

  it("het voorbeeldmanifest gebruikt alleen bestaande velden", () => {
    const voorbeeld: UitbreidingManifest = {
      id: "voorbeeld.crm-koppeling",
      naam: "Voorbeeld CRM-koppeling",
      versie: "1.2.3",
      uitgever: {
        naam: "Voorbeeld B.V.",
        kvk: "12345678",
        beveiligingscontact: "security@voorbeeld.example",
      },
      soort: "component",
      categorie: "relatiebeheer",
      subcategorieen: ["documentverwerking"],
      branches: ["zakelijke-dienstverlening"],
      "host-api": "boekhouder:plugin@^1.0",
      rechten: [
        {
          recht: "relaties:lezen",
          reden: "Wij tonen uw relaties in ons eigen overzicht.",
        },
      ],
      bestemmingen: [
        {
          naam: "orders",
          host: "api.voorbeeld.example",
          padprefix: "/v1/orders",
          methoden: ["GET"],
        },
      ],
      gebeurtenissen: ["relatie-gewijzigd"],
      schermen: ["factuur-zijpaneel"],
      planning: { "interval-minuten": 60 },
      handelingen: [
        {
          naam: "tag-zetten",
          terugdraaiklasse: "compenseerbaar",
          methoden: ["DELETE"],
          paden: ["tags/1"],
        },
      ],
      verwerker: {
        rol: "verwerker",
        landen: ["NL"],
        privacyverklaring: "https://voorbeeld.example/privacy",
      },
      instellingen: { type: "object" },
      web: true,
      talen: ["nl", "en"],
      sbom: "sbom/bom.json",
      winkel: {
        "korte-beschrijving": "Uw relaties en orders naast de boekhouding.",
        "lange-beschrijving":
          "Deze uitbreiding toont uw relaties en orders in een eigen paneel.",
      },
    };
    for (const veld of Object.keys(voorbeeld)) {
      expect(eigenschappen, `veld ${veld} staat niet in het schema`).toContain(
        veld,
      );
    }
  });
});
