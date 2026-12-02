// Gedeelde opmaak voor de catalogussecties van het register van handelingen (REVISIE-UNDO, 02-12-2026): Herkomstlabel,
// Handelingregel, Terugdraaidialoog en Bronfilter in packages/ui. Geen eigen sectie. Alle gegevens zijn verzonnen.
// Podium: vlakke kaarten met een dunne rand, één indigo, status als neutraal label met het pictogram in de toonkleur.

export const H = "nw-hd-";
let teller = 0;
export const hid = (p = "x") => `${H}${p}${++teller}`;

const svg = (pad) => `<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${pad}</svg>`;
export const I = {
  gebruiker: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),
  ai: svg('<path d="M12 3l1.8 4.6L18 9.4l-4.2 1.8L12 16l-1.8-4.8L6 9.4l4.2-1.8z"/>'),
  "mcp-server": svg('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/>'),
  uitbreiding: svg('<path d="M9 3h6v4a2 2 0 1 0 0 4v4h-4a2 2 0 1 0-4 0H3V9h4a2 2 0 1 0 0-4V3z"/>'),
  "mcp-client": svg('<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>'),
  pijl: svg('<path d="M6 9l6 6 6-6"/>'),
  vink: svg('<path d="M20 6 9 17l-5-5"/>'),
  slot: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  terug: svg('<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>'),
  opnieuw: svg('<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>'),
  draad: svg('<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>'),
};

export const KOP = { gebruiker: "Gebruiker", ai: "AI", "mcp-server": "MCP-server", uitbreiding: "Plugin", "mcp-client": "MCP-client" };
const AI = new Set(["ai", "mcp-server", "mcp-client"]);

/** Het label zoals Herkomstlabel het bouwt; met `open` staat het paneel uitgeklapt. */
export const herkomst = (soort, naam, { open = false, uitklap = true, regels = [], kort = false } = {}) => {
  const p = hid("h");
  const kl = `${H}lab${AI.has(soort) ? ` ${H}ai` : ""}`;
  const tekst = `${I[soort]}<span><b>${KOP[soort]}</b><span class="${kort ? `${H}sr` : `${H}naam`}"> · ${naam}</span></span>`;
  if (!uitklap) return `<span class="${kl}">${tekst}</span>`;
  const dl = [[soort === "ai" ? "Model" : soort === "mcp-server" ? "AI-client" : soort === "mcp-client" ? "Connector" : KOP[soort], naam], ...regels]
    .map(([t, w]) => `<dt>${t}</dt><dd>${w}</dd>`)
    .join("");
  return `<span class="${H}hk"><button type="button" class="${kl} ${H}knop" aria-expanded="${open}" aria-controls="${p}" aria-label="Herkomst: ${KOP[soort]} · ${naam}" data-nw-hd-wissel>${tekst}<span class="${H}pijl">${I.pijl}</span></button><span class="${H}vlak${open ? ` ${H}open` : ""}" id="${p}"><span><span class="${H}paneel${AI.has(soort) ? ` ${H}ai` : ""}" role="group" aria-label="Herkomst"><dl>${dl}</dl></span></span></span></span>`;
};

export const status = (toon, tekst, icoon) => `<span class="${H}st"><span class="${H}st-${toon}" aria-hidden="true">${icoon ?? (toon === "succes" ? I.vink : toon === "neutraal" ? I.terug : I.slot)}</span>${tekst}</span>`;

/** Eén regel zoals Handelingregel haar bouwt. */
export const regel = ({ soort = "gebruiker", naam = "Anne Jansen", wat = "Factuur 2026-0142 aangemaakt", tijd = "02-12-2026 10:14", stand = "uitgevoerd", klasse = "Terug te draaien", grens = null, route = null, routeKnop = null, afh = null, open = false, extra = "", cls = "" } = {}) => {
  const w = hid("w");
  const st = stand === "ongedaan" ? status("neutraal", "Teruggedraaid") : grens ? status(grens.toon ?? "aandacht", grens.label) : status("succes", "Uitgevoerd");
  const knop = stand === "ongedaan"
    ? `<button type="button" class="btn btn-text ${H}ak" aria-describedby="${w}">${I.opnieuw}Opnieuw doen</button>`
    : grens || klasse === "Onomkeerbaar" ? "" : `<button type="button" class="btn btn-text ${H}ak" aria-describedby="${w}">${I.terug}${klasse === "Compenseerbaar" ? "Compenseren" : "Terugdraaien"}</button>`;
  const d = hid("d");
  return `<div class="${H}regel ${cls}" role="group" aria-labelledby="${w}"><div class="${H}r1">${herkomst(soort, naam)}<p id="${w}" class="${H}wat${stand === "ongedaan" ? ` ${H}weg` : ""}">${wat}</p><time datetime="2026-12-02T09:14:00Z">${tijd}</time></div><div class="${H}r2">${st}${status("neutraal", klasse, klasse === "Onomkeerbaar" ? I.slot : "")}<span class="${H}acties">${knop}</span></div>${grens && stand !== "ongedaan" ? `<div class="${H}route"><p>${route}</p>${routeKnop ? `<button type="button" class="btn btn-secondary" aria-describedby="${w}">${routeKnop}</button>` : ""}</div>` : ""}${afh ? `<p class="${H}afh">${I.draad}Hangt af van: <span>${afh}</span></p>` : ""}${extra}<button type="button" class="${H}uit" aria-expanded="${open}" aria-controls="${d}" data-nw-hd-wissel>Wijzigingen tonen<span class="${H}pijl">${I.pijl}</span></button><div class="${H}vlak${open ? ` ${H}open` : ""}" id="${d}"><div><dl class="${H}diff"><dt>Bedrag</dt><dd><span class="${H}sr">Oude waarde </span><s>€&nbsp;100,00</s> → <span class="${H}sr">Nieuwe waarde </span><b>€&nbsp;120,00</b></dd></dl></div></div></div>`;
};

export const GRENS = {
  btw: { label: "Btw-aangifte ingediend", route: "De btw-aangifte over dit tijdvak is ingediend. Corrigeer met een suppletie.", knop: "Suppletie voorbereiden" },
  factuur: { label: "Factuur verzonden", route: "De factuur is verzonden en kan niet worden teruggedraaid. Maak een creditnota.", knop: "Creditnota maken" },
  betaling: { label: "Betaling gekoppeld", route: "Er is een betaling aan gekoppeld. Ontkoppel eerst de betaling; daarna kunt u terugdraaien.", knop: "Betaling ontkoppelen" },
  periode: { label: "Periode afgesloten", route: "De periode is afgesloten. Corrigeer met een wijzigingsboeking in een open periode.", knop: "Wijzigingsboeking maken" },
  sync: { label: "Wordt gesynchroniseerd", route: "Wacht tot de synchronisatie klaar is en probeer het daarna opnieuw.", knop: null, toon: "info" },
  hulp: { label: "Hulp nodig", route: "Deze handeling staat bij Hulp nodig en vraagt eerst een beoordeling door een mens.", knop: "Naar Hulp nodig", toon: "kritiek" },
};
export const metGrens = (g, o = {}) => regel({ ...o, grens: { label: GRENS[g].label, toon: GRENS[g].toon }, route: GRENS[g].route, routeKnop: GRENS[g].knop });

export const css = `
.${H}sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
.${H}lab { display: inline-flex; align-items: center; gap: 4px; max-width: 100%; padding: 2px 10px; border: 1px solid transparent; border-radius: 999px; background: color-mix(in srgb, var(--on-surface) 6%, transparent); color: var(--on-surface); font: inherit; font-size: .78rem; line-height: 1.4; }
.${H}lab > svg { color: var(--on-surface-variant); flex: none; }
.${H}lab.${H}ai { border-style: dashed; border-color: var(--tertiary); }
.${H}lab.${H}ai > svg { color: var(--tertiary); }
.${H}naam { color: var(--on-surface-variant); }
.${H}hk { display: inline-flex; flex-direction: column; align-items: flex-start; max-width: 100%; }
.${H}knop { min-height: 32px; cursor: pointer; }
.${H}knop:hover { background: color-mix(in srgb, var(--on-surface) 10%, transparent); }
.${H}pijl { display: inline-flex; transition: transform .2s cubic-bezier(.2,0,0,1); }
[aria-expanded="true"] > .${H}pijl { transform: rotate(180deg); }
.${H}vlak { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .2s cubic-bezier(.2,0,0,1), opacity .2s; width: 100%; }
.${H}vlak > * { min-height: 0; overflow: hidden; visibility: hidden; transition: visibility .2s; }
.${H}vlak.${H}open { grid-template-rows: 1fr; opacity: 1; }
.${H}vlak.${H}open > * { visibility: visible; }
.${H}paneel { display: block; margin-top: 4px; min-width: 14rem; padding: 8px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .8rem; }
.${H}paneel.${H}ai { border-style: dashed; border-color: var(--tertiary); }
.${H}paneel dl, .${H}diff { display: grid; grid-template-columns: auto minmax(0,1fr); gap: 2px 12px; margin: 0; }
.${H}paneel dt, .${H}diff dt { font-weight: 600; }
.${H}paneel dd, .${H}diff dd { margin: 0; overflow-wrap: anywhere; }
.${H}st { display: inline-flex; align-items: center; gap: 4px; padding: 2px 10px; border-radius: 999px; background: color-mix(in srgb, var(--on-surface) 6%, transparent); font-size: .78rem; color: var(--on-surface); white-space: nowrap; }
.${H}st-succes { color: var(--succes-tekst); display: inline-flex; } .${H}st-aandacht { color: var(--aandacht-tekst); display: inline-flex; }
.${H}st-kritiek { color: var(--kritiek-tekst); display: inline-flex; } .${H}st-info { color: var(--info-tekst); display: inline-flex; }
.${H}st-neutraal { color: var(--on-surface-variant); display: inline-flex; }
.${H}regel { width: 100%; max-width: 36rem; padding: 12px; border: 1px solid color-mix(in srgb, var(--on-surface) 9%, transparent); border-radius: 12px; background: color-mix(in srgb, var(--surface-lowest) 92%, transparent); box-sizing: border-box; font-size: .85rem; }
.${H}r1 { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 6px 12px; }
.${H}wat { flex: 1 1 10rem; margin: 0; font-weight: 600; color: var(--on-surface); overflow-wrap: anywhere; }
.${H}weg { text-decoration: line-through; color: var(--on-surface-variant); }
.${H}r1 time { font-size: .8rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${H}r2 { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; }
.${H}acties { margin-left: auto; display: flex; gap: 4px; }
.${H}ak { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; }
.${H}route { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
.${H}route p { flex: 1 1 14rem; margin: 0; }
.${H}afh { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; margin: 8px 0 0; color: var(--on-surface-variant); }
.${H}afh span { color: var(--on-surface); }
.${H}uit { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; margin-top: 4px; padding: 0 4px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .8rem; cursor: pointer; }
.${H}diff { margin-top: 2px; padding: 8px; border-radius: 8px; background: color-mix(in srgb, var(--on-surface) 4%, transparent); font-size: .8rem; }
.${H}diff s { color: var(--kritiek-tekst); } .${H}diff b { color: var(--succes-tekst); font-weight: 600; }
.${H}lijst { display: grid; gap: 8px; width: 100%; max-width: 36rem; margin: 0; padding: 0; list-style: none; }
.${H}tel { width: 340px; max-width: 100%; }
@media (prefers-reduced-motion: reduce) { .${H}vlak, .${H}vlak > *, .${H}pijl { transition: none; } }
`;

export const js = `(() => {
  if (document.documentElement.dataset.nwHdWissel) return;
  document.documentElement.dataset.nwHdWissel = "1";
  document.addEventListener("click", (e) => {
    const knop = e.target.closest("[data-nw-hd-wissel]");
    if (!knop) return;
    const open = knop.getAttribute("aria-expanded") !== "true";
    knop.setAttribute("aria-expanded", String(open));
    document.getElementById(knop.getAttribute("aria-controls"))?.classList.toggle("${H}open", open);
  });
})();`;
