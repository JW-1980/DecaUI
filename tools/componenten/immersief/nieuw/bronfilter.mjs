// Bronfilter (packages/ui/src/componenten/Bronfilter.tsx, REVISIE-UNDO 02-12-2026): Tabs als segmentkeuze per bron.
import { staat, variant } from "../runtime.mjs";
import { I, KOP, js as hulpJs } from "../handeling-hulp.mjs";

const N = "nw-bronfilter-";
const X = "im-x-bronfilter-";
const BRONNEN = ["gebruiker", "ai", "uitbreiding", "mcp-server", "mcp-client"];
const STD = { alle: 14, gebruiker: 6, ai: 4, uitbreiding: 2, "mcp-server": 1, "mcp-client": 1 };

const balk = ({ actief = "alle", tellers = STD, pictogram = true, cls = "" } = {}) =>
  `<div class="${N}lijst ${cls}" role="tablist" aria-label="Filter op bron">${["alle", ...BRONNEN]
    .map((b) => {
      const n = b === "alle" ? BRONNEN.reduce((s, k) => s + (tellers[k] ?? 0), 0) : (tellers[b] ?? 0);
      return `<button type="button" role="tab" class="${N}tab" aria-selected="${b === actief}" tabindex="${b === actief ? 0 : -1}">${pictogram && b !== "alle" ? I[b] : ""}${b === "alle" ? "Alle" : KOP[b]}<span class="${N}tel" aria-label="${n} ${n === 1 ? "handeling" : "handelingen"}">${n}</span></button>`;
    })
    .join("")}</div>`;

export const css = `
.${N}lijst { display: flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 999px; background: color-mix(in srgb, var(--on-surface) 6%, transparent); width: fit-content; max-width: 100%; position: relative; }
.${N}tab { position: relative; z-index: 1; display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 12px; border: 0; border-radius: 999px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .82rem; cursor: pointer; }
.${N}tab[aria-selected="true"] { background: var(--surface-lowest); color: var(--on-surface); box-shadow: 0 0 0 1px color-mix(in srgb, var(--on-surface) 9%, transparent); }
.${N}tab > svg { color: var(--on-surface-variant); }
.${N}tel { padding: 0 6px; border-radius: 999px; background: color-mix(in srgb, var(--on-surface) 8%, transparent); font-size: .72rem; font-variant-numeric: tabular-nums; }
.${X}glij .${N}tab { transition: background-color .25s cubic-bezier(.2,0,0,1), color .25s; }
.${X}rol .${N}tab[aria-selected="true"] .${N}tel { display: inline-block; animation: ${X}rol .4s cubic-bezier(.2,0,0,1) both; }
@keyframes ${X}rol { from { transform: translateY(-6px); opacity: 0; } }
.${X}items { display: grid; gap: 6px; margin: 10px 0 0; padding: 0; list-style: none; max-width: 28rem; }
.${X}items li { padding: 8px 10px; border: 1px solid color-mix(in srgb, var(--on-surface) 9%, transparent); border-radius: 10px; animation: ${X}glij .3s cubic-bezier(.2,0,0,1) both; font-size: .85rem; }
.${X}items li:nth-child(2) { animation-delay: .06s; }
@keyframes ${X}glij { from { opacity: 0; transform: translateY(6px); } }
.${X}keuze { display: grid; gap: 4px; font-size: .85rem; max-width: 18rem; } .${X}keuze select { min-height: 44px; }
.${X}leeg { margin: 10px 0 0; color: var(--on-surface-variant); font-size: .85rem; }
.${X}multi .${N}tab[aria-pressed="true"] { background: var(--surface-lowest); color: var(--on-surface); }
.${X}plak { max-height: 160px; overflow: auto; border: 1px solid var(--outline-variant); border-radius: 12px; max-width: 28rem; }
.${X}plak > div:first-child { position: sticky; top: 0; padding: 6px; background: var(--surface-lowest); border-bottom: 1px solid var(--outline-variant); }
.${X}plak p { margin: 0; padding: 8px 12px; font-size: .85rem; }
@media (prefers-reduced-motion: reduce) { .${X}items li, .${X}rol .${N}tel { animation: none; } }
`;

export const js = hulpJs;

export const sectie = {
  titel: "Bronfilter",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Bronfilter.tsx",
  exports: ["Bronfilter"],
  doel: "Filter per bron boven het ene register van handelingen: Alle, Gebruiker, AI, Plugin, MCP-server en MCP-client, elk met een teller. Hergebruikt `Tabs` (variant `pil`, `alleenLijst`), dus rollen, `aria-selected` en de pijltjestoetsen komen van Tabs; de lijst zelf staat elders (`paneelId`). Gebouwd in packages/ui op 02-12-2026; nog niet in een scherm gebruikt.",
  props: [
    ["actief / onWijzig", "'alle' | HandelingBronSoort", "De gekozen bron."],
    ["tellers", "Partial<Record<bron, number>>", "Aantal per bron; *Alle* is de som."],
    ["paneelId", "string", "Id van de gefilterde lijst (`aria-controls`)."],
    ["label", "string ('Filter op bron')", "Naam van de tablijst."],
  ],
  staten: [
    staat("Alle", balk()),
    staat("AI gekozen", balk({ actief: "ai" })),
    staat("Zonder pictogrammen", balk({ pictogram: false })),
    staat("Een bron zonder handelingen", balk({ tellers: { ...STD, "mcp-client": 0 } }), "De teller toont 0; de tab blijft kiesbaar."),
    staat("Smal scherm", `<div style="width:300px;max-width:100%">${balk()}</div>`, "De tabs lopen over meer regels in plaats van buiten beeld."),
  ],
  verbeterpunten: ["Op een telefoon is een keuzelijst wellicht beter dan zes tabs; dat volgt uit het ontwerp van het scherm."],
};

export const varianten = [
  variant("Markering glijdt naar de bron", balk({ actief: "ai", cls: `${X}glij` }), "Het gekozen vlak verschuift met kleur naar de nieuwe bron, zodat zichtbaar is waar u naartoe ging."),
  variant("Teller rolt bij wijziging", balk({ actief: "gebruiker", cls: `${X}rol` }), "Verandert het aantal, dan rolt de teller kort in de richting van de wijziging."),
  variant("Tabs met pictogram", balk({ actief: "uitbreiding" }), "Elke bron met het vaste pictogram van Herkomstlabel; geen beweging."),
  variant("Lijst glijdt naar het filter", `${balk({ actief: "ai" })}<ul class="${X}items"><li>Boeking inkoopfactuur 2026-0311</li><li>Memoriaal afschrijving november</li></ul>`, "Na het kiezen glijden de overgebleven handelingen naar hun nieuwe plek."),
  variant("Keuzelijst op de telefoon", `<label class="${X}keuze">Bron<select class="input"><option>Alle (14)</option><option>Gebruiker (6)</option><option>AI (4)</option><option>Plugin (2)</option><option>MCP-server (1)</option><option>MCP-client (1)</option></select></label>`, "Op een smal scherm één keuzelijst met dezelfde tellers."),
  variant("Lege bron zegt het", `${balk({ actief: "mcp-client", tellers: { ...STD, "mcp-client": 0 } })}<p class="${X}leeg">Geen handelingen van een connector in deze periode.</p>`, "Een bron zonder handelingen toont stil wat er ontbreekt."),
  variant("Meerdere bronnen tegelijk", `<div class="${N}lijst ${X}multi" role="group" aria-label="Bronnen tonen">${BRONNEN.map((b, i) => `<button type="button" class="${N}tab" aria-pressed="${i < 2}" data-im-wissel>${I[b]}${KOP[b]}</button>`).join("")}</div>`, "Wisselknoppen in plaats van tabs, om bijvoorbeeld AI en MCP-server samen te tonen."),
  variant("Plakkende filterbalk", `<div class="${X}plak"><div>${balk()}</div>${Array.from({ length: 6 }, (_, i) => `<p>Handeling ${i + 1}</p>`).join("")}</div>`, "Bij scrollen in een lange lijst blijft de filterbalk bovenaan staan."),
];
