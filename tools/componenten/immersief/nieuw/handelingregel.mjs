// Handelingregel (packages/ui/src/componenten/Handelingregel.tsx, REVISIE-UNDO 02-12-2026): één handeling uit het register.
import { staat, variant } from "../runtime.mjs";
import { H, metGrens, regel, js as hulpJs } from "../handeling-hulp.mjs";

const X = "im-x-handelingregel-";

export const css = `
.${X}comp { display: grid; gap: 6px; width: 100%; max-width: 36rem; }
.${X}comp > div:last-child { margin-left: 24px; animation: ${X}schuif .35s cubic-bezier(.2,0,0,1) .2s both; }
@keyframes ${X}schuif { from { opacity: 0; transform: translateY(-8px); } }
.${X}vloei .${H}st { transition: background-color .3s, color .3s; }
.${X}draad { position: relative; display: grid; gap: 10px; width: 100%; max-width: 36rem; padding-left: 18px; }
.${X}draad::before { content: ""; position: absolute; left: 6px; top: 20px; bottom: 20px; border-left: 2px dashed color-mix(in srgb, var(--primary) 40%, transparent); }
.${X}compact .${H}regel { padding: 6px 10px; } .${X}compact .${H}uit, .${X}compact .${H}vlak { display: none; }
.${X}aanwijs .${H}regel { transition: border-color .12s, background-color .12s; }
.${X}aanwijs .${H}regel:hover, .${X}aanwijs .${H}regel:focus-within { border-color: color-mix(in srgb, var(--primary) 40%, transparent); }
.${X}tel { width: 320px; max-width: 100%; display: grid; gap: 8px; }
.${X}tel .${X}lade { padding: 12px; border: 1px solid var(--outline-variant); border-radius: 16px 16px 0 0; background: var(--surface-lowest); display: grid; gap: 4px; animation: ${X}op .25s cubic-bezier(.2,0,0,1) both; }
@keyframes ${X}op { from { transform: translateY(16px); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .${X}comp > div:last-child, .${X}tel .${X}lade { animation: none; } }
`;

export const js = hulpJs;

export const sectie = {
  titel: "Handelingregel",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Handelingregel.tsx",
  exports: ["Handelingregel", "GRENS_ROUTES", "TERUGDRAAIKLASSE_LABEL", "terugdraaiBlokkade", "handelingTekst"],
  doel: "Eén handeling uit het register van handelingen: bron (Herkomstlabel), wat, wanneer, status, terugdraaiklasse (terug te draaien, compenseerbaar, onomkeerbaar, uit het revisiejournaal van migratie 227), waarop zij voortbouwt (hangt af van) en de acties *Ongedaan maken* of *Compenseren* en *Opnieuw doen*. Op een grens (afgesloten periode of boekjaar, ingediende btw-aangifte, verzonden factuur, gekoppelde betaling, synchronisatie, Hulp nodig) is er geen terugdraaiknop maar de route. De revisie-diff klapt open via Revisiehistorie. Gebouwd in packages/ui op 02-12-2026; nog niet in een scherm gebruikt.",
  props: [
    ["handeling", "Handeling", "id, bron, omschrijving, tijdstip, status (`uitgevoerd` | `ongedaan`), terugdraaiklasse, hangtAfVan, grens, sessie."],
    ["onOngedaanMaken / onOpnieuwDoen", "(id) => void", "Krijgen de id van de handeling; zonder callback geen knop."],
    ["onRoute", "(id, grens) => void", "Volgt de route bij een grens (suppletie, creditnota, ontkoppelen, wijzigingsboeking, Hulp nodig)."],
    ["afhankelijkheidNamen", "Record<id, string>", "Leesbare namen bij *Hangt af van*."],
    ["revisies / veldLabels / details", "Revisie[] / Record / ReactNode", "Inhoud van *Wijzigingen tonen*."],
    ["bezig", "boolean", "De knoppen tonen bezig en zijn uit."],
  ],
  staten: [
    staat("Uitgevoerd", regel()),
    staat("Teruggedraaid", regel({ stand: "ongedaan" }), "Doorgehaald, met *Opnieuw doen*."),
    staat("Grens: btw-aangifte ingediend", metGrens("btw", { soort: "ai", naam: "Gemma", wat: "Boeking inkoopfactuur 2026-0311" }), "Geen terugdraaiknop; de route is een suppletie."),
    staat("Grens: synchronisatie", metGrens("sync", { soort: "mcp-server", naam: "Claude Desktop", wat: "Conceptfactuur aangemaakt" }), "Wachten is de route; er is geen knop."),
    staat("Compenseerbaar met afhankelijkheid", regel({ soort: "uitbreiding", naam: "Webshopkoppeling", wat: "Voorraad bijgewerkt", klasse: "Compenseerbaar", afh: "Bestelling 5521 ingelezen" })),
    staat("Onomkeerbaar", regel({ soort: "mcp-client", naam: "Agenda-connector", wat: "Afspraak gedeeld", klasse: "Onomkeerbaar" }), "Geen knop en geen route."),
    staat("Wijzigingen open", regel({ open: true })),
  ],
  verbeterpunten: ["Een `Handelinglijst` met groepering per sessie zodra het register er is.", "De route-acties openen nu via `onRoute`; de schermen erachter bestaan deels nog niet."],
};

export const varianten = [
  variant("Regel die openklapt", regel({ soort: "ai", naam: "Gemma" }), "De wijzigingen (voor en na) klappen open met een draaiend pijltje, zoals elke uitklapper."),
  variant("Grens met route", metGrens("factuur"), "Op een grens verdwijnt de terugdraaiknop; de regel noemt de grens en biedt de route als knop."),
  variant("Compensatie schuift onder de handeling", `<div class="${X}comp">${regel({ klasse: "Compenseerbaar", wat: "Voorraad bijgewerkt", soort: "uitbreiding", naam: "Webshopkoppeling" })}${regel({ wat: "Compensatie: voorraad hersteld", tijd: "02-12-2026 10:20" })}</div>`, "De compenserende handeling schuift onder de oorspronkelijke: zichtbaar dat er niets is verwijderd (I4)."),
  variant("Ongedaan vloeit over", `<div class="${X}vloei">${regel({ stand: "ongedaan" })}</div>`, "Na ongedaan maken vloeit het statuslabel op dezelfde plek over naar *Ongedaan gemaakt*."),
  variant("Afhankelijkheden als draad", `<div class="${X}draad">${regel({ wat: "Relatie Bakkerij De Molen aangemaakt" })}${regel({ wat: "Factuur 2026-0142 aangemaakt", afh: "Relatie Bakkerij De Molen aangemaakt" })}</div>`, "Een gestippelde draad verbindt een handeling met de handeling waarop zij voortbouwt."),
  variant("Compacte rij", `<div class="${X}compact">${regel({ soort: "mcp-server", naam: "Claude Desktop" })}</div>`, "Voor lange lijsten: minder ruimte, zonder het uitklappaneel."),
  variant("Markering bij aanwijzen", `<div class="${X}aanwijs ${H}lijst">${regel()}${regel({ wat: "Boeking 2026-0311", soort: "ai", naam: "Gemma" })}</div>`, "Aanwijzen of focus kleurt de rand indigo; niets volgt de aanwijzer."),
  variant("Telefoon: acties als lade", `<div class="${X}tel">${regel({ soort: "ai", naam: "Gemma" })}<div class="${X}lade" role="group" aria-label="Acties"><button type="button" class="btn btn-text">Ongedaan maken</button><button type="button" class="btn btn-text">Wijzigingen tonen</button></div></div>`, "Op de telefoon staan de acties in een lade die van onderen opschuift."),
];
