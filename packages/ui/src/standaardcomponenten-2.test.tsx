import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { useRef, useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { bewaarAnimatieVoorkeur, herlaadAnimatieVoorkeur, pasAnimatieVoorkeurToe, standaardAnimatieVoorkeur } from "./animaties/voorkeur";
import { AiToverknop, herstelAiGlinster } from "./componenten/AiToverknop";
import { Bestandskiezer } from "./componenten/Bestandskiezer";
import { Flyout, flyoutOpenerProps } from "./componenten/Flyout";
import { immersieRolVoor, standaardImmersieVariant } from "./animaties/immersie";
import { Datumveld, Invoerveld } from "./componenten/Invoer";
import { Kaart } from "./componenten/Kaart";
import { Laadwissel, LAADWISSEL_DUUR_MS } from "./componenten/Laadwissel";
import { Tabs } from "./componenten/Tabs";
import { controleerToegankelijkheid } from "./test/axe";

const css = readFileSync(resolve(__dirname, "animaties.css"), "utf8");
const podiumNext = readFileSync(resolve(__dirname, "podium-next.css"), "utf8");

beforeEach(() => {
  localStorage.clear();
  herlaadAnimatieVoorkeur();
  pasAnimatieVoorkeurToe(standaardAnimatieVoorkeur());
});
afterEach(() => {
  vi.useRealTimers();
  document.documentElement.classList.remove("animaties-uit");
});

/** De declaraties van de eerste regel met precies deze selector. */
function regel(bron: string, selector: string): string {
  const i = bron.indexOf(`${selector} {`);
  expect(i, `regel ${selector} ontbreekt`).toBeGreaterThanOrEqual(0);
  return bron.slice(i, bron.indexOf("}", i));
}

describe("AI-GLINSTER-1", () => {
  it("speelt hoogstens twee keer en is klaar vóór de budgetmeting van 1,6 s", () => {
    const decl = regel(css, ".anim-ai-glinster");
    expect(decl).not.toMatch(/infinite/);
    const m = decl.match(/animation:\s*anim-ai-glinster\s+(\d+)ms\s+\S+\s+(\d+)\s+both/);
    expect(m, decl).not.toBeNull();
    const [duur, keer] = [Number(m![1]), Number(m![2])];
    expect(keer).toBeLessThanOrEqual(2);
    expect(duur * keer).toBeLessThan(1600);
  });
  it("staat met animaties uit direct stil", () => {
    expect(css).toMatch(/html\.animaties-uit \.anim-ai-glinster \{\s*animation: none;/);
  });
  it("duurt samen hoogstens 600 ms (2 × 300 ms) en eindigt in de rusttoestand", () => {
    const decl = regel(css, ".anim-ai-glinster");
    const m = decl.match(/animation:\s*anim-ai-glinster\s+(\d+)ms\s+\S+\s+(\d+)\s+both/)!;
    expect(Number(m[1])).toBe(300);
    expect(Number(m[1]) * Number(m[2])).toBeLessThanOrEqual(600);
    expect(css).toMatch(/@keyframes anim-ai-glinster \{[^@]*?100% \{ opacity: 1; transform: none; \}/);
  });
  it("speelt eenmalig per schermopening, niet opnieuw bij een latere remount op hetzelfde scherm", () => {
    herstelAiGlinster();
    const oudHash = window.location.hash;
    let nu = 10_000;
    const klok = vi.spyOn(performance, "now").mockImplementation(() => nu);
    const knop = () => <AiToverknop functie="A01" label="Met AI invullen" watAiDoet="vult in" onStart={() => {}} toestand="ingeschakeld" />;
    try {
      window.location.hash = "#/relaties";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      const eerste = render(<>{knop()}{knop()}</>);
      const punten = eerste.container.querySelectorAll("[data-ai-glinster]");
      expect([...punten].map((p) => p.getAttribute("data-ai-glinster"))).toEqual(["speelt", "speelt"]);
      expect(punten[0]!.classList.contains("anim-ai-glinster")).toBe(true);
      eerste.unmount();
      // Filteren of bladeren: de knop komt later op hetzelfde scherm terug, ook met andere zoekparameters.
      nu += 2_000;
      window.location.hash = "#/relaties?zoek=jansen";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      const tweede = render(knop());
      const punt = tweede.container.querySelector("[data-ai-glinster]")!;
      expect(punt.getAttribute("data-ai-glinster")).toBe("stil");
      expect(punt.classList.contains("anim-ai-glinster")).toBe(false);
      tweede.unmount();
      // Een ander scherm en terug is een nieuwe opening.
      window.location.hash = "#/bank";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      window.location.hash = "#/relaties";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      nu += 2_000;
      const derde = render(knop());
      expect(derde.container.querySelector("[data-ai-glinster]")!.getAttribute("data-ai-glinster")).toBe("speelt");
    } finally {
      klok.mockRestore();
      window.location.hash = oudHash;
      herstelAiGlinster();
    }
  });
});

describe("KAARTSCHADUW-1", () => {
  it("geeft elke kaart niveau 1 en een klikbare kaart bij aanwijzen of focus niveau 3", () => {
    expect(regel(podiumNext, ':root:is([data-theme="light"], [data-theme="dark"], :not([data-theme])) [data-kaart]')).toContain("var(--pn-schaduw-1)");
    expect(
      regel(podiumNext, ':root:is([data-theme="light"], [data-theme="dark"], :not([data-theme])) [data-kaart][data-als-link]:is(:hover, :focus-within)'),
    ).toContain("var(--pn-schaduw-3)");
    expect(regel(css, '[data-immersief="kaart·D1"][data-als-link]:is(:hover, :focus-within)')).toContain("--pn-schaduw-3");
  });
  it("draagt standaard de variant kaart·D1", () => {
    const { container } = render(<Kaart titel="Omzet" alsLink href="#/omzet">x</Kaart>);
    expect(container.querySelector("[data-kaart]")).toHaveAttribute("data-immersief", "kaart·D1");
  });
});

describe("SKELET-OVERGANG-1 Laadwissel", () => {
  function Proef({ beginLaden = true, immersief }: { beginLaden?: boolean; immersief?: false }) {
    const [laden, setLaden] = useState(beginLaden);
    return (
      <>
        <button onClick={() => setLaden((l) => !l)}>wissel</button>
        <Laadwissel laden={laden} label="Artikelen laden…" immersief={immersief}>
          <p>Inhoud geladen</p>
        </Laadwissel>
      </>
    );
  }

  it("toont tijdens het laden het skelet met aria-busy en nog geen inhoud", () => {
    const { container } = render(<Proef />);
    const wissel = container.querySelector("[data-laadwissel]")!;
    expect(wissel).toHaveAttribute("aria-busy", "true");
    expect(wissel).toHaveAttribute("data-laadwissel-stand", "laden");
    expect(screen.getByRole("status")).toHaveTextContent("Artikelen laden…");
    expect(screen.queryByText("Inhoud geladen")).toBeNull();
  });

  it("legt skelet en inhoud in één rastercel, vaagt het skelet weg en verwijdert het daarna", () => {
    vi.useFakeTimers();
    const { container } = render(<Proef />);
    fireEvent.click(screen.getByRole("button", { name: "wissel" }));
    const wissel = container.querySelector("[data-laadwissel]")!;
    expect(wissel).not.toHaveAttribute("aria-busy");
    expect(wissel).toHaveClass("grid");
    expect(wissel).toHaveAttribute("data-laadwissel-stand", "wissel");
    const skelet = container.querySelector<HTMLElement>("[data-laadwissel-skelet]")!;
    const inhoud = container.querySelector<HTMLElement>("[data-laadwissel-inhoud]")!;
    expect(skelet.className).toContain("[grid-area:1/1]");
    expect(inhoud.className).toContain("[grid-area:1/1]");
    expect(skelet.style.opacity).toBe("0");
    expect(skelet).toHaveAttribute("aria-hidden", "true");
    expect(inhoud).toHaveAttribute("data-immersief", "toestanden·4");
    expect(screen.getByText("Inhoud geladen")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(LAADWISSEL_DUUR_MS);
    });
    expect(container.querySelector("[data-laadwissel-skelet]")).toBeNull();
    expect(wissel).toHaveAttribute("data-laadwissel-stand", "geladen");
    expect(container.querySelector("[data-laadwissel-inhoud]")).not.toHaveAttribute("data-immersief");
  });

  it("staat met animaties uit direct in de eindtoestand", () => {
    act(() => bewaarAnimatieVoorkeur({ ...standaardAnimatieVoorkeur(), aan: false }));
    const { container } = render(<Proef />);
    fireEvent.click(screen.getByRole("button", { name: "wissel" }));
    expect(container.querySelector("[data-laadwissel-skelet]")).toBeNull();
    expect(container.querySelector("[data-laadwissel-inhoud]")).not.toHaveAttribute("data-immersief");
  });

  it("staat met immersief={false} ook direct in de eindtoestand", () => {
    const { container } = render(<Proef immersief={false} />);
    fireEvent.click(screen.getByRole("button", { name: "wissel" }));
    expect(container.querySelector("[data-laadwissel-skelet]")).toBeNull();
  });

  it("is toegankelijk tijdens het laden", async () => {
    const { container } = render(<Proef />);
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
});

describe("FLYOUT-1 Flyout", () => {
  function Proef() {
    const [open, setOpen] = useState(false);
    const knop = useRef<HTMLButtonElement>(null);
    return (
      <>
        <button ref={knop} {...flyoutOpenerProps(open, "proef-flyout")} onClick={() => setOpen((o) => !o)}>
          Boekhouding
        </button>
        <button>Buiten</button>
        <Flyout open={open} onSluit={() => setOpen(false)} ankerRef={knop} id="proef-flyout" label="Boekhouding">
          <a href="#/kas">Kas</a>
          <a href="#/bank">Bank</a>
        </Flyout>
      </>
    );
  }

  it("is een benoemde niet-modale groep zonder role=dialog, bestuurd door de opener", async () => {
    const gebruiker = userEvent.setup();
    render(<Proef />);
    const opener = screen.getByRole("button", { name: "Boekhouding" });
    expect(opener).toHaveAttribute("aria-expanded", "false");
    expect(opener).not.toHaveAttribute("aria-controls");
    expect(opener).not.toHaveAttribute("aria-haspopup");
    await gebruiker.click(opener);
    const flyout = screen.getByRole("group", { name: "Boekhouding" });
    expect(flyout).toHaveAttribute("id", "proef-flyout");
    expect(opener).toHaveAttribute("aria-expanded", "true");
    expect(opener).toHaveAttribute("aria-controls", "proef-flyout");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(flyout).toHaveAttribute("data-immersief", "flyout·1");
    expect(flyout).toHaveAttribute("data-im-rol", "ondersteunend");
    expect(flyout.style.position).toBe("fixed");
    expect(flyout.style.transform).toBe("");
    expect(within(flyout).getByRole("link", { name: "Kas" })).toBeInTheDocument();
  });

  it("sluit met Escape en zet de focus terug op de opener", async () => {
    const gebruiker = userEvent.setup();
    render(<Proef />);
    const opener = screen.getByRole("button", { name: "Boekhouding" });
    await gebruiker.click(opener);
    screen.getByRole("link", { name: "Kas" }).focus();
    await gebruiker.keyboard("{Escape}");
    expect(screen.queryByRole("group", { name: "Boekhouding" })).toBeNull();
    expect(opener).toHaveFocus();
    expect(opener).toHaveAttribute("aria-expanded", "false");
  });

  it("sluit bij een klik buiten, maar niet bij een klik in de flyout", async () => {
    const gebruiker = userEvent.setup();
    render(<Proef />);
    await gebruiker.click(screen.getByRole("button", { name: "Boekhouding" }));
    fireEvent.pointerDown(screen.getByRole("link", { name: "Bank" }));
    expect(screen.getByRole("group", { name: "Boekhouding" })).toBeInTheDocument();
    fireEvent.pointerDown(screen.getByRole("button", { name: "Buiten" }));
    expect(screen.queryByRole("group", { name: "Boekhouding" })).toBeNull();
  });

  it("sluit als de focus flyout en opener verlaat", async () => {
    const gebruiker = userEvent.setup();
    render(<Proef />);
    await gebruiker.click(screen.getByRole("button", { name: "Boekhouding" }));
    const flyout = screen.getByRole("group", { name: "Boekhouding" });
    fireEvent.blur(flyout, { relatedTarget: null });
    expect(screen.getByRole("group", { name: "Boekhouding" })).toBeInTheDocument();
    fireEvent.blur(flyout, { relatedTarget: screen.getByRole("button", { name: "Buiten" }) });
    expect(screen.queryByRole("group", { name: "Boekhouding" })).toBeNull();
  });

  it("zet bij openen de focus op het actieve item, of met focusBijOpenen=\"eerste\" op het eerste", async () => {
    function MetActief({ focus }: { focus?: "eerste" | "actief" | false }) {
      const [open, setOpen] = useState(false);
      const knop = useRef<HTMLButtonElement>(null);
      return (
        <>
          <button ref={knop} {...flyoutOpenerProps(open, "fa")} onClick={() => setOpen(true)}>
            Open
          </button>
          <Flyout open={open} onSluit={() => setOpen(false)} ankerRef={knop} id="fa" label="Groep" focusBijOpenen={focus}>
            <a href="#/a">A</a>
            <a href="#/b" aria-current="page">B</a>
          </Flyout>
        </>
      );
    }
    const gebruiker = userEvent.setup();
    const { unmount } = render(<MetActief />);
    await gebruiker.click(screen.getByRole("button", { name: "Open" }));
    expect(screen.getByRole("link", { name: "B" })).toHaveFocus();
    unmount();
    const tweede = render(<MetActief focus="eerste" />);
    await gebruiker.click(screen.getByRole("button", { name: "Open" }));
    expect(screen.getByRole("link", { name: "A" })).toHaveFocus();
    tweede.unmount();
    render(<MetActief focus={false} />);
    await gebruiker.click(screen.getByRole("button", { name: "Open" }));
    expect(screen.getByRole("button", { name: "Open" })).toHaveFocus();
  });

  it("houdt de tabvolgorde opener → items → na de opener (WCAG 2.4.3)", async () => {
    const gebruiker = userEvent.setup();
    render(<Proef />);
    const opener = screen.getByRole("button", { name: "Boekhouding" });
    await gebruiker.click(opener);
    expect(screen.getByRole("link", { name: "Kas" })).toHaveFocus();
    await gebruiker.tab({ shift: true });
    expect(opener).toHaveFocus();
    expect(screen.getByRole("group", { name: "Boekhouding" })).toBeInTheDocument();
    await gebruiker.tab();
    expect(screen.getByRole("link", { name: "Kas" })).toHaveFocus();
    await gebruiker.tab();
    expect(screen.getByRole("link", { name: "Bank" })).toHaveFocus();
    await gebruiker.tab();
    expect(screen.queryByRole("group", { name: "Boekhouding" })).toBeNull();
    expect(screen.getByRole("button", { name: "Buiten" })).toHaveFocus();
  });

  it("sluit als de focus van de opener naar buiten gaat, niet als zij de flyout ingaat", async () => {
    const gebruiker = userEvent.setup();
    const onSluit = vi.fn();
    function Open() {
      const knop = useRef<HTMLButtonElement>(null);
      return (
        <>
          <button>Voor</button>
          <button ref={knop}>Opener</button>
          <button>Buiten</button>
          <Flyout open onSluit={onSluit} ankerRef={knop} id="fo" label="Open groep" focusBijOpenen={false}>
            <a href="#/x">X</a>
          </Flyout>
        </>
      );
    }
    render(<Open />);
    const opener = screen.getByRole("button", { name: "Opener" });
    opener.focus();
    await gebruiker.tab();
    expect(screen.getByRole("link", { name: "X" })).toHaveFocus();
    expect(onSluit).not.toHaveBeenCalled();
    opener.focus();
    await gebruiker.tab({ shift: true });
    expect(onSluit).toHaveBeenCalledTimes(1);
    expect(onSluit).toHaveBeenCalledWith("focus-weg");
  });

  it("begrenst eerst de hoogte en schuift daarna pas, nooit boven de bovenmarge", () => {
    const bron = readFileSync(resolve(__dirname, "componenten/Flyout.tsx"), "utf8");
    const i = { size: bron.indexOf("size({"), shift: bron.indexOf("shift({ padding: { top: bovenmarge") };
    expect(i.size).toBeGreaterThan(0);
    expect(i.shift).toBeGreaterThan(i.size);
    expect(bron).toContain("flip({ padding: 8, crossAxis: false })");
  });

  it("is statisch met immersief={false} en heeft de ontvouwregel in de CSS", () => {
    const knop = { current: document.createElement("button") };
    render(
      <Flyout open onSluit={() => {}} ankerRef={knop} id="f2" label="Stil" immersief={false}>
        x
      </Flyout>,
    );
    expect(screen.getByRole("group", { name: "Stil" })).not.toHaveAttribute("data-immersief");
    const decl = regel(css, '[data-flyout][data-immersief="flyout·1"]');
    expect(decl).toContain("200ms");
    expect(decl).toContain("--pn-schaduw-3");
  });

  it("standaard en accent komen uit keuze.json (FLYOUT-CATALOGUS-1)", () => {
    const keuze = JSON.parse(readFileSync(resolve(__dirname, "../../../tools/componenten/immersief/keuze.json"), "utf8")) as {
      componenten: Record<string, { standaard: string; accent: string | null; varianten: Record<string, { rol: string; let_op?: string }> }>;
    };
    const flyout = keuze.componenten.flyout;
    if (!flyout) throw new Error("keuze.json mist het component flyout");
    const titels = Object.keys(flyout.varianten);
    expect(titels).toHaveLength(8);
    expect(titels.indexOf(flyout.standaard)).toBe(0);
    expect(titels.indexOf(flyout.accent ?? "")).toBe(2);
    expect(standaardImmersieVariant("flyout")).toBe("flyout·1");
    expect(immersieRolVoor("flyout·3")).toBe("ondersteunend");
    // Het accent en de standaard worden overgenomen; geen van beide draagt "niet overnemen".
    expect(flyout.varianten[flyout.standaard]?.let_op).toBeUndefined();
    expect(flyout.varianten[flyout.accent ?? ""]?.let_op).toBeUndefined();
  });

  it("zet het accent flyout·3 met rol en een rand aan de kant van de opener", () => {
    const knop = { current: document.createElement("button") };
    render(
      <Flyout open onSluit={() => {}} ankerRef={knop} id="f3" label="Accent" immersief="flyout·3">
        <a href="#/kas">Kas</a>
      </Flyout>,
    );
    const groep = screen.getByRole("group", { name: "Accent" });
    expect(groep).toHaveAttribute("data-immersief", "flyout·3");
    expect(groep).toHaveAttribute("data-im-rol", "ondersteunend");
    const venster = regel(css, '[data-flyout][data-immersief="flyout·3"]');
    expect(venster).toContain("anim-flyout-ontvouw 200ms");
    expect(venster).not.toMatch(/infinite/);
    const rand = regel(css, '[data-flyout][data-immersief="flyout·3"]::before');
    expect(rand).toContain("width: 3px");
    expect(rand).toContain("var(--color-primary)");
    expect(rand).toContain("anim-rand-groei 200ms 80ms");
    expect(rand).not.toMatch(/infinite/);
    // De kant volgt de plaatsing van Floating UI.
    expect(regel(css, '[data-flyout][data-immersief="flyout·3"][data-plaatsing^="left"]::before')).toContain("right: 0");
    expect(regel(css, '[data-flyout][data-immersief="flyout·3"]:is([data-plaatsing^="bottom"], [data-plaatsing^="top"])::before')).toContain("anim-rand-groei-x");
  });

  /**
   * Rendert het accent met een opener van 40 px hoog op `openerY` en een flyout van 256 x 300 px. jsdom heeft geen
   * vensterhoogte, dus `shift` schuift de flyout omhoog tot de bovenmarge (y = 12). `hoek` zet een hoekstraal op de
   * flyout via een stijlblad (jsdom berekent die stijl). Geeft start en maat van de rand terug.
   */
  async function ankerVan(openerY: number, hoek?: string, { opener = 40, flyout = 300 } = {}): Promise<{ start: string; maat: string; top: string }> {
    const rechthoek = (x: number, y: number, width: number, height: number) =>
      ({ x, y, left: x, top: y, width, height, right: x + width, bottom: y + height, toJSON: () => ({}) }) as DOMRect;
    const knopEl = document.createElement("button");
    document.body.appendChild(knopEl);
    const stijl = document.createElement("style");
    if (hoek) stijl.textContent = `[data-flyout] { border-top-left-radius: ${hoek}; }`;
    document.head.appendChild(stijl);
    const spion = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      return this === knopEl ? rechthoek(12, openerY, 40, opener) : rechthoek(0, 0, 256, flyout);
    });
    // Floating UI meet de flyout met offsetWidth/offsetHeight; jsdom geeft daar 0.
    const hoogte = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(function (this: HTMLElement) {
      return this === knopEl ? opener : flyout;
    });
    const breedte = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function (this: HTMLElement) {
      return this === knopEl ? 40 : 256;
    });
    try {
      const knop = { current: knopEl };
      const { unmount } = render(
        <Flyout open onSluit={() => {}} ankerRef={knop} id="f4" label="Anker" immersief="flyout·3">
          <a href="#/kas">Kas</a>
        </Flyout>,
      );
      const groep = screen.getByRole("group", { name: "Anker" });
      await vi.waitFor(() => expect(groep.style.getPropertyValue("--flyout-anker-maat")).not.toBe(""));
      const uit = { start: groep.style.getPropertyValue("--flyout-anker-start"), maat: groep.style.getPropertyValue("--flyout-anker-maat"), top: groep.style.top };
      unmount();
      return uit;
    } finally {
      spion.mockRestore();
      hoogte.mockRestore();
      breedte.mockRestore();
      knopEl.remove();
      stijl.remove();
    }
  }

  it("zet de plek van de opener op de flyout, zodat de rand van het accent naar de knop wijst (F4)", async () => {
    // Opener op y = 150, flyout op y = 12: de rand staat 138 px onder de bovenkant, 40 px lang, naast de knop.
    expect(await ankerVan(150)).toEqual({ start: "138px", maat: "40px", top: "12px" });
  });

  it("houdt de rand van het accent buiten de afgeronde hoek van de flyout (N2)", async () => {
    // Opener gelijk met de bovenkant van de flyout (y = 12) en een hoekstraal van 16 px: de rand begint op 16 px en
    // eindigt bij de onderkant van de opener (40 px), dus 24 px lang en volledig recht zichtbaar.
    expect(await ankerVan(12, "16px")).toEqual({ start: "16px", maat: "24px", top: "12px" });
    // Zonder hoekstraal volgt de rand de opener precies.
    expect(await ankerVan(12)).toEqual({ start: "0px", maat: "40px", top: "12px" });
    // Ver van de hoek verandert de hoekstraal niets.
    expect(await ankerVan(150, "16px")).toEqual({ start: "138px", maat: "40px", top: "12px" });
  });

  // R3-1: de terugval van ankerPlek. Zonder terugval bleef bij een opener van 20 px half in de hoek (straal 16) maar
  // 16 tot 20 px over (4 px), en lag de rand bij een opener onder de flyout op de onderste hoek met 0 px.
  it.each([
    ["opener van 20 px half in de hoek", 12, { opener: 20 }, { start: "16px", maat: "20px", top: "12px" }],
    ["opener onder de flyout (op 320 px van 300 px)", 332, {}, { start: "244px", maat: "40px", top: "12px" }],
    ["opener boven de flyout (geschoven, 40 px erboven)", -28, {}, { start: "16px", maat: "40px", top: "12px" }],
  ] as const)("zet de rand zo dicht mogelijk bij de opener: %s (R3-1)", async (_naam, openerY, maten, verwacht) => {
    expect(await ankerVan(openerY, "16px", maten)).toEqual(verwacht);
  });

  it("geeft een rand van 0 px als de flyout lager is dan twee hoekstralen (R3-1)", async () => {
    // Flyout van 20 px met straal 16: de straal telt hoogstens voor de halve hoogte, er is geen recht stuk over.
    expect(await ankerVan(12, "16px", { flyout: 20 })).toEqual({ start: "10px", maat: "0px", top: "12px" });
  });

  it("beperkt de rand van het accent tot de opener en laat hem groeien zoals de flyout (F4, F7)", () => {
    const rand = regel(css, '[data-flyout][data-immersief="flyout·3"]::before');
    expect(rand).toContain("top: var(--flyout-anker-start");
    expect(rand).toContain("height: var(--flyout-anker-maat");
    expect(rand).toContain("max-height: 100%");
    expect(rand).toContain("transform-origin: top");
    const horizontaal = regel(css, '[data-flyout][data-immersief="flyout·3"]:is([data-plaatsing^="bottom"], [data-plaatsing^="top"])::before');
    expect(horizontaal).toContain("left: var(--flyout-anker-start");
    expect(horizontaal).toContain("width: var(--flyout-anker-maat");
    expect(horizontaal).toContain("transform-origin: left");
    // Bij `*-end` groeit de flyout van onder of rechts; de rand groeit dezelfde kant op.
    expect(regel(css, '[data-flyout][data-immersief="flyout·3"]:is([data-plaatsing^="left"], [data-plaatsing^="right"])[data-plaatsing$="-end"]::before')).toContain("transform-origin: bottom");
    expect(regel(css, '[data-flyout][data-immersief="flyout·3"]:is([data-plaatsing^="bottom"], [data-plaatsing^="top"])[data-plaatsing$="-end"]::before')).toContain("transform-origin: right");
  });
});

describe("TABS-SMAL-1", () => {
  const tabs = ["Algemeen", "Btw", "Bank", "Nummering", "Gebruikers", "Koppelingen"].map((label) => ({ id: label.toLowerCase(), label, inhoud: <p>{label}</p> }));

  it("breekt niet af maar scrollt zijwaarts", () => {
    render(<Tabs label="Instellingen" tabs={tabs} actief="algemeen" onWijzig={() => {}} />);
    const lijst = screen.getByRole("tablist");
    expect(lijst.className).toContain("flex-nowrap");
    expect(lijst.className).toContain("overflow-x-auto");
    expect(lijst.className).not.toMatch(/(^|\s)flex-wrap(\s|$)/);
    for (const tab of screen.getAllByRole("tab")) {
      expect(tab.className).toContain("shrink-0");
      // De lijst knipt af (overflow): de focusring moet binnen de tab vallen.
      expect(tab.className).toContain("focus-visible:before:-outline-offset-2");
    }
  });

  it("tekent de focusring van een onderstreepte tab boven de markering van de actieve tab", () => {
    render(<Tabs label="Instellingen" tabs={tabs} actief="algemeen" onWijzig={() => {}} />);
    const actief = screen.getByRole("tab", { name: "Algemeen" });
    const klassen = actief.className.split(/\s+/);
    // Geen ring op de tab zelf: die zou over de onderste 2 px (de markering) vallen.
    expect(klassen).toContain("focus-visible:outline-none");
    expect(klassen).not.toContain("focus-visible:outline-2");
    // Ring op ::before, binnen de tab, met de onderkant 4 px boven de onderrand: 2 px vrij boven de markering.
    for (const k of ["relative", "focus-visible:before:absolute", "focus-visible:before:inset-x-0", "focus-visible:before:top-0", "focus-visible:before:bottom-1", "focus-visible:before:outline-2", "focus-visible:before:outline-secondary", "focus-visible:before:content-['']"]) {
      expect(klassen).toContain(k);
    }
    // De markering zelf blijft: border-b-2 in de primaire kleur.
    expect(klassen).toContain("border-b-2");
    expect(klassen).toContain("border-primary");
  });

  it("vervaagt de rand aan de kant met meer tabs en houdt scroll-padding, zonder rand als alles past", () => {
    render(<Tabs label="Instellingen" tabs={tabs} actief="algemeen" onWijzig={() => {}} />);
    const lijst = screen.getByRole("tablist");
    expect(lijst.className).toContain("scroll-px-12");
    expect(lijst.className).toContain("data-[rand-rechts]:[mask-image:");
    expect(lijst.className).toContain("data-[rand-links]:[mask-image:");
    // jsdom: scrollWidth = clientWidth = 0, alles past: geen vervaging.
    expect(lijst).not.toHaveAttribute("data-rand-links");
    expect(lijst).not.toHaveAttribute("data-rand-rechts");
  });

  it("scrollt de actieve tab in beeld binnen de lijst", () => {
    function Proef() {
      const [actief, setActief] = useState("algemeen");
      return (
        <>
          <button onClick={() => setActief("koppelingen")}>naar laatste</button>
          <Tabs label="Instellingen" tabs={tabs} actief={actief} onWijzig={setActief} />
        </>
      );
    }
    // jsdom meet niets: geef de lijst een smalle breedte en elke tab een plek van 100 px breed.
    const proto = HTMLElement.prototype;
    const oud = {
      cw: Object.getOwnPropertyDescriptor(proto, "clientWidth"),
      sw: Object.getOwnPropertyDescriptor(proto, "scrollWidth"),
      ol: Object.getOwnPropertyDescriptor(proto, "offsetLeft"),
      ow: Object.getOwnPropertyDescriptor(proto, "offsetWidth"),
    };
    Object.defineProperty(proto, "clientWidth", { configurable: true, get() { return this.getAttribute("role") === "tablist" ? 250 : 0; } });
    Object.defineProperty(proto, "scrollWidth", { configurable: true, get() { return this.getAttribute("role") === "tablist" ? 600 : 0; } });
    Object.defineProperty(proto, "offsetLeft", {
      configurable: true,
      get() {
        if (this.getAttribute("role") !== "tab") return 0;
        return [...(this.parentElement?.querySelectorAll('[role="tab"]') ?? [])].indexOf(this) * 100;
      },
    });
    Object.defineProperty(proto, "offsetWidth", { configurable: true, get() { return this.getAttribute("role") === "tab" ? 100 : 0; } });
    try {
      render(<Proef />);
      const lijst = screen.getByRole("tablist");
      expect(lijst.scrollLeft).toBe(0);
      expect(lijst).toHaveAttribute("data-rand-rechts");
      expect(lijst).not.toHaveAttribute("data-rand-links");
      fireEvent.click(screen.getByRole("button", { name: "naar laatste" }));
      // Tab 6 staat op 500–600 px; met 48 px marge zou de lijst tot 398 px scrollen, begrensd op 600 − 250 = 350.
      expect(lijst.scrollLeft).toBe(350);
      expect(lijst).toHaveAttribute("data-rand-links");
      expect(lijst).not.toHaveAttribute("data-rand-rechts");
      // Halverwege terugscrollen: aan beide kanten staan nog tabs.
      lijst.scrollLeft = 120;
      fireEvent.scroll(lijst);
      expect(lijst).toHaveAttribute("data-rand-links");
      expect(lijst).toHaveAttribute("data-rand-rechts");
    } finally {
      for (const [k, d] of [["clientWidth", oud.cw], ["scrollWidth", oud.sw], ["offsetLeft", oud.ol], ["offsetWidth", oud.ow]] as const) {
        if (d) Object.defineProperty(proto, k, d);
      }
    }
  });
});

describe("DATUMVELD-HOOGTE-1", () => {
  it("geeft de invoergroep zelf de veldhoogte en de delen erin geen eigen minimum", () => {
    const { container } = render(<Datumveld label="Datum" waarde="" onWijzig={() => {}} />);
    const groep = container.querySelector<HTMLElement>("[data-invoergroep]")!;
    expect(groep.className).toMatch(/(^|\s)min-h-11(\s|$)/);
    expect(groep.className).not.toMatch(/(^|\s)overflow-hidden(\s|$)/);
    for (const deel of groep.querySelectorAll<HTMLElement>("input, button:not([data-kalenderknop]), span:not([aria-hidden])")) {
      expect(deel.className, deel.outerHTML).not.toMatch(/(^|\s)min-h-11(\s|$)/);
    }
  });
  it("houdt de kalenderknop een raakvlak van 44 px door 1 px over de rand te reiken", () => {
    render(<Datumveld label="Datum" waarde="" onWijzig={() => {}} />);
    const knop = screen.getByRole("button", { name: "Kies datum uit kalender" });
    expect(knop).toHaveAttribute("data-kalenderknop");
    for (const klasse of ["min-h-11", "w-11", "-my-px", "h-[calc(100%+2px)]"]) expect(knop.className.split(/\s+/)).toContain(klasse);
  });
  it("heeft dezelfde veldhoogte als een gewoon Invoerveld", () => {
    const { container } = render(<Invoerveld label="Naam" />);
    expect(container.querySelector("input")!.className).toMatch(/(^|\s)min-h-11(\s|$)/);
  });
});

describe("Ontwerpreview standaardcomponenten 2: invoergroep", () => {
  it("toont de focusring van de groep alleen bij focus in het invoerveld, niet bij focus op de kalenderknop", () => {
    const { container } = render(<Datumveld label="Datum" waarde="" onWijzig={() => {}} />);
    const groep = container.querySelector<HTMLElement>("[data-invoergroep]")!;
    expect(groep.className).not.toContain("focus-within:outline");
    expect(groep.className).toContain("has-[input:focus-visible]:outline-2");
    expect(groep.className).toContain("has-[input:focus-visible]:shadow-veld-focus");
  });
  it("houdt de groep met fout (border-2) ook 44 px: de kalenderknop reikt dan 2 px over de rand", () => {
    const { container } = render(<Datumveld label="Datum" waarde="31-02-2026" onWijzig={() => {}} fout="Deze datum bestaat niet." />);
    const groep = container.querySelector<HTMLElement>("[data-invoergroep]")!;
    expect(groep.className).toContain("border-2");
    const knop = container.querySelector<HTMLElement>("[data-kalenderknop]")!;
    expect(knop.className).toContain("-my-0.5");
    expect(knop.className).toContain("h-[calc(100%+4px)]");
    expect(knop.className).not.toContain("-my-px");
  });
  it("laat de badge Ongeldige invoer de labelregel niet hoger maken", () => {
    const { container } = render(<Datumveld label="Datum" waarde="31-02-2026" onWijzig={() => {}} fout="Deze datum bestaat niet." />);
    expect(container.querySelector("[data-veldfout-badge]")!.className).toMatch(/(^|\s)-my-0\.5(\s|$)/);
  });
  it("geeft de kalenderknop bij aanwijzen een vlak met het token surface-container-high", () => {
    const { container } = render(<Datumveld label="Datum" waarde="" onWijzig={() => {}} />);
    const knop = container.querySelector<HTMLElement>("[data-kalenderknop]")!;
    expect(knop.className).toContain("hover:bg-surface-container-high");
  });
});

describe("BESTANDSKIEZER-LABEL-1", () => {
  it("koppelt een zichtbaar label en de hulptekst aan de knop", async () => {
    const { container } = render(<Bestandskiezer label="Bijlage" hulptekst="PDF of JPG, hoogstens 10 MB." onKies={() => {}}>Bestand kiezen</Bestandskiezer>);
    const groep = screen.getByRole("group", { name: "Bijlage" });
    const knop = within(groep).getByRole("button", { name: "Bestand kiezen" });
    expect(screen.getByText("Bijlage")).toBeVisible();
    expect(knop).toHaveAccessibleDescription("PDF of JPG, hoogstens 10 MB.");
    expect(await controleerToegankelijkheid(container)).toEqual([]);
  });
  it("houdt een eigen aria-label als naam van de knop binnen de benoemde groep", () => {
    render(<Bestandskiezer label="Foto" aria-label="Foto maken" alleenIcoon icoon={<span />} onKies={() => {}} />);
    expect(within(screen.getByRole("group", { name: "Foto" })).getByRole("button", { name: "Foto maken" })).toBeInTheDocument();
  });
  it("werkt ook met een sleepgebied", () => {
    render(<Bestandskiezer label="Bijlage" hulptekst="Hoogstens 10 MB." sleepgebied onKies={() => {}}>Kies</Bestandskiezer>);
    expect(within(screen.getByRole("group", { name: "Bijlage" })).getByRole("button", { name: "Kies" })).toHaveAccessibleDescription("Hoogstens 10 MB.");
  });
  it("zonder label verandert er niets", () => {
    render(<Bestandskiezer onKies={() => {}}>Kies</Bestandskiezer>);
    const knop = screen.getByRole("button", { name: "Kies" });
    expect(knop).not.toHaveAttribute("aria-describedby");
    expect(screen.queryByRole("group")).toBeNull();
  });
});
