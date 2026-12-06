// Sectie Geplande AI-taak (bestaand onderdeel zonder eigen sectie): de pagina GeplandeAiTakenPagina met PlanKnop en PlanDialoog
// (apps/web/src/paginas/GeplandeAiTakenPagina.tsx). De toestanden tonen wat de pagina nu doet; de varianten zijn een laag erop.
// Een geplande taak verstuurt niets en boekt niets: zij levert alleen een voorstel (CLAUDE.md §0.6 I5, I6, I7). Geen voorbeeld noemt een bedrag.
// Alle voorbeeldgegevens (taken, klanten, data) zijn verzonnen en alleen bedoeld voor deze catalogus; "vandaag" is woensdag 25-11-2026.
import { variant, staat } from "../runtime.mjs";

const N = "nw-geplande-ai-taak-";
const X = "im-x-geplande-ai-taak-";
let teller = 0;
const uid = (p) => `${p}${++teller}`;

const P = {
  ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  pauze: '<circle cx="12" cy="12" r="10"/><path d="M10 15V9M14 15V9"/>',
  stop: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
  kal: '<path d="M16 14v2.2l1.6 1M16 2v4M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5M3 10h5M8 2v4"/><circle cx="16" cy="16" r="6"/>',
  spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16v4M17 18h4"/>',
  oog: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  drie: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
};
const ic = (k, c = "") => `<svg class="${N}ic ${c}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;

const ST = { actief: ["succes", "ok", "Actief"], gepauzeerd: ["aandacht", "pauze", "Gepauzeerd"], beeindigd: ["neutraal", "stop", "Beëindigd"] };
const status = (s) => {
  const [t, i, l] = ST[s];
  return `<span class="badge badge-${t} ${N}status">${ic(i)}<span>${l}</span></span>`;
};
const knop = (t, soort = "secondary", attr = "") => `<button type="button" class="btn btn-${soort} ${N}knop" ${attr}>${t}</button>`;
const ALLEEN = "Het resultaat is altijd een voorstel. Er wordt niets geboekt of verstuurd.";

const kop = `<div role="row" class="${N}kop"><span role="columnheader">Naam</span><span role="columnheader">Functie</span><span role="columnheader">Schema</span><span role="columnheader">Volgende keer</span><span role="columnheader">Status</span><span role="columnheader" class="${N}kolacties"><span class="${N}sr">Wijzigen</span></span></div>`;

// Een rij zoals de pagina haar opbouwt: naam, functie, schema, volgende keer, status en acties; daaronder de uitkomst of het voorstel.
const taak = (o) => {
  const id = uid(`${N}t`);
  return `<div class="${N}taak" data-gat-groep><div role="row" class="${N}rij" aria-labelledby="${id}">
<div role="cell"><span class="${N}titel" id="${id}">${o.naam}</span>${o.pauze ? `<p class="${N}pauze">${ic("drie")}<span>${o.pauze}</span></p>` : ""}</div>
<div role="cell"><span class="${N}mob">Functie: </span>${o.functie}</div>
<div role="cell" class="${N}schema">${ic("kal")}<span>${o.schema}</span></div>
<div role="cell"><span class="${N}mob">Volgende keer: </span>${o.volgende ?? "—"}</div>
<div role="cell">${status(o.st)}</div>
<div role="cell" class="${N}acties">${o.acties}</div></div>${o.onder ?? ""}</div>`;
};
const kaart = (binnen) => `<div class="${N}kaart ${N}breed ${N}w"><div role="table" aria-label="Geplande AI-taken">${kop}${binnen}</div><p class="${N}voet">${ic("info")}<span>${ALLEEN}</span></p></div>`;

const voorstelNw = `<div class="${N}voorstel" data-gat-blok><div class="${N}vtekst"><p class="${N}vkop">${ic("spark")}<span>Nieuw voorstel van 25-11-2026 08:30</span></p><p>Er staan drie open meldingen; twee vragen om aandacht.</p><ol><li>Btw-aangifte — de aangifte staat nog als concept en is niet verzonden.</li><li>Bankkoppeling — de toestemming loopt binnenkort af.</li></ol></div><div class="${N}vacties">${knop(`${ic("oog")}Gezien`, "secondary", `data-gat="besluit" data-tekst="25-11-2026 08:30: Voorstel klaargezet."`)}${knop(`${ic("x")}Negeren`, "text", `data-gat="besluit" data-tekst="25-11-2026 08:30: Voorstel klaargezet."`)}</div></div><p class="${N}uitkomst" data-gat-uitkomst tabindex="-1" role="status" hidden></p>`;

const ACT_ACTIEF = knop("Wijzigen") + knop("Pauzeren") + knop("Verwijderen", "text");
const ACT_PAUZE = knop("Hervatten") + knop("Verwijderen", "text");
const ACT_EINDE = knop("Wijzigen") + knop("Verwijderen", "text");

// Zesde toestand: de knop Plannen met de dialoog (hier niet-modaal in de figuur; de echte Dialoog is modaal).
const dlg = `${N}dlg`;
const plan = `<div class="${N}w ${N}planwrap" data-gat-plan>
<div class="${N}werkbalk">${knop(`${ic("spark")}Samenvatten`)}<button type="button" class="btn btn-text ${N}knop" data-gat="plan-open" aria-haspopup="dialog" aria-expanded="false" aria-controls="${dlg}">${ic("kal")}Plannen</button><span role="status" class="${N}gepland" data-gat-gepland></span></div>
<div class="${N}dialoog" id="${dlg}" role="dialog" aria-modal="false" aria-labelledby="${dlg}-t" data-gat-dialoog hidden>
<h4 class="${N}dkop" id="${dlg}-t">Taak plannen</h4>
<div class="field"><label class="label" for="${dlg}-naam">Naam</label><input class="input" id="${dlg}-naam" data-gat-f="naam" maxlength="80" value="Meldingen samenvatten"></div>
<div class="${N}twee"><div class="field"><label class="label" for="${dlg}-datum">Eerste keer (datum)</label><input class="input" type="date" id="${dlg}-datum" data-gat-f="datum" value="2026-11-26"></div><div class="field"><label class="label" for="${dlg}-tijd">Tijd</label><input class="input" type="time" id="${dlg}-tijd" data-gat-f="tijd" value="09:00"></div></div>
<div class="field"><label class="label" for="${dlg}-herhaal">Herhalen</label><select class="input" id="${dlg}-herhaal" data-gat-f="herhaal"><option value="niet">Niet herhalen</option><option value="dag">Elke … dagen</option><option value="week" selected>Elke … weken</option><option value="maand">Elke … maanden</option></select></div>
<div class="field" data-gat-elke><label class="label" for="${dlg}-elke">Elke</label><input class="input" type="number" min="1" id="${dlg}-elke" data-gat-f="elke" value="1"></div>
<p class="${N}zin" data-gat-zin>Elke 1 weken, vanaf 26-11-2026 09:00</p>
<p class="${N}info">${ic("info")}<span>${ALLEEN}</span></p>
<div class="${N}dvoet">${knop("Annuleren", "secondary", 'data-gat="plan-annuleer"')}${knop("Plannen", "primary", 'data-gat="plan-ok"')}</div>
</div></div>`;

// ----- Varianten -----
const kk = (naam, s) => `<div class="${X}kk"><span class="${N}titel">${naam}</span>${s}</div>`;
const meta = (i, t) => `<p class="${X}meta">${i ? ic(i) : ""}<span>${t}</span></p>`;

const v1 = `<div class="${X}w ${X}v1" data-gat-v="v1" data-gat-groep><div class="${X}kaartje">${kk("Meldingen elke ochtend", status("actief"))}${meta("kal", "Elke ma, di, wo, do, vr om 08:30")}${meta("", "Volgende keer: 26-11-2026 08:30")}
<section class="${X}blok" data-gat-blok aria-label="Voorstel van AI"><p class="${X}labels"><span class="${X}ai">${ic("spark")}AI-voorstel</span><span class="${X}herk">Lokaal model · gemma3:4b</span></p><p class="${X}kopje">Nieuw voorstel van 25-11-2026 08:30</p><p>Er staan drie open meldingen; twee vragen om aandacht.</p><ol><li>Btw-aangifte — de aangifte staat nog als concept.</li><li>Bankkoppeling — de toestemming loopt binnenkort af.</li></ol><p class="${X}alleen">${ic("info")}<span>Alleen een voorstel: er is niets geboekt of verstuurd.</span></p><div class="${N}vacties">${knop(`${ic("oog")}Gezien`, "secondary", 'data-gat="besluit" data-tekst="25-11-2026 08:30: Voorstel klaargezet."')}${knop(`${ic("x")}Negeren`, "text", 'data-gat="besluit" data-tekst="25-11-2026 08:30: Voorstel klaargezet."')}</div></section>
<p class="${N}uitkomst ${X}uit" data-gat-uitkomst tabindex="-1" role="status" hidden></p></div></div>`;

const inh = (s) => `<span class="${X}inh">${ic(ST[s][1])}<span>${ST[s][2]}</span></span>`;
const seg = (s, l, aan) => `<button type="button" class="btn btn-secondary ${N}knop ${X}segknop" data-gat="zet" data-waarde="${s}" aria-pressed="${aan}">${l}</button>`;
const v2 = `<div class="${X}w ${X}v2" data-gat-v="v2" data-st="actief"><div class="${X}kaartje">
${kk("Debiteuren wekelijks", `<span class="badge ${X}badge" role="status" data-gat-badge>${inh("actief")}</span>`)}
${meta("kal", "Elke 2 weken, vanaf 02-11-2026 09:00")}
<p class="${X}meta"><span>Volgende keer:&nbsp;</span><span class="${X}vk" data-gat-volgende><span class="${X}inh">30-11-2026 09:00</span></span></p>
<div class="${X}extra"><div class="${X}extrain"><p class="${N}pauze">${ic("drie")}<span>Door u gepauzeerd.</span></p></div></div>
<div role="group" aria-label="Status tonen (alleen in de catalogus)" class="${X}seg">${seg("actief", "Actief", true)}${seg("gepauzeerd", "Gepauzeerd", false)}${seg("beeindigd", "Beëindigd", false)}</div>
<template data-gat-sjabloon="actief">${inh("actief")}</template><template data-gat-sjabloon="gepauzeerd">${inh("gepauzeerd")}</template><template data-gat-sjabloon="beeindigd">${inh("beeindigd")}</template>
</div></div>`;

const item = (o) => {
  const id = uid(`${X}p`);
  return `<div class="${X}item"><h4 class="${X}h"><button type="button" class="${X}kopknop" aria-expanded="${o.open}" aria-controls="${id}" data-gat="uit"><span class="${X}tk"><span class="${N}titel">${o.naam}</span><span class="${X}sub">Volgende keer: ${o.volgende}</span></span>${status(o.st)}${ic("chev", `${X}chev`)}</button></h4>
<div class="${X}paneel" id="${id}" data-open="${o.open}"${o.open ? "" : " inert"}><div class="${X}in"><dl class="${X}dl"><dt>Functie</dt><dd>${o.functie}</dd><dt>Schema</dt><dd>${o.schema}</dd><dt>Laatste keer</dt><dd>${o.laatste}</dd></dl><div class="${N}acties">${o.acties}</div></div></div></div>`;
};
const v3 = `<div class="${X}w ${X}v3">${item({ naam: "Meldingen elke ochtend", volgende: "26-11-2026 08:30", st: "actief", open: true, functie: "Meldingen samenvatten", schema: "Elke ma, di, wo, do, vr om 08:30", laatste: "25-11-2026 08:30: Voorstel klaargezet.", acties: ACT_ACTIEF })}${item({ naam: "Debiteuren wekelijks", volgende: "30-11-2026 09:00", st: "gepauzeerd", open: false, functie: "Debiteurenouderdom duiden", schema: "Elke 2 weken, vanaf 02-11-2026 09:00", laatste: "16-11-2026 09:00: Voorstel klaargezet.", acties: ACT_PAUZE })}</div>`;

const komt = [["do 26-11-2026", "Volgende"], ["vr 27-11-2026", ""], ["ma 30-11-2026", ""], ["di 01-12-2026", ""], ["wo 02-12-2026", ""]];
const kid = uid(`${X}k`);
const v4 = `<div class="${X}w ${X}v4"><div class="${X}kaartje">${kk("Meldingen elke ochtend", status("actief"))}${meta("kal", "Elke ma, di, wo, do, vr om 08:30")}<h5 class="${X}h5" id="${kid}">Komende keren</h5><ol class="${X}tijd" aria-labelledby="${kid}">${komt.map(([d, t], i) => `<li style="--i:${i}"${i === 0 ? ` class="${X}eerste"` : ""}><span class="${X}dot" aria-hidden="true"></span><span class="${X}dag">${d}</span><span class="${X}uur">08:30</span>${t ? `<span class="${X}tag">${t}</span>` : ""}</li>`).join("")}</ol><p class="${X}alleen">${ic("info")}<span>Elke keer levert alleen een voorstel.</span></p></div></div>`;

const v5 = `<div class="${X}w ${X}v5" data-gat-v="v5"><div class="${X}kaartje">${kk("Meldingen tussendoor", status("actief"))}${meta("kal", "Elke 4 uur, vanaf 08:00")}
<p class="${X}uren"><span data-gat-laatste>Laatste keer 12:00</span><span data-gat-volgend>Volgende keer 16:00</span></p>
<div class="${X}balk" role="progressbar" aria-label="Tijd tot de volgende keer" aria-valuemin="0" aria-valuemax="240" aria-valuenow="150" aria-valuetext="Nog 1 uur 30 minuten tot 16:00" data-gat-balk><span class="${X}vul" style="--w:.625"></span><i aria-hidden="true" style="--t:25%"></i><i aria-hidden="true" style="--t:50%"></i><i aria-hidden="true" style="--t:75%"></i></div>
<p class="${X}nog" data-gat-nog>Nog 1 uur 30 minuten tot 16:00</p>
${knop("30 minuten verder (catalogus)", "secondary", 'data-gat="tijd"')}</div></div>`;

const v6 = `<div class="${X}w ${X}v6" data-gat-v="v6" data-fase="rust"><div class="${X}kaartje">${kk("Debiteuren wekelijks", status("actief"))}${meta("kal", "Elke 2 weken, vanaf 02-11-2026 09:00")}
<div class="${X}uitslag" data-gat-uitslag aria-busy="false">
<p class="${N}uitkomst" data-blok="rust">16-11-2026 09:00: Voorstel klaargezet.</p>
<div class="${X}skel" data-blok="bezig" hidden><p class="${X}skelkop"><span class="${X}ring" aria-hidden="true"></span>AI bereidt het voorstel voor…</p><span class="${X}sk" style="--b:92%"></span><span class="${X}sk" style="--b:78%"></span><span class="${X}sk" style="--b:60%"></span></div>
<div class="${X}klaar" data-blok="klaar" hidden><p class="${N}vkop">${ic("spark")}<span>Nieuw voorstel van 25-11-2026 10:00</span></p><p>Twee klanten betalen steeds na de vervaldatum.</p><ol><li>Papierhuis De Vries — betaalt gemiddeld ruim na de vervaldatum.</li><li>Studio Noorderlicht — twee facturen staan al langer open.</li></ol></div></div>
<p class="${N}sr" role="status" data-gat-melding></p>
<button type="button" class="btn btn-secondary ${N}knop" data-gat="run" aria-describedby="${X}run-hulp"><span class="${X}t-rust">Run simuleren</span><span class="${X}t-bezig">Bezig…</span></button>
<p class="${X}hulp" id="${X}run-hulp">Alleen in de catalogus: in het product start de planner elke run zelf.</p></div></div>`;

const dagen = [["1", "ma"], ["2", "di"], ["3", "wo"], ["4", "do"], ["5", "vr"], ["6", "za"], ["0", "zo"]];
const v7id = uid(`${X}f`);
const v7 = `<div class="${X}w ${X}v7" data-gat-v="v7"><div class="${X}kaartje">
<fieldset class="${X}fs"><legend class="label">Op weekdagen</legend><div class="${X}dagen">${dagen.map(([n, l]) => `<button type="button" class="${X}dag7" data-gat="dag" data-dag="${n}" aria-pressed="${n === "1" || n === "4"}">${l}</button>`).join("")}</div></fieldset>
<div class="field"><label class="label" for="${v7id}">Tijd</label><input class="input" type="time" id="${v7id}" value="08:30" data-gat-tijd></div>
<p class="${X}zin" data-gat-zin aria-live="polite">Elke ma, do om 08:30</p>
<div><p class="${X}h5" id="${v7id}-k">Eerstvolgende keren (vandaag is wo 25-11-2026)</p><ol class="${X}komt" aria-labelledby="${v7id}-k" data-gat-komt></ol></div>
<p class="${N}info">${ic("info")}<span>${ALLEEN}</span></p>
<div class="${N}dvoet">${knop("Plannen", "primary", "data-gat-plannen")}</div></div></div>`;

const wrij = (naam, schema) => {
  const id = uid(`${X}w`);
  return `<div class="${X}wr" data-gat-rij><div class="${X}wbin"><div class="${X}wnormaal"><div class="${X}wtk"><span class="${N}titel" id="${id}">${naam}</span><span class="${X}sub">${schema}</span></div>${knop(`Verwijderen<span class="${N}sr"> ${naam}</span>`, "text", 'data-gat="wis-vraag"')}</div>
<div class="${X}wvraag" role="group" aria-labelledby="${id}-v" data-gat-vraag hidden><p id="${id}-v" class="${X}wtekst">Wilt u de geplande taak ${naam} verwijderen? Eerdere voorstellen verdwijnen ook.</p><div class="${N}acties">${knop("Verwijderen", "secondary", `data-gat="wis-ja" data-naam="${naam}"`).replace("btn-secondary", `btn-secondary ${X}gevaar`)}${knop("Annuleren", "secondary", 'data-gat="wis-nee"')}</div></div></div></div>`;
};
const v8 = `<div class="${X}w ${X}v8"><div class="${X}kaartje"><div class="${X}lijst">${wrij("Meldingen elke ochtend", "Elke ma, di, wo, do, vr om 08:30")}${wrij("Debiteuren wekelijks", "Elke 2 weken, vanaf 02-11-2026 09:00")}${wrij("Kasstroom vierwekelijks", "Elke 4 weken, vanaf 05-10-2026 07:00")}</div><p class="${N}uitkomst" role="status" tabindex="-1" data-gat-melding></p></div></div>`;

export const css = `
.${N}w [hidden], .${X}w [hidden] { display: none !important; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.${N}ic { flex: none; width: 16px; height: 16px; }
.${N}titel { font-weight: 600; overflow-wrap: break-word; }
.${N}knop { min-width: 44px; padding: 0 10px; font-size: .86rem; }
.state:has(.${N}breed) { grid-column: 1 / -1; }
.${N}kaart { container-type: inline-size; min-width: 0; max-width: 100%; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); overflow: hidden; }
.${N}kop { display: none; }
.${N}taak { min-width: 0; padding: 12px 14px; border-bottom: 1px solid var(--outline-variant); }
.${N}rij { display: grid; gap: 8px; min-width: 0; }
.${N}rij > div { min-width: 0; overflow-wrap: break-word; }
.${N}mob { font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); }
.${N}schema { display: flex; align-items: flex-start; gap: 6px; }
.${N}schema .${N}ic { margin-top: 3px; }
.${N}acties { display: flex; flex-wrap: wrap; gap: 8px; }
.${N}status { max-width: 100%; }
.${N}status .${N}ic { width: 14px; height: 14px; }
.${N}pauze { display: flex; align-items: flex-start; gap: 6px; margin: 6px 0 0; padding: 6px 8px; border: 1px solid var(--aandacht-rand); border-radius: 6px; background: var(--aandacht-vlak); color: var(--aandacht-tekst); font-size: .84rem; }
.${N}pauze .${N}ic { margin-top: 2px; }
.${N}uitkomst { margin: 10px 0 0; font-size: .85rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}uitkomst:empty { display: none; }
.${N}voorstel { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 12px; margin-top: 12px; padding: 12px; border-left: 4px solid var(--primary); border-radius: 6px; background: var(--surface-low); }
.${N}vtekst { flex: 1 1 14rem; min-width: 0; }
.${N}vtekst p, .${X}klaar p { margin: 0 0 4px; }
.${N}vtekst ol, .${X}klaar ol, .${X}blok ol { margin: 4px 0 0; padding-left: 20px; }
.${N}vkop { display: flex; align-items: center; gap: 8px; font-weight: 600; }
.${N}vacties { display: flex; flex-wrap: wrap; gap: 8px; }
.${N}voet { display: flex; align-items: flex-start; gap: 8px; margin: 0; padding: 10px 14px; border-top: 1px solid var(--outline-variant); font-size: .82rem; color: var(--on-surface-variant); }
.${N}voet .${N}ic, .${N}info .${N}ic { margin-top: 2px; }
.${N}info { display: flex; align-items: flex-start; gap: 8px; margin: 0; padding: 8px 10px; border: 1px solid var(--info-rand); border-radius: 6px; background: var(--info-vlak); color: var(--info-tekst); font-size: .84rem; }
@container (min-width: 860px) {
  .${N}kop, .${N}rij { grid-template-columns: minmax(6.75rem, 1.1fr) minmax(9.75rem, 1.4fr) minmax(5.25rem, 1.2fr) minmax(5.5rem, 1fr) minmax(6rem, 1fr) 17rem; gap: 6px; align-items: center; font-size: .92rem; }
  .${N}kop { display: grid; padding: 10px 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-low); font-size: .72rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; }
  .${N}mob { display: none; }
  .${N}acties { justify-content: flex-end; gap: 2px; }
  .${N}acties .${N}knop { padding: 0 8px; font-size: .82rem; }
}
/* Zesde toestand: Plannen met dialoog */
.${N}planwrap { display: grid; gap: 12px; min-width: 0; }
.${N}werkbalk { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.${N}gepland { font-size: .85rem; color: var(--succes-tekst); }
.${N}dialoog { display: grid; gap: 12px; max-width: 30rem; min-width: 0; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); }
.${N}dkop { margin: 0; font-size: 1.05rem; }
.${N}twee { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(11rem, 100%), 1fr)); gap: 12px; }
.${N}zin { margin: 0; font-size: .88rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}dvoet { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
.${N}dvoet .btn:disabled { cursor: not-allowed; }

/* ===== Varianten ===== */
.${X}w { width: 100%; max-width: 26rem; min-width: 0; }
.${X}kaartje { display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 12px 14px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${X}kk { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; }
.${X}meta { display: flex; align-items: flex-start; gap: 6px; margin: 0; font-size: .88rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${X}meta .${N}ic { margin-top: 3px; }
.${X}sub { display: block; font-weight: 400; font-size: .82rem; color: var(--on-surface-variant); }
.${X}alleen { display: flex; align-items: flex-start; gap: 6px; margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${X}alleen .${N}ic { margin-top: 2px; }
.${X}h5 { margin: 4px 0 0; font-size: .78rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--primary); }
@keyframes im-x-geplande-ai-taak-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

/* 1. Voorstel dat zich aandient (familie ai-voorstel) */
.${X}blok { margin-top: 6px; padding: 12px; border: 1.5px dashed var(--secondary); border-radius: 8px; background: var(--info-vlak); animation: im-x-geplande-ai-taak-in .3s cubic-bezier(.2, .8, .2, 1) both; }
.${X}blok p { margin: 0 0 4px; }
.${X}labels { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; }
.${X}ai { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--surface-lowest); color: var(--info-tekst); font-size: .74rem; font-weight: 700; }
.${X}herk { font-size: .76rem; color: var(--on-surface-variant); }
.${X}kopje { font-weight: 600; }
.${X}uit { margin-top: 6px; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 6px; animation: im-x-geplande-ai-taak-in .2s cubic-bezier(.2, .8, .2, 1) both; }
.${X}blok .${N}vacties { margin-top: 8px; }

/* 2. Status die overvloeit (familie toestand) */
.${X}badge { position: relative; min-width: 8rem; transition: background-color .22s, color .22s, border-color .22s; }
.${X}v2[data-st="actief"] .${X}badge { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.${X}v2[data-st="gepauzeerd"] .${X}badge { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${X}v2[data-st="beeindigd"] .${X}badge { color: var(--on-surface-variant); background: var(--surface-low); border-color: var(--outline-variant); }
.${X}inh { display: inline-flex; align-items: center; gap: 4px; }
.${X}inh.${X}nieuw { animation: im-x-geplande-ai-taak-nieuw .22s cubic-bezier(.2, .8, .2, 1) both; }
.${X}oud { position: absolute; inset: 2px 8px; display: inline-flex; align-items: center; gap: 4px; pointer-events: none; animation: im-x-geplande-ai-taak-oud .2s ease-out both; }
.${X}meta:has(.${X}vk) { display: block; }
.${X}vk { position: relative; display: inline-block; }
.${X}vk .${X}oud { inset: 0; }
@keyframes im-x-geplande-ai-taak-nieuw { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }
@keyframes im-x-geplande-ai-taak-oud { from { opacity: 1; } to { opacity: 0; transform: translateY(-3px); } }
.${X}extra { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .25s cubic-bezier(.2, .8, .2, 1), opacity .2s, visibility 0s .25s; }
.${X}extrain { min-height: 0; overflow: hidden; }
.${X}v2[data-st="gepauzeerd"] .${X}extra { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition: grid-template-rows .25s cubic-bezier(.2, .8, .2, 1), opacity .2s, visibility 0s; }
.${X}seg { display: flex; flex-wrap: wrap; gap: 8px; }
.${X}segknop[aria-pressed="true"] { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }

/* 3. Taak die uitklapt (familie uitklappen) */
.${X}v3 { display: grid; gap: 8px; }
.${X}item { border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${X}h { margin: 0; font-size: inherit; }
.${X}kopknop { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 56px; padding: 10px 12px; border: 0; border-radius: 8px; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.${X}kopknop:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${X}tk { flex: 1 1 auto; min-width: 0; }
.${X}chev { width: 18px; height: 18px; transition: transform .25s cubic-bezier(.2, .8, .2, 1); }
.${X}kopknop[aria-expanded="true"] .${X}chev { transform: rotate(180deg); }
.${X}paneel { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .25s cubic-bezier(.2, .8, .2, 1), opacity .2s, visibility 0s .25s; }
.${X}paneel[data-open="true"] { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition: grid-template-rows .25s cubic-bezier(.2, .8, .2, 1), opacity .2s, visibility 0s; }
.${X}in { min-height: 0; overflow: hidden; padding: 0 12px; }
.${X}paneel[data-open="true"] .${X}in { padding-bottom: 12px; }
.${X}dl { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 4px 12px; margin: 0 0 10px; font-size: .88rem; }
.${X}dl dt { color: var(--on-surface-variant); font-weight: 600; }
.${X}dl dd { margin: 0; overflow-wrap: break-word; }

/* 4. Komende keren op een lijn (familie inhoud-verschijnt) */
.${X}tijd { margin: 4px 0 0; padding: 0; list-style: none; }
.${X}tijd li { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 2px 10px; min-height: 40px; padding: 6px 0 6px 26px; animation: im-x-geplande-ai-taak-in .3s cubic-bezier(.2, .8, .2, 1) both; animation-delay: calc(var(--i, 0) * 70ms); }
.${X}tijd li::before { content: ""; position: absolute; left: 6px; top: 0; bottom: 0; width: 2px; background: var(--outline-variant); }
.${X}tijd li:first-child::before { top: 50%; }
.${X}tijd li:last-child::before { bottom: 50%; }
.${X}dot { position: absolute; left: 1px; top: 50%; width: 12px; height: 12px; margin-top: -6px; border: 2px solid var(--secondary); border-radius: 50%; background: var(--surface-lowest); }
.${X}eerste .${X}dot { background: var(--secondary); }
.${X}dag { font-weight: 600; }
.${X}uur { color: var(--on-surface-variant); }
.${X}tag { padding: 1px 8px; border: 1px solid var(--info-rand); border-radius: 6px; background: var(--info-vlak); color: var(--info-tekst); font-size: .72rem; font-weight: 600; }

/* 5. Tijd tot de volgende keer (familie vulling) */
.${X}uren { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; margin: 0; font-size: .82rem; color: var(--on-surface-variant); }
.${X}balk { position: relative; height: 10px; overflow: hidden; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--info-vlak); }
.${X}vul { position: absolute; inset: 0; border-radius: 999px; background: var(--secondary); transform-origin: left; transform: scaleX(var(--w)); transition: transform .25s cubic-bezier(.2, .8, .2, 1); animation: im-x-geplande-ai-taak-vul .6s cubic-bezier(.2, .8, .2, 1) backwards; }
.${X}balk i { position: absolute; top: 0; bottom: 0; left: var(--t); width: 1px; background: var(--surface-lowest); opacity: .7; }
@keyframes im-x-geplande-ai-taak-vul { from { transform: scaleX(0); } }
.${X}nog { margin: 0; font-weight: 600; }

/* 6. Run die bezig is (familie bezig) */
.${X}uitslag { min-height: 6.5rem; }
.${X}uitslag .${N}uitkomst { margin: 0; }
.${X}skel { display: grid; gap: 8px; }
.${X}skelkop { display: flex; align-items: center; gap: 8px; margin: 0; font-weight: 600; }
.${X}ring { flex: none; width: 14px; height: 14px; border: 2px solid var(--info-rand); border-top-color: var(--secondary); border-radius: 50%; animation: im-x-geplande-ai-taak-draai .8s linear infinite; }
.${X}sk { display: block; height: 12px; width: var(--b); max-width: 100%; border-radius: 6px; background: var(--outline-variant); animation: im-x-geplande-ai-taak-puls 1s ease-in-out infinite alternate; }
.${X}klaar { padding: 10px 12px; border: 1px dashed var(--secondary); border-radius: 8px; background: var(--info-vlak); animation: im-x-geplande-ai-taak-in .3s cubic-bezier(.2, .8, .2, 1) both; }
.${X}klaar ol { margin: 4px 0 0; }
.${X}t-bezig { display: none; }
.${X}v6[data-fase="bezig"] .${X}t-rust { display: none; }
.${X}v6[data-fase="bezig"] .${X}t-bezig { display: inline; }
.${X}v6 [aria-disabled="true"] { cursor: progress; opacity: .7; }
.${X}hulp { margin: 0; font-size: .78rem; color: var(--on-surface-variant); }
@keyframes im-x-geplande-ai-taak-draai { to { transform: rotate(360deg); } }
@keyframes im-x-geplande-ai-taak-puls { from { opacity: .45; } to { opacity: 1; } }

/* 7. Schema in gewone taal (familie invoerhulp) */
.${X}fs { margin: 0; padding: 0; border: 0; min-width: 0; }
.${X}fs legend { padding: 0; margin-bottom: 4px; }
.${X}dagen { display: flex; flex-wrap: wrap; gap: 6px; }
.${X}dag7 { min-width: 44px; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-weight: 600; cursor: pointer; transition: background-color .15s, color .15s; }
.${X}dag7[aria-pressed="true"] { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }
.${X}zin { margin: 0; padding: 8px 10px; border: 1px solid var(--info-rand); border-radius: 6px; background: var(--info-vlak); color: var(--info-tekst); font-weight: 600; overflow-wrap: break-word; }
.${X}komt { margin: 4px 0 0; padding-left: 20px; font-size: .9rem; }
.${X}komt li { margin: 2px 0; }
.${X}h5 + .${X}komt, p.${X}h5 { margin-top: 0; }

/* 8. Verwijderen met bevestiging (familie zware-handeling) */
.${X}lijst { display: grid; }
.${X}wr { display: grid; grid-template-rows: 1fr; border-bottom: 1px solid var(--outline-variant); transition: grid-template-rows .25s cubic-bezier(.2, .8, .2, 1), opacity .2s; }
.${X}wr:last-child { border-bottom: 0; }
.${X}wbin { min-height: 0; overflow: hidden; }
.${X}wr[data-weg="ja"] { grid-template-rows: 0fr; opacity: 0; border-bottom-color: transparent; }
.${X}wnormaal { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 10px; padding: 6px 0; }
.${X}wtk { flex: 1 1 10rem; min-width: 0; }
.${X}wvraag { display: grid; gap: 8px; margin: 8px 0; padding: 10px 12px; border: 1px solid var(--kritiek-rand); border-radius: 8px; background: var(--kritiek-vlak); animation: im-x-geplande-ai-taak-in .2s cubic-bezier(.2, .8, .2, 1) both; }
.${X}wtekst { margin: 0; color: var(--kritiek-tekst); font-weight: 600; overflow-wrap: break-word; }
.${X}gevaar { color: var(--kritiek-tekst); border-color: var(--kritiek-rand); background: var(--surface-lowest); }
.${X}v8 .${N}uitkomst { margin-top: 4px; }
@media (prefers-reduced-motion: reduce) { .${X}w *, .${X}w *::before, .${X}w *::after { animation: none !important; transition: none !important; } }
`;

// Het script staat als functie in de module en wordt als tekst ingevoegd (dan hoeven er geen tekens te worden ontsnapt).
function gat() {
  const N = "nw-geplande-ai-taak-";
  const X = "im-x-geplande-ai-taak-";
  const $ = (el, s) => el.querySelector(s);
  const p2 = (n) => String(n).padStart(2, "0");

  // Voorstel beoordelen (toestand 4 en variant 1): het blok maakt plaats voor de uitkomstregel; er wordt niets geboekt.
  function besluit(k) {
    const groep = k.closest("[data-gat-groep]");
    const blok = groep && $(groep, "[data-gat-blok]");
    const uit = groep && $(groep, "[data-gat-uitkomst]");
    if (!blok || !uit) return;
    blok.hidden = true;
    uit.textContent = k.dataset.tekst || "";
    uit.hidden = false;
    uit.focus();
  }

  // Zesde toestand: de dialoog bij de knop Plannen.
  function planZin(d) {
    const g = (s) => $(d, s);
    g('[data-gat="plan-ok"]').disabled = g('[data-gat-f="naam"]').value.trim() === "";
    const [j, m, dd] = g('[data-gat-f="datum"]').value.split("-");
    const dat = dd ? dd + "-" + m + "-" + j : "…";
    const tijd = g('[data-gat-f="tijd"]').value || "…";
    const h = g('[data-gat-f="herhaal"]').value;
    $(d, "[data-gat-elke]").hidden = h === "niet";
    const n = Math.max(1, Number(g('[data-gat-f="elke"]').value) || 1);
    const eenh = { dag: "dagen", week: "weken", maand: "maanden" }[h];
    g("[data-gat-zin]").textContent = h === "niet" ? "Eenmalig op " + dat + " om " + tijd : "Elke " + n + " " + eenh + ", vanaf " + dat + " " + tijd;
  }
  function planOpen(k, open) {
    const wrap = k.closest("[data-gat-plan]");
    const d = $(wrap, "[data-gat-dialoog]");
    const opener = $(wrap, '[data-gat="plan-open"]');
    d.hidden = !open;
    opener.setAttribute("aria-expanded", String(open));
    if (open) {
      $(wrap, "[data-gat-gepland]").textContent = "";
      planZin(d);
      $(d, "input").focus();
    } else opener.focus();
  }
  function planOk(k) {
    const wrap = k.closest("[data-gat-plan]");
    if (k.disabled) return;
    planOpen(k, false);
    $(wrap, "[data-gat-gepland]").textContent = "De taak is gepland.";
  }

  // Variant 2: de status vloeit op dezelfde plek over in kleur, pictogram en tekst.
  const VOLGENDE = { actief: "30-11-2026 09:00", gepauzeerd: "30-11-2026 09:00", beeindigd: "—" };
  function wissel(el, kinderen) {
    const inh = $(el, "." + X + "inh");
    const oud = inh.cloneNode(true);
    oud.className = X + "oud";
    oud.setAttribute("aria-hidden", "true");
    el.appendChild(oud);
    inh.replaceChildren(...kinderen);
    inh.classList.remove(X + "nieuw");
    void inh.offsetWidth;
    inh.classList.add(X + "nieuw");
    setTimeout(() => oud.remove(), 240);
  }
  function zet(k, stil) {
    const w = k.closest("[data-gat-v]");
    const s = k.dataset.waarde;
    if (w.dataset.st === s) return;
    w.dataset.st = s;
    w.querySelectorAll('[data-gat="zet"]').forEach((b) => b.setAttribute("aria-pressed", String(b === k)));
    const tpl = $(w, '[data-gat-sjabloon="' + s + '"]');
    const badge = $(w, "[data-gat-badge]");
    const vk = $(w, "[data-gat-volgende]");
    if (stil) {
      badge.replaceChildren(tpl.content.cloneNode(true));
      vk.replaceChildren(Object.assign(document.createElement("span"), { className: X + "inh", textContent: VOLGENDE[s] }));
      return;
    }
    wissel(badge, [...tpl.content.firstElementChild.childNodes].map((n) => n.cloneNode(true)));
    wissel(vk, [document.createTextNode(VOLGENDE[s])]);
  }

  // Variant 3: uitklappen.
  function uitklap(k) {
    const open = k.getAttribute("aria-expanded") !== "true";
    k.setAttribute("aria-expanded", String(open));
    const p = document.getElementById(k.getAttribute("aria-controls"));
    p.dataset.open = String(open);
    p.inert = !open;
  }

  // Variant 5: de tijd tot de volgende keer (het voorbeeld loopt per stap van 30 minuten).
  const uur = (u) => p2(((u % 24) + 24) % 24) + ":00";
  function tijdTekst(m) {
    const rest = 240 - m;
    if (rest <= 0) return "De run start nu.";
    const u = Math.floor(rest / 60);
    const mi = rest % 60;
    return "Nog " + (u ? u + " uur" : "") + (u && mi ? " " : "") + (mi ? mi + " minuten" : "");
  }
  function tijdToon(w, base, m) {
    w.dataset.base = String(base);
    w.dataset.min = String(m);
    const nog = tijdTekst(m) + (m < 240 ? " tot " + uur(base + 4) : "");
    $(w, "[data-gat-laatste]").textContent = "Laatste keer " + uur(base);
    $(w, "[data-gat-volgend]").textContent = "Volgende keer " + uur(base + 4);
    const b = $(w, "[data-gat-balk]");
    b.setAttribute("aria-valuenow", String(m));
    b.setAttribute("aria-valuetext", nog);
    $(w, ".im-x-geplande-ai-taak-vul").style.setProperty("--w", String(m / 240));
    $(w, "[data-gat-nog]").textContent = nog;
  }
  function tijdVerder(k) {
    const w = k.closest("[data-gat-v]");
    let base = Number(w.dataset.base || 12);
    let m = Number(w.dataset.min || 150) + 30;
    if (m > 240) {
      base += 4;
      m = 0;
    }
    tijdToon(w, base, m);
  }

  // Variant 6: een run die bezig is en daarna een voorstel oplevert (alleen een demonstratie in de catalogus).
  function fase(w, f) {
    w.dataset.fase = f;
    w.querySelectorAll("[data-blok]").forEach((b) => (b.hidden = b.dataset.blok !== f));
    $(w, "[data-gat-uitslag]").setAttribute("aria-busy", String(f === "bezig"));
    const knop = $(w, '[data-gat="run"]');
    knop.setAttribute("aria-disabled", String(f === "bezig"));
    $(w, "[data-gat-melding]").textContent = f === "bezig" ? "AI bereidt het voorstel voor…" : f === "klaar" ? "Nieuw voorstel klaar." : "";
  }
  function run(k) {
    const w = k.closest("[data-gat-v]");
    if (w.dataset.fase === "bezig") return;
    fase(w, "bezig");
    clearTimeout(w._t);
    w._t = setTimeout(() => {
      if (w.dataset.fase === "bezig") fase(w, "klaar");
    }, 1800);
  }

  // Variant 7: het schema in gewone taal en de eerstvolgende keren, live bij elke invoer.
  const DAG = ["zo", "ma", "di", "wo", "do", "vr", "za"];
  function bereken(w) {
    const gekozen = new Set([...w.querySelectorAll('[data-gat="dag"][aria-pressed="true"]')].map((b) => Number(b.dataset.dag)));
    const tijd = $(w, "[data-gat-tijd]").value;
    const zin = $(w, "[data-gat-zin]");
    const lijst = $(w, "[data-gat-komt]");
    const ok = gekozen.size > 0 && tijd !== "";
    $(w, "[data-gat-plannen]").disabled = !ok;
    lijst.replaceChildren();
    if (!ok) {
      zin.textContent = gekozen.size === 0 ? "Kies minstens één weekdag." : "Vul een tijd in.";
      return;
    }
    zin.textContent = "Elke " + [1, 2, 3, 4, 5, 6, 0].filter((n) => gekozen.has(n)).map((n) => DAG[n]).join(", ") + " om " + tijd;
    const [u, mi] = tijd.split(":").map(Number);
    const nu = new Date(2026, 10, 25, 10, 0);
    for (let i = 0; i < 60 && lijst.children.length < 3; i++) {
      const d = new Date(2026, 10, 25 + i, u, mi);
      if (d > nu && gekozen.has(d.getDay())) {
        const li = document.createElement("li");
        li.textContent = DAG[d.getDay()] + " " + p2(d.getDate()) + "-" + p2(d.getMonth() + 1) + "-" + d.getFullYear() + " om " + tijd;
        lijst.appendChild(li);
      }
    }
  }

  // Variant 8: verwijderen vraagt eerst om bevestiging, met de tekst van het product.
  function wisVraag(k) {
    const r = k.closest("[data-gat-rij]");
    $(r, ".im-x-geplande-ai-taak-wnormaal").hidden = true;
    $(r, "[data-gat-vraag]").hidden = false;
    $(r, '[data-gat="wis-nee"]').focus();
  }
  function wisNee(k) {
    const r = k.closest("[data-gat-rij]");
    $(r, "[data-gat-vraag]").hidden = true;
    $(r, ".im-x-geplande-ai-taak-wnormaal").hidden = false;
    $(r, '[data-gat="wis-vraag"]').focus();
  }
  function wisJa(k) {
    const r = k.closest("[data-gat-rij]");
    const w = r.closest(".im-x-geplande-ai-taak-v8");
    r.dataset.weg = "ja";
    const m = $(w, "[data-gat-melding]");
    m.textContent = k.dataset.naam + " is verwijderd.";
    m.focus();
    setTimeout(() => (r.hidden = true), 260);
  }

  const ACTIES = { besluit, "plan-open": (k) => planOpen(k, true), "plan-annuleer": (k) => planOpen(k, false), "plan-ok": planOk, zet: (k) => zet(k, false), uit: uitklap, tijd: tijdVerder, run, dag: (k) => {
    k.setAttribute("aria-pressed", String(k.getAttribute("aria-pressed") !== "true"));
    bereken(k.closest("[data-gat-v]"));
  }, "wis-vraag": wisVraag, "wis-nee": wisNee, "wis-ja": wisJa };
  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-gat]");
    if (k && ACTIES[k.dataset.gat]) ACTIES[k.dataset.gat](k);
  });
  document.addEventListener("input", (e) => {
    const d = e.target.closest("[data-gat-dialoog]");
    if (d) planZin(d);
    const v = e.target.closest('[data-gat-v="v7"]');
    if (v) bereken(v);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const d = e.target.closest && e.target.closest("[data-gat-dialoog]");
    if (d) planOpen(d, false);
    const r = e.target.closest && e.target.closest("[data-gat-rij]");
    if (r && !$(r, "[data-gat-vraag]").hidden) wisNee($(r, '[data-gat="wis-nee"]'));
  });

  // Beginstand en opnieuw afspelen.
  document.querySelectorAll('[data-gat-v="v7"]').forEach(bereken);
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target.closest(".im-state") || e.target;
    f.querySelectorAll("[data-gat-v]").forEach((w) => {
      const v = w.dataset.gatV;
      if (v === "v1") {
        $(w, "[data-gat-blok]").hidden = false;
        $(w, "[data-gat-uitkomst]").hidden = true;
      } else if (v === "v2") {
        zet($(w, '[data-waarde="actief"]'), true);
      } else if (v === "v5") tijdToon(w, 12, 150);
      else if (v === "v6") {
        clearTimeout(w._t);
        fase(w, "rust");
      }
    });
    f.querySelectorAll("[data-gat-rij]").forEach((r) => {
      r.hidden = false;
      delete r.dataset.weg;
      $(r, "[data-gat-vraag]").hidden = true;
      $(r, ".im-x-geplande-ai-taak-wnormaal").hidden = false;
    });
    f.querySelectorAll(".im-x-geplande-ai-taak-v8 [data-gat-melding]").forEach((m) => (m.textContent = ""));
  });
}
export const js = "(" + gat.toString() + ")();";

export const sectie = {
  titel: "Geplande AI-taak",
  doel: "Een AI-taak die op een schema draait: functie, schema in gewone taal, volgende uitvoering, status (actief, gepauzeerd of beëindigd, met pictogram en tekst) en het laatste voorstel (bij meldingen met het waarom, bij klanten met de reden), met de knop *Plannen* op de schermen waar dat kan. Een geplande taak verstuurt niets en boekt niets: zij levert alleen een voorstel dat een mens als *Gezien* of *Negeren* beoordeelt (I5, I6, I7). Bestaand: de pagina `GeplandeAiTakenPagina` (558 regels) in apps/web/src/paginas/GeplandeAiTakenPagina.tsx met `PlanKnop` en `PlanDialoog`. Vijf bestanden gebruiken het patroon: de pagina zelf en vier schermen die `PlanKnop` tonen (apps/web/src/paginas/MeldingenPagina.tsx, BtwAangiftePagina.tsx, DebiteurenPagina.tsx en RapportWidgetAi.tsx). Er is nog geen component in packages/ui: de taakrij, de status en het voorstelblok zijn losse markup in de pagina.",
  kandidaat: false,
  bronbestand: "apps/web/src/paginas/GeplandeAiTakenPagina.tsx",
  exports: ["PlanKnop", "PlanDialoog", "GeplandeAiTakenPagina"],
  props: [
    ["PlanKnop · functie", "AiFunctieCode", "Verplicht. De AI-functie die gepland wordt (bijvoorbeeld `A20` meldingen samenvatten, `A58` controleverslag btw-aangifte, `A119` debiteurenouderdom, `A122` kasstroomprognose, `A125` kengetallen). Is de functie niet planbaar of ontbreekt `poort.planAiTaak`, dan toont de knop niets."],
    ["PlanDialoog · open", "boolean", "Verplicht. Of de modale dialoog open staat."],
    ["PlanDialoog · onOpenChange", "(open: boolean) => void", "Verplicht. Sluiten met *Annuleren*, het kruis of Escape; ook na een geslaagde bewaarslag."],
    ["PlanDialoog · functie", "AiFunctieCode", "Verplicht. Bepaalt de standaardnaam van de taak."],
    ["PlanDialoog · bestaand", "GeplandeAiTaak | null", "Zonder waarde: nieuwe taak (*Taak plannen*, knop *Plannen*). Met een taak: wijzigen (*Geplande taak wijzigen*, knop *Opslaan*) met de bestaande naam, het schema en het einde ingevuld."],
    ["PlanDialoog · extern", "boolean (false)", "Of het model extern draait. Bepaalt de waarschuwing bij een kort interval: lokaal vanaf minder dan 15 minuten, extern vanaf minder dan 5 minuten."],
    ["PlanDialoog · onKlaar", "(taak, waarschuwing | null) => void", "Na het bewaren: de taak en eventueel de waarschuwing. `PlanKnop` toont daarmee *De taak is gepland.* of de waarschuwing in een statusregel."],
    ["GeplandeAiTakenPagina", "geen props", "Leest de taken via `poort.geplandeAiTaken` en bewerkt ze met `pauzeerAiTaak`, `verwijderAiTaak`, `beoordeelAiTaakvoorstel`. Zonder die poort toont de pagina *Geplande AI-taken werken alleen in de Windows-app.*"],
    ["GeplandeAiTaak · naam, functie", "string", "De zelfgekozen naam en de functiecode; de pagina toont de naam van de functie uit `PLANBARE_FUNCTIES`."],
    ["GeplandeAiTaak · schema", "AiTaakSchema", "Start (lokale tijd), herhaling (eenmalig, interval, weekdagen, dag van de maand) en einde (nooit, op een datum, na n keer); getoond met `schemaInWoorden`."],
    ["GeplandeAiTaak · status", "\"actief\" | \"gepauzeerd\" | \"beeindigd\"", "Wordt een `Statuslabel` met pictogram en tekst: succes, aandacht of neutraal. `pauzereden` verschijnt als stille melding onder de naam."],
    ["GeplandeAiTaak · volgendeRun, laatsteRun", "string | null", "Getoond als `dd-mm-jjjj uu:mm`; zonder waarde staat er een streepje."],
    ["GeplandeAiTaak · laatsteVoorstel, voorstelStatus", "string | null; \"nieuw\" | \"gezien\" | \"afgewezen\"", "Bij `nieuw` toont de pagina het voorstel in een blok met *Gezien* en *Negeren*; anders alleen de regel `laatsteUitkomst` met de datum. Het voorstel wordt per functie gelezen (A20 en A119 met reden, A58, A122, A125) en is nooit ongekeurd."],
    ["GeplandeAiTaak · eigen", "boolean", "Alleen bij een eigen taak staan *Wijzigen* of *Hervatten*, *Pauzeren* (alleen als actief) en *Verwijderen*."],
  ],
  staten: [
    staat(
      "Actief met volgende uitvoering",
      kaart(taak({ naam: "Meldingen elke ochtend", functie: "Meldingen samenvatten", schema: "Elke ma, di, wo, do, vr om 08:30", volgende: "26-11-2026 08:30", st: "actief", acties: ACT_ACTIEF, onder: `<p class="${N}uitkomst">25-11-2026 08:30: Voorstel klaargezet.</p>` })),
      "Status *Actief* (succes, pictogram en tekst). Schema in gewone taal, de volgende keer en de acties *Wijzigen*, *Pauzeren* en *Verwijderen*. Onder de rij staat de uitkomst van de laatste run (datum en *Voorstel klaargezet.*). Op 320 px staat de taak als kaart met de acties onder elkaar; vanaf ongeveer 860 px breed is het een tabelrij met de acties rechts. De knoppen doen hier niets."
    ),
    staat(
      "Gepauzeerd",
      kaart(taak({ naam: "Debiteuren wekelijks", functie: "Debiteurenouderdom duiden", schema: "Elke 2 weken, vanaf 02-11-2026 09:00", volgende: "30-11-2026 09:00", st: "gepauzeerd", pauze: "Door u gepauzeerd.", acties: ACT_PAUZE, onder: `<p class="${N}uitkomst">16-11-2026 09:00: Voorstel klaargezet.</p>` })),
      "Status *Gepauzeerd* (aandacht, pauzepictogram) met de pauzereden als stille melding onder de naam (hier *Door u gepauzeerd.*; zonder toestemming of recht voor de AI-functie staat er *Voor deze AI-functie is geen toestemming; de taak is gepauzeerd tot u die geeft.*). De volgende keer blijft staan, maar de taak draait pas weer na *Hervatten*. In de plaats van *Wijzigen* staat *Hervatten*; *Pauzeren* ontbreekt."
    ),
    staat(
      "Beëindigd",
      kaart(taak({ naam: "Kasstroom vierwekelijks", functie: "Kasstroomprognose duiden", schema: "Elke 4 weken, vanaf 05-10-2026 07:00, 2 keer", volgende: "—", st: "beeindigd", acties: ACT_EINDE, onder: `<p class="${N}uitkomst">02-11-2026 07:00: Voorstel klaargezet.</p>` })),
      "Status *Beëindigd* (neutraal, kruispictogram), omdat het schema afliep (hier na 2 keer). Geen volgende keer en geen *Pauzeren*; *Wijzigen* en *Verwijderen* blijven."
    ),
    staat(
      "Laatste run met voorstel",
      kaart(taak({ naam: "Meldingen elke ochtend", functie: "Meldingen samenvatten", schema: "Elke ma, di, wo, do, vr om 08:30", volgende: "26-11-2026 08:30", st: "actief", acties: ACT_ACTIEF, onder: voorstelNw })),
      "Het voorstel van de run (`voorstelStatus: nieuw`) staat in een blok met een blauwe rand en het sterretje: een samenvatting en een genummerde lijst met het waarom. *Gezien* of *Negeren* vervangt het blok door de uitkomstregel van de run (datum en *Voorstel klaargezet.*, zoals het product haar toont); beide zijn een menselijke handeling en er wordt niets geboekt of verstuurd. Bij klanten (A119) staat er per klant een reden. Probeer de knoppen."
    ),
    staat(
      "Laatste run mislukt",
      kaart(taak({ naam: "Meldingen elke ochtend", functie: "Meldingen samenvatten", schema: "Elke ma, di, wo, do, vr om 08:30", volgende: "26-11-2026 08:30", st: "actief", acties: ACT_ACTIEF, onder: `<p class="${N}uitkomst">25-11-2026 06:00: De run lukte niet: het lokale model gaf geen antwoord.</p>` })),
      "Een mislukte run is nu alleen een grijze regel met de datum en de uitkomst `De run lukte niet: …`; de fout wordt niet stil ingeslikt (de pagina toont hem), maar heeft geen eigen pictogram of kleur. Er is niets gewijzigd en de volgende keer staat nog gepland. Zie het voorstel onder verbeterpunten."
    ),
    staat(
      "Knop Plannen met dialoog",
      plan,
      "`PlanKnop` naast de AI-knop op een scherm (hier Meldingen). *Plannen* opent de dialoog *Taak plannen*; hier niet-modaal in de figuur en ingekort tot naam, eerste keer, tijd en herhalen (de echte `PlanDialoog` is modaal en heeft ook weekdagen, dag van de maand, het einde en de waarschuwing bij een kort interval). De zin onder de velden volgt de invoer. *Plannen* is uitgeschakeld zonder naam. Na *Plannen* meldt een statusregel *De taak is gepland.* Escape sluit."
    ),
  ],
  verbeterpunten: [
    "Voorstel: de taakrij (naam, functie, schema, volgende keer, status, acties) en het voorstelblok als gedeelde componenten in packages/ui. De pagina bouwt nu ongeveer 100 regels eigen markup met `role=\"table\"` en eigen rasterklassen, en op de andere schermen komt het voorstel niet terug in dezelfde vorm.",
    "Voorstel: een mislukte run als eigen toestand tonen met pictogram, tekst en de uitleg dat er niets is gewijzigd en wanneer de volgende keer is, in plaats van een grijze regel tussen de regels Voorstel klaargezet..",
    "Voorstel: het voorstel herkenbaar maken als AI-voorstel zoals `AiVoorstel` (vast pictogram, herkomstlabel met functie en model, gestippelde rand) en, als voorstel, de uitkomstregel na *Gezien* of *Negeren* ook zichtbaar maken als gezien of genegeerd (nu blijft de regel *Voorstel klaargezet.*; dat is een wijziging van het product), en een statuswissel op dezelfde plek laten overvloeien in plaats van de rij te verversen.",
  ],
};

export const varianten = [
  variant(
    "Voorstel dat zich aandient",
    v1,
    "Familie *AI-voorstel*. Het voorstel van de run herkent men aan het vaste sterretje, het herkomstlabel (functie en model) en de gestippelde rand, niet aan beweging; alleen bij het verschijnen komt het blok één keer zacht binnen (300 ms). *Gezien* en *Negeren* vervangen het blok door de uitkomstregel van de run. Er wordt niets geboekt of verstuurd; dat staat er ook."
  ),
  variant(
    "Status die overvloeit",
    v2,
    "Familie *Toestand wisselt*. Kies een status: kleur, pictogram en tekst vloeien op dezelfde plek over (220 ms), de pauzereden (*Door u gepauzeerd.*) komt erbij en bij *Beëindigd* vervalt de volgende keer. De kleur, het pictogram en de tekst wisselen in 220 ms met een korte overgang van `background-color` op één klein label; de pauzereden schuift open met een eenmalige `grid-template-rows`-overgang van 250 ms. Beide staan elders in de catalogus ook zo (27 en 76 bestanden), en bij verminderde beweging vervallen ze. De wisselknoppen zijn alleen voor deze catalogus; in het product volgt de status uit *Pauzeren*, *Hervatten* of het einde van het schema. De wijziging wordt voorgelezen via een statusregel."
  ),
  variant(
    "Taak die uitklapt",
    v3,
    "Familie *Uitklappen*. Op een telefoon staat elke taak ingeklapt op één regel (naam, volgende keer, status); de rest en de acties klappen in 250 ms open terwijl de pijl meedraait. De knop heeft `aria-expanded` en `aria-controls`, het ingeklapte deel is niet te bereiken met het toetsenbord. Probeer de tweede taak."
  ),
  variant(
    "Komende keren op een lijn",
    v4,
    "Familie *Inhoud verschijnt*. De volgende vijf uitvoeringen volgens het schema staan op een lijn met de eerstvolgende gemarkeerd. De rijen bouwen zich één keer op bij het eerste tonen (samen onder 600 ms) en nooit bij bladeren. Gebruik *Opnieuw afspelen* om het te zien."
  ),
  variant(
    "Tijd tot de volgende keer",
    v5,
    "Familie *Waarde als vulling*. De balk groeit één keer tot het verstreken deel van de periode en verandert daarna alleen als de waarde verandert. De tekst noemt de resterende tijd (ook voor schermlezers via `aria-valuetext`). De knop schuift de klok in het voorbeeld 30 minuten op; na het einde begint de volgende periode."
  ),
  variant(
    "Run die bezig is",
    v6,
    "Familie *Laden en bezig*. Zolang de run duurt staat er op de plek van het voorstel een skelet in dezelfde maat met de tekst *AI bereidt het voorstel voor…* en een ring in beeld; daarna komt het voorstel één keer zacht binnen. Het beweegt alleen zolang het wacht. De knop is alleen voor deze catalogus; de planner start de run zelf."
  ),
  variant(
    "Schema in gewone taal",
    v7,
    "Familie *Invoerhulp*. Bij het kiezen van weekdagen en tijd leest een zin het schema in gewone taal (`Elke ma, do om 08:30`) en staan de eerstvolgende drie keren eronder; vangt een vergissing in de dag of het uur direct op. Zonder dag of tijd is *Plannen* uitgeschakeld. Geen beweging: de tekst verandert alleen mee met de invoer."
  ),
  variant(
    "Verwijderen met bevestiging",
    v8,
    "Familie *Zware handeling*. *Verwijderen* vraagt eerst om bevestiging met de vraag van het product (*Eerdere voorstellen verdwijnen ook.*); de focus gaat naar *Annuleren*, Escape annuleert. Na bevestigen krimpt de rij weg (een korte `grid-template-rows`-overgang van 250 ms op één rij) en meldt een statusregel wat er is gebeurd. Ongedaan maken ontbreekt bewust."
  ),
];
