import { describe, expect, it } from "vitest";
import {
  MIN,
  NBSP,
  OngeldigBedrag,
  OngeldigGetal,
  formatBedrag,
  formatBedragInValuta,
  formatBedragInValutaVoorLocale,
  formatBedragVoorLocale,
  formatDatum,
  formatDatumTijd,
  formatDatumVanTijdstip,
  formatDatumVoorLocale,
  formatGetal,
  formatGrootte,
  formatPercentage,
  formatPercentageDecimaal,
  groepeerPerVier,
  localeVoorRegioEnTaal,
} from "./format";

describe("formatBedrag", () => {
  it("geeft NL-notatie met harde spatie tussen € en getal", () => {
    expect(formatBedrag("48215.40")).toBe(`€${NBSP}48.215,40`);
    expect(formatBedrag("0")).toBe(`€${NBSP}0,00`);
    expect(formatBedrag("7.5")).toBe(`€${NBSP}7,50`);
  });

  it("rekent exact, ook voorbij de precisie van een double", () => {
    // 2^53 + 1 is niet exact als number te schrijven; als string blijft het exact.
    expect(formatBedrag("9007199254740993.01")).toBe(`€${NBSP}9.007.199.254.740.993,01`);
  });

  it("rondt nooit af: extra decimalen blijven zichtbaar", () => {
    expect(formatBedrag("1.2345")).toBe(`€${NBSP}1,2345`);
  });

  it("houdt teken en bedrag bij elkaar (D-2)", () => {
    expect(formatBedrag("-6.2")).toBe(`${MIN}${NBSP}€${NBSP}6,20`);
    expect(formatBedrag("4120", "altijd")).toBe(`+${NBSP}€${NBSP}4.120,00`);
    expect(formatBedrag("0.00", "altijd")).toBe(`€${NBSP}0,00`);
    expect(formatBedrag("-0.00")).toBe(`€${NBSP}0,00`);
    expect(formatBedrag("1000")).not.toMatch(/ /);
  });

  it("weigert alles wat geen exacte decimale tekst is", () => {
    for (const fout of ["", "1,50", "1e3", "abc", "NaN", "1.", ".5", "€ 5"]) {
      expect(() => formatBedrag(fout)).toThrow(OngeldigBedrag);
    }
  });
});

describe("formatDatum", () => {
  it("zet ISO om naar dd-mm-jjjj zonder tijdzone", () => {
    expect(formatDatum("2026-10-16")).toBe("16-10-2026");
    expect(formatDatum("2026-01-01")).toBe("01-01-2026");
  });
  it("weigert een ongeldige vorm", () => {
    expect(() => formatDatum("16-10-2026")).toThrow();
  });
});

describe("formatGrootte en formatPercentage", () => {
  it("toont decimale gigabytes met komma", () => {
    expect(formatGrootte(2_400_000_000)).toBe(`2,4${NBSP}GB`);
    expect(formatGrootte(7_100_000_000)).toBe(`7,1${NBSP}GB`);
    expect(formatGrootte(512)).toBe(`512${NBSP}B`);
    expect(formatGrootte(1_500_000)).toBe(`1,5${NBSP}MB`);
    expect(formatPercentage(34)).toBe("34%");
  });
});

describe("formatGetal", () => {
  it("groepeert duizendtallen en gebruikt een komma", () => {
    expect(formatGetal("1234.5")).toBe("1.234,5");
    expect(formatGetal("0")).toBe("0");
    expect(formatGetal("1234567")).toBe("1.234.567");
  });

  it("vult decimalen aan als dat gevraagd is", () => {
    expect(formatGetal("1234.5", { minimumFractionDigits: 2 })).toBe("1.234,50");
  });

  it("rondt nooit af, ook niet als er minder decimalen gevraagd zijn", () => {
    expect(formatGetal("1.2345", { maximumFractionDigits: 2 })).toBe("1,2345");
  });

  it("houdt het minteken aan het getal (D-2)", () => {
    expect(formatGetal("-6.2")).toBe(`${MIN}${NBSP}6,2`);
    expect(formatGetal("-0.00")).toBe("0");
  });

  it("weigert alles wat geen exacte decimale tekst is", () => {
    for (const fout of ["", "1,50", "1e3", "abc", "1."]) {
      expect(() => formatGetal(fout)).toThrow(OngeldigGetal);
    }
  });
});

describe("formatBedragInValuta", () => {
  it("laat EUR exact gelijk aan formatBedrag", () => {
    expect(formatBedragInValuta("1234.5", "EUR")).toBe(formatBedrag("1234.5"));
    expect(formatBedragInValuta("-6.2", "EUR", "altijd")).toBe(formatBedrag("-6.2", "altijd"));
  });

  it("toont een vreemde valuta als code en nooit een euroteken", () => {
    expect(formatBedragInValuta("1234.5", "USD")).toBe(`USD${NBSP}1.234,50`);
    expect(formatBedragInValuta("-6.2", "USD")).toBe(`${MIN}${NBSP}USD${NBSP}6,20`);
    expect(formatBedragInValuta("1234.5", "USD")).not.toContain("€");
  });

  it("weigert een ongeldige waarde", () => {
    expect(() => formatBedragInValuta("12,50", "USD")).toThrow(OngeldigBedrag);
  });
});

describe("formatPercentageDecimaal", () => {
  it("gebruikt een komma, groepeert duizendtallen en laat overbodige nullen weg", () => {
    expect(formatPercentageDecimaal("21")).toBe("21%");
    expect(formatPercentageDecimaal("21.00")).toBe("21%");
    expect(formatPercentageDecimaal("1.5")).toBe("1,5%");
    expect(formatPercentageDecimaal("1.50")).toBe("1,5%");
    expect(formatPercentageDecimaal("1234.5")).toBe("1.234,5%");
  });
});

describe("formatDatumTijd en formatDatumVanTijdstip", () => {
  it("toont een tijdstip in de Nederlandse tijd, ook over de datumgrens", () => {
    // 22:30 UTC is 00:30 CEST (zomertijd) op de volgende dag.
    expect(formatDatumTijd("2026-10-16T22:30:00Z")).toBe("17-10-2026 00:30");
    expect(formatDatumVanTijdstip("2026-10-16T22:30:00Z")).toBe("17-10-2026");
  });

  it("gebruikt de wintertijd buiten de zomertijd", () => {
    expect(formatDatumTijd("2026-01-16T22:30:00Z")).toBe("16-01-2026 23:30");
  });

  it("laat een onleesbare waarde zichtbaar", () => {
    expect(formatDatumTijd("geen tijdstip")).toBe("geen tijdstip");
    expect(formatDatumVanTijdstip("geen tijdstip")).toBe("geen tijdstip");
  });
});

describe("groepeerPerVier", () => {
  it("groepeert in blokken van vier zonder scheiding aan het einde", () => {
    expect(groepeerPerVier("JBSWY3DPEHPK3PXP")).toBe("JBSW Y3DP EHPK 3PXP");
    expect(groepeerPerVier("ABCDEFGH")).toBe("ABCD EFGH");
    expect(groepeerPerVier("ABCDE")).toBe("ABCD E");
    expect(groepeerPerVier("ABCD")).toBe("ABCD");
  });

  it("negeert bestaande witruimte, zodat een geplakte sleutel niet dubbel gespatieerd raakt", () => {
    expect(groepeerPerVier(" JBSW Y3DP\nEHPK\t3PXP ")).toBe("JBSW Y3DP EHPK 3PXP");
  });
});

describe("localeVoorRegioEnTaal en locale-opmaak", () => {
  it("kiest de juiste locale voor NL, BE, DE en EU", () => {
    expect(localeVoorRegioEnTaal("NL", "nl")).toBe("nl-NL");
    expect(localeVoorRegioEnTaal("BE", "nl")).toBe("nl-BE");
    expect(localeVoorRegioEnTaal("BE", "fr")).toBe("fr-BE");
    expect(localeVoorRegioEnTaal("DE", "de")).toBe("de-DE");
    expect(localeVoorRegioEnTaal("EU", "en")).toBe("en-GB");
  });

  it("formatteert bedragen per locale zonder afronding", () => {
    expect(formatBedragVoorLocale("1234.5", "nl-NL")).toBe(`€${NBSP}1.234,50`);
    expect(formatBedragVoorLocale("1234.5", "de-DE")).toBe(`1.234,50${NBSP}€`);
    expect(formatBedragVoorLocale("1234.5", "en-GB")).toBe(`€${NBSP}1,234.50`);
    expect(formatBedragVoorLocale("1234.5", "fr-BE")).toMatch(/^1[\u00a0\u202f ]234,50\u00a0€$/);
    expect(formatBedragVoorLocale("1.2345", "de-DE")).toBe(`1,2345${NBSP}€`);
    expect(formatBedragInValutaVoorLocale("1234.5", "USD", "en-GB")).toBe(`USD${NBSP}1,234.50`);
  });

  it("formatteert kalenderdatums per locale", () => {
    expect(formatDatumVoorLocale("2026-10-16", "nl-NL")).toBe("16-10-2026");
    expect(formatDatumVoorLocale("2026-10-16", "de-DE")).toBe("16.10.2026");
    expect(formatDatumVoorLocale("2026-10-16", "fr-BE")).toBe("16/10/2026");
    expect(formatDatumVoorLocale("2026-10-16", "en-GB")).toBe("16/10/2026");
  });
});
