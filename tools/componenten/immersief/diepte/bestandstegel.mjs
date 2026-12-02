// Bestandstegel met diepte: twee varianten, beide met de tegel van het component zelf (miniatuur met soortlabel,
// naam, soort en grootte, acties Openen en Verwijderen), met de diepte als laag erop.
// 1. Tegel die je oppakt en neerzet: slepen of toetsenbord om de volgorde van bijlagen te wijzigen; de opgepakte tegel
//    komt omhoog (niveau 3) en laat een gemarkeerde plek achter.
// 2. Verzonken lade met zwevend voorbeeld: een modaal voorbeeldvel op niveau 4 over een verzonken lade met sluier.
// Alle voorbeeldinhoud is neutraal en verzonnen; niets wordt geboekt of verzonden.
import { diepte } from "../runtime.mjs";

const D = "im-d-bestandstegel-";

// Zoals `formatGrootte` in packages/ui/src/format.ts: boven 1 kB altijd één decimaal, en een harde spatie.
const nlf = new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fmt = (b) => (b < 1000 ? `${b} B` : b < 1e6 ? `${nlf.format(b / 1e3)} kB` : `${nlf.format(b / 1e6)} MB`);

const prullenbak = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>`;
const greep = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>`;

// Neutrale miniaturen, zoals in het component: een lege pagina met grijze regels en een neutrale afbeelding.
const paginaSvg = (regels) => `<svg viewBox="0 0 48 48" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><path d="M12 6h17l8 8v28H12z" fill="#fff" stroke="#c4c5d5"/><path d="M29 6v8h8" fill="#eff4ff" stroke="#c4c5d5"/>${regels}</svg>`;
const pdfSvg = paginaSvg(`<rect x="16" y="20" width="17" height="2.4" rx="1.2" fill="#d3dbee"/><rect x="16" y="25" width="17" height="2.4" rx="1.2" fill="#d3dbee"/><rect x="16" y="30" width="11" height="2.4" rx="1.2" fill="#d3dbee"/>`);
const xmlSvg = paginaSvg(`<rect x="16" y="19" width="10" height="2.4" rx="1.2" fill="#b9cdf6"/><rect x="19" y="24" width="14" height="2.4" rx="1.2" fill="#d3dbee"/><rect x="19" y="29" width="9" height="2.4" rx="1.2" fill="#d3dbee"/><rect x="16" y="34" width="10" height="2.4" rx="1.2" fill="#b9cdf6"/>`);
const afbSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#dbe7ff"/><circle cx="35" cy="14" r="5" fill="#fdf3cf"/><path d="M0 40l14-15 11 11 8-7 15 14v5H0z" fill="#9bb7f5"/><path d="M0 48l18-12 14 12z" fill="#6f93ec"/></svg>`;
const afbUrl = `data:image/svg+xml,${encodeURIComponent(afbSvg)}`;

const SOORT = {
  pdf: { naam: "PDF-document", chip: "PDF", svg: pdfSvg },
  afb: { naam: "Afbeelding (PNG)", chip: "", svg: "" },
  xml: { naam: "CAMT-bestand (XML)", chip: "XML", svg: xmlSvg },
};
const wbr = (s) => s.replace(/([-_.])/g, "$1<wbr>");

const BESTANDEN = [
  { naam: "Inkoopfactuur-INK-2026-0412.pdf", soort: "pdf", bytes: 1250000 },
  { naam: "Foto-pakbon-leverancier.png", soort: "afb", bytes: 842000 },
  { naam: "CAMT053-2026-10-03.xml", soort: "xml", bytes: 44900 },
];
const totaal = (l) => l.reduce((t, b) => t + b.bytes, 0);

export const css = `
.${D}pod { width: 100%; max-width: 560px; min-width: 0; padding: 8px 6px 22px; }
.${D}pod [hidden] { display: none !important; }
.${D}cq { container-type: inline-size; min-width: 0; }

/* De tegel van het component */
.${D}lijst { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; min-width: 0; }
.${D}rij { position: relative; min-width: 0; border-radius: 8px; list-style: none; }
.${D}rij::before { content: ""; position: absolute; inset: 0; border: 2px dashed var(--secondary); border-radius: 8px; background: var(--surface-container); opacity: 0; pointer-events: none; transition: opacity .2s cubic-bezier(.2,.8,.2,1); }
.${D}rij[data-opgepakt] { z-index: 2; }
.${D}rij[data-opgepakt]::before { opacity: 1; }
.${D}tegel { position: relative; isolation: isolate; display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 8px 12px; align-items: start; min-width: 0; padding: 10px; box-sizing: border-box;
  border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest);
  box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10);
  transform: translateY(var(--dy, 0px)) scale(var(--s, 1)); transition: transform .22s cubic-bezier(.2,.8,.2,1), translate .22s cubic-bezier(.2,.8,.2,1); }
.${D}tegel-g { grid-template-columns: 48px minmax(0, 1fr) 44px; }
/* De hogere schaduwen staan vooraf op pseudo-elementen; alleen opacity en transform bewegen. */
.${D}tegel::before, .${D}tegel::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .25s cubic-bezier(.2,.8,.2,1); }
.${D}tegel::before { box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); }
.${D}tegel::after { box-shadow: 0 4px 8px rgba(15,42,92,.12), 0 12px 28px rgba(15,42,92,.16); }
.${D}tegel:hover, .${D}tegel:focus-within { translate: 0 -2px; }
.${D}tegel:hover::before, .${D}tegel:focus-within::before { opacity: 1; }
.${D}tegel:active { translate: 0 1px; }
.${D}tegel:active::before { opacity: 0; transition: none; }
.${D}rij[data-opgepakt] .${D}tegel { --s: 1.02; translate: 0 0; background: var(--surface-lowest); border-color: var(--outline); }
.${D}rij[data-opgepakt] .${D}tegel::before { opacity: 0; }
.${D}rij[data-opgepakt] .${D}tegel::after { opacity: 1; }
.${D}rij[data-sleep] .${D}tegel { transition: opacity .25s; }

.${D}minihuis { position: relative; display: block; width: 48px; height: 48px; flex: none; }
.${D}minihuis.${D}groot { width: 64px; height: 64px; }
.${D}mini { position: relative; display: block; width: 100%; height: 100%; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-low); }
.${D}mini svg, .${D}mini img { display: block; width: 100%; height: 100%; object-fit: cover; }
.${D}chip { position: absolute; left: 3px; bottom: 3px; padding: 0 3px; border-radius: 3px; background: #1d4ed8; color: #fff; font-size: .56rem; font-weight: 700; line-height: 1.45; letter-spacing: .03em; }
.${D}info { min-width: 0; }
.${D}naam { margin: 0; font-size: .9rem; font-weight: 600; line-height: 1.3; overflow-wrap: anywhere; }
.${D}meta { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; margin: 3px 0 0; font-size: .78rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${D}meta > span:nth-child(1)::after { content: "\\00a0\\00b7"; }
.${D}acties { grid-column: 1 / -1; grid-row: 2; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-width: 0; }
.${D}acties .btn { min-height: 44px; max-width: 100%; text-align: center; white-space: nowrap; }
.${D}weg, .${D}grip { display: grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${D}weg:hover, .${D}grip:hover { background: var(--surface-container); color: var(--primary); }
.${D}grip { grid-column: 3; grid-row: 1; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; }
.${D}grip[aria-pressed="true"] { background: var(--surface-container); color: var(--primary); cursor: grabbing; }
.${D}pod button:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
@container (min-width: 440px) {
  .${D}tegel { grid-template-columns: 48px minmax(0, 1fr) auto; align-items: center; }
  .${D}tegel-g { grid-template-columns: 48px minmax(0, 1fr) auto 44px; }
  .${D}acties { grid-column: 3; grid-row: 1; flex-wrap: nowrap; }
  .${D}grip { grid-column: 4; }
}

.${D}som { margin: 0 0 6px; font-size: .82rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${D}hint { margin: 0 0 10px; font-size: .8rem; line-height: 1.35; color: var(--on-surface-variant); }
.${D}leeg { margin: 0; padding: 14px; border: 1px dashed var(--outline-variant); border-radius: 8px; color: var(--on-surface-variant); text-align: center; }
.${D}bar { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; min-height: 44px; margin-top: 8px; font-size: .82rem; line-height: 1.35; color: var(--on-surface-variant); overflow-wrap: anywhere; }

/* 2. Verzonken lade met zwevend voorbeeld */
.${D}lade { position: relative; display: grid; align-content: start; gap: 8px; min-height: 210px; padding: 8px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-low); perspective: 700px;
  box-shadow: inset 0 2px 4px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.08); }
.${D}lade::before { content: ""; position: absolute; inset: 0; z-index: 1; border-radius: inherit; background: rgba(15,42,92,.18); opacity: 0; pointer-events: none; transition: opacity .3s cubic-bezier(.2,.8,.2,1); }
.${D}lade[data-open]::before { opacity: 1; }
.${D}vooraan { position: absolute; z-index: 2; top: 8px; left: 8px; right: 8px; display: flex; flex-direction: column; gap: 10px; box-sizing: border-box; padding: 12px; min-width: 0;
  border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest);
  box-shadow: 0 8px 16px rgba(15,42,92,.10), 0 24px 56px rgba(15,42,92,.16);
  transform-origin: 50% 100%; transform: translateY(14px) rotateX(8deg) scale(.97); opacity: 0; visibility: hidden;
  transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .3s cubic-bezier(.2,.8,.2,1), visibility 0s .4s; }
.${D}vooraan[data-open] { transform: none; opacity: 1; visibility: visible; transition-delay: 0s; }
.${D}voor-rij { display: flex; align-items: center; gap: 12px; min-width: 0; }
.${D}voor-knoppen { display: flex; flex-wrap: wrap; gap: 6px; }
.${D}voor-knoppen .btn { min-height: 44px; max-width: 100%; white-space: nowrap; }

/* Donker thema: hoger is ook lichter; de lade is de donkerste laag, de tegel erboven, het vel bovenaan. */
:root[data-theme="dark"] .${D}tegel { background: var(--surface-low); }
:root[data-theme="dark"] .${D}rij[data-opgepakt] .${D}tegel { background: var(--surface-container); border-color: var(--outline); }
:root[data-theme="dark"] .${D}rij::before { background: var(--surface-lowest); }
:root[data-theme="dark"] .${D}lade { background: var(--surface-lowest); border-color: var(--outline-variant); }
:root[data-theme="dark"] .${D}lade::before { background: rgba(0,0,0,.55); }
:root[data-theme="dark"] .${D}vooraan { background: var(--surface-high); border-color: var(--outline); }
@media (max-width: 380px) { .${D}tegel { padding: 8px; gap: 8px 10px; } .${D}vooraan { padding: 10px; } }
@media (prefers-reduced-motion: reduce) {
  .${D}tegel, .${D}tegel::before, .${D}tegel::after, .${D}rij::before, .${D}vooraan, .${D}lade::before { transition: none !important; }
}
`;

export const js = `
(() => {
  const D = "${D}";
  const stil = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const nlf = new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const fmt = (b) => (b < 1000 ? b + "\\u00a0B" : b < 1e6 ? nlf.format(b / 1e3) + "\\u00a0kB" : nlf.format(b / 1e6) + "\\u00a0MB");
  const wrapVan = (el) => (el && el.closest ? el.closest("[data-dbt-wrap]") : null);
  const rijen = (w) => Array.from(w.querySelectorAll("[data-dbt-rij]"));
  const zicht = (w) => rijen(w).filter((l) => !l.hidden);
  const tegelVan = (li) => li.querySelector("." + D + "tegel");
  const gripVan = (li) => li.querySelector("[data-dbt-grip]");
  const meld = (w, tekst, undo) => {
    const s = w.querySelector("[data-dbt-status]"); if (s) s.textContent = tekst;
    const u = w.querySelector("[data-dbt-undo]"); if (u) u.hidden = !undo;
  };
  const samen = (w) => {
    const z = zicht(w);
    const n = w.querySelector("[data-dbt-n]"); if (n) n.textContent = z.length + (z.length === 1 ? " bijlage" : " bijlagen");
    const g = w.querySelector("[data-dbt-gr]"); if (g) g.textContent = fmt(z.reduce((t, l) => t + Number(l.dataset.grootte || 0), 0));
    const e = w.querySelector("[data-dbt-leeg]"); if (e) e.hidden = z.length > 0;
  };
  const stand = (li) => { const z = zicht(wrapVan(li)); return li.dataset.naam + ", positie " + (z.indexOf(li) + 1) + " van " + z.length; };

  /* 1. Tegel oppakken en neerzetten */
  const pak = (li) => { li.setAttribute("data-opgepakt", ""); const g = gripVan(li); if (g) g.setAttribute("aria-pressed", "true"); };
  const leg = (li, w) => {
    li.removeAttribute("data-sleep"); li.removeAttribute("data-opgepakt"); li.style.removeProperty("--dy");
    const g = gripVan(li); if (g) g.setAttribute("aria-pressed", "false");
    meld(w, "Neergezet: " + stand(li) + ".", false);
  };
  const vlug = (el, d) => {
    if (!d || !el.animate) return;
    el.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)" });
  };
  // Verplaatst een rij één plaats. De buurman wordt verschoven (niet de opgepakte rij), zodat focus en aanwijzer blijven.
  const schuif = (li, r, animeer) => {
    const z = zicht(wrapVan(li)), nb = z[z.indexOf(li) + r];
    if (!nb) return false;
    const t0 = li.getBoundingClientRect().top, n0 = nb.getBoundingClientRect().top;
    li.parentNode.insertBefore(nb, r > 0 ? li : li.nextSibling);
    if (!stil()) {
      vlug(nb, n0 - nb.getBoundingClientRect().top);
      if (animeer) vlug(li, t0 - li.getBoundingClientRect().top);
    }
    return true;
  };
  let sw = null;
  document.addEventListener("pointerdown", (e) => {
    const grip = e.target.closest && e.target.closest("[data-dbt-grip]");
    if (!grip || (e.pointerType === "mouse" && e.button !== 0)) return;
    const li = grip.closest("[data-dbt-rij]"), w = wrapVan(li);
    sw = { li, w, id: e.pointerId, y0: e.clientY, off: e.clientY - li.getBoundingClientRect().top, bewogen: false };
    try { grip.setPointerCapture(e.pointerId); } catch (_) { /* geen capture nodig */ }
    pak(li);
    meld(w, "Opgepakt: " + stand(li) + ".", false);
  });
  document.addEventListener("pointermove", (e) => {
    if (!sw || e.pointerId !== sw.id) return;
    const li = sw.li;
    if (!sw.bewogen && Math.abs(e.clientY - sw.y0) > 3) { sw.bewogen = true; li.setAttribute("data-sleep", ""); }
    if (!sw.bewogen) return;
    const zet = () => li.style.setProperty("--dy", (e.clientY - sw.off - li.getBoundingClientRect().top) + "px");
    zet();
    const tg = tegelVan(li).getBoundingClientRect(), c = tg.top + tg.height / 2;
    const z = zicht(sw.w), i = z.indexOf(li), vor = z[i - 1], na = z[i + 1];
    let r = 0;
    if (vor) { const b = vor.getBoundingClientRect(); if (c < b.top + b.height / 2) r = -1; }
    if (!r && na) { const b = na.getBoundingClientRect(); if (c > b.top + b.height / 2) r = 1; }
    if (r && schuif(li, r, false)) { zet(); meld(sw.w, "Opgepakt: " + stand(li) + ".", false); }
  });
  const klaar = (e) => {
    if (!sw || e.pointerId !== sw.id) return;
    const { li, w } = sw; sw = null; leg(li, w);
  };
  document.addEventListener("pointerup", klaar);
  document.addEventListener("pointercancel", klaar);
  document.addEventListener("focusout", (e) => {
    const g = e.target.closest && e.target.closest("[data-dbt-grip]");
    if (!g || sw) return;
    const li = g.closest("[data-dbt-rij]");
    if (li && li.hasAttribute("data-opgepakt")) leg(li, wrapVan(li));
  });

  /* 2. Lade met modaal voorbeeld */
  const toon = (la, id, opener, focus) => {
    la.querySelectorAll("." + D + "vooraan").forEach((v) => v.toggleAttribute("data-open", v.id === id));
    la.setAttribute("data-open", "");
    la._opener = opener || null;
    const ul = la.querySelector("[data-dbt-lijst]"); if (ul) ul.setAttribute("inert", "");
    const v = la.querySelector("#" + id);
    if (opener) opener.setAttribute("aria-expanded", "true");
    if (focus && v) { const b = v.querySelector("[data-dbt-sluit]"); if (b) b.focus({ preventScroll: true }); }
    const w = wrapVan(la); if (w && v) meld(w, "Voorbeeld van " + v.dataset.naam + " getoond. Escape sluit het voorbeeld.", false);
  };
  const sluit = (la, focus) => {
    la.removeAttribute("data-open");
    la.querySelectorAll("." + D + "vooraan").forEach((v) => v.removeAttribute("data-open"));
    const ul = la.querySelector("[data-dbt-lijst]"); if (ul) ul.removeAttribute("inert");
    la.querySelectorAll("[data-dbt-voorbeeld]").forEach((b) => b.setAttribute("aria-expanded", "false"));
    if (focus && la._opener) la._opener.focus({ preventScroll: true });
    const w = wrapVan(la); if (w) meld(w, "Voorbeeld gesloten.", false);
  };

  document.addEventListener("click", (e) => {
    const t = e.target; if (!t.closest) return;
    const w = wrapVan(t); if (!w) return;
    const grip = t.closest("[data-dbt-grip]");
    if (grip) {
      if (e.detail !== 0) return; // een aanwijzer is al afgehandeld; dit is de toetsenbordroute
      const li = grip.closest("[data-dbt-rij]");
      if (li.hasAttribute("data-opgepakt")) leg(li, w);
      else { pak(li); meld(w, "Opgepakt: " + stand(li) + ". Gebruik pijl omhoog of omlaag om te verplaatsen en Spatie om neer te zetten.", false); }
      return;
    }
    const li = t.closest("[data-dbt-rij]");
    if (t.closest("[data-dbt-weg]") && li) {
      if (li.hasAttribute("data-opgepakt")) leg(li, w);
      li.hidden = true; w._laatst = li; samen(w);
      meld(w, li.dataset.naam + " is verwijderd.", true);
      const u = w.querySelector("[data-dbt-undo]"); if (u) u.focus({ preventScroll: true });
      return;
    }
    if (t.closest("[data-dbt-undo]")) {
      const l = w._laatst; if (!l) return;
      l.hidden = false; w._laatst = null; samen(w);
      meld(w, l.dataset.naam + " is teruggezet.", false);
      const b = l.querySelector("button"); if (b) b.focus({ preventScroll: true });
      return;
    }
    const open = t.closest("[data-dbt-open]");
    if (open && li) { meld(w, "Openen: " + li.dataset.naam + ". In het product opent dit de documentviewer.", false); return; }
    const la = t.closest("[data-dbt-lade]"); if (!la) return;
    const vb = t.closest("[data-dbt-voorbeeld]");
    if (vb) { toon(la, vb.dataset.vel, vb, true); return; }
    if (t.closest("[data-dbt-sluit]")) { sluit(la, true); return; }
    const doe = t.closest("[data-dbt-doe]");
    if (doe) { meld(w, "Openen: " + doe.dataset.naam + ". In het product opent dit de documentviewer.", false); return; }
    if (la.hasAttribute("data-open") && !t.closest("." + D + "vooraan")) sluit(la, true);
  });

  document.addEventListener("keydown", (e) => {
    const t = e.target; if (!t.closest) return;
    const grip = t.closest("[data-dbt-grip]");
    if (grip && !sw) {
      const li = grip.closest("[data-dbt-rij]"), w = wrapVan(li);
      if (li.hasAttribute("data-opgepakt")) {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          const op = e.key === "ArrowUp";
          const gelukt = schuif(li, op ? -1 : 1, true);
          meld(w, (gelukt ? "" : (op ? "Staat al bovenaan. " : "Staat al onderaan. ")) + stand(li) + ".", false);
          return;
        }
        if (e.key === "Escape") { e.preventDefault(); leg(li, w); return; }
      }
    }
    const la = t.closest("[data-dbt-lade]");
    if (!la || !la.hasAttribute("data-open")) return;
    if (e.key === "Escape") { e.preventDefault(); sluit(la, true); return; }
    if (e.key === "Tab") {
      const v = la.querySelector("." + D + "vooraan[data-open]"); if (!v) return;
      const f = Array.from(v.querySelectorAll("button:not([disabled])")); if (!f.length) return;
      const eerste = f[0], laatste = f[f.length - 1];
      if (!v.contains(t) || (e.shiftKey && t === eerste)) { e.preventDefault(); (e.shiftKey ? laatste : eerste).focus({ preventScroll: true }); }
      else if (!e.shiftKey && t === laatste) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
    }
  });

  document.addEventListener("im-herspeel", (e) => {
    const f = e.target; if (!f || !f.querySelectorAll) return;
    f.querySelectorAll("[data-dbt-wrap]").forEach((w) => {
      clearTimeout(w._d1); clearTimeout(w._d2); clearTimeout(w._d3);
      const ul = w.querySelector("[data-dbt-lijst]");
      const goed = rijen(w).slice().sort((a, b) => Number(a.dataset.i) - Number(b.dataset.i));
      rijen(w).forEach((l) => {
        l.hidden = false; l.removeAttribute("data-opgepakt"); l.removeAttribute("data-sleep"); l.style.removeProperty("--dy");
        const g = gripVan(l); if (g) g.setAttribute("aria-pressed", "false");
      });
      if (goed.some((l, k) => l !== rijen(w)[k])) goed.forEach((l) => ul.appendChild(l));
      w._laatst = null; samen(w); meld(w, "", false);
      const la = w.querySelector("[data-dbt-lade]");
      if (la) {
        sluit(la, false); meld(w, "", false);
        const eerste = la.querySelector("[data-dbt-voorbeeld]");
        w._d1 = setTimeout(() => { if (eerste) toon(la, eerste.dataset.vel, null, false); }, 450);
        w._d2 = setTimeout(() => sluit(la, false), 3000);
      } else {
        const eerste = rijen(w)[0];
        w._d1 = setTimeout(() => { pak(eerste); meld(w, "Opgepakt: " + stand(eerste) + ".", false); }, 450);
        w._d2 = setTimeout(() => schuif(eerste, 1, true), 1000);
        w._d3 = setTimeout(() => leg(eerste, w), 1900);
      }
    });
  });
})();
`;

const minihtml = (b) => {
  const s = SOORT[b.soort];
  const inhoud = b.soort === "afb" ? `<img src="${afbUrl}" alt="" width="48" height="48" loading="lazy" decoding="async">` : s.svg;
  return `${inhoud}${s.chip ? `<span class="${D}chip" aria-hidden="true">${s.chip}</span>` : ""}`;
};
const mini = (b, groot) => `<span class="${D}minihuis${groot ? " " + D + "groot" : ""}" aria-hidden="true"><span class="${D}mini">${minihtml(b)}</span></span>`;
const infoHtml = (b, id) => `<div class="${D}info"><p class="${D}naam"${id ? ` id="${id}"` : ""}>${wbr(b.naam)}</p><p class="${D}meta"><span>${SOORT[b.soort].naam}</span><span>${fmt(b.bytes)}</span></p></div>`;

const tegel = (b, o) => `<div class="${D}tegel${o.grip ? " " + D + "tegel-g" : ""}">${mini(b)}${infoHtml(b)}<div class="${D}acties">${
  o.voorbeeld
    ? `<button type="button" class="btn btn-secondary" data-dbt-voorbeeld data-vel="${D}vel${o.n}" aria-haspopup="dialog" aria-expanded="false" aria-controls="${D}vel${o.n}" aria-label="Voorbeeld tonen: ${b.naam}">Voorbeeld</button>`
    : `<button type="button" class="btn btn-secondary" data-dbt-open aria-label="Openen: ${b.naam}">Openen</button>`
}<button type="button" class="${D}weg" data-dbt-weg aria-label="Verwijderen: ${b.naam}">${prullenbak}</button></div>${
  o.grip ? `<button type="button" class="${D}grip" data-dbt-grip aria-pressed="false" aria-describedby="${D}hint1" aria-label="Verplaatsen: ${b.naam}">${greep}</button>` : ""
}</div>`;

const rij = (b, n, o) => `<li class="${D}rij" data-dbt-rij data-i="${n}" data-naam="${b.naam}" data-grootte="${b.bytes}">${tegel(b, { ...o, n })}</li>`;
const bar = `<div class="${D}bar"><span role="status" data-dbt-status></span><button type="button" class="btn btn-text" data-dbt-undo hidden>Ongedaan maken</button></div>`;
const leeg = `<p class="${D}leeg" data-dbt-leeg hidden>Geen bijlagen.</p>`;

const v1 = `<div class="${D}pod"><div class="${D}cq" data-dbt-wrap>
<p class="${D}som"><span data-dbt-n>${BESTANDEN.length} bijlagen</span> · <span data-dbt-gr>${fmt(totaal(BESTANDEN))}</span></p>
<p class="${D}hint" id="${D}hint1">Pak een tegel bij het greeppictogram en sleep hem omhoog of omlaag. Met het toetsenbord: Spatie om op te pakken, pijltjes om te verplaatsen, Spatie om neer te zetten.</p>
<ul class="${D}lijst" data-dbt-lijst aria-label="Bijlagen">${BESTANDEN.map((b, n) => rij(b, n, { grip: true })).join("")}</ul>
${leeg}${bar}
</div></div>`;

const sheet = (b, n) => `<div class="${D}vooraan" id="${D}vel${n}" role="dialog" aria-modal="true" aria-labelledby="${D}vn${n}" data-naam="${b.naam}"><div class="${D}voor-rij">${mini(b, true)}${infoHtml(b, `${D}vn${n}`)}</div><div class="${D}voor-knoppen"><button type="button" class="btn btn-primary" data-dbt-doe data-naam="${b.naam}" aria-label="Openen: ${b.naam}">Openen</button><button type="button" class="btn btn-secondary" data-dbt-sluit>Sluiten</button></div></div>`;

const LADE = BESTANDEN.slice(0, 2);
const v2 = `<div class="${D}pod"><div class="${D}cq" data-dbt-wrap>
<div class="${D}lade" data-dbt-lade>
<ul class="${D}lijst" data-dbt-lijst aria-label="Bijlagen">${LADE.map((b, n) => rij(b, n, { voorbeeld: true })).join("")}</ul>
${leeg}
${LADE.map(sheet).join("")}
</div>${bar}
</div></div>`;

export const varianten = [
  diepte(
    "Tegel die je oppakt en neerzet",
    v1,
    "Anders dan de gestapelde varianten gaat het hier om de volgorde van bijlagen, bijvoorbeeld de volgorde in een brief of een pakket. De tegels zijn de gewone tegels van het component en liggen in rust op niveau 1. Bij het greeppictogram pak je een tegel op: hij wordt iets groter, krijgt de schaduw van niveau 3 en laat een gestippelde, gemarkeerde plek achter; bij loslaten zakt hij erin terug. Slepen werkt met muis en vinger. Met het toetsenbord pak je op met Spatie, verplaats je met de pijltjes en zet je neer met Spatie of Escape; de statusregel noemt elke nieuwe positie, dus de volgorde hangt nooit alleen aan de diepte. Alleen transform en opacity bewegen; de schaduwen staan vooraf op pseudo-elementen. Opnieuw afspelen pakt de eerste tegel op, schuift hem een plaats omlaag en zet hem neer.",
  ),
  diepte(
    "Verzonken lade met zwevend voorbeeld",
    v2,
    "De tegels liggen op niveau 1 in een verzonken lade met een fijne binnenschaduw bovenaan. Voorbeeld opent een voorbeeldvel op niveau 4 over de lade, met een getinte sluier erachter en een licht gekanteld vel dat in een paar graden op zijn plaats valt. Het vel is een echte modale dialoog (role dialog, aria-modal en een naam): de focus blijft tussen Openen en Sluiten, de tegels eronder zijn niet bereikbaar, Escape of een klik op de sluier sluit en de focus keert terug naar de gekozen tegel. In het donkere thema is de lade de donkerste laag en het vel het lichtste, zodat hoger ook lichter is. Gebruik dit om een bijlage te bekijken zonder de pagina te verlaten; het groot lezen blijft de Documentviewer.",
  ),
];
