import { describe, expect, it } from "vitest";
import { controleerNummer, elfproefBsn, normaliseerPostcode, nummerFout, schoonNummer } from "./nummer-notatie";
import { leesTijd, maskeerTijdInvoer, tijdBinnenBereik, tijdFout, tijdUitMinuten } from "./tijd-invoer";

describe("tijd-invoer", () => {
  it("leest de gangbare vormen naar uu:mm", () => {
    expect(leesTijd("14:30")).toEqual({ ok: true, tijd: "14:30", minuten: 870 });
    expect(leesTijd("9:05")).toMatchObject({ ok: true, tijd: "09:05" });
    expect(leesTijd("14.30")).toMatchObject({ ok: true, tijd: "14:30" });
    expect(leesTijd("930")).toMatchObject({ ok: true, tijd: "09:30" });
    expect(leesTijd("0000")).toMatchObject({ ok: true, tijd: "00:00", minuten: 0 });
    expect(leesTijd("23:59")).toMatchObject({ ok: true, minuten: 1439 });
  });

  it("weigert onmogelijke tijden en vreemde vormen, zonder stil om te rekenen", () => {
    expect(leesTijd("24:00")).toEqual({ ok: false, reden: "bestaat_niet" });
    expect(leesTijd("12:60")).toEqual({ ok: false, reden: "bestaat_niet" });
    expect(leesTijd("2:3")).toEqual({ ok: false, reden: "vorm" });
    expect(leesTijd("2 pm")).toEqual({ ok: false, reden: "vorm" });
    expect(leesTijd("12345")).toEqual({ ok: false, reden: "vorm" });
    expect(leesTijd("  ")).toEqual({ ok: false, reden: "leeg" });
  });

  it("maskeert tijdens het typen en rondt minuten rond middernacht", () => {
    expect(maskeerTijdInvoer("1")).toBe("1");
    expect(maskeerTijdInvoer("143")).toBe("14:3");
    expect(maskeerTijdInvoer("14305")).toBe("14:30");
    expect(maskeerTijdInvoer("9:1")).toBe("9:1");
    expect(maskeerTijdInvoer("ab12cd")).toBe("12");
    expect(tijdUitMinuten(-15)).toBe("23:45");
    expect(tijdUitMinuten(1440)).toBe("00:00");
  });

  it("controleert het bereik met grenzen inbegrepen en geeft Nederlandse meldingen", () => {
    expect(tijdBinnenBereik("08:00", "08:00", "17:00")).toBe(true);
    expect(tijdBinnenBereik("07:59", "08:00")).toBe(false);
    expect(tijdBinnenBereik("17:01", undefined, "17:00")).toBe(false);
    expect(tijdFout("vorm")).toContain("uu:mm");
    expect(tijdFout("bestaat_niet")).toContain("23");
  });
});

describe("nummer-notatie (KEUZE-1-C6)", () => {
  it("btw-id NL: normaliseert en eist NL + 9 cijfers + B + 2 cijfers, zonder controlegetal", () => {
    expect(controleerNummer("btw-id", "nl 1234.567-89 b01")).toEqual({ ok: true, schoon: "NL123456789B01", weergave: "NL123456789B01" });
    // Geen controlegetal op de negen cijfers (C6-1: geen officiële bron); deze reeks is dus geldig van vorm.
    expect(controleerNummer("btw-id", "NL000000000B00").ok).toBe(true);
    expect(controleerNummer("btw-id", "NL12345678B01")).toEqual({ ok: false, reden: "vorm" });
    expect(controleerNummer("btw-id", "NL123456789C01")).toEqual({ ok: false, reden: "vorm" });
    expect(controleerNummer("btw-id", "NL123456789B1")).toEqual({ ok: false, reden: "vorm" });
  });

  it("btw-id buiten NL: alleen de algemene vorm, en dat wordt gemeld", () => {
    expect(controleerNummer("btw-id", "DE123456789")).toMatchObject({ ok: true, algemeen: true });
    expect(controleerNummer("btw-id", "D1234")).toEqual({ ok: false, reden: "vorm" });
    expect(controleerNummer("btw-id", "BE1")).toEqual({ ok: false, reden: "vorm" });
  });

  it("KvK: precies 8 cijfers, gegroepeerd per vier", () => {
    expect(controleerNummer("kvk", "1234 5678")).toEqual({ ok: true, schoon: "12345678", weergave: "1234 5678" });
    expect(controleerNummer("kvk", "1234567")).toEqual({ ok: false, reden: "vorm" });
    expect(controleerNummer("kvk", "123456789")).toEqual({ ok: false, reden: "vorm" });
    expect(controleerNummer("kvk", "1234567a")).toEqual({ ok: false, reden: "vorm" });
  });

  it("BSN: elfproef met gewichten 9..2 en −1, voorloopnul bij 8 cijfers, geen alleen-nullen (gelijk aan normaliseer_bsn)", () => {
    // Dezelfde vectoren als `normaliseer_bsn_regels_c6_4` in de kern.
    expect(controleerNummer("bsn", "111222333")).toEqual({ ok: true, schoon: "111222333", weergave: "111 222 333" });
    expect(controleerNummer("bsn", "123456782")).toMatchObject({ ok: true, schoon: "123456782" });
    expect(controleerNummer("bsn", "12345672")).toMatchObject({ ok: true, schoon: "012345672" });
    expect(controleerNummer("bsn", "12345673")).toEqual({ ok: false, reden: "elfproef" });
    expect(controleerNummer("bsn", "111222334")).toEqual({ ok: false, reden: "elfproef" });
    expect(controleerNummer("bsn", "1234567")).toEqual({ ok: false, reden: "vorm" });
    expect(controleerNummer("bsn", "1111222333")).toEqual({ ok: false, reden: "vorm" });
    expect(controleerNummer("bsn", "000000000")).toEqual({ ok: false, reden: "vorm" });
    expect(controleerNummer("bsn", "00000000")).toEqual({ ok: false, reden: "vorm" });
    expect(elfproefBsn("12345678")).toBe(false);
  });

  it("laat onbekende tekens staan (geen stille verwijdering) en meldt in het Nederlands", () => {
    expect(schoonNummer("kvk", "12x4 5678")).toBe("12x45678");
    expect(schoonNummer("btw-id", "nl 1")).toBe("NL1");
    expect(nummerFout("kvk", "vorm")).toBe("Een KvK-nummer bestaat uit 8 cijfers.");
    expect(nummerFout("bsn", "elfproef")).toContain("elfproef");
    expect(nummerFout("btw-id", "leeg")).toBe("Vul het btw-id in.");
  });

  it("postcode: vier cijfers (niet beginnend met 0) en twee letters, als 1234 AB", () => {
    expect(normaliseerPostcode("1234ab")).toBe("1234 AB");
    expect(normaliseerPostcode(" 1234  ab ")).toBe("1234 AB");
    expect(normaliseerPostcode("0123 AB")).toBeNull();
    expect(normaliseerPostcode("123 AB")).toBeNull();
    expect(normaliseerPostcode("1234 A1")).toBeNull();
  });
});
