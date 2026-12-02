// Herkomstlabel (packages/ui/src/componenten/Herkomstlabel.tsx, REVISIE-UNDO 02-12-2026): de bron van een handeling.
import { staat, variant } from "../runtime.mjs";
import { H, herkomst, css as hulpCss, js as hulpJs } from "../handeling-hulp.mjs";

const X = "im-x-herkomstlabel-";
const vijf = (o = {}) =>
  `<div class="${X}rij">${herkomst("gebruiker", "Anne Jansen", o)}${herkomst("ai", "Gemma (lokaal)", o)}${herkomst("mcp-server", "Claude Desktop", o)}${herkomst("uitbreiding", "Webshopkoppeling", o)}${herkomst("mcp-client", "Agenda-connector", o)}</div>`;

export const css = hulpCss + `
.${X}rij { display: flex; flex-wrap: wrap; gap: 8px; align-items: flex-start; }
.${X}cel { border-collapse: collapse; font-size: .85rem; } .${X}cel td { padding: 6px 8px; border-bottom: 1px solid var(--outline-variant); }
.${X}glans .${H}lab { position: relative; overflow: hidden; }
.${X}glans .${H}lab::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, color-mix(in srgb, var(--tertiary) 30%, transparent) 50%, transparent 70%); transform: translateX(-100%); animation: ${X}glans 1.2s ease .3s 1 both; }
@keyframes ${X}glans { to { transform: translateX(100%); } }
.${X}streep { display: grid; gap: 6px; max-width: 22rem; } .${X}streep p { margin: 0; padding: 6px 10px; border-left: 3px solid var(--outline-variant); font-size: .85rem; }
.${X}streep p.${X}ai { border-left: 3px dashed var(--tertiary); }
.${X}wissel .${H}lab { transition: border-color .3s, background-color .3s; }
.${X}lade { width: 320px; max-width: 100%; border: 1px solid var(--outline-variant); border-radius: 16px; overflow: hidden; }
.${X}lade > div:last-child { padding: 12px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); animation: ${X}op .25s cubic-bezier(.2,0,0,1) both; }
@keyframes ${X}op { from { transform: translateY(16px); opacity: 0; } }
.${X}lade > div:first-child { padding: 12px; font-size: .85rem; }
@media (prefers-reduced-motion: reduce) { .${X}glans .${H}lab::after, .${X}lade > div:last-child { animation: none; } }
`;

export const js = hulpJs;

export const sectie = {
  titel: "Herkomstlabel",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Herkomstlabel.tsx",
  exports: ["Herkomstlabel", "herkomstTekst", "bronNaam", "bronIcoon", "isAiBron", "BRON_KOP", "BRON_UITLEG"],
  doel: "De bron van een handeling in het register: gebruiker, AI, MCP-server (met de naam van de AI-client), plugin (met naam) of MCP-client (met de naam van de connector). Een rustig label met het vaste pictogram; een AI-bron heeft een gestippelde paarse rand (familie AI-voorstel). Het label is een knop die de herkomst uitklapt (wie of wat, sessie, waar het model draait). Gebouwd in packages/ui op 02-12-2026; nog niet in een scherm gebruikt.",
  props: [
    ["bron", "HandelingBron", "`{ soort: 'gebruiker' | 'ai' | 'mcp-server' | 'uitbreiding' | 'mcp-client', ... }` met naam, model, client of connector."],
    ["details", "[term, waarde][]", "Extra regels in het paneel, bijvoorbeeld de sessie of de versie van de uitbreiding."],
    ["uitklapbaar", "boolean (true)", "Zonder uitklappen alleen het label, bijvoorbeeld in een smalle tabelcel."],
    ["kort", "boolean (false)", "Alleen de kop; de naam staat dan alleen in de toegankelijke naam."],
  ],
  staten: [
    staat("Vijf bronnen", vijf(), "Elke bron een eigen pictogram; AI, MCP-server en connector met een gestippelde paarse rand."),
    staat("Uitgeklapt", herkomst("mcp-server", "Claude Desktop", { open: true, regels: [["Sessie", "02-12-2026 10:14"]] }), "De knop heeft `aria-expanded=true`; het paneel is een groep met de naam Herkomst."),
    staat("AI met locatie", herkomst("ai", "Gemma (lokaal)", { open: true, regels: [["Waar het draait", "Deze computer"]] }), "Waar het model draait staat erbij; onbekend heet *Locatie onbekend*."),
    staat("Niet uitklapbaar", herkomst("uitbreiding", "Webshopkoppeling", { uitklap: false })),
    staat("Kort", herkomst("mcp-client", "Agenda-connector", { kort: true }), "Alleen de kop; schermlezers horen ook de naam."),
  ],
  verbeterpunten: ["De versie van de uitbreiding en het auditlog-volgnummer in `details` zodra het register ze levert.", "AiGeschiedenisPagina en AiHandelingenPagina tonen de herkomst nog met eigen markup."],
};

export const varianten = [
  variant("Herkomst die uitklapt", herkomst("mcp-server", "Claude Desktop", { regels: [["Sessie", "02-12-2026 10:14"]] }), "Het label is een knop met een pijltje; de herkomst schuift soepel open. Gestippelde paarse rand voor een AI-bron, zonder beweging in rust."),
  variant("Vijf bronnen naast elkaar", vijf({ uitklap: false }), "Alle bronnen in één rij, zodat het verschil tussen mens, AI, plugin en MCP-client in één oogopslag te zien is; geen beweging."),
  variant("Kort label in een tabelcel", `<table class="${X}cel"><tbody><tr><td>Boeking 2026-0311</td><td>${herkomst("ai", "Gemma", { uitklap: false, kort: true })}</td></tr><tr><td>Relatie aangepast</td><td>${herkomst("gebruiker", "Anne", { uitklap: false, kort: true })}</td></tr></tbody></table>`, "In een smalle kolom alleen pictogram en kop; de naam blijft voor schermlezers."),
  variant("Herkomst met sessie", herkomst("uitbreiding", "Webshopkoppeling", { open: true, regels: [["Versie", "2.4.1"], ["Sessie", "Import 02-12-2026"]] }), "Het paneel noemt ook de versie van de uitbreiding en de sessie uit het auditlog."),
  variant("Zachte glans bij een nieuwe handeling", `<div class="${X}glans">${herkomst("ai", "Gemma (lokaal)", { uitklap: false })}</div>`, "Eenmalig trekt een zachte paarse glans over het label als de handeling nieuw is; daarna staat alles stil."),
  variant("Bron als randstreep", `<div class="${X}streep"><p class="${X}ai">Boeking voorgesteld door AI</p><p>Factuur door Anne Jansen</p></div>`, "Een gestippelde streep links voor een AI-bron en een doorgetrokken streep voor een mens; de tekst noemt de bron."),
  variant("Herkomst wisselt na akkoord", `<div class="${X}wissel">${herkomst("ai", "Gemma · door u goedgekeurd", { uitklap: false })}</div>`, "Na akkoord vloeit het label op dezelfde plek over naar *door u goedgekeurd*, zonder te verdwijnen."),
  variant("Telefoon: herkomst als lade", `<div class="${X}lade"><div>Boeking 2026-0311</div><div role="group" aria-label="Herkomst">${herkomst("mcp-client", "Agenda-connector", { uitklap: false })}<p>Gedaan via een connector, na bevestiging door een mens.</p></div></div>`, "Op de telefoon schuift de herkomst als lade van onderen op."),
];
