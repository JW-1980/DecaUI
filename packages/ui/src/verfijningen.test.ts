import { describe, expect, it } from "vitest";
import { datumAlsInvoer, leesDatum, maskeerDatumInvoer } from "./datum-invoer";
import { eenheidDelen, metEenheid } from "./eenheden";
import { leesGetal, normaliseerGeplaktGetal } from "./invoer-bedrag";
import { isRekenbaar, rekenUit } from "./rekenmachine";
import { contrastAdvies, genoegContrast } from "./grafiek/palet";

describe("rekenmachine", () => {
  it("rekent exact met breuken en rondt alleen de weergave af", () => {
    expect(rekenUit("12,50 * 3", 2)).toBe("37,5");
    expect(rekenUit("1.234,56 + 0,44", 2)).toBe("1235");
    expect(rekenUit("10 / 3", 2)).toBe("3,33");
    expect(rekenUit("-(2 + 3) * 4", 2)).toBe("-20");
  });

  it("weigert delen door nul en onbekende tekens", () => {
    expect(() => rekenUit("1 / 0")).toThrow();
    expect(isRekenbaar("1 + * 2")).toBe(false);
    expect(isRekenbaar("12,50 * 3")).toBe(true);
  });
});

describe("Nederlandse datum", () => {
  it("leest dd-mm-jjjj, dd/mm/jjjj en ISO", () => {
    expect(leesDatum("23-11-2026")).toEqual({ ok: true, iso: "2026-11-23" });
    expect(leesDatum("23/11/2026")).toEqual({ ok: true, iso: "2026-11-23" });
    expect(leesDatum("2026-11-23")).toEqual({ ok: true, iso: "2026-11-23" });
  });

  it("weigert een onmogelijke datum met een eigen reden", () => {
    expect(leesDatum("31-02-2026")).toEqual({ ok: false, reden: "bestaat_niet" });
    expect(leesDatum("23-11")).toEqual({ ok: false, reden: "vorm" });
    expect(leesDatum("29-02-2024").ok).toBe(true);
    expect(leesDatum("29-02-2025").ok).toBe(false);
  });

  it("maskeert cijfers naar dd-mm-jjjj", () => {
    expect(maskeerDatumInvoer("23112026")).toBe("23-11-2026");
    expect(maskeerDatumInvoer("23-11-2026")).toBe("23-11-2026");
    expect(datumAlsInvoer("2026-11-23")).toBe("23-11-2026");
  });
});

describe("eenheden", () => {
  it("zet suffix en spraaktekst in één keer", () => {
    expect(eenheidDelen("%").nasuffix).toBe("%");
    expect(eenheidDelen("%").spatie).toBe(false);
    expect(eenheidDelen("uur").nasuffix).toBe("uur");
    expect(eenheidDelen("stuk").spraak).toBe("stuks");
    expect(metEenheid("1.234", "uur")).toBe("1.234\u00a0uur");
  });
});

describe("plakken van een bedrag", () => {
  it("brengt euroteken, duizendtallen en een decimale punt in dezelfde groepsvorm", () => {
    expect(normaliseerGeplaktGetal("€ 1.234,56")).toBe("1.234,56");
    expect(normaliseerGeplaktGetal("EUR 1234.56")).toBe("1.234,56");
    expect(normaliseerGeplaktGetal("1,234.56")).toBe("1.234,56");
    expect(normaliseerGeplaktGetal("12.345")).toBe("12.345");
  });

  it("leest de genormaliseerde waarde exact", () => {
    const gelezen = leesGetal(normaliseerGeplaktGetal("€ 1.234,56"), 2);
    expect(gelezen).toEqual({ ok: true, waarde: "1234.56", negatief: false, nul: false });
  });
});

describe("contrastadvies", () => {
  it("stelt een donkerdere kleur voor als het contrast te laag is", () => {
    expect(genoegContrast("#ffe08a")).toBe(false);
    const advies = contrastAdvies("#ffe08a");
    expect(advies).not.toBeNull();
    expect(genoegContrast(advies ?? "")).toBe(true);
    expect(contrastAdvies("#00288e")).toBe("#00288e");
  });
});
