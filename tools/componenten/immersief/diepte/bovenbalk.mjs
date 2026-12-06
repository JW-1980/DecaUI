// Bovenbalk: twee varianten met diepte (verzoek operator 25-11-2026; kandidaat-component, ontwerpverkenning, geen
// implementatie in packages/ui). Hoogteniveaus met een tweelaagse schaduw van boven (#0f2a5c op lage dekking; de
// themalaag maakt er --immersie-schaduw van), tonale hoogte, een sluier achter een zwevend paneel en optillen of
// indrukken bij interactie. Alleen transform en opacity bewegen; de hogere schaduw staat vooraf op een pseudo-element.
// 1 Meldingenpaneel dat over de lijst schuift: de bel is een verzonken knop, het paneel (niveau 3) bevat een verzonken goot met
//   meldingskaarten (niveau 1) die uitwaaieren, en de lijst erachter zakt weg. Geen sluier: de rest blijft bruikbaar.
// 2 Balk met zwevend administratiepaneel: balk op niveau 2 boven een sluier, paneel op niveau 3, knoppen oplichtend.
// De opmaak en de data-bb-haken (menu, kiezen, Esc, focus terug) komen van de kandidaat (nieuw/bovenbalk.mjs).
import { diepte } from "../runtime.mjs";

const PAD = {
  menu: "M4 6h16M4 12h16M4 18h16",
  bank: "M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18",
  zoek: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  vonk: "M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z",
  bel: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  pijl: "M6 9l6 6 6-6",
  meer: "M5 12h.01M12 12h.01M19 12h.01",
  vink: "M5 12l5 5 9-10",
  plus: "M12 5v14M5 12h14",
  paneel: "M4 4h16v16H4zM15 4v16",
};
const ic = (n, k = "") => `<svg class="nw-bovenbalk-i${k}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;

const ADM = [
  ["Bakkerij De Korenschoof B.V.", "Besloten vennootschap"],
  ["Jansen Advies", "Eenmanszaak"],
  ["Voorbeeldadministratie", "Eenmanszaak", true],
];

const kiezer = (pre, open) =>
  `<button type="button" class="nw-bovenbalk-kiezer" aria-haspopup="menu" aria-expanded="${open}" aria-controls="${pre}-adm" data-bb-menuknop><span class="nw-bovenbalk-av" aria-hidden="true">${ADM[0][0][0]}</span><span class="nw-bovenbalk-kt"><b title="${ADM[0][0]}">${ADM[0][0]}</b><small>${ADM[0][1]}</small><span class="nw-bovenbalk-sr">. Administratie wisselen</span></span>${ic("pijl", " nw-bovenbalk-pijl")}</button>`;

const admMenu = (pre, open) =>
  `<div class="nw-bovenbalk-menu nw-bovenbalk-admmenu" id="${pre}-adm" role="menu" aria-label="Administratie kiezen"${open ? "" : " hidden"}>${ADM.map(([n, s, vb], i) => `<button type="button" role="menuitemradio" class="nw-bovenbalk-mi" tabindex="-1" aria-checked="${i === 0}" data-bb-kies data-soort="${s}"><span class="nw-bovenbalk-v" aria-hidden="true">${ic("vink")}</span><span class="nw-bovenbalk-mt"><b>${n}</b><small>${s}${vb ? ' &middot; <span class="nw-bovenbalk-vb">Voorbeeld</span>' : ""}</small></span></button>`).join("")}<div role="separator" class="nw-bovenbalk-sep"></div><button type="button" role="menuitem" class="nw-bovenbalk-mi nw-bovenbalk-nieuw" tabindex="-1">${ic("plus")}<span>Nieuwe administratie</span></button></div>`;

const overMenu = (pre) =>
  `<div class="nw-bovenbalk-menu nw-bovenbalk-overmenu" id="${pre}-over" role="menu" aria-label="Meer acties" hidden><button type="button" role="menuitem" class="nw-bovenbalk-mi" tabindex="-1">${ic("vonk")}<span>Vraag de assistent</span></button><button type="button" role="menuitem" class="nw-bovenbalk-mi" tabindex="-1">${ic("paneel")}<span>Details tonen</span></button><div role="separator" class="nw-bovenbalk-sep"></div><button type="button" role="menuitem" class="nw-bovenbalk-mi" tabindex="-1"><span class="nw-bovenbalk-gb" aria-hidden="true">S</span><span class="nw-bovenbalk-mt"><b>Sanne de Vries</b><small>Aangemeld op deze computer</small></span></button></div>`;

const balk = (pre, admOpen, o = {}) =>
  `<header class="nw-bovenbalk" data-bb><button type="button" class="nw-bovenbalk-ik nw-bovenbalk-menuknop" aria-label="Menu openen" title="Menu openen">${ic("menu")}</button><span class="nw-bovenbalk-merk"><span class="nw-bovenbalk-logo" aria-hidden="true">${ic("bank")}</span><span class="nw-bovenbalk-merktekst"><span class="nw-bovenbalk-mn"><b>Boekhouder</b><small>Boekhouding</small></span></span></span>${kiezer(pre, admOpen)}<span class="nw-bovenbalk-rechts"><button type="button" class="nw-bovenbalk-ik" aria-label="Zoeken (Ctrl K)" title="Zoeken (Ctrl K)" aria-keyshortcuts="Control+K Meta+K">${ic("zoek")}</button><a class="nw-bovenbalk-ik" href="#/assistent" aria-label="Vraag de assistent" title="Vraag de assistent" data-bb-breed>${ic("vonk")}</a><button type="button" class="nw-bovenbalk-ik nw-bovenbalk-bel" aria-label="Meldingen, ${o.bel ? MELD.length : 2} nieuw" title="Meldingen"${o.bel ? ` aria-haspopup="dialog" aria-expanded="${o.bel.open}" aria-controls="${o.bel.id}" data-dbb-bel` : ""}>${ic("bel", " nw-bovenbalk-beli")}<span class="nw-bovenbalk-tel" aria-hidden="true">${o.bel ? MELD.length : 2}</span></button>${o.paneel ?? ""}<span class="nw-bovenbalk-gebruiker" data-bb-breed title="Aangemeld op deze computer als Sanne de Vries"><span aria-hidden="true">S</span><span class="nw-bovenbalk-sr">Aangemeld op deze computer als Sanne de Vries</span></span><button type="button" class="nw-bovenbalk-ik nw-bovenbalk-overloop" aria-label="Meer acties" title="Meer acties" aria-haspopup="menu" aria-expanded="false" aria-controls="${pre}-over" data-bb-menuknop>${ic("meer")}</button></span>${admMenu(pre, admOpen)}${overMenu(pre)}</header>`;

const RIJEN = [
  ["F2026-0142", "Bakkerij Jansen", "1.234,56", "Open"],
  ["F2026-0141", "Hoveniersbedrijf Groen", "486,00", "Betaald"],
  ["F2026-0140", "Studio Lindeboom", "2.950,00", "Vervallen"],
  ["F2026-0139", "Fietsenmaker Bakker", "118,58", "Betaald"],
  ["F2026-0138", "Kapsalon Knip", "742,30", "Open"],
  ["F2026-0137", "Drukkerij Van Dam", "3.180,25", "Betaald"],
  ["F2026-0136", "Caf&eacute; De Linde", "264,10", "Open"],
  ["F2026-0135", "Bouwbedrijf Mulder", "12.450,00", "Betaald"],
];
const rijen = () =>
  `<ul class="nw-bovenbalk-rijen">${RIJEN.map(([nr, k, b, s]) => `<li><span><b>${nr}</b><small>${k}</small></span><span><b>&euro;&nbsp;${b}</b><small class="nw-bovenbalk-s${s[0]}">${s}</small></span></li>`).join("")}</ul>`;

const D = "im-d-bovenbalk-";
const live = `<p class="nw-bovenbalk-sr" aria-live="polite" data-bb-live></p>`;

const MELD = [
  ["Btw-aangifte derde kwartaal staat klaar om te controleren", "Vandaag, 09:12"],
  ["Vier banktransacties wachten op een koppeling", "Vandaag, 08:40"],
  ["Factuur F2026-0140 is vervallen", "Gisteren, 16:05"],
];
const meldPaneel = (pre, open) =>
  `<div class="${D}mp" id="${pre}-mp" role="dialog" aria-label="Meldingen"${open ? "" : " hidden"}><div class="${D}mpkop"><b>Meldingen</b><button type="button" class="btn btn-secondary" data-dbb-gelezen>Alles gelezen</button></div><ul class="${D}goot">${MELD.map(([t, w]) => `<li><button type="button" class="${D}kaart" data-nieuw><span class="${D}punt" aria-hidden="true"></span><span class="${D}kt"><b>${t}</b><small><span class="${D}nieuw">Nieuw &middot; </span>${w}</small></span></button></li>`).join("")}</ul></div>`;

const meldApp = `<div class="nw-bovenbalk-app nw-bovenbalk-vol ${D}meld" data-dbb-meld data-open>${balk(D + "a", false, { bel: { open: true, id: D + "a-mp" }, paneel: meldPaneel(D + "a", true) })}<div class="nw-bovenbalk-lijst"><h4>Facturen</h4>${rijen()}</div></div><p class="${D}stand" role="status" data-dbb-stand>Meldingenpaneel open: ${MELD.length} nieuw</p>`;

const paneelApp = `<div class="nw-bovenbalk-app nw-bovenbalk-vol ${D}paneel">${balk(D + "b", true)}<div class="nw-bovenbalk-lijst"><h4>Facturen</h4>${rijen()}</div>${live}</div><p class="${D}hint">Open de administratiekiezer en kies een administratie; Esc of een klik op de sluier sluit het paneel.</p>`;

export const css = `
.${D}meld, .${D}paneel { --${D}rand: light-dark(transparent, color-mix(in srgb, var(--on-surface) 14%, transparent)); --${D}grond: light-dark(var(--surface-low), var(--surface-lowest)); --${D}vlak: light-dark(var(--surface-lowest), var(--surface-low)); }
.${D}meld, .${D}paneel { background: var(--${D}grond); }
/* Niveau 1: facturen als vellen op de ondergrond. */
:is(.${D}meld, .${D}paneel) .nw-bovenbalk-rijen li { background: var(--${D}vlak); box-shadow: inset 0 1px 0 var(--${D}rand), 0 1px 2px #0f2a5c0f, 0 1px 3px #0f2a5c1a; }
.${D}stand, .${D}hint { width: 100%; margin: 10px 0 0; min-width: 0; color: var(--on-surface-variant); font-size: .82rem; overflow-wrap: break-word; }

/* ---------- 1 meldingenpaneel dat over de lijst schuift ---------- */
/* Balk op niveau 1 boven de lijst; de bel staat in rust omhoog en ligt verzonken zolang het paneel open is. */
.${D}meld .nw-bovenbalk { box-shadow: inset 0 1px 0 var(--${D}rand), 0 1px 2px #0f2a5c0f, 0 1px 3px #0f2a5c1a; }
.${D}meld .nw-bovenbalk-bel { border-color: var(--outline-variant); background: var(--surface-lowest); box-shadow: 0 1px 2px #0f2a5c0f, 0 1px 3px #0f2a5c1a; transition: transform .25s cubic-bezier(.2,.8,.2,1), background-color .2s; }
.${D}meld .nw-bovenbalk-bel::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c14, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.${D}meld .nw-bovenbalk-bel:is(:hover, :focus-visible) { transform: translateY(-1px); }
.${D}meld .nw-bovenbalk-bel:is(:hover, :focus-visible)::after { opacity: 1; }
.${D}meld .nw-bovenbalk-bel:active { transform: translateY(0) scale(.97); }
.${D}meld .nw-bovenbalk-bel[aria-expanded="true"] { box-shadow: inset 0 2px 4px #0f2a5c26; transform: none; }
.${D}meld .nw-bovenbalk-bel[aria-expanded="true"]::after { opacity: 0; }
.${D}meld .nw-bovenbalk-tel { z-index: 1; }
.${D}meld .nw-bovenbalk-tel[hidden] { display: none; }
/* De lijst zakt iets weg als het paneel erover ligt; alleen transform en opacity bewegen. */
.${D}meld .nw-bovenbalk-lijst { transform-origin: 50% 0; transition: transform .35s cubic-bezier(.2,.8,.2,1), opacity .35s ease; }
.${D}meld[data-open] .nw-bovenbalk-lijst { transform: translateY(6px) scale(.985); opacity: .55; }
/* Niveau 3: het paneel schuift uit de bel over de lijst; de schaduw staat er vooraf op. */
.${D}mp { position: absolute; z-index: 5; top: calc(100% - 4px); right: 12px; width: min(340px, calc(100% - 24px)); max-height: 300px; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); box-shadow: inset 0 1px 0 var(--${D}rand), 0 4px 8px #0f2a5c14, 0 12px 28px #0f2a5c26; transform-origin: 100% 0; text-align: left; }
.${D}mp[hidden] { display: none; }
.${D}mp:not([hidden]) { animation: ${D}open-m .35s cubic-bezier(.2,.8,.2,1) backwards; }
@keyframes ${D}open-m { from { opacity: 0; transform: translateY(-8px) scale(.96); } }
.${D}mpkop { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 4px 6px 4px 14px; }
.${D}mpkop b { font-size: .92rem; }
.${D}mpkop .btn { flex: none; min-height: 44px; padding: 0 12px; font-size: .84rem; white-space: nowrap; }
/* Tonale diepte: de goot ligt lager dan het paneel (fijne binnenschaduw bovenaan), de kaarten liggen erop. */
.${D}goot { display: grid; gap: 8px; margin: 0 6px 6px; padding: 8px; list-style: none; border-radius: 8px; background: var(--${D}grond); box-shadow: inset 0 2px 4px #0f2a5c14, inset 0 1px 1px #0f2a5c14; }
.${D}kaart { position: relative; display: flex; align-items: flex-start; gap: 10px; width: 100%; min-height: 44px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--${D}vlak); color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; box-shadow: inset 0 1px 0 var(--${D}rand), 0 1px 2px #0f2a5c0f, 0 1px 3px #0f2a5c1a; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${D}kaart::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c14, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .2s ease; pointer-events: none; }
.${D}kaart:is(:hover, :focus-visible) { transform: translateY(-1px); }
.${D}kaart:is(:hover, :focus-visible)::after { opacity: 1; }
.${D}kaart:active { transform: none; }
.${D}punt { width: 8px; height: 8px; flex: none; margin-top: 6px; border-radius: 50%; background: var(--secondary); }
.${D}kaart:not([data-nieuw]) .${D}punt { visibility: hidden; }
.${D}kaart:not([data-nieuw]) .${D}nieuw { display: none; }
.${D}kt { min-width: 0; font-size: .84rem; line-height: 1.35; }
.${D}kt b { display: block; overflow-wrap: break-word; hyphens: auto; font-weight: 600; }
.${D}kt small { display: block; margin-top: 2px; color: var(--on-surface-variant); font-size: .76rem; }
.${D}nieuw { color: var(--secondary); font-weight: 700; }
/* De kaarten waaieren uit het paneel naar beneden; alleen transform en opacity. */
.${D}mp:not([hidden]) .${D}goot li { animation: ${D}waaier .4s cubic-bezier(.2,.8,.2,1) backwards; }
.${D}mp:not([hidden]) .${D}goot li:nth-child(2) { animation-delay: 60ms; }
.${D}mp:not([hidden]) .${D}goot li:nth-child(3) { animation-delay: 120ms; }
@keyframes ${D}waaier { from { opacity: 0; transform: translateY(-14px) scale(.95); } }
@container nw-bovenbalk (max-width: 519px) { .${D}mp { max-height: 252px; } }

/* ---------- 2 zwevend administratiepaneel met sluier ---------- */
/* Niveau 2: de balk ligt boven de inhoud en boven de sluier. */
.${D}paneel .nw-bovenbalk { z-index: 3; background: var(--surface-lowest); box-shadow: inset 0 1px 0 var(--${D}rand), 0 2px 4px #0f2a5c10, 0 4px 12px #0f2a5c18; }
/* De sluier ligt achter de balk en het paneel, over de inhoud; zonder vervaging, alleen getint. */
.${D}paneel::after { content: ""; position: absolute; inset: 0; z-index: 2; background: light-dark(color-mix(in srgb, var(--on-surface) 28%, transparent), color-mix(in srgb, black 50%, transparent)); opacity: 0; pointer-events: none; transition: opacity .3s ease; }
.${D}paneel:has(.nw-bovenbalk-menu:not([hidden]))::after { opacity: 1; pointer-events: auto; }
/* Niveau 3: het paneel zweeft; het schaalt vanuit de balk open. */
.${D}paneel .nw-bovenbalk-menu { padding: 6px 6px 10px; border-color: var(--outline-variant); background: var(--surface-lowest); box-shadow: inset 0 1px 0 var(--${D}rand), 0 4px 8px #0f2a5c14, 0 12px 28px #0f2a5c26; transform-origin: 50% 0; }
.${D}paneel .nw-bovenbalk-admmenu:not([hidden]) { animation: ${D}open-a .35s cubic-bezier(.2,.8,.2,1) backwards; }
.${D}paneel .nw-bovenbalk-overmenu:not([hidden]) { animation: ${D}open-b .35s cubic-bezier(.2,.8,.2,1) backwards; transform-origin: 100% 0; }
@keyframes ${D}open-a { from { opacity: 0; transform: translateX(-50%) translateY(-8px) scale(.96); } }
@keyframes ${D}open-b { from { opacity: 0; transform: translateY(-8px) scale(.96); } }
/* Knoppen in rust op niveau 1, optillen bij aanwijzen of focus, indrukken en verzonken als het paneel open is. */
.${D}paneel :is(.nw-bovenbalk-ik:not(.nw-bovenbalk-menuknop), .nw-bovenbalk-kiezer) { position: relative; border: 1px solid var(--outline-variant); background: var(--surface-lowest); box-shadow: 0 1px 2px #0f2a5c0f, 0 1px 3px #0f2a5c1a; transition: transform .25s cubic-bezier(.2,.8,.2,1), background-color .2s; }
.${D}paneel :is(.nw-bovenbalk-ik:not(.nw-bovenbalk-menuknop), .nw-bovenbalk-kiezer)::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c14, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.${D}paneel :is(.nw-bovenbalk-ik:not(.nw-bovenbalk-menuknop), .nw-bovenbalk-kiezer):is(:hover, :focus-visible) { transform: translateY(-1px); }
.${D}paneel :is(.nw-bovenbalk-ik:not(.nw-bovenbalk-menuknop), .nw-bovenbalk-kiezer):is(:hover, :focus-visible)::after { opacity: 1; }
.${D}paneel :is(.nw-bovenbalk-ik:not(.nw-bovenbalk-menuknop), .nw-bovenbalk-kiezer):active { transform: translateY(0) scale(.97); }
.${D}paneel :is(.nw-bovenbalk-ik, .nw-bovenbalk-kiezer)[aria-expanded="true"] { box-shadow: inset 0 2px 4px #0f2a5c26; }
.${D}paneel :is(.nw-bovenbalk-ik, .nw-bovenbalk-kiezer)[aria-expanded="true"]::after { opacity: 0; }
.${D}paneel .nw-bovenbalk-tel { z-index: 1; }
.${D}paneel .nw-bovenbalk-mi { position: relative; transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${D}paneel .nw-bovenbalk-mi::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: 0 1px 2px #0f2a5c0f, 0 1px 3px #0f2a5c1a; opacity: 0; transition: opacity .2s ease; pointer-events: none; }
.${D}paneel .nw-bovenbalk-mi:is(:hover, :focus-visible) { transform: translateY(-1px); }
.${D}paneel .nw-bovenbalk-mi:is(:hover, :focus-visible)::after { opacity: 1; }
.${D}paneel .nw-bovenbalk-mi:active { transform: none; }
@media (prefers-reduced-motion: reduce) {
  .${D}meld *, .${D}meld::after, .${D}paneel::after, .${D}paneel * { transition: none !important; animation: none !important; }
}
`;

export const js = `(() => {
  const D = "${D}";
  const reduceer = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tel = (app) => {
    const n = app.querySelectorAll("." + D + "kaart[data-nieuw]").length, bel = app.querySelector("[data-dbb-bel]"), t = bel.querySelector(".nw-bovenbalk-tel");
    t.textContent = String(n); t.hidden = n === 0;
    bel.setAttribute("aria-label", n ? "Meldingen, " + n + " nieuw" : "Meldingen, geen nieuwe");
    return n;
  };
  const stand = (app) => {
    const p = app.parentElement.querySelector("[data-dbb-stand]"), n = tel(app);
    if (p) p.textContent = app.hasAttribute("data-open") ? "Meldingenpaneel open: " + (n ? n + " nieuw" : "alles gelezen") : "Meldingenpaneel gesloten";
  };
  const zet = (app, open, focus) => {
    const bel = app.querySelector("[data-dbb-bel]"), mp = document.getElementById(bel.getAttribute("aria-controls"));
    app.toggleAttribute("data-open", open); bel.setAttribute("aria-expanded", String(open)); mp.hidden = !open; stand(app);
    if (open) { if (focus !== false) (mp.querySelector("." + D + "kaart") || bel).focus({ preventScroll: true }); }
    else if (focus) bel.focus({ preventScroll: true });
  };
  const sluitAlle = () => document.querySelectorAll("[data-dbb-meld][data-open]").forEach((a) => zet(a, false, false));
  document.addEventListener("click", (e) => {
    const t = e.target; if (!t.closest) return;
    const bel = t.closest("[data-dbb-bel]");
    if (bel) { const app = bel.closest("[data-dbb-meld]"); zet(app, !app.hasAttribute("data-open"), true); return; }
    const gel = t.closest("[data-dbb-gelezen]");
    if (gel) { const app = gel.closest("[data-dbb-meld]"); app.querySelectorAll("." + D + "kaart").forEach((k) => k.removeAttribute("data-nieuw")); stand(app); return; }
    const kaart = t.closest("." + D + "kaart");
    if (kaart) { kaart.removeAttribute("data-nieuw"); stand(kaart.closest("[data-dbb-meld]")); return; }
    if (!t.closest("." + D + "mp")) sluitAlle();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !e.target.closest) return;
    const app = e.target.closest("[data-dbb-meld][data-open]"); if (!app) return;
    e.preventDefault(); zet(app, false, true);
  });
  document.addEventListener("focusin", (e) => {
    if (e.target.closest && !e.target.closest("." + D + "mp") && !e.target.closest("[data-dbb-bel]")) sluitAlle();
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-dbb-meld]").forEach((app) => {
      app.querySelectorAll("." + D + "kaart").forEach((k) => k.setAttribute("data-nieuw", ""));
      if (app.hasAttribute("data-open")) zet(app, false, false);
      const open = () => zet(app, true, false);
      if (reduceer()) open(); else setTimeout(open, 450);
    });
    e.target.querySelectorAll("." + D + "paneel [data-bb-menuknop][aria-controls$='-adm']").forEach((k) => {
      if (k.getAttribute("aria-expanded") === "true") k.click();
      setTimeout(() => { if (k.getAttribute("aria-expanded") !== "true") k.click(); }, 450);
    });
  });
})();`;

export const varianten = [
  diepte("Meldingenpaneel dat over de lijst schuift", meldApp, "De bel staat in rust iets omhoog; open is hij verzonken en schuift er een meldingenpaneel uit over de lijst, die iets wegzakt. In het paneel liggen de meldingen als kaarten in een lagere goot en waaieren ze uit. Er komt geen sluier: u blijft gewoon in de lijst werken en Esc, een klik ernaast of tabben uit het paneel sluit het. De tekst onder de balk zegt of het paneel open of gesloten is."),
  diepte("Balk met zwevend administratiepaneel", paneelApp, "De balk ligt op niveau 2 boven de inhoud; het paneel om van administratie te wisselen zweeft op niveau 3 en de inhoud erachter zakt weg onder een getinte sluier. Knoppen liggen in rust iets omhoog, tillen bij aanwijzen of focus verder op, zakken bij indrukken en staan verzonken zolang hun paneel open is. Esc of een klik op de sluier sluit het paneel."),
];
