import { describe, expect, it } from "vitest";
import gevallenJson from "../../../data/sjablonen/drukwerk-testgevallen.json" with { type: "json" };
import { DRUKWERK_PAPIER, DRUKWERK_SOORTEN, standaardDrukwerk, valideerDrukwerk, zetDrukwerkElement, type DrukwerkSoort } from "./sjabloon-drukwerk";

describe("vrije indeling van drukwerk (SJ-12, SJ-17)", () => {
  it.each(gevallenJson.gevallen.map((g) => [g.naam, g] as const))("gedeeld testgeval: %s", (_naam, geval) => {
    expect(valideerDrukwerk(geval.soort as DrukwerkSoort, geval.indeling).length === 0).toBe(geval.geldig);
  });

  it("elke standaardindeling is geldig", () => {
    for (const soort of DRUKWERK_SOORTEN) expect(valideerDrukwerk(soort, { elementen: standaardDrukwerk(soort) })).toEqual([]);
  });

  it("zetDrukwerkElement houdt het element binnen het papier en boven de minimale maat", () => {
    const na = zetDrukwerkElement("visitekaartje", standaardDrukwerk("visitekaartje"), "logo", { x: 9999, y: -5, b: 10 });
    const logo = na.find((e) => e.id === "logo");
    expect(logo).toMatchObject({ y: 0, b: 50 });
    expect(logo!.x + logo!.b).toBe(DRUKWERK_PAPIER.visitekaartje.breedte);
    expect(valideerDrukwerk("visitekaartje", { elementen: na }).filter((f) => f.includes("buiten") || f.includes("kleiner"))).toEqual([]);
  });

  it("meldt een element in het adresvenster bij naam", () => {
    const na = zetDrukwerkElement("briefpapier", standaardDrukwerk("briefpapier"), "contactblok", { x: 300, y: 600 });
    expect(valideerDrukwerk("briefpapier", { elementen: na })).toContain("Het element contactblok staat in het adresvenster.");
  });
});
