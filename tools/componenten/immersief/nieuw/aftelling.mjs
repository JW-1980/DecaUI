// Aftelling (packages/ui/src/componenten/Aftelling.tsx, sleutelscherm, ONTWERP-REGIE-1, 30-11-2026): telt zelf af tot een
// eindtijd, met "Nog mm:ss geldig" en een aflopende balk. De toestanden zijn vast (de tijd staat stil); de echte
// component loopt per seconde. Alle tijden zijn voorbeelden.
import { variant, staat } from "../runtime.mjs";

const N = "nw-aftelling-";
const X = "im-x-aftelling-";

const klok = `<svg class="${N}klok" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="7.5"/><path d="M10 5.5V10l3 2"/></svg>`;

/** De aftelling zoals het component hem bouwt: zichtbare tijd (aria-hidden), progressbar en een lege statusregio. */
const aftel = ({ tekst, pct, label = "Resterende geldigheid", toon = "", melding = "", id = "" }) =>
  `<div class="${N}wortel ${toon}" ${id ? `id="${id}"` : ""}><p class="${N}tijd" aria-hidden="true">${klok}${tekst}</p><div class="${N}balk" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-valuetext="${tekst}"><div class="${N}vul" style="width:${pct}%"></div></div><span class="${N}sr" role="status" aria-live="polite">${melding}</span></div>`;

export const css = `
.${N}wortel { width: 100%; max-width: 32rem; }
.${N}tijd { display: flex; align-items: center; gap: 8px; margin: 0 0 6px; font-size: .9rem; font-weight: 500; font-variant-numeric: tabular-nums; color: var(--on-surface); }
.${N}klok { flex: none; color: var(--on-surface-variant); }
.${N}balk { position: relative; width: 100%; height: 10px; overflow: hidden; border-radius: 999px; background: var(--surface-high); }
.${N}vul { height: 100%; border-radius: 999px; background: var(--primary); }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.${N}laatste .${N}vul { background: var(--aandacht-tekst); }
.${N}laatste .${N}tijd { color: var(--aandacht-tekst); }
.${N}verlopen .${N}tijd { color: var(--kritiek-tekst); font-weight: 600; }
.${N}verlopen .${N}klok { color: var(--kritiek-tekst); }
.${N}kader { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 36rem; box-sizing: border-box; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); padding: 14px 16px; }
.${N}kader p { margin: 0; font-size: .85rem; color: var(--on-surface-variant); }
.${N}kader .btn { align-self: flex-start; min-height: 44px; }
.${N}live { margin: 8px 0 0; padding: 8px 10px; border: 1px dashed var(--outline); border-radius: 6px; font-size: .82rem; color: var(--on-surface); }
.${N}live b { display: block; margin-bottom: 2px; font-size: .75rem; color: var(--on-surface-variant); font-weight: 600; }
.${N}smal { width: 300px; max-width: 100%; }
/* Varianten */
.${X}tekst { margin: 0; display: inline-flex; align-items: center; gap: 8px; font-size: .95rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.${X}kop { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; max-width: 36rem; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); font-size: .9rem; }
.${X}kop .${N}tijd { margin: 0; }
.${X}ring { position: relative; width: 72px; height: 72px; flex: none; }
.${X}ring svg { width: 72px; height: 72px; transform: rotate(-90deg); }
.${X}ring circle { fill: none; stroke-width: 6; }
.${X}ring .${X}spoor { stroke: var(--surface-high); }
.${X}ring .${X}boog { stroke: var(--primary); stroke-linecap: round; }
.${X}ring span { position: absolute; inset: 0; display: grid; place-items: center; font-size: .82rem; font-weight: 600; font-variant-numeric: tabular-nums; }
.${X}rij { display: flex; align-items: center; gap: 14px; }
.${X}gedempt { opacity: .55; }
.${X}status { display: inline-flex; align-items: center; gap: 6px; padding: 2px 10px; border-radius: 999px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .78rem; font-weight: 600; }
.im-actief .${X}in { animation: ${X}in .4s ease both; }
@keyframes ${X}in { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .im-actief .${X}in { animation: none; } }
`;

export const sectie = {
  titel: "Aftelling",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Aftelling.tsx",
  exports: ["Aftelling", "formatAftelling"],
  doel: "Telt zelf af tot een eindtijd: \"Nog 14:32 geldig\" met een aflopende balk, zoals bij een koppelcode of een eenmalige code. Gebouwd in packages/ui (sleutelscherm, ONTWERP-REGIE-1, 30-11-2026); gebruikt `Voortgangsbalk` voor de balk. Rekent op de klok (`Date`) en niet op het aantal ticks, dus een verborgen tabblad loopt niet achter, en stopt met tikken na verlopen en bij verwijderen. Roept `onVerlopen` precies één keer aan (ook als de tijd al voorbij is bij het tonen); een nieuwe eindtijd start opnieuw. Meldt zich niet elke seconde aan een schermlezer: de zichtbare tijd staat niet in de leesboom en een beleefde statusregio meldt alleen *Nog 1 minuut geldig* en *Niet meer geldig*. De aftelling bepaalt zelf niets over de geldigheid: de eindtijd komt van de aanroeper (bijvoorbeeld de server) en het vragen van een nieuwe code is van de aanroeper. De tijden hieronder staan stil; het echte onderdeel loopt per seconde.",
  props: [
    ["tot", "Date", "Verplicht. Het moment waarop het geldig is tot."],
    ["onVerlopen", "() => void", "Eén keer zodra de tijd om is; ook als `tot` al voorbij is bij het tonen. Een nieuwe `tot` start opnieuw en meldt dan weer één keer."],
    ["label", "string (\"Resterende geldigheid\")", "Naam van de balk voor een schermlezer."],
    ["duur", "number (ms)", "De volle duur, voor de lengte van de balk. Standaard de tijd die er over was toen deze `tot` binnenkwam; geef de volle duur mee als het onderdeel later in beeld komt."],
    ["className", "string", "Extra klassen op de omhullende `div`."],
    ["formatAftelling(ms)", "string", "`mm:ss`, omhoog afgerond zodat `00:00` pas bij verlopen komt; boven de 99 minuten telt het gewoon door."],
  ],
  staten: [
    staat("Lopend", aftel({ tekst: "Nog 14:32 geldig", pct: 97 }), "Zichtbare tijd, balk bijna vol. De tijd is voor een schermlezer verborgen; de balk heeft de naam, de waarde en `aria-valuetext`."),
    staat("Halverwege", aftel({ tekst: "Nog 07:30 geldig", pct: 50 }), "De balk loopt leeg van rechts naar links; de balk draagt dezelfde tekst in `aria-valuetext`."),
    staat(
      "Laatste minuut",
      `${aftel({ tekst: "Nog 00:42 geldig", pct: 5, toon: `${N}laatste`, melding: "Nog 1 minuut geldig." })}<p class="${N}live"><b>Beleefde melding aan een schermlezer</b>Nog 1 minuut geldig.</p>`,
      "In de laatste minuut krijgt de tijd een aandachtstoon en meldt de statusregio één keer *Nog 1 minuut geldig*. Daarna verandert de melding niet meer, dus de lezer hoort geen seconden."
    ),
    staat(
      "Verlopen",
      `${aftel({ tekst: "Niet meer geldig", pct: 0, toon: `${N}verlopen`, melding: "Niet meer geldig." })}<p class="${N}live"><b>Beleefde melding aan een schermlezer</b>Niet meer geldig.</p>`,
      "De balk is leeg, de tekst zegt *Niet meer geldig* en `onVerlopen` is één keer aangeroepen. De aanroeper toont wat er nu kan, bijvoorbeeld een knop voor een nieuwe code."
    ),
    staat(
      "Met nieuwe code vragen",
      `<div class="${N}kader">${aftel({ tekst: "Niet meer geldig", pct: 0, toon: `${N}verlopen` })}<p>Deze code werkt niet meer. Vraag een nieuwe code aan.</p><button type="button" class="btn btn-primary">Nieuwe code vragen</button></div>`,
      "Zoals in het sleutelscherm: na `onVerlopen` zet de aanroeper de knop neer en geeft daarna een nieuwe `tot` door, waarmee de aftelling opnieuw begint."
    ),
    staat("Smal scherm (300 px)", `<div class="${N}smal">${aftel({ tekst: "Nog 14:32 geldig", pct: 97 })}</div>`, "De balk volgt de breedte van de ouder; er is geen horizontale schuifbalk."),
    staat("Lange duur", aftel({ tekst: "Nog 125:00 geldig", pct: 100 }), "Boven 99 minuten telt de minutenwaarde gewoon door: `125:00`."),
  ],
  verbeterpunten: [
    "Eén aftelling voor elke tijdelijk geldige code, in plaats van een eigen timer per scherm; de timer, de stilte voor schermlezers en het één keer melden van het verlopen zitten in het onderdeel.",
    "De zichtbare tijd per seconde wordt niet voorgelezen; een schermlezer krijgt twee meldingen (laatste minuut, verlopen). Of er een tussenmelding bij 10 seconden komt, is een vraag voor een gebruikerstest met schermlezers.",
    "De balk gebruikt `Voortgangsbalk`, die een eigen overgang van 200 ms heeft; bij `Alle animaties uit` staat de balk direct op de juiste stand.",
  ],
};

export const varianten = [
  variant("Balk en tijd", aftel({ tekst: "Nog 14:32 geldig", pct: 97 }), "De tijd boven een aflopende balk, zonder effect. De standaard: aftellen vraagt rust, de balk zelf is de beweging."),
  variant("Laatste minuut in aandacht", aftel({ tekst: "Nog 00:42 geldig", pct: 5, toon: `${N}laatste` }), "In de laatste minuut krijgen tijd en balk de aandachtstoon; de tekst blijft dezelfde, dus de betekenis hangt niet aan kleur."),
  variant("Alleen tekst", `<p class="${X}tekst">${klok}Nog 14:32 geldig</p>`, "Zonder balk, voor een plek waar weinig ruimte is, zoals de kop van een venster. Dezelfde melding aan een schermlezer."),
  variant("In een kop", `<div class="${X}kop"><strong>Koppelcode</strong>${aftel({ tekst: "Nog 14:32 geldig", pct: 97 }).replace(`class="${N}wortel `, `class="${N}wortel ${N}smal `)}</div>`, "De aftelling rechts in een kop van een kaart, de balk onder de tijd."),
  variant(
    "Ring",
    `<div class="${X}rij"><div class="${X}ring"><svg viewBox="0 0 72 72" aria-hidden="true" focusable="false"><circle class="${X}spoor" cx="36" cy="36" r="30"/><circle class="${X}boog" cx="36" cy="36" r="30" stroke-dasharray="188.5" stroke-dashoffset="5.7"/></svg><span aria-hidden="true">14:32</span></div><div class="${N}wortel"><div class="${N}balk" role="progressbar" aria-label="Resterende geldigheid" aria-valuemin="0" aria-valuenow="97" aria-valuemax="100" aria-valuetext="Nog 14:32 geldig" style="height:6px"><div class="${N}vul" style="width:97%"></div></div><span class="${N}sr" role="status" aria-live="polite"></span></div></div>`,
    "Een ring met de tijd erin voor een plek met veel ruimte; de ring is versiering, de balk blijft de bediening voor een schermlezer."
  ),
  variant("Verlopen met statuslabel", `<div class="${X}rij">${aftel({ tekst: "Niet meer geldig", pct: 0, toon: `${N}verlopen` })}<span class="${X}status"><span aria-hidden="true">!</span>Verlopen</span></div>`, "Na verlopen een statuslabel met vorm en tekst, niet alleen kleur; de balk is leeg."),
  variant("Gedempt bij verlopen", `<div class="${X}gedempt">${aftel({ tekst: "Niet meer geldig", pct: 0, toon: `${N}verlopen` })}</div>`, "De aftelling wordt gedempt als hij is verlopen, zodat de aandacht naar de knop voor een nieuwe code gaat."),
  variant("Rustig verschijnen", `<div class="${X}in">${aftel({ tekst: "Nog 14:32 geldig", pct: 97 })}</div>`, "De aftelling verschijnt kort door alleen de dekking te veranderen. Uit bij minder beweging."),
];
