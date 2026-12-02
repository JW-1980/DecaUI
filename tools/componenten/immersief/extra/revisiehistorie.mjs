// Revisiehistorie: vijf aanvullende varianten. Elke beweging start op een klik (vergelijken, herstellen,
// filteren, laden, uitklappen) en op Opnieuw afspelen; niets speelt alleen bij het laden van de pagina.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-revisiehistorie-w { width: 100%; min-width: 0; font-size: .86rem; }
.im-x-revisiehistorie-w :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-revisiehistorie-w .rev { background: var(--surface-lowest); min-width: 0; }
.im-x-revisiehistorie-w .rev-head > * { min-width: 0; overflow-wrap: anywhere; }
.im-x-revisiehistorie-w .rev p { margin: 6px 0 0; overflow-wrap: anywhere; }
/* 1 naast elkaar */
.im-x-revisiehistorie-vgl { display: grid; grid-template-columns: 1fr; gap: 6px; margin-top: 8px; }
.im-x-revisiehistorie-naast .im-x-revisiehistorie-vgl { grid-template-columns: 1fr 1fr; }
.im-x-revisiehistorie-vgl > div { min-width: 0; padding: 8px 10px; border-radius: 8px; font-size: .8rem; overflow-wrap: anywhere; }
.im-x-revisiehistorie-vgl small { display: block; font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; margin-bottom: 2px; }
.im-x-revisiehistorie-oud { background: var(--kritiek-vlak); color: var(--kritiek-tekst); }
.im-x-revisiehistorie-nieuw { background: var(--succes-vlak); color: var(--succes-tekst); }
.im-x-revisiehistorie-wissel { display: inline-flex; padding: 3px; border-radius: 10px; background: var(--surface-low); border: 1px solid var(--outline-variant); }
.im-x-revisiehistorie-wissel button { min-height: 36px; padding: 0 10px; border: 0; border-radius: 8px; background: transparent; font: inherit; font-size: .78rem; font-weight: 600; color: var(--on-surface-variant); cursor: pointer; transition: background-color .3s, color .3s; position: relative; }
.im-x-revisiehistorie-wissel button::after { content: ""; position: absolute; inset: -4px 0; }
.im-x-revisiehistorie-wissel button[aria-pressed="true"] { background: var(--surface-lowest); color: var(--primary); box-shadow: 0 1px 3px #0f2a5c26; }
/* 2 herstellen */
.im-x-revisiehistorie-form { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.2,.8,.2,1); }
.im-x-revisiehistorie-form > div { overflow: hidden; min-height: 0; visibility: hidden; transition: visibility .45s; }
.im-x-revisiehistorie-form.im-x-revisiehistorie-open > div { visibility: visible; }
.im-x-revisiehistorie-form .rev-form { margin-top: 8px; }
.im-x-revisiehistorie-form .rev-form .form-footer { margin-top: 4px; padding-top: 8px; gap: 6px; justify-content: flex-end; }
.im-x-revisiehistorie-form.im-x-revisiehistorie-open { grid-template-rows: 1fr; }
.im-x-revisiehistorie-w .revs .rev.im-x-revisiehistorie-in { animation: im-x-revisiehistorie-in .55s cubic-bezier(.2,.8,.2,1) both; box-shadow: inset 3px 0 0 var(--succes-tekst); }
@keyframes im-x-revisiehistorie-in { from { opacity: 0; transform: translateY(-10px) scale(.98); } }
/* 3 filter */
.im-x-revisiehistorie-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
.im-x-revisiehistorie-chips button { min-height: 40px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); font: inherit; font-size: .8rem; color: var(--on-surface); cursor: pointer; transition: background-color .3s, border-color .3s, color .3s; position: relative; }
.im-x-revisiehistorie-chips button::after { content: ""; position: absolute; inset: -2px 0; }
.im-x-revisiehistorie-chips button[aria-pressed="true"] { background: var(--info-vlak); border-color: #9db8f7; color: var(--primary); font-weight: 600; }
.im-x-revisiehistorie-w .revs li[hidden] { display: none; }
/* 4 laden */
.im-x-revisiehistorie-laad { display: grid; }
.im-x-revisiehistorie-laad > * { grid-area: 1 / 1; width: 100%; min-width: 0; box-sizing: border-box; transition: opacity .45s ease, transform .5s cubic-bezier(.2,.8,.2,1); }
.im-x-revisiehistorie-laad > .rev { align-self: start; }
.im-x-revisiehistorie-laad[aria-busy="true"] .revs { opacity: 0; transform: translateY(6px); }
.im-x-revisiehistorie-laad[aria-busy="false"] > .rev { opacity: 0; }
.im-x-revisiehistorie-laad .skeleton { height: 14px; margin-top: 8px; }
.im-x-revisiehistorie-laad .skeleton.title { height: 18px; margin-top: 0; }
/* 5 tijdlijn */
.im-x-revisiehistorie-tl { list-style: none; margin: 0; padding: 0; }
.im-x-revisiehistorie-tl li { position: relative; padding: 0 0 6px 26px; }
.im-x-revisiehistorie-tl li::before { content: ""; position: absolute; left: 8px; top: 22px; bottom: -4px; width: 2px; background: var(--outline-variant); }
.im-x-revisiehistorie-tl li:last-child::before { display: none; }
.im-x-revisiehistorie-stip { position: absolute; left: 2px; top: 13px; width: 14px; height: 14px; border-radius: 50%; border: 2px solid #6f95ee; background: var(--surface-lowest); transition: background-color .35s, transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-revisiehistorie-tl li:has(> button[aria-expanded="true"]) .im-x-revisiehistorie-stip { background: #316bf3; transform: scale(1.15); }
.im-x-revisiehistorie-tl > li > button { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; width: 100%; min-height: 44px; padding: 8px; border: 0; border-radius: 8px; background: transparent; font: inherit; color: var(--on-surface-variant); font-size: .8rem; text-align: left; cursor: pointer; }
.im-x-revisiehistorie-tl > li > button:hover { background: var(--surface-low); }
.im-x-revisiehistorie-tl > li > button strong { color: var(--on-surface); }
.im-x-revisiehistorie-tl .im-x-revisiehistorie-pijl { margin-left: auto; display: inline-block; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-revisiehistorie-tl [aria-expanded="true"] .im-x-revisiehistorie-pijl { transform: rotate(180deg); }
.im-x-revisiehistorie-det { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.2,.8,.2,1); }
.im-x-revisiehistorie-det > div { overflow: hidden; min-height: 0; visibility: hidden; transition: visibility .45s; }
.im-x-revisiehistorie-det.im-x-revisiehistorie-open > div { visibility: visible; }
.im-x-revisiehistorie-det.im-x-revisiehistorie-open { grid-template-rows: 1fr; }
.im-x-revisiehistorie-det dl { margin: 2px 8px 6px; padding: 8px 10px; border-radius: 8px; background: var(--surface-low); font-size: .8rem; }
.im-x-revisiehistorie-det dd { margin: 0 0 4px; overflow-wrap: anywhere; }
.im-x-revisiehistorie-det dt { font-weight: 700; }
.im-x-revisiehistorie-det .old { color: var(--kritiek-tekst); text-decoration: line-through; }
.im-x-revisiehistorie-det .new { color: var(--succes-tekst); }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = "cubic-bezier(.2,.8,.2,1)";
  const veeg = (els) => { if (rustig) return; els.forEach((el, i) => el.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: i * 90, easing: ease, fill: "backwards" })); };
  const klap = (knop, open) => { knop.setAttribute("aria-expanded", String(open)); document.getElementById(knop.getAttribute("aria-controls")).classList.toggle("im-x-revisiehistorie-open", open); };
  const laad = (w) => { w.setAttribute("aria-busy", "true"); w.parentNode.querySelector("[role=status]").textContent = "Versies laden…"; setTimeout(() => { w.setAttribute("aria-busy", "false"); w.parentNode.querySelector("[role=status]").textContent = "2 versies geladen."; veeg([...w.querySelectorAll(".revs .rev")]); }, rustig ? 0 : 1100); };
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const v = t.closest("[data-im-x-revisiehistorie-weergave]");
    if (v) {
      const w = v.closest(".im-x-revisiehistorie-w"), naast = v.dataset.imXRevisiehistorieWeergave === "naast";
      v.parentNode.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === v)));
      const vgl = w.querySelector(".im-x-revisiehistorie-vgl"), kids = [...vgl.children], voor = kids.map((k) => k.getBoundingClientRect());
      w.classList.toggle("im-x-revisiehistorie-naast", naast);
      if (!rustig) kids.forEach((k, i) => { const na = k.getBoundingClientRect(); k.animate([{ transform: "translate(" + (voor[i].left - na.left) + "px," + (voor[i].top - na.top) + "px)" }, { transform: "none" }], { duration: 480, easing: ease }); });
      return;
    }
    const h = t.closest("[data-im-x-revisiehistorie-herstel]");
    if (h) { klap(h, h.getAttribute("aria-expanded") !== "true"); if (h.getAttribute("aria-expanded") === "true") setTimeout(() => h.closest(".rev").querySelector("input").focus({ preventScroll: true }), 200); return; }
    const a = t.closest("[data-im-x-revisiehistorie-annuleer]");
    if (a) { const k = a.closest(".rev").querySelector("[data-im-x-revisiehistorie-herstel]"); klap(k, false); k.focus({ preventScroll: true }); return; }
    const ok = t.closest("[data-im-x-revisiehistorie-ok]");
    if (ok) {
      const rev = ok.closest(".rev"), i = rev.querySelector("input"), reden = i.value.trim() || "Geen reden opgegeven", ol = rev.closest(".revs");
      const n = ol.children.length + 1, li = document.createElement("li");
      li.className = "rev im-x-revisiehistorie-in";
      li.innerHTML = '<div class="rev-head"><strong>Versie ' + n + '</strong><span>25-11-2026 10:' + (14 + n) + '</span><span>Anne Jansen (eigenaar)</span></div><p>Hersteld naar versie 1: ' + reden.replace(/[<>&"]/g, "") + "</p>";
      ol.insertBefore(li, ol.firstChild);
      const k = rev.querySelector("[data-im-x-revisiehistorie-herstel]"); klap(k, false); i.value = ""; k.focus({ preventScroll: true });
      ol.parentNode.querySelector("[role=status]").textContent = "Versie " + n + " toegevoegd; er is niets verwijderd.";
      return;
    }
    const f = t.closest("[data-im-x-revisiehistorie-wie]");
    if (f) {
      const w = f.closest(".im-x-revisiehistorie-w"), wie = f.dataset.imXRevisiehistorieWie;
      f.parentNode.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === f)));
      const nu = [];
      w.querySelectorAll(".revs > li").forEach((li) => { const raak = wie === "alle" || li.dataset.wie === wie; if (raak && li.hidden) nu.push(li); li.hidden = !raak; });
      veeg(wie === "alle" ? nu : [...w.querySelectorAll(".revs > li:not([hidden])")]);
      w.querySelector("[role=status]").textContent = w.querySelectorAll(".revs > li:not([hidden])").length + " versies zichtbaar.";
      return;
    }
    const l = t.closest("[data-im-x-revisiehistorie-laad]");
    if (l) { laad(l.closest(".im-x-revisiehistorie-w").querySelector(".im-x-revisiehistorie-laad")); return; }
    const d = t.closest("[data-im-x-revisiehistorie-det]");
    if (d) { const open = d.getAttribute("aria-expanded") !== "true"; klap(d, open); if (open) veeg([...document.getElementById(d.getAttribute("aria-controls")).querySelectorAll("dd")]); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const i = e.target.closest && e.target.closest(".im-x-revisiehistorie-form input");
    if (i) { e.preventDefault(); i.closest(".rev").querySelector("[data-im-x-revisiehistorie-ok]").click(); }
  });
  document.querySelectorAll(".im-x-revisiehistorie-w").forEach((w) => { w._begin = w.innerHTML; });
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector(".im-x-revisiehistorie-w");
    if (!w) return;
    w.innerHTML = w._begin;
    const laag = w.querySelector(".im-x-revisiehistorie-laad"); if (laag) { laad(laag); return; }
    const naast = w.querySelector("[data-im-x-revisiehistorie-weergave=naast]"); if (naast) { setTimeout(() => naast.click(), 300); return; }
    const det = w.querySelector("[data-im-x-revisiehistorie-det]"); if (det) { setTimeout(() => det.click(), 300); return; }
    const her = w.querySelector("[data-im-x-revisiehistorie-herstel]"); if (her) { setTimeout(() => her.click(), 300); return; }
    const wie = w.querySelector("[data-im-x-revisiehistorie-wie=Anna]"); if (wie) setTimeout(() => wie.click(), 300);
  });
})();
`;

const kop = (n, wanneer, wie, telling = "") => `<div class="rev-head"><strong>Versie ${n}</strong><span>${wanneer}</span><span>${wie}</span>${telling ? `<span class="rev-count">${telling}</span>` : ""}</div>`;
const revs = [["4", "22-11-2026 09:30", "Pieter", "Status naar verzonden"], ["3", "21-11-2026 14:03", "Pieter", "Bedrag gewijzigd"], ["2", "21-11-2026 09:40", "Anna", "Klant aangevuld"], ["1", "20-11-2026 10:12", "Anna", "Aangemaakt"]];

export const varianten = [
  variant("Naast elkaar vergelijken", `<div class="im-x-revisiehistorie-w"><div class="rev">${kop(3, "21-11-2026", "Pieter")}<div style="margin-top:8px" class="im-x-revisiehistorie-wissel" role="group" aria-label="Vergelijking"><button type="button" aria-pressed="true" data-im-x-revisiehistorie-weergave="onder">Onder elkaar</button><button type="button" aria-pressed="false" data-im-x-revisiehistorie-weergave="naast">Naast elkaar</button></div><div class="im-x-revisiehistorie-vgl" role="group" aria-label="Bedrag: oud en nieuw"><div class="im-x-revisiehistorie-oud"><small>Oud</small>€ 8.370,00</div><div class="im-x-revisiehistorie-nieuw"><small>Nieuw</small>€ 8.730,00</div></div></div></div>`, "De vergelijk-modus: wissel tussen oud → nieuw onder elkaar en naast elkaar; de twee vakken glijden naar hun nieuwe plek. Oud en nieuw staan er ook als woord bij, niet alleen in kleur."),
  variant("Herstellen voegt een versie toe", `<div class="im-x-revisiehistorie-w"><ol class="revs"><li class="rev">${kop(2, "17-10-2026 09:00", "Anne Jansen")}<p>Naam gecorrigeerd</p></li><li class="rev">${kop(1, "16-10-2026 14:00", "Anne Jansen")}<button type="button" class="btn btn-text" style="margin-left:-8px" data-im-x-revisiehistorie-herstel aria-expanded="false" aria-controls="im-x-revisiehistorie-f1">Deze versie herstellen</button><div class="im-x-revisiehistorie-form" id="im-x-revisiehistorie-f1"><div><div class="rev-form"><label class="label" for="im-x-revisiehistorie-reden">Reden van het herstel</label><input class="input" id="im-x-revisiehistorie-reden" placeholder="Bijv. typefout hersteld"><div class="form-footer"><button type="button" class="btn btn-secondary" data-im-x-revisiehistorie-annuleer>Annuleren</button><button type="button" class="btn btn-primary" data-im-x-revisiehistorie-ok>Herstellen</button></div></div></div></div></li></ol><p class="sr-only" role="status"></p></div>`, "Het herstelformulier vouwt open onder de versie; na Herstellen schuift bovenaan een nieuwe versie in met een groene rand. Er wordt niets verwijderd, ook dat staat erbij."),
  variant("Filter op gebruiker", `<div class="im-x-revisiehistorie-w"><div class="im-x-revisiehistorie-chips" role="group" aria-label="Filter op gebruiker"><button type="button" aria-pressed="true" data-im-x-revisiehistorie-wie="alle">Iedereen</button><button type="button" aria-pressed="false" data-im-x-revisiehistorie-wie="Anna">Anna</button><button type="button" aria-pressed="false" data-im-x-revisiehistorie-wie="Pieter">Pieter</button></div><ol class="revs">${revs.map(([n, d, w, t]) => `<li class="rev" data-wie="${w}">${kop(n, d, w)}<p>${t}</p></li>`).join("")}</ol><p class="sr-only" role="status"></p></div>`, "Filterchips op gebruiker: de versies van de gekozen persoon schuiven gestaffeld in, de andere verdwijnen. Klik op Anna of Pieter."),
  variant("Laden naar inhoud", `<div class="im-x-revisiehistorie-w"><div class="im-x-revisiehistorie-laad" aria-busy="false"><div class="rev" aria-hidden="true"><div class="skeleton title"></div><div class="skeleton"></div><div class="skeleton short"></div></div><ol class="revs">${revs.slice(2).map(([n, d, w, t]) => `<li class="rev">${kop(n, d, w)}<p>${t}</p></li>`).join("")}</ol></div><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px"><button type="button" class="btn btn-secondary" data-im-x-revisiehistorie-laad>Opnieuw laden</button><span class="muted" role="status">2 versies geladen.</span></div></div>`, "De laadtoestand en de inhoud liggen op dezelfde plek: het skelet vervaagt en de versies schuiven erin, zonder dat de hoogte verspringt. Klik op Opnieuw laden (onOpnieuw)."),
  variant("Tijdlijn met uitklapbare versies", `<div class="im-x-revisiehistorie-w"><ol class="im-x-revisiehistorie-tl">${revs.slice(0, 3).map(([n, d, w, t], i) => `<li><span class="im-x-revisiehistorie-stip" aria-hidden="true"></span><button type="button" data-im-x-revisiehistorie-det aria-expanded="false" aria-controls="im-x-revisiehistorie-d${i}"><strong>Versie ${n}</strong><span>${d.slice(0, 10)} · ${w}</span><span class="im-x-revisiehistorie-pijl" aria-hidden="true">▾</span></button><div class="im-x-revisiehistorie-det" id="im-x-revisiehistorie-d${i}"><div><dl><dt>${["Status", "Bedrag", "Klant"][i]}</dt><dd><span class="sr-only">Oude waarde </span><span class="old">${["Concept", "€ 8.370,00", "(leeg)"][i]}</span> → <span class="sr-only">Nieuwe waarde </span><span class="new">${["Verzonden", "€ 8.730,00", "Studio Jansen"][i]}</span></dd><dd class="muted">${t}</dd></dl></div></div></li>`).join("")}</ol></div>`, "Versies als tijdlijn; een klik vouwt de gewijzigde velden open, de stip kleurt mee en de regels komen na elkaar binnen. Klik op een versie."),
];
