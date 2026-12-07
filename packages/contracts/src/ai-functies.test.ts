import { describe, expect, it } from "vitest";
import functiesJson from "../../../ai/functies.json" with { type: "json" };
import { AI_FUNCTIECODES, AI_STANDAARDVOLGORDE, type AiFunctie } from "./ai-centrum";
import { kiesbareNiveaus, valideerFunctiecatalogus, type Functiecatalogus } from "./ai-functies";

const catalogus = functiesJson as unknown as Functiecatalogus;

/** Een diepe kopie waarin een test velden mag stukmaken zonder de andere tests te raken. */
type KapotteFunctie = Omit<AiFunctie, "niveaus"> & { niveaus: string[] };

function kapot(): { functies: KapotteFunctie[] } {
  return structuredClone(functiesJson) as unknown as { functies: KapotteFunctie[] };
}

describe("Functiecatalogus van het AI-centrum", () => {
  it("is geldig volgens het schema en heeft alle functiecodes", () => {
    expect(valideerFunctiecatalogus(catalogus)).toEqual([]);
    expect(catalogus.functies).toHaveLength(AI_FUNCTIECODES.length);
    expect(catalogus.functies.map((f) => f.code)).toEqual([...AI_FUNCTIECODES]);
  });

  it("geeft een nieuwe functie geen prompt en een bestaande functie wel", () => {
    for (const functie of catalogus.functies) {
      if (functie.nieuw) expect(functie.prompt).toBeNull();
      else expect(functie.prompt, functie.code).toMatch(/^ai\/prompts\/\d{2,3}-/);
    }
  });

  it("keurt een verzonnen niveau en een dubbele code af", () => {
    const k = kapot();
    const eerste = k.functies[0];
    const tweede = k.functies[1];
    const derde = k.functies[2];
    if (!eerste || !tweede || !derde) throw new Error("catalogus te kort");
    eerste.niveaus = ["lokaal", "niveau_dat_niet_bestaat"];
    tweede.code = eerste.code;
    derde.prompt = "ai/prompts/99-bestaat-niet.md";
    const fouten = valideerFunctiecatalogus(k, { bestaatPrompt: () => false }).join("\n");
    expect(fouten).toContain("onbekend niveau");
    expect(fouten).toContain("komt dubbel voor");
    expect(fouten).toContain("bestaat niet");
  });

  it("eist bij K4 elk niveau, ook de proxy van de Hub (25-11-2026, vervangt O-12)", () => {
    for (const code of ["A23", "A242"]) {
      const f = catalogus.functies.find((x) => x.code === code);
      expect(f?.klasse).toBe("K4");
      expect(f?.niveaus).toEqual(["lokaal", "europees", "eigen_sleutel", "gratis", "deepseek_proxy"]);
    }
    const k = kapot();
    const a23 = k.functies.find((f) => f.code === "A23");
    if (a23) a23.niveaus = ["lokaal"];
    const fouten = valideerFunctiecatalogus(k).join("\n");
    expect(fouten).toMatch(/A23|#23/);
    for (const n of ["europees", "eigen_sleutel", "gratis", "deepseek_proxy"]) expect(fouten).toContain(n);
    expect(fouten).toContain("'niveaus' mist");
    expect(fouten).not.toContain("O-12");
  });

  it("eist bij K3 ook de proxy van de Hub (AI-PROXY-VRIJ-1, 25-11-2026)", () => {
    for (const code of ["A02", "A131", "A135"]) {
      const f = catalogus.functies.find((x) => x.code === code);
      expect(f?.klasse).toBe("K3");
      expect(f?.niveaus).toContain("deepseek_proxy");
    }
    const k = kapot();
    const a02 = k.functies.find((f) => f.code === "A02");
    if (a02) a02.niveaus = a02.niveaus.filter((n) => n !== "deepseek_proxy");
    expect(valideerFunctiecatalogus(k).join("\n")).toContain("'niveaus' mist deepseek_proxy");
  });

  it("behandelt de import (A11) als K3 met internetniveaus, zonder de proxy van de Hub (A11-K3-1)", () => {
    const a11 = catalogus.functies.find((f) => f.code === "A11");
    expect(a11?.klasse).toBe("K3");
    expect(a11?.niveaus).toEqual(["lokaal", "europees", "eigen_sleutel", "gratis"]);
    // Een ontbrekend internetniveau is nog steeds een fout.
    const k = kapot();
    const kapotteA11 = k.functies.find((f) => f.code === "A11");
    if (kapotteA11) kapotteA11.niveaus = ["lokaal", "europees"];
    expect(valideerFunctiecatalogus(k).join("\n")).toContain("'niveaus' mist");
  });

  it("de documentimport (A242) is K4 loon met elk niveau; alleen lokaal is een fout (vervangt O-12)", () => {
    const a242 = catalogus.functies.find((f) => f.code === "A242");
    expect(a242?.klasse).toBe("K4");
    expect(a242?.subtypen).toEqual(["loon", "gezondheid"]);
    expect(a242?.niveaus).toEqual(["lokaal", "europees", "eigen_sleutel", "gratis", "deepseek_proxy"]);
    expect(a242?.prompt).toBe("ai/prompts/91-universele-import.md");
    const k = kapot();
    const kapotteA242 = k.functies.find((f) => f.code === "A242");
    if (kapotteA242) kapotteA242.niveaus = ["lokaal"];
    expect(valideerFunctiecatalogus(k).length).toBeGreaterThan(0);
  });

  it("kiest niveaus in de standaardvolgorde en alleen wat is ingesteld", () => {
    const a02 = catalogus.functies.find((f) => f.code === "A02") as AiFunctie;
    // A02 (leveranciersnaam, K3) mag sinds AI-VRIJ-1 elk ingesteld niveau, ook Gratis, en sinds
    // AI-PROXY-VRIJ-1 ook de proxy van de Hub.
    expect(kiesbareNiveaus(a02, [...AI_STANDAARDVOLGORDE])).toEqual([
      "lokaal",
      "europees",
      "eigen_sleutel",
      "gratis",
      "deepseek_proxy",
    ]);
    // Niets ingesteld: niets kiesbaar (V6).
    expect(kiesbareNiveaus(a02, [])).toEqual([]);
    // Lokaal staat altijd vooraan, ook als de gebruiker Europa eerder noemt (V2).
    expect(kiesbareNiveaus(a02, ["europees", "lokaal"])).toEqual(["lokaal", "europees"]);
  });

  it("houdt de standaardvolgorde gelijk aan FO §5.1 V2 (lokaal eerst, gratis vóór DeepSeek)", () => {
    expect(AI_STANDAARDVOLGORDE).toEqual(["lokaal", "europees", "eigen_sleutel", "gratis", "deepseek_proxy"]);
    expect(AI_STANDAARDVOLGORDE.indexOf("gratis")).toBeLessThan(
      AI_STANDAARDVOLGORDE.indexOf("deepseek_proxy"),
    );
  });
});
