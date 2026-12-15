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
  it("leest ISO, ISO-tijdstippen en dd-mm-jjjj", () => {
    expect(datumSleutel("2026-10-16")).toBe("20261016");
    expect(datumSleutel("2026-10-16T08:00:00Z")).toBe("20261016T080000.000");
    expect(datumSleutel("2026-10-16T09:15:30.250Z")).toBe("20261016T091530.250");
    expect(datumSleutel("2026-10-16T10:00:00+02:00")).toBe("20261016T080000.000");
    expect(datumSleutel("6-1-2026")).toBe("20260106");
    expect(datumSleutel("15-02-2026 08:30")).toBe("20260215T083000.000");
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
    const negatief = ["50.00", "-10.00", "-200.00", "-5.00"].map((v) => ({ v }));
    expect(sorteerRijen(negatief, (r) => r.v, "bedrag", "oplopend").map((r) => r.v)).toEqual(["-200.00", "-10.00", "-5.00", "50.00"]);
  });
  it("sorteert datums en tijdstippen binnen dezelfde dag chronologisch en zet lege waarden altijd onderaan", () => {
    expect(sorteerRijen(rijen, (r) => r.d, "datum", "aflopend").map((r) => r.d)).toEqual(["02-11-2026", "16-10-2026", "01-01-2026", ""]);
    const nlDatums = ["02-12-2026", "15-01-2024", "09-06-2025"].map((v) => ({ v }));
    expect(sorteerRijen(nlDatums, (r) => r.v, "datum", "oplopend").map((r) => r.v)).toEqual(["15-01-2024", "09-06-2025", "02-12-2026"]);
    const intraday = [
      "2026-10-16T14:05:00.000Z",
      "2026-10-16T08:00:00.120Z",
      "2026-10-16T08:00:00.005Z",
      "2026-10-16T09:30:00+02:00",
    ].map((v) => ({ v }));
    expect(sorteerRijen(intraday, (r) => r.v, "datum", "oplopend").map((r) => r.v)).toEqual([
      "2026-10-16T09:30:00+02:00",
      "2026-10-16T08:00:00.005Z",
      "2026-10-16T08:00:00.120Z",
      "2026-10-16T14:05:00.000Z",
    ]);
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
  it("sorteert getallen, decimalen, negatieve getallen en percentages exact numeriek", () => {
    expect(sorteerRijen([{ a: 10 }, { a: 9 }, { a: 100 }], (r) => r.a, "getal", "oplopend").map((r) => r.a)).toEqual([9, 10, 100]);
    const negatiefGetal = ["50.00", "-10.00", "-200.00", "-5.00"].map((v) => ({ v }));
    expect(sorteerRijen(negatiefGetal, (r) => r.v, "getal", "oplopend").map((r) => r.v)).toEqual(["-200.00", "-10.00", "-5.00", "50.00"]);
    const decimalen = ["10.5", "10.05", "2.5", "10.25"].map((v) => ({ v }));
    expect(sorteerRijen(decimalen, (r) => r.v, "getal", "oplopend").map((r) => r.v)).toEqual(["2.5", "10.05", "10.25", "10.5"]);
    const procenten = ["21%", "9.5%", "0%", "9.25%", "9%"].map((v) => ({ v }));
    expect(sorteerRijen(procenten, (r) => r.v, "getal", "oplopend").map((r) => r.v)).toEqual(["0%", "9%", "9.25%", "9.5%", "21%"]);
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
