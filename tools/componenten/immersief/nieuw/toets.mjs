// Sectie Toetsaanduiding (kandidaat-component; nog niet in packages/ui).
// Ontwerpverkenning (CLAUDE.md §2.1): de weergave van een sneltoets of toetscombinatie met voorleestekst die de toetsen
// voluit noemt. Alle voorbeelden zijn verzonnen; er wordt niets uitgevoerd of geboekt.
import { variant, staat } from "../runtime.mjs";

const N = "nw-toets-";
const X = "im-x-toets-";

let teller = 0;
const uid = (p) => `${N}${p}${++teller}`;
const xid = (p) => `${X}${p}${++teller}`;

const SPRAAK = { Ctrl: "Control", Shift: "Shift", Alt: "Alt", Esc: "Escape", Enter: "Enter", Spatie: "Spatiebalk", Tab: "Tab", "?": "vraagteken", "⌘": "Command", "⌥": "Option", "⇧": "Shift" };
const spr = (toetsen) => toetsen.map((t) => SPRAAK[t] || t).join(" plus ");

/** Eén toetsdop. */
const dop = (t, extra = "") => `<kbd class="${N}k${extra ? " " + extra : ""}">${t}</kbd>`;

/**
 * De toetsaanduiding zoals `Toets` zou renderen: de zichtbare doppen zijn voor het scherm (aria-hidden), de
 * voorleestekst noemt de toetsen voluit. `weg` verbergt de aanduiding op aanraakschermen (pointer: coarse).
 */
const toets = (toetsen, o = {}) => {
  const { spraak = spr(toetsen), weg = false, extra = "", klasse = "" } = o;
  return `<span class="${N}g${weg ? " " + N + "weg" : ""}${klasse ? " " + klasse : ""}"${extra}><span class="${N}v" aria-hidden="true">${toetsen
    .map((t, i) => (i ? `<span class="${N}p">+</span>` : "") + dop(t))
    .join("")}</span><span class="${N}sr">${spraak}</span></span>`;
};

const rij = (label, toetsen, o = {}) => `<div class="${N}rij"><dt>${label}</dt><dd>${toets(toetsen, o)}</dd></div>`;

export const css = `
.${N}k { display: inline-block; min-width: 1.7em; padding: 1px 6px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-lowest); box-shadow: 0 1px 0 var(--outline-variant); color: var(--on-surface); font-family: var(--mono); font-size: .8125rem; font-weight: 500; line-height: 1.5; text-align: center; white-space: nowrap; }
.${N}g { display: inline-flex; align-items: center; vertical-align: baseline; white-space: nowrap; }
.${N}v { display: inline-flex; align-items: center; gap: 4px; }
.${N}p { color: var(--on-surface-variant); font-size: .75rem; }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
@media (pointer: coarse) { .${N}weg { display: none; } }
.${N}sim .${N}weg { display: inline-flex; }
.${N}aanraak .${N}weg { display: none; }

.${N}dl { display: grid; margin: 0; min-width: 0; }
.${N}rij { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 12px; min-height: 44px; padding: 6px 2px; border-bottom: 1px solid var(--outline-variant); }
.${N}rij:last-child { border-bottom: 0; }
.${N}rij dt { min-width: 0; overflow-wrap: break-word; hyphens: auto; }
.${N}rij dd { margin: 0; flex: none; }

.${N}menu { margin: 0; padding: 4px; list-style: none; max-width: 340px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${N}item { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; min-height: 44px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; }
.${N}item:hover { background: var(--surface-low); }
.${N}item:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.${N}item .${N}k { color: var(--on-surface-variant); }
.${N}scheid { margin-top: 4px; padding-top: 4px; border-top: 1px solid var(--outline-variant); }

.${N}tekst { margin: 0; line-height: 1.9; overflow-wrap: break-word; hyphens: auto; }
.${N}tekst code { padding: 1px 6px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-low); }
.${N}vergelijk { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 8px; margin-top: 12px; }
.${N}vergelijk > div { min-width: 0; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${N}vergelijk small { display: block; margin-bottom: 6px; color: var(--on-surface-variant); font-size: .75rem; }

.${N}paar { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(230px, 100%), 1fr)); gap: 12px; align-items: start; }
.${N}kader { min-width: 0; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}kader h4 { margin: 0 0 8px; font-size: .75rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--on-surface-variant); }
.${N}tel { max-width: 270px; margin-inline: auto; padding: 10px; border: 1px solid var(--outline); border-radius: 20px; background: var(--surface-low); }
.${N}tel .btn { width: 100%; }
.${N}hint { margin: 8px 0 0; font-size: .75rem; color: var(--on-surface-variant); }
.${N}zoek { width: 100%; }

/* ===== Variant 1: Toetsaanslag ===== */
.${X}rij1 { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.${X}cap { box-shadow: 0 2px 0 var(--outline-variant); transition: transform .14s cubic-bezier(.2,.8,.2,1), box-shadow .14s, background-color .2s, border-color .2s, color .2s; }
.${X}cap.${X}aan { transform: translateY(2px); box-shadow: 0 0 0 var(--outline-variant); background: var(--info-vlak); border-color: var(--primary); color: var(--primary); }

/* ===== Variant 2: Typ mee ===== */
.${X}vak { display: grid; gap: 10px; min-width: 0; width: 100%; padding: 12px; border: 1px dashed var(--outline); border-radius: 8px; }
.${X}vak:focus-visible, .${X}vak:focus-within { border-style: solid; border-color: var(--secondary); }
.${X}vak:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}toetsen { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.${X}t { min-width: 64px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); box-shadow: 0 2px 0 var(--outline-variant); color: var(--on-surface); font-family: var(--mono); font-size: .9rem; cursor: pointer; transition: transform .14s, box-shadow .14s, background-color .2s, border-color .2s; }
.${X}t[aria-pressed="true"] { transform: translateY(2px); box-shadow: none; background: var(--info-vlak); border-color: var(--primary); color: var(--primary); font-weight: 700; }
.${X}t:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}st { min-height: 3em; margin: 0; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 6px; font-size: .84rem; color: var(--on-surface-variant); transition: background-color .3s, border-color .3s, color .3s; }
.${X}st[data-klaar="ja"] { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }

/* ===== Variant 3: Windows of Mac ===== */
.${X}seg { display: inline-flex; max-width: 100%; border: 1px solid var(--outline); border-radius: 8px; overflow: hidden; }
.${X}seg button { min-height: 44px; min-width: 44px; padding: 0 16px; border: 0; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; transition: background-color .2s, color .2s; }
.${X}seg button + button { border-left: 1px solid var(--outline); }
.${X}seg button[aria-pressed="true"] { background: var(--info-vlak); box-shadow: inset 0 -3px 0 var(--primary); }
.${X}seg button:focus-visible { outline: 2px solid var(--secondary); outline-offset: -3px; }
.${X}os { width: 100%; margin-top: 8px; }
.${X}os .${N}k { transition: opacity .2s; }

/* ===== Variant 4: Toetsenreeks ===== */
.${X}reeks { display: grid; gap: 10px; width: 100%; min-width: 0; }
.${X}baan { height: 4px; border-radius: 2px; background: var(--surface-container); overflow: hidden; }
.${X}vul { height: 100%; background: var(--secondary); transform-origin: left; transform: scaleX(var(--p, 0)); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${X}stappen { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
.${X}stappen li { display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 4px 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface-variant); transition: background-color .3s, border-color .3s, color .3s; }
.${X}stappen li[aria-current="step"] { background: var(--info-vlak); border-color: var(--primary); color: var(--on-surface); }
.${X}stappen li[data-klaar="ja"] { background: var(--succes-vlak); border-color: var(--succes-rand); color: var(--succes-tekst); }
.${X}stappen li::after { content: ""; margin-left: auto; }
.${X}stappen li[data-klaar="ja"]::after { content: "\\2713"; font-weight: 700; }
.${X}volgende { justify-self: start; }

/* ===== Variant 5: Actieve regel in een lijst ===== */
.${X}lijst { margin: 0; padding: 4px; list-style: none; width: 100%; max-width: 360px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${X}lijst:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}opt { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2px 12px; min-height: 44px; padding: 4px 10px; min-width: 0; border-radius: 6px; box-shadow: inset 3px 0 0 transparent; cursor: pointer; transition: background-color .2s, box-shadow .2s; }
.${X}opt:hover { background: var(--surface-low); }
.${X}opt[aria-selected="true"] { background: var(--info-vlak); box-shadow: inset 3px 0 0 var(--primary); font-weight: 600; }
.${X}opt .${N}k { transition: border-color .2s, color .2s, box-shadow .2s; }
.${X}opt[aria-selected="true"] .${N}k { border-color: var(--primary); color: var(--primary); box-shadow: 0 1px 0 var(--primary); }
.${X}gekozen { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); min-height: 1.4em; }

/* ===== Variant 6: Spiekbriefje met filter ===== */
.${X}brief { width: 100%; min-width: 0; display: grid; gap: 8px; }
.${X}brief .${N}dl { border: 1px solid var(--outline-variant); border-radius: 8px; padding: 0 10px; background: var(--surface-lowest); }
.${X}brief [hidden] { display: none; }
.${X}leeg { margin: 0; padding: 12px; border: 1px dashed var(--outline-variant); border-radius: 8px; font-size: .84rem; color: var(--on-surface-variant); }
.${X}tel { margin: 0; font-size: .75rem; color: var(--on-surface-variant); }

/* ===== Variant 7: Tip met eenmalige glans ===== */
.${X}tipwrap { width: 100%; min-width: 0; display: grid; gap: 8px; justify-items: start; }
.${X}kaart { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; width: 100%; padding: 8px 8px 8px 12px; border: 1px solid var(--info-rand); border-radius: 10px; background: var(--info-vlak); color: var(--info-tekst); }
.${X}kaart[hidden] { display: none; }
.${X}label { padding: 1px 8px; border-radius: 999px; background: var(--surface-lowest); border: 1px solid var(--info-rand); font-size: .72rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
.${X}zin { flex: 1 1 160px; min-width: 0; margin: 0; color: var(--on-surface); overflow-wrap: break-word; hyphens: auto; }
.${X}glans .${N}k { position: relative; overflow: hidden; }
.${X}glans .${N}k::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, color-mix(in srgb, var(--surface-lowest) 90%, transparent) 50%, transparent 70%); transform: translateX(-130%); animation: ${X}veeg 1.1s .5s cubic-bezier(.2,.8,.2,1) 1 both; pointer-events: none; }
@keyframes ${X}veeg { from { transform: translateX(-130%); } to { transform: translateX(130%); } }
.${X}sluit, .${X}terug { min-width: 44px; }
.${X}terug[hidden] { display: none; }

/* ===== Variant 8: Op het toetsenbord ===== */
.${X}wrap { width: 100%; min-width: 0; display: grid; gap: 10px; }
.${X}bord { display: grid; gap: 4px; max-width: 380px; padding: 8px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); }
.${X}bordrij { display: grid; gap: 4px; }
.${X}bordrij.${X}r1 { grid-template-columns: 1.3fr repeat(5, minmax(0, 1fr)) 1.7fr; }
.${X}bordrij.${X}r2 { grid-template-columns: 1.3fr 1fr 3fr 1.3fr; }
.${X}kn { display: grid; place-items: center; min-width: 0; min-height: 34px; border: 1px solid var(--outline-variant); border-radius: 5px; background: var(--surface-lowest); color: var(--on-surface-variant); font-family: var(--mono); font-size: .72rem; transition: transform .25s cubic-bezier(.2,.8,.2,1), background-color .25s, border-color .25s, color .25s, box-shadow .25s; }
.${X}kn.${X}aan { transform: translateY(-2px); background: var(--info-vlak); border-color: var(--primary); color: var(--primary); font-weight: 700; box-shadow: 0 2px 0 var(--info-rand); }
.${X}kies { display: flex; flex-wrap: wrap; gap: 6px; }
.${X}kies button { min-height: 44px; min-width: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .84rem; font-weight: 600; cursor: pointer; transition: background-color .2s, border-color .2s; }
.${X}kies button[aria-pressed="true"] { background: var(--info-vlak); border-color: var(--primary); box-shadow: inset 0 -3px 0 var(--primary); }
.${X}kies button:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}wrap .${X}uitleg { margin: 0; font-size: .84rem; color: var(--on-surface-variant); min-height: 1.4em; }

@media (max-width: 420px) { .${X}kn { font-size: .66rem; } }
@media (prefers-reduced-motion: reduce) {
  .${X}cap, .${X}t, .${X}vul, .${X}kn, .${X}opt { transition: none; }
  .${X}glans .${N}k::after { animation: none; display: none; }
}
`;

export const js = `(() => {
  const NW = "${N}";
  const XX = "${X}";
  const fig = (el) => el.closest("figure");

  // Variant 1: toetsaanslag, de doppen worden na elkaar ingedrukt.
  const druk = (f) => {
    f.querySelectorAll("[data-x-toets-cap]").forEach((k, i) => {
      setTimeout(() => {
        k.classList.add(XX + "aan");
        setTimeout(() => k.classList.remove(XX + "aan"), 380);
      }, i * 200);
    });
  };

  // Variant 2: typ mee; fysieke toetsen en tikken werken op dezelfde knoppen.
  const typStatus = (f) => {
    const aan = f.querySelectorAll("[data-x-toets-t][aria-pressed='true']").length;
    const st = f.querySelector("[data-x-toets-st]");
    if (!st) return;
    const klaar = aan === 2;
    st.dataset.klaar = klaar ? "ja" : "nee";
    st.textContent = klaar
      ? "Gelukt: Control plus K. In het product zou nu het commandopalet openen; hier gebeurt niets."
      : "Houd Ctrl ingedrukt en druk op K, of tik beide toetsen.";
  };
  const typZet = (f, naam, aan) => {
    const b = f.querySelector("[data-x-toets-t='" + naam + "']");
    if (b) b.setAttribute("aria-pressed", String(aan));
    typStatus(f);
  };
  const typToets = (e, aan) => {
    const vak = e.target instanceof Element ? e.target.closest("[data-x-toets-typ]") : null;
    if (!vak) return;
    const f = fig(vak);
    if (!f) return;
    if (e.key === "Control" || e.key === "Meta") typZet(f, "ctrl", aan);
    else if ((e.key || "").toLowerCase() === "k" && (e.ctrlKey || e.metaKey || !aan)) {
      typZet(f, "k", aan);
      if (aan && (e.ctrlKey || e.metaKey)) e.preventDefault();
    }
  };
  document.addEventListener("keydown", (e) => typToets(e, true));
  document.addEventListener("keyup", (e) => typToets(e, false));

  // Variant 3: Windows of Mac.
  const zetOs = (f, os) => {
    f.querySelectorAll("[data-x-toets-os]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.xToetsOs === os)));
    f.querySelectorAll("[data-w]").forEach((el) => { el.textContent = os === "mac" ? el.dataset.m : el.dataset.w; });
  };

  // Variant 4: toetsenreeks.
  const reeksZet = (f, stap) => {
    const items = f.querySelectorAll("[data-x-toets-stap-i]");
    const n = items.length;
    items.forEach((li, i) => {
      if (i === stap) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      li.dataset.klaar = i < stap ? "ja" : "nee";
    });
    f.querySelector("[data-x-toets-vul]").style.setProperty("--p", String(stap / n));
    f.dataset.stap = String(stap);
    const knop = f.querySelector("[data-x-toets-volgende]");
    const st = f.querySelector("[data-x-toets-reeksstatus]");
    if (stap >= n) { knop.textContent = "Opnieuw beginnen"; st.textContent = "Reeks voltooid. In het product zou nu de gekozen pagina openen; hier gebeurt niets."; }
    else { knop.textContent = "Volgende toets indrukken"; st.textContent = "Stap " + (stap + 1) + " van " + n + ": " + items[stap].dataset.uitleg; }
  };

  // Variant 5: keuzelijst met pijltjestoetsen.
  const kies = (lijst, i) => {
    const opts = Array.from(lijst.querySelectorAll("[role='option']"));
    if (!opts.length) return;
    const nieuw = Math.max(0, Math.min(opts.length - 1, i));
    opts.forEach((o, j) => o.setAttribute("aria-selected", String(j === nieuw)));
    lijst.setAttribute("aria-activedescendant", opts[nieuw].id);
    const f = fig(lijst);
    const g = f && f.querySelector("[data-x-toets-gekozen]");
    if (g) g.textContent = "Gekozen: \u201C" + opts[nieuw].dataset.naam + "\u201D. Voorbeeld; er wordt niets uitgevoerd.";
  };

  // Variant 6: filter.
  const filter = (veld) => {
    const f = fig(veld);
    if (!f) return;
    const q = veld.value.trim().toLowerCase();
    let zichtbaar = 0;
    f.querySelectorAll("[data-x-toets-rij]").forEach((r) => {
      const toon = !q || r.dataset.zoek.indexOf(q) !== -1;
      r.hidden = !toon;
      if (toon) zichtbaar++;
    });
    const leeg = f.querySelector("[data-x-toets-leeg]");
    if (leeg) leeg.hidden = zichtbaar !== 0;
    const t = f.querySelector("[data-x-toets-aantal]");
    if (t) t.textContent = zichtbaar + (zichtbaar === 1 ? " sneltoets" : " sneltoetsen") + " getoond";
  };

  // Variant 8: toetsenbord.
  const bord = (knop) => {
    const f = fig(knop);
    f.querySelectorAll("[data-x-toets-kies]").forEach((b) => b.setAttribute("aria-pressed", String(b === knop)));
    const aan = knop.dataset.toetsen.split(",");
    f.querySelectorAll("[data-t]").forEach((k) => k.classList.toggle(XX + "aan", aan.indexOf(k.dataset.t) !== -1));
    f.querySelector("[data-x-toets-uitleg]").textContent = knop.dataset.uitleg;
  };

  document.addEventListener("click", (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    let el;
    if ((el = t.closest("[data-x-toets-druk]"))) { druk(fig(el)); return; }
    if ((el = t.closest("[data-x-toets-t]"))) {
      const f = fig(el);
      el.setAttribute("aria-pressed", String(el.getAttribute("aria-pressed") !== "true"));
      typStatus(f);
      return;
    }
    if ((el = t.closest("[data-x-toets-os]"))) { zetOs(fig(el), el.dataset.xToetsOs); return; }
    if ((el = t.closest("[data-x-toets-volgende]"))) {
      const f = fig(el);
      const n = f.querySelectorAll("[data-x-toets-stap-i]").length;
      const nu = Number(f.dataset.stap || 0);
      reeksZet(f, nu >= n ? 0 : nu + 1);
      return;
    }
    if ((el = t.closest("[role='option'][data-x-toets-opt]"))) {
      const lijst = el.closest("[role='listbox']");
      kies(lijst, Array.from(lijst.querySelectorAll("[role='option']")).indexOf(el));
      lijst.focus({ preventScroll: true });
      return;
    }
    if ((el = t.closest("[data-x-toets-sluit]"))) {
      const f = fig(el);
      f.querySelector("[data-x-toets-kaart]").hidden = true;
      const terug = f.querySelector("[data-x-toets-terug]");
      terug.hidden = false;
      terug.focus({ preventScroll: true });
      return;
    }
    if ((el = t.closest("[data-x-toets-terug]"))) {
      const f = fig(el);
      f.querySelector("[data-x-toets-kaart]").hidden = false;
      el.hidden = true;
      const sluit = f.querySelector("[data-x-toets-sluit]");
      if (sluit) sluit.focus({ preventScroll: true });
      return;
    }
    if ((el = t.closest("[data-x-toets-kies]"))) { bord(el); }
  });

  document.addEventListener("keydown", (e) => {
    const lijst = e.target instanceof Element ? e.target.closest("[data-x-toets-lijst]") : null;
    if (!lijst) return;
    const opts = Array.from(lijst.querySelectorAll("[role='option']"));
    const nu = opts.findIndex((o) => o.getAttribute("aria-selected") === "true");
    if (e.key === "ArrowDown") { e.preventDefault(); kies(lijst, nu + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); kies(lijst, nu - 1); }
    else if (e.key === "Home") { e.preventDefault(); kies(lijst, 0); }
    else if (e.key === "End") { e.preventDefault(); kies(lijst, opts.length - 1); }
  });

  document.addEventListener("input", (e) => {
    const veld = e.target instanceof Element ? e.target.closest("[data-x-toets-filter]") : null;
    if (veld) filter(veld);
  });

  // Opnieuw afspelen: elke variant keert terug naar zijn beginstand.
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target instanceof Element ? e.target.closest("figure") : null;
    if (!f) return;
    if (f.querySelector("[data-x-toets-cap]")) druk(f);
    if (f.querySelector("[data-x-toets-stap-i]")) reeksZet(f, 0);
    f.querySelectorAll("[data-x-toets-t]").forEach((b) => b.setAttribute("aria-pressed", "false"));
    if (f.querySelector("[data-x-toets-st]")) typStatus(f);
  });
})();`;

/* ---------- Toestanden ---------- */

const s1 = () => `<dl class="${N}dl">
  ${rij("Dialoog sluiten", ["Esc"])}
  ${rij("Keuze bevestigen", ["Enter"])}
  ${rij("Sneltoetshulp openen", ["?"])}
  ${rij("Vinkje wisselen", ["Spatie"])}
</dl>`;

const s2 = () => `<dl class="${N}dl">
  ${rij("Commandopalet openen", ["Ctrl", "K"])}
  ${rij("Bewaren als", ["Ctrl", "Shift", "S"])}
  ${rij("E-factuur (UBL) inlezen", ["Alt", "U"])}
</dl>`;

const s3 = () => `<ul class="${N}menu" aria-label="Voorbeeld van een menu">
  <li><button type="button" class="${N}item"><span>Bewaren</span>${toets(["Ctrl", "S"])}</button></li>
  <li><button type="button" class="${N}item"><span>Bewaren als…</span>${toets(["Ctrl", "Shift", "S"])}</button></li>
  <li><button type="button" class="${N}item"><span>Openen…</span>${toets(["Ctrl", "O"])}</button></li>
  <li class="${N}scheid"><button type="button" class="${N}item"><span>Afdrukken</span></button></li>
</ul>`;

const s4 = () => `<p class="${N}tekst" lang="nl">Open het commandopalet met ${toets(["Ctrl", "K"])}, typ een paar letters van het scherm dat u zoekt en kies met ${toets(["Enter"])}. Wilt u terug, druk dan op ${toets(["Esc"])}.</p>
<div class="${N}vergelijk">
  <div><small>Toets: wat u indrukt</small>${toets(["Ctrl", "K"])}</div>
  <div><small>Code: wat u typt of kopieert</small><code>camt053.xml</code></div>
</div>`;

const s5 = () => `<div class="${N}paar">
  <div class="${N}kader ${N}sim"><h4>Computer met toetsenbord</h4><button type="button" class="btn btn-secondary">Zoeken ${toets(["Ctrl", "K"], { weg: true })}</button><p class="${N}hint">De aanduiding is te zien.</p></div>
  <div class="${N}kader"><h4>Telefoon of tablet</h4><div class="${N}tel ${N}aanraak"><button type="button" class="btn btn-secondary">Zoeken ${toets(["Ctrl", "K"], { weg: true })}</button></div><p class="${N}hint">Bij <code>pointer: coarse</code> valt de aanduiding weg; de knop houdt zijn eigen naam.</p></div>
</div>`;

/* ---------- Varianten ---------- */

const v1 = () => `<div class="${X}rij1">${toets(["Ctrl", "K"]).replaceAll(`class="${N}k"`, `class="${N}k ${X}cap" data-x-toets-cap`)}<button type="button" class="btn btn-secondary" data-x-toets-druk aria-label="Probeer: toetsaanslag Control plus K afspelen">Probeer</button></div>`;

const v2 = () => {
  const l = xid("l");
  return `<div class="${X}vak" tabindex="0" role="group" aria-label="Typ Control plus K op uw toetsenbord" data-x-toets-typ>
  <div class="${X}toetsen"><button type="button" class="${X}t" aria-pressed="false" data-x-toets-t="ctrl" aria-label="Ctrl (Control)">Ctrl</button><span class="${N}p" aria-hidden="true">+</span><button type="button" class="${X}t" aria-pressed="false" data-x-toets-t="k" aria-label="K">K</button></div>
  <p class="${X}st" id="${l}" role="status" data-x-toets-st data-klaar="nee">Houd Ctrl ingedrukt en druk op K, of tik beide toetsen.</p>
</div>`;
};

const osRij = (label, delen) => {
  // delen: [[windows, mac], ...]
  const zicht = delen.map((d, i) => (i ? `<span class="${N}p">+</span>` : "") + `<kbd class="${N}k" data-w="${d[0]}" data-m="${d[1]}">${d[0]}</kbd>`).join("");
  const w = delen.map((d) => SPRAAK[d[0]] || d[0]).join(" plus ");
  const m = delen.map((d) => SPRAAK[d[1]] || d[1]).join(" plus ");
  return `<div class="${N}rij"><dt>${label}</dt><dd><span class="${N}g"><span class="${N}v" aria-hidden="true">${zicht}</span><span class="${N}sr" data-w="${w}" data-m="${m}">${w}</span></span></dd></div>`;
};
const v3 = () => `<div style="width:100%;min-width:0">
  <div class="${X}seg" role="group" aria-label="Besturingssysteem"><button type="button" aria-pressed="true" data-x-toets-os="win">Windows</button><button type="button" aria-pressed="false" data-x-toets-os="mac">Mac</button></div>
  <dl class="${N}dl ${X}os">
    ${osRij("Bewaren", [["Ctrl", "⌘"], ["S", "S"]])}
    ${osRij("Bewaren als", [["Ctrl", "⌘"], ["Shift", "⇧"], ["S", "S"]])}
    ${osRij("Commandopalet", [["Ctrl", "⌘"], ["K", "K"]])}
  </dl>
</div>`;

const v4 = () => `<div class="${X}reeks" data-x-toets-reeks>
  <div class="${X}baan" aria-hidden="true"><div class="${X}vul" data-x-toets-vul style="--p:0"></div></div>
  <ol class="${X}stappen" aria-label="Voorbeeld van een toetsenreeks: G en daarna I">
    <li data-x-toets-stap-i data-klaar="nee" aria-current="step" data-uitleg="druk op G">${toets(["G"])}<span>druk op G</span></li>
    <li data-x-toets-stap-i data-klaar="nee" data-uitleg="druk daarna op I">${toets(["I"])}<span>daarna op I</span></li>
  </ol>
  <button type="button" class="btn btn-secondary ${X}volgende" data-x-toets-volgende>Volgende toets indrukken</button>
  <p class="${N}hint" role="status" data-x-toets-reeksstatus style="margin:0">Stap 1 van 2: druk op G</p>
</div>`;

const v5 = () => {
  const items = [
    ["Bewaren", ["Ctrl", "S"]],
    ["Bewaren als…", ["Ctrl", "Shift", "S"]],
    ["Openen…", ["Ctrl", "O"]],
  ];
  const ids = items.map(() => xid("o"));
  const l = xid("l");
  return `<div style="width:100%;min-width:0">
  <ul class="${X}lijst" role="listbox" tabindex="0" aria-label="Opdrachten met sneltoets" aria-activedescendant="${ids[0]}" data-x-toets-lijst>
    ${items.map((it, i) => `<li class="${X}opt" role="option" id="${ids[i]}" data-x-toets-opt data-naam="${it[0]}" aria-selected="${i === 0}"><span>${it[0]}</span>${toets(it[1])}</li>`).join("")}
  </ul>
  <p class="${X}gekozen" id="${l}" role="status" data-x-toets-gekozen>Gekozen: “Bewaren”. Voorbeeld; er wordt niets uitgevoerd.</p>
</div>`;
};

const v6 = () => {
  const id = xid("f");
  const rijen = [
    ["Commandopalet openen", ["Ctrl", "K"]],
    ["Bewaren", ["Ctrl", "S"]],
    ["Bewaren als", ["Ctrl", "Shift", "S"]],
    ["Openen", ["Ctrl", "O"]],
    ["E-factuur (UBL) inlezen", ["Alt", "U"]],
    ["Sneltoetshulp openen", ["?"]],
  ];
  return `<div class="${X}brief">
  <label for="${id}" class="${N}hint" style="margin:0">Filter sneltoetsen</label>
  <input id="${id}" class="input ${N}zoek" type="search" autocomplete="off" placeholder="Bijvoorbeeld bewaren" data-x-toets-filter>
  <dl class="${N}dl">${rijen.map((r) => `<div class="${N}rij" data-x-toets-rij data-zoek="${(r[0] + " " + r[1].join(" ")).toLowerCase()}"><dt>${r[0]}</dt><dd>${toets(r[1])}</dd></div>`).join("")}</dl>
  <p class="${X}leeg" data-x-toets-leeg hidden>Geen sneltoets gevonden. Wis het filter om alles te zien.</p>
  <p class="${X}tel" role="status" data-x-toets-aantal>6 sneltoetsen getoond</p>
</div>`;
};

const v7 = () => `<div class="${X}tipwrap">
  <div class="${X}kaart ${X}glans" role="group" aria-label="Tip" data-x-toets-kaart>
    <span class="${X}label">Tip</span>
    <p class="${X}zin">Zoek sneller met ${toets(["Ctrl", "K"])}</p>
    <button type="button" class="btn btn-secondary ${X}sluit" data-x-toets-sluit aria-label="Verberg tip">Verberg</button>
  </div>
  <button type="button" class="btn btn-secondary ${X}terug" data-x-toets-terug hidden>Tip weer tonen</button>
</div>`;

const v8 = () => {
  const r1 = ["Esc", "Q", "S", "K", "O", "U", "Enter"];
  const r2 = ["Ctrl", "Alt", "Spatie", "Shift"];
  const keuze = [
    ["Ctrl + K", "ctrl,k", "Control plus K: het commandopalet."],
    ["Ctrl + S", "ctrl,s", "Control plus S: bewaren."],
    ["Alt + U", "alt,u", "Alt plus U: een e-factuur (UBL) inlezen."],
    ["Esc", "esc", "Escape: sluiten."],
  ];
  const sleutel = (t) => t.toLowerCase();
  return `<div class="${X}wrap">
  <div class="${X}bord" aria-hidden="true">
    <div class="${X}bordrij ${X}r1">${r1.map((t) => `<span class="${X}kn${t === "K" || t === "Ctrl" ? " " + X + "aan" : ""}" data-t="${sleutel(t)}">${t}</span>`).join("")}</div>
    <div class="${X}bordrij ${X}r2">${r2.map((t) => `<span class="${X}kn${t === "Ctrl" ? " " + X + "aan" : ""}" data-t="${sleutel(t)}">${t}</span>`).join("")}</div>
  </div>
  <div class="${X}kies" role="group" aria-label="Kies een sneltoets">${keuze.map((k, i) => `<button type="button" aria-pressed="${i === 0}" data-x-toets-kies data-toetsen="${k[1]}" data-uitleg="${k[2]}">${k[0]}</button>`).join("")}</div>
  <p class="${X}uitleg" role="status" data-x-toets-uitleg>${keuze[0][2]}</p>
</div>`;
};

export const sectie = {
  titel: "Toetsaanduiding",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Kbd.tsx",
  exports: ["Kbd"],
  doel: "Toont een sneltoets of toetscombinatie als toetsdop. Deze kandidaat is gedekt door het bestaande component `Kbd` (KBD-1, 30-11-2026; een semantisch `<kbd>` met `grootte` sm of md en `variant` toets of tekst), dat al wordt gebruikt in het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand; er komt geen tweede component `Toets`. `Zoekveld` bouwt nog een eigen `<kbd>` met een dikkere onderrand dat op een aanraakscherm wegvalt; dat en de voorleestekst die de toetsen voluit noemt (toestanden hieronder) zijn het vervolgontwerp voor `Kbd`.",
  props: [
    ["children","ReactNode","De toets of combinatie, bijvoorbeeld `Ctrl K`."],
    ["grootte","\"sm\" | \"md\"","`sm` (standaard) in een regel of knop; `md` in een overzicht van sneltoetsen."],
    ["variant","\"toets\" | \"tekst\"","`toets` (standaard) met rand en vlak; `tekst` alleen de letter, voor een menuregel."],
    ["aria-hidden","boolean","Voor een decoratieve herhaling van een sneltoets die al elders wordt voorgelezen."],
  ],
  staten: [
    staat("Eén toets", s1(), "Eén toetsdop per sneltoets: een rand van 1 px met een dun voetlijntje, in het lettertype van codetekst. De doppen zijn voor het oog; een verborgen tekst noemt de toets voluit (*Escape*, *Spatiebalk*)."),
    staat("Combinatie Ctrl + K", s2(), "Een combinatie is één aanduiding: de doppen staan naast elkaar met een plusteken ertussen. De voorleestekst leest *Control plus K* in één keer voor, niet drie losse tekens."),
    staat("In een menuregel", s3(), "In een menuregel staat de aanduiding rechts, in een gedempte kleur. De regel blijft 44 px hoog en de naam van de opdracht staat links. Menu- en regelgedrag horen bij het component Menu."),
    staat("In lopende tekst", s4(), "In een zin staat de aanduiding op de regel zelf. Het verschil met *codetekst*: een toets is wat de gebruiker indrukt, code is wat hij typt of kopieert."),
    staat("Op een aanraakscherm verborgen", s5(), "Een telefoon of tablet heeft geen toetsenbord. Bij `pointer: coarse` valt de aanduiding volledig weg (ook voor hulpsoftware); de knop behoudt zijn eigen zichtbare naam. De linker kolom toont de aanduiding altijd, de rechter toont de telefoonvorm."),
  ],
  verbeterpunten: [
    "Eén component in plaats van 3 losse `<kbd>`-elementen met eigen klassen: dezelfde dop, hetzelfde lettertype en dezelfde afstand tussen toetsen overal in het product.",
    "Voorleestekst die de toetsen voluit noemt (nu staat de toets in BestandMenu als platte tekst zonder voorleesafspraak en is hij in InkoopPagina aria-hidden), en het plusteken telt niet als losse toets.",
    "Eén regel voor aanraakschermen: de aanduiding valt weg bij `pointer: coarse` in plaats van per scherm een eigen oplossing te kiezen.",
  ],
};

export const varianten = [
  variant("Toetsaanslag", v1(), "*Probeer* drukt de doppen na elkaar in en laat ze weer los. Het effect speelt alleen op een klik of via *Opnieuw afspelen*; in rust staat alles stil."),
  variant("Typ mee", v2(), "Focus het kader en druk op Ctrl en K, of tik de twee toetsen. Beide toetsen samen geven *Gelukt*. Er wordt niets uitgevoerd; het is alleen een oefening."),
  variant("Windows of Mac", v3(), "Een schakelaar wisselt de toetsnamen (Ctrl of ⌘, Shift of ⇧). Ook de voorleestekst wisselt mee (*Control* of *Command*)."),
  variant("Toetsenreeks", v4(), "Sommige sneltoetsen zijn een reeks: eerst de ene toets, dan de andere. De stappen tonen waar u bent en een balk groeit mee. Een voorbeeld; geen echte sneltoets van het product."),
  variant("Actieve regel in een lijst", v5(), "Met de pijltjestoetsen of een tik kiest u een regel. De regel krijgt een balk, de dop kleurt mee en de gekozen opdracht wordt voorgelezen."),
  variant("Spiekbriefje met filter", v6(), "Een overzicht met een filter. Wat niet past verdwijnt echt uit de lijst; het aantal getoonde sneltoetsen wordt voorgelezen."),
  variant("Tip met eenmalige glans", v7(), "Een tip toont de aanduiding met één zachte glans bij verschijnen. *Verberg* sluit de tip en *Tip weer tonen* brengt hem terug."),
  variant("Op het toetsenbord", v8(), "Een klein toetsenbord laat zien waar de toetsen liggen. Kies een sneltoets en de bijbehorende toetsen komen omhoog; de uitleg eronder wordt voorgelezen."),
];
