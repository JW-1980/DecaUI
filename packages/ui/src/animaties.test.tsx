import { act, render, screen, waitFor } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  ANIMATIE_OPSLAG,
  animatieToegestaan,
  bewaarAnimatieVoorkeur,
  herlaadAnimatieVoorkeur,
  isExtraAan,
  leesAnimatieVoorkeur,
  pasAnimatieVoorkeurToe,
  standaardAnimatieVoorkeur,
  useAnimatieVoorkeur,
} from "./animaties/voorkeur";
import { KERNCIJFER_TELDUUR_MS, TelCijfer, interpoleerDecimaal, uitRijProps, useTelAnimatie, useVerdwijnendeRijen } from "./animaties/hooks";
import { Bedrag } from "./componenten/Bedrag";
import { Voortgangsbalk } from "./componenten/Voortgangsbalk";

function TelProef({ doel }: { doel: string }) {
  return <span>{useTelAnimatie(doel)}</span>;
}

function zetMinderBeweging(minder: boolean) {
  vi.stubGlobal("matchMedia", (q: string) => ({
    matches: minder && q.includes("reduce"),
    media: q,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  window.matchMedia = globalThis.matchMedia;
}

function Proef() {
  return <span>{useAnimatieVoorkeur() ? "beweegt" : "stil"}</span>;
}

beforeEach(() => {
  localStorage.clear();
  zetMinderBeweging(false);
  herlaadAnimatieVoorkeur();
  pasAnimatieVoorkeurToe(standaardAnimatieVoorkeur());
});
afterEach(() => vi.unstubAllGlobals());

describe("animatievoorkeur", () => {
  it("standaard alles aan, geen klasse op html", () => {
    pasAnimatieVoorkeurToe();
    expect(document.documentElement.classList.contains("animaties-uit")).toBe(false);
    expect(document.documentElement.getAttribute("data-anim-grafieken")).toBeNull();
    expect(isExtraAan("aiGeheugen")).toBe(true);
  });

  it("schakelaar uit zet klasse animaties-uit op html en bewaart", () => {
    expect(bewaarAnimatieVoorkeur({ ...standaardAnimatieVoorkeur(), aan: false })).toBe(true);
    expect(document.documentElement.classList.contains("animaties-uit")).toBe(true);
    expect(JSON.parse(localStorage.getItem(ANIMATIE_OPSLAG) ?? "{}").aan).toBe(false);
    herlaadAnimatieVoorkeur();
    expect(leesAnimatieVoorkeur().aan).toBe(false);
    expect(animatieToegestaan(leesAnimatieVoorkeur())).toBe(false);
  });

  it("ruimt oude data-anim-attributen van de vervallen categorieën op", () => {
    document.documentElement.setAttribute("data-anim-premium", "uit");
    document.documentElement.setAttribute("data-anim-grafieken", "uit");
    pasAnimatieVoorkeurToe(standaardAnimatieVoorkeur());
    expect(document.documentElement.getAttribute("data-anim-premium")).toBeNull();
    expect(document.documentElement.getAttribute("data-anim-grafieken")).toBeNull();
  });

  describe("migratie van de oude vorm (KEUZE-1-A6/B2)", () => {
    const oud = (alleUit: boolean, extra: Record<string, boolean> = {}, categorieen: Record<string, boolean> = {}) =>
      JSON.stringify({
        alleUit,
        categorieen: { micro: true, pagina: true, grafieken: true, tips: true, premium: true, ...categorieen },
        extra: { animaties: true, premiumEffecten: true, tiles: true, widgetsGrid: true, aiGeheugen: true, aiGeplandeTaken: true, tooltips: true, ...extra },
      });
    it("alleUit true blijft uit", () => {
      localStorage.setItem(ANIMATIE_OPSLAG, oud(true));
      expect(leesAnimatieVoorkeur().aan).toBe(false);
    });
    it("extra.animaties false blijft uit", () => {
      localStorage.setItem(ANIMATIE_OPSLAG, oud(false, { animaties: false }));
      expect(leesAnimatieVoorkeur().aan).toBe(false);
    });
    it("losse categorie of premiumEffecten uit wordt aan", () => {
      localStorage.setItem(ANIMATIE_OPSLAG, oud(false, { premiumEffecten: false }, { grafieken: false, premium: false }));
      expect(leesAnimatieVoorkeur().aan).toBe(true);
    });
    it("behoudt de andere extra's en laat premiumEffecten vallen", () => {
      localStorage.setItem(ANIMATIE_OPSLAG, oud(true, { aiGeheugen: false, tiles: false }));
      const v = leesAnimatieVoorkeur();
      expect(v).toEqual({ aan: false, extra: { tiles: false, widgetsGrid: true, aiGeheugen: false, aiGeplandeTaken: true, tooltips: true } });
      bewaarAnimatieVoorkeur(v);
      const bewaard = JSON.parse(localStorage.getItem(ANIMATIE_OPSLAG) ?? "{}");
      expect(bewaard.alleUit).toBeUndefined();
      expect(bewaard.extra.premiumEffecten).toBeUndefined();
    });
  });

  it("testvlag-cookie zet alles uit, ook als localStorage leeg is of alles aan zegt", () => {
    document.cookie = "boekhouder_e2e_animaties=uit; path=/";
    try {
      localStorage.setItem(ANIMATIE_OPSLAG, JSON.stringify({ aan: true }));
      expect(leesAnimatieVoorkeur().aan).toBe(false);
      localStorage.clear();
      expect(leesAnimatieVoorkeur().aan).toBe(false);
    } finally {
      document.cookie = "boekhouder_e2e_animaties=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
    expect(leesAnimatieVoorkeur().aan).toBe(true);
  });

  it("ongeldige opslag valt terug op de standaard", () => {
    localStorage.setItem(ANIMATIE_OPSLAG, "{kapot");
    expect(leesAnimatieVoorkeur()).toEqual(standaardAnimatieVoorkeur());
    localStorage.setItem(ANIMATIE_OPSLAG, JSON.stringify({ aan: "ja", extra: { tiles: "nee" } }));
    expect(leesAnimatieVoorkeur()).toEqual(standaardAnimatieVoorkeur());
  });

  it("hook volgt zowel prefers-reduced-motion als de eigen schakelaar, terwijl boekhouder.animaties onafhankelijk blijft", () => {
    const luisteraars = new Set<() => void>();
    let reduce = true;
    const mq = {
      get matches() {
        return reduce;
      },
      media: "(prefers-reduced-motion: reduce)",
      addEventListener: (_: string, fn: () => void) => luisteraars.add(fn),
      removeEventListener: (_: string, fn: () => void) => luisteraars.delete(fn),
    };
    vi.stubGlobal("matchMedia", () => mq);
    window.matchMedia = globalThis.matchMedia;

    render(<Proef />);
    expect(screen.getByText("stil")).toBeTruthy();
    // De handmatige voorkeur en de html-klasse blijven onafhankelijk van het OS.
    expect(leesAnimatieVoorkeur().aan).toBe(true);
    expect(document.documentElement.classList.contains("animaties-uit")).toBe(false);

    act(() => {
      reduce = false;
      luisteraars.forEach((fn) => fn());
    });
    expect(screen.getByText("beweegt")).toBeTruthy();

    act(() => {
      bewaarAnimatieVoorkeur({ ...standaardAnimatieVoorkeur(), aan: false });
    });
    expect(screen.getByText("stil")).toBeTruthy();
  });

  it("hook reageert op wijziging van de voorkeur", () => {
    render(<Proef />);
    expect(screen.getByText("beweegt")).toBeTruthy();
    const v = standaardAnimatieVoorkeur();
    act(() => {
      bewaarAnimatieVoorkeur({ ...v, aan: false });
    });
    expect(screen.getByText("stil")).toBeTruthy();
    act(() => {
      bewaarAnimatieVoorkeur(v);
    });
    expect(screen.getByText("beweegt")).toBeTruthy();
  });
});

describe("telanimatie zonder float", () => {
  it("eindigt exact op de doelwaarde en interpoleert in hele eenheden", () => {
    expect(interpoleerDecimaal("48250.00", 1)).toBe("48250.00");
    expect(interpoleerDecimaal("48250.00", 0)).toBe("0.00");
    expect(interpoleerDecimaal("48250.00", 0.5)).toBe("24125.00");
    expect(interpoleerDecimaal("-0.10", 0.5)).toBe("-0.05");
    expect(interpoleerDecimaal("0.0001", 0.5)).toBe("0.0000");
    expect(interpoleerDecimaal("geen getal", 0.5)).toBe("geen getal");
  });

  it("valt terug op de eindwaarde als de browser na het eerste frame geen frames meer levert", async () => {
    let eerste = true;
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn((cb: FrameRequestCallback) => {
        // Alleen het eerste frame; daarna levert deze omgeving geen frames meer (achtergrondtab of
        // zware belasting). Zonder vangnet bleef het cijfer op de tussenstand 0,00 staan.
        if (eerste) {
          eerste = false;
          cb(performance.now());
        }
        return 1;
      }),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    render(<TelProef doel="10.00" />);
    await waitFor(() => expect(screen.getByText("10.00")).toBeTruthy(), { timeout: 2000 });
  });
});

describe("kerncijfers samen en in 600 ms (KEUZE-1-A7)", () => {
  function stuurFrames() {
    let nu = 1000;
    const wachtrij: FrameRequestCallback[] = [];
    vi.spyOn(performance, "now").mockImplementation(() => nu);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => wachtrij.push(cb));
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    return (naarMs: number) => {
      nu = 1000 + naarMs;
      const nu_cbs = wachtrij.splice(0);
      act(() => nu_cbs.forEach((cb) => cb(nu)));
    };
  }

  function Twee() {
    return (
      <>
        <span data-testid="a">{useTelAnimatie("1000.00")}</span>
        <span data-testid="b">{useTelAnimatie("-250.00")}</span>
      </>
    );
  }

  it("duurt 600 ms", () => {
    expect(KERNCIJFER_TELDUUR_MS).toBe(600);
  });

  it("begint zonder vertraging, is bij 450 ms nog niet exact en bij 600 ms exact; beide cijfers gelijk", () => {
    const stuur = stuurFrames();
    try {
      render(<Twee />);
      stuur(0);
      // Geen vertraging: meteen bij het eerste frame staat de tussenstand er (hier nog 0).
      expect(screen.getByTestId("a").textContent).toBe("0.00");
      stuur(300);
      expect(screen.getByTestId("a").textContent).not.toBe("1000.00");
      expect(screen.getByTestId("a").textContent).not.toBe("0.00");
      expect(screen.getByTestId("b").textContent).not.toBe("-250.00");
      stuur(450);
      expect(screen.getByTestId("a").textContent).not.toBe("1000.00");
      stuur(600);
      expect(screen.getByTestId("a").textContent).toBe("1000.00");
      expect(screen.getByTestId("b").textContent).toBe("-250.00");
    } finally {
      vi.restoreAllMocks();
      vi.unstubAllGlobals();
    }
  });

  it("met animaties uit staat direct de eindwaarde er", () => {
    document.documentElement.classList.add("animaties-uit");
    try {
      render(<Twee />);
      expect(screen.getByTestId("a").textContent).toBe("1000.00");
      expect(screen.getByTestId("b").textContent).toBe("-250.00");
    } finally {
      document.documentElement.classList.remove("animaties-uit");
    }
  });

  it("met prefers-reduced-motion: reduce tonen useTelAnimatie en Bedrag (kerncijfer) op het eerste frame direct het eindbedrag zonder rAF", () => {
    zetMinderBeweging(true);
    const raf = vi.fn();
    vi.stubGlobal("requestAnimationFrame", raf);
    render(
      <>
        <Twee />
        <Bedrag waarde="1000.10" variant="kerncijfer" />
      </>,
    );
    expect(screen.getByTestId("a").textContent).toBe("1000.00");
    expect(screen.getByTestId("b").textContent).toBe("-250.00");
    expect(document.querySelector('[data-bedrag="1000.10"]')?.textContent).toBe("€\u00a01.000,10");
    expect(raf).not.toHaveBeenCalled();
  });

  it("TelCijfer geeft schermlezers altijd direct de exacte eindwaarde", () => {
    const stuur = stuurFrames();
    try {
      render(<TelCijfer waarde="48250.00" opmaak={(w) => `€ ${w}`} />);
      stuur(0);
      expect(document.querySelector(".sr-only")?.textContent).toBe("€ 48250.00");
    } finally {
      vi.restoreAllMocks();
      vi.unstubAllGlobals();
    }
  });
});

describe("CSS-contract", () => {
  const css = readFileSync(resolve(__dirname, "animaties.css"), "utf8");
  it("bevat de uitzetregels voor zowel html.animaties-uit als prefers-reduced-motion en geen categorieën meer", () => {
    expect(css).toContain("html.animaties-uit");
    expect(css).not.toMatch(/data-anim-/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
    const tokens = readFileSync(resolve(__dirname, "tokens.css"), "utf8");
    expect(tokens).toMatch(/html\.animaties-uit \*,[\s\S]*?transition-duration: 0\.01ms !important;/);
    expect(tokens).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?transition-duration: 0\.01ms !important;/);
  });
  it("animeert in keyframes alleen opacity, transform en stroke-dashoffset", () => {
    const blokken = [...css.matchAll(/@keyframes [\w-]+ \{([\s\S]*?\})\s*\}/g)].map((m) => m[1] ?? "");
    expect(blokken.length).toBeGreaterThan(5);
    for (const b of blokken) {
      for (const eig of b.matchAll(/([a-z-]+):/g)) expect(["opacity", "transform", "stroke-dashoffset"]).toContain(eig[1]);
    }
  });
  it("animeert Voortgangsbalk met transform: scaleX(...) in plaats van width", () => {
    const { container } = render(<Voortgangsbalk label="Upload" percentage={40} />);
    const vulling = container.querySelector('[role="progressbar"] > div') as HTMLElement;
    expect(vulling.style.transform).toBe("scaleX(0.4)");
    expect(vulling.style.width).toBe("");
    expect(vulling.className).toContain("transition-transform");
  });
});

function Lijst({ items }: { items: string[] }) {
  // Elke render een nieuwe array met dezelfde inhoud: mag geen lus geven (vergelijken op sleutel).
  const rijen = useVerdwijnendeRijen([...items], (x) => x, 160);
  return (
    <ul>
      {rijen.map(({ item, fase }) => (
        <li key={item} {...uitRijProps(fase, "rij")}>
          {item}
        </li>
      ))}
    </ul>
  );
}

describe("uit-animatie bij verwijderen van rijen", () => {
  it("houdt een verwijderde rij 160 ms op haar plek, niet bedienbaar en niet voorgelezen", () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<Lijst items={["a", "b", "c"]} />);
      rerender(<Lijst items={["a", "c"]} />);
      const items = screen.getAllByRole("listitem", { hidden: true });
      expect(items.map((li) => li.textContent)).toEqual(["a", "b", "c"]);
      const b = items[1] as HTMLElement;
      expect(b.getAttribute("data-fase")).toBe("uit");
      expect(b.className).toBe("rij anim-lijst-uit");
      expect(b.getAttribute("aria-hidden")).toBe("true");
      expect(b.hasAttribute("inert")).toBe(true);
      expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["a", "c"]);
      act(() => {
        vi.advanceTimersByTime(170);
      });
      expect(screen.getAllByRole("listitem", { hidden: true }).map((li) => li.textContent)).toEqual(["a", "c"]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("laat een rij die terugkomt niet dubbel staan", () => {
    const { rerender } = render(<Lijst items={["a", "b"]} />);
    rerender(<Lijst items={["a"]} />);
    rerender(<Lijst items={["a", "b"]} />);
    expect(screen.getAllByRole("listitem", { hidden: true }).map((li) => li.textContent)).toEqual(["a", "b"]);
  });

  it("verwijdert direct met animaties uit", () => {
    bewaarAnimatieVoorkeur({ ...standaardAnimatieVoorkeur(), aan: false });
    const { rerender } = render(<Lijst items={["a", "b"]} />);
    rerender(<Lijst items={["b"]} />);
    expect(screen.getAllByRole("listitem", { hidden: true }).map((li) => li.textContent)).toEqual(["b"]);
  });
});

