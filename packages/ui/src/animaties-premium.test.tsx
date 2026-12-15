import { act, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { bewaarAnimatieVoorkeur, herlaadAnimatieVoorkeur, pasAnimatieVoorkeurToe, standaardAnimatieVoorkeur } from "./animaties/voorkeur";
import { Luisterstreepjes, NaarBovenKnop, Tip, useRijMarkering, VasthoudKnop, WisselendeWachttekst, WisselIcoon } from "./animaties/premium";

const animeer = vi.fn<(frames: Keyframe[], opties?: KeyframeAnimationOptions) => Animation>(() => ({}) as Animation);

beforeEach(() => {
  localStorage.clear();
  herlaadAnimatieVoorkeur();
  pasAnimatieVoorkeurToe(standaardAnimatieVoorkeur());
  animeer.mockClear();
  (HTMLElement.prototype as unknown as { animate: unknown }).animate = animeer;
});
afterEach(() => {
  delete (HTMLElement.prototype as unknown as { animate?: unknown }).animate;
  vi.useRealTimers();
});

function zetUit() {
  act(() => bewaarAnimatieVoorkeur({ ...standaardAnimatieVoorkeur(), aan: false }));
}

describe("CSS-contract (ANIMATIES-FO §7.1, deel 2)", () => {
  const css = readFileSync(resolve(__dirname, "animaties.css"), "utf8");
  it.each(["anim-luisteren", "anim-tooltip", "anim-rij-bewaard", "anim-naar-boven", "anim-vasthoud-vulling"])("definieert %s binnen @media screen", (klasse) => {
    expect(css).toContain(`.${klasse}`);
  });
  it("zet de nieuwe keyframe-animaties uit onder html.animaties-uit", () => {
    for (const k of ["anim-luisteren > span", "anim-tooltip", "anim-rij-bewaard > td::after", "anim-naar-boven"]) {
      expect(css).toContain(`html.animaties-uit .${k}`);
    }
  });
  it("beweegt alleen transform en opacity in de nieuwe keyframes", () => {
    const deel = css.slice(css.indexOf("deel 2"));
    const keyframes = deel.match(/@keyframes[^{]+\{(?:[^{}]*\{[^}]*\})+\s*\}/g) ?? [];
    // 4 uit deel 2, 2 uit IMMERSIEF-STANDAARD-1 (toestand-in, dialoog-uit-knop).
    // plus 2 uit IMMERSIEF-STANDAARD-2 (melding-in, rand-groei) en 1 uit FLYOUT-1 (flyout-ontvouw),
    // plus 1 uit FLYOUT-CATALOGUS-1 (rand-groei-x, de rand van het accent flyout·3 boven of onder),
    // plus 1 uit KNOP-D1-SCHADUW-1 (kalender-op, de kalender van datumveld·D1 schaalt uit zijn knop),
    // plus 2 uit IMMERSIEF-BATCH-3 (lezing-op, het lezingkaartje van datumveld·D2; zoekkeuze-op, de lijst van
    // zoekkeuze·D1), plus 6 uit IMMERSIEF-BATCH-4 (toast-stapel-in, tooltip-vaag, tooltip-groei-onder en -boven,
    // zoek-pil-veer, voortgang-waarschuwing-in).
    expect(keyframes.length).toBe(19);
    for (const k of keyframes) {
      const eigenschappen = [...k.matchAll(/([a-z-]+)\s*:/g)].map((m) => m[1]);
      expect(eigenschappen.every((e) => e === "transform" || e === "opacity")).toBe(true);
    }
  });
});

describe("Luisterstreepjes", () => {
  it("is decoratief met drie streepjes", () => {
    render(<Luisterstreepjes />);
    const el = screen.getByTestId("luisterstreepjes");
    expect(el).toHaveAttribute("aria-hidden", "true");
    expect(el.children).toHaveLength(3);
  });
});

describe("Tip", () => {
  it("toont de tip bij focus, beschrijft de knop zelf en verdwijnt bij Esc en blur", () => {
    vi.useFakeTimers();
    render(
      <Tip tekst="Downloaden">
        <button type="button" aria-label="Downloaden">↓</button>
      </Tip>,
    );
    expect(screen.queryByRole("tooltip")).toBeNull();
    const knop = screen.getByRole("button");
    fireEvent.focus(knop);
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("Downloaden");
    expect(tip.className).toContain("anim-tooltip");
    expect(knop).toHaveAttribute("aria-describedby", tip.id);
    fireEvent.keyDown(knop, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(knop).not.toHaveAttribute("aria-describedby");
    fireEvent.mouseEnter(knop.parentElement as HTMLElement);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    fireEvent.mouseLeave(knop.parentElement as HTMLElement);
    // Binnen de hoverbrug van 120 ms blijft de tip open (WCAG 1.4.13).
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(130);
    });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("blijft open wanneer de muis van de knop naar de tipbubbel beweegt (WCAG 1.4.13)", () => {
    vi.useFakeTimers();
    render(
      <Tip tekst="Kopieer rekeningnummer">
        <button type="button" aria-label="Kopiëren">⧉</button>
      </Tip>,
    );
    const knop = screen.getByRole("button");
    fireEvent.mouseEnter(knop.parentElement as HTMLElement);
    const tip = screen.getByRole("tooltip");
    expect(tip.className).toContain("pointer-events-auto");

    fireEvent.mouseLeave(knop.parentElement as HTMLElement);
    act(() => {
      vi.advanceTimersByTime(60);
    });
    fireEvent.mouseEnter(tip);
    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    fireEvent.mouseLeave(tip);
    act(() => {
      vi.advanceTimersByTime(130);
    });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("behoudt een bestaande aria-describedby op het interactieve kind en ondersteunt plaats rechts en links", () => {
    render(
      <Tip tekst="Zijbalktip" plaats="rechts">
        <button type="button" aria-describedby="extra-uitleg">Overzicht</button>
      </Tip>,
    );
    const knop = screen.getByRole("button", { name: "Overzicht" });
    expect(knop).toHaveAttribute("aria-describedby", "extra-uitleg");
    fireEvent.focus(knop);
    const tip = screen.getByRole("tooltip");
    expect(knop).toHaveAttribute("aria-describedby", `extra-uitleg ${tip.id}`);
    fireEvent.blur(knop);
    expect(knop).toHaveAttribute("aria-describedby", "extra-uitleg");
  });

  it("vangt Escape in de capture-fase op zodat alleen de tip sluit en een oudervenster open blijft", async () => {
    const { Dialoog } = await import("./componenten/Dialoog");
    const onOpenChange = vi.fn();
    render(
      <Dialoog open onOpenChange={onOpenChange} titel="Testdialoog">
        <Tip tekst="Hulptip in venster">
          <button type="button">Actie</button>
        </Tip>
      </Dialoog>,
    );
    const knop = screen.getByRole("button", { name: "Actie" });
    fireEvent.focus(knop);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Hulptip in venster");

    fireEvent.keyDown(knop, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(onOpenChange).not.toHaveBeenCalledWith(false);

    fireEvent.keyDown(knop, { key: "Escape" });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe("Tip (aanvulling: Esc elders, aanraking, uitschakelen, leeg)", () => {
  it("sluit bij Esc op het document, ook als de focus niet in de wikkel staat (hover)", () => {
    render(
      <Tip tekst="Uitleg">
        <button type="button">Knop</button>
      </Tip>,
    );
    fireEvent.mouseEnter(screen.getByRole("button").parentElement as HTMLElement);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("toont de tip na vasthouden op een aanraakscherm en laat hem na enkele seconden verdwijnen", () => {
    vi.useFakeTimers();
    render(
      <Tip tekst="Uitleg">
        <button type="button">Knop</button>
      </Tip>,
    );
    const wikkel = screen.getByRole("button").parentElement as HTMLElement;
    fireEvent.touchStart(wikkel);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.queryByRole("tooltip")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByRole("tooltip")).toHaveTextContent("Uitleg");
    act(() => {
      vi.advanceTimersByTime(4100);
    });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("een korte tik toont geen tip (touchEnd vóór de pauze)", () => {
    vi.useFakeTimers();
    render(
      <Tip tekst="Uitleg">
        <button type="button">Knop</button>
      </Tip>,
    );
    const wikkel = screen.getByRole("button").parentElement as HTMLElement;
    fireEvent.touchStart(wikkel);
    fireEvent.touchEnd(wikkel);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("toont niets als de gebruiker tooltips heeft uitgezet", () => {
    act(() => bewaarAnimatieVoorkeur({ ...standaardAnimatieVoorkeur(), extra: { ...standaardAnimatieVoorkeur().extra, tooltips: false } }));
    render(
      <Tip tekst="Uitleg">
        <button type="button">Knop</button>
      </Tip>,
    );
    const knop = screen.getByRole("button");
    fireEvent.focus(knop);
    fireEvent.mouseEnter(knop.parentElement as HTMLElement);
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(knop.parentElement).not.toHaveAttribute("aria-describedby");
  });

  it("toont geen tip zonder tekst en maakt de wikkel focusbaar alleen als er een tip is", () => {
    const { rerender } = render(
      <Tip tekst={undefined} focusbaar>
        <span>Uitleg</span>
      </Tip>,
    );
    const wikkel = screen.getByText("Uitleg").parentElement as HTMLElement;
    expect(wikkel).not.toHaveAttribute("tabindex");
    fireEvent.mouseEnter(wikkel);
    expect(screen.queryByRole("tooltip")).toBeNull();
    rerender(
      <Tip tekst="Meer uitleg" focusbaar>
        <span>Uitleg</span>
      </Tip>,
    );
    expect(wikkel).toHaveAttribute("tabindex", "0");
    fireEvent.focus(wikkel);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Meer uitleg");
  });

  it("sluit bij een klik zodat de tip de knop niet bedekt", () => {
    render(
      <Tip tekst="Uitleg">
        <button type="button">Knop</button>
      </Tip>,
    );
    const knop = screen.getByRole("button");
    fireEvent.mouseEnter(knop.parentElement as HTMLElement);
    fireEvent.click(knop);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});

describe("WisselIcoon", () => {
  function Proef() {
    const [s, setS] = useState("kopieer");
    return (
      <button type="button" onClick={() => setS("gelukt")}>
        <WisselIcoon stand={s}>{s}</WisselIcoon>
      </button>
    );
  }
  it("speelt niets bij het eerste tonen en schaalt in bij een andere stand", () => {
    render(<Proef />);
    expect(animeer).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button"));
    expect(animeer).toHaveBeenCalledTimes(1);
    expect(animeer.mock.calls[0]?.[0]?.[0]).toMatchObject({ opacity: 0, transform: "scale(0.7)" });
  });
  it("speelt niets als Animaties uit staat", () => {
    zetUit();
    render(<Proef />);
    fireEvent.click(screen.getByRole("button"));
    expect(animeer).not.toHaveBeenCalled();
  });
});

describe("useRijMarkering", () => {
  function Proef() {
    const m = useRijMarkering(1000);
    return (
      <table>
        <tbody>
          {["A", "B"].map((s) => (
            <tr key={s} data-testid={s} className={m.klasse(s)}>
              <td>
                <button type="button" onClick={() => m.markeer(s)}>
                  {s}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  it("markeert alleen de bewaarde rij en haalt de markering na de duur weg", () => {
    vi.useFakeTimers();
    render(<Proef />);
    fireEvent.click(screen.getByRole("button", { name: "B" }));
    expect(screen.getByTestId("B")).toHaveClass("anim-rij-bewaard");
    expect(screen.getByTestId("A")).not.toHaveClass("anim-rij-bewaard");
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByTestId("B")).not.toHaveClass("anim-rij-bewaard");
  });
  it("markeert niets als Animaties uit staat", () => {
    zetUit();
    render(<Proef />);
    fireEvent.click(screen.getByRole("button", { name: "B" }));
    expect(screen.getByTestId("B")).not.toHaveClass("anim-rij-bewaard");
  });
});

describe("NaarBovenKnop", () => {
  function Proef() {
    return (
      <main id="hoofdinhoud" tabIndex={-1}>
        <p>inhoud</p>
        <NaarBovenKnop drempel={500} />
      </main>
    );
  }
  it("verschijnt pas na de drempel, scrollt naar boven en zet de focus op de container", () => {
    render(<Proef />);
    expect(screen.queryByRole("button", { name: "Naar boven" })).toBeNull();
    const main = document.getElementById("hoofdinhoud") as HTMLElement;
    const scrollTo = vi.fn();
    main.scrollTo = scrollTo as unknown as typeof main.scrollTo;
    main.scrollTop = 400;
    fireEvent.scroll(main);
    expect(screen.queryByRole("button", { name: "Naar boven" })).toBeNull();
    main.scrollTop = 900;
    fireEvent.scroll(main);
    const knop = screen.getByRole("button", { name: "Naar boven" });
    expect(knop).toHaveClass("anim-naar-boven");
    fireEvent.click(knop);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    expect(document.activeElement).toBe(main);
  });
  it("scrollt zonder vloeiende beweging als Animaties uit staat", () => {
    zetUit();
    render(<Proef />);
    const main = document.getElementById("hoofdinhoud") as HTMLElement;
    const scrollTo = vi.fn();
    main.scrollTo = scrollTo as unknown as typeof main.scrollTo;
    main.scrollTop = 900;
    fireEvent.scroll(main);
    fireEvent.click(screen.getByRole("button", { name: "Naar boven" }));
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" });
  });
});

describe("VasthoudKnop", () => {
  it("voltooit pas na de volle duur vasthouden en annuleert bij eerder loslaten", () => {
    vi.useFakeTimers();
    const klaar = vi.fn();
    const terug = vi.fn();
    render(
      <VasthoudKnop onVoltooid={klaar} terugval={terug} duurMs={1000}>
        Verwijderen
      </VasthoudKnop>,
    );
    const knop = screen.getByRole("button", { name: "Verwijderen" });
    fireEvent.pointerDown(knop);
    expect(knop).toHaveAttribute("data-vast", "ja");
    act(() => vi.advanceTimersByTime(600));
    fireEvent.pointerUp(knop);
    act(() => vi.advanceTimersByTime(1000));
    expect(klaar).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Houd de knop vast");
    fireEvent.pointerDown(knop);
    act(() => vi.advanceTimersByTime(1000));
    expect(klaar).toHaveBeenCalledTimes(1);
    expect(terug).not.toHaveBeenCalled();
  });
  it("werkt met het toetsenbord (spatie vasthouden)", () => {
    vi.useFakeTimers();
    const klaar = vi.fn();
    render(
      <VasthoudKnop onVoltooid={klaar} terugval={() => undefined} duurMs={800}>
        Verwijderen
      </VasthoudKnop>,
    );
    const knop = screen.getByRole("button", { name: "Verwijderen" });
    fireEvent.keyDown(knop, { key: " " });
    act(() => vi.advanceTimersByTime(800));
    expect(klaar).toHaveBeenCalledTimes(1);
  });
  it("is met Animaties uit een gewone knop die de terugval (bevestigingsvraag) aanroept", () => {
    zetUit();
    const klaar = vi.fn();
    const terug = vi.fn();
    render(
      <VasthoudKnop onVoltooid={klaar} terugval={terug}>
        Verwijderen
      </VasthoudKnop>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Verwijderen" }));
    expect(terug).toHaveBeenCalledTimes(1);
    expect(klaar).not.toHaveBeenCalled();
  });
});

describe("WisselendeWachttekst", () => {
  it("kondigt alleen de eerste tekst aan, wisselt daarna zichtbaar en blijft op de laatste staan", () => {
    vi.useFakeTimers();
    render(<WisselendeWachttekst teksten={["Een", "Twee", "Drie"]} intervalMs={1000} />);
    expect(screen.getByRole("status")).toHaveTextContent("Een");
    expect(screen.getByTestId("wachttekst")).toHaveTextContent("Een");
    expect(animeer).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByTestId("wachttekst")).toHaveTextContent("Twee");
    expect(animeer).toHaveBeenCalledTimes(1);
    act(() => vi.advanceTimersByTime(5000));
    expect(screen.getByTestId("wachttekst")).toHaveTextContent("Drie");
    expect(screen.getByRole("status")).toHaveTextContent("Een");
  });
  it("wisselt ook met Animaties uit, maar zonder beweging", () => {
    vi.useFakeTimers();
    zetUit();
    render(<WisselendeWachttekst teksten={["Een", "Twee"]} intervalMs={1000} />);
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByTestId("wachttekst")).toHaveTextContent("Twee");
    expect(animeer).not.toHaveBeenCalled();
  });
});
