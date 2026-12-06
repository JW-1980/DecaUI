import { variant, staat } from "../runtime.mjs";

// Kandidaat-component Inhoudsopgave (ankernavigatie met scrollspy). Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// De voorbeeldkoppen zijn ontleend aan hoofdstuk 10 van de handleiding (apps/web/src/hulp/handleiding.json); de
// alinea's en de subkoppen zijn verzonnen voorbeeldtekst en geven geen gedrag van het echte product weer.

const KOPPEN = [
  { t: "Het scherm Back-up en export", p: 3 },
  { t: "Een back-up maken", p: 3, sub: [{ t: "Voorbereiding", p: 2 }, { t: "Controle achteraf", p: 2 }] },
  { t: "Het back-upwachtwoord", p: 3 },
  { t: "Automatische back-up", p: 3 },
  { t: "Een administratie beëindigen", p: 3 },
];
const VLAK = KOPPEN.map(({ t, p }) => ({ t, p }));
const LANG = [
  { t: "Uw administratie veiligstellen en meenemen naar een andere computer", p: 3 },
  { t: "Bewaar&shy;plicht en uw verplichtingen na het beëindigen van een administratie", p: 3, sub: [{ t: "Wat u zelf moet bewaren en hoe lang dat nodig is", p: 2 }] },
  { t: "Het wachtwoord van de back-up wijzigen of opnieuw instellen", p: 3 },
];
const TEKST = [
  "Voorbeeldtekst: hier staat de uitleg bij deze sectie, in korte alinea's.",
  "Op een echte pagina is deze tekst langer en kan hij lijsten, afbeeldingen en tabellen bevatten.",
  "Nog een alinea voorbeeldtekst, zodat de pagina lang genoeg is om te scrollen.",
];
const chev = `<svg class="nw-inhoudsopgave-chev" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

let teller = 0;

/** Bouwt een mini-pagina met een inhoudsopgave. Alle id's dragen een uniek voorvoegsel per voorbeeld. */
const demo = ({ koppen = KOPPEN, nu = 0, klasse = "", open = true, vol = false, ph = 140, kaart = false, zoek = null, fokus = -1, geland = -1, flits = false } = {}) => {
  const n = ++teller;
  const id = `nw-inhoudsopgave-${n}`;
  const vlak = koppen.flatMap((k, ti) => [{ t: k.t, p: k.p, lvl: 2, top: ti }, ...(k.sub ?? []).map((s) => ({ t: s.t, p: s.p, lvl: 3, top: ti }))]);
  const pagina = vlak
    .map((k, i) => {
      const kl = i === fokus ? ` class="nw-inhoudsopgave-fokus"` : i === geland ? ` class="nw-inhoudsopgave-geland"` : "";
      const alineas = Array.from({ length: k.p }, (_, j) => `<p>${TEKST[(i + j) % 3]}</p>`).join("");
      return `<h${k.lvl} id="${id}-k${i}" tabindex="-1"${kl}>${k.t}</h${k.lvl}>${alineas}`;
    })
    .join("");
  const q = zoek ? zoek.toLowerCase() : "";
  let i = 0;
  let zichtbaar = 0;
  const link = (k, idx, ti) =>
    `<a class="nw-inhoudsopgave-a" href="#${id}-k${idx}" data-top="${ti}"${idx === nu ? ` aria-current="location"` : ""}><span>${k.t}</span></a>`;
  const items = koppen
    .map((k, ti) => {
      const mijn = i++;
      const subs = (k.sub ?? []).map((s) => `<li class="nw-inhoudsopgave-li"${i < nu ? " data-gelezen" : ""}>${link(s, i++, ti)}</li>`);
      const verborgen = q && !k.t.replace(/&shy;/g, "").toLowerCase().includes(q);
      if (!verborgen) zichtbaar++;
      const sub = subs.length ? `<div class="nw-inhoudsopgave-subw"><ol class="nw-inhoudsopgave-sub">${subs.join("")}</ol></div>` : "";
      return `<li class="nw-inhoudsopgave-li${subs.length ? " nw-inhoudsopgave-grp" : ""}"${mijn < nu ? " data-gelezen" : ""}${verborgen ? " hidden" : ""}>${link(k, mijn, ti)}${sub}</li>`;
    })
    .join("");
  const top = vlak[nu].top;
  const zoekHtml = zoek === null ? "" : `<div class="nw-inhoudsopgave-zoekrij"><label class="nw-inhoudsopgave-zl" for="${id}-z">Zoek in de koppen</label><input id="${id}-z" class="nw-inhoudsopgave-zoek" type="search" autocomplete="off" placeholder="Zoek in de koppen" value="${zoek}"><p class="nw-inhoudsopgave-telling" role="status">${q ? `${zichtbaar} van ${koppen.length}` : `Alle ${koppen.length}`} koppen</p></div><p class="nw-inhoudsopgave-leeg"${zichtbaar ? " hidden" : ""}>Geen kop gevonden.</p>`;
  const kaartHtml = kaart
    ? `<div class="nw-inhoudsopgave-kaart" aria-hidden="true">${koppen.map((k, ti) => `<span class="nw-inhoudsopgave-blok" data-i="${ti}" style="flex-grow:${k.p + (k.sub ?? []).reduce((a, s) => a + s.p, 0)}"></span>`).join("")}<span class="nw-inhoudsopgave-venster"></span></div>`
    : "";
  return `<div class="nw-inhoudsopgave-app ${klasse}${vol ? " nw-inhoudsopgave-vol" : ""}" data-nw-inhoudsopgave data-start="${nu}" data-nu="${top}" data-aantal="${koppen.length}"${flits ? " data-flits" : ""} style="--io-ph:${ph}px">
<div class="nw-inhoudsopgave-rooster">
<div class="nw-inhoudsopgave-pagina" tabindex="0" role="region" aria-label="Voorbeeldpagina ${n}">${pagina}</div>
<nav class="nw-inhoudsopgave" lang="nl" aria-label="Op deze pagina, voorbeeld ${n}"${open ? " data-open" : ""}>
<button type="button" class="nw-inhoudsopgave-knop" aria-expanded="${open}" aria-controls="${id}-w"><span class="nw-inhoudsopgave-kn">Op deze pagina</span><span class="nw-inhoudsopgave-nu">${top + 1} van ${koppen.length}</span>${chev}</button>
<div class="nw-inhoudsopgave-wrap" id="${id}-w">${zoekHtml}${kaartHtml}<p class="nw-inhoudsopgave-kop">Op deze pagina</p><ol class="nw-inhoudsopgave-lijst">${items}</ol></div>
</nav>
</div>
</div>`;
};

const blokRegels = Array.from({ length: 8 }, (_, i) => `.nw-inhoudsopgave-app[data-nu="${i}"] .nw-inhoudsopgave-blok[data-i="${i}"]`).join(",\n");

export const css = `
.states > .state:has(.nw-inhoudsopgave-vol), .im-grid > .im-state:has(.nw-inhoudsopgave-vol) { grid-column: 1 / -1; }
.nw-inhoudsopgave-tel { width: 100%; max-width: 320px; }
.nw-inhoudsopgave-app { container-type: inline-size; width: 100%; max-width: 100%; min-width: 0; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.nw-inhoudsopgave-rooster { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; min-width: 0; }
.nw-inhoudsopgave { grid-row: 1; min-width: 0; }
.nw-inhoudsopgave-pagina { grid-row: 2; position: relative; min-width: 0; height: var(--io-ph, 140px); overflow: auto; padding: 2px 12px 150px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: #fff; overscroll-behavior: contain; scrollbar-width: thin; }
.nw-inhoudsopgave-pagina :is(h2, h3) { position: relative; margin: 12px 0 4px; font-size: 1rem; line-height: 1.3; color: var(--on-surface); overflow-wrap: break-word; }
.nw-inhoudsopgave-pagina h3 { font-size: .92rem; }
.nw-inhoudsopgave-pagina h2:first-child { margin-top: 8px; }
.nw-inhoudsopgave-pagina p { margin: 0 0 6px; font-size: .84rem; line-height: 1.45; color: var(--on-surface-variant); }
.nw-inhoudsopgave-pagina :is(h2, h3):focus-visible, .nw-inhoudsopgave-fokus { outline: 2px solid var(--secondary); outline-offset: 3px; border-radius: 4px; }
.nw-inhoudsopgave-pagina:focus-visible, .nw-inhoudsopgave-knop:focus-visible, .nw-inhoudsopgave-a:focus-visible, .nw-inhoudsopgave-zoek:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }

.nw-inhoudsopgave-knop { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-weight: 600; text-align: left; cursor: pointer; }
.nw-inhoudsopgave-knop:hover { background: var(--surface-low); }
.nw-inhoudsopgave-kn { white-space: nowrap; }
.nw-inhoudsopgave-nu { margin-left: auto; font-size: .8rem; font-weight: 400; color: var(--on-surface-variant); white-space: nowrap; }
.nw-inhoudsopgave-chev { flex: none; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.nw-inhoudsopgave-knop[aria-expanded="true"] .nw-inhoudsopgave-chev { transform: rotate(180deg); }
.nw-inhoudsopgave-wrap { display: none; margin-top: 6px; }
.nw-inhoudsopgave[data-open] .nw-inhoudsopgave-wrap { display: block; }
.nw-inhoudsopgave-kop { display: none; margin: 0 0 6px; padding: 0 10px; font-size: .72rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--on-surface-variant); }

.nw-inhoudsopgave-lijst, .nw-inhoudsopgave-sub { margin: 0; padding: 0; list-style: none; }
.nw-inhoudsopgave-lijst { position: relative; border-left: 2px solid var(--outline-variant); }
.nw-inhoudsopgave-sub { padding-left: 12px; }
.nw-inhoudsopgave-li[hidden] { display: none; }
.nw-inhoudsopgave-a { display: flex; align-items: center; min-height: 44px; margin-left: -2px; padding: 6px 10px; border-left: 2px solid transparent; border-radius: 0 6px 6px 0; color: var(--on-surface-variant); font-size: .88rem; line-height: 1.3; text-decoration: none; hyphens: manual; overflow-wrap: break-word; }
.nw-inhoudsopgave-sub .nw-inhoudsopgave-a { font-size: .84rem; }
.nw-inhoudsopgave-a > span { min-width: 0; }
.nw-inhoudsopgave-a:hover { background: var(--surface-low); color: var(--primary); }
.nw-inhoudsopgave-a[aria-current] { border-left-color: var(--primary); background: #eef2ff; color: #00288e; font-weight: 600; }

.nw-inhoudsopgave-zoekrij { margin-bottom: 8px; }
.nw-inhoudsopgave-zl { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.nw-inhoudsopgave-zoek { width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: #fff; color: var(--on-surface); font: inherit; font-size: .88rem; }
.nw-inhoudsopgave-telling { margin: 4px 2px 0; font-size: .78rem; color: var(--on-surface-variant); }
.nw-inhoudsopgave-leeg { margin: 0 0 8px; padding: 0 10px; font-size: .84rem; color: var(--on-surface-variant); }
.nw-inhoudsopgave-leeg[hidden] { display: none; }

@container (min-width: 520px) {
  .nw-inhoudsopgave-rooster { grid-template-columns: minmax(0, 1fr) 220px; align-items: start; }
  .nw-inhoudsopgave { grid-column: 2; grid-row: 1; position: sticky; top: 0; }
  .nw-inhoudsopgave-pagina { grid-column: 1; grid-row: 1; height: calc(var(--io-ph, 140px) + 130px); }
  .nw-inhoudsopgave-knop { display: none; }
  .nw-inhoudsopgave-wrap { display: block !important; margin: 0; animation: none !important; }
  .nw-inhoudsopgave-kop { display: block; }
}

/* Varianten */
/* 1. Glijdende markering (standaard) */
.im-x-inhoudsopgave-glijd .nw-inhoudsopgave-lijst::before { content: ""; position: absolute; left: -2px; top: 0; width: 2px; height: var(--io-h, 44px); border-radius: 2px; background: var(--primary); transform: translateY(var(--io-y, 0px)); transition: transform .22s cubic-bezier(.2,.8,.2,1), height .22s cubic-bezier(.2,.8,.2,1); }
.im-x-inhoudsopgave-glijd:not([data-klaar]) .nw-inhoudsopgave-lijst::before { opacity: 0; transition: none; }
.im-x-inhoudsopgave-glijd[data-klaar] .nw-inhoudsopgave-a[aria-current] { border-left-color: transparent; }

/* 2. Knooppunten met leesstand */
.im-x-inhoudsopgave-knoop .nw-inhoudsopgave-lijst { border-left: 0; }
.im-x-inhoudsopgave-knoop .nw-inhoudsopgave-a, .im-x-inhoudsopgave-knoop .nw-inhoudsopgave-a[aria-current] { position: relative; margin-left: 0; padding-left: 34px; border-left: 0; border-radius: 6px; }
.im-x-inhoudsopgave-knoop .nw-inhoudsopgave-a::before { content: ""; position: absolute; left: 8px; top: 50%; width: 10px; height: 10px; margin-top: -5px; border: 2px solid #9db4f5; border-radius: 50%; background: #fff; z-index: 1; transition: background-color .2s, border-color .2s, box-shadow .2s; }
.im-x-inhoudsopgave-knoop .nw-inhoudsopgave-a::after { content: ""; position: absolute; left: 12px; top: 50%; width: 2px; height: 100%; background: #dbe6ff; transition: background-color .2s; }
.im-x-inhoudsopgave-knoop .nw-inhoudsopgave-li:last-child > .nw-inhoudsopgave-a::after { display: none; }
.im-x-inhoudsopgave-knoop .nw-inhoudsopgave-li[data-gelezen] > .nw-inhoudsopgave-a::before { border-color: #316bf3; background: #316bf3; }
.im-x-inhoudsopgave-knoop .nw-inhoudsopgave-li[data-gelezen] > .nw-inhoudsopgave-a::after { background: #316bf3; }
.im-x-inhoudsopgave-knoop .nw-inhoudsopgave-a[aria-current]::before { border-color: #00288e; background: #fff; box-shadow: 0 0 0 4px #dbe6ff; }

/* 3. Groepen klappen open */
.im-x-inhoudsopgave-groep .nw-inhoudsopgave-subw { display: grid; grid-template-rows: 0fr; visibility: hidden; opacity: 0; transition: grid-template-rows .26s cubic-bezier(.2,.8,.2,1), opacity .2s ease, visibility 0s linear .26s; }
.im-x-inhoudsopgave-groep .nw-inhoudsopgave-sub { min-height: 0; overflow: hidden; }
.im-x-inhoudsopgave-groep .nw-inhoudsopgave-grp:has([aria-current]) > .nw-inhoudsopgave-subw { grid-template-rows: 1fr; visibility: visible; opacity: 1; transition-delay: 0s; }
.im-x-inhoudsopgave-groep .nw-inhoudsopgave-grp > .nw-inhoudsopgave-a { position: relative; padding-right: 30px; }
.im-x-inhoudsopgave-groep .nw-inhoudsopgave-grp > .nw-inhoudsopgave-a::after { content: ""; position: absolute; right: 12px; top: 50%; width: 7px; height: 7px; margin-top: -6px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(45deg); transition: transform .22s cubic-bezier(.2,.8,.2,1); }
.im-x-inhoudsopgave-groep .nw-inhoudsopgave-grp:has([aria-current]) > .nw-inhoudsopgave-a::after { transform: translateY(4px) rotate(225deg); }

/* 4. Lade op de telefoon */
.im-x-inhoudsopgave-lade { max-width: 320px; margin-inline: auto; }
.im-x-inhoudsopgave-lade .nw-inhoudsopgave-rooster { position: relative; }
.im-x-inhoudsopgave-lade .nw-inhoudsopgave-pagina { grid-row: 1; height: 330px; }
.im-x-inhoudsopgave-lade .nw-inhoudsopgave { position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; grid-row: 1; }
.im-x-inhoudsopgave-lade .nw-inhoudsopgave-knop { border-radius: 999px; background: #fff; box-shadow: 0 2px 8px rgba(15,42,92,.12); }
.im-x-inhoudsopgave-lade .nw-inhoudsopgave .nw-inhoudsopgave-wrap { display: block; position: absolute; left: 0; right: 0; bottom: 48px; max-height: 250px; overflow: auto; margin: 0; padding: 6px; border: 1px solid var(--outline-variant); border-radius: 14px; background: #fff; box-shadow: 0 10px 28px rgba(15,42,92,.16); visibility: hidden; opacity: 0; transform: translateY(10px) scale(.97); transform-origin: 50% 100%; transition: opacity .24s ease, transform .24s cubic-bezier(.2,.8,.2,1), visibility 0s linear .24s; animation: none; }
.im-x-inhoudsopgave-lade .nw-inhoudsopgave[data-open] .nw-inhoudsopgave-wrap { visibility: visible; opacity: 1; transform: none; transition-delay: 0s; animation: none; }
.im-x-inhoudsopgave-lade .nw-inhoudsopgave-kop { display: block; }
.im-x-inhoudsopgave-lade .nw-inhoudsopgave-lijst { border-left: 0; }
.im-x-inhoudsopgave-lade .nw-inhoudsopgave-a, .im-x-inhoudsopgave-lade .nw-inhoudsopgave-a[aria-current] { margin-left: 0; border-left: 0; border-radius: 8px; }

/* sluier over de pagina zolang de lade open staat, zodat er geen afgesneden tekst naast de lade blijft */
.im-x-inhoudsopgave-lade .nw-inhoudsopgave-rooster::after { content: ""; position: absolute; inset: 0; z-index: 2; border-radius: 8px; background: rgba(255,255,255,.72); opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .24s ease, visibility 0s linear .24s; }
.im-x-inhoudsopgave-lade .nw-inhoudsopgave-rooster:has(.nw-inhoudsopgave[data-open])::after { opacity: 1; visibility: visible; transition-delay: 0s; }

/* 5. Minikaart van de pagina */
.im-x-inhoudsopgave-kaart .nw-inhoudsopgave-wrap { position: relative; padding-left: 22px; }
.im-x-inhoudsopgave-kaart .nw-inhoudsopgave-kaart { position: absolute; left: 4px; top: 0; bottom: 0; width: 10px; display: flex; flex-direction: column; gap: 2px; }
.im-x-inhoudsopgave-kaart .nw-inhoudsopgave-blok { min-height: 6px; border-radius: 2px; background: #dbe6ff; transition: background-color .2s; }
${blokRegels} { background: #316bf3; }
.im-x-inhoudsopgave-kaart .nw-inhoudsopgave-venster { position: absolute; left: -3px; right: -3px; top: 0; height: calc(var(--io-v, .5) * 100%); border: 1.5px solid #00288e; border-radius: 4px; background: rgba(49,107,243,.12); transform: translateY(calc(var(--io-p, 0) * (1 / var(--io-v, .5) - 1) * 100%)); pointer-events: none; }
.im-x-inhoudsopgave-kaart .nw-inhoudsopgave-kop { margin-left: 0; }

/* 6. Zoeken in de koppen: geen beweging, alleen filteren */
.im-x-inhoudsopgave-zoek .nw-inhoudsopgave-zoek:focus-visible { border-color: #316bf3; }

/* 7. Kop licht op na de sprong */
.im-x-inhoudsopgave-flits .nw-inhoudsopgave-pagina :is(h2, h3)::before { content: ""; position: absolute; inset: -3px -8px; border-radius: 6px; background: rgba(49,107,243,.18); opacity: 0; pointer-events: none; }
.im-x-inhoudsopgave-flits .nw-inhoudsopgave-pagina .nw-inhoudsopgave-geland::before { animation: im-x-inhoudsopgave-flits .6s ease-out 1 both; }
@keyframes im-x-inhoudsopgave-flits { 0% { opacity: 0; } 25% { opacity: 1; } 100% { opacity: 0; } }

/* 8. Lichtveld in de kolom (decoratief) */
.im-x-inhoudsopgave-licht .nw-inhoudsopgave { position: relative; isolation: isolate; padding: 6px; border: 1px solid var(--outline-variant); border-radius: 12px; background: #fff; overflow: hidden; }
.im-x-inhoudsopgave-licht .nw-inhoudsopgave::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; background: radial-gradient(circle 120px at var(--mx, 50%) var(--my, 50%), rgba(49,107,243,.14), transparent 70%); opacity: 0; transition: opacity .25s ease; }
.im-x-inhoudsopgave-licht .nw-inhoudsopgave:hover::before, .im-x-inhoudsopgave-licht .nw-inhoudsopgave:focus-within::before { opacity: 1; }
.im-x-inhoudsopgave-licht .nw-inhoudsopgave-lijst { border-left: 0; }
.im-x-inhoudsopgave-licht .nw-inhoudsopgave-a, .im-x-inhoudsopgave-licht .nw-inhoudsopgave-a[aria-current] { margin-left: 0; border-radius: 8px; }
.im-x-inhoudsopgave-licht .nw-inhoudsopgave-a[aria-current] { border-left-color: transparent; background: linear-gradient(90deg, #eef2ff, #f6f8ff); box-shadow: inset 3px 0 0 #316bf3; }
.im-x-inhoudsopgave-licht .nw-inhoudsopgave-a:focus-visible { outline-offset: -2px; }
.im-x-inhoudsopgave-licht .nw-inhoudsopgave-knop { margin-bottom: 4px; }

@media (prefers-reduced-motion: reduce) {
  .nw-inhoudsopgave-chev, .nw-inhoudsopgave[data-open] .nw-inhoudsopgave-wrap, .im-x-inhoudsopgave-glijd .nw-inhoudsopgave-lijst::before, .im-x-inhoudsopgave-knoop .nw-inhoudsopgave-a::before, .im-x-inhoudsopgave-knoop .nw-inhoudsopgave-a::after, .im-x-inhoudsopgave-groep .nw-inhoudsopgave-subw, .im-x-inhoudsopgave-groep .nw-inhoudsopgave-grp > .nw-inhoudsopgave-a::after, .im-x-inhoudsopgave-lade .nw-inhoudsopgave .nw-inhoudsopgave-wrap, .im-x-inhoudsopgave-lade .nw-inhoudsopgave-rooster::after, .im-x-inhoudsopgave-kaart .nw-inhoudsopgave-blok, .im-x-inhoudsopgave-licht .nw-inhoudsopgave::before { transition: none !important; animation: none !important; }
  .im-x-inhoudsopgave-flits .nw-inhoudsopgave-pagina .nw-inhoudsopgave-geland::before { animation: none; opacity: 1; }
}
`;

export const js = `(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const kopen = (app) => app._k || (app._k = Array.from(app.querySelectorAll(".nw-inhoudsopgave-pagina h2, .nw-inhoudsopgave-pagina h3")));
  const links = (app) => app._a || (app._a = Array.from(app.querySelectorAll(".nw-inhoudsopgave-a")));

  function zet(app, i, nodig) {
    const alle = links(app);
    const a = alle[i];
    if (!a || (app._i === i && !nodig)) return;
    if (app._i !== i) {
      app._i = i;
      const oud = app.querySelector(".nw-inhoudsopgave-a[aria-current]");
      if (oud && oud !== a) oud.removeAttribute("aria-current");
      a.setAttribute("aria-current", "location");
      alle.forEach((x, j) => {
        const li = x.parentNode;
        if (j < i) li.setAttribute("data-gelezen", ""); else li.removeAttribute("data-gelezen");
      });
      const top = Number(a.getAttribute("data-top"));
      app.setAttribute("data-nu", String(top));
      const t = app.querySelector(".nw-inhoudsopgave-nu");
      if (t) t.textContent = (top + 1) + " van " + app.getAttribute("data-aantal");
    }
    app.style.setProperty("--io-y", a.offsetTop + "px");
    app.style.setProperty("--io-h", a.offsetHeight + "px");
  }

  function lees(app) {
    const p = app.querySelector(".nw-inhoudsopgave-pagina");
    const k = kopen(app);
    const top = p.scrollTop;
    const max = p.scrollHeight - p.clientHeight;
    let i = 0;
    for (let j = 0; j < k.length; j++) if (k[j].offsetTop - top <= 40) i = j;
    if (max > 0 && top >= max - 2) i = k.length - 1;
    zet(app, i);
    app.style.setProperty("--io-p", max > 0 ? (top / max).toFixed(3) : "0");
    app.style.setProperty("--io-v", (p.clientHeight / p.scrollHeight).toFixed(3));
  }

  function ini(app) {
    if (app._klaar) return;
    app._klaar = true;
    const s = Number(app.getAttribute("data-start")) || 0;
    const p = app.querySelector(".nw-inhoudsopgave-pagina");
    const k = kopen(app)[s];
    app._i = -1;
    if (k && s > 0) p.scrollTop = Math.max(0, k.offsetTop - 8);
    zet(app, s, true);
    lees(app);
    requestAnimationFrame(() => app.setAttribute("data-klaar", ""));
    const l = app.querySelector(".nw-inhoudsopgave-lijst");
    if (l && window.ResizeObserver) {
      new ResizeObserver(() => { if (app._i >= 0) zet(app, app._i, true); }).observe(l);
    }
  }

  function sluit(app) {
    const nav = app.querySelector(".nw-inhoudsopgave");
    const b = nav && nav.querySelector(".nw-inhoudsopgave-knop");
    if (nav && nav.hasAttribute("data-open") && b && app.classList.contains("im-x-inhoudsopgave-lade")) {
      nav.removeAttribute("data-open");
      b.setAttribute("aria-expanded", "false");
    }
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    const a = t.closest(".nw-inhoudsopgave-a");
    if (a) {
      const app = a.closest("[data-nw-inhoudsopgave]");
      if (!app) return;
      e.preventDefault();
      const doel = app.querySelector('[id="' + a.getAttribute("href").slice(1) + '"]');
      if (!doel) return;
      const p = app.querySelector(".nw-inhoudsopgave-pagina");
      p.scrollTo({ top: Math.max(0, doel.offsetTop - 8), behavior: reduce.matches ? "auto" : "smooth" });
      zet(app, links(app).indexOf(a));
      doel.focus({ preventScroll: true });
      if (app.hasAttribute("data-flits")) {
        app.querySelectorAll(".nw-inhoudsopgave-geland").forEach((x) => x.classList.remove("nw-inhoudsopgave-geland"));
        requestAnimationFrame(() => {
          doel.classList.add("nw-inhoudsopgave-geland");
          setTimeout(() => doel.classList.remove("nw-inhoudsopgave-geland"), 900);
        });
      }
      sluit(app);
      app._vast = true;
      clearTimeout(app._t);
      app._t = setTimeout(() => { app._vast = false; lees(app); }, reduce.matches ? 60 : 700);
      return;
    }
    const b = t.closest(".nw-inhoudsopgave-knop");
    if (b) {
      const nav = b.closest(".nw-inhoudsopgave");
      const was = nav.hasAttribute("data-open");
      if (was) nav.removeAttribute("data-open"); else nav.setAttribute("data-open", "");
      b.setAttribute("aria-expanded", String(!was));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !e.target.closest) return;
    const nav = e.target.closest(".nw-inhoudsopgave");
    if (!nav || !nav.hasAttribute("data-open")) return;
    const b = nav.querySelector(".nw-inhoudsopgave-knop");
    if (!b || b.offsetParent === null) return;
    nav.removeAttribute("data-open");
    b.setAttribute("aria-expanded", "false");
    b.focus();
  });

  document.addEventListener("scroll", (e) => {
    const p = e.target;
    if (!p || !p.classList || !p.classList.contains("nw-inhoudsopgave-pagina")) return;
    const app = p.closest("[data-nw-inhoudsopgave]");
    if (!app || !app._klaar || app._vast || app._raf) return;
    app._raf = requestAnimationFrame(() => { app._raf = 0; lees(app); });
  }, true);

  document.addEventListener("input", (e) => {
    const z = e.target;
    if (!z || !z.classList || !z.classList.contains("nw-inhoudsopgave-zoek")) return;
    const app = z.closest("[data-nw-inhoudsopgave]");
    const q = z.value.trim().toLowerCase();
    const lis = app.querySelectorAll(".nw-inhoudsopgave-lijst > li");
    let n = 0;
    lis.forEach((li) => {
      const ok = !q || li.textContent.toLowerCase().indexOf(q) > -1;
      li.hidden = !ok;
      if (ok) n++;
    });
    const tel = app.querySelector(".nw-inhoudsopgave-telling");
    if (tel) tel.textContent = (q ? n + " van " + lis.length : "Alle " + lis.length) + " koppen";
    const leeg = app.querySelector(".nw-inhoudsopgave-leeg");
    if (leeg) leeg.hidden = n > 0;
    if (app._i >= 0) zet(app, app._i, true);
  });

  const start = () => {
    const apps = document.querySelectorAll("[data-nw-inhoudsopgave]");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((en) => {
        if (en.isIntersecting) { io.unobserve(en.target); ini(en.target); }
      }), { rootMargin: "200px" });
      apps.forEach((a) => io.observe(a));
    } else apps.forEach(ini);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();`;

export const sectie = {
  titel: "Inhoudsopgave (ankernavigatie)",
  doel: "Een lijst met sprongen naar de koppen van een lange pagina die meeloopt met het scrollen (scrollspy): de sectie die u leest is gemarkeerd, een klik brengt u naar de kop en zet de focus daar. Bedoeld voor de handleiding, lange instellingenpagina's en de jaarrekening. Nog geen component in packages/ui en komt in onze software nog niet voor (eigen zoekopdracht 25-11-2026: 0 bestanden); opgenomen als nieuw patroon uit de markt, omdat 3 bronfamilies het standaardiseren (onder meer Bootstrap Scrollspy, zie docs/COMPONENTEN-STANDAARDISATIE.md). De kop-variant *Ankerlink bij de kop* dekt alleen een deel: de link naar één kop, niet de lijst met markering van de huidige sectie. Het dichtstbijzijnde is de handleiding (apps/web/src/hulp/handleiding.json), waarvan de hoofdstukken uitgebreide koppen hebben, en packages/ui/src/componenten/HulpPaneel.tsx dat per onderwerp kort en uitgebreid toont.",
  props: [
    ["koppen", "{ id: string; titel: string; niveau?: 2 | 3 }[]", "De koppen van de pagina; afgeleid uit de `h2` en `h3` binnen het scrollgebied of aangeleverd. Elke kop heeft een `id`."],
    ["label", "string", "Toegankelijke naam van de `nav` (standaard *Op deze pagina*)."],
    ["scrollGebied", "HTMLElement | 'venster'", "Het element dat scrolt en waarin de huidige sectie wordt bepaald (standaard het venster)."],
    ["afstand", "number", "Hoogte in pixels van een vaste kop boven het scrollgebied; de sprong en de bepaling van de huidige sectie houden daar rekening mee."],
    ["telefoon", "'uitklap' | 'lade'", "Onder 520px containerbreedte: *uitklap* toont een dichte knop *Op deze pagina* bovenaan (standaard); *lade* een knop onderaan die de lijst opent."],
    ["ingeklapt", "boolean", "Beginstand van de uitklapknop op een telefoon (standaard `true`)."],
    ["verplaatsFocus", "boolean", "Zet na een sprong de focus op de kop (standaard `true`; de kop krijgt `tabindex=\"-1\"`)."],
    ["Semantiek", "nav, ol, aria-current", "`<nav aria-label>` met een geordende lijst; de huidige sectie krijgt `aria-current=\"location\"`; de uitklapknop heeft `aria-expanded` en `aria-controls`."],
    ["Toetsenbord", "Tab, Enter, Escape", "Elke regel is een link met 44px raakzone; Enter springt en verplaatst de focus; Escape sluit een geopende lade of uitklapper en geeft de focus terug aan de knop."],
  ],
  staten: [
    staat("Huidige sectie gemarkeerd", demo({ nu: 1, vol: true, ph: 150 }), "Aan de rechterkant een vaste kolom naast het scrollgebied; de sectie die in beeld is heeft `aria-current=\"location\"` en een vette titel met een blauwe streep. Scroll in de voorbeeldpagina: de markering volgt. Op een telefoon staat dezelfde lijst achter een knop bovenaan."),
    staat("Geneste koppen", demo({ nu: 2, vol: true, ph: 150 }), "Subkoppen (`h3`) staan ingesprongen onder hun hoofdkop; elke regel blijft een eigen link met een aanraakdoel van 44px."),
    staat("Ingeklapt op de telefoon", `<div class="nw-inhoudsopgave-tel">${demo({ nu: 1, open: false })}</div>`, "Onder 520px containerbreedte staat alleen een dichte knop *Op deze pagina* met de stand (*2 van 5*); de pagina krijgt de ruimte (§4.14)."),
    staat("Uitgeklapt op de telefoon", `<div class="nw-inhoudsopgave-tel">${demo({ nu: 1, open: true })}</div>`, "Na een tik klapt de lijst uit onder de knop met `aria-expanded=\"true\"`; de pijl draait. Een sprong laat de lijst staan."),
    staat("Lange titels", `<div class="nw-inhoudsopgave-tel">${demo({ koppen: LANG, nu: 1, ph: 150 })}</div>`, "Lange titels breken af op een lettergreep (`&amp;shy;`, `lang=\"nl\"`) en lopen niet buiten de kaart; de regel groeit mee en blijft minstens 44px hoog."),
    staat("Sprong verplaatst de focus", demo({ nu: 2, fokus: 2, vol: true, ph: 150 }), "Na een klik scrolt de pagina naar de kop en staat de focus op die kop (zichtbare ring), zodat toetsenbord- en schermlezergebruikers daar verder lezen. Bij `prefers-reduced-motion` springt de pagina zonder scrollbeweging."),
  ],
  verbeterpunten: [
    "Eén component geeft lange pagina's overal dezelfde sprongen, dezelfde markering van de huidige sectie en dezelfde focusafhandeling, in plaats van losse ankerlinks per scherm.",
    "De telefoonvorm (dichte uitklapper of lade) en de vaste kolom op desktop zitten in het component; schermen hoeven geen eigen breakpoint te bouwen.",
    "Toegankelijkheid is ingebouwd: `nav` met `aria-current`, de focus gaat mee naar de kop en bij verminderde beweging springt de pagina zonder animatie.",
  ],
};

export const varianten = [
  variant("Glijdende markering", demo({ nu: 1, klasse: "im-x-inhoudsopgave-glijd", vol: true, ph: 130 }), "De blauwe streep glijdt in 220 ms naar de sectie die u leest; verder geen effect. Scroll in de pagina of kies een regel."),
  variant("Knooppunten met leesstand", demo({ koppen: VLAK, nu: 2, klasse: "im-x-inhoudsopgave-knoop", vol: true, ph: 130 }), "Gelezen secties hebben een gevulde stip en een gevulde lijn, de huidige een ring, de rest een holle stip. Zo ziet u hoe ver u bent."),
  variant("Groepen klappen open", demo({ nu: 2, klasse: "im-x-inhoudsopgave-groep", ph: 130 }), "Subkoppen zijn ingeklapt tot u in hun sectie bent; dan klappen ze met hoogte en doorzichtigheid open en draait de pijl. Dichte groepen zijn niet met Tab te bereiken."),
  variant("Lade op de telefoon", demo({ nu: 1, klasse: "im-x-inhoudsopgave-lade", ph: 330, open: true }), "Telefoonvorm: een knop onderaan opent een lade die uit de knop omhoog komt (vervagen en schuiven, 240 ms). Kies een regel of druk op Escape om te sluiten; de focus keert terug naar de knop."),
  variant("Minikaart van de pagina", demo({ nu: 1, klasse: "im-x-inhoudsopgave-kaart", vol: true, kaart: true, ph: 130 }), "Naast de lijst staat een smalle kaart van de hele pagina: elk blok is een sectie naar lengte en het kader toont wat in beeld is. Handig bij zeer lange pagina's; de kaart is decoratief (`aria-hidden`)."),
  variant("Zoeken in de koppen", demo({ koppen: VLAK, nu: 2, klasse: "im-x-inhoudsopgave-zoek", zoek: "wacht", ph: 130 }), "Een zoekveld filtert de koppen terwijl u typt en meldt het aantal (`role=\"status\"`). Zonder beweging; bedoeld voor de handleiding met veel hoofdstukken."),
  variant("Kop licht op na de sprong", demo({ nu: 1, klasse: "im-x-inhoudsopgave-flits", flits: true, geland: 1, ph: 130 }), "Na een sprong krijgt de kop een zachte lichtlaag die in 0,6 s eenmaal vervaagt, zodat u ziet waar u bent beland. Bij verminderde beweging staat de laag zonder beweging ongeveer 0,9 s stil en verdwijnt dan."),
  variant("Lichtveld in de kolom", demo({ nu: 1, klasse: "im-x-inhoudsopgave-licht", vol: true, ph: 130 }).replace(`<nav class="nw-inhoudsopgave"`, `<nav data-im-spot class="nw-inhoudsopgave"`), "Decoratief: de kolom staat in een kaart waarin een zacht lichtveld de aanwijzer volgt, bij hover of focus. In rust ziet u alleen de gemarkeerde regel."),
];
