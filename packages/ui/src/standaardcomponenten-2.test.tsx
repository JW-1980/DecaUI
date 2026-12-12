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
    expect(flyout).toHaveAttribute("data-immersief", "menu·1");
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
    const decl = regel(css, '[data-flyout][data-immersief="menu·1"]');
    expect(decl).toContain("200ms");
    expect(decl).toContain("--pn-schaduw-3");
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
