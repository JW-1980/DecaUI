// Kandidaat-component Avatar: rond personenbeeld met initialen, statuspunt en groep. Ontwerp, geen implementatie
// in packages/ui (§2.1). De Hub heeft nu een eigen Avatar in apps/web/src/gemeenschap/componenten.tsx.
import { variant, staat } from "../runtime.mjs";

const initialen = (naam) => {
  const w = String(naam || "").trim().split(/\s+/).filter(Boolean);
  if (!w.length) return "";
  if (w.length === 1) return w[0].slice(0, 2).toUpperCase();
  return (w[0][0] + w[w.length - 1][0]).toUpperCase();
};
const PERSOON =
  '<svg viewBox="0 0 24 24" width="55%" height="55%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
const STAND = { online: "online", afwezig: "afwezig", bezig: "niet storen", offline: "offline" };
const TONEN = ["t1", "t2", "t3", "t4"];
const toon = (naam) => TONEN[[...String(naam || "")].reduce((a, c) => a + c.charCodeAt(0), 0) % TONEN.length];

/** Eén avatar. Zonder naam: persoonpictogram met een neutrale tint en de naam "Onbekende gebruiker". */
const av = (naamRuw, { s = 40, status = "", cls = "", extra = "", naamTekst = true } = {}) => {
  const naam = String(naamRuw || "").trim();
  const ini = initialen(naam);
  const label = `${naam || "Onbekende gebruiker"}${status ? `, ${STAND[status]}` : ""}`;
  return `<span class="nw-avatar-av nw-avatar-${naam ? toon(naam) : "leeg"} ${cls}" style="--s:${s}px" role="img" aria-label="${label}"${extra}><span class="nw-avatar-tekst" aria-hidden="true">${ini || PERSOON}</span>${status ? `<i class="nw-avatar-dot nw-avatar-${status}" aria-hidden="true"></i>` : ""}</span>`;
};
const rij = (naam, status, sub) =>
  `<div class="nw-avatar-rij">${av(naam, { s: 40, status })}<div class="nw-avatar-wie"><strong>${naam}</strong><span>${sub}</span></div></div>`;

const MENSEN = ["Sanne de Vries", "Mehmet Yıldız", "Fleur Bakker", "Jeroen Smit", "Anouk Visser", "Thijs de Boer", "Lotte Mulder", "Ruben Kok"];
/** Groep: lijst van avatars, laatste is de teller "+n". */
const groep = (n = 4, extra = 3, { s = 36, cls = "", label = "" } = {}) =>
  `<ul class="nw-avatar-groep ${cls}" style="--s:${s}px" aria-label="${label || `Deelnemers: ${n + extra} personen`}">${MENSEN.slice(0, n)
    .map((m, i) => `<li style="--i:${i}">${av(m, { s })}</li>`)
    .join("")}${extra ? `<li style="--i:${n}"><span class="nw-avatar-av nw-avatar-plus" style="--s:${s}px" role="img" aria-label="en ${extra} anderen"><span aria-hidden="true">+${extra}</span></span></li>` : ""}</ul>`;

export const css = `
.nw-avatar-av { position: relative; flex: none; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; width: var(--s, 40px); height: var(--s, 40px); border-radius: 50%; font-weight: 600; font-size: calc(var(--s, 40px) * .38); line-height: 1; letter-spacing: .01em; user-select: none; }
.nw-avatar-t1 { background: #dce9ff; color: #00288e; }
.nw-avatar-t2 { background: #ede9fe; color: #4c1d95; }
.nw-avatar-t3 { background: #d1fae5; color: #065f46; }
.nw-avatar-t4 { background: #fef3c7; color: #78350f; }
.nw-avatar-leeg { background: var(--surface-container); color: var(--on-surface-variant); border: 1px dashed var(--outline); }
.nw-avatar-plus { background: var(--surface-lowest); color: var(--on-surface); border: 1px solid var(--outline); font-size: calc(var(--s, 40px) * .34); }
.nw-avatar-tekst { display: inline-flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
.nw-avatar-dot { position: absolute; right: -1px; bottom: -1px; box-sizing: border-box; width: max(9px, calc(var(--s, 40px) * .28)); height: max(9px, calc(var(--s, 40px) * .28)); border-radius: 50%; border: 2px solid var(--surface-lowest); }
.nw-avatar-online { background: #047857; }
.nw-avatar-afwezig { background: #b45309; }
.nw-avatar-bezig { background: #b91c1c; }
.nw-avatar-bezig::after { content: ""; position: absolute; left: 18%; right: 18%; top: calc(50% - 1px); height: 2px; background: #fff; border-radius: 1px; }
.nw-avatar-offline { background: var(--surface-lowest); border-color: var(--outline); }
.nw-avatar-rij { display: flex; align-items: center; gap: 12px; min-height: 44px; min-width: 0; }
.nw-avatar-wie { display: grid; min-width: 0; line-height: 1.3; }
.nw-avatar-wie strong { font-size: .9rem; overflow-wrap: anywhere; }
.nw-avatar-wie span { font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.nw-avatar-maten { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 16px 18px; }
.nw-avatar-maat { display: grid; justify-items: center; gap: 6px; font-size: .72rem; color: var(--on-surface-variant); }
.nw-avatar-lijst { display: grid; gap: 4px; }
.nw-avatar-groep { display: flex; align-items: center; margin: 0; padding: 0; list-style: none; max-width: 100%; }
.nw-avatar-groep li + li { margin-left: calc(var(--s, 36px) * -.17); }
.nw-avatar-groep .nw-avatar-av { box-shadow: 0 0 0 2px var(--surface-lowest); }
.nw-avatar-focus { outline: 3px solid var(--primary); outline-offset: 2px; }
.nw-avatar-ctx { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; }
.nw-avatar-ctx > span { font-size: .85rem; min-width: 0; overflow-wrap: anywhere; }
.nw-avatar-smal { max-width: 260px; }
.nw-avatar-smal .nw-avatar-wie span { font-size: .72rem; }

/* Varianten */
.im-x-avatar-rij { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; min-width: 0; }
.im-x-avatar-uitleg { font-size: .85rem; min-width: 0; overflow-wrap: anywhere; display: grid; line-height: 1.35; }
.im-x-avatar-uitleg small { color: var(--on-surface-variant); font-size: .75rem; }
/* 1. Bezig-ring */
.im-x-avatar-ring { position: relative; display: inline-flex; flex: none; padding: 4px; border-radius: 50%; isolation: isolate; }
.im-x-avatar-ring::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 50%; background: conic-gradient(from 0deg, #316bf3, #dbe6fd 40%, #7c3aed 70%, #316bf3); -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px)); mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px)); animation: im-x-avatar-draai 3.2s linear infinite; }
@keyframes im-x-avatar-draai { to { transform: rotate(360deg); } }
/* 2. Puls van het statuspunt */
.im-x-avatar-live .nw-avatar-dot { z-index: 1; }
.im-x-avatar-live .nw-avatar-dot::before { content: ""; position: absolute; inset: -2px; border-radius: 50%; background: #047857; opacity: 0; animation: im-x-avatar-puls 2.6s cubic-bezier(.2,.8,.2,1) infinite; }
@keyframes im-x-avatar-puls { 0% { transform: scale(1); opacity: .55; } 70%, 100% { transform: scale(2.6); opacity: 0; } }
/* 3. Uitwaaierende groep */
.im-x-avatar-waaier { position: relative; display: block; margin: 0; padding: 0; list-style: none; height: var(--s, 36px); width: calc(var(--s, 36px) + 4 * var(--max, 38px)); max-width: 100%; --stap: 29px; }
.im-x-avatar-waaier.im-uit { --stap: var(--max, 38px); }
.im-x-avatar-waaier li { position: absolute; left: 0; top: 0; transform: translateX(calc(var(--i) * var(--stap))); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-avatar-waaier .nw-avatar-av { box-shadow: 0 0 0 2px var(--surface-lowest); }
/* 4. Profielkaart */
.im-x-avatar-knop { display: inline-flex; padding: 0; border: 0; border-radius: 50%; background: transparent; cursor: pointer; min-width: 44px; min-height: 44px; align-items: center; justify-content: center; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.im-x-avatar-knop:hover { transform: scale(1.06); }
.im-x-avatar-knop:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.im-x-avatar-kaart { margin-top: 10px; max-width: 100%; box-sizing: border-box; padding: 12px 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: linear-gradient(180deg, #f3f6ff, #fff); animation: im-x-avatar-in .35s cubic-bezier(.2,.8,.2,1); transform-origin: top left; }
.im-x-avatar-kaart[hidden] { display: none; }
.im-x-avatar-kaart p { margin: 4px 0 0; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
@keyframes im-x-avatar-in { from { opacity: 0; transform: translateY(-6px) scale(.97); } to { opacity: 1; transform: none; } }
/* 5. Typt */
.im-x-avatar-typt { display: inline-flex; align-items: center; gap: 4px; padding: 10px 14px; border-radius: 16px 16px 16px 4px; background: var(--surface-container); }
.im-x-avatar-typt i { width: 6px; height: 6px; border-radius: 50%; background: #316bf3; animation: im-x-avatar-stip 1.2s ease-in-out infinite; }
.im-x-avatar-typt i:nth-child(2) { animation-delay: .18s; }
.im-x-avatar-typt i:nth-child(3) { animation-delay: .36s; }
@keyframes im-x-avatar-stip { 0%, 60%, 100% { transform: translateY(0); opacity: .45; } 30% { transform: translateY(-4px); opacity: 1; } }
/* 6. Voortgangsring */
@property --im-x-avatar-p { syntax: "<number>"; inherits: false; initial-value: 0; }
.im-x-avatar-voort { --im-x-avatar-p: 72; position: relative; display: inline-flex; flex: none; padding: 5px; border-radius: 50%; background: conic-gradient(#316bf3 calc(var(--im-x-avatar-p) * 1%), #dbe6fd 0); animation: im-x-avatar-vul 1.6s cubic-bezier(.2,.8,.2,1) backwards; }
.im-x-avatar-voort .nw-avatar-av { box-shadow: 0 0 0 3px var(--surface-lowest); }
@keyframes im-x-avatar-vul { from { --im-x-avatar-p: 0; } }
/* 7. Zwevend licht */
.im-x-avatar-licht { position: relative; display: inline-flex; flex: none; border-radius: 50%; padding: 6px; transition: transform .25s ease-out; }
.im-x-avatar-licht::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(49,107,243,.35), transparent 70%); opacity: 0; transition: opacity .25s; pointer-events: none; }
.im-x-avatar-licht:hover::before, .im-x-avatar-licht:focus-within::before { opacity: 1; }
/* 8. Binnenkomend */
.im-x-avatar-komt li { animation: im-x-avatar-komt .6s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * .5s); }
@keyframes im-x-avatar-komt { from { opacity: 0; transform: translateX(-10px) scale(.7); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .im-x-avatar-ring::before, .im-x-avatar-live .nw-avatar-dot::before, .im-x-avatar-typt i, .im-x-avatar-komt li, .im-x-avatar-voort, .im-x-avatar-kaart { animation: none !important; } .im-x-avatar-waaier li { transition: none; } }
`;

export const js = `(() => {
  const open = new WeakSet();
  let laatste = null;
  const sluit = (fig) => {
    fig.querySelectorAll('[data-im-av-wissel][aria-expanded="true"]').forEach((k) => {
      k.click(); k.focus({ preventScroll: true });
    });
  };
  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-im-av-wissel]");
    if (!k) return;
    const doel = document.getElementById(k.getAttribute("aria-controls"));
    if (!doel) return;
    const aan = k.getAttribute("aria-expanded") !== "true";
    k.setAttribute("aria-expanded", String(aan));
    if (k.dataset.imAvSoort === "kaart") doel.hidden = !aan; else doel.classList.toggle("im-uit", aan);
    if (k.dataset.imAvTekst) k.textContent = aan ? k.dataset.imAvTekst.split("|")[1] : k.dataset.imAvTekst.split("|")[0];
    const fig = k.closest("figure");
    if (fig) { if (aan) { open.add(fig); laatste = fig; } else open.delete(fig); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    let fig = e.target.closest && e.target.closest("figure");
    if (!fig && laatste && open.has(laatste)) fig = laatste;
    if (fig && open.has(fig)) sluit(fig);
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll('[data-im-av-wissel][aria-expanded="true"]').forEach((k) => k.click());
  });
})();`;

const sanne = "Sanne de Vries";

export const sectie = {
  titel: "Avatar",
  doel: "Toont een persoon of partij als rond beeld met initialen, optioneel met een statuspunt, als groep die overlapt met een teller of als neutrale terugval zonder naam. Nog geen component in packages/ui; nu alleen als losse `Avatar` in de Hub gebouwd (5 bestanden, o.a. apps/web/src/gemeenschap/componenten.tsx, apps/web/src/gemeenschap/RoomsPage.tsx), met alleen `naam` en `size` en zonder status of groep.",
  props: [
    ["naam", "string | null", "Naam waaruit de initialen volgen (eerste letter van de eerste en laatste naam; één woord geeft twee letters). Zonder naam toont het component een persoonpictogram."],
    ["afbeelding", "string?", "Optionele foto; bij een laadfout vallen de initialen terug. Alt-tekst is altijd de naam, nooit de bestandsnaam."],
    ["grootte", "'xs' | 's' | 'm' | 'l' | 'xl' | number", "Maat in pixels: 24, 32, 40, 56 of 72; standaard 40. Het lettertype schaalt mee."],
    ["status", "'online' | 'afwezig' | 'bezig' | 'offline'", "Statuspunt rechtsonder. De stand zit ook in de toegankelijke naam en nooit alleen in kleur: bezig heeft een streep, offline een leeg punt."],
    ["toon", "'t1' | 't2' | 't3' | 't4'", "Tint van het vlak. Standaard afgeleid van de naam, zodat dezelfde persoon overal dezelfde kleur houdt."],
    ["AvatarGroep", "{ personen; max?: number; grootte? }", "Overlappende rij; boven `max` volgt een teller (+3) met `aria-label=\"en 3 anderen\"`. De lijst is een echte `<ul>` met label."],
    ["Toegankelijkheid", "role=img", "`aria-label` met naam en stand; de letters zijn `aria-hidden`. Staat de naam al als tekst ernaast, geef dan `decoratief` mee zodat hij niet dubbel wordt voorgelezen."],
  ],
  staten: [
    staat(
      "Maten",
      `<div class="nw-avatar-maten">${[[24, "24"], [32, "32"], [40, "40"], [56, "56"], [72, "72"]].map(([s, t]) => `<div class="nw-avatar-maat">${av(sanne, { s })}<span>${t} px</span></div>`).join("")}</div>`,
      "Vijf maten met initialen uit de naam; het lettertype schaalt mee en blijft leesbaar (contrast AA op de zachte tint).",
    ),
    staat(
      "Met statuspunt",
      `<div class="nw-avatar-lijst">${rij(sanne, "online", "Online")}${rij("Mehmet Yıldız", "afwezig", "Afwezig tot 14:00")}${rij("Fleur Bakker", "bezig", "Niet storen")}${rij("Jeroen Smit", "offline", "Laatst gezien gisteren")}</div>`,
      "De stand staat ook als tekst en in de naam voor schermlezers; het punt verschilt in vorm (streep, leeg), niet alleen in kleur.",
    ),
    staat(
      "Groep met teller",
      `<div class="nw-avatar-ctx">${groep(4, 3)}<span>7 deelnemers aan Experthulp</span></div>`,
      "De avatars overlappen met een witte rand; de teller +3 is een eigen element met `aria-label`. Maximaal vier getoond, de rest in de teller.",
    ),
    staat(
      "Terugval zonder naam",
      `<div class="nw-avatar-ctx">${av(null, { s: 40 })}<span>Onbekende gebruiker</span>${av("", { s: 32 })}${av("  ", { s: 24 })}</div>`,
      "Zonder naam (leeg, `null` of alleen spaties) een persoonpictogram met een gestippelde rand; nooit een lege cirkel of de letters 'undefined'.",
    ),
    staat(
      "Focus en in context",
      `<div class="nw-avatar-ctx"><span class="nw-avatar-focus" style="border-radius:50%;display:inline-flex">${av("Anouk Visser", { s: 40, status: "online" })}</span><span>Anouk Visser heeft een bericht gestuurd</span></div><div class="nw-avatar-smal" style="margin-top:12px">${rij("Thijs de Boer", "online", "Boekhouder, Bakkerij De Korenschoof BV")}</div>`,
      "Is de avatar bedienbaar (opent een profiel), dan staat hij in een knop met zichtbare focusring en een raakdoel van minimaal 44 px. Op 320 px breekt de ondertitel af in plaats van uit het vak te lopen.",
    ),
  ],
  verbeterpunten: [
    "De Hub heeft nu één kleur voor iedereen en geen status; één component geeft elke persoon een vaste tint en een stand die ook als tekst bestaat.",
    "Groep met teller, terugval zonder naam en laadfout van een foto zitten standaard in het component in plaats van per scherm opnieuw te worden bedacht.",
    "Eén `aria-label` met naam en stand voorkomt dat schermlezers losse letters ('S V') voorlezen of de naam dubbel noemen.",
  ],
};

const typt = `<div class="im-x-avatar-rij">${av("Fleur Bakker", { s: 40, status: "online" })}<div class="im-x-avatar-typt" role="status" aria-label="Fleur Bakker is aan het typen"><i></i><i></i><i></i></div></div>`;

export const varianten = [
  variant(
    "Bezig-ring",
    `<div class="im-x-avatar-rij"><span class="im-x-avatar-ring">${av(sanne, { s: 56 })}</span><div class="im-x-avatar-uitleg"><strong>Sanne de Vries</strong><small>Verwerkt de bankmutaties</small></div></div>`,
    "Een zachte blauwe ring draait rond de avatar zolang de persoon bezig is; de tekst ernaast zegt hetzelfde, dus de ring is aanvulling en geen enige aanwijzing.",
  ),
  variant(
    "Levende stand",
    `<div class="im-x-avatar-rij im-x-avatar-live">${av("Mehmet Yıldız", { s: 56, status: "online" })}<div class="im-x-avatar-uitleg"><strong>Mehmet Yıldız</strong><small>Online sinds 08:12</small></div></div>`,
    "Het groene statuspunt zendt een rustige ring uit en toont zo dat de verbinding live is; de stand staat ook in tekst en in de naam voor schermlezers.",
  ),
  variant(
    "Waaier",
    `<div style="display:grid;gap:10px;min-width:0"><ul class="im-x-avatar-waaier" id="im-x-avatar-waaier" style="--s:36px;--max:38px" aria-label="Deelnemers: 8 personen">${MENSEN.slice(0, 4).map((m, i) => `<li style="--i:${i}">${av(m, { s: 36 })}</li>`).join("")}<li style="--i:4"><span class="nw-avatar-av nw-avatar-plus" style="--s:36px" role="img" aria-label="en 4 anderen"><span aria-hidden="true">+4</span></span></li></ul><button type="button" class="btn btn-secondary" data-im-av-wissel data-im-av-tekst="Deelnemers uitspreiden|Deelnemers bundelen" aria-expanded="false" aria-controls="im-x-avatar-waaier" style="min-height:44px;justify-self:start">Deelnemers uitspreiden</button></div>`,
    "De overlappende groep waaiert op een klik uit, zodat elk gezicht los zichtbaar is (alleen transform); de knop heeft `aria-expanded`.",
  ),
  variant(
    "Profielkaart",
    `<div style="min-width:0"><button type="button" class="im-x-avatar-knop" data-im-av-wissel data-im-av-soort="kaart" aria-expanded="false" aria-controls="im-x-avatar-kaart">${av("Thijs de Boer", { s: 48, status: "online" })}</button><div class="im-x-avatar-kaart" id="im-x-avatar-kaart" role="group" aria-label="Profiel van Thijs de Boer" hidden><strong>Thijs de Boer</strong><p>Boekhouder, Bakkerij De Korenschoof BV</p><p>Beantwoordt berichten binnen een uur. Escape sluit de kaart.</p></div></div>`,
    "Tik op de avatar voor een profielkaart die zacht openklapt; Escape sluit en de focus keert terug. Dit is de bedienbare vorm met 44 px raakdoel.",
  ),
  variant("Typt een bericht", typt, "Drie punten golven rustig naast de avatar zolang iemand typt; de live-regio zegt hetzelfde in woorden."),
  variant(
    "Voortgangsring",
    `<div class="im-x-avatar-rij"><span class="im-x-avatar-voort">${av("Lotte Mulder", { s: 56 })}</span><div class="im-x-avatar-uitleg"><strong>Lotte Mulder</strong><small>Profiel 72% compleet</small></div></div>`,
    "De ring vult zich tot het percentage dat ook als tekst ernaast staat, bijvoorbeeld de volledigheid van een profiel of de afhandeling van de taken van die persoon.",
  ),
  variant(
    "Zwevend licht",
    `<div class="im-x-avatar-rij"><span class="im-x-avatar-licht" data-im-spot data-im-tilt="8">${av("Anouk Visser", { s: 64, status: "online" })}</span><div class="im-x-avatar-uitleg"><strong>Anouk Visser</strong><small>Beweeg de aanwijzer over de avatar</small></div></div>`,
    "Een zachte lichtvlek en lichte kanteling volgen de aanwijzer; zonder aanwijzer staat de avatar gewoon stil, zonder gloed; bij aanwijzen of tikken verschijnt het licht.",
  ),
  variant(
    "Binnenkomende deelnemers",
    `<div class="im-x-avatar-rij"><ul class="nw-avatar-groep im-x-avatar-komt" style="--s:36px" aria-label="Deelnemers: 6 personen">${MENSEN.slice(0, 4).map((m, i) => `<li style="--i:${i}">${av(m, { s: 36 })}</li>`).join("")}<li style="--i:4"><span class="nw-avatar-av nw-avatar-plus" style="--s:36px" role="img" aria-label="en 2 anderen"><span aria-hidden="true">+2</span></span></li></ul><div class="im-x-avatar-uitleg"><strong>6 deelnemers</strong><small>Sluiten één voor één aan, de rest in de teller</small></div></div>`,
    "Deelnemers schuiven een voor een de groep in, één keer; het aantal in tekst blijft staan. Met de knop Opnieuw afspelen zie je het nog eens.",
  ),
];
