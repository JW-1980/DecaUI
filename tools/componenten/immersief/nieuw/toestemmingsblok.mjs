// Bestaand component Toestemmingsblok (apps/web/src/paginas/winkel/Toestemming.tsx): toestemming geven per recht,
// in twee stappen. Ontwerpverkenning voor de catalogus (status ONTWERP, CLAUDE.md §2.1 en §4.12); de teksten komen
// uit apps/web/src/i18n/nl-winkel.ts, nl-ai-centrum.ts en gemeenschap/teksten.ts. Voorbeeldgegevens zijn verzonnen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-toestemmingsblok-";
const X = "im-x-toestemmingsblok-";
let teller = 0;

const NAAM = "Kassakoppeling Noord";
// De rechten van het voorbeeld. `hoog`: apart bevestigen; `opt`: optioneel (standaard uit); anders verplicht.
const RECHTEN = [
  { o: "Gegevens sturen naar api.kassanoord.example", hoog: true },
  { o: "Persoonsgegevens letterlijk zien (naam, adres, e-mail, telefoon, vrije tekst)", hoog: true },
  { o: "Verkoopfacturen lezen" },
  { o: "Boekingen voorstellen als concept", opt: true },
  { o: "Relaties lezen", opt: true },
];
const BLOKKADES = [
  "De catalogus is verlopen. Installeren en bijwerken kan pas weer als Boekhouder een geldige catalogus van het register heeft opgehaald.",
  "Deze uitbreiding is alleen automatisch gecontroleerd; alleen de eigenaar van de administratie kan haar installeren.",
];

const ico = {
  schild: `<svg class="${N}ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="${N}schildlijn" pathLength="60" d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z"/><path class="${N}schilduit" d="M12 8v5M12 16.2v.1"/><path class="${N}schildvink" pathLength="20" d="m8.8 12.2 2.3 2.3 4.3-4.6"/></svg>`,
  slot: `<svg class="${N}ico ${N}slot" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
  vink: `<svg class="${N}vsvg" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path class="${N}vink" pathLength="20" d="M3.5 8.5l3 3 6-7"/></svg>`,
};

// Eén recht met gevarenklasse Hoog: echt selectievakje met label (nooit vooraf aangevinkt in stap 1).
const hoogRij = (pre, r, aan) => {
  const id = `${pre}${++teller}`;
  return `<li class="${N}rij" data-tb-rij><label class="${N}label" for="${id}"><input type="checkbox" id="${id}" data-tb-hoog data-recht="${r.o}"${aan ? " checked" : ""}><span class="${N}box" aria-hidden="true">${ico.vink}</span><span class="${N}tekst"><strong>${r.o}</strong><span>Ik begrijp dit recht en sta het toe: ${r.o}</span><em class="${N}rijstand" aria-hidden="true"><span class="${N}nog">Nog bevestigen</span><span class="${N}klaar">Bevestigd</span></em></span></label></li>`;
};
// Eén optioneel recht als schakelaar (role=switch op een echt selectievakje).
const optRij = (pre, r, aan) => {
  const id = `${pre}${++teller}`;
  return `<li class="${N}rij"><label class="${N}label" for="${id}"><input type="checkbox" role="switch" id="${id}" data-tb-opt data-recht="${r.o}"${aan ? " checked" : ""}><span class="${N}spoor" aria-hidden="true"><span class="${N}knop"></span></span><span class="${N}tekst">${r.o} toestaan</span></label></li>`;
};

const lijst = (items) => (items.length ? `<ul class="${N}sam">${items.map((t) => `<li data-recht="${t}">${t}</li>`).join("")}</ul>` : `<p class="${N}geen">Geen</p>`);
const samenvatting = (opt) => {
  const optR = RECHTEN.filter((r) => r.opt);
  const ja = RECHTEN.filter((r) => !r.opt || opt[optR.indexOf(r)]).map((r) => r.o);
  const nee = optR.filter((r, i) => !opt[i]).map((r) => r.o);
  return { ja, nee };
};

/**
 * Het blok. o.stap 1|2; o.hoog en o.opt: aangevinkte rechten; o.blok: geblokkeerd; o.ontw: ontwikkelaarspakket;
 * o.cls: extra klasse op het blok; o.uitkomst: "fout" of "gelukt" na Installeren; o.bezig, o.fout: vaste stand.
 * o.aria: Verder met aria-disabled in plaats van disabled (variant); o.tel: teller van bevestigingen; o.live: live samenvatting.
 */
const blok = (o = {}) => {
  const { pre = N, stap = 1, hoog = [false, false], opt = [false, false], blok: geblokkeerd = false, ontw = false, cls = "", uitkomst = "fout", bezig = false, fout = false, aria = false, tel = false, live = false, stapbalk = false } = o;
  const id = `${pre}${++teller}`;
  const hoogR = RECHTEN.filter((r) => r.hoog);
  const optR = RECHTEN.filter((r) => r.opt);
  const alle = hoog.every(Boolean);
  const { ja, nee } = samenvatting(opt);
  const verderUit = !alle || geblokkeerd;
  const n = hoog.filter(Boolean).length;
  const stapItem = (nr, t) => `<li class="${N}stap"${stap === nr ? ' aria-current="step"' : ""}><span class="${N}nr" aria-hidden="true">${nr}</span><span><span class="${N}sr">Stap ${nr}: </span>${t}</span></li>`;
  const p1 = `<div class="${N}p1" data-tb-p1${stap === 2 ? " hidden" : ""}>
<fieldset class="${N}vak ${N}hoogvak"><legend>${ico.schild}<span>Let op: rechten met gevarenklasse Hoog</span></legend><p class="${N}uitleg">Elk van deze rechten moet u apart bevestigen.</p>${tel ? `<p class="${N}tel" aria-live="polite"><span class="${N}telrol" data-tb-tel>${n}</span> van ${hoogR.length} bevestigd</p>` : ""}<ul class="${N}rijen">${hoogR.map((r, i) => hoogRij(pre, r, hoog[i])).join("")}</ul></fieldset>
<p class="${N}privacy"><strong>Privacylabel</strong> (eigen component): wat de uitbreiding mag zien en doen, waar gegevens naartoe gaan en wie verantwoordelijk is. Daar staat ook het verplichte recht ${RECHTEN.find((r) => !r.hoog && !r.opt).o}.</p>
<fieldset class="${N}vak"><legend><span>Optionele rechten</span></legend><p class="${N}uitleg">Standaard staat alles uit. Zet alleen aan wat u wilt toestaan; de uitbreiding werkt ook zonder.</p><ul class="${N}rijen">${optR.map((r, i) => optRij(pre, r, opt[i])).join("")}</ul></fieldset>
<div class="${N}acties"><button type="button" class="btn btn-secondary" data-tb-niet>Niet toestaan</button><button type="button" class="btn btn-primary ${N}verder" data-tb-verder${verderUit ? (aria ? ' aria-disabled="true"' : " disabled") : ""}${!alle ? ` aria-describedby="${id}-r"` : ""}>Verder naar installeren</button></div>
<p class="${N}reden" id="${id}-r" data-tb-reden${alle ? " hidden" : ""}>${ico.slot}<span>Bevestig eerst elk recht met gevarenklasse Hoog apart.</span></p>
</div>`;
  const p2 = `<div class="${N}p2" data-tb-p2${stap === 1 ? " hidden" : ""}>
<section class="${N}kaart" aria-labelledby="${id}-s"><h5 id="${id}-s">Controleer en installeer</h5><p class="${N}uitleg">Dit is wat u toestaat. Pas na Installeren wordt de uitbreiding aan uw administratie toegevoegd.</p>
<div class="${N}twee"><div><h6>Toegestaan</h6><div data-tb-ja>${lijst(ja)}</div></div><div><h6>Niet toegestaan</h6><div data-tb-nee>${lijst(nee)}</div></div></div>
<p class="${N}uitleg ${N}donker">Bij Installeren vraagt de app om een verse code uit uw authenticator-app, omdat deze uitbreiding de gevarenklasse Hoog heeft en de grendel aan staat.</p><p class="note">Uw keuzes worden vastgelegd in het auditlog van deze administratie.</p></section>
<div class="alert alert-kritiek ${N}fout" role="alert" data-tb-fout${fout ? "" : " hidden"}><strong>Installeren is mislukt</strong><p>De verbinding met het register is verbroken. Probeer het opnieuw.</p></div>
<div class="${N}acties"><button type="button" class="btn btn-secondary" data-tb-terug${bezig ? " disabled" : ""}>Terug naar stap 1</button><button type="button" class="btn btn-secondary" data-tb-niet${bezig ? " disabled" : ""}>Niet toestaan</button><button type="button" class="btn btn-primary ${N}inst" data-tb-installeer${bezig || geblokkeerd ? " disabled" : ""}${bezig ? ' aria-busy="true"' : ""}><span class="${N}ring" aria-hidden="true"></span><span class="${N}geslaagd" aria-hidden="true">${ico.vink}</span><span data-tb-insttekst>${bezig ? "Installeren…" : "Installeren"}</span></button></div>
</div>`;
  return `<section class="${N}blok ${cls}" data-tb data-uitkomst="${uitkomst}"${geblokkeerd ? " data-geblokkeerd" : ""}${live ? " data-tb-live" : ""} aria-labelledby="${id}-k">
<ol class="${N}stapper${stapbalk ? ` ${N}metbalk` : ""}" aria-label="Stappen van het installeren">${stapItem(1, "Toestaan")}${stapItem(2, "Installeren")}${stapbalk ? `<li class="${N}balk" aria-hidden="true"></li>` : ""}</ol>
<header class="${N}kop"><h4 id="${id}-k" tabindex="-1">${NAAM} installeren</h4><div class="${N}meta"><span class="${N}mono">Versie 1.4.2</span><span class="badge badge-neutraal">Niveau: Gecontroleerd</span><span class="badge badge-aandacht">Gevarenklasse Hoog</span>${ontw ? `<span class="badge badge-aandacht">Ontwikkelaarspakket van schijf</span>` : ""}</div></header>
${geblokkeerd ? `<div class="alert alert-kritiek ${N}blokkade"><strong>Installeren is niet mogelijk</strong><ul>${BLOKKADES.map((b) => `<li>${b}</li>`).join("")}</ul></div>` : ""}
${live ? `<div class="${X}livegrid">${p1}<aside class="${X}live" aria-label="Wat u nu toestaat"><h6>Wat u nu toestaat</h6><ul class="${X}livelijst" data-tb-livelijst>${RECHTEN.map((r) => { const aan = !r.opt || opt[optR.indexOf(r)]; return `<li data-recht="${r.o}" class="${aan ? X + "ja" : X + "nee"}"><span class="${X}pil">${aan ? "Toegestaan" : "Niet toegestaan"}</span><span>${r.o}</span></li>`; }).join("")}</ul></aside></div>` : p1}${p2}
<p class="note ${N}log" data-tb-log aria-live="polite"></p>
</section>`;
};

// AI per functie (paginas/ToestemmingDialoog.tsx) en de assistent (gemeenschap/AssistentPage.tsx), in dezelfde vorm.
const aiBlok = () => {
  const id = `${N}${++teller}`;
  return `<section class="${N}blok" data-tb aria-labelledby="${id}-k"><header class="${N}kop"><h4 id="${id}-k" tabindex="-1">Wat wordt verstuurd</h4></header><p class="${N}uitleg">Dit is de tekst die naar de AI-aanbieder gaat, met de promptversie erbij. De ingevulde gegevens van uw administratie ziet u op het moment dat u de knop gebruikt.</p>
<dl class="${N}dl"><div><dt>Functie</dt><dd><strong>A04 · Bankomschrijving opschonen</strong></dd></div><div><dt>Gegevensklasse</dt><dd>K2</dd></div><div><dt><label for="${id}-n">Niveau</label></dt><dd><select id="${id}-n" class="input ${N}select" data-tb-niveau><option value="lokaal">Lokaal</option><option value="europees" selected>Europa</option><option value="eigen_sleutel">Eigen sleutel</option></select></dd></div><div><dt>Promptversie</dt><dd class="${N}mono">voorbeeld-1.2</dd></div></dl>
<p class="${N}locatie" data-tb-locatie>Deze dienst draait in Frankrijk (Mistral).</p>
<pre class="${N}pre" tabindex="0" aria-label="Taakinstructie">Maak van de ruwe bankomschrijving een korte, leesbare omschrijving voor in de boekhouding. Verzin geen tegenpartij en geen bedrag.</pre>
<ul class="${N}rijen"><li class="${N}rij" data-tb-rij><label class="${N}label" for="${id}-g"><input type="checkbox" id="${id}-g" data-tb-hoog data-recht="gelezen"><span class="${N}box" aria-hidden="true">${ico.vink}</span><span class="${N}tekst">Ik heb gelezen wat er wordt verstuurd.</span></label></li></ul>
<div class="${N}acties"><button type="button" class="btn btn-text" data-tb-niet>Annuleren</button><button type="button" class="btn btn-primary" data-tb-verder data-tb-geef disabled>Toestemming geven</button></div><p class="note ${N}log" data-tb-log aria-live="polite"></p></section>`;
};

export const css = `
.${N}blok { --e: cubic-bezier(.2,.8,.2,1); container-type: inline-size; min-width: 0; display: grid; gap: 14px; color: var(--on-surface); overflow-wrap: break-word; }
.${N}blok [hidden] { display: none !important; }
.${N}stapper { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; position: relative; }
.${N}stap { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 6px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .88rem; color: var(--on-surface-variant); min-width: 0; }
.${N}stap[aria-current] { border-color: var(--primary); color: var(--primary); font-weight: 700; background: var(--info-vlak); }
.${N}nr { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; border: 1px solid currentColor; font-size: .78rem; }
.${N}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}kop h4 { margin: 0 0 6px; font-size: 1.15rem; outline: none; }
.${N}kop h4:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${N}meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.${N}mono { font-family: ui-monospace, Consolas, monospace; font-size: .82rem; color: var(--on-surface-variant); }
.${N}blokkade ul { margin: 6px 0 0; padding-left: 20px; }
.${N}p1, .${N}p2 { display: grid; gap: 14px; min-width: 0; }
.${N}vak { min-width: 0; margin: 0; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}vak legend { display: flex; align-items: center; gap: 8px; padding: 0 4px; font-weight: 700; font-size: .95rem; }
.${N}hoogvak { border-color: var(--aandacht-rand); }
.${N}ico { flex: none; width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${N}hoogvak legend .${N}ico { color: var(--aandacht-tekst); }
.${N}schildvink { opacity: 0; }
.${N}uitleg { margin: 0 0 6px; font-size: .9rem; color: var(--on-surface-variant); }
.${N}donker { color: var(--on-surface); }
.${N}rijen { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
.${N}label { position: relative; display: flex; align-items: flex-start; gap: 12px; min-height: 44px; padding: 10px 6px; border-radius: 8px; cursor: pointer; }
.${N}label input { position: absolute; z-index: 1; left: 6px; top: 10px; width: 24px; height: 24px; margin: 0; opacity: 0; cursor: inherit; }
.${N}label input[role="switch"] { width: 40px; z-index: 1; }
.${N}box { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border: 2px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); }
.${N}vsvg { width: 18px; height: 18px; fill: none; stroke: #fff; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.${N}vink { opacity: 0; }
.${N}label input:checked + .${N}box { background: var(--primary); border-color: var(--primary); }
.${N}label input:checked + .${N}box .${N}vink { opacity: 1; }
.${N}label input:focus-visible ~ .${N}box, .${N}label input:focus-visible ~ .${N}spoor { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}label:hover .${N}box, .${N}label:hover .${N}spoor { border-color: var(--primary); }
.${N}tekst { min-width: 0; flex: 1; display: grid; gap: 2px; font-size: .92rem; line-height: 1.35; padding-top: 2px; }
.${N}tekst span { color: var(--on-surface-variant); font-size: .85rem; }
.${N}rijstand { display: none; }
.${N}spoor { flex: none; position: relative; width: 40px; height: 24px; border: 2px solid var(--outline); border-radius: 999px; background: var(--surface-low); }
.${N}knop { position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: var(--outline); }
.${N}label input:checked ~ .${N}spoor { background: var(--primary); border-color: var(--primary); }
.${N}label input:checked ~ .${N}spoor .${N}knop { transform: translateX(16px); background: var(--on-primary); }
.${N}privacy { margin: 0; padding: 10px 12px; border: 1px dashed var(--outline-variant); border-radius: 8px; font-size: .85rem; color: var(--on-surface-variant); }
.${N}acties { display: flex; flex-wrap: wrap; gap: 10px; }
.${N}acties .btn { min-width: 0; max-width: 100%; text-align: center; white-space: normal; }
.${N}verder[aria-disabled="true"] { background: var(--disabled); color: var(--on-disabled); cursor: not-allowed; }
.${N}reden { display: flex; align-items: center; gap: 8px; margin: -6px 0 0; font-size: .85rem; color: var(--on-surface-variant); }
.${N}kaart { min-width: 0; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}kaart h5 { margin: 0 0 6px; font-size: 1rem; }
.${N}twee { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 12px 20px; margin: 6px 0 10px; }
.${N}twee h6 { margin: 0 0 4px; font-size: .9rem; }
.${N}sam { margin: 0; padding-left: 20px; font-size: .9rem; display: grid; gap: 2px; }
.${N}geen { margin: 0; font-size: .9rem; color: var(--on-surface-variant); }
.${N}fout p { margin: 4px 0 0; }
.${N}inst { position: relative; }
.${N}ring, .${N}geslaagd { display: none; }
.${N}inst[aria-busy="true"] .${N}ring { display: inline-block; width: 16px; height: 16px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: ${N}draai .8s linear infinite; }
@keyframes ${N}draai { to { transform: rotate(360deg); } }
.${N}log:empty { display: none; }
.${N}dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 8px; margin: 0; font-size: .9rem; }
.${N}dl dt { color: var(--on-surface-variant); }
.${N}dl dd { margin: 0; }
.${N}select { width: 100%; min-height: 44px; max-width: 220px; }
.${N}locatie { margin: 0; font-size: .9rem; }
.${N}pre { margin: 0; padding: 10px 12px; border-radius: 8px; background: var(--surface-container); white-space: pre-wrap; font-size: .82rem; }
.${N}pre:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}hub { padding: 16px; border: 1px solid var(--info-rand); border-radius: 10px; background: var(--info-vlak); }
.${N}hub h4 { display: flex; align-items: center; gap: 8px; margin: 0 0 6px; font-size: 1.05rem; }
.${N}hub p { margin: 0 0 12px; font-size: .9rem; }
@container (max-width: 420px) { .${N}acties .btn { flex: 1 1 100%; } }
@media (prefers-reduced-motion: reduce) { .${N}inst[aria-busy="true"] .${N}ring { animation-duration: 2s; } }

/* ---- Varianten ---- */
.${X}v { width: 100%; min-width: 0; }
/* 1 vinkje dat zich tekent (standaard) */
.${X}teken .${N}vink { opacity: 1; stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset .18s var(--e); }
.${X}teken .${N}label input:checked + .${N}box .${N}vink { stroke-dashoffset: 0; }
.${X}teken .${N}box, .${X}teken .${N}spoor { transition: background-color .15s, border-color .15s; }
.${X}teken .${N}knop { transition: transform .15s var(--e), background-color .15s; }
.${X}teken .${N}verder { transition: background-color .15s, color .15s; }
.${X}teken .${N}reden { animation: ${X}in .15s var(--e) both; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(-3px); } }
/* 2 rij wisselt van toon */
.${X}toon .${N}hoogvak .${N}rij { border-left: 3px solid var(--aandacht-rand); border-radius: 0 8px 8px 0; background: var(--aandacht-vlak); transition: background-color .2s, border-color .2s; }
.${X}toon .${N}hoogvak .${N}rij:has(input:checked) { border-left-color: var(--primary); background: var(--info-vlak); }
.${X}toon .${N}hoogvak .${N}rijen { gap: 6px; }
.${X}toon .${N}rijstand { display: grid; justify-items: start; margin-top: 4px; font-style: normal; font-size: .75rem; font-weight: 700; }
.${X}toon .${N}rijstand > span { grid-area: 1 / 1; font-size: .75rem; padding: 2px 8px; border-radius: 6px; border: 1px solid; transition: opacity .2s; white-space: nowrap; }
.${X}toon .${N}nog { color: var(--aandacht-tekst); border-color: var(--aandacht-rand); background: var(--surface-lowest); }
.${X}toon .${N}klaar { color: var(--info-tekst); border-color: var(--info-rand); background: var(--surface-lowest); opacity: 0; }
.${X}toon .${N}rij:has(input:checked) .${N}nog { opacity: 0; }
.${X}toon .${N}rij:has(input:checked) .${N}klaar { opacity: 1; }
/* 3 teller van bevestigingen */
.${X}teller .${N}tel { display: inline-flex; align-items: baseline; gap: 4px; margin: 0 0 8px; padding: 2px 10px; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--info-vlak); color: var(--info-tekst); font-size: .85rem; font-weight: 600; }
.${X}teller .${N}telrol { display: inline-block; min-width: 1ch; font-variant-numeric: tabular-nums; }
.${X}teller .${N}telrol.${X}op { animation: ${X}op .18s var(--e); }
.${X}teller .${N}telrol.${X}neer { animation: ${X}neer .18s var(--e); }
@keyframes ${X}op { from { transform: translateY(60%); opacity: 0; } }
@keyframes ${X}neer { from { transform: translateY(-60%); opacity: 0; } }
/* 4 Verder legt uit wat ontbreekt */
.${X}uitleg .${N}rij { transition: background-color .2s, box-shadow .2s; border-radius: 8px; }
.${X}uitleg .${N}rij.${X}wijs { background: var(--aandacht-vlak); box-shadow: inset 0 0 0 1px var(--aandacht-rand); }
.${X}uitleg .${N}reden.${X}nadruk { margin: 0; padding: 8px 12px; border: 1px solid var(--aandacht-rand); border-radius: 8px; background: var(--aandacht-vlak); color: var(--aandacht-tekst); animation: ${X}in .2s var(--e) both; }
/* 5 live samenvatting naast de keuzes */
.${X}livegrid { display: grid; gap: 14px; min-width: 0; }
.im-grid > .im-state:has(.${X}livev) { grid-column: 1 / -1; }
@container (min-width: 640px) { .${X}livegrid { grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); align-items: start; } .${X}live { position: sticky; top: 12px; } }
.${X}live { min-width: 0; padding: 14px; border: 1px solid #c9d7fb; border-radius: 12px; background: linear-gradient(180deg, #f5f8ff, var(--surface-lowest)); }
.${X}live h6 { margin: 0 0 8px; font-size: .9rem; }
.${X}livelijst { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.${X}livelijst li { display: grid; min-width: 0; gap: 2px; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); font-size: .85rem; }
.${X}pil { justify-self: start; padding: 0 8px; border-radius: 6px; border: 1px solid; font-size: .72rem; font-weight: 700; }
.${X}ja .${X}pil { color: var(--info-tekst); border-color: var(--info-rand); background: var(--info-vlak); }
.${X}nee { opacity: .8; }
.${X}nee .${X}pil { color: var(--on-surface-variant); border-color: var(--outline-variant); background: var(--surface-low); }
.${X}flip { transition: transform .22s var(--e); }
/* 6 glijdende stapmarkering */
.${N}metbalk { padding-bottom: 6px; }
.${N}metbalk .${N}stap[aria-current] { background: var(--surface-lowest); border-color: var(--outline-variant); }
.${N}balk { position: absolute; left: 0; bottom: 0; width: calc(50% - 4px); height: 3px; border-radius: 3px; background: linear-gradient(90deg, #00288e, #316bf3); transition: transform .25s var(--e); }
.${X}stappen [data-stap="2"] .${N}balk { transform: translateX(calc(100% + 8px)); }
.${X}stappen .${N}p1:not([hidden]), .${X}stappen .${N}p2:not([hidden]) { animation: ${X}wissel .22s var(--e) both; }
@keyframes ${X}wissel { from { opacity: 0; transform: translateX(var(--rij, 8px)); } }
/* 7 installeren met ring en vinkje */
.${X}inst .${N}inst[data-gelukt] { background: var(--primary-container); color: var(--on-primary); }
.${X}inst .${N}inst[aria-disabled="true"] { cursor: progress; }
.${X}inst .${N}inst[data-gelukt] .${N}geslaagd { display: inline-grid; }
.${X}inst .${N}geslaagd .${N}vink { opacity: 1; stroke-dasharray: 20; stroke-dashoffset: 0; animation: ${X}teken .2s var(--e) .05s both; }
@keyframes ${X}teken { from { stroke-dashoffset: 20; } }
.${X}inst .${N}fout:not([hidden]) { animation: ${X}in .2s var(--e) both; }
/* 8 onderblad op de telefoon */
.${X}tel { position: relative; width: 100%; max-width: 380px; margin: 0 auto; height: 620px; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface-low); overflow: hidden; display: flex; flex-direction: column; }
.${X}achter { padding: 16px; display: grid; gap: 10px; font-size: .9rem; }
.${X}achter h4 { margin: 0; font-size: 1rem; }
.${X}achter p { margin: 0; color: var(--on-surface-variant); }
.${X}sluier { position: absolute; inset: 0; background: rgba(15, 23, 42, .32); opacity: 0; transition: opacity .25s; pointer-events: none; }
.${X}tel.${X}open .${X}sluier { opacity: 1; }
.${X}blad { position: absolute; left: 0; right: 0; bottom: 0; max-height: 88%; display: flex; flex-direction: column; border-radius: 18px 18px 0 0; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); transform: translateY(102%); transition: transform .26s var(--e), visibility 0s .26s; visibility: hidden; }
.${X}tel.${X}open .${X}blad { transform: none; visibility: visible; transition: transform .26s var(--e); }
.${X}greep { display: block; width: 36px; height: 4px; margin: 8px auto 0; border-radius: 4px; background: var(--outline-variant); }
.${X}bladkop { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 4px 8px 0 16px; }
.${X}bladkop h4 { margin: 0; font-size: 1rem; outline: none; }
.${X}bladkop h4:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
.${X}rol { overflow: auto; padding: 8px 14px 12px; }
.${X}rol .${N}blok { gap: 10px; }
.${X}rol .${N}acties { position: sticky; bottom: -12px; margin: 0 -14px -12px; padding: 10px 14px 12px; background: var(--surface-lowest); border-top: 1px solid var(--outline-variant); }
.${X}rol .${N}acties .btn { flex: 1 1 100%; }
.${X}rol .${N}kop, .${X}rol .${N}stapper { display: none; }
.${X}sluit { flex: none; width: 44px; height: 44px; border: 0; border-radius: 50%; background: transparent; color: var(--on-surface); font: inherit; font-size: 1.3rem; cursor: pointer; }
.${X}sluit:focus-visible { outline: 3px solid var(--secondary); }
`;

export const js = `(() => {
  const roots = () => document.querySelectorAll("[data-tb]");
  const beginStand = new Map();
  roots().forEach((r) => beginStand.set(r, { html: r.innerHTML, uitkomst: r.dataset.uitkomst }));
  const Q = (r, s) => r.querySelector(s);
  const items = (lijst) => lijst.length ? "<ul class=\\"${N}sam\\">" + lijst.map((t) => "<li>" + t + "</li>").join("") + "</ul>" : "<p class=\\"${N}geen\\">Geen</p>";
  const log = (r, t) => { const l = Q(r, "[data-tb-log]"); if (l) l.textContent = t; };
  const bijwerken = (r, wijziging) => {
    const hoog = [...r.querySelectorAll("[data-tb-hoog]")];
    const n = hoog.filter((i) => i.checked).length;
    const alle = n === hoog.length;
    const knop = Q(r, "[data-tb-verder]");
    const geblokkeerd = r.hasAttribute("data-geblokkeerd");
    if (knop) {
      if (knop.hasAttribute("aria-disabled")) knop.setAttribute("aria-disabled", String(!alle || geblokkeerd));
      else knop.disabled = !alle || geblokkeerd;
      if (alle) knop.removeAttribute("aria-describedby"); else { const re = Q(r, "[data-tb-reden]"); if (re) knop.setAttribute("aria-describedby", re.id); }
    }
    const reden = Q(r, "[data-tb-reden]");
    if (reden) { reden.hidden = alle; if (alle) reden.classList.remove("${X}nadruk"); }
    r.querySelectorAll(".${X}wijs").forEach((x) => { if (x.querySelector("input:checked")) x.classList.remove("${X}wijs"); });
    const tel = Q(r, "[data-tb-tel]");
    if (tel && String(n) !== tel.textContent) {
      const op = n > Number(tel.textContent);
      tel.textContent = String(n);
      tel.classList.remove("${X}op", "${X}neer"); void tel.offsetWidth; tel.classList.add(op ? "${X}op" : "${X}neer");
    }
    const lijst = Q(r, "[data-tb-livelijst]");
    if (lijst && wijziging && wijziging.hasAttribute("data-tb-opt")) {
      const li = [...lijst.children].find((x) => x.dataset.recht === wijziging.dataset.recht);
      if (li) {
        const voor = new Map([...lijst.children].map((x) => [x, x.getBoundingClientRect().top]));
        const aan = wijziging.checked;
        li.className = aan ? "${X}ja" : "${X}nee";
        li.querySelector(".${X}pil").textContent = aan ? "Toegestaan" : "Niet toegestaan";
        const ja = [...lijst.children].filter((x) => x.classList.contains("${X}ja"));
        const nee = [...lijst.children].filter((x) => !x.classList.contains("${X}ja"));
        [...ja, ...nee].forEach((x) => lijst.appendChild(x));
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
          for (const [x, top] of voor) {
            const d = top - x.getBoundingClientRect().top;
            if (!d) continue;
            x.classList.remove("${X}flip"); x.style.transform = "translateY(" + d + "px)";
            requestAnimationFrame(() => requestAnimationFrame(() => { x.classList.add("${X}flip"); x.style.transform = ""; }));
          }
        }
      }
    }
  };
  const naarStap = (r, s) => {
    const p1 = Q(r, "[data-tb-p1]"), p2 = Q(r, "[data-tb-p2]");
    if (!p1 || !p2) return;
    if (s === 2) {
      const ja = [], nee = [];
      r.querySelectorAll("[data-tb-hoog]").forEach((i) => ja.push(i.dataset.recht));
      const vast = Q(r, ".${N}privacy");
      if (vast && vast.dataset.verplicht) ja.push(vast.dataset.verplicht);
      r.querySelectorAll("[data-tb-opt]").forEach((i) => (i.checked ? ja : nee).push(i.dataset.recht));
      Q(r, "[data-tb-ja]").innerHTML = items(ja);
      Q(r, "[data-tb-nee]").innerHTML = items(nee);
    }
    r.style.setProperty("--rij", s === 2 ? "8px" : "-8px");
    p1.hidden = s === 2; p2.hidden = s !== 2;
    const st = Q(r, ".${N}stapper"); if (st) st.dataset.stap = String(s);
    r.querySelectorAll(".${N}stap").forEach((li, i) => { if (i === s - 1) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current"); });
    const zichtbaar = (k) => k && k.getClientRects().length > 0;
    let kop = Q(r, "h4[tabindex]");
    if (!zichtbaar(kop)) { const d = r.closest("[role=dialog]"); kop = d && d.querySelector("h4[tabindex]"); }
    if (zichtbaar(kop)) kop.focus({ preventScroll: true });
  };
  const zetBlad = (tel, open, focus) => {
    if (!tel) return;
    tel.classList.toggle("${X}open", open);
    tel.querySelectorAll("[data-tb-blad][aria-expanded]").forEach((k) => k.setAttribute("aria-expanded", String(open)));
    if (!focus) return;
    const doel = open ? tel.querySelector(".${X}sluit") : tel.querySelector(".${X}achter [data-tb-blad]");
    if (doel) setTimeout(() => doel.focus({ preventScroll: true }), 30);
  };
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !(e.target instanceof Element)) return;
    const blad = e.target.closest(".${X}blad"); const tel = blad && blad.closest(".${X}tel.${X}open");
    if (!tel) return;
    e.preventDefault(); zetBlad(tel, false, true);
  });
  document.addEventListener("change", (e) => {
    const t = e.target; const r = t instanceof Element && t.closest("[data-tb]");
    if (!r) return;
    if (t.matches("[data-tb-niveau]")) { const l = Q(r, "[data-tb-locatie]"); if (l) l.hidden = t.value === "lokaal"; return; }
    bijwerken(r, t);
  });
  document.addEventListener("click", (e) => {
    const t = e.target instanceof Element ? e.target : null; if (!t) return;
    const blad = t.closest("[data-tb-blad]");
    if (blad) { const tel = blad.closest(".${X}tel"); zetBlad(tel, !tel.classList.contains("${X}open"), true); return; }
    const r = t.closest("[data-tb]"); if (!r) return;
    const knop = t.closest("button"); if (!knop) return;
    if (knop.hasAttribute("data-tb-verder")) {
      if (knop.getAttribute("aria-disabled") === "true") {
        const open = [...r.querySelectorAll("[data-tb-hoog]")].filter((i) => !i.checked);
        open.forEach((i) => i.closest("[data-tb-rij]").classList.add("${X}wijs"));
        const re = Q(r, "[data-tb-reden]"); if (re) { re.classList.remove("${X}nadruk"); void re.offsetWidth; re.classList.add("${X}nadruk"); }
        if (open[0]) open[0].focus();
        return;
      }
      if (knop.hasAttribute("data-tb-geef")) { log(r, "Voorbeeld: de toestemming voor deze functie wordt vastgelegd; intrekken kan in het AI-centrum."); return; }
      naarStap(r, 2); return;
    }
    if (knop.hasAttribute("data-tb-terug")) { naarStap(r, 1); return; }
    if (knop.hasAttribute("data-tb-niet")) { log(r, "Voorbeeld: Niet toestaan sluit het blok; er wordt niets geïnstalleerd en niets vastgelegd."); return; }
    if (knop.hasAttribute("data-tb-hub")) { log(r, "Voorbeeld: de toestemming voor de assistent wordt vastgelegd; intrekken kan in de instellingen van de assistent."); return; }
    if (knop.hasAttribute("data-tb-installeer")) {
      if (knop.disabled || knop.getAttribute("aria-disabled") === "true") return;
      const tekst = Q(knop, "[data-tb-insttekst]"); const fout = Q(r, "[data-tb-fout]");
      const andere = [...r.querySelectorAll("[data-tb-p2] .${N}acties button")].filter((b) => b !== knop);
      if (fout) fout.hidden = true;
      knop.setAttribute("aria-disabled", "true"); knop.setAttribute("aria-busy", "true"); knop.removeAttribute("data-gelukt"); tekst.textContent = "Installeren…";
      andere.forEach((b) => (b.disabled = true));
      setTimeout(() => {
        knop.removeAttribute("aria-busy"); andere.forEach((b) => (b.disabled = false));
        const gelukt = r.dataset.uitkomst === "gelukt";
        if (gelukt) { knop.setAttribute("data-gelukt", ""); tekst.textContent = "Geïnstalleerd"; log(r, "${NAAM} is geïnstalleerd."); r.dataset.uitkomst = "fout"; setTimeout(() => { knop.removeAttribute("data-gelukt"); knop.removeAttribute("aria-disabled"); tekst.textContent = "Installeren"; }, 3000); }
        else { knop.removeAttribute("aria-disabled"); tekst.textContent = "Installeren"; if (fout) fout.hidden = false; r.dataset.uitkomst = "gelukt"; }
      }, 1200);
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target instanceof Element ? e.target : null; if (!fig) return;
    fig.querySelectorAll("[data-tb]").forEach((r) => { const b = beginStand.get(r); if (!b) return; r.innerHTML = b.html; if (b.uitkomst !== undefined) r.dataset.uitkomst = b.uitkomst; });
    fig.querySelectorAll(".${X}tel").forEach((tel) => zetBlad(tel, true, false));
  });
})();`;

const VERPLICHT = RECHTEN.find((r) => !r.hoog && !r.opt).o;
// Het privacylabel draagt het verplichte recht voor de samenvatting van stap 2.
const metVerplicht = (h) => h.replaceAll(`<p class="${N}privacy">`, `<p class="${N}privacy" data-verplicht="${VERPLICHT}">`);
const B = (o) => metVerplicht(blok(o));
const v = (cls, o = {}) => `<div class="${X}v ${cls}">${B({ pre: X, ...o })}</div>`;

const hub = `<section class="${N}hub" data-tb aria-labelledby="${N}hub-k"><h4 id="${N}hub-k">${ico.schild.replace(N + "ico", N + "ico")} Toestemming voor de AI-dienst</h4><p>Je vraag en de meegestuurde context gaan via de server van de Hub naar Anthropic (Claude), een Amerikaanse AI-dienst. Daar wordt het antwoord gemaakt. De assistent boekt niets en ziet je administratie niet.</p><button type="button" class="btn btn-primary" data-tb-hub>Ik geef toestemming</button><p class="note ${N}log" data-tb-log aria-live="polite"></p></section>`;

export const sectie = {
  titel: "Toestemmingsblok",
  doel: "Het blok waarin een mens toestemming geeft, per recht en terug te nemen: in de winkel een eigen verplicht vinkje per recht met gevarenklasse Hoog, een schakelaar per optioneel recht (standaard uit), daarna een tweede stap met de samenvatting *toegestaan / niet toegestaan* vóór Installeren. Niets staat vooraf aangevinkt. Gedrag (geen props): een stapper *1 Toestaan · 2 Installeren* met `aria-current`, bij elke stapwissel gaat de focus naar de kop, en *Verder naar installeren* blijft uit (met slot en reden via `aria-describedby`) tot elk recht met klasse Hoog is aangevinkt, en bij een blokkade. Bestaand component in de app (apps/web/src/paginas/winkel/Toestemming.tsx, exports Toestemming en ToestemmingVanWinkel), nog niet in packages/ui en tot nu zonder catalogussectie. Toestemming wordt nu op vier plekken los gebouwd: dit winkelblok (gebruikt in apps/web/src/paginas/winkel/WinkelPagina.tsx en OntwikkelaarScherm.tsx), `Toestemming` in apps/web/src/gemeenschap/AssistentPage.tsx (ook in AssistentInstellingen.tsx) en apps/web/src/paginas/ToestemmingDialoog.tsx (AI per functie, gebruikt in AiCentrum.tsx, InkoopPagina.tsx, GegevensImportPagina.tsx en useAiTaak.tsx), en de lokale functie `Toestemming` in apps/web/src/paginas/cloud/DesktopAanmelden.tsx (toestemming om de desktop met het account aan te melden, met het e-mailadres en *meer…*); samen 11 bestanden. Die vierde plek heeft dezelfde vorm (één toestemming, waar het heen gaat, toestaan of weigeren) en hoort bij een gedeeld blok. Het onderscheidt zich van Selectievakje en Schakelaar (losse invoer), van Controleoverzicht (vóór verzenden naar buiten) en van Actiedialoog.",
  kandidaat: false,
  bronbestand: "apps/web/src/paginas/winkel/Toestemming.tsx",
  exports: ["Toestemming", "ToestemmingVanWinkel"],
  props: [
    ["scherm", "UitbreidingToestemmingsscherm", "Verplicht (Toestemming). Het privacylabel met de rechten (`apartAanvinken`, `optioneel`, `omschrijving`), versie, niveau, `blokkades`, `magInstalleren`, `waarschuwing`, `ontwikkelaar` en `verseCodeBijInstalleren`."],
    ["onNiet", "() => void", "Verplicht (beide exports). *Niet toestaan* in stap 1 en stap 2."],
    ["onInstalleer", "(keuzes: UitbreidingToestemmingskeuzes) => Promise<GeinstalleerdeUitbreiding>", "Verplicht (Toestemming). Krijgt `{ aangevinkt, optioneelAan }`; de verse code vraagt de poort zelf. Een fout wordt de kritieke melding *Installeren is mislukt*."],
    ["onGelukt", "(installatie: GeinstalleerdeUitbreiding, naam: string) => void", "Verplicht (beide exports). Na een geslaagde installatie."],
    ["administratieId, uitbreidingId, versie", "number, string, string", "Verplicht (ToestemmingVanWinkel). Laadt het scherm via de poort, met laden (skelet), *geen recht* (lege toestand) en een laadfout met opnieuw proberen."],
  ],
  staten: [
    staat("Niets aangevinkt: Verder uit met reden", B({ stap: 1 }), "Stap 1. Elk recht met gevarenklasse Hoog heeft een eigen vinkje; *Verder* is uit en verwijst met `aria-describedby` naar de reden met het slot. Probeer het: vink beide aan en ga verder."),
    staat("Alle verplichte rechten aangevinkt", B({ stap: 1, hoog: [true, true] }), "De reden verdwijnt en *Verder naar installeren* komt vrij. Het vinkje blijft terug te nemen; dan gaat de knop weer uit."),
    staat("Optionele rechten aan of uit", B({ stap: 1, hoog: [true, true], opt: [true, false] }), "Optionele rechten zijn schakelaars (`role=switch`), standaard uit; hier staat er één aan. De uitbreiding werkt ook zonder."),
    staat("Geblokkeerd (kritiek, met redenen)", B({ stap: 1, blok: true, ontw: true }), "Bij een blokkade staat een kritieke melding met elke reden (teksten uit de app) en blijft *Verder* uit, ook als alles is aangevinkt. De pil *Ontwikkelaarspakket van schijf* hoort bij de ontwikkelaarsmodus."),
    staat("Stap 2: samenvatting vóór installeren", B({ stap: 2, hoog: [true, true], opt: [true, false] }), "Twee lijsten *Toegestaan* en *Niet toegestaan* (vanaf ongeveer 460 px naast elkaar), de verse code en het auditlog. Probeer *Installeren*: de knop toont *Installeren…* en alle knoppen staan uit; dit voorbeeld eindigt de eerste keer met de fout, daarna met de melding van gelukt."),
    staat("Stap 2: bezig", B({ stap: 2, hoog: [true, true], bezig: true }), "Tijdens het installeren staan alle drie de knoppen uit en heeft de hoofdknop `aria-busy`."),
    staat("Stap 2: fout", B({ stap: 2, hoog: [true, true], fout: true }), "De fout komt als kritieke melding boven de knoppen; de keuzes blijven staan en opnieuw proberen kan direct. De fouttekst is een voorbeeld."),
    staat("Zelfde vorm: AI per functie", aiBlok(), "Uit `ToestemmingDialoog`: wat er wordt verstuurd (functie, gegevensklasse, het niveau als keuzelijst, promptversie, de taakinstructie uit `ai/prompts/01-bankomschrijving-opschonen.md`) met de locatieregel *Deze dienst draait in …* (weg bij Lokaal; probeer de keuzelijst) en één vinkje *Ik heb gelezen wat er wordt verstuurd.* vóór *Toestemming geven* (AI-ZICHT-1). Toestemming geldt per functie. De niveaus in de lijst, de aanbieder en de promptversie zijn voorbeelden; de systeemprompt is weggelaten."),
    staat("Zelfde vorm: de assistent in de Hub", hub, "Uit `AssistentPage.tsx`: één toestemming met de bestemming in gewone taal (tekst ingekort); de knop toont hier alleen een voorbeeldregel. Nu een eigen opmaak in een infovlak; een gedeeld blok geeft alle vier dezelfde opbouw."),
  ],
  verbeterpunten: [
    "Voorstel: één gedeeld blok in packages/ui voor de vier bouwsels (winkel, AI per functie, assistent, desktop aanmelden), met dezelfde regels: nooit vooraf aangevinkt, toestemming per recht of per functie, de knop uit met een zichtbare reden.",
    "Voorstel: het optionele recht als de gedeelde Schakelaar en het verplichte vinkje als het gedeelde Selectievakje, zodat de 44 px-zone en de focusring overal gelijk zijn (nu `size-5`, `size-4` en `min-h-11` door elkaar).",
    "Voorstel: de samenvatting van stap 2 en het blok *Wat wordt verstuurd* als één patroon, zodat de gebruiker altijd ziet waar gegevens heen gaan voordat hij bevestigt (I7, AI-ZICHT-1).",
  ],
};

const telefoon = () => {
  const id = `${X}blad-${++teller}`;
  return `<div class="${X}tel ${X}open"><div class="${X}achter"><h4>${NAAM}</h4><p>Kassabonnen van uw winkel als concept in de inbox.</p><button type="button" class="btn btn-primary" data-tb-blad aria-expanded="true" aria-controls="${id}">Installeren</button></div><div class="${X}sluier" aria-hidden="true"></div><div class="${X}blad" id="${id}" role="dialog" aria-modal="false" aria-labelledby="${id}-k"><span class="${X}greep" aria-hidden="true"></span><div class="${X}bladkop"><h4 id="${id}-k" tabindex="-1">${NAAM} installeren</h4><button type="button" class="${X}sluit" data-tb-blad aria-expanded="true" aria-controls="${id}" aria-label="Sluiten">×</button></div><div class="${X}rol">${B({ pre: X, cls: X + "teken" })}</div></div></div>`;
};

export const varianten = [
  variant("Vinkje dat zich tekent", v(X + "teken"), "De standaard. Het vinkje tekent zich in 180 ms in het vakje, de schakelaar glijdt in 150 ms en *Verder* wisselt rustig van uit naar aan; de reden met het slot valt zacht in als zij terugkomt. Geen effect buiten het element (familie *selecteren*)."),
  variant("Rij wisselt van toon", v(X + "toon"), "Elk recht met klasse Hoog staat in een aandachtsrij met *Nog bevestigen*; na het vinkje vloeit de rij in 200 ms over naar blauw met *Bevestigd* op dezelfde plek. Kleur én tekst, nooit alleen kleur."),
  variant("Teller van bevestigingen", v(X + "teller", { tel: true }), "Boven de rechten staat *0 van 2 bevestigd*; het getal rolt kort (180 ms) in de richting van de wijziging en wordt voorgelezen (`aria-live`)."),
  variant("Verder legt uit wat ontbreekt", v(X + "uitleg", { aria: true }), "*Verder* staat met `aria-disabled` in plaats van `disabled`, zodat ook een toetsenbord- of schermlezergebruiker hem bereikt. Een tik markeert zacht de rechten die nog open staan, zet de reden in een aandachtsvlak en zet de focus op het eerste open vinkje. Er wordt niets doorgelaten."),
  variant("Live samenvatting naast de keuzes", v(X + "livev", { live: true, hoog: [false, false] }), "Bij genoeg breedte (container vanaf 640 px) staat naast de keuzes een vaste kolom *Wat u nu toestaat*; een schakelaar verplaatst het recht in 220 ms naar zijn nieuwe plek (FLIP, alleen `transform`). Smaller staat de kolom eronder. Stap 2 blijft de controle vóór Installeren."),
  variant("Glijdende stapmarkering", v(X + "stappen", { stapbalk: true }), "Een lijn onder de stapper glijdt in 250 ms naar *Installeren*; de inhoud van de stap schuift 8 px mee in de richting van de stap en vloeit in. Vink beide rechten aan en ga verder, en weer terug."),
  variant("Installeren met ring en vinkje", v(X + "inst", { stap: 2, hoog: [true, true], opt: [false, true], uitkomst: "gelukt" }), "Stap 2: tijdens het installeren draait een ring in de knop (alleen zolang het duurt); daarna tekent zich een vinkje met *Geïnstalleerd* en na 3 s keert de knop terug. De knop staat zolang op `aria-disabled`, zodat de focus erop blijft; zonder beweging staat het vinkje er direct. Een volgende poging toont de fout, die zacht invalt."),
  variant("Onderblad op de telefoon", telefoon(), "De telefoonvorm: het blok komt als onderblad uit de onderrand (260 ms) met een lichte sluier; de inhoud scrolt en de knoppen staan vast onderaan, onder elkaar. Sluiten met ×, Escape of de knop *Installeren* op de pagina erachter; de focus gaat mee, en bij *Verder* naar de kop van het blad."),
];

// Het verplichte recht staat in het privacylabel; zet het attribuut ook in de varianten en het telefoonblad.
for (let i = 0; i < varianten.length; i++) varianten[i] = metVerplicht(varianten[i]);
