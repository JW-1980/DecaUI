// IMMERSIEF-BATCH-4: de standaardvarianten uit tools/componenten/immersief/keuze.json die in deze batch in de gedeelde
// bibliotheek zijn gezet: `schakelaar·4`, `selectievakje·1`, `keuzerondjes·8` (gelijkgetrokken naar een lijst),
// `paginering·1`, `toast·1`, `voortgangsbalk·7`, `zoekveld·6` en `tooltip·1`. De tests leggen per onderdeel vast dat de
// standaardcode zonder prop wordt toegekend, dat `immersief={false}` statisch is, dat de waarden uit de catalogus in het
// CSS staan, dat *Animaties uit* en minder beweging de eindtoestand direct geven en dat uitgeschakeld werkt. Gedrag,
// rollen en namen blijven gelijk.
import { act, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { standaardImmersieVariant } from "./animaties/immersie";
import { Tip } from "./animaties/premium";
import { AiToverknop } from "./componenten/AiToverknop";
import { Keuzerondje, Keuzerondjegroep } from "./componenten/Keuzevelden";
import { Paginering } from "./componenten/Paginering";
import { Schakelaar } from "./componenten/Schakelaar";
import { Selectievakje } from "./componenten/Selectievakje";
import { ToastHouder, useToast } from "./componenten/Toast";
import { Voortgangsbalk } from "./componenten/Voortgangsbalk";
import { Zoekveld } from "./componenten/Zoekveld";

const css = readFileSync(resolve(__dirname, "animaties.css"), "utf8");
const tokens = readFileSync(resolve(__dirname, "tokens.css"), "utf8");
const batch = css.slice(css.indexOf("* IMMERSIEF-BATCH-4:"));

/** De regel (zonder geneste blokken) die precies met `selector {` begint, binnen het blok van deze batch. */
function regel(selector: string): string {
  const begin = batch.indexOf(`\n${selector} {`);
  expect(begin, `regel ${selector}`).toBeGreaterThan(-1);
  return batch.slice(begin, batch.indexOf("}", begin));
}

/** Het blok `html.animaties-uit … { … }` en het blok binnen `prefers-reduced-motion` van deze batch. */
const uit = batch.slice(batch.indexOf("/* Animaties uit of minder beweging"), batch.indexOf("/* Windows Hoog contrast"));
const minder = uit.slice(uit.indexOf("@media (prefers-reduced-motion: reduce)"));

describe("standaardcodes uit keuze.json", () => {
  it("geeft per onderdeel de verwachte code", () => {
    expect(standaardImmersieVariant("schakelaar")).toBe("schakelaar·4");
    expect(standaardImmersieVariant("selectievakje")).toBe("selectievakje·1");
    expect(standaardImmersieVariant("keuzerondjes")).toBe("keuzerondjes·8");
    expect(standaardImmersieVariant("paginering")).toBe("paginering·1");
    expect(standaardImmersieVariant("toast")).toBe("toast·1");
    expect(standaardImmersieVariant("voortgangsbalk")).toBe("voortgangsbalk·7");
    expect(standaardImmersieVariant("zoekveld")).toBe("zoekveld·6");
    expect(standaardImmersieVariant("tooltip")).toBe("tooltip·1");
  });
});

function Schakel({ immersief, disabled }: { immersief?: false; disabled?: boolean }) {
  const [aan, setAan] = useState(false);
  return <Schakelaar label="Herinneringen" aan={aan} onWijzig={setAan} immersief={immersief} disabled={disabled} />;
}

describe("schakelaar·4 Standtekst die meeschuift (extra/schakelaar.mjs r.12–16)", () => {
  it("krijgt de standaardcode en een schuivende standtekst", () => {
    const { container } = render(<Schakel />);
    const houder = container.querySelector('[data-immersief="schakelaar·4"]');
    expect(houder).not.toBeNull();
    expect(houder).toHaveAttribute("data-im-rol");
    expect(container.querySelectorAll(".anim-schakelaar-stand")).toHaveLength(2);
    expect(container.querySelector(".anim-schakelaar-bol")).not.toBeNull();
    const knop = screen.getByRole("switch", { name: "Herinneringen" });
    expect(knop).toHaveAttribute("aria-checked", "false");
    fireEvent.click(knop);
    expect(knop).toHaveAttribute("aria-checked", "true");
  });
  it("is statisch met immersief={false}", () => {
    const { container } = render(<Schakel immersief={false} />);
    expect(container.querySelector("[data-immersief]")).toBeNull();
    expect(container.querySelector(".anim-schakelaar-stand")).toBeNull();
    expect(container.querySelector(".anim-schakelaar-bol")).toBeNull();
  });
  it("blijft uitgeschakeld onbedienbaar", () => {
    render(<Schakel disabled />);
    const knop = screen.getByRole("switch", { name: "Herinneringen" });
    expect(knop).toBeDisabled();
    fireEvent.click(knop);
    expect(knop).toHaveAttribute("aria-checked", "false");
  });
  it("neemt de curve van de catalogus over binnen 200 ms", () => {
    expect(regel('  [data-immersief="schakelaar·4"] .anim-schakelaar-stand')).toContain("transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1)");
  });
});

describe("selectievakje·1 Tekenend vinkje (nieuw/selectievakje.mjs r.82–86)", () => {
  it("krijgt de standaardcode, hoek 8 px en een tekenend vinkje vanaf links", () => {
    const { container } = render(<Selectievakje label="Akkoord" />);
    expect(container.querySelector('[data-immersief="selectievakje·1"]')).not.toBeNull();
    expect(container.querySelector("[data-selectievakje-vak]")?.getAttribute("class")).toContain("rounded-[8px]");
    const vink = container.querySelector("[data-vinkje]");
    expect(vink?.getAttribute("class")).toContain("anim-vinkje-teken");
    expect(vink?.getAttribute("class")).toContain("origin-left");
    const vakje = screen.getByRole("checkbox", { name: "Akkoord" });
    fireEvent.click(vakje);
    expect(vakje).toBeChecked();
  });
  it("is statisch met immersief={false}", () => {
    const { container } = render(<Selectievakje label="Akkoord" immersief={false} />);
    expect(container.querySelector("[data-immersief]")).toBeNull();
    expect(container.querySelector(".anim-vinkje-teken")).toBeNull();
    expect(container.querySelector("[data-selectievakje-vak]")?.getAttribute("class")).toContain("rounded-md");
  });
  it("blijft uitgeschakeld", () => {
    render(<Selectievakje label="Akkoord" disabled />);
    expect(screen.getByRole("checkbox", { name: "Akkoord" })).toBeDisabled();
  });
  it("neemt de curve van de catalogus over binnen 200 ms", () => {
    expect(regel('  [data-immersief="selectievakje·1"] .anim-vinkje-teken')).toContain("transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1)");
  });
  it("kleurt de rand bij aanwijzen van het hele label, niet alleen van het vak (r.46, review A2)", () => {
    const { container } = render(<Selectievakje label="Akkoord" />);
    const label = container.querySelector("label");
    const vak = container.querySelector("[data-selectievakje-vak]");
    expect(label?.className).toContain("group/vak");
    expect(vak?.getAttribute("class")).toContain("group-hover/vak:border-primary");
    expect(vak?.getAttribute("class")).not.toContain("peer-hover:");
    // Uitgeschakeld en met fout kleurt aanwijzen de rand niet.
    for (const el of [<Selectievakje key="u" label="U" disabled />, <Selectievakje key="f" label="F" fout="Vink dit aan." />]) {
      const r = render(el);
      expect(r.container.querySelector("[data-selectievakje-vak]")?.getAttribute("class")).not.toContain("hover");
      r.unmount();
    }
  });
  it("toont de fout als de standaard veldmelding (VeldFout), gekoppeld aan het vakje (review A5)", () => {
    render(<Selectievakje label="Akkoord" fout="Vink dit aan om door te gaan." />);
    const vakje = screen.getByRole("checkbox", { name: "Akkoord" });
    expect(vakje).toHaveAttribute("aria-invalid", "true");
    expect(vakje).toHaveAccessibleDescription("Vink dit aan om door te gaan.");
    expect(screen.getByRole("alert")).toHaveTextContent("Vink dit aan om door te gaan.");
    expect(screen.getByRole("button", { name: "Uitleg bij deze fout" })).toBeInTheDocument();
    expect(screen.queryByText("Let op:")).toBeNull();
  });
  it("houdt een uitgeschakeld vak herkenbaar in hoog contrast: rand `on-disabled` (review A3)", () => {
    const begin = tokens.indexOf(':root[data-theme="high-contrast"] input:disabled ~ [data-selectievakje-vak]');
    expect(begin).toBeGreaterThan(-1);
    const blok = tokens.slice(begin, tokens.indexOf("}", begin));
    expect(blok).toContain('[data-keuzerondje] > input:disabled + [data-keuzerondje-cirkel]');
    expect(blok).toContain("border-color: var(--color-on-disabled)");
  });
});

const TIJDVAKKEN = [
  { waarde: "maand", label: "Per maand" },
  { waarde: "kwartaal", label: "Per kwartaal" },
  { waarde: "jaar", label: "Per jaar", uitgeschakeld: true },
];

function Rondjes({ immersief, fout, variant }: { immersief?: false; fout?: string; variant?: "kaarten" }) {
  const [waarde, setWaarde] = useState("kwartaal");
  return <Keuzerondjegroep label="Aangiftetijdvak" opties={TIJDVAKKEN} waarde={waarde} onWijzig={setWaarde} immersief={immersief} fout={fout} variant={variant} />;
}

describe("keuzerondjes·8 Tegels met vinkpunt, gelijkgetrokken naar een lijst (nieuw/keuzerondjes.mjs r.24–41, r.119)", () => {
  it("tekent per rondje een cirkel met punt over een onzichtbaar native rondje", () => {
    const { container } = render(<Rondjes />);
    const houders = container.querySelectorAll('[data-immersief="keuzerondjes·8"][data-keuzerondje]');
    expect(houders).toHaveLength(3);
    for (const h of houders) {
      expect(h.querySelector(":scope > input[type=radio]")).not.toBeNull();
      expect(h.querySelector("[data-keuzerondje-cirkel] > [data-keuzerondje-punt]")).not.toBeNull();
      expect(h.querySelector("[data-keuzerondje-cirkel]")).toHaveAttribute("aria-hidden", "true");
    }
  });
  it("houdt naam, keuze en uitgeschakelde optie gelijk", () => {
    render(<Rondjes />);
    expect(screen.getByRole("radio", { name: "Per kwartaal" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Per maand" }));
    expect(screen.getByRole("radio", { name: "Per maand" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Per jaar" })).toBeDisabled();
  });
  it("zet de hele rij van een uitgeschakelde optie in `on-disabled`, zoals Selectievakje (r.36, review A4 en C1)", () => {
    render(<Rondjes />);
    // Op de rij (het label), niet op de tekst: in hoog contrast krijgt zo de hele rij het witte vlak.
    expect(screen.getByText("Per jaar").closest("label")?.className).toContain("text-on-disabled");
    expect(screen.getByText("Per jaar").className).not.toContain("text-on-disabled");
    expect(screen.getByText("Per jaar").className).not.toContain("text-on-surface");
    expect(screen.getByText("Per maand").closest("label")?.className).not.toMatch(/(^| )text-on-disabled/);
    expect(screen.getByText("Per maand").className).toContain("text-on-surface");
  });
  it("geeft een uitgeschakelde losse kaart de exacte klasse `text-on-disabled`, zodat hoog contrast het vlak toont (D1)", () => {
    render(
      <>
        <Keuzerondje variant="kaart" name="k" value="a" label="Aan" />
        <Keuzerondje variant="kaart" name="k" value="b" label="Uit" disabled />
      </>,
    );
    expect(screen.getByRole("radio", { name: "Uit" }).closest("label")?.className.split(" ")).toContain("text-on-disabled");
    expect(screen.getByRole("radio", { name: "Aan" }).closest("label")?.className.split(" ")).not.toContain("text-on-disabled");
    // De titel van de uitgeschakelde kaart heeft geen eigen kleur meer (anders wit op wit in hoog contrast).
    expect(screen.getByText("Uit").className).not.toContain("text-on-surface");
    expect(screen.getByText("Aan").className).toContain("text-on-surface");
  });
  it("zet de fout op het rondje (aria-invalid)", () => {
    render(<Rondjes fout="Kies een tijdvak." />);
    expect(screen.getByRole("radio", { name: "Per maand" })).toHaveAttribute("aria-invalid", "true");
  });
  it("houdt het rondje van de browser met immersief={false}, bij kaarten en bij verborgen rondje", () => {
    const { container, unmount } = render(<Rondjes immersief={false} />);
    expect(container.querySelector("[data-keuzerondje]")).toBeNull();
    expect(container.querySelector("input.anim-radio")).not.toBeNull();
    unmount();
    const kaarten = render(<Rondjes variant="kaarten" />);
    expect(kaarten.container.querySelector("[data-keuzerondje]")).toBeNull();
    kaarten.unmount();
    const verborgen = render(<Keuzerondje name="x" label="Verborgen" verbergRondje />);
    expect(verborgen.container.querySelector("[data-keuzerondje]")).toBeNull();
  });
  it("neemt de waarden van de catalogus over", () => {
    const cirkel = regel('  [data-immersief="keuzerondjes·8"][data-keuzerondje] > [data-keuzerondje-cirkel]');
    expect(cirkel).toContain("width: 24px");
    expect(cirkel).toContain("border: 2px solid var(--color-outline)");
    expect(cirkel).toContain("background-color: var(--color-surface-container-lowest)");
    const punt = regel('  [data-immersief="keuzerondjes·8"][data-keuzerondje] [data-keuzerondje-punt]');
    expect(punt).toContain("width: 12px");
    expect(punt).toContain("transform: scale(0)");
    expect(punt).toContain("transform 200ms cubic-bezier(0.3, 1.6, 0.5, 1)");
    expect(regel('  [data-immersief="keuzerondjes·8"][data-keuzerondje] > input:focus-visible + [data-keuzerondje-cirkel]')).toContain("outline: 3px solid var(--color-secondary)");
    expect(regel('  [data-immersief="keuzerondjes·8"][data-keuzerondje] > input:disabled + [data-keuzerondje-cirkel]')).toContain("var(--color-disabled-vlak)");
    // Het punt van een gekozen, uitgeschakeld rondje draagt `on-disabled`: in hoog contrast is `disabled-vlak` wit.
    expect(regel('  [data-immersief="keuzerondjes·8"][data-keuzerondje] > input:disabled + [data-keuzerondje-cirkel] > [data-keuzerondje-punt]')).toContain("var(--color-on-disabled)");
    expect(regel('  [data-immersief="keuzerondjes·8"][data-keuzerondje] > input[aria-invalid="true"] + [data-keuzerondje-cirkel]')).toContain("var(--color-error)");
  });
  it("legt de fout vóór gekozen en aanwijzen, zodat een gekozen rondje met fout de primaire rand houdt (r.33–41)", () => {
    expect(batch.indexOf('input[aria-invalid="true"] + [data-keuzerondje-cirkel] {')).toBeLessThan(batch.indexOf("> input:checked + [data-keuzerondje-cirkel] {"));
  });
});

function Pagina({ immersief, nummers = true, compact }: { immersief?: false; nummers?: boolean; compact?: boolean }) {
  const [p, setP] = useState(1);
  return <Paginering label="Paginering facturen" pagina={p} aantalPaginas={5} onPagina={setP} nummers={nummers} compact={compact} immersief={immersief} />;
}

describe("paginering·1 Verschuivende pil (deel-b.mjs r.46–54)", () => {
  it("geeft de nummers een pil en een positiebalk", () => {
    const { container } = render(<Pagina />);
    const nav = screen.getByRole("navigation", { name: "Paginering facturen" });
    expect(nav).toHaveAttribute("data-immersief", "paginering·1");
    expect(container.querySelector("[data-paginering-pil]")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector("[data-paginering-voort]")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector("[data-paginering-voort-vulling]")).toHaveStyle({ transform: "scaleX(0.2)" });
    const huidig = screen.getByRole("button", { name: "Pagina 1" });
    expect(huidig).toHaveAttribute("aria-current", "page");
    expect(huidig).toHaveAttribute("data-knop-variant", "tekst");
    fireEvent.click(screen.getByRole("button", { name: "Pagina 4" }));
    expect(screen.getByRole("button", { name: "Pagina 4" })).toHaveAttribute("aria-current", "page");
    expect(container.querySelector("[data-paginering-voort-vulling]")).toHaveStyle({ transform: "scaleX(0.8)" });
  });
  it("is statisch met immersief={false}, zonder nummers en compact", () => {
    const { container, unmount } = render(<Pagina immersief={false} />);
    expect(screen.getByRole("navigation")).not.toHaveAttribute("data-immersief");
    expect(container.querySelector("[data-paginering-pil]")).toBeNull();
    expect(screen.getByRole("button", { name: "Pagina 1" })).toHaveAttribute("data-knop-variant", "primair");
    unmount();
    for (const props of [{ nummers: false }, { compact: true }]) {
      const r = render(<Pagina {...props} />);
      expect(r.container.querySelector("[data-paginering-pil]")).toBeNull();
      expect(r.container.querySelector("[data-paginering-voort]")).toBeNull();
      r.unmount();
    }
  });
  it("heeft de smalle toestand van de catalogus: tot 227 px nummers van 42 px zonder tussenruimte (r.51, review A1)", () => {
    expect(regel('  [data-immersief="paginering·1"]')).toContain("container-type: inline-size");
    const smal = batch.slice(batch.indexOf("@container (max-width: 227px)"));
    expect(smal).toMatch(/\[data-paginering-nummers\] \{\s*flex-basis: 100%;\s*gap: 0;\s*justify-content: space-between;/);
    expect(smal).toMatch(/\[data-paginering-nummer\] \{\s*width: 42px;\s*min-width: 42px;/);
    expect(smal).toMatch(/\[data-paginering-nummer\]::after \{\s*content: "";\s*position: absolute;\s*inset: 0 -1px;/);
  });
  it("houdt Vorige uitgeschakeld op de eerste pagina", () => {
    render(<Pagina />);
    expect(screen.getByRole("button", { name: "Vorige" })).toBeDisabled();
  });
  it("neemt de waarden van de catalogus over", () => {
    const pil = regel('  [data-immersief="paginering·1"] [data-paginering-pil]');
    expect(pil).toContain("border-radius: 10px");
    expect(pil).toContain("background-color: var(--color-primary)");
    expect(pil).toContain("transform 300ms cubic-bezier(0.3, 1.4, 0.5, 1)");
    const nummer = regel('  [data-immersief="paginering·1"] [data-paginering-nummer]');
    expect(nummer).toContain("min-width: 44px");
    expect(nummer).toContain("min-height: 44px");
    const huidig = regel('  [data-immersief="paginering·1"] [data-paginering-nummer][aria-current="page"]');
    expect(huidig).toContain("color: var(--color-on-primary)");
    expect(huidig).toContain("font-weight: 700");
    const voort = regel('  [data-immersief="paginering·1"] > [data-paginering-voort]');
    expect(voort).toContain("height: 4px");
    expect(voort).toContain("border-radius: 2px");
    expect(voort).toContain("var(--color-surface-container-high)");
  });
});

function Melder({ aantal = 3 }: { aantal?: number }) {
  const { toon } = useToast();
  return (
    <button type="button" onClick={() => { for (let i = 1; i <= aantal; i += 1) toon({ toon: "succes", titel: `Melding ${i}` }); }}>
      Toon
    </button>
  );
}

describe("toast·1 Stapel met diepte (nieuw/toast.mjs r.81–86)", () => {
  it("legt de oudere toasts 12 px hoger en 5 % kleiner, geschaald vanaf onder", () => {
    const { container } = render(<ToastHouder><Melder /></ToastHouder>);
    act(() => fireEvent.click(screen.getByRole("button", { name: "Toon" })));
    const stapel = container.ownerDocument.querySelector('[data-immersief="toast·1"]');
    expect(stapel).not.toBeNull();
    const lagen = [...container.ownerDocument.querySelectorAll("[data-stapel-laag]")] as HTMLElement[];
    expect(lagen).toHaveLength(3);
    expect(lagen[1]?.style.transform).toBe("translateY(-12px) scale(0.95)");
    expect(lagen[0]?.style.transform).toBe("translateY(-24px) scale(0.9)");
    expect(lagen[0]?.className).toContain("origin-bottom");
    expect(lagen[0]?.className).toContain("duration-300");
    expect(screen.getByText("Melding 3")).toBeInTheDocument();
  });
  it("is statisch met immersief={false}", () => {
    const { container } = render(<ToastHouder immersief={false}><Melder aantal={2} /></ToastHouder>);
    act(() => fireEvent.click(screen.getByRole("button", { name: "Toon" })));
    expect(container.ownerDocument.querySelector('[data-immersief="toast·1"]')).toBeNull();
    // De stapel zoals vóór deze batch (review B9): 10 px, 4 %, vanaf boven, in 200 ms.
    const lagen = [...container.ownerDocument.querySelectorAll("[data-stapel-laag]")] as HTMLElement[];
    expect(lagen[0]?.style.transform).toBe("translateY(-10px) scale(0.96)");
    expect(lagen[0]?.className).toContain("origin-top");
    expect(lagen[0]?.className).toContain("duration-200");
    expect(lagen[0]?.className).not.toContain("origin-bottom");
    expect(lagen[0]?.className).not.toContain("duration-300");
  });
  it("geeft de toast de maat van de catalogus: binnenruimte 10 px en een sluitknop die 8 px uitsteekt (r.41 en r.54, review B8)", () => {
    render(<ToastHouder><Melder aantal={1} /></ToastHouder>);
    act(() => fireEvent.click(screen.getByRole("button", { name: "Toon" })));
    expect(screen.getByRole("button", { name: /Melding sluiten/ })).toHaveAttribute("data-toast-sluit");
    expect(regel('  [data-immersief="toast·1"] .anim-toast')).toContain("padding: 10px 2px 10px 10px");
    expect(regel('  [data-immersief="toast·1"] .anim-toast > [data-toast-sluit]')).toContain("margin-block: -8px");
  });
  it("neemt de binnenkomst van de catalogus over binnen 300 ms", () => {
    expect(regel('  [data-immersief="toast·1"] .anim-toast')).toContain("300ms cubic-bezier(0.2, 0.8, 0.2, 1)");
    expect(batch).toContain("from { opacity: 0; transform: translateY(14px) scale(0.98); }");
  });
});

describe("voortgangsbalk·7 Aandacht bij bijna vol (extra/voortgangsbalk.mjs r.21–24, r.47–49, r.93)", () => {
  it("zet bij een meter vanaf 90 % de aandachtslaag, de waarschuwing en ', bijna vol' aan, en daaronder uit", () => {
    const { container, rerender } = render(<Voortgangsbalk label="Opslag bonnetjes" percentage={80} meter />);
    const houder = container.firstElementChild;
    const balk = screen.getByRole("progressbar", { name: "Opslag bonnetjes" });
    expect(houder).toHaveAttribute("data-immersief", "voortgangsbalk·7");
    expect(houder).not.toHaveAttribute("data-bijna-vol");
    expect(container.querySelector("[data-voortgang-aandacht]")?.className).toContain("opacity-0");
    expect(balk).toHaveAttribute("aria-valuetext", "80% gebruikt");
    const waarschuwing = container.querySelector("[data-voortgang-waarschuwing]");
    expect(waarschuwing).toHaveAttribute("aria-live", "polite");
    expect(waarschuwing).toHaveTextContent("");
    expect(container.querySelector('[data-vector-vulling]')).toHaveAttribute("data-toon", "primair");
    rerender(<Voortgangsbalk label="Opslag bonnetjes" percentage={92} meter />);
    expect(container.firstElementChild).toHaveAttribute("data-bijna-vol");
    const laag = container.querySelector("[data-voortgang-aandacht]");
    expect(laag?.className).toContain("opacity-100");
    // Vlak in `status-aandacht-tekst` (r.22), geen kleurverloop dat aan het eind onder 3:1 zakt (review B4).
    expect(laag?.className).toContain("bg-status-aandacht-tekst");
    expect(laag?.className).not.toContain("voortgang-vulling-aandacht");
    expect(laag).toHaveStyle({ transform: "scaleX(0.92)" });
    expect(balk).toHaveAttribute("aria-valuenow", "92");
    expect(balk).toHaveAttribute("aria-valuetext", "92% gebruikt, bijna vol");
    expect(container.querySelector("[data-voortgang-waarschuwing]")).toHaveTextContent(/^▲Bijna vol\.$/);
    // De vulling eronder kleurt mee, zodat er geen primaire rand langs de aandachtslaag zichtbaar is (review B5).
    expect(container.querySelector('[data-vector-vulling]')).toHaveAttribute("data-toon", "aandacht");
    rerender(<Voortgangsbalk label="Opslag bonnetjes" percentage={89} meter />);
    expect(balk).toHaveAttribute("aria-valuetext", "89% gebruikt");
    expect(container.querySelector("[data-voortgang-waarschuwing]")).toHaveTextContent("");
  });
  it("houdt een eigen waardetekst en een eigen waarschuwing", () => {
    render(<Voortgangsbalk label="Uren WBSO" percentage={95} meter waardetekst="190 van 200 uur" bijnaVolTekst="Bijna op: vraag extra uren aan." />);
    expect(screen.getByRole("progressbar", { name: "Uren WBSO" })).toHaveAttribute("aria-valuetext", "190 van 200 uur, bijna vol");
    expect(screen.getByText("Bijna op: vraag extra uren aan.")).toBeInTheDocument();
  });
  it("laat taakvoortgang ongemoeid: zonder meter geen aandacht, geen waarschuwing en de eigen waardetekst (review B2)", () => {
    for (const p of [95, 100]) {
      const r = render(<Voortgangsbalk label="Bankafschrift inlezen" percentage={p} waardetekst={`${p} van 100 regels`} />);
      expect(r.container.firstElementChild).toHaveAttribute("data-immersief", "vulling");
      expect(r.container.querySelector("[data-voortgang-aandacht]")).toBeNull();
      expect(r.container.querySelector("[data-voortgang-waarschuwing]")).toBeNull();
      expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", `${p} van 100 regels`);
      expect(r.container.querySelector('[data-vector-vulling]')).toHaveAttribute("data-toon", "primair");
      r.unmount();
    }
  });
  it("is zonder variant met immersief={false}, bij een onbekend totaal en bij toon aandacht", () => {
    for (const el of [
      <Voortgangsbalk key="a" label="X" percentage={95} meter immersief={false} />,
      <Voortgangsbalk key="b" label="X" percentage={null} meter />,
      <Voortgangsbalk key="c" label="X" percentage={95} meter toon="aandacht" />,
    ]) {
      const r = render(el);
      expect(r.container.querySelector("[data-voortgang-aandacht]")).toBeNull();
      expect(r.container.querySelector("[data-voortgang-waarschuwing]")).toBeNull();
      expect(r.container.firstElementChild?.getAttribute("data-immersief")).not.toBe("voortgangsbalk·7");
      r.unmount();
    }
  });
  it("verbergt op het scherm de SVG-vulling onder de HTML-vulling, maar niet in afdruk of met geforceerde kleuren", () => {
    const { container } = render(<Voortgangsbalk label="XAF-bestand verwerken" percentage={95} grootte="groot" />);
    expect(container.querySelector("[data-vector-vulling]")).toHaveAttribute("data-onder-html-vulling");
    const blok = tokens.slice(tokens.indexOf("@media screen and (forced-colors: none) {\n  [data-vector-grafiek=\"voortgang\"]"));
    expect(blok.slice(0, 200)).toContain('[data-vector-grafiek="voortgang"] [data-vector-vulling][data-onder-html-vulling] {\n    visibility: hidden;');
    // Zonder bekend percentage is er geen HTML-vulling; de onbepaalde SVG-vulling blijft zichtbaar.
    const { container: onbepaald } = render(<Voortgangsbalk label="Laden" percentage={null} />);
    expect(onbepaald.querySelector("[data-vector-vulling]")).not.toHaveAttribute("data-onder-html-vulling");
  });
  it("laat de waarschuwing in 300 ms inkomen, uit bij Animaties uit en minder beweging", () => {
    expect(regel("  [data-voortgang-waarschuwing] > span")).toContain("im-voortgang-waarschuwing-in 300ms");
    expect(batch).toContain("from { opacity: 0; transform: translateY(-3px); }");
    expect(uit).toContain("html.animaties-uit [data-voortgang-waarschuwing] > span");
    expect(minder).toContain("[data-voortgang-waarschuwing] > span");
  });
});

describe("zoekveld·6 Aantal als pil in het veld (nieuw/zoekveld.mjs r.165–169)", () => {
  it("toont het aantal als pil met de veer van de catalogus", () => {
    const { container } = render(<Zoekveld label="Zoeken" waarde="noord" onWijzig={() => {}} aantalResultaten={4} />);
    expect(screen.getByRole("search")).toHaveAttribute("data-immersief", "zoekveld·6");
    const pil = container.querySelector("[data-pil]");
    expect(pil).toHaveTextContent("4");
    expect(pil?.className).toContain("anim-zoek-pil");
    expect(pil?.className).toContain("bg-status-info-vlak");
    expect(screen.getByRole("status")).toHaveTextContent("4 resultaten");
    const veer = regel('  [data-immersief="zoekveld·6"] .anim-zoek-pil');
    expect(veer).toContain("200ms cubic-bezier(0.3, 1.5, 0.5, 1)");
    expect(batch).toContain("55% { transform: scale(1.18); }");
  });
  it("is zonder pil met immersief={false}; de statusregel blijft", () => {
    const { container } = render(<Zoekveld label="Zoeken" waarde="noord" onWijzig={() => {}} aantalResultaten={4} immersief={false} />);
    expect(screen.getByRole("search")).toHaveAttribute("data-immersief", "invoerhulp");
    expect(container.querySelector("[data-pil]")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("4 resultaten");
  });
  it("houdt vergrootglas en voorbeeldtekst leesbaar als het veld uitgeschakeld is (review A8)", () => {
    const { container } = render(<Zoekveld label="Zoeken" waarde="" onWijzig={() => {}} placeholder="Factuurnummer" disabled />);
    expect(container.querySelector("svg")?.parentElement?.className).toContain("text-on-disabled");
    expect(screen.getByRole("searchbox").className).toContain("disabled:placeholder:text-on-disabled");
  });
  it("toont geen pil als het veld uitgeschakeld is", () => {
    const { container } = render(<Zoekveld label="Zoeken" waarde="" onWijzig={() => {}} aantalResultaten={4} disabled />);
    expect(container.querySelector("[data-pil]")).toBeNull();
    expect(screen.getByRole("searchbox", { name: "Zoeken" })).toBeDisabled();
  });
});

describe("tooltip·1 Uitgroeien uit de trigger (nieuw/tooltip.mjs r.139–141)", () => {
  it("zet de variant en de werkelijke zijde op de tip", () => {
    render(
      <Tip tekst="Opslaan (Ctrl+S)">
        <button type="button">Opslaan</button>
      </Tip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Opslaan" }));
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveAttribute("data-immersief", "tooltip·1");
    expect(["onder", "boven"]).toContain(tip.getAttribute("data-zijde"));
    expect(screen.getByRole("button", { name: "Opslaan" })).toHaveAccessibleDescription("Opslaan (Ctrl+S)");
  });
  it("staat 10 px van de trigger, zodat de focusring vrij blijft (nieuw/tooltip.mjs r.115 en r.118, review B6)", () => {
    const echt = Element.prototype.getBoundingClientRect;
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      // Tijdens de groei is de tip nog geschaald (90 %); de plaats moet met de echte maat rekenen, anders valt een tip
      // boven de trigger over de focusring.
      if (this.getAttribute("role") === "tooltip") return { top: 0, left: 0, right: 72, bottom: 21.6, width: 72, height: 21.6, x: 0, y: 0, toJSON: () => ({}) } as DOMRect;
      if (this.tagName === "SPAN" && this.querySelector("button")) return { top: 300, left: 400, right: 444, bottom: 344, width: 44, height: 44, x: 400, y: 300, toJSON: () => ({}) } as DOMRect;
      return echt.call(this);
    });
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(function (this: HTMLElement) {
      return this.getAttribute("role") === "tooltip" ? 24 : 0;
    });
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function (this: HTMLElement) {
      return this.getAttribute("role") === "tooltip" ? 80 : 0;
    });
    const { unmount } = render(
      <Tip tekst="Opslaan">
        <button type="button">Opslaan</button>
      </Tip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Opslaan" }));
    expect(screen.getByRole("tooltip").style.top).toBe("354px");
    unmount();
    render(
      <Tip tekst="Opslaan" plaats="boven">
        <button type="button">Boven</button>
      </Tip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Boven" }));
    expect(screen.getByRole("tooltip").style.top).toBe("266px");
  });
  it("houdt zonder variant de gewone afstand van 4 px, onder en boven (review N4)", () => {
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      if (this.tagName === "SPAN" && this.querySelector("button")) return { top: 300, left: 400, right: 444, bottom: 344, width: 44, height: 44, x: 400, y: 300, toJSON: () => ({}) } as DOMRect;
      return { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0, x: 0, y: 0, toJSON: () => ({}) } as DOMRect;
    });
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(function (this: HTMLElement) {
      return this.getAttribute("role") === "tooltip" ? 24 : 0;
    });
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function (this: HTMLElement) {
      return this.getAttribute("role") === "tooltip" ? 80 : 0;
    });
    const { unmount } = render(
      <Tip tekst="Opslaan" immersief={false}>
        <button type="button">Onder</button>
      </Tip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Onder" }));
    expect(screen.getByRole("tooltip")).not.toHaveAttribute("data-immersief");
    expect(screen.getByRole("tooltip").style.top).toBe("348px");
    unmount();
    render(
      <Tip tekst="Opslaan" plaats="boven" immersief={false}>
        <button type="button">Boven</button>
      </Tip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Boven" }));
    expect(screen.getByRole("tooltip").style.top).toBe("272px");
  });
  it("houdt de gewone tip met immersief={false}", () => {
    render(
      <Tip tekst="Opslaan" immersief={false}>
        <button type="button">Bewaar</button>
      </Tip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Bewaar" }));
    expect(screen.getByRole("tooltip")).not.toHaveAttribute("data-immersief");
  });
  it("groeit vanuit de trigger: onder van boven, boven van onder, 90 % en 6 px", () => {
    const onder = regel('  .anim-tooltip[data-immersief="tooltip·1"][data-zijde="onder"]');
    expect(onder).toContain("transform-origin: 50% 0");
    expect(onder).toContain("im-tooltip-groei-onder 300ms cubic-bezier(0.2, 0.8, 0.2, 1) 300ms both");
    expect(regel('  .anim-tooltip[data-immersief="tooltip·1"][data-zijde="boven"]')).toContain("transform-origin: 50% 100%");
    expect(batch).toContain("from { transform: translateY(-6px) scale(0.9); }");
    expect(batch).toContain("from { transform: translateY(6px) scale(0.9); }");
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("knoppengroep·1 (IMMERSIEF-BATCH-3) binnen het budget", () => {
  it("laat de pil in 300 ms glijden in plaats van de 380 ms van de catalogus (budgetregel 6)", () => {
    const begin = css.indexOf('[role="radiogroup"][data-immersief="knoppengroep·1"] > [data-knoppengroep-pil] {');
    const pil = css.slice(begin, css.indexOf("}", begin));
    expect(pil).toContain("transition: transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1)");
    expect(css).not.toContain("380ms");
  });
});

describe("Alle animaties uit en minder beweging", () => {
  const overgangen = [
    '[data-immersief="schakelaar·4"] .anim-schakelaar-stand',
    '[data-immersief="selectievakje·1"] .anim-vinkje-teken',
    '[data-immersief="keuzerondjes·8"][data-keuzerondje] [data-keuzerondje-punt]',
    '[data-immersief="paginering·1"] [data-paginering-pil]',
    '[data-immersief="paginering·1"] > [data-paginering-voort] > [data-paginering-voort-vulling]',
    '[data-immersief="toast·1"] [data-stapel-laag] :is([data-toast-inhoud], button)',
  ];
  const animaties = ['[data-immersief="toast·1"] .anim-toast', '.anim-tooltip[data-immersief="tooltip·1"][data-zijde]', '[data-immersief="zoekveld·6"] .anim-zoek-pil'];
  it("zet elke overgang en animatie van deze batch expliciet uit met Animaties uit", () => {
    for (const s of [...overgangen, ...animaties]) expect(uit).toContain(`html.animaties-uit ${s}`);
  });
  it("zet ze ook uit bij minder beweging", () => {
    for (const s of [...overgangen, ...animaties]) expect(minder).toContain(s);
  });
  it("houdt elke duur van deze batch op hoogstens 300 ms", () => {
    const duren = [...batch.matchAll(/(\d+)ms/g)].map((m) => Number(m[1]));
    expect(duren.length).toBeGreaterThan(10);
    for (const d of duren) expect(d).toBeLessThanOrEqual(300);
    expect(batch).not.toMatch(/\d*\.?\d+s[ ,;]/);
  });
});

describe("AI-knop blijft paars met toverstaf", () => {
  it("houdt de --ai-tokens en het WandSparkles-pictogram", () => {
    render(<AiToverknop functie="A01" label="Met AI invullen" watAiDoet="maakt van ruwe regels een nette omschrijving" toestand="ingeschakeld" onStart={() => {}} />);
    const knop = screen.getByRole("button", { name: /Met AI invullen/ });
    expect(knop.className).toContain("bg-(--ai-vlak)");
    expect(knop.className).toContain("text-(--ai-tekst)");
    expect(knop.querySelector("svg.lucide-wand-sparkles")).not.toBeNull();
  });
});
