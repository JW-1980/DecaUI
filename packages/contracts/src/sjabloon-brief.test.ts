import { describe, expect, it } from "vitest";
import gevallenJson from "../../../data/sjablonen/brief-testgevallen.json" with { type: "json" };
import {
  BRIEF_SECTIES,
  BRIEF_VERPLICHT,
  standaardBriefIndeling,
  valideerBriefIndeling,
  verplaatsBriefSectie,
  vulBriefIndelingAan,
  zetBriefSectieZichtbaar,
} from "./sjabloon-brief";

describe("briefindeling in sjablooneditor", () => {
  it.each(gevallenJson.gevallen.map((g) => [g.naam, g] as const))("gedeeld testgeval: %s", (_naam, geval) => {
    const fouten = valideerBriefIndeling(geval.indeling);
    expect(fouten.length === 0, `${geval.naam}: ${fouten.join("; ")}`).toBe(geval.geldig);
  });

  it("houdt verplichte onderdelen zichtbaar en vult ontbrekende onderdelen aan", () => {
    const basis = standaardBriefIndeling();
    expect(basis.map((s) => s.id)).toEqual([...BRIEF_SECTIES]);
    for (const id of BRIEF_SECTIES) {
      const naUit = zetBriefSectieZichtbaar(basis, id, false);
      const rij = naUit.find((s) => s.id === id)!;
      expect(rij.zichtbaar).toBe(BRIEF_VERPLICHT[id]);
    }
    const aangevuld = vulBriefIndelingAan([{ id: "betreft", zichtbaar: true }]);
    expect(aangevuld.length).toBe(BRIEF_SECTIES.length);
    expect(aangevuld[0]!.id).toBe("betreft");
  });

  it("verplaatst onderdelen binnen de grenzen van de lijst", () => {
    const basis = standaardBriefIndeling();
    const verplaatst = verplaatsBriefSectie(basis, "bijlagen", 2);
    expect(verplaatst[2]!.id).toBe("bijlagen");
    expect(verplaatsBriefSectie(basis, "logo", 0)).toBe(basis);
  });
});
