import { describe, expect, it } from "vitest";
import gevallenJson from "../../../data/sjablonen/blokken-testgevallen.json" with { type: "json" };
import {
  SJABLOON_BLOK_IDS,
  blokkenPerZone,
  standaardBlokken,
  valideerSjabloonBlokken,
  verplaatsBlok,
  zetBlokZichtbaar,
} from "./sjabloon-blokken";

describe("blokken van de factuurindeling (SJ-11, SJ-12)", () => {
  it.each(gevallenJson.gevallen.map((g) => [g.naam, g] as const))("gedeeld testgeval: %s", (_naam, geval) => {
    const fouten = valideerSjabloonBlokken(geval.blokken);
    expect(fouten.length === 0).toBe(geval.geldig);
  });

  it("de standaardindeling is geldig en bevat elk blok precies één keer", () => {
    const std = standaardBlokken();
    expect(valideerSjabloonBlokken(std)).toEqual([]);
    expect(std.map((b) => b.id)).toEqual(SJABLOON_BLOK_IDS);
  });

  it("verplaatst de betaalinstructie naar totalen, vóór de vermeldingen", () => {
    const na = verplaatsBlok(standaardBlokken(), "betaalinstructie", "totalen", 1);
    expect(valideerSjabloonBlokken(na)).toEqual([]);
    expect(blokkenPerZone(na).totalen.map((b) => b.id)).toEqual(["totalen", "betaalinstructie", "vermeldingen"]);
    expect(blokkenPerZone(na).voet.map((b) => b.id)).not.toContain("betaalinstructie");
  });

  it("weigert een verplaatsing naar een niet-toegestane zone en laat de indeling gelijk", () => {
    const std = standaardBlokken();
    expect(verplaatsBlok(std, "regels", "voet", 0)).toEqual(std);
    expect(verplaatsBlok(std, "logo", "regels", 0)).toEqual(std);
  });

  it("een verplicht blok kan niet worden verborgen, ook niet via zetBlokZichtbaar", () => {
    const na = zetBlokZichtbaar(standaardBlokken(), "totalen", false);
    expect(na.find((b) => b.id === "totalen")?.zichtbaar).toBe(true);
    const logo = zetBlokZichtbaar(standaardBlokken(), "logo", false);
    expect(logo.find((b) => b.id === "logo")?.zichtbaar).toBe(false);
  });

  it("blokkenPerZone toont een verplicht blok ook als het onzichtbaar wordt aangeleverd", () => {
    const vervalst = standaardBlokken().map((b) => (b.id === "wettelijkegegevens" ? { ...b, zichtbaar: false } : b));
    expect(blokkenPerZone(vervalst).voet.find((b) => b.id === "wettelijkegegevens")?.zichtbaar).toBe(true);
  });

  it("terugzetten naar documentgegevens houdt de lijst op zonevolgorde", () => {
    // Haal de twee niet-verplichte blokken uit documentgegevens en zet kenmerk daarna achteraan terug.
    let b = verplaatsBlok(standaardBlokken(), "vervaldatum", "totalen", 0);
    b = verplaatsBlok(b, "kenmerk", "totalen", 0);
    b = verplaatsBlok(b, "kenmerk", "documentgegevens", 5);
    expect(valideerSjabloonBlokken(b)).toEqual([]);
    expect(blokkenPerZone(b).documentgegevens.map((x) => x.id)).toEqual(["factuurgegevens", "creditverwijzing", "kenmerk"]);
  });
});
