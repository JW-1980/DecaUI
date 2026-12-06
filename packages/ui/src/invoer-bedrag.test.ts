import { describe, expect, it } from "vitest";
import { bedragAlsInvoer, getalAlsInvoer, leesBedrag, leesGetal, normaliseerGetalInvoer } from "./invoer-bedrag";

describe("leesBedrag (NL-notatie → contractvorm)", () => {
  it.each([
    ["1.234,56", "1234.56"],
    ["1234", "1234.00"],
    ["1234,5", "1234.50"],
    ["0,01", "0.01"],
    ["-0,01", "-0.01"],
    ["\u22125", "-5.00"],
    ["€ 1.000", "1000.00"],
    ["€\u00a012,30", "12.30"],
    ["  7 ", "7.00"],
    ["1.234.567,89", "1234567.89"],
    ["0012", "12.00"],
    ["12.345", "12345.00"],
    ["99999999999999,99", "99999999999999.99"],
  ])("%s → %s", (invoer, waarde) => {
    const r = leesBedrag(invoer);
    expect(r).toMatchObject({ ok: true, waarde });
  });

  it("markeert negatief en nul, zonder min-nul", () => {
    expect(leesBedrag("-0,01")).toMatchObject({ negatief: true, nul: false });
    expect(leesBedrag("-0,00")).toEqual({ ok: true, waarde: "0.00", negatief: false, nul: true });
    expect(leesBedrag("0")).toMatchObject({ nul: true });
  });

  it.each([
    ["", "leeg"],
    ["   ", "leeg"],
    ["€", "leeg"],
    ["12,345", "decimalen"],
    ["0,001", "decimalen"],
    ["12.34", "groepering"],
    ["1.23,4", "groepering"],
    ["1234.567,8", "groepering"],
    ["1,234.56", "groepering"],
    ["abc", "ongeldig"],
    ["12a", "ongeldig"],
    ["1,2,3", "ongeldig"],
    [",5", "ongeldig"],
    ["5,", "ongeldig"],
    ["1 234", "ongeldig"],
    ["1e3", "ongeldig"],
    ["--5", "ongeldig"],
    ["+5", "ongeldig"],
    ["123456789012345", "te_groot"],
  ])("%j → fout %s", (invoer, reden) => {
    expect(leesBedrag(invoer)).toEqual({ ok: false, reden });
  });
});

describe("bedragAlsInvoer", () => {
  it.each([
    ["1234.5", "1.234,50"],
    ["0.01", "0,01"],
    ["-1000000", "-1.000.000,00"],
  ])("%s → %s", (waarde, tekst) => {
    expect(bedragAlsInvoer(waarde)).toBe(tekst);
    expect(leesBedrag(tekst)).toMatchObject({ ok: true });
  });
});

describe("leesGetal met een eigen maximum aan decimalen", () => {
  it("leest een koers met zes decimalen", () => {
    expect(leesGetal("1,123456", 6)).toMatchObject({ ok: true, waarde: "1.123456" });
  });

  it("weigert meer decimalen dan gevraagd", () => {
    expect(leesGetal("1,123456", 2)).toEqual({ ok: false, reden: "decimalen" });
  });

  it("blijft voor geld gelijk aan leesBedrag", () => {
    expect(leesGetal("1.234,56", 2)).toEqual(leesBedrag("1.234,56"));
  });
});

describe("normaliseerGetalInvoer", () => {
  it.each([
    // Punt met één of twee decimalen is ondubbelzinnig een decimaalteken.
    ["12.50", "12,50"],
    ["12.5", "12,5"],
    ["12.34", "12,34"],
    ["0.5", "0,5"],
    ["1234.5", "1234,5"],
    ["1.234.56", "1.234,56"],
    // Een geldige duizendtalgroepering blijft staan.
    ["1.234", "1.234"],
    ["12.345", "12.345"],
    ["1.234.567", "1.234.567"],
    // Tekens en het euroteken.
    ["-12.50", "-12,50"],
    ["\u221212.50", "\u221212,50"],
    ["€ 12.50", "12,50"],
    // Dubbelzinnig of ongeldig: niets veranderen; de lezer meldt de fout.
    ["1234.567", "1234.567"],
    ["1.2345", "1.2345"],
    ["1.2.3", "1.2.3"],
    ["1,234.56", "1,234.56"],
    ["1 234", "1 234"],
    ["12,", "12,"],
    ["abc", "abc"],
    ["", ""],
  ])("%j → %j", (invoer, uitkomst) => {
    expect(normaliseerGetalInvoer(invoer)).toBe(uitkomst);
  });

  it("normaliseert niet als nul decimalen zijn toegestaan", () => {
    expect(normaliseerGetalInvoer("12.5", 0)).toBe("12.5");
  });

  it("laat de genormaliseerde waarde door de lezer als geld lezen", () => {
    for (const invoer of ["12.50", "12.34", "1.234.56"]) {
      const genormaliseerd = normaliseerGetalInvoer(invoer);
      const gelezen = leesBedrag(genormaliseerd);
      expect(gelezen.ok).toBe(true);
      if (gelezen.ok) expect(gelezen.waarde).toMatch(/^\d+\.\d{2}$/);
    }
  });
});

describe("getalAlsInvoer", () => {
  it("houdt meer dan twee decimalen intact", () => {
    expect(getalAlsInvoer("1.123456", 6)).toBe("1,123456");
    expect(getalAlsInvoer("1234.5", 4)).toBe("1.234,5000");
  });
});
