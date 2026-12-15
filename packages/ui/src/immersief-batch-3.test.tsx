// IMMERSIEF-BATCH-3: de standaardvarianten uit tools/componenten/immersief/keuze.json die in deze batch in de gedeelde
// bibliotheek zijn gebouwd: `knoppengroep·1` Glijdende pil, de glijdende pil van `tabs·2`, het vandaag-streepje van de
// kalender (`datumveld·D1`), het lezingkaartje, de foutkuil en de kalenderknoprand van `datumveld·D2`, `zoekkeuze·D1`
// Zwevende lijst met contactschaduw en `formuliervoet·2` Opslaan wordt bevestiging. De tests leggen de markup en het
// CSS-contract vast (waarden uit de catalogus) en dat gedrag, rollen en aria niet veranderen.
import { fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { AiToverknop } from "./componenten/AiToverknop";
import { Datumveld, Keuzelijst } from "./componenten/Invoer";
import { Knop } from "./componenten/Knop";
import { Knoppengroep } from "./componenten/Knoppengroep";
import { Tabs } from "./componenten/Tabs";
import { FormulierVoet } from "./componenten/Wizard";
import { Zoekkeuze } from "./componenten/Zoekkeuze";

const css = readFileSync(resolve(__dirname, "animaties.css"), "utf8");
const PERIODES = [
  { waarde: "maand", label: "Maand" },
  { waarde: "kwartaal", label: "Kwartaal" },
  { waarde: "jaar", label: "Jaar" },
];
const RELATIES = [
  { waarde: "korf", label: "Bakkerij De Korf B.V." },
  { waarde: "molen", label: "Bakkerij De Molen" },
  { waarde: "noorderlicht", label: "Studio Noorderlicht" },
];

/** De regel (zonder geneste blokken) die precies met `selector {` begint. */
function regel(selector: string): string {
  const begin = css.indexOf(`${selector} {`);
  expect(begin, `regel ${selector}`).toBeGreaterThan(-1);
  return css.slice(begin, css.indexOf("}", begin));
}

function Groep({ meervoudig = false, immersief }: { meervoudig?: boolean; immersief?: false }) {
  const [waarde, setWaarde] = useState("kwartaal");
  const [waarden, setWaarden] = useState<string[]>(["maand"]);
  return meervoudig ? (
    <Knoppengroep label="Kolommen" opties={PERIODES} meervoudig waarde={waarden} onWijzig={setWaarden} />
  ) : (
    <Knoppengroep label="Periode" opties={PERIODES} waarde={waarde} onWijzig={setWaarde} immersief={immersief} />
  );
}

describe("knoppengroep·1 Glijdende pil (nieuw/knoppengroep.mjs r.97–103)", () => {
  it("geeft een enkelkeuzegroep standaard de pil als eerste, decoratieve laag", () => {
    render(<Groep />);
    const groep = screen.getByRole("radiogroup", { name: "Periode" });
    expect(groep).toHaveAttribute("data-immersief", "knoppengroep·1");
    expect(groep).toHaveAttribute("data-im-rol", "ondersteunend");
    const pil = groep.querySelector("[data-knoppengroep-pil]");
    expect(pil).not.toBeNull();
    expect(pil).toHaveAttribute("aria-hidden");
    expect(groep.firstElementChild).toBe(pil);
  });
  it("houdt rollen, aria-checked en het kiezen gelijk", () => {
    render(<Groep />);
    expect(screen.getAllByRole("radio")).toHaveLength(3);
    expect(screen.getByRole("radio", { name: "Kwartaal" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "Jaar" }));
    expect(screen.getByRole("radio", { name: "Jaar" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "Kwartaal" })).toHaveAttribute("aria-checked", "false");
  });
  it("tekent geen pil bij meerkeuze en niet met immersief={false}", () => {
    const { unmount } = render(<Groep meervoudig />);
    expect(document.querySelector("[data-knoppengroep-pil]")).toBeNull();
    unmount();
    render(<Groep immersief={false} />);
    expect(document.querySelector("[data-knoppengroep-pil]")).toBeNull();
    expect(screen.getByRole("radiogroup")).not.toHaveAttribute("data-immersief");
  });
  it("neemt de waarden van de catalogus over", () => {
    const pil = regel('  [role="radiogroup"][data-immersief="knoppengroep·1"] > [data-knoppengroep-pil]');
    expect(pil).toContain("border-radius: 9px");
    expect(pil).toContain("background-color: var(--color-surface-container-lowest)");
    expect(pil).toContain("inset 0 0 0 1px var(--immersie-rand)");
    expect(pil).toContain("color-mix(in srgb, var(--diepte-kleur) 20%, transparent)");
    expect(pil).toContain("transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1)");
  });
});

describe("knoppengroep·1: rij en opties letterlijk uit nieuw/knoppengroep.mjs (R3, R6)", () => {
  it("heeft geen tussenruimte (r.98) en opties in gewicht 600 (r.58)", () => {
    expect(regel('  [role="radiogroup"][data-immersief="knoppengroep·1"]')).toContain("gap: 0");
    expect(regel('  [role="radiogroup"][data-immersief="knoppengroep·1"] [role="radio"]')).toContain("font-weight: 600");
  });
  it("tekent de focusring 3 px op 2 px (r.66)", () => {
    const focus = regel('  [role="radiogroup"][data-immersief="knoppengroep·1"] [role="radio"]:focus-visible');
    expect(focus).toContain("outline: 3px solid var(--color-secondary)");
    expect(focus).toContain("outline-offset: 2px");
  });
  it("toont een uitgeschakelde optie in on-disabled met dekking .75 (r.70)", () => {
    const uit = regel('  [role="radiogroup"][data-immersief="knoppengroep·1"] [role="radio"]:disabled');
    expect(uit).toContain("color: var(--color-on-disabled)");
    expect(uit).toContain("opacity: 0.75");
  });
});

describe("tabs·2 Glijdende pil (extra/tabs.mjs r.22–25)", () => {
  const TABS = [
    { id: "a", label: "Maand" },
    { id: "b", label: "Kwartaal" },
  ];
  it("laat pil-tabs bij de standaard tabs·1 zonder glijdend vlak (keuze.json; R2)", () => {
    render(<Tabs tabs={TABS} actief="b" onWijzig={() => {}} label="Periode" variant="pil" />);
    const lijst = screen.getByRole("tablist");
    expect(lijst).toHaveAttribute("data-immersief", "tabs·1");
    expect(lijst.querySelector("[data-tabs-pil]")).toBeNull();
  });
  it("geeft pil-tabs alleen met een expliciete tabs·2 een glijdend vlak", () => {
    const { unmount } = render(<Tabs tabs={TABS} actief="b" onWijzig={() => {}} label="Periode" variant="pil" immersief="tabs·2" />);
    const lijst = screen.getByRole("tablist");
    expect(lijst).toHaveAttribute("data-immersief", "tabs·2");
    expect(lijst.querySelector("[data-tabs-pil]")).toHaveAttribute("aria-hidden");
    expect(screen.getByRole("tab", { name: "Kwartaal" })).toHaveAttribute("aria-selected", "true");
    unmount();
    render(<Tabs tabs={TABS} actief="b" onWijzig={() => {}} label="Periode" variant="pil" immersief="tabs·1" />);
    expect(screen.getByRole("tablist")).toHaveAttribute("data-immersief", "tabs·1");
    expect(document.querySelector("[data-tabs-pil]")).toBeNull();
  });
  it("laat onderstreepte tabs bij tabs·1 zonder vlak", () => {
    render(<Tabs tabs={TABS} actief="b" onWijzig={() => {}} label="Periode" />);
    const lijst = screen.getByRole("tablist");
    expect(lijst).toHaveAttribute("data-immersief", "tabs·1");
    expect(lijst.querySelector("[data-tabs-pil]")).toBeNull();
  });
  it("neemt de waarden van de catalogus over", () => {
    const vlak = regel('  [role="tablist"][data-immersief="tabs·2"] > [data-tabs-pil]');
    expect(vlak).toContain("top: 4px");
    expect(vlak).toContain("bottom: 4px");
    expect(vlak).toContain("border-radius: 4px");
    expect(vlak).toContain("color-mix(in srgb, var(--diepte-kleur) 12%, transparent)");
    expect(vlak).toContain("240ms");
  });
});

describe("datumveld: vandaag-streepje (diepte/datumveld.mjs r.140–141) en datumveld·D2 (r.151–176)", () => {
  it("tekent vandaag als streepje onder de dag in de kalender van datumveld·D1", () => {
    const streep = regel('  [data-datumkiezer-portaal][data-datumveld-variant="datumveld·D1"] [aria-current="date"] > [data-kalender-dag]::after');
    expect(streep).toContain("width: 12px");
    expect(streep).toContain("height: 2px");
    expect(streep).toContain("bottom: 4px");
    expect(streep).toContain("background: currentColor");
  });
  it("toont de lezing in datumveld·D2 als kaartje met vinkje", () => {
    render(<Datumveld label="Betaaldatum" waarde="25-11-2026" onWijzig={() => {}} vandaag="2026-11-25" immersief="datumveld·D2" />);
    const kaart = document.querySelector("[data-lezingkaart]");
    expect(kaart).not.toBeNull();
    expect(kaart).toHaveTextContent("Gelezen als");
    expect(kaart).toHaveTextContent("woensdag 25 november 2026");
    expect(kaart?.querySelector("[data-lezing-vink]")).toHaveAttribute("aria-hidden");
    // De lezing blijft de beschrijving van het veld.
    expect(screen.getByLabelText("Betaaldatum").getAttribute("aria-describedby")).toContain(kaart?.id ?? "-");
  });
  it("zet de lezing in een vak van 84 px hoog met role=status (r.94, r.165; R7)", () => {
    render(<Datumveld label="Betaaldatum" waarde="25-11-2026" onWijzig={() => {}} vandaag="2026-11-25" immersief="datumveld·D2" />);
    expect(document.querySelector("[data-lezingvak] [data-lezingkaart]")).toHaveAttribute("role", "status");
    expect(regel('  [data-immersief="datumveld·D2"] [data-lezingvak]')).toContain("min-height: 84px");
  });
  it("houdt bij een fout het lezingvak en legt de fout er met CSS in (diepte/datumveld.mjs r.165–167; B1)", () => {
    render(<Datumveld label="Betaaldatum" waarde="31-02-2026" onWijzig={() => {}} vandaag="2026-11-25" immersief="datumveld·D2" fout="Deze datum bestaat niet." />);
    const vak = document.querySelector("[data-lezingvak]");
    expect(vak).not.toBeNull();
    expect(vak?.querySelector("[data-lezingkaart]")).toBeNull();
    const fout = screen.getByRole("alert");
    expect(fout).toHaveTextContent("Deze datum bestaat niet.");
    const veld = screen.getByLabelText("Betaaldatum");
    const beschreven = veld.getAttribute("aria-describedby") ?? "";
    expect(beschreven).toContain(fout.id);
    // De hulptekst blijft staan (r.155), zodat het blad met en zonder fout even hoog is.
    const hulp = document.getElementById(`${veld.id}-hulp`);
    expect(hulp?.textContent).toContain("Gebruik dd-mm-jjjj");
    expect(beschreven).toContain(`${veld.id}-hulp`);
    const regelFout = regel('  [data-immersief="datumveld·D2"]:has([data-lezingvak]) div:has(> p[role="alert"][id$="-fout"])');
    // De melding blijft in de stroom (C2) en neemt de plek en hoogte van het vak in.
    expect(regelFout).not.toContain("position: absolute");
    expect(regelFout).toContain("min-height: 84px");
    expect(regelFout).toContain("margin-top: 6px");
    expect(regel('  [data-immersief="datumveld·D2"]:has(p[role="alert"][id$="-fout"]) [data-lezingvak]')).toContain("display: none");
    expect(regel('  [data-immersief="datumveld·D2"] [data-lezingvak] > [data-lezingkaart]')).toContain("position: absolute");
  });
  it("laat de ring van vandaag staan met geforceerde kleuren (R9)", () => {
    const blok = css.slice(css.indexOf("@media (forced-colors: none) {"));
    expect(css.indexOf("@media (forced-colors: none) {")).toBeGreaterThan(-1);
    const streep = blok.indexOf('[data-datumveld-variant="datumveld·D1"] [aria-current="date"] > [data-kalender-dag]::after');
    const einde = blok.indexOf("\n  }\n");
    expect(streep).toBeGreaterThan(-1);
    expect(streep).toBeLessThan(einde);
    // Buiten dat blok staat geen tweede vandaag-regel die de ring weghaalt.
    expect(css.split('[data-datumveld-variant="datumveld·D1"] [aria-current="date"] > [data-kalender-dag] {').length).toBe(2);
  });
  it("laat de lezing in datumveld·D1 een gewone regel", () => {
    render(<Datumveld label="Factuurdatum" waarde="23-11-2026" onWijzig={() => {}} vandaag="2026-11-25" immersief="datumveld·D1" />);
    expect(document.querySelector("[data-lezingkaart]")).toBeNull();
  });
  it("heeft de foutkuil, de kalenderknoprand en het lezingkaartje in het CSS", () => {
    expect(regel('  [data-immersief="datumveld·D2"] p[role="alert"][id$="-fout"]')).toContain("border-radius: 10px");
    expect(regel('  [data-immersief="datumveld·D2"] [data-lezingkaart]')).toContain("padding: 10px 12px");
    expect(css).toMatch(/\[data-immersief="datumveld·D2"\] \[data-kalenderknop\][^{]*\{[^}]*border-left: 1px solid/);
  });
});

function Zoek({ immersief }: { immersief?: false }) {
  const [waarde, setWaarde] = useState("noorderlicht");
  return <Zoekkeuze label="Relatie" opties={RELATIES} waarde={waarde} onChange={setWaarde} geenResultaat="Geen relaties gevonden." immersief={immersief} />;
}

describe("zoekkeuze·D1 Zwevende lijst met contactschaduw (diepte/zoekkeuze.mjs r.69–102)", () => {
  it("is de standaard van de zoekkeuze, met contactschaduw en een lijst die de variant draagt", () => {
    render(<Zoek />);
    const invoer = screen.getByRole("combobox", { name: "Relatie" });
    expect(invoer).toHaveAttribute("data-immersief", "zoekkeuze·D1");
    const veld = invoer.closest("[data-zoekkeuze-veld]");
    expect(veld).not.toBeNull();
    expect(veld).toHaveAttribute("data-gekozen");
    expect(veld).not.toHaveAttribute("data-open");
    expect(veld?.querySelector("[data-zoekkeuze-contact]")).toHaveAttribute("aria-hidden");
    fireEvent.focus(invoer);
    expect(veld).toHaveAttribute("data-open");
    const lijst = screen.getByRole("listbox");
    expect(lijst).toHaveAttribute("data-zoekkeuze-lijst", "zoekkeuze·D1");
    const gekozen = screen.getByRole("option", { name: "Studio Noorderlicht" });
    expect(gekozen).toHaveAttribute("aria-selected", "true");
    expect(gekozen).toHaveAttribute("data-actief");
    expect(gekozen.querySelector("[data-optie-vink]")).not.toBeNull();
    expect(screen.getByRole("option", { name: "Bakkerij De Molen" }).querySelector("[data-optie-vink]")).toBeNull();
  });
  it("houdt het toetsenbordgedrag gelijk", () => {
    render(<Zoek />);
    const invoer = screen.getByRole("combobox", { name: "Relatie" });
    fireEvent.focus(invoer);
    fireEvent.change(invoer, { target: { value: "bak" } });
    fireEvent.keyDown(invoer, { key: "ArrowDown" });
    const actief = document.getElementById(invoer.getAttribute("aria-activedescendant") ?? "");
    expect(actief).toHaveAttribute("data-actief");
    fireEvent.keyDown(invoer, { key: "Escape" });
    expect(invoer.closest("[data-zoekkeuze-veld]")).not.toHaveAttribute("data-open");
  });
  it("laat de pijl met rotate draaien in 220 ms (diepte/zoekkeuze.mjs r.79–80; R1)", () => {
    const pijl = regel("  [data-zoekkeuze-veld] > [data-keuze-chevron]");
    expect(pijl).toContain("rotate 220ms cubic-bezier(0.2, 0.8, 0.2, 1)");
    expect(pijl).toContain("translate 220ms");
  });
  it("zet de spellingscontrole uit op de invoer (B4)", () => {
    render(<Zoek />);
    expect(screen.getByRole("combobox", { name: "Relatie" })).toHaveAttribute("spellcheck", "false");
  });
  it("geeft een uitgeschakelde zoekkeuze de stippelrand van Invoer (R11)", () => {
    render(<Zoekkeuze label="Relatie" opties={RELATIES} waarde="" onChange={() => {}} geenResultaat="Geen relaties gevonden." disabled />);
    const invoer = screen.getByRole("combobox", { name: "Relatie" });
    expect(invoer).toBeDisabled();
    expect(invoer.className).toContain("disabled:border-dashed");
  });
  it("tekent niets met immersief={false}", () => {
    render(<Zoek immersief={false} />);
    const invoer = screen.getByRole("combobox", { name: "Relatie" });
    expect(invoer).not.toHaveAttribute("data-immersief");
    expect(document.querySelector("[data-zoekkeuze-veld]")).toBeNull();
  });
  it("neemt de waarden van de catalogus over", () => {
    expect(regel('  [data-zoekkeuze-lijst="zoekkeuze·D1"]')).toContain("anim-zoekkeuze-op 260ms cubic-bezier(0.2, 0.8, 0.2, 1)");
    expect(regel('  [data-zoekkeuze-lijst="zoekkeuze·D1"]')).toContain("border-radius: 10px");
    expect(regel('  [data-zoekkeuze-veld] > [data-zoekkeuze-contact]')).toContain("top: calc(100% - 1px)");
    expect(regel('  [data-zoekkeuze-lijst="zoekkeuze·D1"] [role="option"][data-actief]')).toContain("inset 3px 0 0 var(--color-secondary)");
    expect(css).toMatch(/@keyframes anim-zoekkeuze-op \{\s*from \{ opacity: 0; transform: translateY\(-6px\) scale\(0\.97\); \}/);
  });
});

function Voet({ voltooid, immersief }: { voltooid?: boolean; immersief?: false }) {
  return (
    <FormulierVoet
      immersief={immersief}
      links={<Knop variant="tekst">Annuleren</Knop>}
      rechts={<Knop voltooid={voltooid} voltooidLabel="Opgeslagen">Concept opslaan</Knop>}
    />
  );
}

describe("formuliervoet·2 Opslaan wordt bevestiging (deel-b.mjs r.191–195, r.443)", () => {
  it("is de standaard van de voet en legt de bevestiging al klaar", () => {
    render(<Voet voltooid={false} />);
    const voet = document.querySelector("[data-formuliervoet]");
    expect(voet).toHaveAttribute("data-immersief", "formuliervoet·2");
    expect(voet).toHaveAttribute("data-im-rol", "functioneel");
    const knop = screen.getByRole("button", { name: "Concept opslaan" });
    expect(knop).toHaveAttribute("data-wordt-bevestiging");
    expect(knop).not.toHaveAttribute("data-voltooid");
    expect(knop.querySelector("[data-knop-ok]")).toHaveAttribute("aria-hidden", "true");
    expect(knop.querySelector("[data-knop-lbl]")).not.toHaveAttribute("aria-hidden");
  });
  it("wordt bij voltooid een bevestiging en meldt dat aan de schermlezer", () => {
    render(<Voet voltooid />);
    // De toegankelijke naam is dan `voltooidLabel`, net als bij een Knop met voltooid buiten de voet (R5).
    const knop = screen.getByRole("button", { name: /^Opgeslagen/ });
    expect(knop).toHaveAttribute("data-voltooid");
    expect(knop.querySelector("[data-knop-lbl]")).toHaveAttribute("aria-hidden", "true");
    expect(knop.querySelector("[data-knop-ok]")).not.toHaveAttribute("aria-hidden");
    expect(screen.queryByRole("button", { name: /Concept opslaan/ })).toBeNull();
    expect(knop.querySelector("[data-knop-ok]")).toHaveTextContent("Opgeslagen");
    expect(knop.querySelector('[aria-live="polite"]')).toHaveTextContent("Opgeslagen");
  });
  it("heeft bij voltooid dezelfde toegankelijke naam als buiten de voet", () => {
    const naam = () => {
      let gevonden = "";
      screen.getByRole("button", { name: (n, el) => (el.textContent?.includes("Opgeslagen") ? ((gevonden = n), true) : false) });
      return gevonden;
    };
    const { unmount } = render(<Knop voltooid voltooidLabel="Opgeslagen">Concept opslaan</Knop>);
    const buiten = naam();
    unmount();
    render(<Voet voltooid />);
    const binnen = naam();
    expect(buiten).toContain("Opgeslagen");
    expect(buiten).not.toContain("Concept opslaan");
    expect(binnen).toBe(buiten);
  });
  it("laat een knop zonder voltooid, buiten de voet of met immersief={false} ongemoeid", () => {
    const { unmount } = render(<Voet />);
    expect(screen.getByRole("button", { name: "Concept opslaan" })).not.toHaveAttribute("data-wordt-bevestiging");
    unmount();
    const tweede = render(<Knop voltooid voltooidLabel="Opgeslagen">Concept opslaan</Knop>);
    expect(document.querySelector("[data-wordt-bevestiging]")).toBeNull();
    tweede.unmount();
    render(<Voet voltooid immersief={false} />);
    expect(document.querySelector("[data-wordt-bevestiging]")).toBeNull();
    expect(document.querySelector("[data-formuliervoet]")).not.toHaveAttribute("data-immersief");
  });
  it("neemt de waarden van de catalogus over", () => {
    expect(regel('  [data-immersief="formuliervoet·2"] [data-wordt-bevestiging] :is([data-knop-lbl], [data-knop-ok])')).toContain("opacity 250ms, transform 250ms");
    expect(regel('  [data-immersief="formuliervoet·2"] [data-wordt-bevestiging][data-voltooid] [data-knop-lbl]')).toContain("translateY(-8px)");
    expect(regel('  [data-immersief="formuliervoet·2"] [data-wordt-bevestiging] [data-knop-ok]')).toContain("translateY(8px)");
    expect(regel('  [data-immersief="formuliervoet·2"] [data-wordt-bevestiging][data-voltooid]')).toContain("var(--color-status-succes-tekst)");
  });
});

describe("Alle animaties uit en minder beweging", () => {
  it("zet de overgangen en animaties van deze batch expliciet uit", () => {
    for (const s of [
      'html.animaties-uit [data-immersief="knoppengroep·1"] > [data-knoppengroep-pil]',
      'html.animaties-uit [data-immersief="tabs·2"] > [data-tabs-pil]',
      "html.animaties-uit [data-zoekkeuze-veld]",
      "html.animaties-uit [data-zoekkeuze-lijst]",
      'html.animaties-uit [data-immersief="datumveld·D2"] [data-lezingkaart]',
      'html.animaties-uit [data-immersief="formuliervoet·2"] [data-wordt-bevestiging]',
    ]) {
      expect(css).toContain(s);
    }
    // Het laatste blok voor minder beweging vóór het blok van IMMERSIEF-BATCH-4 (dat erna in animaties.css staat).
    const minder = css.slice(css.lastIndexOf("@media (prefers-reduced-motion: reduce)", css.indexOf("IMMERSIEF-BATCH-4:")));
    expect(minder).toContain('[data-immersief="knoppengroep·1"] > [data-knoppengroep-pil]');
    expect(minder).toContain("[data-zoekkeuze-lijst]");
  });
  it("tekent in hoog contrast geen diepte voor de zoekkeuze", () => {
    expect(regel('  :root[data-theme="high-contrast"] :is([data-zoekkeuze-veld], [data-zoekkeuze-lijst])')).toContain("--diepte-kleur: transparent");
  });
});

describe("AI-knop blijft paars met toverstaf", () => {
  it("houdt de --ai-tokens en het WandSparkles-pictogram", () => {
    render(<AiToverknop functie="A01" label="Met AI invullen" watAiDoet="maakt van ruwe regels een nette omschrijving" toestand="ingeschakeld" onStart={() => {}} />);
    const knop = screen.getByRole("button", { name: /Met AI invullen/ });
    expect(knop.className).toContain("bg-(--ai-vlak)");
    expect(knop.className).toContain("text-(--ai-tekst)");
    expect(knop.querySelector("svg.lucide-wand-sparkles")).not.toBeNull();
    expect(knop).not.toHaveAttribute("data-wordt-bevestiging");
  });
});

describe("uitgeschakelde pijl van Zoekkeuze en Keuzelijst (C3)", () => {
  const opties = [{ waarde: "a", label: "Alfa" }];
  it("Zoekkeuze: de pijl draagt bij uitgeschakeld text-on-disabled, anders text-on-surface-variant", () => {
    const { container, rerender } = render(<Zoekkeuze label="Relatie" opties={opties} waarde="a" onChange={() => {}} geenResultaat="Geen." disabled />);
    const pijl = () => {
      const p = container.querySelector("[data-keuze-chevron]");
      if (!p) throw new Error("pijl niet gevonden");
      return p;
    };
    expect(pijl().getAttribute("class")).toContain("text-on-disabled");
    expect(pijl().getAttribute("class")).not.toContain("text-on-surface-variant");
    rerender(<Zoekkeuze label="Relatie" opties={opties} waarde="a" onChange={() => {}} geenResultaat="Geen." />);
    expect(pijl().getAttribute("class")).toContain("text-on-surface-variant");
    expect(pijl().getAttribute("class")).not.toContain("text-on-disabled");
  });
  it("Keuzelijst: de pijl draagt bij uitgeschakeld text-on-disabled, anders text-on-surface-variant", () => {
    const { container, rerender } = render(<Keuzelijst label="Tarief" opties={opties} defaultValue="a" disabled />);
    const pijl = () => {
      const p = container.querySelector("[data-keuze-chevron]");
      if (!p) throw new Error("pijl niet gevonden");
      return p;
    };
    expect(pijl().getAttribute("class")).toContain("text-on-disabled");
    expect(pijl().getAttribute("class")).not.toContain("text-on-surface-variant");
    rerender(<Keuzelijst label="Tarief" opties={opties} defaultValue="a" />);
    expect(pijl().getAttribute("class")).toContain("text-on-surface-variant");
    expect(pijl().getAttribute("class")).not.toContain("text-on-disabled");
  });
});
