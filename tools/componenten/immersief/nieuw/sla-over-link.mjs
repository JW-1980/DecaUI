import { variant, staat } from "../runtime.mjs";

// Kandidaat-component Sla-over-link (naar de inhoud). Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
let teller = 0;
const nieuwId = (voor) => `${voor}-${++teller}`;

const pijlOmlaag = `<svg class="nw-sol-ico" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Een mini-appkader: kop met de sla-over-link(s), bovenbalk, navigatie en hoofdinhoud (tabindex -1).
const app = ({ pre, kop, klasse = "", hier = false, hoofd = "", titel = "Btw-aangifte derde kwartaal 2026" }) => `<div class="nw-sol-app ${klasse}" data-nw-sol-app>${kop}<header class="nw-sol-bar"><span class="nw-sol-logo">Boekhouder</span><input class="nw-sol-zoek" id="${pre}-zoek" type="search" aria-label="Zoeken in de administratie" placeholder="Zoeken"><button class="nw-sol-avatar" type="button" aria-label="Account van Jan de Vries">JV</button></header><div class="nw-sol-body"><nav class="nw-sol-nav" id="${pre}-nav" tabindex="-1" aria-label="Hoofdmenu"><ul><li><a href="#${pre}-hoofd" data-nw-sol-demo aria-current="page">Overzicht</a></li><li><a href="#${pre}-hoofd" data-nw-sol-demo>Verkoop</a></li><li><a href="#${pre}-hoofd" data-nw-sol-demo>Inkoop</a></li><li><a href="#${pre}-hoofd" data-nw-sol-demo>Bank</a></li></ul></nav><div class="nw-sol-main${hoofd ? " " + hoofd : ""}" id="${pre}-hoofd" tabindex="-1" role="region" aria-label="Hoofdinhoud">${hier ? `<span class="im-x-sla-over-link-hier" aria-hidden="true">U bent hier</span>` : ""}<h4>${titel}</h4><p>Concept, 3 openstaande punten.</p><p>Openstaande facturen: 4, samen € 8.412,50.</p></div></div></div>`;

// Eén of meer sla-over-links in een omhulsel dat samen verschijnt (sr = verborgen tot focus, var = variant met overgang).
const kop = (pre, links, o = {}) => {
  const { sr = false, focus = false, getoond = false, klasse = "", ring = -1 } = o;
  const attrs = `${sr ? " data-sr" : ""}${!sr ? " data-var" : ""}${focus ? ' data-nw-start="focus"' : ""}`;
  return `<div class="nw-sol-kop ${klasse}${focus ? " nw-focus" : ""}${getoond ? " nw-getoond" : ""}"${attrs}>${links.map(([doel, tekst], i) => `<a class="nw-sol-link${i === ring ? " nw-ring" : ""}" href="#${pre}-${doel}" data-nw-sol-link>${tekst}</a>`).join("")}</div>`;
};

const status = (tekst) => `<p class="nw-sol-status" data-nw-sol-status data-start="${tekst}" role="status">${tekst}</p>`;
const knoppen = (tab, reset, opnieuw) => `<div class="nw-sol-knoppen">${tab ? `<button type="button" class="btn btn-secondary nw-sol-knop" data-nw-sol-tab>Druk op Tab</button>` : ""}${reset ? `<button type="button" class="btn btn-secondary nw-sol-knop" data-nw-sol-reset>Terugzetten</button>` : ""}${opnieuw ? `<button type="button" class="btn btn-secondary nw-sol-knop" data-nw-sol-opnieuw>Opnieuw</button>` : ""}</div>`;

const L1 = [["hoofd", "Naar de inhoud"]];
const L2 = [["hoofd", "Naar de inhoud"], ["nav", "Naar de navigatie"]];

export const css = `
.states > .state:has(.nw-sol-breed), .im-grid > .im-state:has(.nw-sol-breed) { grid-column: 1 / -1; }
.nw-sol-app { container-type: inline-size; position: relative; width: 100%; max-width: 100%; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface); color: var(--on-surface); text-align: left; --nw-sol-bg: var(--primary); --nw-sol-fg: #fff; }
.nw-sol-bar { display: flex; align-items: center; gap: 10px; min-height: 56px; padding: 6px 10px; background: var(--surface-lowest); border-bottom: 1px solid var(--outline-variant); }
.nw-sol-logo { flex: none; font-weight: 700; color: var(--primary); }
.nw-sol-zoek { flex: 1 1 80px; min-width: 0; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; }
.nw-sol-avatar { flex: none; width: 44px; height: 44px; padding: 0; border-radius: 50%; border: 1px solid var(--outline-variant); background: var(--surface-container); color: var(--primary); font: inherit; font-weight: 700; cursor: pointer; }
.nw-sol-body { display: grid; grid-template-columns: 150px minmax(0, 1fr); min-height: 170px; }
.nw-sol-nav { padding: 8px; border-right: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.nw-sol-nav ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
.nw-sol-nav a { display: flex; align-items: center; min-height: 44px; padding: 0 10px; border-radius: 6px; color: var(--on-surface); text-decoration: none; font-size: .86rem; }
.nw-sol-nav a[aria-current="page"] { background: var(--surface-container); color: var(--primary); font-weight: 600; }
.nw-sol-nav a:hover { background: var(--surface-low); }
.nw-sol-main { position: relative; min-width: 0; padding: 14px; overflow-wrap: anywhere; }
.nw-sol-main h4 { margin: 0 0 6px; font-size: 1rem; }
.nw-sol-main p { margin: 0 0 4px; color: var(--on-surface-variant); font-size: .85rem; }
.nw-sol-main:focus, .nw-sol-nav:focus, .nw-sol-main.nw-focus { outline: 2px solid var(--secondary); outline-offset: -2px; }
.nw-sol-app :is(a, button, input):focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.nw-sol-kop { position: absolute; z-index: 5; top: 6px; left: 8px; display: flex; flex-wrap: wrap; gap: 6px; max-width: calc(100% - 16px); }
.nw-sol-kop[data-sr]:not(:focus-within):not(.nw-focus) { width: 1px; height: 1px; max-width: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; flex-wrap: nowrap; }
.nw-sol-link { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; max-width: 100%; padding: 0 16px; border-radius: 8px; background: var(--nw-sol-bg); color: var(--nw-sol-fg); font-weight: 600; font-size: .9rem; text-decoration: none; text-align: center; overflow-wrap: anywhere; }
.nw-sol-link:focus, .nw-sol-link:focus-visible, .nw-sol-link.nw-ring { outline: 3px solid var(--secondary); outline-offset: 2px; }
.nw-sol-ico { flex: none; }
.nw-sol-status { margin: 10px 0 0; min-height: 2.6em; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.nw-sol-knoppen { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.nw-sol-knop { min-height: 44px; }
.nw-sol-donker { --surface: #0f1b2d; --surface-lowest: #16233a; --surface-low: #1b2b45; --surface-container: #243656; --on-surface: #e6edf9; --on-surface-variant: #b3bfd6; --outline: #7d8aa6; --outline-variant: #34445f; --primary: #b7ccff; --secondary: #9db8ff; --nw-sol-bg: #dbe6ff; --nw-sol-fg: #0b1c30; }
.nw-sol-tel { width: 320px; max-width: 100%; margin-inline: auto; padding: 8px; border: 1px solid var(--outline-variant); border-radius: 24px; background: var(--surface-container); }
.nw-sol-tel .nw-sol-app { border-radius: 16px; }
@container (max-width: 340px) { .nw-sol-logo { display: none; } }
@container (max-width: 440px) {
  .nw-sol-body { grid-template-columns: minmax(0, 1fr); }
  .nw-sol-nav { border-right: 0; border-bottom: 1px solid var(--outline-variant); }
  .nw-sol-nav ul { display: flex; flex-wrap: wrap; }
  .nw-sol-kop { right: 8px; }
  .nw-sol-link { flex: 1 1 0; padding: 0 8px; font-size: .85rem; overflow-wrap: normal; }
}

/* Varianten: de link staat in rust zichtbaar (klasse nw-getoond); bij echte focus verschijnt hij ook uit de verborgen toestand. */
.nw-sol-kop[data-var] { transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .35s; }
.nw-sol-kop[data-var]:not(:focus-within):not(.nw-getoond) { opacity: 0; pointer-events: none; }
.im-x-sla-over-link-glij .nw-sol-kop:not(:focus-within):not(.nw-getoond) { transform: translateY(-150%); }
.im-x-sla-over-link-glij .nw-sol-link { background: #fff; color: var(--primary); border: 1px solid #9db4ee; box-shadow: 0 4px 14px rgba(0,40,142,.14); }

.im-x-sla-over-link-toets .nw-sol-kop { transform-origin: 0 0; }
.im-x-sla-over-link-toets .nw-sol-kop:not(:focus-within):not(.nw-getoond) { transform: scale(.92) translateY(-8px); }
.im-x-sla-over-link-toets .nw-sol-link { background: #eef2ff; color: var(--primary); border: 1px solid #9db4ee; }
.im-x-sla-over-link-toets kbd { padding: 1px 7px; border: 1px solid #9db4ee; border-radius: 5px; background: #fff; box-shadow: 0 1px 0 #9db4ee; font: 600 .72rem var(--font); color: var(--on-surface-variant); }

.im-x-sla-over-link-kaart .nw-sol-kop { display: block; width: min(260px, calc(100% - 16px)); padding: 8px; border: 1px solid #9db4ee; border-radius: 12px; background: #fff; box-shadow: 0 6px 20px rgba(0,40,142,.12); }
.im-x-sla-over-link-kaart .nw-sol-kop:not(:focus-within):not(.nw-getoond) { transform: translateY(-10px); }
.im-x-sla-over-link-kaart nav p { margin: 0 6px 4px; font-size: .72rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--on-surface-variant); }
.im-x-sla-over-link-kaart ul { list-style: none; margin: 0; padding: 0; }
.im-x-sla-over-link-kaart .nw-sol-link { display: flex; justify-content: flex-start; width: 100%; background: transparent; color: var(--primary); }
.im-x-sla-over-link-kaart .nw-sol-link:hover, .im-x-sla-over-link-kaart .nw-sol-link:focus { background: #eef2ff; }

.im-x-sla-over-link-doel .nw-sol-main::after { content: ""; position: absolute; inset: 6px; border: 2px solid var(--secondary); border-radius: 8px; opacity: 0; pointer-events: none; }
.im-x-sla-over-link-doel.nw-sol-gesprongen .nw-sol-main::after { animation: im-x-sla-over-link-puls 1.6s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-sla-over-link-puls { 0% { opacity: .9; transform: scale(1.04); } 60% { opacity: .5; transform: scale(1); } 100% { opacity: 0; transform: scale(1); } }
.im-x-sla-over-link-hier { position: absolute; top: 10px; right: 10px; display: inline-block; padding: 2px 10px; border-radius: 999px; background: #eef2ff; color: var(--primary); font-size: .74rem; font-weight: 700; opacity: 0; transform: translateY(-4px); transition: opacity .35s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-sla-over-link-doel.nw-sol-gesprongen .im-x-sla-over-link-hier { opacity: 1; transform: none; }

.im-x-sla-over-link-strook .nw-sol-kop { top: 0; left: 0; right: 0; max-width: none; gap: 0; }
.im-x-sla-over-link-strook .nw-sol-kop:not(:focus-within):not(.nw-getoond) { transform: translateY(-100%); }
.im-x-sla-over-link-strook .nw-sol-link { flex: 1 1 100%; min-height: 56px; border-radius: 0; background: linear-gradient(90deg, #e8eeff, #dbe6ff, #e8eeff); color: var(--primary); border-bottom: 1px solid #9db4ee; }
.im-x-sla-over-link-strook .nw-sol-link:focus, .im-x-sla-over-link-strook .nw-sol-link:focus-visible { outline-offset: -5px; }
.im-x-sla-over-link-strook .nw-sol-ico { animation: im-x-sla-over-link-wip 2.6s cubic-bezier(.4,0,.2,1) 2; }
@keyframes im-x-sla-over-link-wip { 0%, 55%, 100% { transform: translateY(0); } 75% { transform: translateY(3px); } }

.im-x-sla-over-link-tel-wrap .nw-sol-kop { transform-origin: 0 50%; }
.im-x-sla-over-link-tel-wrap .nw-sol-kop:not(:focus-within):not(.nw-getoond) { transform: scaleX(.6); }
.im-x-sla-over-link-tel-wrap .nw-sol-link { background: #fff; color: var(--primary); border: 1px solid #9db4ee; }

.im-x-sla-over-link-naam .nw-sol-kop:not(:focus-within):not(.nw-getoond) { transform: translateY(6px); }
.im-x-sla-over-link-naam .nw-sol-link { flex-direction: column; align-items: flex-start; gap: 0; padding: 6px 14px; border: 1px solid #9db4ee; border-left: 4px solid var(--secondary); background: #fff; color: var(--primary); text-align: left; }
.im-x-sla-over-link-naam .nw-sol-link span { font-size: .74rem; font-weight: 500; color: var(--on-surface-variant); }

.im-x-sla-over-link-ring .nw-sol-kop:not(:focus-within):not(.nw-getoond) { transform: translateY(-6px); }
.im-x-sla-over-link-ring .nw-sol-link { outline: none; box-shadow: 0 0 0 3px #fff; }
.im-x-sla-over-link-ring .nw-sol-link::after { content: ""; position: absolute; inset: -6px; border: 3px solid var(--secondary); border-radius: 12px; opacity: 0; transform: scale(.9); transition: opacity .3s, transform .45s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-sla-over-link-ring .nw-getoond .nw-sol-link::after, .im-x-sla-over-link-ring .nw-sol-link:focus::after { opacity: 1; transform: none; }
@media (forced-colors: active) { .im-x-sla-over-link-ring .nw-sol-link::after { border-color: Highlight; } .nw-sol-link { border: 1px solid LinkText; } }
@media (prefers-reduced-motion: reduce) { .nw-sol-kop[data-var], .im-x-sla-over-link-hier { transition: none; } .im-x-sla-over-link-strook .nw-sol-ico, .im-x-sla-over-link-doel.nw-sol-gesprongen .nw-sol-main::after { animation: none; } }
`;

export const js = `(() => {
  const label = (el) => el.getAttribute("aria-label") || el.textContent.replace(/\\s+/g, " ").trim();
  const zetStatus = (fig, tekst) => { const s = fig && fig.querySelector("[data-nw-sol-status]"); if (s) s.textContent = tekst; };
  const terugzetten = (fig) => {
    fig.querySelectorAll("[data-nw-sol-app]").forEach((a) => a.classList.remove("nw-sol-gesprongen"));
    fig.querySelectorAll("[data-nw-start='focus']").forEach((k) => k.classList.add("nw-focus"));
    const actief = document.activeElement;
    if (actief && fig.querySelector("[data-nw-sol-app]") && fig.querySelector("[data-nw-sol-app]").contains(actief)) actief.blur();
    const s = fig.querySelector("[data-nw-sol-status]"); if (s) s.textContent = s.dataset.start || "";
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-nw-sol-link], [data-nw-sol-demo], [data-nw-sol-tab], [data-nw-sol-reset]");
    if (!t) return;
    const fig = t.closest("figure"), app = fig && fig.querySelector("[data-nw-sol-app]");
    if (t.hasAttribute("data-nw-sol-demo")) { e.preventDefault(); return; }
    if (!app) return;
    if (t.hasAttribute("data-nw-sol-link")) {
      e.preventDefault();
      const doel = app.querySelector("#" + CSS.escape((t.getAttribute("href") || "").slice(1)));
      if (!doel) return;
      const kop = t.closest(".nw-sol-kop"); if (kop) kop.classList.remove("nw-focus", "nw-getoond");
      app.querySelectorAll(".nw-sol-main.nw-focus").forEach((h) => h.classList.remove("nw-focus"));
      app.classList.add("nw-sol-gesprongen");
      doel.focus({ preventScroll: true });
    } else if (t.hasAttribute("data-nw-sol-tab")) {
      const lijst = [...app.querySelectorAll("a[href], input, button")];
      const i = lijst.indexOf(document.activeElement);
      const volgende = lijst[(i + 1) % lijst.length];
      if (volgende) volgende.focus({ preventScroll: true });
    } else if (t.hasAttribute("data-nw-sol-opnieuw")) {
      app.classList.remove("nw-sol-gesprongen");
      const h = app.querySelector(".nw-sol-main"); if (h) h.classList.remove("nw-focus");
      const actief = document.activeElement; if (actief && app.contains(actief)) actief.blur();
      const k = app.querySelector(".nw-sol-kop"); if (k) k.classList.add("nw-focus");
      zetStatus(fig, "De link is weer zichtbaar: activeer hem om opnieuw naar de inhoud te springen.");
    } else if (t.hasAttribute("data-nw-sol-reset")) terugzetten(fig);
  });
  document.addEventListener("focusin", (e) => {
    const el = e.target, app = el.closest && el.closest("[data-nw-sol-app]");
    if (!app) return;
    const fig = app.closest("figure");
    if (el.classList.contains("nw-sol-main")) zetStatus(fig, "Focus staat nu op de hoofdinhoud (tabindex -1). De volgende Tab gaat verder in de inhoud, niet terug naar de balk.");
    else if (el.classList.contains("nw-sol-nav")) zetStatus(fig, "Focus staat nu op de navigatie. De volgende Tab gaat naar het eerste menu-item.");
    else zetStatus(fig, "Focus staat op: " + label(el) + ".");
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target; terugzetten(fig);
    const kops = fig.querySelectorAll(".nw-sol-kop[data-var]");
    kops.forEach((k) => k.classList.remove("nw-getoond"));
    void fig.offsetWidth;
    setTimeout(() => kops.forEach((k) => k.classList.add("nw-getoond")), 350);
  });
})();`;

const P = (n) => nieuwId(n);
const s1 = P("nw-sla-over-link"), s2 = P("nw-sla-over-link"), s3 = P("nw-sla-over-link"), s4 = P("nw-sla-over-link"), s5 = P("nw-sla-over-link"), s6 = P("nw-sla-over-link");
const v = Array.from({ length: 8 }, () => P("im-x-sla-over-link"));

export const sectie = {
  titel: "Sla-over-link (naar de inhoud)",
  doel: "Link die bij de eerste Tab verschijnt en het toetsenbord rechtstreeks naar de hoofdinhoud laat springen, zodat niemand bij elke pagina eerst door de balk en het menu hoeft te tabben (WCAG 2.4.1 Blokken omzeilen). Nog geen component in packages/ui; nu los gebouwd als `sr-only focus:not-sr-only`-link in 2 bestanden (apps/web/src/app/Frame.tsx, apps/web/src/gemeenschap/ChatShell.tsx); apps/web/src/app/frame/PortaalSchil.tsx heeft het doel zonder link (eigen telling met grep in deze sessie: 2 bestanden met de link, 3 met het doel (`tabIndex={-1}`: Frame.tsx, ChatShell.tsx, PortaalSchil.tsx) en 3 die de focus naar `#hoofdinhoud` verplaatsen: App.tsx, frame/useUitschuifmenu.ts en LokaleAi.tsx).",
  props: [
    ["doel", "string", "Optioneel, standaard `#hoofdinhoud`: het id van het element waar de focus heen gaat. Dat element heeft verplicht `tabIndex={-1}`, anders verplaatst de focus niet."],
    ["label", "string", "Optioneel, standaard *Naar de inhoud*; de zichtbare tekst is ook de toegankelijke naam."],
    ["extra", "{ doel: string; label: string }[]", "Optioneel: meer links, bijvoorbeeld *Naar de navigatie*; ze verschijnen samen met de eerste."],
    ["Toetsenbord", "Tab, Enter", "Moet de eerste tabstop van de pagina zijn; Enter volgt de link en zet de focus op het doel. Zonder Tab blijft de link onzichtbaar."],
  ],
  staten: [
    staat("Verborgen (rust)", app({ pre: s1, kop: kop(s1, L1, { sr: true }), klasse: "nw-sol-breed" }) + status("Het scherm toont de link niet; hij is wel de eerste tabstop en wordt door schermlezers voorgelezen.") + knoppen(true, true), "Visueel verborgen met knippen (niet `display: none`): de link blijft focusbaar. Druk op Tab, of op de knop, om hem te laten verschijnen."),
    staat("Zichtbaar bij focus", app({ pre: s2, kop: kop(s2, L1, { sr: true, focus: true, ring: 0 }) }), "Linksboven over de bovenbalk, 44 px hoog, met een focusring van 3 px; de tekst is het enige dat de link nodig heeft. De 3 px in `--secondary` is een voorstel; nu gebruikt `Frame.tsx` een ring van 2 px in primary met 2 px afstand."),
    staat("Na activeren: focus op de inhoud", app({ pre: s3, kop: kop(s3, L1, { sr: true }), klasse: "nw-sol-breed", hoofd: "nw-focus" }) + status("De focus staat op de hoofdinhoud; de volgende Tab gaat verder in de inhoud. Met Opnieuw verschijnt de link weer.", ) + knoppen(false, false, true), "De link is verdwenen omdat de focus hem heeft verlaten; het doel (`tabindex=-1`) toont een zichtbare focusring en de volgende Tab gaat verder in de inhoud. Hier is de ring gesimuleerd; in de app geeft de browser de echte focus."),
    staat("Twee links (inhoud en navigatie)", app({ pre: s4, kop: kop(s4, L2, { sr: true, focus: true, ring: 1 }), klasse: "nw-sol-breed" }) + status("Tab loopt langs beide links; de tweede heeft nu focus.") + knoppen(true, true), "Beide links verschijnen samen zolang de focus er een raakt. Het navigatiedoel heeft ook `tabindex=-1`."),
    staat("Donker thema", app({ pre: s5, kop: kop(s5, L1, { sr: true, focus: true, ring: 0 }), klasse: "nw-sol-donker" }), "Lichte link op de donkere balk (omgekeerde kleuren); contrast van tekst en focusring blijft boven AA."),
    staat("Smal scherm (320 px)", `<div class="nw-sol-tel">${app({ pre: s6, kop: kop(s6, L2, { sr: true, focus: true, ring: 0 }) })}</div>`, "Op een smal scherm delen de twee links de breedte van de kop en staan ze naast elkaar, elk 44 px hoog; het menu blijft zichtbaar."),
  ],
  verbeterpunten: [
    "Eén component vervangt de losse `sr-only focus:not-sr-only`-bouwsels in `Frame.tsx` en `ChatShell.tsx` en houdt tekst, positie, kleur en focusring gelijk (nu wijkt de Hub-variant af: de standaardomlijning van de browser in plaats van de ring van `Frame.tsx`, en een vaste tekst in plaats van `t('app.overslaan')`).",
    "Het component verzorgt de valkuil zelf: het controleert dat het doel `tabIndex={-1}` heeft en verplaatst de focus bij activeren, zodat een nieuw scherm de link niet kan vergeten of laten ontbreken (`PortaalSchil.tsx` heeft nu het doel maar geen link). Het component zet de link ook `inert` zolang de uitschuiflade open is, zoals `Frame.tsx` nu doet, en neemt de drie plekken over die de focus naar `#hoofdinhoud` verplaatsen.",
    "Meerdere links (inhoud, navigatie, zoeken) en het donkere thema zijn dan instelbaar in plaats van per plek opnieuw uitgevonden; de link blijft de eerste tabstop op elk scherm.",
  ],
};

export const varianten = [
  variant("Glijdt uit de balk", app({ pre: v[0], klasse: "im-x-sla-over-link-glij nw-sol-breed", kop: kop(v[0], [["hoofd", `${pijlOmlaag} Naar de inhoud`]], { getoond: true }) }) + status("Activeer de link of druk op Tab: de focus gaat naar de hoofdinhoud."), "De link glijdt zacht van boven in beeld bij focus; in rust staat hij er al. Alleen `transform` en `opacity`."),
  variant("Met toetsaanduiding", app({ pre: v[1], klasse: "im-x-sla-over-link-toets", kop: kop(v[1], [["hoofd", `Naar de inhoud <kbd aria-hidden="true">Enter</kbd>`]], { getoond: true }) }) + status("Activeer de link of druk op Tab: de focus gaat naar de hoofdinhoud."), "Een toetsje *Enter* vertelt wat de link doet; het toetsje is decoratief en zit niet in de toegankelijke naam."),
  variant("Sprongkaart met bestemmingen", app({ pre: v[2], klasse: "im-x-sla-over-link-kaart nw-sol-breed", kop: `<div class="nw-sol-kop nw-getoond" data-var><nav aria-labelledby="${v[2]}-kop"><p id="${v[2]}-kop">Snel naar</p><ul><li><a class="nw-sol-link" href="#${v[2]}-hoofd" data-nw-sol-link>Naar de inhoud</a></li><li><a class="nw-sol-link" href="#${v[2]}-nav" data-nw-sol-link>Naar de navigatie</a></li><li><a class="nw-sol-link" href="#${v[2]}-zoek" data-nw-sol-link>Naar zoeken</a></li></ul></nav></div>` }) + status("Kies een bestemming: de focus gaat er direct heen."), "Eén kaartje met drie bestemmingen voor pagina's met meerdere blokken; de lijst is een `nav` met een eigen naam."),
  variant("Doel licht op", app({ pre: v[3], klasse: "im-x-sla-over-link-doel", hier: true, kop: kop(v[3], L1, { getoond: true }) }) + status("Activeer de link en kijk waar de focus landt."), "Na het springen pulseert een zachte rand rond het doel en verschijnt *U bent hier*: ook zichtbaar voor wie de focusring mist."),
  variant("Volle strook", app({ pre: v[4], klasse: "im-x-sla-over-link-strook", kop: kop(v[4], [["hoofd", `Naar de inhoud ${pijlOmlaag}`]], { getoond: true }) }) + status("De strook beslaat de hele bovenbalk."), "De link beslaat de volle breedte en hoogte van de bovenbalk (56 px): een groot, makkelijk raakbaar doel; het pijltje beweegt twee keer rustig."),
  variant("Telefoon: van links uitrollend", `<div class="nw-sol-tel im-x-sla-over-link-tel-wrap">${app({ pre: v[5], kop: kop(v[5], L1, { getoond: true }) })}</div>` + status("Telefoonvorm van 320 px: de link heeft de volle breedte van de kop."), "Op 320 px rolt de link van links uit over de volle breedte van de kop, 44 px hoog."),
  variant("Met de paginanaam", app({ pre: v[6], klasse: "im-x-sla-over-link-naam", kop: kop(v[6], [["hoofd", `<span>Naar de inhoud:</span><b>Btw-aangifte derde kwartaal 2026</b>`]], { getoond: true }) }) + status("De link noemt de pagina waar u heen springt."), "De link noemt de paginakop, zodat duidelijk is waar de sprong landt; de zichtbare tekst is de toegankelijke naam."),
  variant("Dubbele focusring", app({ pre: v[7], klasse: "im-x-sla-over-link-ring", kop: kop(v[7], L1, { getoond: true }) }) + status("Binnenrand wit, buitenrand blauw: leesbaar op licht en donker."), "Een witte binnenrand en een blauwe buitenrand die zacht open schaalt; leesbaar op elke achtergrond en in hoog contrast (`forced-colors`)."),
];
