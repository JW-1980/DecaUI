import { describe, expect, it } from "vitest";
import { NBSP } from "./format";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { controleerIban, formatIban, formatIbanWeergave, normaliseerIban } from "./iban";
import { IBAN_LENGTES } from "./iban-lengtes";

describe("normaliseerIban en formatIban", () => {
  it("zet hoofdletters en haalt alle witruimte weg", () => {
    expect(normaliseerIban(" nl91 abna\t0417 1643\n00 ")).toBe("NL91ABNA0417164300");
  });

  it("groepeert per vier tekens, ook onvolledige invoer, zonder lege groep achteraan", () => {
    expect(formatIban("nl91abna0417164300")).toBe("NL91 ABNA 0417 1643 00");
    expect(formatIban("NL91ABNA")).toBe("NL91 ABNA");
    expect(formatIban("NL9")).toBe("NL9");
    expect(formatIban("")).toBe("");
  });

  it("gebruikt voor weergave harde spaties zodat een groep niet afbreekt", () => {
    expect(formatIbanWeergave("NL91ABNA0417164300")).toBe(`NL91${NBSP}ABNA${NBSP}0417${NBSP}1643${NBSP}00`);
  });
});

describe("controleerIban: opbouw en controlecijfers (modulo 97)", () => {
  it.each([
    "NL91ABNA0417164300", // documentatie-IBAN's van de fixtures
    "NL02ABNA0123456789",
    "NL20INGB0001234567",
    "NL44RABO0123456789",
    "DE89370400440532013000",
    "GB82WEST12345698765432",
    "BE68539007547034",
  ])("accepteert %s", (iban) => {
    expect(controleerIban(iban)).toEqual({ geldig: true, iban });
  });

  it("accepteert invoer met spaties en kleine letters en geeft de genormaliseerde IBAN terug", () => {
    expect(controleerIban(" nl91 abna 0417 1643 00 ")).toEqual({ geldig: true, iban: "NL91ABNA0417164300" });
  });

  it("weigert een IBAN waarvan één cijfer is verwisseld of de controlecijfers zijn aangepast", () => {
    expect(controleerIban("NL92ABNA0417164300")).toEqual({ geldig: false, reden: "controlecijfers" });
    expect(controleerIban("NL91ABNA0417164301")).toEqual({ geldig: false, reden: "controlecijfers" });
    expect(controleerIban("NL91ABNA0417164030")).toEqual({ geldig: false, reden: "controlecijfers" });
  });

  it.each([
    ["", "leeg"],
    ["   ", "leeg"],
    ["NL91", "lengte"],
    ["N", "lengte"],
    ["NL91" + "A".repeat(31), "lengte"],
    ["1291ABNA0417164300", "land"],
    ["N191ABNA0417164300", "land"],
    ["NLAAABNA0417164300", "controle"],
    ["NL9AABNA0417164300", "controle"],
    ["NL91ABNA04171643€0", "tekens"],
    ["NL91ABNA-0417164300", "tekens"],
  ])("weigert %j met reden %s", (invoer, reden) => {
    expect(controleerIban(invoer)).toEqual({ geldig: false, reden });
  });

  it("keurt nooit goed op alleen de lengte of de landcode", () => {
    // Zelfde opbouw als een geldig IBAN, maar de controlecijfers kloppen niet.
    expect(controleerIban("NL00ABNA0417164300").geldig).toBe(false);
    expect(controleerIban("DE00370400440532013000").geldig).toBe(false);
  });
});

describe("controleerIban: lengte per land (E-11a)", () => {
  it("weigert een Nederlandse IBAN van 17 of 19 tekens, ook als de controlecijfers kloppen", () => {
    expect(controleerIban("NL58ABNA041716430")).toEqual({ geldig: false, reden: "landlengte" });
    expect(controleerIban("NL06ABNA04171643001")).toEqual({ geldig: false, reden: "landlengte" });
  });

  it("laat een land buiten de tabel alleen door de algemene controles gaan", () => {
    expect(IBAN_LENGTES.ZZ).toBeUndefined();
    expect(controleerIban("ZZ00ABC").geldig).toBe(false);
  });

  it("is gelijk aan data/koppelingen/iban-lengtes.csv", () => {
    const csv = readFileSync(resolve(__dirname, "../../../data/koppelingen/iban-lengtes.csv"), "utf8").replace(/^\uFEFF/, "");
    const uitCsv = Object.fromEntries(
      csv
        .split(/\r?\n/)
        .slice(1)
        .filter((r) => r.trim() !== "")
        .map((r) => {
          const v = r.split(";");
          return [v[0], Number(v[2])];
        }),
    );
    expect(IBAN_LENGTES).toEqual(uitCsv);
  });
});
