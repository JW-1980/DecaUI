// Sectie Beoordelingssamenvatting (bestaand component in apps/web: `BeoordelingRegel` in
// apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx). Ontwerpverkenning (CLAUDE.md §2.1, §4.12): de toestanden tonen het
// gedrag van de code (één ster, gemiddelde in tienden, aantal in enkelvoud of meervoud, of "Nog geen beoordelingen");
// de varianten zijn een laag erop. Geen verdeling per ster (PLUGINPLATFORM-FO §8.1). Alle gegevens zijn verzonnen.
import { variant, staat } from "../runtime.mjs";

const N = "nw-beoordelingssamenvatting-";
const X = "im-x-beoordelingssamenvatting-";
let teller = 0;

const PUNTEN = "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2";
const ster = (cls = `${N}ster`) => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polygon points="${PUNTEN}"/></svg>`;
// Het gemiddelde komt van de server in tienden (47 = 4,7); de interface rondt niet opnieuw af.
const tien = (g) => `${Math.floor(g / 10)},${g % 10}`;
const aantalTekst = (n) => (n === 1 ? "1 beoordeling" : `${n} beoordelingen`);
const geen = `<span class="${N}geen">Nog geen beoordelingen</span>`;
const regel = (g, n, cls = "") =>
  g == null || n === 0
    ? geen
    : `<span class="${N}regel${cls ? " " + cls : ""}">${ster()}<span class="${N}gem" data-bs-gem>${tien(g)}</span><span class="${N}aantal" data-bs-aantal>(${aantalTekst(n)})</span></span>`;
// Compact in een tegel: alleen ster, getal en aantal; de schermlezer krijgt de volle tekst.
const compact = (g, n, cls = "") =>
  `<span class="${N}regel ${N}compact${cls ? " " + cls : ""}">${ster()}<span class="${N}gem">${tien(g)}</span><span class="${N}aantal" aria-hidden="true">(${n})</span><span class="${N}sr">, ${aantalTekst(n)}</span></span>`;
const kaart = (kop, naam, inhoud) =>
  `<div class="${N}kaart"><p class="${N}kop">${kop}</p><p class="${N}naam">${naam}</p>${inhoud}</div>`;
const knopX = (tekst, attr = "") => `<button type="button" class="${X}knop" ${attr}>${tekst}</button>`;
const pijl = `<svg class="${X}pijl" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>`;

export const css = `
/* ---------- toestanden ---------- */
.${N}kaart { min-width: 0; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}kop { margin: 0; font-size: .95rem; font-weight: 600; color: var(--on-surface); overflow-wrap: anywhere; }
.${N}naam { margin: 2px 0 8px; font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}regel { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 2px 4px; font-size: .85rem; line-height: 1.3; }
.${N}ster { flex: none; width: 14px; height: 14px; fill: currentColor; color: var(--primary); stroke: currentColor; stroke-width: 1.4; stroke-linejoin: round; }
.${N}gem { font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--on-surface); }
.${N}aantal { color: var(--on-surface-variant); white-space: nowrap; }
.${N}geen { font-size: .85rem; color: var(--on-surface-variant); }
.${N}sr, .${X}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}dl { margin: 0; display: grid; gap: 8px; }
.${N}rij { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 12px; padding-top: 8px; border-top: 1px solid var(--outline-variant); }
.${N}rij:first-child { padding-top: 0; border-top: 0; }
.${N}rij dt { font-size: .8rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}rij dd { margin: 0; }
.${N}tegels { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr)); gap: 8px; }
.${N}tegel { min-width: 0; min-height: 44px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); display: grid; gap: 4px; align-content: start; }
.${N}tegel p { margin: 0; font-size: .85rem; font-weight: 600; overflow-wrap: anywhere; }
.${N}compact { flex-wrap: nowrap; font-size: .8rem; }
.${N}compact .${N}ster { width: 12px; height: 12px; }

/* ---------- varianten: gemeenschappelijk ---------- */
.${X}kol { width: 100%; min-width: 0; display: grid; gap: 10px; justify-items: start; align-content: start; }
.${X}knoppen { display: flex; flex-wrap: wrap; gap: 8px; }
.${X}knop { min-height: 44px; max-width: 100%; padding: 8px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .82rem; font-weight: 600; line-height: 1.25; text-align: left; cursor: pointer; transition: background-color .15s, border-color .15s; }
.${X}knop:hover { background: var(--surface-low); border-color: var(--primary); }
.${X}knop:active { background: color-mix(in srgb, var(--primary) 10%, var(--surface-lowest)); }
.${X}knop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}knop[hidden], .${X}kol [hidden] { display: none !important; }
.${X}rij1 { width: 100%; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 12px; }
.${X}uit { font-size: .75rem; color: var(--on-surface-variant); }

/* 1. Getal rolt bij wijziging */
.${X}aantal, .${X}gem { display: inline-block; }
.${X}op { animation: ${X}op .18s ease-out; }
.${X}neer { animation: ${X}neer .18s ease-out; }
@keyframes ${X}op { from { opacity: 0; transform: translateY(45%); } to { opacity: 1; transform: none; } }
@keyframes ${X}neer { from { opacity: 0; transform: translateY(-45%); } to { opacity: 1; transform: none; } }

/* 2. Sterren vullen tot het gemiddelde */
.${X}sterrijen { position: relative; flex: none; display: inline-block; width: calc(var(--sz) * 5); height: var(--sz); }
.${X}leeg, .${X}rij { display: flex; }
.${X}leeg { position: absolute; inset: 0; }
.${X}leeg .${X}s { fill: transparent; stroke: var(--outline); }
.${X}vul { position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--sz) * 5 * var(--p)); overflow: hidden; animation: ${X}vul .7s cubic-bezier(.2,.7,.2,1) backwards; }
.${X}rij { flex: none; width: calc(var(--sz) * 5); animation: ${X}vulin .7s cubic-bezier(.2,.7,.2,1) backwards; }
.${X}rij .${X}s { fill: var(--primary); stroke: var(--primary); }
.${X}s { flex: none; width: var(--sz); height: var(--sz); stroke-width: 1.4; stroke-linejoin: round; }
@keyframes ${X}vul { from { transform: translateX(-100%); } }
@keyframes ${X}vulin { from { transform: translateX(calc(var(--p) * 100%)); } }
.${X}tekstrij { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; }
.${X}tekstrij .${N}regel { font-size: .85rem; }
.${X}tekstrij .${N}ster { display: none; }

/* 3. Toelichting klapt open */
.${X}uitkkop { width: 100%; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 12px; }
.${X}knopklein { display: inline-flex; align-items: center; gap: 6px; }
.${X}pijl { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s ease; }
.${X}open .${X}pijl { transform: rotate(180deg); }
.${X}paneel { width: 100%; display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .25s ease, opacity .25s ease, visibility .25s; }
.${X}open .${X}paneel { grid-template-rows: 1fr; opacity: 1; visibility: visible; }
.${X}binnen { min-height: 0; overflow: hidden; }
.${X}binnen p { margin: 0; padding: 10px 12px; border-left: 3px solid var(--primary); background: var(--surface-low); border-radius: 0 8px 8px 0; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }

/* 4. Alle versies of huidige hoofdversie */
.${X}seg { min-width: 0; margin: 0; padding: 0; border: 0; width: 100%; }
.${X}seg legend { padding: 0; margin-bottom: 6px; font-size: .78rem; font-weight: 600; color: var(--on-surface-variant); }
.${X}segbalk { position: relative; display: grid; grid-template-columns: 1fr 1fr; padding: 3px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); }
.${X}markering { position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc(50% - 3px); border-radius: 8px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); transition: transform .25s cubic-bezier(.2,.7,.2,1); }
.${X}segbalk:has(input[value="hoofd"]:checked) .${X}markering { transform: translateX(100%); }
.${X}segopt { position: relative; z-index: 1; min-height: 44px; display: grid; place-items: center; padding: 4px 8px; border-radius: 8px; text-align: center; font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); cursor: pointer; }
.${X}segopt:has(input:checked) { color: var(--primary); }
.${X}segopt input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.${X}segopt:has(input:focus-visible) { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${X}segregel { margin: 10px 0 0; min-height: 1.4em; }

/* 5. Ster springt eenmaal op (decoratief) */
.${X}tegels { width: 100%; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr)); gap: 8px; }
.${X}tegel { min-width: 0; min-height: 44px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); display: grid; gap: 4px; align-content: start; }
.${X}tegel p { margin: 0; font-size: .85rem; font-weight: 600; overflow-wrap: anywhere; }
.${X}spring { animation: ${X}spring .7s cubic-bezier(.2,.8,.2,1) .2s backwards; transform-origin: 50% 55%; }
.${X}spring2 { animation-delay: .32s; }
@keyframes ${X}spring { 0% { transform: scale(.6) rotate(-14deg); opacity: 0; } 55% { transform: scale(1.3) rotate(6deg); opacity: 1; } 100% { transform: none; } }

/* 6. Van "nog geen" naar de eerste beoordeling */
.${X}wisselvlak { display: grid; min-height: 26px; }
.${X}laag { grid-area: 1 / 1; align-self: center; transition: opacity .25s ease, transform .25s ease, visibility .25s; }
.${X}kol[data-s="geen"] .${X}l-een, .${X}kol[data-s="een"] .${X}l-geen { opacity: 0; transform: translateY(4px); visibility: hidden; }

/* 7. Ster met lichtstreep (decoratief), in de maat van de gewone regel */
.${X}streep { fill: #fff; opacity: .65; transform-box: fill-box; animation: ${X}streep .9s ease-in-out .3s backwards; }
@keyframes ${X}streep { from { transform: translateX(-16px) skewX(-20deg); } to { transform: translateX(46px) skewX(-20deg); } }

/* 8. Skelet naar inhoud */
.${X}laadvlak { position: relative; min-height: 26px; display: inline-flex; align-items: center; }
.${X}skelet { position: absolute; left: 0; top: 50%; width: min(11rem, 100%); height: 14px; margin-top: -7px; border-radius: 7px; background: var(--outline-variant); opacity: 0; visibility: hidden; }
.${X}laden .${X}skelet { opacity: 1; visibility: visible; animation: ${X}puls 1s ease-in-out infinite; }
.${X}laden .${X}inhoud { visibility: hidden; }
@keyframes ${X}puls { 50% { opacity: .45; } }
`;

export const js = `(() => {
  const X = "im-x-beoordelingssamenvatting-";
  const tien = (g) => Math.floor(g / 10) + "," + (g % 10);
  const aantalTekst = (n) => (n === 1 ? "1 beoordeling" : n + " beoordelingen");
  // Laat een getal kort in de richting van de wijziging rollen (100 tot 200 ms).
  const rol = (el, richting) => {
    if (!el) return;
    el.classList.remove(X + "op", X + "neer");
    void el.offsetWidth;
    el.classList.add(richting < 0 ? X + "neer" : X + "op");
  };
  const meld = (wortel, tekst) => { const l = wortel.querySelector("[data-bs-live]"); if (l) l.textContent = tekst; };

  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Element)) return;
    // 1. Een nieuwe beoordeling komt binnen: de server stuurt het nieuwe gemiddelde (hier nagebootst, HALF_UP in tienden).
    const erbij = e.target.closest("[data-bs-erbij]");
    if (erbij) {
      const w = erbij.closest("[data-bs-rol]");
      if (!w) return;
      const som = Number(w.dataset.som) + Number(erbij.dataset.bsErbij), n = Number(w.dataset.n) + 1;
      const g = Math.floor((20 * som + n) / (2 * n)), oud = Number(w.dataset.g);
      w.dataset.som = String(som); w.dataset.n = String(n); w.dataset.g = String(g);
      const gem = w.querySelector("[data-bs-gem]"), aantal = w.querySelector("[data-bs-aantal]");
      gem.textContent = tien(g);
      aantal.textContent = "(" + aantalTekst(n) + ")";
      rol(aantal, 1);
      if (g !== oud) rol(gem, g > oud ? 1 : -1);
      meld(w, "Gemiddelde nu " + tien(g) + " uit " + aantalTekst(n) + ".");
      return;
    }
    // 3. Toelichting.
    const uitk = e.target.closest("[data-bs-uitk-knop]");
    if (uitk) {
      const w = uitk.closest("[data-bs-uitk]");
      const open = !w.classList.contains(X + "open");
      w.classList.toggle(X + "open", open);
      uitk.setAttribute("aria-expanded", String(open));
      return;
    }
    // 6. Eerste beoordeling.
    const wissel = e.target.closest("[data-bs-wissel-knop]");
    if (wissel) {
      const w = wissel.closest("[data-bs-wissel]");
      zet(w, w.dataset.s === "geen" ? "een" : "geen");
      return;
    }
    // 8. Opnieuw laden.
    const laad = e.target.closest("[data-bs-laad-knop]");
    if (laad) laden(laad.closest("[data-bs-laad]"));
  });

  // 4. Alle versies of huidige hoofdversie.
  document.addEventListener("change", (e) => {
    const r = e.target;
    if (!(r instanceof HTMLInputElement) || !r.closest("[data-bs-seg]")) return;
    const w = r.closest("[data-bs-seg]");
    const g = Number(r.dataset.g), n = Number(r.dataset.n);
    const gem = w.querySelector("[data-bs-gem]"), aantal = w.querySelector("[data-bs-aantal]");
    const oud = Number(w.dataset.g || 0);
    gem.textContent = tien(g);
    aantal.textContent = "(" + aantalTekst(n) + ")";
    rol(aantal, 1);
    if (g !== oud) rol(gem, g > oud ? 1 : -1);
    w.dataset.g = String(g);
  });

  const zet = (w, s) => {
    w.dataset.s = s;
    const een = s === "een";
    w.querySelector("." + X + "l-een").setAttribute("aria-hidden", String(!een));
    w.querySelector("." + X + "l-geen").setAttribute("aria-hidden", String(een));
    w.querySelector("[data-bs-wissel-knop]").textContent = een ? "Voorbeeld: terug naar nog geen beoordelingen" : "Voorbeeld: de eerste beoordeling komt binnen";
    meld(w, een ? "Eerste beoordeling: 5,0 uit 1 beoordeling." : "Nog geen beoordelingen.");
  };
  const laden = (w) => {
    clearTimeout(w._t);
    w.classList.add(X + "laden");
    w.setAttribute("aria-busy", "true");
    meld(w, "Beoordelingen laden.");
    w._t = setTimeout(() => {
      w.classList.remove(X + "laden");
      w.removeAttribute("aria-busy");
      meld(w, "Beoordelingen geladen: 4,7 uit 23 beoordelingen.");
    }, 1000);
  };

  // Opnieuw afspelen zet de voorbeelden terug in hun beginstand.
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target;
    if (!(f instanceof Element)) return;
    f.querySelectorAll("[data-bs-rol]").forEach((w) => {
      w.dataset.som = "108"; w.dataset.n = "23"; w.dataset.g = "47";
      w.querySelector("[data-bs-gem]").textContent = "4,7";
      w.querySelector("[data-bs-aantal]").textContent = "(23 beoordelingen)";
      meld(w, "");
    });
    f.querySelectorAll("[data-bs-wissel]").forEach((w) => zet(w, "geen"));
    f.querySelectorAll("[data-bs-laad]").forEach((w) => { clearTimeout(w._t); w.classList.remove(X + "laden"); w.removeAttribute("aria-busy"); meld(w, ""); });
  });
})();`;

// Vijf sterren als losse figuur voor de variant met gedeeltelijke vulling.
const rijSterren = (cls) =>
  `<span class="${cls}">${[0, 1, 2, 3, 4].map(() => ster(`${X}s`)).join("")}</span>`;
const gevuld = (g, n) =>
  `<span class="${X}tekstrij"><span class="${X}sterrijen" style="--sz:14px;--p:${g / 50}" aria-hidden="true">${rijSterren(`${X}leeg`)}<span class="${X}vul"><span class="${X}rij">${[0, 1, 2, 3, 4].map(() => ster(`${X}s`)).join("")}</span></span></span>${regel(g, n)}</span>`;

const id = (naam) => `im-x-beoordelingssamenvatting-${naam}-${++teller}`;

export const sectie = {
  titel: "Beoordelingssamenvatting (gemiddelde met aantal)",
  doel:
    "Alleen-lezenregel die één ster, het gemiddelde in tienden en het aantal toont (`4,7 ★ (23 beoordelingen)`), of `Nog geen beoordelingen`. Gebruik haar op een aanbodkaart, in een lijst of naast een naam; niet om te beoordelen (dat is *Beoordeling*) en niet voor één recensie met tekst. Bestaat al als `BeoordelingRegel` in `apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx` en wordt 6 keer gebruikt in 5 bestanden (`Beoordelen.tsx`, `ExperthulpPage.tsx`, `GidsPage.tsx`, `HulpVragenPage.tsx`, `Prikbord.tsx`). De winkel toont de waardering nog als losse tekst (`Waardering: {waarde}`, `WinkelOverzicht.tsx`, `WinkelDetail.tsx`) en gebruikt het component dus niet. Geen verdeling per ster: `PLUGINPLATFORM-FO.md` §8.1 verbiedt dat; de server rekent het gemiddelde (HALF_UP in tienden), de interface rondt niet opnieuw af.",
  kandidaat: false,
  bronbestand: "apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx",
  exports: ["BeoordelingRegel"],
  props: [
    ["beoordeling", "Beoordelingssamenvatting | null | undefined", "De samenvatting uit `@boekhouder/chat-client`: `average` (tekst, `4,7`), `average_tenths` (geheel getal, `47`), `count` (aantal) en `comments` (de nieuwste toelichtingen; die toont deze regel niet, dat doet `BeoordelingLijst`). Zonder samenvatting, met `count` 0 of met `average` `null` staat er `Nog geen beoordelingen`."],
  ],
  staten: [
    staat(
      "Nog geen beoordelingen",
      kaart("Hulp bij je btw-aangifte", "Mila de Wit", regel(null, 0)),
      "`beoordeling` ontbreekt, `count` is 0 of `average` is `null`: één grijze tekst, geen ster. De tekst is `beo.geen`.",
    ),
    staat(
      "Eén beoordeling",
      kaart("Hulp bij je btw-aangifte", "Mila de Wit", regel(50, 1)),
      "Het aantal staat in het enkelvoud: `(1 beoordeling)`. Het gemiddelde heeft altijd één decimaal (`5,0`) en staat in `tabular-nums`.",
    ),
    staat(
      "Veel beoordelingen",
      kaart("Hulp bij je btw-aangifte", "Mila de Wit", regel(47, 23)),
      "Eén ster (`fill-current`, 14 px, `aria-hidden`), het gemiddelde vet en het aantal grijs. Ster en cijfer vertellen het samen; het aantal geeft het gewicht van het cijfer. Bij 320 px breekt de regel tussen de onderdelen, nooit binnen het getal.",
    ),
    staat(
      "Winkel: alle versies naast de huidige hoofdversie",
      kaart(
        "Bankkoppeling voor je administratie",
        "door Kantoor Veldhuis",
        `<dl class="${N}dl"><div class="${N}rij"><dt>Alle versies</dt><dd>${regel(45, 41)}</dd></div><div class="${N}rij"><dt>Huidige hoofdversie 2</dt><dd>${regel(48, 12)}</dd></div></dl>`,
      ),
      "*Voorstel*, nog niet gebouwd: `PLUGINPLATFORM-FO.md` §8.2 vraagt het gemiddelde over alle versies én over de huidige hoofdversie. De winkel toont nu `Waardering: {waarde}` als tekst.",
    ),
    staat(
      "Compact in een tegel",
      `<div class="${N}tegels"><div class="${N}tegel"><p>Bankkoppeling</p>${compact(47, 23)}</div><div class="${N}tegel"><p>Factuurmail</p>${compact(39, 8)}</div></div>`,
      "*Voorstel*: alleen ster, getal en aantal (`(23)`), voor een tegel in een raster. De schermlezer krijgt de volle tekst (`4,7, 23 beoordelingen`); het aantal tussen haakjes is voor het oog.",
    ),
  ],
  verbeterpunten: [
    "Voorstel: de winkel (`WinkelOverzicht.tsx`, `WinkelDetail.tsx`) gebruikt deze regel in plaats van `Waardering: {waarde}` als losse tekst, zodat ster, cijfer en aantal overal hetzelfde ogen en de stand van de winkel gelijk loopt met Experthulp.",
    "Voorstel: een compacte vorm (ster, getal, `(aantal)`) als prop, met een verborgen volle tekst voor de schermlezer, zodat tegels niet zelf een afgekorte variant bouwen; de huidige regel heeft één maat.",
    "Voorstel: één naam en één plek in `packages/ui` met een test op de regels van `PLUGINPLATFORM-FO.md` §8.1 (altijd het aantal, enkelvoud bij 1, geen verdeling per ster), nu staat het component in de map van Experthulp en kent de winkel het niet.",
  ],
};

export const varianten = [
  variant(
    "Getal rolt bij wijziging",
    `<div class="${X}kol" data-bs-rol data-som="108" data-n="23" data-g="47">${regel(47, 23)}<div class="${X}knoppen">${knopX("Voorbeeld: beoordeling met 5 sterren erbij", 'data-bs-erbij="5"')}${knopX("Voorbeeld: beoordeling met 2 sterren erbij", 'data-bs-erbij="2"')}</div><p class="${X}sr" role="status" aria-live="polite" data-bs-live></p></div>`,
    "Kandidaat-standaard (familie *Getal verandert*). In rust staat de gewone regel. Komt er een nieuwe samenvatting binnen, dan rolt het aantal kort omhoog en het gemiddelde in de richting van de wijziging (180 ms); een schermlezer hoort het nieuwe gemiddelde. De knoppen nabootsen wat de server stuurt (HALF_UP in tienden); de echte regel rekent niet.",
  ),
  variant(
    "Sterren vullen tot het gemiddelde",
    `<div class="${X}kol">${gevuld(47, 23)}${gevuld(32, 8)}</div>`,
    "Vijf sterren, de eerste vier vol en de vijfde voor 70%, groeien eenmaal van links tot het gemiddelde (700 ms) en blijven daarna stil. De sterren zijn voor het oog; de tekst ernaast draagt het getal en het aantal. De sterren zijn klein en in de maat van de regel: het is een weergave van één waarde, geen invoer zoals bij *Beoordeling* (sterren kiezen). Geen verdeling per ster.",
  ),
  variant(
    "Toelichting klapt open",
    (() => {
      const p = id("uitleg");
      return `<div class="${X}kol ${X}uitk" data-bs-uitk><div class="${X}uitkkop">${regel(47, 23)}<button type="button" class="${X}knop ${X}knopklein" aria-expanded="false" aria-controls="${p}" data-bs-uitk-knop>Uitleg ${pijl}</button></div><div class="${X}paneel" id="${p}"><div class="${X}binnen"><p>Het gemiddelde is afgerond op een tiende en telt alle gepubliceerde beoordelingen mee. De server rekent het uit; deze regel toont het zoals het binnenkomt. Een verdeling per ster is er bewust niet.</p></div></div></div>`;
    })(),
    "De uitleg staat achter een knop met `aria-expanded` en `aria-controls`; hoogte en doorzichtigheid veranderen in één beweging van 250 ms en het pijltje draait mee. Gesloten staat de tekst buiten het bereik van de schermlezer.",
  ),
  variant(
    "Alle versies of hoofdversie",
    (() => {
      const nm = id("versie");
      return `<fieldset class="${X}seg" data-bs-seg data-g="45"><legend>Waardering van</legend><div class="${X}segbalk"><span class="${X}markering" aria-hidden="true"></span><label class="${X}segopt"><input type="radio" name="${nm}" value="alle" data-g="45" data-n="41" checked>Alle versies</label><label class="${X}segopt"><input type="radio" name="${nm}" value="hoofd" data-g="48" data-n="12">Huidige hoofdversie 2</label></div><p class="${X}segregel" role="status" aria-live="polite">${regel(45, 41)}</p></fieldset>`;
    })(),
    "Voor de winkel (`PLUGINPLATFORM-FO.md` §8.2): twee echte keuzerondjes in een groep, de markering glijdt naar de gekozen plek en de regel eronder wisselt van waarde. Pijltoetsen werken zoals bij elke groep keuzerondjes. Voorstel, nog niet gebouwd.",
  ),
  variant(
    "Ster springt eenmaal op",
    `<div class="${X}tegels"><div class="${X}tegel"><p>Bankkoppeling</p>${compact(47, 23, "").replace(`class="${N}ster"`, `class="${N}ster ${X}spring"`)}</div><div class="${X}tegel"><p>Factuurmail</p>${compact(39, 8, "").replace(`class="${N}ster"`, `class="${N}ster ${X}spring ${X}spring2"`)}</div></div>`,
    "Decoratief: bij het verschijnen van de tegels springt de ster één keer op (700 ms) en blijft daarna stil. Aandacht voor iets nieuws speelt hoogstens twee rustige cycli; hier één. Zonder beweging staan ster, getal en aantal er gewoon.",
  ),
  variant(
    "Van nog geen naar de eerste beoordeling",
    `<div class="${X}kol" data-bs-wissel data-s="geen"><div class="${X}wisselvlak"><span class="${X}laag ${X}l-geen" aria-hidden="false">${geen}</span><span class="${X}laag ${X}l-een" aria-hidden="true">${regel(50, 1)}</span></div>${knopX("Voorbeeld: de eerste beoordeling komt binnen", "data-bs-wissel-knop")}<p class="${X}sr" role="status" aria-live="polite" data-bs-live></p></div>`,
    "Familie *Toestand wisselt*: de tekst en de regel liggen op dezelfde plek; de ene vervaagt en de andere komt er zacht voor in de plaats (250 ms), zodat de kaart niet verspringt. De verborgen laag is ook voor de schermlezer verborgen.",
  ),
  variant(
    "Ster met lichtstreep",
    (() => {
      const c = id("klem");
      const gl = `<svg class="${N}ster" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><defs><clipPath id="${c}"><polygon points="${PUNTEN}"/></clipPath></defs><polygon points="${PUNTEN}"/><g clip-path="url(#${c})"><rect class="${X}streep" x="-4" y="-2" width="5" height="28"/></g></svg>`;
      return `<div class="${X}kol">${regel(47, 23).replace(ster(), gl)}</div>`;
    })(),
    "Decoratief: een lichte streep glijdt één keer over de ster (900 ms) bij het eerste tonen, op de ster van de gewone regel (zelfde maat en regelhoogte). Spaarzaam gebruiken, niet in lijsten of tegels in een raster; buiten de ster beweegt niets. Gemiddelde en aantal staan als gewone tekst.",
  ),
  variant(
    "Skelet naar inhoud",
    `<div class="${X}kol" data-bs-laad><div class="${X}laadvlak"><span class="${X}skelet" aria-hidden="true"></span><span class="${X}inhoud">${regel(47, 23)}</span></div>${knopX("Voorbeeld: opnieuw laden", "data-bs-laad-knop")}<p class="${X}sr" role="status" aria-live="polite" data-bs-live></p></div>`,
    "Familie *Laden en bezig*: tijdens het laden staat op dezelfde plek en in dezelfde maat een grijze balk die zacht pulseert; daarna staat de regel er zonder te verspringen. De schermlezer hoort `Beoordelingen laden` en daarna het resultaat. Beweegt alleen zolang het laden duurt.",
  ),
];
