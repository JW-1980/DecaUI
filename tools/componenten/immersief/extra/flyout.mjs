// Immersieve varianten van de Flyout (packages/ui, besluit operator FLYOUT-1; IMMERSIEF-STANDAARD-1). Klassen:
// .im-x-flyout-
// Afgeleid van de kandidaat Menu (nieuw/menu.mjs, diepte/menu.mjs). Elke variant is dezelfde flyout als het component:
// een niet-modaal, aan zijn opener verankerd venster met een benoemde groep (`role="group"`, geen `role="dialog"` en
// geen `role="menu"`), hier als de groep Boekhouding naast de ingeklapte zijbalk. De opener draagt `aria-expanded` en
// `aria-controls` (alleen als hij open is), geen `aria-haspopup`. Escape sluit en zet de focus terug op de opener; een
// klik buiten sluit. Beweging: alleen transform en opacity (variant 8 ook `backdrop-filter`, niet overnemen); openen en
// sluiten 200 ms (variant 7: 300 ms), de items van variant 5 samen 300 ms en de lichtband van variant 8 600 ms; eenmalig,
// niets eindeloos. Met Alle animaties uit of minder beweging staat direct de eindtoestand.
import { variant } from "../runtime.mjs";

const p = "im-x-flyout-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

const PAD = {
  overzicht: "M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  // lucide BookOpen, hetzelfde icoon als de groep Boekhouding in de zijbalk.
  boek: "M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
  verkoop: "M3 3h18v4H3zM5 7v13h14V7M9 12h6",
  bank: "M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3l9 5H3z",
};
const ico = (n) => `<svg class="${p}ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;

const ITEMS = ["Journaal", "Memoriaal", "Bank", "Kas", "Grootboek"];

/** Eén flyout naast een railknop. `id` maakt de id's uniek; `open` is de begintoestand. */
const flyout = (id, { open = true, markering = false, extra = "" } = {}) => {
  const fid = `${p}${id}-groep`;
  const kop = `${p}${id}-kop`;
  const lijst = ITEMS.map(
    (naam, i) => `<li><a class="${p}item" href="#flyout"${i === 0 ? ' aria-current="page"' : ""}>${naam}</a></li>`,
  ).join("");
  return `<div class="${p}app" data-${p}app><nav class="${p}rail" aria-label="Hoofdnavigatie (ingeklapt)">
<button type="button" class="${p}railknop" aria-label="Overzicht">${ico("overzicht")}</button>
<button type="button" class="${p}railknop ${p}opener" aria-label="Boekhouding" aria-expanded="${open}"${open ? ` aria-controls="${fid}"` : ""} data-${p}doel="${fid}">${ico("boek")}</button>
<button type="button" class="${p}railknop" aria-label="Verkoop">${ico("verkoop")}</button>
<button type="button" class="${p}railknop" aria-label="Bank">${ico("bank")}</button>
</nav><div class="${p}pagina" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
<div class="${p}flyout" id="${fid}" role="group" aria-labelledby="${kop}" data-plaatsing="right-start"${open ? "" : " hidden"}>
<div class="${p}kop"><p class="${p}koptekst" id="${kop}">Boekhouding</p><span class="${p}telling" aria-hidden="true">${ITEMS.length}</span></div>
<ul class="${p}lijst">${markering ? `<li class="${p}markering" aria-hidden="true"></li>` : ""}${lijst}</ul>${extra}</div></div>`;
};

/** Telefoon: de groep als blad van onderen (variant 7, niet overnemen). */
const telefoon = (id) => {
  const fid = `${p}${id}-groep`;
  const kop = `${p}${id}-kop`;
  const lijst = ITEMS.map((naam, i) => `<li><a class="${p}item" href="#flyout"${i === 0 ? ' aria-current="page"' : ""}>${naam}</a></li>`).join("");
  return `<div class="${p}tel" data-${p}app><div class="${p}telbalk"><span class="${p}merk">Journaal</span><button type="button" class="${p}railknop ${p}opener" aria-label="Boekhouding" aria-expanded="true" aria-controls="${fid}" data-${p}doel="${fid}">${ico("boek")}</button></div><div class="${p}pagina" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="${p}sluier" aria-hidden="true"></div><div class="${p}flyout ${p}blad" id="${fid}" role="group" aria-labelledby="${kop}"><span class="${p}greep" aria-hidden="true"></span><div class="${p}kop"><p class="${p}koptekst" id="${kop}">Boekhouding</p><span class="${p}telling" aria-hidden="true">${ITEMS.length}</span></div><ul class="${p}lijst">${lijst}</ul></div></div>`;
};

export const css = `
.im-podium > .${p}w { flex: 1 1 100%; min-width: 0; }
/* De flyout ligt naast de zijbalk: de variant krijgt de volle breedte van het raster, zoals de werkomgevingwisselaar. */
.im-grid > .im-state:has(.${p}w) { grid-column: 1 / -1; }
.${p}w { width: 100%; max-width: 560px; min-width: 0; margin-inline: auto; text-align: left; }
.${p}app { position: relative; display: flex; min-height: 380px; border: 1px solid var(--outline-variant); border-radius: var(--podium-venster-radius, 12px); background: var(--surface-low); overflow: hidden; }
.${p}rail { flex: none; display: flex; flex-direction: column; align-items: center; gap: 4px; width: 60px; padding: 8px 0; border-right: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${p}railknop { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${p}railknop:hover { background: var(--surface-low); color: var(--on-surface); }
.${p}railknop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
/* De opener van de groep met het actieve scherm, zoals groepOpenerKlasse in de hoofdnavigatie: primaire tint, en
   open sterker met een binnenrand. */
.${p}opener { background: color-mix(in srgb, var(--primary) 10%, var(--surface-lowest)); color: var(--primary); }
.${p}opener[aria-expanded="true"] { background: color-mix(in srgb, var(--primary) 16%, var(--surface-lowest)); color: var(--primary); outline: 1px solid var(--primary); outline-offset: -1px; }
.${p}ico { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${p}pagina { flex: 1; display: grid; align-content: start; gap: 12px; padding: 20px; }
.${p}pagina i { display: block; height: 12px; border-radius: 4px; background: var(--surface-high); }
.${p}pagina i:nth-child(1) { width: 40%; height: 18px; } .${p}pagina i:nth-child(3) { width: 75%; } .${p}pagina i:nth-child(4) { width: 60%; }
/* De flyout ligt over de pagina naast de opener (right-start, afstand 8 px) en schuift niets op. */
.${p}flyout { position: absolute; top: 60px; left: 68px; z-index: 2; display: flex; flex-direction: column; width: min(240px, calc(100% - 80px)); overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 16px; background: var(--surface-lowest); box-shadow: var(--pn-schaduw-3, 0 1px 2px var(--immersie-schaduw), 0 12px 28px var(--immersie-schaduw)); transform-origin: left top; }
.${p}flyout[hidden] { display: none; }
.${p}kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 12px 16px; border-bottom: 1px solid var(--outline-variant); }
.${p}koptekst { margin: 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: .6875rem; line-height: .875rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: var(--on-surface-variant); }
.${p}telling { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--surface-low); font-size: .6875rem; line-height: .875rem; letter-spacing: .02em; font-weight: 600; color: var(--on-surface-variant); }
.${p}lijst { position: relative; display: grid; gap: 2px; margin: 0; padding: 8px; list-style: none; }
.${p}lijst > li:not(.${p}markering) { position: relative; z-index: 1; }
.${p}item { display: flex; align-items: center; min-height: 44px; padding: 0 12px; border-radius: 8px; color: var(--on-surface); font-size: .9rem; text-decoration: none; }
.${p}item:hover { background: var(--surface-low); }
.${p}item:focus-visible { outline: 2px solid var(--primary); outline-offset: -2px; }
.${p}item[aria-current="page"] { font-weight: 600; color: var(--primary); background: var(--surface-container); box-shadow: inset 3px 0 0 var(--primary); }
.${p}markering { display: none; }

/* 1 Ontvouwen vanuit de knop (standaard; zoals Flyout in packages/ui): 200 ms schaal 94\u00a0% naar 100\u00a0% en invagen vanuit
   de kant van de opener, schaduw van niveau 3. Eenmalig bij openen. */
.${p}v1 .${p}flyout { animation: ${p}ontvouw 200ms ${zacht} both; }
@keyframes ${p}ontvouw { from { opacity: 0; transform: scale(.94); } }

/* 2 Glijdende markering: één zachte markering glijdt naar het item onder de aanwijzer of met de focus (200 ms). */
.${p}v2 .${p}flyout { animation: ${p}ontvouw 200ms ${zacht} both; }
.${p}v2 .${p}markering { display: block; position: absolute; left: 8px; right: 8px; top: 8px; height: 44px; border-radius: 8px; background: var(--surface-low); transform: translateY(var(--y, 0px)); transition: transform 200ms ${zacht}; }
.${p}v2 .${p}item:hover { background: transparent; }

/* 3 Rand aan de kant van de opener (accent): naast het ontvouwen groeit aan de kant van de opener een primaire rand
   van 3 px ter hoogte van de opener (schaal 0 naar 1, 200 ms, 80 ms na het openen), zodat zichtbaar is bij welke knop
   de groep hoort. De opener ligt hier van 56 tot 100 px, de flyout begint op 60 px: de rand loopt tot 40 px, maar begint
   pas na de hoekstraal (16 px), zodat zijn begin recht en volledig zichtbaar is; naast de kop en niet naast de items
   (geen botsing met de markering van het actieve item). */
.${p}v3 .${p}flyout { animation: ${p}ontvouw 200ms ${zacht} both; }
.${p}v3 .${p}flyout::before { content: ""; position: absolute; top: 16px; left: 0; z-index: 3; width: 3px; height: 24px; border-radius: 0 999px 999px 0; background: var(--primary); transform-origin: top; animation: ${p}rand 200ms 80ms ${zacht} both; pointer-events: none; }
@keyframes ${p}rand { from { transform: scaleY(0); } }

/* 4 Schuift uit de zijbalk: 8 px van links en invagen in 200 ms, zonder schaal. */
.${p}v4 .${p}flyout { animation: ${p}schuif 200ms ${zacht} both; }
@keyframes ${p}schuif { from { opacity: 0; transform: translateX(-8px); } }

/* 5 Items komen na elkaar binnen (niet overnemen): elk item 30 ms later, 4 px omhoog en invagen. */
.${p}v5 .${p}flyout { animation: ${p}ontvouw 200ms ${zacht} both; }
.${p}v5 .${p}lijst > li { animation: ${p}item 180ms ${zacht} both; }
.${p}v5 .${p}lijst > li:nth-child(2) { animation-delay: 30ms; } .${p}v5 .${p}lijst > li:nth-child(3) { animation-delay: 60ms; }
.${p}v5 .${p}lijst > li:nth-child(4) { animation-delay: 90ms; } .${p}v5 .${p}lijst > li:nth-child(5) { animation-delay: 120ms; }
@keyframes ${p}item { from { opacity: 0; transform: translateY(4px); } }

/* 6 Sluiten krimpt terug naar de knop: openen zoals de standaard, sluiten in 200 ms (overlay, regel 2) terug naar 94\u00a0%
   en uitvagen. */
.${p}v6 .${p}flyout { animation: ${p}ontvouw 200ms ${zacht} both; }
.${p}v6 .${p}flyout.${p}sluit { animation: ${p}terug 200ms ease-in both; pointer-events: none; }
@keyframes ${p}terug { to { opacity: 0; transform: scale(.94); } }

/* 7 Telefoon: blad van onderen (niet overnemen) */
.${p}tel { position: relative; display: flex; flex-direction: column; width: min(100%, 340px); min-height: 360px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 18px; background: var(--surface-low); overflow: hidden; }
.${p}telbalk { position: relative; z-index: 3; display: flex; align-items: center; justify-content: space-between; padding: 6px 8px 6px 14px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${p}merk { font-weight: 700; color: var(--on-surface); }
/* De sluier gebruikt de overlaykleur van de deklaag (blad, 45\u00a0%); die is in licht en donker donker, dus dimt in beide
   thema's. De balk met de opener ligt erboven en blijft leesbaar. */
.${p}sluier { position: absolute; inset: 0; z-index: 1; background: color-mix(in srgb, var(--overlay, #0d1030) 45%, transparent); animation: ${p}sluier 300ms ease both; }
.${p}tel:not(.${p}open) .${p}sluier { display: none; }
@keyframes ${p}sluier { from { opacity: 0; } }
.${p}blad { top: auto; left: 0; right: 0; bottom: 0; width: auto; border-radius: 16px 16px 0 0; transform-origin: bottom; animation: ${p}blad 300ms ${zacht} both; }
@keyframes ${p}blad { from { transform: translateY(100%); } }
.${p}greep { align-self: center; width: 36px; height: 4px; margin-top: 8px; border-radius: 999px; background: var(--outline-variant); }

/* 8 Glazen paneel met lichtrand (niet overnemen): het paneel is doorschijnend glas en een lichtband trekt eenmaal over
   de rand. Decoratief. */
.${p}v8 .${p}pagina i:nth-child(2) { background: var(--primary); opacity: .5; }
.${p}v8 .${p}flyout { animation: ${p}ontvouw 200ms ${zacht} both; background: color-mix(in srgb, var(--surface-lowest) 72%, transparent); backdrop-filter: blur(12px) saturate(1.4); }
.${p}v8 .${p}flyout::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(105deg, transparent 35%, color-mix(in srgb, var(--surface-lowest) 70%, transparent) 50%, transparent 65%); transform: translateX(-100%); animation: ${p}glans 600ms 200ms ease-out both; pointer-events: none; }
@keyframes ${p}glans { to { transform: translateX(100%); } }

html.animaties-uit .${p}w *, html.animaties-uit .${p}w *::before, html.animaties-uit .${p}w *::after { animation: none !important; transition: none !important; }
@media (prefers-reduced-motion: reduce) {
  .${p}w *, .${p}w *::before, .${p}w *::after { animation: none !important; transition: none !important; }
}
`;

export const js = `
(() => {
  const P = "${p}";
  const rustig = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("animaties-uit");
  const zetMarkering = (lijst, item) => {
    const m = lijst && lijst.querySelector("." + P + "markering");
    if (m && item) m.style.setProperty("--y", (item.closest("li").offsetTop - 8) + "px");
  };
  const actieveMarkering = (app) => {
    const lijst = app.querySelector("." + P + "lijst");
    zetMarkering(lijst, lijst && lijst.querySelector("[aria-current=page]"));
  };
  const flyoutVan = (app) => app.querySelector("." + P + "flyout");
  const openerVan = (app) => app.querySelector("." + P + "opener");
  function open(app) {
    const f = flyoutVan(app), k = openerVan(app);
    f.classList.remove(P + "sluit");
    f.hidden = false;
    app.classList.add(P + "open");
    k.setAttribute("aria-expanded", "true");
    k.setAttribute("aria-controls", f.id);
    actieveMarkering(app);
    // Zoals Flyout (focusBijOpenen="actief"): de focus gaat naar het actieve item.
    const a = f.querySelector("[aria-current=page]") || f.querySelector("." + P + "item");
    if (a) a.focus({ preventScroll: true });
  }
  function sluit(app, focus) {
    const f = flyoutVan(app), k = openerVan(app);
    k.setAttribute("aria-expanded", "false");
    k.removeAttribute("aria-controls");
    app.classList.remove(P + "open");
    if (focus) k.focus({ preventScroll: true });
    if (app.closest("." + P + "v6") && !rustig()) {
      f.classList.add(P + "sluit");
      const klaar = () => { if (f.classList.contains(P + "sluit")) { f.hidden = true; f.classList.remove(P + "sluit"); } };
      f.addEventListener("animationend", klaar, { once: true });
      setTimeout(klaar, 400);
      return;
    }
    f.hidden = true;
  }
  document.addEventListener("click", (e) => {
    // De knop Opnieuw afspelen opent de flyout zelf (im-herspeel); die klik sluit niets.
    if (!e.target.closest || e.target.closest(".im-herspeel")) return;
    const app = e.target.closest("[data-" + P + "app]");
    document.querySelectorAll("[data-" + P + "app]." + P + "open").forEach((a) => { if (a !== app) sluit(a, false); });
    if (!app) return;
    const opener = e.target.closest("." + P + "opener");
    if (opener) { if (app.classList.contains(P + "open")) sluit(app, false); else open(app); return; }
    const item = e.target.closest("." + P + "item");
    if (item) {
      e.preventDefault();
      app.querySelectorAll("." + P + "item").forEach((i) => i.removeAttribute("aria-current"));
      item.setAttribute("aria-current", "page");
      sluit(app, false);
      return;
    }
    // Klik buiten de flyout (op de pagina of een andere railknop) sluit zonder de focus te verplaatsen.
    if (!e.target.closest("." + P + "flyout") && app.classList.contains(P + "open")) sluit(app, false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !e.target.closest) return;
    const app = e.target.closest("[data-" + P + "app]." + P + "open");
    if (app) { e.preventDefault(); sluit(app, true); }
  });
  const volg = (e) => {
    const item = e.target.closest && e.target.closest("." + P + "v2 ." + P + "item");
    if (item) zetMarkering(item.closest("." + P + "lijst"), item);
  };
  document.addEventListener("pointerover", volg);
  document.addEventListener("focusin", volg);
  document.addEventListener("pointerout", (e) => {
    const lijst = e.target.closest && e.target.closest("." + P + "v2 ." + P + "lijst");
    if (lijst && !lijst.contains(e.relatedTarget)) {
      const f = lijst.querySelector(":focus");
      zetMarkering(lijst, f || lijst.querySelector("[aria-current=page]"));
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-" + P + "app]").forEach((app) => {
      const f = flyoutVan(app);
      f.hidden = true; void f.offsetWidth;
      app.classList.add(P + "open"); f.hidden = false;
      openerVan(app).setAttribute("aria-expanded", "true");
      openerVan(app).setAttribute("aria-controls", f.id);
      actieveMarkering(app);
    });
  });
  const init = () => document.querySelectorAll("[data-" + P + "app]").forEach((app) => {
    if (!flyoutVan(app).hidden) app.classList.add(P + "open");
    actieveMarkering(app);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
`;

const w = (inhoud, klas) => `<div class="${p}w ${klas}">${inhoud}</div>`;

export const varianten = [
  variant(
    "Ontvouwen vanuit de knop",
    w(flyout("v1"), `${p}v1`),
    "De groep groeit uit de kant van zijn opener (schaal 94\u00a0% naar 100\u00a0% en invagen, 200 ms) met de schaduw van niveau 3; eenmalig bij openen, sluiten is direct. Dit is wat `Flyout` in `packages/ui` doet, afgeleid van `menu·1` met de duur gelijkgetrokken (280 ms wordt 200 ms). Klik op het boek in de zijbalk om te sluiten en te openen; Esc sluit en zet de focus terug op de knop.",
  ),
  variant(
    "Glijdende markering",
    w(flyout("v2", { markering: true }), `${p}v2`),
    "Eén zachte markering glijdt naar het item onder de aanwijzer of met de focus (200 ms, alleen `transform`), zodat bij snel pijlen de plek leesbaar blijft; zonder aanwijzer of focus staat zij op het actieve scherm. Afgeleid van `menu·2`. In de hoofdnavigatie glijdt de markering van het actieve scherm al met `GlijdendeMarkering`; deze variant voegt de markering voor aanwijzen en focus toe en vraagt een extra element in de inhoud van de flyout.",
  ),
  variant(
    "Rand aan de kant van de opener",
    w(flyout("v3"), `${p}v3`),
    "Naast het ontvouwen van de standaard groeit aan de kant van de opener een primaire rand van 3 px, ter hoogte (of breedte) van de opener en buiten de afgeronde hoeken van de flyout (200 ms, 80 ms na het openen, alleen `transform`), zodat zichtbaar is bij welke knop de groep hoort. `Flyout` zet de plek van de opener als `--flyout-anker-start` en `--flyout-anker-maat`; de rand groeit dezelfde kant op als de flyout (bij `*-end` van onder of rechts). Bedoeld voor een opener in een rij gelijke knoppen, zoals de ingeklapte zijbalk. De rand volgt de plaatsing: links bij `right-*`, rechts bij `left-*`, boven bij `bottom-*` en onder bij `top-*`. Afgeleid van `menu·7` (verankering).",
  ),
  variant(
    "Schuift uit de zijbalk",
    w(flyout("v4"), `${p}v4`),
    "De groep schuift 8 px vanuit de zijbalk in en vaagt in (200 ms), zonder schaal. Een rustiger alternatief voor de standaard naast een zijbalk; het past alleen bij een plaatsing aan de zijkant (`right-*` of `left-*`).",
  ),
  variant(
    "Items komen na elkaar binnen",
    w(flyout("v5"), `${p}v5`),
    "Na het ontvouwen komen de items elk 30 ms later binnen (4 px omhoog en invagen). Afgeleid van het gestaffelde binnenkomen van de oorspronkelijke `menu·1`.",
  ),
  variant(
    "Sluiten krimpt terug naar de knop",
    w(flyout("v6"), `${p}v6`),
    "Openen zoals de standaard; sluiten krimpt in 200 ms terug naar de knop en vaagt uit, zodat zichtbaar is waar de groep heen ging. `Flyout` verwijdert zich nu direct bij sluiten; deze variant vraagt dat het component even wacht met verwijderen, zonder dat de focus of de toegankelijke toestand later wisselt.",
  ),
  variant(
    "Telefoon: blad van onderen",
    w(telefoon("v7"), `${p}v7`),
    "Op een telefoon komt de groep als blad van onderen omhoog (300 ms, alleen `transform`) met een handgreep en een gedimde achtergrond. Afgeleid van `menu·6`.",
  ),
  variant(
    "Glazen paneel met lichtrand",
    w(flyout("v8"), `${p}v8`),
    "Het paneel is doorschijnend glas (`backdrop-filter`) en een lichtband trekt eenmaal in 600 ms over de rand. Decoratief: het vertelt niets dat er zonder niet ook staat.",
  ),
];
