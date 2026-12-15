import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { controleerToegankelijkheid } from "../test/axe";
import { installeerNepIntersectionObserver } from "../test/intersectionObserver";
import { BANNER_AFBEELDINGEN, BANNER_AFBEELDINGEN_DONKER, BannerKaart, isBannerAfbeelding } from "./BannerKaart";
import { VERTONING_ZICHTBAAR_DEEL, VERTONING_ZICHTBAAR_MS } from "./useZichtbareVertoning";

const UITLEG = {
  knopLabel: "Waarom zie ik dit?",
  tekst: "Deze advertentie past bij de keuzes die uw app op deze computer beoordeelt.",
  instellingenLabel: "Instellingen",
  instellingenHref: "#/instellingen/over",
  verbergenLabel: "Verbergen",
};

function kaart(over: Partial<Parameters<typeof BannerKaart>[0]> = {}) {
  const props = {
    id: "advertentie-10",
    label: "Advertentie",
    titel: "Voorbeeldbanner",
    afbeelding: "plaatshouder-1" as const,
    afbeeldingAlt: "Plaatshouder voor een banner: blauwe vlakken",
    actieTekst: "Meer informatie",
    actieHostTekst: "Opent de website van de adverteerder in uw browser",
    onActieClick: vi.fn(),
    uitleg: UITLEG,
    onDismiss: vi.fn(),
    ...over,
  };
  return { props, ...render(<BannerKaart {...props} />) };
}

describe("BannerKaart (DG-B29)", () => {
  it("toont het label boven een statisch beeld met alternatieve tekst, als notitie en niet als melding", async () => {
    const { container } = kaart();
    expect(screen.getByRole("note", { name: "Advertentie: Voorbeeldbanner" })).toBeInTheDocument();
    const beeld = screen.getAllByRole("img", { name: "Plaatshouder voor een banner: blauwe vlakken" })[0] as HTMLElement;
    expect(beeld).toHaveAttribute("width", "728");
    expect(beeld).toHaveAttribute("height", "90");
    expect(beeld.getAttribute("src")).toBe(BANNER_AFBEELDINGEN["plaatshouder-1"]);
    // Het label staat vóór het beeld in de leesvolgorde.
    expect(screen.getByText("Advertentie").compareDocumentPosition(beeld) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // Het beeld is geen link: alleen de knop opent de advertentie.
    expect(container.querySelector("a img")).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });

  it("opent de advertentie alleen via de knop en verbergt haar via de uitleg", () => {
    const { props } = kaart();
    for (const beeld of screen.getAllByRole("img")) fireEvent.click(beeld);
    expect(props.onActieClick).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Meer informatie" }));
    expect(props.onActieClick).toHaveBeenCalledTimes(1);

    const waarom = screen.getByRole("button", { name: "Waarom zie ik dit?" });
    expect(waarom).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText(UITLEG.tekst)).not.toBeVisible();
    fireEvent.click(waarom);
    expect(waarom).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(UITLEG.tekst)).toBeVisible();
    expect(screen.getByRole("link", { name: "Instellingen" })).toHaveAttribute("href", "#/instellingen/over");
    fireEvent.click(screen.getByRole("button", { name: "Verbergen" }));
    expect(props.onDismiss).toHaveBeenCalledWith("advertentie-10");
  });

  it("de pijl van de uitleg beweegt niet bij voorkeur voor minder beweging", () => {
    kaart();
    const pijl = screen.getByRole("button", { name: "Waarom zie ik dit?" }).querySelector("svg");
    expect(pijl?.getAttribute("class")).toContain("motion-reduce:transition-none");
  });

  it("kent alleen de drie vaste plaatshouders; een URL of onbekende sleutel is geen banner", () => {
    expect(Object.keys(BANNER_AFBEELDINGEN)).toEqual(["plaatshouder-1", "plaatshouder-2", "plaatshouder-3"]);
    expect(isBannerAfbeelding("plaatshouder-2")).toBe(true);
    expect(isBannerAfbeelding("https://beeld.voorbeeld.invalid/x.png")).toBe(false);
    expect(isBannerAfbeelding("toString")).toBe(false);
    expect(isBannerAfbeelding("")).toBe(false);
  });

  it("de plaatshouders zijn statische SVG's van 728 × 90 zonder animatie, script of extern beeld", () => {
    const bestanden = Object.keys(BANNER_AFBEELDINGEN).flatMap((sleutel) => [sleutel, `${sleutel}-donker`]);
    expect(bestanden).toHaveLength(6);
    for (const sleutel of bestanden) {
      // Vitest draait vanuit packages/ui (in jsdom is import.meta.url geen file-URL).
      const svg = readFileSync(resolve(process.cwd(), "src/assets/banners", `${sleutel}.svg`), "utf8");
      expect(svg).toContain('width="728" height="90"');
      for (const verboden of ["<animate", "<script", "href=", "@keyframes", "url(", "<text"]) {
        expect(svg, `${sleutel} bevat ${verboden}`).not.toContain(verboden);
      }
    }
  });
});

describe("BannerKaart: vormgeving volgens het Stitch-ontwerp (B-12, UI-spec §5.9b)", () => {
  const css = readFileSync(resolve(process.cwd(), "src/tokens.css"), "utf8");

  it("heeft naast het lichte beeld een eigen donker beeld per plaatshouder, uit lokale bestanden", () => {
    const { container } = kaart({ afbeelding: "plaatshouder-2" });
    const licht = container.querySelector("img.banner-beeld-licht");
    const donker = container.querySelector("img.banner-beeld-donker");
    expect(licht?.getAttribute("src")).toBe(BANNER_AFBEELDINGEN["plaatshouder-2"]);
    expect(donker?.getAttribute("src")).toBe(BANNER_AFBEELDINGEN_DONKER["plaatshouder-2"]);
    expect(donker?.getAttribute("src")).not.toBe(licht?.getAttribute("src"));
    expect(donker?.getAttribute("alt")).toBe(licht?.getAttribute("alt"));
    // Geen verzoek naar een server: elk beeld is een bundelbestand of data:-URL.
    for (const beeld of container.querySelectorAll("img")) {
      expect(beeld.getAttribute("src")).not.toMatch(/^(https?:)?\/\//);
    }
  });

  it("de donkere thema's tonen het donkere beeld en verbergen het lichte (tokens.css)", () => {
    expect(css).toMatch(/\.banner-beeld-donker\s*\{\s*display:\s*none/);
    for (const thema of ["dark", "high-contrast", "navy", "nocturne"]) {
      expect(css).toContain(`[data-theme="${thema}"]`);
    }
    expect(css).toMatch(/\.banner-beeld-licht\s*\{\s*display:\s*none/);
    expect(css).toMatch(/\.banner-beeld-donker\s*\{\s*display:\s*block/);
  });

  it("de donkere SVG's gebruiken alleen kleuren uit het donkere tokenblok", () => {
    const blok = css.slice(css.indexOf(':root[data-theme="dark"]'), css.indexOf(':root[data-theme="high-contrast"]')).toLowerCase();
    for (const sleutel of Object.keys(BANNER_AFBEELDINGEN)) {
      const svg = readFileSync(resolve(process.cwd(), "src/assets/banners", `${sleutel}-donker.svg`), "utf8").toLowerCase();
      for (const kleur of svg.match(/#[0-9a-f]{6}/g) ?? []) {
        expect(blok, `${sleutel}-donker gebruikt ${kleur}`).toContain(kleur);
      }
    }
  });

  it("zet het label in hoofdletters en geeft het beeld de volle breedte van de kaart", () => {
    const { container } = kaart();
    expect(screen.getByText("Advertentie").className).toContain("uppercase");
    for (const beeld of container.querySelectorAll("img")) {
      expect(beeld.className).toContain("w-full");
      expect(beeld.className).not.toMatch(/\bp-3\b/);
    }
    // De kaart is 728 px beeld plus de rand; de binnenruimte zit niet om het beeld heen.
    expect(screen.getByRole("note").className).toContain("max-w-[730px]");
    expect(screen.getByRole("note").className).not.toMatch(/\bp-3\b/);
  });

  it("toont Waarom zie ik dit? in de gedempte tekstkleur", () => {
    kaart();
    const knop = screen.getByRole("button", { name: "Waarom zie ik dit?" });
    expect(knop.className).toContain("text-on-surface-variant");
    expect(knop.className).not.toContain("text-primary");
  });

  it("verbergt de hele bannerkaart en beide bannerbeelden op de afdruk", () => {
    kaart();
    expect(screen.getByRole("note")).toHaveClass("print:hidden");
    const printBlok = css.slice(css.indexOf("@media print"), css.indexOf("/*\n * Afdrukken"));
    expect(printBlok).toMatch(/\.banner-beeld-licht,\s*\.banner-beeld-donker\s*\{\s*display:\s*none\s*!important;/);
    expect(printBlok).not.toMatch(/\.banner-beeld-licht\s*\{\s*display:\s*block\s*!important;/);
  });
});

describe("BannerKaart: een vertoning pas na zichtbaarheid (DG-B34)", () => {
  let nep: ReturnType<typeof installeerNepIntersectionObserver>;
  beforeEach(() => {
    vi.useFakeTimers();
    nep = installeerNepIntersectionObserver();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  function zet(deel: number) {
    act(() => nep.zetInBeeld(screen.getByRole("note"), deel));
  }
  function wacht(ms: number) {
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  }

  it("vraagt de waarneming bij de helft van de banner aan", () => {
    kaart({ onVertoond: vi.fn() });
    expect(VERTONING_ZICHTBAAR_DEEL).toBe(0.5);
    expect(VERTONING_ZICHTBAAR_MS).toBe(1000);
    const drempels = nep.waarnemers[0]?.opties?.threshold;
    expect(drempels).toContain(0.5);
  });

  it("meldt niets bij het tonen zonder dat de banner in beeld komt", () => {
    const onVertoond = vi.fn();
    kaart({ onVertoond });
    wacht(10_000);
    expect(onVertoond).not.toHaveBeenCalled();
  });

  it("meldt pas na 1 seconde met minstens de helft in beeld, en maar één keer", () => {
    const onVertoond = vi.fn();
    kaart({ onVertoond });
    zet(0.5);
    wacht(999);
    expect(onVertoond).not.toHaveBeenCalled();
    wacht(1);
    expect(onVertoond).toHaveBeenCalledTimes(1);
    expect(onVertoond).toHaveBeenCalledWith("advertentie-10");
    // Weer uit en in beeld: geen tweede vertoning in dezelfde mount.
    zet(0);
    zet(1);
    wacht(5_000);
    expect(onVertoond).toHaveBeenCalledTimes(1);
    expect(nep.waarnemers[0]?.losgekoppeld).toBe(true);
  });

  it("minder dan de helft in beeld telt niet", () => {
    const onVertoond = vi.fn();
    kaart({ onVertoond });
    zet(0.49);
    wacht(5_000);
    expect(onVertoond).not.toHaveBeenCalled();
  });

  it("gaat de banner binnen de seconde uit beeld, dan begint de seconde opnieuw", () => {
    const onVertoond = vi.fn();
    kaart({ onVertoond });
    zet(0.8);
    wacht(900);
    zet(0.2);
    wacht(900);
    zet(0.8);
    wacht(900);
    expect(onVertoond).not.toHaveBeenCalled();
    wacht(100);
    expect(onVertoond).toHaveBeenCalledTimes(1);
  });

  it("een verborgen venster telt niet als in beeld", () => {
    const onVertoond = vi.fn();
    const zichtbaarheid = vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
    kaart({ onVertoond });
    zet(1);
    wacht(5_000);
    expect(onVertoond).not.toHaveBeenCalled();
    zichtbaarheid.mockReturnValue("visible");
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    wacht(1_000);
    expect(onVertoond).toHaveBeenCalledTimes(1);
  });

  it("wordt de banner binnen de seconde weggehaald, dan telt er niets", () => {
    const onVertoond = vi.fn();
    const { unmount } = kaart({ onVertoond });
    zet(1);
    wacht(500);
    unmount();
    wacht(5_000);
    expect(onVertoond).not.toHaveBeenCalled();
  });

  it("zonder IntersectionObserver wordt er nooit een vertoning gemeld", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const onVertoond = vi.fn();
    kaart({ onVertoond });
    wacht(10_000);
    expect(onVertoond).not.toHaveBeenCalled();
  });
});
