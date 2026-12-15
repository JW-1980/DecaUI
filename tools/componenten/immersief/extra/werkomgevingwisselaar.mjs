// Immersieve varianten van de Werkomgevingwisselaar (packages/ui, MK-2; besluit operator IMMERSIEF-WISSELAAR-1,
// 12-12-2026). Klassen: .im-x-werkomgevingwisselaar-
// Elke variant is dezelfde knop als het component: pictogram, "Werkomgeving:", naam, rollabel en pijl, minimaal 44 px
// hoog, in een strook van de bovenbalk. De knop opent het wisselscherm van de app (aria-haspopup="dialog") en kiest zelf
// niets. Beweging: alleen transform en opacity, 100 tot 250 ms, niets eindeloos behalve het skelet zolang het laadt.
// Met Alle animaties uit of minder beweging staat direct de eindtoestand.
import { variant } from "../runtime.mjs";

const p = "im-x-werkomgevingwisselaar-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

const gebouw = `<svg class="${p}ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18zM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4"/></svg>`;
const pijl = `<span class="${p}pijl" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg></span>`;

// Rollabel zoals Statuslabel: pictogram (CheckCircle2, Info of Circle uit lucide) vóór de tekst.
const BADGE_PAD = {
  succes: "M22 12a10 10 0 1 1-20 0a10 10 0 0 1 20 0M9 12l2 2l4-4",
  info: "M22 12a10 10 0 1 1-20 0a10 10 0 0 1 20 0M12 16v-4M12 8h.01",
  neutraal: "M22 12a10 10 0 1 1-20 0a10 10 0 0 1 20 0",
};
const badgeIco = (toon) => `<svg class="${p}bico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${BADGE_PAD[toon]}"/></svg>`;
const badge = (toon, rol, klas = "") => `<span class="badge badge-${toon}${klas ? " " + klas : ""}">${badgeIco(toon)}${rol}</span>`;

/** De knop zoals het component hem tekent. `id` maakt de id's uniek; `naam`, `rol` en `toon` zijn voorbeeldgegevens. */
// De rol krijgt de toon zoals in het product (CloudSessie.tsx): Beheerder "succes", elke andere rol "info".
const knop = (id, { naam = "Kantoor De Vries", rol = "Eigenaar", toon = "info", klas = "", attr = "", naamKlas = "", titel = true } = {}) =>
  `<button type="button" class="${p}knop ${klas}" aria-haspopup="dialog" aria-label="Werkomgeving: ${naam}. Wisselen" aria-describedby="${p}${id}-rol"${attr}>${gebouw}<span class="${p}label">Werkomgeving:</span><strong class="${p}naam ${naamKlas}"${titel ? ` title="${naam}"` : ""}>${naam}</strong><span class="${p}rolvak" id="${p}${id}-rol">${badge(toon, rol, `${p}rol`)}</span>${pijl}</button>`;

/** Strook van de bovenbalk waarin de knop staat. */
const balk = (inhoud, klas = "") => `<div class="${p}balk ${klas}"><span class="${p}merk">Boekhouder</span>${inhoud}</div>`;

const OPTIES = [
  ["Kantoor De Vries", "Eigenaar", "info"],
  ["Bakkerij Jansen B.V.", "Adviseur", "info"],
  ["Stichting Het Anker", "Beheerder", "succes"],
];
const lijst = (id, actief = 0) =>
  `<div class="${p}paneel" role="dialog" aria-label="Werkomgeving wisselen" id="${p}${id}-paneel"><p class="${p}paneelkop">Werkomgeving wisselen</p><ul class="${p}opties"><li class="${p}markering" aria-hidden="true"></li>${OPTIES.map(([naam, rol, toon], i) => `<li><button type="button" class="${p}optie" data-naam="${naam}" data-rol="${rol}" data-toon="${toon}"${i === actief ? ' aria-current="true"' : ""}><span class="${p}optienaam">${naam}</span>${badge(toon, rol)}</button></li>`).join("")}</ul></div>`;

export const css = `
.im-podium > .${p}w { flex: 1 1 100%; min-width: 0; }
/* De knop staat in een strook van de bovenbalk: de variant krijgt de volle breedte van het raster, zoals Gebruikersmenu. */
.im-grid > .im-state:has(.${p}w) { grid-column: 1 / -1; }
.${p}w { display: grid; gap: 10px; width: 100%; max-width: 560px; min-width: 0; margin-inline: auto; text-align: left; }
.${p}balk { container: imxwo / inline-size; position: relative; display: flex; align-items: center; gap: 12px; min-width: 0; min-height: 56px; padding: 6px 10px; border: 1px solid var(--outline-variant); border-radius: var(--podium-venster-radius, 12px); background: var(--podium-balk, var(--surface-lowest)); box-shadow: var(--podium-balk-schaduw, none); }
.${p}merk { flex: none; font-weight: 700; font-size: .9rem; color: var(--primary); }
.${p}knop { position: relative; display: inline-flex; align-items: center; gap: 8px; min-width: 0; max-width: 100%; min-height: 44px; padding: 4px 8px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .9rem; cursor: pointer; }
.${p}knop:hover { background: var(--surface-low); }
.${p}knop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${p}ico { width: 16px; height: 16px; flex: none; fill: none; stroke: var(--primary); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${p}label { color: var(--on-surface-variant); white-space: nowrap; }
.${p}naam { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.${p}rolvak { flex: none; display: inline-flex; }
.${p}bico { width: 12px; height: 12px; flex: none; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${p}pijl { flex: none; display: grid; place-items: center; width: 16px; height: 16px; color: var(--on-surface-variant); }
.${p}knop[aria-expanded="true"] .${p}pijl { transform: rotate(180deg); }
.${p}pijl svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
/* Zoals het component: onder de breedte van een telefoon blijven alleen pictogram, naam en pijl zichtbaar. */
@container imxwo (max-width: 420px) {
  .${p}label, .${p}rolvak { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .${p}merk { display: none; }
}
.${p}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.${p}demo { display: flex; flex-wrap: wrap; gap: 8px; }
.${p}demo .btn { min-height: 44px; }

/* 1 Rustige reactie op aanwijzen: bij aanwijzen kleurt het vlak iets op (.knop:hover); bij aanwijzen of focus wordt de
   rand sterker en kleurt de pijl primair; indrukken zakt 1 px. Kleuren direct; alleen transform beweegt (120 ms). */
.${p}v1 { transition: transform 120ms ${zacht}; }
.${p}v1 .${p}pijl { transition: transform 120ms ${zacht}; }
.${p}v1:is(:hover, :focus-visible) { border-color: var(--outline); }
.${p}v1:is(:hover, :focus-visible) .${p}pijl { color: var(--primary); transform: translateY(2px); }
.${p}v1:active { transform: translateY(1px); }

/* 2 Naam vloeit over na wisselen: de nieuwe naam en rol komen op dezelfde plek binnen (220 ms). */
.${p}v2 .${p}naam, .${p}v2 .${p}rolvak { display: inline-block; }
.${p}v2.${p}nieuw .${p}naam, .${p}v2.${p}nieuw .${p}rolvak { animation: ${p}in 220ms ${zacht} both; }
.${p}v2.${p}nieuw .${p}rolvak { animation-delay: 40ms; }
@keyframes ${p}in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

/* 3 Wisselscherm groeit uit de knop */
.${p}paneel { position: relative; z-index: 1; width: min(100%, 320px); padding: 8px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: var(--immersie-schaduw, 0 12px 32px rgb(11 28 48 / .14)); }
.${p}paneelkop { margin: 2px 6px 8px; font-weight: 600; font-size: .85rem; color: var(--on-surface-variant); }
/* Het wisselscherm ligt over de pagina (de grijze regels) en schuift niets op. */
.${p}v3w { container: imxwo3 / inline-size; position: relative; }
.${p}achter { display: grid; gap: 10px; min-height: 190px; padding: 6px 12px; }
.${p}achter i { display: block; height: 12px; border-radius: 4px; background: var(--surface-high); }
.${p}achter i:nth-child(1) { width: 45%; height: 18px; } .${p}achter i:nth-child(3) { width: 70%; } .${p}achter i:nth-child(4) { width: 55%; }
.${p}v3w .${p}paneel { position: absolute; top: 62px; left: 96px; }
@container imxwo3 (max-width: 420px) { .${p}v3w .${p}paneel { left: 10px; } }
.${p}v3w .${p}paneel { transform-origin: top left; transform: scale(.96) translateY(-4px); opacity: 0; visibility: hidden; transition: transform 220ms ${zacht}, opacity 180ms ease, visibility 0s linear 220ms; }
.${p}v3w.${p}open .${p}paneel { transform: none; opacity: 1; visibility: visible; transition: transform 220ms ${zacht}, opacity 180ms ease, visibility 0s; }
.${p}v3w .${p}pijl { transition: transform 220ms ${zacht}; }

/* Opties in het wisselscherm (3 en 7) */
.${p}opties { position: relative; display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; }
.${p}opties > li:not(.${p}markering) { position: relative; z-index: 1; }
.${p}optie { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; min-height: 44px; padding: 6px 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; font-size: .88rem; text-align: left; cursor: pointer; }
.${p}optie:hover { background: var(--surface-low); }
.${p}optie:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${p}optie[aria-current="true"] { font-weight: 600; }
.${p}optienaam { min-width: 0; overflow-wrap: anywhere; }
.${p}markering { display: none; }

/* 4 Laden in de maat van de naam */
.${p}v4 .${p}skelet { display: none; width: 9.5em; max-width: 100%; height: .9em; border-radius: 4px; background: linear-gradient(90deg, var(--surface-high) 0%, var(--surface-container) 40%, var(--surface-high) 80%) 0 0 / 200% 100%; }
.${p}v4.${p}laadt .${p}skelet { display: inline-block; animation: ${p}glans 1.4s linear infinite; }
.${p}v4.${p}laadt .${p}naam, .${p}v4.${p}laadt .${p}rolvak, .${p}v4.${p}laadt .${p}pijl { display: none; }
.${p}v4.${p}laadt { cursor: default; }
.${p}v4:not(.${p}laadt) .${p}naam { animation: ${p}in 220ms ${zacht} both; }
@keyframes ${p}glans { from { background-position: 100% 0; } to { background-position: -100% 0; } }

/* 5 Optillen op het podium */
.${p}v5 { transition: transform 200ms ${zacht}; }
.${p}v5::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: var(--immersie-schaduw, 0 8px 20px rgb(11 28 48 / .14)); opacity: 0; transition: opacity 200ms ease; pointer-events: none; }
.${p}v5:is(:hover, :focus-visible) { transform: translateY(-1px); border-color: var(--outline); }
.${p}v5:is(:hover, :focus-visible)::after { opacity: 1; }
.${p}v5:active { transform: none; }

/* 6 Volledige naam bij aanwijzen */
.${p}v6w { padding-bottom: 60px; }
.${p}v6vak { position: relative; display: inline-flex; min-width: 0; max-width: 100%; }
.${p}v6 .${p}naam { max-width: 11ch; }
.${p}tip { position: absolute; left: 0; top: calc(100% + 6px); z-index: 2; max-width: min(320px, 80vw); padding: 6px 10px; border-radius: 6px; background: var(--on-surface); color: var(--surface-lowest); font-size: .8rem; overflow-wrap: anywhere; opacity: 0; transform: translateY(-4px); transition: opacity 180ms ease, transform 200ms ${zacht}; pointer-events: none; }
.${p}v6vak:is(:hover, :focus-within) .${p}tip { opacity: 1; transform: none; }
.${p}v6vak.${p}weg .${p}tip { opacity: 0; }

/* 7 Markering glijdt naar de gekozen werkomgeving */
.${p}v7 .${p}markering { display: block; position: absolute; left: 0; right: 0; top: 0; height: 44px; border-radius: 6px; background: var(--surface-container); box-shadow: inset 3px 0 0 var(--primary); transform: translateY(var(--y, 0px)); transition: transform 220ms ${zacht}; }
.${p}v7 .${p}optie[aria-current="true"]:hover { background: transparent; }

/* 8 Lichtvlek die de aanwijzer volgt (niet overnemen) */
.${p}v8 { overflow: hidden; isolation: isolate; }
.${p}v8::before { content: ""; position: absolute; inset: 0; z-index: -1; background: radial-gradient(120px circle at var(--mx) var(--my), var(--immersie-gloed, rgb(49 107 243 / .18)), transparent 70%); opacity: 0; transition: opacity 200ms ease; }
.${p}v8:is(:hover, :focus-visible)::before { opacity: 1; }

@media (prefers-reduced-motion: reduce) {
  .${p}w *, .${p}w *::before, .${p}w *::after { transition-duration: 0s !important; animation: none !important; }
}
`;

export const js = `
(() => {
  const P = "${p}";
  const ICO = ${JSON.stringify(Object.fromEntries(Object.keys(BADGE_PAD).map((t) => [t, badgeIco(t)])))};
  const zetNaam = (knop, naam, rol, toon) => {
    const n = knop.querySelector("." + P + "naam"), r = knop.querySelector("." + P + "rol");
    if (n) { n.textContent = naam; n.title = naam; }
    if (r) { r.innerHTML = ICO[toon] + rol; r.className = "badge badge-" + toon + " " + P + "rol"; }
    knop.setAttribute("aria-label", "Werkomgeving: " + naam + ". Wisselen");
  };
  const zetMarkering = (paneel) => {
    const actief = paneel.querySelector("[aria-current=true]");
    const m = paneel.querySelector("." + P + "markering");
    if (actief && m) m.style.setProperty("--y", actief.closest("li").offsetTop + "px");
  };
  const sluit = (w, focus) => {
    w.classList.remove(P + "open");
    const k = w.querySelector("." + P + "knop");
    k.setAttribute("aria-expanded", "false");
    if (focus) k.focus({ preventScroll: true });
  };
  document.addEventListener("click", (e) => {
    if (!e.target.closest) return;
    const demo = e.target.closest("[data-" + P + "wissel]");
    if (demo) {
      const w = demo.closest("." + P + "w"), knop = w.querySelector("." + P + "v2");
      const volgende = demo.getAttribute("data-" + P + "wissel") === "0" ? 1 : 0;
      const o = ${JSON.stringify(OPTIES)}[volgende];
      zetNaam(knop, o[0], o[1], o[2]);
      knop.classList.remove(P + "nieuw"); void knop.offsetWidth; knop.classList.add(P + "nieuw");
      demo.setAttribute("data-" + P + "wissel", String(volgende));
      demo.textContent = "Wissel naar " + ${JSON.stringify(OPTIES)}[volgende === 0 ? 1 : 0][0];
      const s = w.querySelector("." + P + "sr"); if (s) s.textContent = "Gewisseld naar " + o[0] + ".";
      return;
    }
    const opener = e.target.closest("." + P + "v3w ." + P + "knop");
    if (opener) {
      const w = opener.closest("." + P + "v3w"), open = !w.classList.contains(P + "open");
      w.classList.toggle(P + "open", open);
      opener.setAttribute("aria-expanded", String(open));
      if (open) { const a = w.querySelector("[aria-current=true]"); if (a) a.focus({ preventScroll: true }); }
      return;
    }
    const optie = e.target.closest("." + P + "optie");
    if (optie) {
      const w = optie.closest("." + P + "w"), paneel = optie.closest("." + P + "paneel");
      paneel.querySelectorAll("." + P + "optie").forEach((o) => o.removeAttribute("aria-current"));
      optie.setAttribute("aria-current", "true");
      zetNaam(w.querySelector("." + P + "knop"), optie.dataset.naam, optie.dataset.rol, optie.dataset.toon);
      zetMarkering(paneel);
      if (w.classList.contains(P + "v3w")) sluit(w, true);
      return;
    }
    const laad = e.target.closest("[data-" + P + "laad]");
    if (laad) start(laad.closest("." + P + "w"));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !e.target.closest) return;
    const w3 = e.target.closest("." + P + "v3w." + P + "open");
    if (w3) { sluit(w3, true); return; }
    const vak = e.target.closest("." + P + "v6vak");
    if (vak) {
      vak.classList.add(P + "weg");
      const weg = () => { vak.classList.remove(P + "weg"); vak.removeEventListener("pointerleave", weg); vak.removeEventListener("focusout", weg); };
      vak.addEventListener("pointerleave", weg); vak.addEventListener("focusout", weg);
    }
  });
  const timers = new WeakMap();
  function start(w) {
    const k = w && w.querySelector("." + P + "v4");
    if (!k) return;
    clearTimeout(timers.get(k));
    k.classList.add(P + "laadt");
    k.setAttribute("aria-busy", "true");
    k.disabled = true;
    const s = w.querySelector("." + P + "sr"); if (s) s.textContent = "Werkomgeving laden…";
    timers.set(k, setTimeout(() => {
      k.classList.remove(P + "laadt"); k.removeAttribute("aria-busy"); k.disabled = false;
      if (s) s.textContent = "Werkomgeving geladen: Kantoor De Vries.";
    }, 1800));
  }
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll("." + P + "v3w." + P + "open").forEach((w) => sluit(w, false));
    fig.querySelectorAll("." + P + "v2").forEach((k) => { k.classList.remove(P + "nieuw"); void k.offsetWidth; k.classList.add(P + "nieuw"); });
    fig.querySelectorAll("." + P + "w").forEach((w) => { if (w.querySelector("." + P + "v4")) start(w); });
  });
  const init = () => document.querySelectorAll("." + P + "v7 ." + P + "paneel").forEach(zetMarkering);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.addEventListener("resize", init, { passive: true });
})();
`;

const w = (inhoud, klas = "") => `<div class="${p}w ${klas}">${inhoud}</div>`;

export const varianten = [
  variant(
    "Rustige reactie op aanwijzen",
    w(balk(knop("v1", { klas: `${p}v1` }))),
    "Bij aanwijzen kleurt het vlak iets op; bij aanwijzen of focus wordt de rand sterker en kleurt de pijl primair; indrukken zakt 1 px. Kleuren wisselen direct; alleen de pijl (2 px omlaag, naar het wisselscherm) en het indrukken bewegen, in 120 ms met `transform`. Niets beweegt vanzelf. De knop staat op elk scherm in de bovenbalk en wordt vaak gezien, dus hoogstens subtiel (budgetregel 10).",
  ),
  variant(
    "Naam vloeit over na wisselen",
    w(
      `${balk(knop("v2", { klas: `${p}v2` }))}<div class="${p}demo"><button type="button" class="btn btn-secondary" data-${p}wissel="0">Wissel naar Bakkerij Jansen B.V.</button></div><p class="${p}sr" role="status"></p>`,
    ),
    "Na het wisselen komen de nieuwe naam en rol op dezelfde plek binnen (220 ms, 6 px omhoog en invagen), zodat zichtbaar is dat de werkomgeving echt veranderde. Speelt alleen na een wissel, nooit bij het eerste tonen. De knop *Wissel naar …* bootst het wisselscherm na; de statusregel meldt de nieuwe werkomgeving ook aan een schermlezer.",
  ),
  variant(
    "Wisselscherm groeit uit de knop",
    w(balk(knop("v3", { attr: ` aria-expanded="false" aria-controls="${p}v3-paneel"` })) + `<div class="${p}achter" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>` + lijst("v3"), `${p}v3w`),
    "Klik of Enter laat het wisselscherm uit de knop groeien (schaal 96\u00a0% naar 100\u00a0% en invagen, 220 ms) en de pijl draait mee; een keuze of Esc sluit het en zet de focus terug op de knop. In het product is het wisselscherm een Dialoog, die al uit zijn knop groeit (`dialoog·1`); deze variant laat zien hoe dat samen oogt.",
  ),
  variant(
    "Laden in de maat van de naam",
    w(
      `${balk(knop("v4", { klas: `${p}v4 ${p}laadt`, attr: ' aria-busy="true" disabled' }).replace(`<strong class="${p}naam `, `<span class="${p}skelet" aria-hidden="true"></span><strong class="${p}naam `))}<div class="${p}demo"><button type="button" class="btn btn-secondary" data-${p}laad>Opnieuw laden</button></div><p class="${p}sr" role="status">Werkomgeving laden…</p>`,
    ),
    "Zolang de werkomgeving laadt, staat op de plek van de naam een skelet in de maat van een gewone naam met een rustige glans, en de statusregel meldt dat de werkomgeving laadt. Alleen dit skelet loopt door, en alleen zolang het laadt (budgetregel 4); daarna komt de naam in 220 ms in beeld. Nu toont het component tijdens laden alleen de tekst.",
  ),
  variant(
    "Optillen op het podium",
    w(balk(knop("v5", { naam: "Bakkerij Jansen B.V.", rol: "Adviseur", toon: "info", klas: `${p}v5` }))),
    "Bij aanwijzen of focus komt de knop 1 px los van de balk, wordt de rand iets sterker en verschijnt een zachte schaduw (200 ms, de schaduw staat vooraf op een laag en vaagt alleen in). Indrukken zet hem terug op de balk. Volgt de familie Optillen: alleen wat klikbaar is, tilt één stap op.",
  ),
  variant(
    "Volledige naam bij aanwijzen",
    w(
      balk(
        `<span class="${p}v6vak">${knop("v6", { naam: "Stichting Vrienden van het Zuiderzeemuseum", rol: "Beheerder", toon: "succes", klas: `${p}v6`, titel: false, attr: ` aria-describedby="${p}v6-rol ${p}v6-tip"` }).replace(` aria-describedby="${p}v6-rol"`, "")}<span class="${p}tip" id="${p}v6-tip" role="tooltip">Stichting Vrienden van het Zuiderzeemuseum</span></span>`,
      ),
      `${p}v6w`,
    ),
    "Een lange naam wordt afgekapt; bij aanwijzen of focus schuift de volledige naam in een korte uitleg onder de knop in (200 ms), gekoppeld met `aria-describedby`. Esc verbergt de uitleg zonder de focus te verplaatsen. De toegankelijke naam van de knop noemt de volledige naam altijd.",
  ),
  variant(
    "Markering glijdt naar de gekozen werkomgeving",
    w(balk(knop("v7", { attr: ` aria-expanded="true" aria-controls="${p}v7-paneel"` })) + lijst("v7"), `${p}v7`),
    "In het geopende wisselscherm staat de huidige werkomgeving gemarkeerd; kies een andere en de markering glijdt erheen (220 ms, alleen `transform`), terwijl de knop erboven de nieuwe naam toont. Zo blijft zichtbaar waar men vandaan kwam en waar naartoe. Het wisselscherm hoort bij de app; de markering is een voorstel voor die lijst.",
  ),
  variant(
    "Lichtvlek die de aanwijzer volgt",
    w(balk(knop("v8", { klas: `${p}v8`, attr: " data-im-spot" }))),
    "Een zachte lichtvlek volgt de aanwijzer over de knop. Decoratief en alleen met een muis te zien; volgt de aanwijzer en past daarom niet in de bovenbalk van een boekhoudprogramma.",
  ),
];
