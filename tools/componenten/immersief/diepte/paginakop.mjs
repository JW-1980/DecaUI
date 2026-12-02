// Paginakop: twee varianten met diepte (verzoek operator 25-11-2026; ontwerpverkenning, geen implementatie in packages/ui).
// Hoogteniveaus met een tweelaagse schaduw van boven (#0f2a5c op lage dekking; de themalaag maakt er --immersie-schaduw
// van), tonale hoogte, een sluier achter een zwevend paneel en optillen of indrukken bij interactie. Alleen transform en
// opacity bewegen; de hogere schaduw staat vooraf op een pseudo-element.
// 1 Kop die bij scrollen loskomt van de inhoud: vlak op niveau 1 wordt een kop met een brede schaduw op niveau 3.
// 2 Kop met zwevend uitlegpaneel: de kop ligt op niveau 2, het paneel zweeft op niveau 3 boven een getinte sluier.
import { diepte } from "../runtime.mjs";

const D = "im-d-paginakop-";

const FACTUREN = [
  ["F2026-0142", "Bakkerij Jansen", "1.234,56"],
  ["F2026-0141", "Hoveniersbedrijf Groen", "486,00"],
  ["F2026-0140", "Studio Lindeboom", "2.950,00"],
  ["F2026-0139", "Fietsenmaker Bakker", "118,58"],
  ["F2026-0138", "Kapsalon Knip", "742,30"],
  ["F2026-0137", "Drukkerij Van Dam", "3.180,25"],
];
const rijen = (attr = "") =>
  `<ul class="${D}rijen"${attr}>${FACTUREN.map(([nr, k, b]) => `<li><span class="${D}tekst"><b>${nr}</b><small>${k}</small></span><span class="${D}bedrag">&euro;&nbsp;${b}</span></li>`).join("")}</ul>`;

const los = `<div class="${D}app ${D}los" data-dpk-app><div class="${D}scroll" data-dpk-scroll tabindex="0" role="region" aria-label="Facturenlijst (scrolt)"><header class="page-head ${D}kop"><div class="${D}kopinhoud"><h2 class="page-title">Facturen</h2><p class="page-intro">Alle verkoopfacturen.</p></div><div class="page-actions"><button type="button" class="btn btn-secondary ${D}knop">Exporteren</button><button type="button" class="btn btn-primary ${D}knop">Toevoegen</button></div></header>${rijen()}</div></div><div class="${D}rij"><button type="button" class="btn btn-secondary" data-dpk-naar>Scroll omlaag</button><p class="${D}stand" role="status" data-dpk-stand>Kop: vast (niveau 1)</p></div>`;

const paneel = `<div class="${D}app ${D}paneel" data-dpk-paneel><div class="${D}kopwrap"><header class="page-head ${D}kop"><div class="${D}kopinhoud"><h2 class="page-title">Btw-aangifte <button type="button" class="${D}hulp" aria-haspopup="dialog" aria-expanded="false" aria-controls="${D}uitleg" aria-label="Uitleg over de btw-aangifte" data-dpk-open><span class="help-dot" aria-hidden="true">?</span></button></h2></div><div class="page-actions"><button type="button" class="btn btn-secondary ${D}knop">Concept bewaren</button><button type="button" class="btn btn-primary ${D}knop">Controleren</button></div></header><section class="${D}uitleg" id="${D}uitleg" role="dialog" aria-modal="true" aria-labelledby="${D}uitleg-t" tabindex="-1" hidden><h3 id="${D}uitleg-t">Wat doet deze pagina?</h3><p>Hier stel je de aangifte op uit je boekingen. Niets wordt verzonden zonder jouw bevestiging.</p><button type="button" class="btn btn-secondary" data-dpk-dicht>Sluiten</button></section></div>${rijen(" data-dpk-inhoud")}<div class="${D}sluier" data-dpk-sluier hidden></div></div>`;

export const css = `
.${D}app { --${D}rand: light-dark(transparent, color-mix(in srgb, var(--on-surface) 14%, transparent)); --${D}grond: light-dark(var(--surface-low), var(--surface-lowest)); --${D}vlak: light-dark(var(--surface-lowest), var(--surface-low)); --${D}hoog: light-dark(var(--surface-lowest), var(--surface-container)); --${D}hoger: light-dark(var(--surface-lowest), var(--surface-high)); position: relative; width: 100%; max-width: 100%; min-width: 0; padding: 12px; border-radius: 12px; background: var(--${D}grond); overflow: hidden; }
.${D}kopinhoud { min-width: 0; flex: 1 1 180px; }
.${D}kop .page-title { font-size: 1.5rem; line-height: 1.3; overflow-wrap: break-word; hyphens: auto; }
.${D}kop .page-intro { font-size: .86rem; overflow-wrap: break-word; hyphens: auto; }
.${D}kop .page-actions .btn { min-height: 44px; }
@media (max-width: 600px) { .${D}kop .page-actions { flex: 1 1 100%; flex-wrap: nowrap; } .${D}kop .page-actions .btn { flex: 1 1 0; min-width: 0; padding-inline: 8px; } }
.${D}rijen { list-style: none; margin: 10px 0 0; padding: 0; display: grid; gap: 8px; }
/* Niveau 1: facturen als vellen op de ondergrond. */
.${D}rijen li { display: flex; justify-content: space-between; align-items: center; gap: 8px 12px; padding: 10px 12px; border-radius: 10px; background: var(--${D}vlak); box-shadow: inset 0 1px 0 var(--${D}rand), 0 1px 2px #0f2a5c0f, 0 1px 3px #0f2a5c1a; }
.${D}tekst { min-width: 0; display: grid; }
.${D}tekst b { font-size: .86rem; }
.${D}tekst small { color: var(--on-surface-variant); font-size: .78rem; overflow-wrap: break-word; hyphens: auto; }
.${D}bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; font-size: .86rem; }
.${D}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; width: 100%; margin-top: 10px; }
.${D}rij .btn { flex: 0 0 auto; min-height: 44px; }
.${D}stand { margin: 0; min-width: 0; color: var(--on-surface-variant); font-size: .82rem; overflow-wrap: break-word; hyphens: manual; }
.${D}app :focus-visible, .${D}rij :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* Knoppen: rust niveau 1, optillen bij aanwijzen of focus, indrukken bij klikken. */
.${D}knop { position: relative; transition: transform .25s cubic-bezier(.2,.8,.2,1); box-shadow: 0 1px 2px #0f2a5c0f, 0 1px 3px #0f2a5c1a; }
.${D}knop::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c14, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.${D}knop:is(:hover, :focus-visible) { transform: translateY(-1px); }
.${D}knop:is(:hover, :focus-visible)::after { opacity: 1; }
.${D}knop:active { transform: translateY(0) scale(.97); }

/* ---------- 1 kop die loskomt ---------- */
.${D}scroll { height: 260px; overflow: auto; overscroll-behavior: contain; border-radius: 8px; padding: 0 0 4px; }
.${D}los .${D}kop { position: sticky; top: 0; z-index: 2; padding: 10px 12px; border-bottom: 1px solid var(--outline-variant); background: var(--${D}hoog); border-radius: 0 0 10px 10px; margin-bottom: 0; box-shadow: inset 0 1px 0 var(--${D}rand); }
/* Eigen mechanisme: de kop is een vel papier. Zodra de lijst eronder schuift, komt er een tweede vel onder de kop uit (gestapelde lagen)
   en krijgt de kop niveau 3; alles staat vooraf klaar en alleen opacity en transform bewegen. */
.${D}los .${D}kop::before { content: ""; position: absolute; left: 10px; right: 10px; bottom: -6px; height: 12px; z-index: -2; border-radius: 0 0 10px 10px; background: var(--${D}vlak); border: 1px solid var(--outline-variant); border-top: 0; box-shadow: 0 2px 4px #0f2a5c10, 0 4px 12px #0f2a5c18; opacity: 0; transform: translateY(-6px); transition: opacity .3s ease, transform .35s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.${D}los .${D}kop::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; box-shadow: 0 4px 8px #0f2a5c14, 0 12px 28px #0f2a5c26; opacity: 0; transition: opacity .35s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.${D}los[data-los] .${D}kop::before { opacity: 1; transform: none; }
.${D}los[data-los] .${D}kop::after { opacity: 1; }
.${D}los .${D}rijen { padding: 0 2px; margin-top: 14px; }

/* ---------- 2 kop met zwevend uitlegpaneel ---------- */
.${D}paneel { min-height: 300px; }
.${D}kopwrap { position: relative; }
.${D}paneel .${D}kop { position: relative; z-index: 1; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--${D}hoog); box-shadow: inset 0 1px 0 var(--${D}rand), 0 2px 4px #0f2a5c10, 0 4px 12px #0f2a5c18; }
.${D}hulp { width: 44px; height: 44px; margin: -10px -4px; padding: 0; border: 0; border-radius: 50%; background: transparent; display: inline-grid; place-items: center; vertical-align: middle; cursor: pointer; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${D}hulp .help-dot { background: var(--${D}hoger); box-shadow: 0 1px 2px #0f2a5c0f, 0 1px 3px #0f2a5c1a; }
.${D}hulp:is(:hover, :focus-visible) { transform: translateY(-1px); }
.${D}hulp:active { transform: scale(.94); }
.${D}hulp[aria-expanded="true"] .help-dot { background: var(--primary); color: var(--on-primary); border-color: var(--primary); box-shadow: inset 0 2px 4px #0f2a5c29; }
.${D}sluier { position: absolute; inset: 0; z-index: 2; border-radius: inherit; background: light-dark(color-mix(in srgb, var(--on-surface) 28%, transparent), color-mix(in srgb, black 50%, transparent)); }
.${D}sluier:not([hidden]) { animation: ${D}sluier .3s ease backwards; }
/* Niveau 3: het paneel zweeft onder de kop en schaalt vanuit de hulpknop open. */
.${D}uitleg { position: absolute; z-index: 3; left: 12px; right: 12px; top: calc(100% + 6px); max-width: 360px; padding: 14px 16px 16px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--${D}hoger); box-shadow: inset 0 1px 0 var(--${D}rand), 0 4px 8px #0f2a5c14, 0 12px 28px #0f2a5c26; transform-origin: 30px 0; }
.${D}uitleg[hidden], .${D}sluier[hidden] { display: none; }
.${D}uitleg:not([hidden]) { animation: ${D}open .35s cubic-bezier(.2,.8,.2,1) backwards; }
.${D}uitleg h3 { margin: 0 0 6px; font-size: 1rem; }
.${D}uitleg p { margin: 0 0 12px; font-size: .86rem; color: var(--on-surface-variant); overflow-wrap: break-word; hyphens: auto; }
.${D}uitleg .btn { min-height: 44px; }
@keyframes ${D}sluier { from { opacity: 0; } }
@keyframes ${D}open { from { opacity: 0; transform: translateY(-8px) scale(.96); } }
@media (prefers-reduced-motion: reduce) {
  .${D}app *, .${D}app *::before, .${D}app *::after, .${D}knop { transition: none !important; animation: none !important; }
}
`;

export const js = `(() => {
  const D = "${D}";
  const reduceer = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stand = (app) => {
    const fig = app.closest("figure"), p = fig.querySelector("[data-dpk-stand]"), b = fig.querySelector("[data-dpk-naar]"), los = app.hasAttribute("data-los");
    if (p) p.textContent = los ? "Kop: zwevend (niveau 3)" : "Kop: vast (niveau 1)";
    if (b) b.textContent = los ? "Terug naar boven" : "Scroll omlaag";
  };
  const verwerk = (sc) => {
    sc._dpkGepland = false;
    const app = sc.closest("[data-dpk-app]"), los = sc.scrollTop > 4;
    if (app.hasAttribute("data-los") !== los) { app.toggleAttribute("data-los", los); stand(app); }
  };
  document.addEventListener("scroll", (e) => { const sc = e.target; if (!sc.matches || !sc.matches("[data-dpk-scroll]") || sc._dpkGepland) return; sc._dpkGepland = true; requestAnimationFrame(() => verwerk(sc)); }, { capture: true, passive: true });
  const zet = (p, open, terug, focus = true) => {
    const opener = p.querySelector("[data-dpk-open]"), uitleg = p.querySelector("." + D + "uitleg"), sluier = p.querySelector("[data-dpk-sluier]"), inhoud = p.querySelector("[data-dpk-inhoud]");
    uitleg.hidden = !open; sluier.hidden = !open;
    opener.setAttribute("aria-expanded", String(open));
    if (inhoud) { if (open) inhoud.setAttribute("inert", ""); else inhoud.removeAttribute("inert"); }
    if (open) { if (focus) uitleg.focus({ preventScroll: true }); } else if (terug) opener.focus({ preventScroll: true });
  };
  document.addEventListener("click", (e) => {
    const t = e.target; if (!t.closest) return;
    const naar = t.closest("[data-dpk-naar]");
    if (naar) { const sc = naar.closest("figure").querySelector("[data-dpk-scroll]"); sc.scrollTo({ top: sc.scrollTop <= 4 ? 170 : 0, behavior: reduceer() ? "auto" : "smooth" }); return; }
    const p = t.closest("[data-dpk-paneel]"); if (!p) return;
    if (t.closest("[data-dpk-open]")) zet(p, p.querySelector("[data-dpk-open]").getAttribute("aria-expanded") !== "true", true);
    else if (t.closest("[data-dpk-dicht]") || t.closest("[data-dpk-sluier]")) zet(p, false, true);
  });
  document.addEventListener("keydown", (e) => {
    const p = e.target.closest && e.target.closest("[data-dpk-paneel]"); if (!p) return;
    const uitleg = p.querySelector("." + D + "uitleg");
    if (e.key === "Escape" && !uitleg.hidden) { e.preventDefault(); zet(p, false, true); }
    else if (e.key === "Tab" && !uitleg.hidden) {
      const f = [...uitleg.querySelectorAll("button")]; if (!f.length) return;
      if (e.shiftKey && (e.target === uitleg || e.target === f[0])) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && e.target === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-dpk-scroll]").forEach((sc) => { clearTimeout(sc._dpkT); if (reduceer()) { sc.scrollTo({ top: 170, behavior: "auto" }); return; } sc.scrollTo({ top: 0 }); sc._dpkT = setTimeout(() => sc.scrollTo({ top: 170, behavior: "smooth" }), 450); });
    e.target.querySelectorAll("[data-dpk-paneel]").forEach((p) => { clearTimeout(p._dpkT); zet(p, false, false); if (reduceer()) { zet(p, true, false, false); return; } p._dpkT = setTimeout(() => zet(p, true, false, false), 450); });
  });
})();`;

export const varianten = [
  diepte("Kop die bij scrollen loskomt", los, "In rust ligt de kop als vlak op de lijst (niveau 1). Zodra de lijst scrolt, komt de kop los: hij krijgt een brede, zachte schaduw (niveau 3) en onder de kop komt een tweede vel tevoorschijn, zodat zichtbaar wordt dat de lijst eronder doorloopt. Anders dan 'Kop krimpt bij scrollen' verandert de kop niet van maat: alleen de hoogte (gestapelde lagen en schaduw) wisselt. Gebruik dit voor een kop die zichtbaar blijft boven een lange lijst; de tekst naast de knop zegt ook in woorden of de kop vastligt of zweeft."),
  diepte("Kop met zwevend uitlegpaneel", paneel, "De kop ligt op niveau 2 boven de inhoud. De hulpknop opent een paneel dat op niveau 3 zweeft, terwijl de inhoud erachter onder een getinte sluier wegzakt. Knoppen liggen in rust iets omhoog, tillen bij aanwijzen of focus verder op en zakken bij indrukken. Esc, Sluiten of een klik op de sluier sluit het paneel; de focus keert terug naar de hulpknop."),
];
