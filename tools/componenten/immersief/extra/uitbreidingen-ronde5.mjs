// Uitbreidingen (ronde 5): acht varianten op de additieve props van ronde 5 (Keuzerondjegroep als kaarten, Tabs als
// kaarten en link-tabs, Gegevenslijst met opmaak, Datumveld alleen lezen, Knop als tegel, sleepgebied, Kleurveld met
// standaard en Dialoog als onderblad). Het zijn kleine bouwstenen: de varianten blijven rustig. Alle gegevens zijn
// verzonnen voorbeelden. Klassen: .im-x-uitbreidingen-ronde5-
import { variant } from "../runtime.mjs";

const X = "im-x-uitbreidingen-ronde5-";

export const css = `
.${X}w { width: 100%; max-width: 340px; }
.${X}set { margin: 0; padding: 0; border: 0; display: grid; gap: 8px; }
.${X}set legend { padding: 0; font-weight: 600; font-size: .875rem; }
.${X}kaart { display: flex; gap: 12px; align-items: flex-start; min-height: 44px; padding: 10px 12px; border: 2px solid var(--outline-variant); border-radius: 10px; cursor: pointer; font-size: .9rem; }
.${X}kaart:has(:checked) { border-color: var(--primary); background: var(--surface-low); }
.${X}kaart:has(:focus-visible) { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}kaart small { display: block; color: var(--on-surface-variant); }
.${X}tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.${X}tab { display: block; min-height: 44px; padding: 8px 12px; border: 2px solid var(--outline-variant); border-radius: 10px; background: transparent; color: inherit; font: inherit; text-align: left; text-decoration: none; }
.${X}tab[aria-selected="true"] { border-color: var(--primary); color: var(--primary); }
.${X}tab:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}tab small { display: block; color: var(--on-surface-variant); }
.${X}lijst { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 16px; margin: 0; font-size: .9rem; }
.${X}lijst dt { color: var(--on-surface-variant); }
.${X}lijst dd { margin: 0; min-height: 1.2em; }
.${X}mono { font-variant-numeric: tabular-nums; font-family: ui-monospace, monospace; }
.${X}veld { display: grid; gap: 4px; font-size: .9rem; }
.${X}veld input { min-height: 44px; padding: 0 10px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-low); font: inherit; }
.${X}tegels { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.${X}tegel { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 96px; border: 2px solid var(--outline-variant); border-radius: 10px; background: transparent; color: inherit; font: inherit; font-weight: 600; cursor: pointer; transition: border-color .15s ease; }
.${X}tegel:hover { border-color: var(--primary); }
.${X}tegel:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}tegel.stip { border-style: dashed; }
.${X}sleep { display: grid; justify-items: center; gap: 10px; padding: 18px; border: 2px dashed var(--outline); border-radius: 10px; text-align: center; font-size: .9rem; }
.${X}sleep p { margin: 0; }
.${X}sleep button { min-height: 44px; padding: 0 16px; border: 1px solid var(--outline); border-radius: 8px; background: transparent; color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; }
.${X}kleur { display: flex; align-items: center; gap: 8px; }
.${X}kleur input[type="color"] { inline-size: 44px; block-size: 44px; padding: 2px; border: 1px solid var(--outline-variant); border-radius: 6px; background: transparent; }
.${X}kleur button { min-width: 44px; min-height: 44px; border: 1px solid var(--outline); border-radius: 8px; background: transparent; color: inherit; cursor: pointer; }
.${X}blad { display: grid; gap: 10px; padding: 12px 16px 16px; border: 1px solid var(--outline-variant); border-radius: 16px 16px 0 0; box-shadow: 0 -8px 24px rgb(0 0 0 / .12); }
.${X}blad h4 { margin: 0; }
.${X}greep { justify-self: center; width: 40px; height: 4px; border-radius: 999px; background: var(--outline-variant); }
.${X}blad button { min-height: 44px; border: 1px solid var(--outline); border-radius: 8px; background: transparent; color: inherit; font: inherit; cursor: pointer; }
@media (prefers-reduced-motion: reduce) { .${X}tegel { transition: none; } }
`;

const kaarten = `<div class="${X}w"><fieldset class="${X}set"><legend>Afronding van de btw</legend><label class="${X}kaart"><input type="radio" name="${X}a" checked> <span><strong>Per regel</strong><small>Elke regel wordt apart afgerond.</small></span></label><label class="${X}kaart"><input type="radio" name="${X}a"> <span><strong>Op het totaal</strong><small>Eén afronding per tarief.</small></span></label></fieldset></div>`;
const tabs = `<div class="${X}w ${X}tabs" role="tablist" aria-label="Taken"><button type="button" role="tab" aria-selected="true" class="${X}tab"><strong>Open</strong><small>3 open</small></button><a role="tab" aria-selected="false" tabindex="-1" href="#uitbreidingen-ronde5" class="${X}tab"><strong>Klaar</strong><small>12</small></a></div>`;
const lijst = `<dl class="${X}w ${X}lijst"><dt>IBAN</dt><dd class="${X}mono">NL91 ABNA 0417 1643 00</dd><dt>Status</dt><dd style="color:var(--primary);font-weight:600">Actief</dd><dt>Telefoon</dt><dd><span class="sr-only">niet ingevuld</span></dd><dt>Saldo</dt><dd class="${X}mono">€ 1.250,00</dd></dl>`;

export const varianten = [
  variant("Keuzerondjes als kaarten", kaarten,
    "Elke keuze is een kaart met titel en uitleg; de gekozen kaart krijgt een duidelijke rand en het rondje blijft de toetsenbordbediening."),
  variant("Tabs als kaarten en link-tabs", tabs,
    "Grote tabs met een titel en een status; een tab die een link is, wordt met de pijltjestoetsen alleen gefocust."),
  variant("Gegevenslijst met opmaak", lijst,
    "Waarden in een vaste breedte, in kleur of met tabelcijfers; een lege waarde toont geen streepje maar een tekst voor schermlezers."),
  variant("Datumveld alleen lezen", `<label class="${X}w ${X}veld">Factuurdatum<input value="23-11-2026" readonly></label>`,
    "Alleen lezen zonder kalenderknop; de waarde blijft selecteerbaar en voorleesbaar."),
  variant("Knoppen als tegel", `<div class="${X}w ${X}tegels"><button type="button" class="${X}tegel"><span aria-hidden="true">+</span>Nieuwe factuur</button><button type="button" class="${X}tegel stip"><span aria-hidden="true">⇪</span>Bon uploaden</button></div>`,
    "Het pictogram staat boven de tekst; een gestippelde rand wijst op uploaden. De rand kleurt bij aanwijzen."),
  variant("Bestandskiezer met sleepgebied", `<div class="${X}w ${X}sleep"><p aria-hidden="true">Sleep een bestand hierheen of</p><button type="button">Bestand kiezen</button></div>`,
    "Het gebied om de knop neemt een gesleept bestand aan; de knop blijft de bediening voor toetsenbord en schermlezer."),
  variant("Kleurveld met standaard", `<div class="${X}w ${X}kleur"><input type="color" value="#c0392b" aria-label="Accentkleur: kleur kiezen"><input value="#c0392b" maxlength="7" aria-label="Accentkleur" style="min-height:44px;padding:0 10px;border:1px solid var(--outline);border-radius:8px;font-family:ui-monospace,monospace"><button type="button" aria-label="Accentkleur: standaardkleur herstellen">↺</button></div>`,
    "Een herstelknop zet de standaardkleur terug; de naam van de knop noemt het veld."),
  variant("Onderblad", `<div class="${X}w ${X}blad" role="dialog" aria-modal="true" aria-labelledby="${X}blad-t"><span class="${X}greep" aria-hidden="true"></span><h4 id="${X}blad-t">Administratie kiezen</h4><button type="button">Jansen BV</button><button type="button">Annuleren</button></div>`,
    "Een dialoog die van onderen opkomt over de volle breedte, met een greep; op een telefoon binnen handbereik."),
];
