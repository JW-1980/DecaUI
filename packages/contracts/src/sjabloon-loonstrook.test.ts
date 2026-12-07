import { describe, expect, it } from "vitest";
import gevallenJson from "../../../data/sjablonen/loonstrook-testgevallen.json" with { type: "json" };
import { LOONSTROOK_SECTIES, standaardLoonstrook, valideerLoonstrook, verplaatsLoonstrookSectie, vulLoonstrookAan, zetLoonstrookSectieZichtbaar } from "./sjabloon-loonstrook";

describe("indeling van de loonstrook", () => {
  it.each(gevallenJson.gevallen.map((g) => [g.naam, g] as const))("gedeeld testgeval: %s", (_naam, geval) => {
    expect(valideerLoonstrook(geval.indeling).length === 0).toBe(geval.geldig);
  });

  it("de standaard is geldig en bevat elk onderdeel één keer", () => {
    expect(valideerLoonstrook({ secties: standaardLoonstrook() })).toEqual([]);
    expect(standaardLoonstrook().map((s) => s.id)).toEqual([...LOONSTROOK_SECTIES]);
  });

  it("vult een oude indeling aan zonder de volgorde te wijzigen", () => {
    const uit = vulLoonstrookAan([{ id: "bedragen", zichtbaar: true }, { id: "logo", zichtbaar: false }]);
    expect(uit.slice(0, 2)).toEqual([{ id: "bedragen", zichtbaar: true }, { id: "logo", zichtbaar: false }]);
    expect(uit).toHaveLength(LOONSTROOK_SECTIES.length);
  });

  it("een verplicht onderdeel blijft zichtbaar; een optioneel gaat uit", () => {
    const s = standaardLoonstrook();
    expect(zetLoonstrookSectieZichtbaar(s, "bedragen", false)).toBe(s);
    expect(zetLoonstrookSectieZichtbaar(s, "cumulatieven", false).find((x) => x.id === "cumulatieven")?.zichtbaar).toBe(false);
  });

  it("verplaatst binnen de grenzen", () => {
    const s = standaardLoonstrook();
    expect(verplaatsLoonstrookSectie(s, "voettekst", 0)[0]?.id).toBe("voettekst");
    expect(verplaatsLoonstrookSectie(s, "logo", 99).at(-1)?.id).toBe("logo");
    expect(verplaatsLoonstrookSectie(s, "logo", 0)).toBe(s);
  });
});
