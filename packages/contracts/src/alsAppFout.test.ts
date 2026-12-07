import { afterEach, describe, expect, it, vi } from "vitest";
import { AppTekstFout, ONBEKENDE_FOUT_MELDING, alsAppFout } from "./index";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("alsAppFout", () => {
  it("laat een AppFout van de desktop staan en vult de fout-id", () => {
    const fout = alsAppFout({ code: "geen_toegang", melding: "Geen salarisbevoegdheid." });
    expect(fout.code).toBe("geen_toegang");
    expect(fout.melding).toBe("Geen salarisbevoegdheid.");
    expect(fout.id).toMatch(/^[A-Z0-9]{8}$/);
  });

  it("toont nooit technische (vaak Engelse) tekst: een serde-fout of Error wordt een Nederlandse melding", () => {
    const waarschuwing = vi.spyOn(console, "warn").mockImplementation(() => {});
    for (const ruw of [
      "invalid args `veld` for command `toon_medewerkerveld`: unknown variant `bsn`, expected `iban` or `email`",
      new TypeError("Failed to fetch"),
      null,
      42,
    ]) {
      const fout = alsAppFout(ruw);
      expect(fout.code).toBe("onbekend");
      expect(fout.melding).toBe(ONBEKENDE_FOUT_MELDING);
      expect(fout.melding).not.toMatch(/invalid|unknown|expected|Failed|fetch|null|42/);
    }
    // De oorspronkelijke fout blijft voor diagnose in de console.
    expect(waarschuwing).toHaveBeenCalledTimes(4);
  });

  it("toont de Nederlandse tekst van een AppTekstFout, met een code uit de catalogus", () => {
    const waarschuwing = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fout = alsAppFout(new AppTekstFout("De demo is hier niet beschikbaar."));
    expect(fout.code).toBe("onbekend");
    expect(fout.melding).toBe("De demo is hier niet beschikbaar.");
    expect(fout.id).toMatch(/^[A-Z0-9]{8}$/);

    const metCode = alsAppFout(new AppTekstFout("De AI-aanbieder gaf geen antwoord.", "ai_proefvraag"));
    expect(metCode.code).toBe("ai_proefvraag");
    expect(metCode.melding).toBe("De AI-aanbieder gaf geen antwoord.");
    expect(metCode.id).not.toBe(fout.id);
    // Een bewust gegooide gebruikerstekst is geen onverwachte fout.
    expect(waarschuwing).not.toHaveBeenCalled();
  });

  it("een gewone Error met dezelfde tekst krijgt nog steeds de algemene melding", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const fout = alsAppFout(new Error("De demo is hier niet beschikbaar."));
    expect(fout.code).toBe("onbekend");
    expect(fout.melding).toBe(ONBEKENDE_FOUT_MELDING);
  });

  it("een AppTekstFout is een Error met de velden melding en code", () => {
    const fout = new AppTekstFout("Deze omgeving ondersteunt geen passkeys.");
    expect(fout).toBeInstanceOf(Error);
    expect(fout.message).toBe("Deze omgeving ondersteunt geen passkeys.");
    expect("melding" in fout && fout.melding).toBe("Deze omgeving ondersteunt geen passkeys.");
    expect(fout.name).toBe("AppTekstFout");
  });
});
