// Twee varianten met diepte voor het kandidaat-component Menu (dropdown). Ontwerpverkenning (status ONTWERP),
// geen implementatie in packages/ui. Hoogteniveaus: knop 1, opgetilde rij 2, menu 3, submenu 4.
import { diepte } from "../runtime.mjs";

const P = "im-d-menu";

const PAD = {
  bewaar: "M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 3v5h8M7 21v-7h10v7",
  map: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  printer: "M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z",
  download: "M12 4v11M7 10l5 5l5-5M5 20h14",
  prullenbak: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6",
  potlood: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  mail: "M3 5h18v14H3zM3 6l9 7l9-7",
  oog: "M2 12s4-7 10-7s10 7 10 7s-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
  pijl: "M9 6l6 6l-6 6",
  neer: "M6 9l6 6l6-6",
  punten: "M5 12h.01M12 12h.01M19 12h.01",
  slot: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",
};
const ico = (n, k = "") => `<svg class="${P}-ico${k ? " " + k : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${PAD[n]}"/></svg>`;

/** Eén menu-item. o: ico, toets, uit (reden), gevaar, sub (id van het submenu), open (submenu open). */
const item = (id, label, o = {}) => {
  const klas = [`${P}-item`, o.gevaar ? `${P}-gevaar` : ""].filter(Boolean).join(" ");
  const reden = o.uit ? `<span class="${P}-reden" id="${id}-r">${ico("slot")}${o.uit}</span>` : "";
  const sub = o.sub ? ` data-dm-sub aria-haspopup="menu" aria-expanded="${o.open ? "true" : "false"}" aria-controls="${o.sub}"` : "";
  const uit = o.uit ? ` aria-disabled="true" aria-describedby="${id}-r"` : "";
  const hint = o.hint ? `<span class="${P}-hint">${o.hint}</span>` : "";
  return `<button type="button" role="menuitem" tabindex="-1" id="${id}" class="${klas}"${sub}${uit}>${ico(o.ico ?? "oog")}<span class="${P}-tekst"><span class="${P}-label">${label}</span>${hint}${reden}</span>${o.toets ? `<kbd class="${P}-kbd">${o.toets}</kbd>` : ""}${o.sub ? ico("pijl", `${P}-verder`) : ""}</button>`;
};
const li = (inhoud, klas = "") => `<li role="none"${klas ? ` class="${klas}"` : ""}>${inhoud}</li>`;
const scheid = `<li role="separator" class="${P}-scheid"></li>`;

// ---------- Variant A: zwevend paneel op niveau 3, submenu een laag hoger ----------
const A = (() => {
  const id = `${P}-a`;
  const sub = `<ul role="menu" id="${id}-s" class="${P}-lijst ${P}-sublijst" aria-label="Exporteren als">${[
    li(item(`${id}-xaf`, "Auditfile XAF 4.0", { ico: "download", hint: "Volledige administratie" })),
    li(item(`${id}-xlsx`, "Excel-werkmap (XLSX)", { ico: "download" })),
    li(item(`${id}-pdf`, "PDF van dit scherm", { ico: "printer" })),
  ].join("")}</ul>`;
  const hoofd = [
    li(item(`${id}-bewaren`, "Bewaren", { ico: "bewaar", toets: "Ctrl+S" })),
    li(item(`${id}-als`, "Bewaren als…", { ico: "bewaar", toets: "Ctrl+Shift+S" })),
    li(item(`${id}-openen`, "Openen…", { ico: "map", toets: "Ctrl+O" })),
    scheid,
    li(item(`${id}-exp`, "Exporteren als", { ico: "download", sub: `${id}-s`, open: true }) + sub, `${P}-subhouder`),
    li(item(`${id}-afdrukken`, "Afdrukken", { ico: "printer" })),
  ].join("");
  return `<div class="${P}-app ${P}-a ${P}-open ${P}-subopen" data-im-dm><div class="${P}-balk"><div class="${P}-anker"><button type="button" class="${P}-knop" id="${id}-k" data-dm-knop data-start aria-haspopup="menu" aria-expanded="true" aria-controls="${id}-m"><span>Bestand</span>${ico("neer", `${P}-pijl`)}</button><ul role="menu" id="${id}-m" class="${P}-lijst ${P}-paneel" aria-labelledby="${id}-k">${hoofd}</ul></div><span class="${P}-merk">Boekhouder</span></div><div class="${P}-vlak"><div class="${P}-achter" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div><p class="${P}-status" role="status"></p></div>`;
})();

// ---------- Variant B: rijmenu, de rij komt omhoog en de rest ligt onder een sluier ----------
const B = (() => {
  const id = `${P}-b`;
  const rij = (n, nr, naam, bedrag, open) => {
    const menu = [
      li(item(`${id}${n}-bekijken`, "Bekijken", { ico: "oog" })),
      li(item(`${id}${n}-bewerken`, "Bewerken", { ico: "potlood" })),
      li(item(`${id}${n}-herinnering`, "Herinnering sturen", { ico: "mail", uit: "Een concept is nog niet verzonden." })),
      scheid,
      li(item(`${id}${n}-verwijderen`, "Concept verwijderen", { ico: "prullenbak", gevaar: true, hint: "Vraagt een bevestiging." })),
    ].join("");
    return `<li class="${P}-rij${open ? ` ${P}-actief` : ""}"><div class="${P}-rijtekst"><span class="${P}-nr">${nr}</span><small>${naam}</small></div><span class="${P}-bedrag">${bedrag}</span><div class="${P}-anker"><button type="button" class="${P}-ikoon" id="${id}-k${n}" data-dm-knop${open ? " data-start" : ""} aria-haspopup="menu" aria-expanded="${open}" aria-controls="${id}-m${n}" aria-label="Meer acties voor factuur ${nr}">${ico("punten")}</button><ul role="menu" id="${id}-m${n}" class="${P}-lijst ${P}-paneel ${P}-rechts" aria-labelledby="${id}-k${n}"${open ? "" : " hidden"}>${menu}</ul></div></li>`;
  };
  return `<div class="${P}-app ${P}-b ${P}-open" data-im-dm><div class="${P}-balk"><span class="${P}-merk">Facturen</span><span class="${P}-klein">3 concepten</span></div><div class="${P}-vlak"><div class="${P}-sluier" aria-hidden="true"></div><ul class="${P}-rijen" aria-label="Conceptfacturen">${rij(1, "2026-0041", "Studio Noorderlicht", "€&nbsp;605,00", false)}${rij(2, "2026-0042", "Bakkerij De Molen", "€&nbsp;1.234,56", true)}${rij(3, "2026-0043", "Fietsenmaker Kuipers", "€&nbsp;89,95", false)}</ul></div><p class="${P}-status" role="status"></p></div>`;
})();

export const css = `
.im-podium > .${P}-app { flex: 1 1 100%; }
.${P}-app { --n1: 0 1px 2px rgba(15,42,92,.08), 0 1px 3px rgba(15,42,92,.10); --n2: 0 2px 4px rgba(15,42,92,.08), 0 4px 12px rgba(15,42,92,.12); --n3: 0 4px 8px rgba(15,42,92,.09), 0 12px 28px rgba(15,42,92,.14); --n4: 0 8px 16px rgba(15,42,92,.10), 0 24px 56px rgba(15,42,92,.15);
  container: imdmenu / inline-size; position: relative; width: 100%; min-width: 0; margin-bottom: 8px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface); text-align: left; }
.${P}-ico { width: 18px; height: 18px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.${P}-balk { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; min-height: 56px; padding: 6px 10px 6px 14px; border-bottom: 1px solid var(--outline-variant); border-radius: 12px 12px 0 0; background: var(--surface-lowest); }
.${P}-a .${P}-balk .${P}-anker { order: -1; }
.${P}-merk { min-width: 0; font-weight: 700; font-size: .9rem; color: var(--primary); }
.${P}-klein { color: var(--on-surface-variant); font-size: .82rem; }
.${P}-vlak { position: relative; padding: 14px 10px; }
.${P}-b .${P}-vlak { min-height: 440px; }
.${P}-a .${P}-vlak { min-height: 400px; padding-inline: 14px; }
.${P}-achter { display: grid; gap: 12px; }
.${P}-achter i { display: block; height: 14px; border-radius: 4px; background: var(--surface-high); }
.${P}-achter i:nth-child(1) { width: 45%; height: 22px; } .${P}-achter i:nth-child(3) { width: 75%; }
.${P}-anker { position: relative; }
/* niveau 1: de knop ligt op; aanwijzen tilt hem naar 2 (alleen opacity en transform), indrukken zet hem terug */
.${P}-knop { position: relative; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 10px 0 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-weight: 600; font-size: .88rem; cursor: pointer; box-shadow: var(--n1); transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${P}-knop::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; box-shadow: var(--n2); opacity: 0; transition: opacity .2s; pointer-events: none; }
.${P}-knop:hover, .${P}-knop:focus-visible { transform: translateY(-1px); }
.${P}-knop:hover::after, .${P}-knop:focus-visible::after { opacity: 1; }
.${P}-knop:active { transform: translateY(0); }
.${P}-knop:active::after { opacity: 0; }
.${P}-knop[aria-expanded="true"] { background: var(--surface-low); }
.${P}-pijl { width: 16px; height: 16px; }
.${P}-ikoon { display: grid; place-items: center; width: 44px; height: 44px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${P}-ikoon .${P}-ico { stroke-width: 3; }
.${P}-ikoon:hover, .${P}-ikoon[aria-expanded="true"] { background: var(--surface-low); border-color: var(--outline-variant); color: var(--primary); }
.${P}-knop:focus-visible, .${P}-ikoon:focus-visible, .${P}-item:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${P}-item:focus-visible { outline-offset: -2px; }
/* niveau 3: het paneel zweeft; het opent vanuit de hoek van de knop */
.${P}-lijst { position: absolute; top: calc(100% + 6px); left: 0; z-index: 5; width: min(264px, calc(100cqw - 28px)); margin: 0; padding: 4px; list-style: none; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: var(--n3); }
.${P}-lijst[hidden] { display: none; }
.${P}-paneel:not([hidden]) { transform-origin: top left; animation: ${P}-op .26s cubic-bezier(.2,.8,.2,1) both; }
.${P}-rechts { left: auto; right: 0; width: min(244px, calc(100cqw - 24px)); }
.${P}-rechts:not([hidden]) { transform-origin: top right; }
@keyframes ${P}-op { from { opacity: 0; transform: scale(.92) translateY(-4px); } }
/* de lagen onder het paneel zakken weg: een tonale sluier, geen vervaging */
.${P}-a .${P}-paneel::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: rgba(15,42,92,.12); opacity: 0; transition: opacity .25s; pointer-events: none; }
.${P}-subopen .${P}-paneel::before { opacity: 1; }
.${P}-item { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 6px 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; font-size: .9rem; text-align: left; cursor: pointer; }
.${P}-item .${P}-ico { color: var(--on-surface-variant); }
.${P}-item:hover { background: var(--surface-low); }
.${P}-item[aria-expanded="true"] { background: var(--surface-low); color: var(--primary); }
.${P}-item[aria-disabled="true"] { color: var(--on-surface-variant); cursor: not-allowed; }
.${P}-gevaar, .${P}-gevaar .${P}-ico { color: var(--kritiek-tekst); }
.${P}-gevaar:hover { background: var(--kritiek-vlak); }
.${P}-tekst { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.${P}-label, .${P}-hint, .${P}-reden { overflow-wrap: break-word; hyphens: manual; }
.${P}-hint, .${P}-reden { font-size: .76rem; color: var(--on-surface-variant); }
.${P}-gevaar .${P}-hint { color: var(--kritiek-tekst); }
.${P}-reden { display: flex; align-items: flex-start; gap: 4px; color: var(--aandacht-tekst); }
.${P}-reden .${P}-ico { width: 13px; height: 13px; margin-top: 2px; color: inherit; }
.${P}-kbd { flex: none; padding: 1px 5px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-low); color: var(--on-surface-variant); font: .7rem var(--mono); white-space: nowrap; }
.${P}-verder { width: 16px; height: 16px; flex: none; }
.${P}-scheid { height: 1px; margin: 4px 6px; background: var(--outline-variant); }
@container imdmenu (max-width: 380px) {
  .${P}-item { flex-wrap: wrap; row-gap: 0; }
  .${P}-item > .${P}-tekst { flex: 1 1 9ch; }
  .${P}-item > .${P}-kbd { flex-basis: auto; margin-left: 28px; }
}
/* niveau 4: het submenu ligt een laag hoger, over het hoofdmenu heen, met een sterkere schaduw */
.${P}-subhouder { position: relative; }
.${P}-sublijst { top: calc(100% - 4px); left: 28px; right: -6px; width: auto; z-index: 6; border-color: var(--outline); box-shadow: var(--n4); }
.${P}-sublijst:not([hidden]) { transform-origin: top left; animation: ${P}-sub .28s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${P}-sub { from { opacity: 0; transform: translate(-10px,8px) scale(.96); } }
@container imdmenu (min-width: 560px) {
  .${P}-sublijst { top: -6px; left: calc(100% - 18px); right: auto; width: 240px; }
}
/* variant B: de rij ligt op niveau 2, de rest onder een sluier */
.${P}-rijen { position: relative; margin: 0; padding: 0; list-style: none; }
.${P}-sluier { position: absolute; inset: 0; z-index: 2; background: rgba(15,42,92,.15); border-radius: 0 0 12px 12px; opacity: 0; transition: opacity .25s; pointer-events: none; }
.${P}-open .${P}-sluier { opacity: 1; }
.${P}-rij { position: relative; display: grid; grid-template-columns: minmax(0,1fr) auto 44px; align-items: center; gap: 6px; min-height: 56px; padding: 6px 4px 6px 8px; border: 1px solid transparent; border-bottom-color: var(--outline-variant); border-radius: 8px; background: transparent; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${P}-rij::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; box-shadow: var(--n2); opacity: 0; transition: opacity .25s; pointer-events: none; }
.${P}-actief { z-index: 3; isolation: isolate; border-color: var(--outline-variant); background: var(--surface-lowest); transform: translateY(-2px); }
.${P}-actief::after { opacity: 1; }
.${P}-rijtekst { min-width: 0; display: flex; flex-direction: column; font-size: .84rem; }
.${P}-rijtekst small { color: var(--on-surface-variant); overflow-wrap: break-word; }
.${P}-nr { font: .84rem var(--mono); white-space: nowrap; }
.${P}-bedrag { font-size: .84rem; font-variant-numeric: tabular-nums; white-space: nowrap; text-align: right; }
.${P}-status { margin: 0; padding: 0 14px; color: var(--primary); font-size: .8rem; font-weight: 600; overflow-wrap: anywhere; }
.${P}-status:not(:empty) { padding: 8px 14px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); border-radius: 0 0 12px 12px; }
@media (prefers-reduced-motion: reduce) {
  .${P}-paneel, .${P}-sublijst { animation: none !important; }
  .${P}-knop, .${P}-knop::after, .${P}-rij, .${P}-rij::after, .${P}-sluier, .${P}-a .${P}-paneel::before { transition: none; }
}
`;

/* Gedrag van beide varianten: gedelegeerde handlers, geen globals. */
function motor(P) {
  const R = "[data-im-dm]";
  const open = new Set();
  const items = (m) => [...m.querySelectorAll(":scope > li > [role=menuitem]")];
  const meld = (root, t) => { const s = root.querySelector("." + P + "-status"); if (s) s.textContent = t; };
  const menuVan = (k) => document.getElementById(k.getAttribute("aria-controls"));
  const isOpen = (root) => root.classList.contains(P + "-open");
  const rijVan = (k) => k.closest("." + P + "-rij");

  function sluitSub(root, focus) {
    const s = root.querySelector("[data-dm-sub][aria-expanded=true]");
    if (!s) return;
    s.setAttribute("aria-expanded", "false");
    menuVan(s).hidden = true;
    root.classList.remove(P + "-subopen");
    if (focus) s.focus({ preventScroll: true });
  }
  function sluit(root, focus) {
    sluitSub(root, false);
    let laatste = null;
    root.querySelectorAll("[data-dm-knop][aria-expanded=true]").forEach((k) => {
      k.setAttribute("aria-expanded", "false");
      menuVan(k).hidden = true;
      const r = rijVan(k); if (r) r.classList.remove(P + "-actief");
      laatste = k;
    });
    root.classList.remove(P + "-open");
    open.delete(root);
    if (focus && laatste) laatste.focus({ preventScroll: true });
  }
  function openKnop(root, k, focus) {
    sluit(root, false);
    const m = menuVan(k);
    m.hidden = false;
    k.setAttribute("aria-expanded", "true");
    const r = rijVan(k); if (r) r.classList.add(P + "-actief");
    root.classList.add(P + "-open");
    open.add(root);
    const l = items(m);
    if (focus === "eerste") l[0].focus({ preventScroll: true });
    else if (focus === "laatste") l[l.length - 1].focus({ preventScroll: true });
  }
  function openSub(root, s, focus) {
    s.setAttribute("aria-expanded", "true");
    menuVan(s).hidden = false;
    root.classList.add(P + "-subopen");
    if (focus) items(menuVan(s))[0].focus({ preventScroll: true });
  }
  function kies(root, b) {
    if (b.getAttribute("aria-disabled") === "true") { meld(root, "Niet beschikbaar: " + b.querySelector("." + P + "-reden").textContent); return; }
    const naam = b.querySelector("." + P + "-label").textContent;
    const gevaar = b.classList.contains(P + "-gevaar");
    sluit(root, true);
    meld(root, gevaar ? "Verwijderen vraagt eerst een bevestiging (voorbeeld; er gebeurt niets)." : "Gekozen: " + naam + " (voorbeeld; er gebeurt niets).");
  }

  document.querySelectorAll(R).forEach((r) => { if (isOpen(r)) open.add(r); });

  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null;
    if (!t || t.closest(".im-herspeel")) return;
    const root = t.closest(R);
    for (const r of [...open]) if (r !== root) sluit(r, false);
    if (!root) return;
    const k = t.closest("[data-dm-knop]");
    if (k) { if (k.getAttribute("aria-expanded") === "true") sluit(root, false); else openKnop(root, k, e.detail === 0 ? "eerste" : ""); return; }
    const s = t.closest("[data-dm-sub]");
    if (s) { if (s.getAttribute("aria-expanded") === "true") sluitSub(root, true); else openSub(root, s, e.detail === 0); return; }
    const b = t.closest("[role=menuitem]");
    if (b) { kies(root, b); return; }
    if (isOpen(root) && !t.closest("[role=menu]")) sluit(root, false);
  });

  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (!t.closest) return;
    const root = t.closest(R);
    if (!root) return;
    if (t.matches("[data-dm-knop]")) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); openKnop(root, t, e.key === "ArrowDown" ? "eerste" : "laatste"); }
      else if (e.key === "Escape" && isOpen(root)) { e.preventDefault(); sluit(root, true); }
      return;
    }
    const b = t.closest("[role=menuitem]");
    if (!b) return;
    const m = b.closest("[role=menu]"), l = items(m), i = l.indexOf(b);
    const inSub = m.classList.contains(P + "-sublijst");
    if (e.key === "ArrowDown") { e.preventDefault(); l[(i + 1) % l.length].focus({ preventScroll: true }); }
    else if (e.key === "ArrowUp") { e.preventDefault(); l[(i - 1 + l.length) % l.length].focus({ preventScroll: true }); }
    else if (e.key === "Home") { e.preventDefault(); l[0].focus({ preventScroll: true }); }
    else if (e.key === "End") { e.preventDefault(); l[l.length - 1].focus({ preventScroll: true }); }
    else if (e.key === "ArrowRight" && b.hasAttribute("data-dm-sub")) { e.preventDefault(); openSub(root, b, true); }
    else if (e.key === "ArrowLeft" && inSub) { e.preventDefault(); sluitSub(root, true); }
    else if (e.key === "Escape") { e.preventDefault(); if (inSub) sluitSub(root, true); else sluit(root, true); }
    else if (e.key === "Tab") sluit(root, false);
  });

  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(R).forEach((root) => {
      const start = root.querySelector("[data-dm-knop][data-start]");
      sluit(root, false);
      meld(root, "");
      void root.offsetWidth;
      if (start) {
        openKnop(root, start, "");
        const s = root.querySelector("[data-dm-sub]");
        if (s) openSub(root, s, false);
      }
    });
  });
}

export const js = `(${motor.toString()})(${JSON.stringify(P)});`;

export const varianten = [
  diepte(
    "Zwevend paneel met hoger submenu",
    A,
    "Het menu zweeft op niveau 3 en schaalt uit de hoek van de knop (260 ms). Het submenu Exporteren als ligt een laag hoger (niveau 4, sterkere schaduw, donkerder rand) over het hoofdmenu; dat zakt weg onder een lichte sluier. De knop tilt bij aanwijzen en focus. Klik op een item, Esc of de knop om te bedienen.",
  ),
  diepte(
    "Rijmenu: rij omhoog, rest onder sluier",
    B,
    "De factuurrij waarvan het menu openstaat komt een stap omhoog (niveau 2) en het menu zweeft erboven op niveau 3, terwijl de overige rijen onder een lichte sluier liggen. Zo blijft zichtbaar bij welke factuur de acties horen. Kies een andere drie-puntjesknop om de rij te wisselen; Esc of een tik ernaast sluit.",
  ),
];
