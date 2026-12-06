// Aanvullende immersieve varianten van Zoekkeuze (combobox met lijst). Klassen: .im-x-zoekkeuze-
import { variant } from "../runtime.mjs";

const p = "im-x-zoekkeuze-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}vak { position: relative; width: 100%; max-width: 320px; text-align: left; }
.${p}vak .input { width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 6px; font: inherit; background: var(--surface-lowest); color: var(--on-surface); }
.${p}vak .input:focus-visible { outline: 3px solid var(--secondary); outline-offset: 1px; }
.${p}lijst { position: relative; margin: 4px 0 0; padding: 4px; list-style: none; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); overflow: hidden; }
.${p}kop { padding: 8px 10px 4px; font: 700 .75rem var(--font); letter-spacing: .06em; text-transform: uppercase; color: var(--on-surface-variant); }
.${p}optie { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 10px; border-radius: 5px; font-size: .88rem; color: var(--on-surface); cursor: pointer; overflow-wrap: break-word; min-width: 0; transition: color .4s ${zacht}; }
.${p}optie[aria-selected="true"] { color: var(--primary); }
.${p}optie small { flex: none; font: .75rem var(--mono); color: var(--on-surface-variant); }
.${p}balk { position: absolute; left: 4px; right: 4px; top: 0; height: 44px; border-radius: 5px; background: var(--surface-low); box-shadow: inset 3px 0 0 var(--secondary); transform: translateY(var(--y, 0px)); transition: transform .45s ${zacht}; pointer-events: none; }
/* Recent */
.${p}recent { opacity: 0; transform: translateY(-6px); visibility: hidden; transition: opacity .4s ease, transform .45s ${zacht}, visibility 0s linear .45s; }
.${p}vak:focus-within .${p}recent { opacity: 1; transform: none; visibility: visible; transition-delay: 0s; }
.${p}vak[data-gesloten] .${p}recent { opacity: 0; transform: translateY(-6px); visibility: hidden; transition-delay: 0s, 0s, .45s; }
.${p}recent .${p}optie[aria-selected="true"] { background: var(--surface-low); box-shadow: inset 3px 0 0 var(--secondary); }
.${p}recent .${p}optie span:first-child { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }
.${p}klok { flex: none; width: 16px; height: 16px; color: var(--on-surface-variant); }
.${p}rust { font-size: .78rem; color: var(--on-surface-variant); margin: 6px 2px 0; }
.${p}vak > .${p}hint { position: absolute; left: 0; right: 0; top: 52px; margin: 0; padding: 14px; border: 1px dashed var(--outline-variant); border-radius: 6px; text-align: center; transition: opacity .35s ease; }
.${p}vak:focus-within:not([data-gesloten]) > .${p}hint { opacity: 0; }
/* Geen resultaat */
.${p}leeg { display: grid; justify-items: center; gap: 6px; padding: 14px 10px; text-align: center; font-size: .84rem; color: var(--on-surface-variant); }
.${p}loep { width: 40px; height: 40px; }
.${p}loep circle, .${p}loep path { animation: ${p}teken 1.1s ${zacht} .2s both; }
.${p}loep path { animation-delay: .9s; }
@keyframes ${p}teken { from { stroke-dasharray: 60; stroke-dashoffset: 60; } to { stroke-dasharray: 60; stroke-dashoffset: 0; } }
.${p}vak:focus-within .${p}loep { transform: rotate(-8deg); }
.${p}loep { transition: transform .6s ${zacht}; }
.${p}leeg .btn { min-height: 44px; }
/* Token */
.${p}veld { display: flex; flex-wrap: nowrap; align-items: center; gap: 6px; min-height: 44px; padding: 0 6px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); }
.${p}token { display: inline-flex; flex: 0 1 auto; min-width: 0; align-items: center; gap: 6px; max-width: 100%; min-height: 34px; padding: 0 4px 0 4px; border-radius: 17px; background: var(--surface-low); border: 1px solid rgba(0,81,213,.3); color: var(--primary); font-size: .84rem; font-weight: 600; }
.${p}token[hidden] { display: none; }
.${p}token > span:nth-child(2) { min-width: 0; overflow-wrap: anywhere; }
.${p}ini { flex: none; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--primary); color: #fff; font-size: .75rem; }
.${p}weg { flex: none; width: 30px; height: 30px; border: 0; border-radius: 50%; background: transparent; color: var(--primary); font-size: 1rem; cursor: pointer; position: relative; }
.${p}weg::after { content: ""; position: absolute; inset: -7px; }
.${p}weg:hover { background: var(--surface-container); }
.${p}veld input { flex: 1 1 0; min-width: 44px; min-height: 44px; border: 0; background: transparent; font: inherit; color: var(--on-surface); }
.${p}veld input:focus-visible { outline: none; }
.${p}veld:focus-within { outline: 3px solid var(--secondary); outline-offset: 1px; }
.${p}keus { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.${p}keus button { min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: .84rem var(--font); cursor: pointer; transition: background-color .4s ${zacht}; }
.${p}keus button:hover { background: var(--surface-low); }
/* Laden */
.${p}zoekt { position: absolute; right: 12px; top: 14px; z-index: 2; width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--surface-container); border-top-color: var(--secondary); animation: ${p}draai 1.1s linear infinite; }
@keyframes ${p}draai { to { transform: rotate(360deg); } }
.${p}skelet { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 44px; padding: 0 10px; }
.${p}skelet i { position: relative; display: block; height: 10px; border-radius: 5px; background: var(--surface-container); overflow: hidden; }
.${p}skelet i::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent); transform: translateX(-100%); animation: ${p}glans 1.8s ease-in-out infinite; }
.${p}skelet:nth-child(2) i::after { animation-delay: .15s; } .${p}skelet:nth-child(3) i::after { animation-delay: .3s; }
@keyframes ${p}glans { to { transform: translateX(100%); } }
`;

export const js = `
(() => {
  const P = "${p}";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function zet(lijst, optie) {
    const opties = [...lijst.querySelectorAll("." + P + "optie")];
    const balk = lijst.querySelector("." + P + "balk");
    const y = balk ? optie.offsetTop : 0;
    const inv = lijst.parentNode.querySelector('[aria-controls="' + lijst.id + '"]');
    opties.forEach((o) => o.setAttribute("aria-selected", String(o === optie)));
    if (balk) balk.style.setProperty("--y", y + "px");
    if (inv) inv.setAttribute("aria-activedescendant", optie.id);
  }
  // Plaats de balk zodra de lijst echt maat heeft (ook als de figuur pas later in beeld komt).
  const plaats = (l) => { const s = l.querySelector('[aria-selected="true"]'); if (s) zet(l, s); };
  const groepen = document.querySelectorAll("." + P + "groep");
  if (window.ResizeObserver) { const ro = new ResizeObserver((lijst) => lijst.forEach((x) => plaats(x.target))); groepen.forEach((l) => ro.observe(l)); }
  else requestAnimationFrame(() => groepen.forEach(plaats));
  document.addEventListener("focusin", (e) => {
    const v = e.target.closest && e.target.closest("." + P + "vak");
    const i = v && v.querySelector("." + P + "recent") && v.querySelector("input[role=combobox]");
    if (i) { v.removeAttribute("data-gesloten"); i.setAttribute("aria-expanded", "true"); }
  });
  document.addEventListener("focusout", (e) => {
    const v = e.target.closest && e.target.closest("." + P + "vak");
    const i = v && v.querySelector("." + P + "recent") && v.querySelector("input[role=combobox]");
    if (i && !v.contains(e.relatedTarget)) { i.setAttribute("aria-expanded", "false"); i.removeAttribute("aria-activedescendant"); }
  });
  document.addEventListener("pointerover", (e) => {
    const o = e.target.closest && e.target.closest("." + P + "groep ." + P + "optie");
    if (o) zet(o.closest("." + P + "groep"), o);
  });
  document.addEventListener("keydown", (e) => {
    const inv = e.target.closest && e.target.closest("[data-" + P + "pijl]");
    if (!inv) return;
    const lijst = document.getElementById(inv.getAttribute("aria-controls"));
    const vak = inv.closest("." + P + "vak");
    const recent = lijst.classList.contains(P + "recent");
    const opties = [...lijst.querySelectorAll("." + P + "optie")];
    const i = opties.findIndex((o) => o.getAttribute("aria-selected") === "true");
    if (e.key === "Escape" && recent) {
      vak.setAttribute("data-gesloten", "");
      inv.setAttribute("aria-expanded", "false"); inv.removeAttribute("aria-activedescendant");
      opties.forEach((o) => o.setAttribute("aria-selected", "false"));
      return;
    }
    if (e.key === "Enter" && recent && i >= 0) {
      e.preventDefault();
      inv.value = opties[i].querySelector("span").textContent;
      vak.setAttribute("data-gesloten", "");
      inv.setAttribute("aria-expanded", "false"); inv.removeAttribute("aria-activedescendant");
      opties.forEach((o) => o.setAttribute("aria-selected", "false"));
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    if (recent) { vak.removeAttribute("data-gesloten"); inv.setAttribute("aria-expanded", "true"); }
    const n = i < 0 ? (e.key === "ArrowDown" ? 0 : opties.length - 1) : (i + (e.key === "ArrowDown" ? 1 : -1) + opties.length) % opties.length;
    zet(lijst, opties[n]);
  });
  document.addEventListener("mousedown", (e) => {
    // Houd de focus in het veld bij een klik op een recente keuze, zodat de lijst open blijft.
    if (e.target.closest && e.target.closest("." + P + "recent ." + P + "optie")) e.preventDefault();
  });
  document.addEventListener("click", (e) => {
    const ro = e.target.closest && e.target.closest("." + P + "recent ." + P + "optie");
    if (ro) {
      const vak = ro.closest("." + P + "vak"), inv = vak.querySelector("input[role=combobox]");
      inv.value = ro.querySelector("span").textContent;
      vak.setAttribute("data-gesloten", "");
      inv.setAttribute("aria-expanded", "false"); inv.removeAttribute("aria-activedescendant");
    }
    const k = e.target.closest && e.target.closest("[data-" + P + "kies]");
    if (k) {
      const vak = k.closest("." + P + "vak"), t = vak.querySelector("." + P + "token");
      t.querySelector("." + P + "ini").textContent = k.dataset.imXZoekkeuzeIni;
      t.querySelector("span:nth-child(2)").textContent = k.textContent;
      t.hidden = false;
      if (!rustig && t.animate) t.animate([{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "${zacht}" });
      vak.querySelector("." + P + "veld input").placeholder = "";
      vak.querySelector("[role=status]").textContent = "Gekozen: " + k.textContent;
    }
    const w = e.target.closest && e.target.closest("." + P + "weg");
    if (w) {
      const vak = w.closest("." + P + "vak");
      vak.querySelector("." + P + "token").hidden = true;
      const inp = vak.querySelector("." + P + "veld input"); inp.placeholder = "Zoek relatie…"; inp.focus({ preventScroll: true });
      vak.querySelector("[role=status]").textContent = "Keuze verwijderd";
    }
  });
})();
`;

const optie = (id, tekst, code, sel = false) =>
  `<li class="${p}optie" role="option" id="${id}" aria-selected="${sel}">${tekst}<small>${code}</small></li>`;
const klok = `<svg class="${p}klok" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.6V8l2.3 1.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;

export const varianten = [
  variant(
    "Glijdende selectie in groepen",
    `<div class="${p}vak"><input class="input" role="combobox" aria-label="Zoek relatie of rekening" aria-expanded="true" aria-controls="${p}g1" aria-activedescendant="${p}g1a" value="ba" data-${p}pijl><ul class="${p}lijst ${p}groep" id="${p}g1" role="listbox" aria-label="Resultaten"><li class="${p}balk" role="presentation" aria-hidden="true"></li><li class="${p}kop" role="presentation">Relaties</li>${optie(`${p}g1a`, "Bakkerij De Korf B.V.", "relatie", true)}${optie(`${p}g1b`, "Bakker &amp; Zn. BV", "relatie")}<li class="${p}kop" role="presentation">Rekeningen</li>${optie(`${p}g1c`, "7600 Bank- en betaalkosten", "7600")}</ul></div>`,
    "Een zachte balk glijdt naar de optie onder de muis of naar de optie die je met pijl omhoog en omlaag kiest; kopjes scheiden relaties en rekeningen. Voor een zoekveld dat in meerdere soorten gegevens zoekt."
  ),
  variant(
    "Recente zoekopdrachten bij focus",
    `<div class="${p}vak"><input class="input" role="combobox" aria-label="Relatie" aria-expanded="false" aria-controls="${p}r1" placeholder="Klik of tab hierheen…" data-${p}pijl><ul class="${p}lijst ${p}recent" id="${p}r1" role="listbox" aria-label="Recent gezocht"><li class="${p}kop" role="presentation">Recent gezocht</li><li class="${p}optie" role="option" id="${p}r1a" aria-selected="false"><span>${klok}Bakkerij De Korf B.V.</span><small>gisteren</small></li><li class="${p}optie" role="option" id="${p}r1b" aria-selected="false"><span>${klok}Zon B.V.</span><small>ma</small></li></ul><p class="${p}rust ${p}hint" aria-hidden="true">Klik in het veld om je recente keuzes te zien.</p></div>`,
    "Bij focus vouwt een lijst met recent gekozen relaties rustig open; met pijl omhoog en omlaag kies je een regel, Enter neemt hem over en Escape sluit de lijst. Zonder focus blijft het veld compact. Voor velden waarin gebruikers vaak dezelfde relatie kiezen."
  ),
  variant(
    "Geen resultaat met vervolgstap",
    `<div class="${p}vak"><input class="input" role="combobox" aria-label="Relatie" aria-expanded="false" value="Korf bv Utrect"><div class="${p}lijst"><div class="${p}leeg"><svg class="${p}loep" viewBox="0 0 40 40" aria-hidden="true"><circle cx="17" cy="17" r="10" fill="none" stroke="#0051d5" stroke-width="2.5"/><path d="M25 25l8 8" fill="none" stroke="#0051d5" stroke-width="2.5" stroke-linecap="round"/></svg><span role="status">Geen resultaten voor deze zoekterm.</span><button type="button" class="btn btn-text">Nieuwe relatie aanmaken</button></div></div></div>`,
    "Een vergrootglas tekent zich rustig en kantelt licht bij focus; daaronder een duidelijke vervolgstap in plaats van een lege lijst. Voor de toestand Geen resultaat."
  ),
  variant(
    "Gekozen als token",
    `<div class="${p}vak"><div class="${p}veld"><span class="${p}token"><span class="${p}ini" aria-hidden="true">BK</span><span>Bakkerij De Korf B.V.</span><button type="button" class="${p}weg" aria-label="Keuze verwijderen">×</button></span><input aria-label="Relatie" placeholder=""></div><div class="${p}keus" role="group" aria-label="Kies een relatie"><button type="button" data-${p}kies data-im-x-zoekkeuze-ini="ZB">Zon B.V.</button><button type="button" data-${p}kies data-im-x-zoekkeuze-ini="AB">Appel B.V.</button></div><p class="${p}rust" role="status" aria-live="polite"></p></div>`,
    "De gekozen relatie staat als token met initialen in het veld en veert zacht in bij een nieuwe keuze; het kruisje haalt hem weg en zet de focus terug in het veld. Voor de toestand Gekozen."
  ),
  variant(
    "Zoeken met skelet",
    `<div class="${p}vak"><input class="input" role="combobox" aria-label="Relatie" aria-expanded="false" aria-busy="true" value="bakk"><span class="${p}zoekt" aria-hidden="true"></span><div class="${p}lijst"><div class="${p}skelet" aria-hidden="true"><i style="width:58%"></i><i style="width:16%"></i></div><div class="${p}skelet" aria-hidden="true"><i style="width:44%"></i><i style="width:20%"></i></div><div class="${p}skelet" aria-hidden="true"><i style="width:66%"></i><i style="width:12%"></i></div></div><p class="${p}rust" role="status">Resultaten worden gezocht…</p></div>`,
    "Terwijl de zoekopdracht loopt, glijdt een zachte glans over drie skeletregels in dezelfde maat als echte opties; de lijst springt dus niet als de resultaten komen. Alleen tijdens het zoeken."
  ),
];
