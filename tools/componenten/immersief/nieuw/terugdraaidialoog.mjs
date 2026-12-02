// Terugdraaidialoog (packages/ui/src/componenten/Terugdraaibereik.tsx, REVISIE-UNDO 02-12-2026): terugdraaien per
// handeling, sessie, bron of sinds een datum, alles of niets.
import { staat, variant } from "../runtime.mjs";
import { GRENS, herkomst, hid, js as hulpJs } from "../handeling-hulp.mjs";

const X = "im-x-terugdraaidialoog-";
const N = "nw-terugdraaidialoog-";

const items = [
  ["Boeking inkoopfactuur 2026-0311", "ai", "Gemma"],
  ["Relatie Bakkerij De Molen aangepast", "gebruiker", "Anne Jansen"],
  ["Conceptfactuur 2026-0151", "mcp-server", "Claude Desktop"],
];
const lijst = (rij = items) => `<ol class="${N}lijst">${rij.map(([w, s, n]) => `<li><span>${w}</span>${herkomst(s, n, { uitklap: false })}<time datetime="2026-12-02T09:14:00Z">02-12-2026 10:14</time></li>`).join("")}</ol>`;
const grens = (g, wat) => `<li class="${N}grens"><b>${wat}</b><p>${GRENS[g].route}</p>${GRENS[g].knop ? `<button type="button" class="btn btn-secondary">${GRENS[g].knop}</button>` : ""}</li>`;
const venster = ({ titel = "Sessie terugdraaien: 02-12-2026 10:14", aantal = 3, geblokkeerd = "", leeg = false, bezig = false, cls = "", inhoud = null } = {}) => {
  const t = hid("dlg");
  const uit = geblokkeerd || leeg;
  return `<div class="${N}venster ${cls}" role="dialog" aria-modal="true" aria-labelledby="${t}"><h4 id="${t}">${titel}</h4><p class="${N}sub">Terugdraaien legt nieuwe handelingen vast; er wordt niets verwijderd.</p>${
    leeg ? `<p class="${N}sub">Er is in dit bereik niets om terug te draaien.</p>` : ""
  }${geblokkeerd ? `<div class="${N}melding" role="alert"><b>1 handeling raakt een grens.</b> Terugdraaien gaat alles of niets: er wordt niets teruggedraaid zolang een handeling een grens raakt.</div><h5>Raakt een grens (1)</h5><ul class="${N}lijst">${geblokkeerd}</ul>` : ""}${
    inhoud ?? (leeg ? "" : `<h5>Wordt teruggedraaid (${geblokkeerd ? aantal - 1 : aantal})</h5>${lijst(items.slice(0, geblokkeerd ? aantal - 1 : aantal))}`)
  }${leeg ? "" : `<label class="${N}reden">Reden<textarea class="input" rows="2" required aria-describedby="${t}-r"></textarea><small id="${t}-r">Verplicht, hoogstens 500 tekens. De reden komt in het auditlog.</small></label>`}<div class="${N}voet"><button type="button" class="btn btn-secondary">Annuleren</button><button type="button" class="btn btn-primary"${uit ? " disabled" : ""}${bezig ? ' aria-busy="true"' : ""}>${bezig ? `<span class="${X}ring" aria-hidden="true"></span>` : ""}${aantal} handelingen terugdraaien</button></div></div>`;
};

export const css = `
.${N}venster { width: 100%; max-width: 34rem; padding: 16px; border: 1px solid color-mix(in srgb, var(--on-surface) 9%, transparent); border-radius: 16px; background: var(--surface-lowest); box-sizing: border-box; font-size: .85rem; }
.${N}venster h4 { margin: 0; font-size: 1rem; } .${N}venster h5 { margin: 12px 0 4px; font-size: .85rem; }
.${N}sub { margin: 4px 0 0; color: var(--on-surface-variant); }
.${N}lijst { margin: 0; padding: 0; list-style: none; display: grid; }
.${N}lijst > li { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; padding: 6px 0; border-bottom: 1px solid color-mix(in srgb, var(--on-surface) 9%, transparent); }
.${N}lijst > li > span:first-child { flex: 1 1 12rem; }
.${N}lijst time { color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${N}grens { display: grid !important; gap: 4px; } .${N}grens p { margin: 0; } .${N}grens .btn { justify-self: start; }
.${N}melding { margin-top: 12px; padding: 8px 10px; border: 1px solid var(--aandacht-rand); border-radius: 8px; background: var(--aandacht-vlak); color: var(--aandacht-tekst); }
.${N}reden { display: grid; gap: 4px; margin-top: 12px; } .${N}reden small { color: var(--on-surface-variant); }
.${N}afh { margin: 0; padding: 0; list-style: none; } .${N}afh label { display: flex; gap: 8px; align-items: flex-start; padding: 4px 0; }
.${N}voet { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 16px; }
.${X}teller { display: inline-block; font-variant-numeric: tabular-nums; animation: ${X}rol .4s cubic-bezier(.2,0,0,1) both; }
@keyframes ${X}rol { from { transform: translateY(6px); opacity: 0; } }
.${X}groep h6 { margin: 10px 0 2px; font-size: .78rem; color: var(--on-surface-variant); }
.${X}tl { margin: 8px 0 0; padding: 0 0 0 18px; list-style: none; border-left: 2px solid color-mix(in srgb, var(--on-surface) 12%, transparent); }
.${X}tl li { padding: 4px 0; animation: ${X}in .3s cubic-bezier(.2,0,0,1) both; } .${X}tl li:nth-child(2) { animation-delay: .1s; } .${X}tl li:nth-child(3) { animation-delay: .2s; }
@keyframes ${X}in { from { opacity: 0; transform: translateX(-6px); } }
.${X}oorsprong { animation: ${X}schaal .25s cubic-bezier(.2,0,0,1) both; transform-origin: 90% 100%; }
@keyframes ${X}schaal { from { opacity: 0; transform: scale(.96) translateY(6px); } }
.${X}ring { display: inline-block; width: 12px; height: 12px; margin-right: 6px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: ${X}draai .8s linear infinite; vertical-align: -2px; }
@keyframes ${X}draai { to { transform: rotate(360deg); } }
.${X}tel { width: 340px; max-width: 100%; } .${X}tel .${N}venster { border-radius: 0; min-height: 420px; display: flex; flex-direction: column; } .${X}tel .${N}reden { display: grid; gap: 4px; margin-top: 12px; } .${N}reden small { color: var(--on-surface-variant); }
.${N}afh { margin: 0; padding: 0; list-style: none; } .${N}afh label { display: flex; gap: 8px; align-items: flex-start; padding: 4px 0; }
.${N}voet { margin-top: auto; }
@media (prefers-reduced-motion: reduce) { .${X}teller, .${X}tl li, .${X}oorsprong { animation: none; } }
`;

export const js = hulpJs;

export const sectie = {
  titel: "Terugdraaidialoog",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Terugdraaibereik.tsx",
  exports: ["Terugdraaidialoog", "terugdraaiPlan", "bereikTitel"],
  doel: "Een `Actiedialoog` die bij terugdraaien per handeling, per sessie, per bron of *alles sinds een datum* vooraf precies toont wat wordt teruggedraaid (familie zware handeling) en welke handelingen een grens raken, met de route per grens. Alles of niets: één blokkade (grens of onomkeerbaar, besluit operator V5) houdt de hoofdknop uit. Afhankelijke handelingen van anderen buiten het bereik staan als aanvinkbare lijst (standaard uit); niet aangevinkt blokkeren ze, aangevinkt gaan ze mee. Bevestigen kan pas met een geldige reden (1–500 tekens). Gebouwd in packages/ui op 02-12-2026; nog niet in een scherm gebruikt.",
  props: [
    ["bereik", "Terugdraaibereik", "`handeling`, `sessie` (label), `bron` (HandelingBron) of `sinds` (datum); bepaalt de titel."],
    ["handelingen / alleHandelingen", "Handeling[]", "De handelingen in het bereik en het hele register (verplicht, voor afhankelijke handelingen buiten het bereik). De id's gaan in uitvoervolgorde terug: afhankelijke handeling vóór haar basis, verder nieuwste eerst."],
    ["onBevestig", "(ids, { reden, afhankelijk }) => unknown", "Krijgt alle id's tegelijk, de verplichte reden (1–500 tekens) en de aangevinkte afhankelijke handelingen van anderen; een promise toont bezig en vangt de fout."],
    ["onRoute", "(id, grens) => void", "De route-knop bij een grens."],
    ["onSluit / onKlaar / uitleg", "", "Zoals Actiedialoog."],
  ],
  staten: [
    staat("Sessie, alles kan terug", venster()),
    staat("Een grens blokkeert alles", venster({ titel: "Alles sinds 01-12-2026 00:00 terugdraaien", geblokkeerd: grens("btw", "Boeking btw-tijdvak 3e kwartaal") }), "De hoofdknop is uit; de route staat bij de handeling."),
    staat("Per bron", venster({ titel: "Alles van MCP-server · Claude Desktop terugdraaien", aantal: 1, inhoud: `<h5>Wordt teruggedraaid (1)</h5>${lijst([items[2]])}` })),
    staat("Afhankelijk buiten het bereik", venster({ titel: "Handeling terugdraaien", aantal: 1, geblokkeerd: `<li class="${N}grens"><b>Relatie Bakkerij De Molen aangemaakt</b><p>Factuur 2026-0142 bouwt hierop voort. Draai die eerst terug of neem die mee in het bereik.</p></li>`, inhoud: "" })),
    staat("Afhankelijke handeling van een ander aanvinken", venster({ titel: "Handeling terugdraaien", aantal: 2, inhoud: `<h5>Bouwt hierop voort (1)</h5><p class="${N}sub">Deze handelingen vallen buiten het bereik. Ze gaan alleen mee als u ze aanvinkt.</p><ul class="${N}afh"><li><label><input type="checkbox" checked> <span>Betaling gekoppeld aan factuur 2026-0142 meenemen<br><small>Gebruiker · Piet de Boer · 02-12-2026 11:20</small></span></label></li></ul><h5>Wordt teruggedraaid (2)</h5>${lijst(items.slice(1, 3))}` }), "Aangevinkt telt mee in het bereik en in de knoptekst."),
    staat("Leeg", venster({ titel: "Sessie terugdraaien: 01-12-2026 16:02", aantal: 0, leeg: true })),
    staat("Bezig", venster({ bezig: true }), "Beide knoppen zijn uit en het venster sluit niet tot het klaar is."),
  ],
  verbeterpunten: ["Een keuze van het bereik (sessie, bron, datum) hoort bij het scherm van het register, dat nog wordt ontworpen."],
};

export const varianten = [
  variant("Bevestiging noemt elke handeling", venster(), "Het venster noemt elke handeling die wordt teruggedraaid, met bron en tijd; de knop noemt het aantal (I7-stijl bevestiging)."),
  variant("Grenzen bovenaan", venster({ geblokkeerd: grens("factuur", "Factuur 2026-0142 verzonden") }), "Wat een grens raakt staat bovenaan met de route; het venster laat zien dat het alles of niets is."),
  variant("Telling die oploopt", venster({ inhoud: `<h5>Wordt teruggedraaid (<span class="${X}teller">3</span>)</h5>${lijst()}` }), "Het aantal rolt kort in bij het openen; de lijst eronder blijft stil."),
  variant("Groepen per bron", venster({ inhoud: `<div class="${X}groep"><h6>AI</h6>${lijst([items[0]])}<h6>Gebruiker</h6>${lijst([items[1]])}<h6>MCP-server</h6>${lijst([items[2]])}</div>` }), "De handelingen gegroepeerd per bron, voor een terugdraai van alles sinds een datum."),
  variant("Tijdlijn van het bereik", venster({ inhoud: `<ol class="${X}tl">${items.map(([w]) => `<li>${w}</li>`).join("")}</ol>` }), "Het bereik als korte tijdlijn die zich eenmaal opbouwt."),
  variant("Venster uit de knop", venster({ cls: `${X}oorsprong` }), "Het venster komt uit de knop *Terugdraaien* met vervagen en een kleine schaal."),
  variant("Bezig in de knop", venster({ bezig: true }), "Tijdens het terugdraaien draait een ring in de knop; de tekst blijft staan."),
  variant("Telefoon: schermvullend", `<div class="${X}tel">${venster()}</div>`, "Op de telefoon vult het venster het scherm met de voet onderaan binnen bereik van de duim."),
];
