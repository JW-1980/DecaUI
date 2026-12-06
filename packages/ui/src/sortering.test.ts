import { describe, expect, it } from "vitest";
import { datumSleutel, filterOpTekst, ontleedBedrag, sorteerRijen, vergelijkBedrag } from "./sortering";

describe("vergelijkBedrag", () => {
  it("vergelijkt exact, ook voorbij de precisie van een float", () => {
    expect(vergelijkBedrag("9007199254740993.01", "9007199254740993.02")).toBe(-1);
    expect(vergelijkBedrag("0.1", "0.10")).toBe(0);
  });
  it("sorteert negatief onder positief en leest de Nederlandse weergave", () => {
    expect(vergelijkBedrag("-5.00", "3.00")).toBe(-1);
    expect(vergelijkBedrag("€ 1.234,56", "1234.50")).toBe(1);
    expect(vergelijkBedrag("− € 12,00", "-12.00")).toBe(0);
  });
  it("herkent een niet-bedrag", () => {
    expect(ontleedBedrag("abc")).toBeNull();
    expect(ontleedBedrag("")).toBeNull();
  });
});

describe("datumSleutel", () => {
  it("leest ISO en dd-mm-jjjj", () => {
    expect(datumSleutel("2026-10-16")).toBe("20261016");
    expect(datumSleutel("2026-10-16T08:00:00Z")).toBe("20261016");
    expect(datumSleutel("6-1-2026")).toBe("20260106");
    expect(datumSleutel("morgen")).toBeNull();
  });
});

describe("sorteerRijen", () => {
  const rijen = [
    { n: "b", d: "16-10-2026", t: "100.00" },
    { n: "a", d: "02-11-2026", t: "-5.00" },
    { n: "C", d: "01-01-2026", t: "1000.00" },
    { n: "", d: "", t: "" },
  ];
  it("sorteert bedragen als decimaal, niet als tekst", () => {
    expect(sorteerRijen(rijen, (r) => r.t, "bedrag", "oplopend").map((r) => r.t)).toEqual(["-5.00", "100.00", "1000.00", ""]);
  });
  it("sorteert datums chronologisch en zet lege waarden altijd onderaan", () => {
    expect(sorteerRijen(rijen, (r) => r.d, "datum", "aflopend").map((r) => r.d)).toEqual(["02-11-2026", "16-10-2026", "01-01-2026", ""]);
  });
  it("sorteert tekst Nederlands en hoofdletterongevoelig", () => {
    expect(sorteerRijen(rijen, (r) => r.n, "tekst", "oplopend").map((r) => r.n)).toEqual(["a", "b", "C", ""]);
  });
  it("is stabiel en wijzigt de invoer niet", () => {
    const gelijk = [{ k: 1, v: "x" }, { k: 2, v: "x" }, { k: 3, v: "x" }];
    expect(sorteerRijen(gelijk, (r) => r.v, "tekst", "aflopend").map((r) => r.k)).toEqual([1, 2, 3]);
    const kopie = [...rijen];
    sorteerRijen(rijen, (r) => r.n, "tekst", "aflopend");
    expect(rijen).toEqual(kopie);
  });
  it("sorteert getallen numeriek", () => {
    expect(sorteerRijen([{ a: 10 }, { a: 9 }, { a: 100 }], (r) => r.a, "getal", "oplopend").map((r) => r.a)).toEqual([9, 10, 100]);
  });
});

describe("filterOpTekst", () => {
  const r = [{ n: "Café De Korf" }, { n: "Bakkerij" }];
  it("is accent- en hoofdletterongevoelig", () => {
    expect(filterOpTekst(r, "CAFE", (x) => [x.n])).toHaveLength(1);
  });
  it("laat bij een lege term alles staan en vindt niets bij een onbekende term", () => {
    expect(filterOpTekst(r, "  ", (x) => [x.n])).toHaveLength(2);
    expect(filterOpTekst(r, "zzz", (x) => [x.n])).toHaveLength(0);
  });
});
