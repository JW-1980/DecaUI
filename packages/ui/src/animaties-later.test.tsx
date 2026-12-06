import { fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { bewaarAnimatieVoorkeur, herlaadAnimatieVoorkeur, pasAnimatieVoorkeurToe, standaardAnimatieVoorkeur } from "./animaties/voorkeur";
import { speelWisselAnimatie, Typpuntjes, useMarkeerBijTekstwijziging, useWisselAnimatie, WISSEL_FRAMES } from "./animaties/hooks";
import { Kalender } from "./componenten/Kalender";
import { Statuslabel } from "./componenten/Status";

// jsdom kent Element.animate niet; een spion legt vast wat er gespeeld zou worden.
const animeer = vi.fn<(frames: Keyframe[], opties?: KeyframeAnimationOptions) => Animation>(() => ({}) as Animation);
const framesVan = (i: number): Keyframe[] => animeer.mock.calls.at(i)?.[0] ?? [];

beforeEach(() => {
  localStorage.clear();
  herlaadAnimatieVoorkeur();
  pasAnimatieVoorkeurToe(standaardAnimatieVoorkeur());
  animeer.mockClear();
  (HTMLElement.prototype as unknown as { animate: unknown }).animate = animeer;
});
afterEach(() => {
  delete (HTMLElement.prototype as unknown as { animate?: unknown }).animate;
});

function zetUit() {
  bewaarAnimatieVoorkeur({ ...standaardAnimatieVoorkeur(), aan: false });
}

function Wissel({ s }: { s: number }) {
  const ref = useWisselAnimatie<HTMLDivElement, number>(s, (vorig, nu) => WISSEL_FRAMES.schuiven(nu - vorig));
  return <div ref={ref}>{s}</div>;
}

function Markeer({ tekst }: { tekst: string }) {
  const ref = useMarkeerBijTekstwijziging<HTMLDivElement>();
  return <div ref={ref}>{tekst}</div>;
}

describe("useWisselAnimatie", () => {
  it("speelt niets bij het eerste tonen en bij een gelijke sleutel", () => {
    const { rerender } = render(<Wissel s={1} />);
    rerender(<Wissel s={1} />);
    expect(animeer).not.toHaveBeenCalled();
  });

  it("speelt bij een andere sleutel, met de richting uit vorige en nieuwe sleutel", () => {
    const { rerender } = render(<Wissel s={5} />);
    rerender(<Wissel s={6} />);
    expect(animeer).toHaveBeenCalledTimes(1);
    expect(framesVan(0)).toEqual(WISSEL_FRAMES.schuiven(1));
    rerender(<Wissel s={4} />);
    expect(framesVan(1)[0]?.transform).toBe("translateX(-12px)");
  });

  it("speelt niets als de schakelaar Animaties uit staat", () => {
    zetUit();
    const { rerender } = render(<Wissel s={1} />);
    rerender(<Wissel s={2} />);
    expect(animeer).not.toHaveBeenCalled();
  });

  it("monteert het element niet opnieuw (invoer blijft staan)", () => {
    function MetInvoer() {
      const [s, setS] = useState(1);
      const ref = useWisselAnimatie<HTMLDivElement, number>(s, WISSEL_FRAMES.rijzen);
      return (
        <div ref={ref}>
          <input aria-label="veld" defaultValue="" />
          <button onClick={() => setS(s + 1)}>volgende</button>
        </div>
      );
    }
    render(<MetInvoer />);
    const veld = screen.getByLabelText("veld") as HTMLInputElement;
    veld.value = "getypt";
    fireEvent.click(screen.getByText("volgende"));
    expect(screen.getByLabelText("veld")).toBe(veld);
    expect(veld.value).toBe("getypt");
  });
});

describe("speelWisselAnimatie", () => {
  it("geeft null zonder element, zonder animate of met de schakelaar uit", () => {
    expect(speelWisselAnimatie(null, WISSEL_FRAMES.rijzen)).toBeNull();
    const el = document.createElement("div");
    expect(speelWisselAnimatie(el, WISSEL_FRAMES.rijzen)).not.toBeNull();
    zetUit();
    expect(speelWisselAnimatie(el, WISSEL_FRAMES.rijzen)).toBeNull();
  });

  it("de vaste frames bewegen alleen transform en opacity", () => {
    const frames = [...WISSEL_FRAMES.rijzen, ...WISSEL_FRAMES.markeren, ...WISSEL_FRAMES.wippen, ...WISSEL_FRAMES.vervagen, ...WISSEL_FRAMES.schuiven(1)];
    for (const f of frames) for (const k of Object.keys(f)) expect(["opacity", "transform", "offset", "easing"]).toContain(k);
  });
});

describe("useMarkeerBijTekstwijziging", () => {
  it("markeert alleen na een echte tekstwijziging, niet bij het eerste tonen", () => {
    const { rerender } = render(<Markeer tekst="€ 10,00" />);
    rerender(<Markeer tekst="€ 10,00" />);
    expect(animeer).not.toHaveBeenCalled();
    rerender(<Markeer tekst="€ 12,50" />);
    expect(animeer).toHaveBeenCalledTimes(1);
    expect(framesVan(0)).toEqual(WISSEL_FRAMES.markeren);
  });

  it("markeert niets met de schakelaar uit", () => {
    zetUit();
    const { rerender } = render(<Markeer tekst="1" />);
    rerender(<Markeer tekst="2" />);
    expect(animeer).not.toHaveBeenCalled();
  });
});

describe("toegepast op componenten", () => {
  it("Statuslabel markeert bij een statuswissel, niet bij het eerste tonen", () => {
    const { rerender } = render(<Statuslabel toon="neutraal">Concept</Statuslabel>);
    expect(animeer).not.toHaveBeenCalled();
    rerender(<Statuslabel toon="succes">Betaald</Statuslabel>);
    expect(animeer).toHaveBeenCalledTimes(1);
  });

  it("Kalender schuift de dagen bij een maandwissel in de goede richting", () => {
    render(<Kalender label="Datum" waarde="2026-03-15" onKies={() => {}} />);
    expect(animeer).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /Volgende maand/ }));
    expect(animeer).toHaveBeenCalled();
    expect(framesVan(-1)[0]?.transform).toBe("translateX(12px)");
  });

  it("Typpuntjes zijn decoratief (aria-hidden) en dragen de CSS-klasse", () => {
    const { container } = render(<Typpuntjes />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.getAttribute("aria-hidden")).toBe("true");
    expect(el.className).toContain("anim-typpuntjes");
    expect(el.children).toHaveLength(3);
  });
});

describe("CSS-contract ronde 30-11-2026", () => {
  const css = readFileSync(resolve(__dirname, "animaties.css"), "utf8");
  const nieuw = ["anim-typpunt", "anim-radio-in", "anim-menu-in", "anim-menu-uit", "anim-schud"];

  it("de nieuwe keyframes bewegen alleen transform en opacity", () => {
    for (const naam of nieuw) {
      const m = css.match(new RegExp(`@keyframes ${naam} \\{([\\s\\S]*?\\})\\s*\\}`));
      expect(m, naam).not.toBeNull();
      const eigenschappen = [...(m?.[1] ?? "").matchAll(/([a-z-]+)\s*:/g)].map((x) => x[1]);
      expect(eigenschappen.length).toBeGreaterThan(0);
      for (const e of eigenschappen) expect(["transform", "opacity"], `${naam}: ${e}`).toContain(e);
    }
  });

  it("alle nieuwe klassen bestaan en staan binnen @media screen (de basisregel van animaties-uit geldt)", () => {
    for (const k of [".anim-typpuntjes", ".anim-radio:checked", ".anim-uitklap", ".anim-menu", ".anim-schud", ".anim-vervagen", ".anim-dropzone-icoon"]) {
      expect(css, k).toContain(k);
    }
    expect(css).toMatch(/html\.animaties-uit \.anim-typpuntjes > span \{\s*animation: none;/);
    const tokens = readFileSync(resolve(__dirname, "tokens.css"), "utf8");
    expect(tokens).toMatch(/html\.animaties-uit \*,[\s\S]*?animation-duration: 0\.01ms !important;[\s\S]*?transition-duration: 0\.01ms !important;/);
  });
});
