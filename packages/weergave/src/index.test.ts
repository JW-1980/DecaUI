import {
  LETTERTYPE_ROLLEN,
  LETTERTYPEN,
  OPGELOSTE_THEMAS,
  STANDAARD_LETTERTYPEN,
  THEMA_KEUZES,
  THEMA_LETTERTYPE_REDEN,
  THEMA_LETTERTYPEN,
  THEMA_TEKSTEN,
  TOEGESTANE_LETTERTYPEN,
  effectieveLettertypen,
  isThemaKeuze,
  opgelostThema,
  pasLettertypenToe,
  valideerLettertypen,
} from "./index";

describe("thema's", () => {
  it("vertaalt elke vaste keuze naar een eigen tokenblok", () => {
    const blokken = THEMA_KEUZES.filter((k) => k !== "systeem" && k !== "eigen").map((k) => opgelostThema(k, false));
    expect(new Set(blokken).size).toBe(blokken.length);
    expect(opgelostThema("verloop-licht", true)).toBe("gradient");
    expect(opgelostThema("nocturne-ledger", false)).toBe("nocturne");
  });

  it("volgt het systeem en valt zonder eigen thema terug op licht", () => {
    expect(opgelostThema("systeem", true)).toBe("dark");
    expect(opgelostThema("systeem", false)).toBe("light");
    expect(opgelostThema("eigen", true)).toBe("light");
    expect(opgelostThema("eigen", true, true)).toBe("custom");
  });

  it("herkent alleen bekende keuzes", () => {
    expect(isThemaKeuze("nocturne-ledger")).toBe(true);
    expect(isThemaKeuze("nocturne")).toBe(false);
    expect(isThemaKeuze(undefined)).toBe(false);
  });

  it("heeft voor elke keuze een Nederlandse naam en uitleg", () => {
    for (const keuze of THEMA_KEUZES) {
      expect(THEMA_TEKSTEN[keuze].naam.length, keuze).toBeGreaterThan(0);
      expect(THEMA_TEKSTEN[keuze].uitleg.length, keuze).toBeGreaterThan(0);
    }
  });
});

describe("lettertypen", () => {
  it("geeft elk thema voor elke rol een toegestaan lettertype met een reden", () => {
    for (const thema of OPGELOSTE_THEMAS) {
      for (const rol of LETTERTYPE_ROLLEN) {
        expect(TOEGESTANE_LETTERTYPEN[rol], `${thema}/${rol}`).toContain(THEMA_LETTERTYPEN[thema][rol]);
        expect(THEMA_LETTERTYPE_REDEN[thema][rol], `${thema}/${rol}`).toContain(LETTERTYPEN[THEMA_LETTERTYPEN[thema][rol]].naam);
      }
    }
  });

  it("laat voor bedragen geen lettertype toe zonder gelijke cijferbreedte", () => {
    expect(TOEGESTANE_LETTERTYPEN.cijfers).not.toContain("systeem");
    expect(TOEGESTANE_LETTERTYPEN.tekst).not.toContain("jetbrains-mono");
  });

  it("weigert onbekende, niet-toegestane en beschadigde waarden per rol", () => {
    expect(valideerLettertypen(null)).toEqual(STANDAARD_LETTERTYPEN);
    expect(valideerLettertypen("manrope")).toEqual(STANDAARD_LETTERTYPEN);
    expect(valideerLettertypen({ tekst: "jetbrains-mono", koppen: "comic-sans", cijfers: "systeem" })).toEqual(STANDAARD_LETTERTYPEN);
    expect(valideerLettertypen({ tekst: "manrope", cijfers: "inter" })).toEqual({ tekst: "manrope", koppen: "thema", cijfers: "inter" });
  });

  it("neemt de eigen keuze voor en volgt anders het thema", () => {
    expect(effectieveLettertypen(STANDAARD_LETTERTYPEN, "nocturne")).toEqual({ tekst: "hanken-grotesk", koppen: "manrope", cijfers: "jetbrains-mono" });
    expect(effectieveLettertypen({ tekst: "inter", koppen: "thema", cijfers: "thema" }, "gradient")).toEqual({
      tekst: "inter",
      koppen: "manrope",
      cijfers: "manrope",
    });
  });

  it("zet alleen eigen keuzes als variabele en haalt ze weer weg", () => {
    const el = document.createElement("div");
    pasLettertypenToe({ tekst: "manrope", koppen: "thema", cijfers: "jetbrains-mono" }, el);
    expect(el.style.getPropertyValue("--font-sans")).toBe(LETTERTYPEN.manrope.familie);
    expect(el.style.getPropertyValue("--font-kop")).toBe("");
    expect(el.style.getPropertyValue("--font-mono")).toBe(LETTERTYPEN["jetbrains-mono"].familie);
    pasLettertypenToe(STANDAARD_LETTERTYPEN, el);
    expect(el.style.getPropertyValue("--font-sans")).toBe("");
    expect(el.style.getPropertyValue("--font-mono")).toBe("");
  });

  it("laat een gemanipuleerde voorkeur geen willekeurige CSS in de pagina zetten", () => {
    const el = document.createElement("div");
    pasLettertypenToe({ tekst: "x;}body{display:none" } as never, el);
    expect(el.style.getPropertyValue("--font-sans")).toBe("");
  });
});
