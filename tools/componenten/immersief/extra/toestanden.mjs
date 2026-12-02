// Toestanden (LegeToestand, Skelet, Laden, LaadSkelet): vijf aanvullende varianten op .empty,
// .skeletons, .loading en .spinner, met dezelfde maat.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-toestanden-t { width: 100%; max-width: 300px; min-width: 0; overflow-wrap: anywhere; }
.im-x-toestanden-t:not([data-im-x-toestanden-fw]) [hidden] { display: none !important; }
.im-x-toestanden-in { animation: im-x-toestanden-in .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-toestanden-in { from { opacity: 0; transform: translateY(5px); } }
.im-x-toestanden-t .btn { min-height: 44px; }
/* 1. Skelet naar inhoud */
.im-x-toestanden-wissel { display: grid; }
.im-x-toestanden-wissel > * { grid-area: 1 / 1; transition: opacity .4s; }
.im-x-toestanden-rijen { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.im-x-toestanden-rijen li { display: flex; justify-content: space-between; gap: 8px; align-items: center; min-height: 38px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 6px; font-size: .88rem; }
.im-x-toestanden-rijen li span:last-child { font-variant-numeric: tabular-nums; white-space: nowrap; }
.im-x-toestanden-laadt .im-x-toestanden-rijen { opacity: 0; }
.im-x-toestanden-t:not(.im-x-toestanden-laadt) .skeletons { opacity: 0; }
.im-x-toestanden-t:not(.im-x-toestanden-laadt) .skeleton { animation: none; }
.im-x-toestanden-kop { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
.im-x-toestanden-kop strong { font-size: .9rem; }
/* 2. Geen toegang: slot sluit zich */
.im-x-toestanden-slot .im-x-toestanden-beugel { transform-origin: 18px 16px; animation: im-x-toestanden-sluit .7s cubic-bezier(.3,1.4,.5,1) .3s both; }
.im-x-toestanden-slot:hover .im-x-toestanden-beugel { animation: im-x-toestanden-sluit2 .7s cubic-bezier(.3,1.4,.5,1); }
@keyframes im-x-toestanden-sluit { from { transform: translateY(-4px); } }
@keyframes im-x-toestanden-sluit2 { from { transform: translateY(-4px); } }
/* 3. Fout met opnieuw */
.im-x-toestanden-fouticoon { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.im-x-toestanden-fouticoon path { stroke-dasharray: 12; stroke-dashoffset: 12; animation: im-x-toestanden-teken .45s cubic-bezier(.2,.8,.2,1) .25s forwards; }
.im-x-toestanden-fouticoon path + path { animation-delay: .4s; }
@keyframes im-x-toestanden-teken { to { stroke-dashoffset: 0; } }
/* De drie panelen liggen op elkaar: de hoogte blijft gelijk en de inhoud blijft gecentreerd. Verborgen = onzichtbaar en niet focusbaar. */
[data-im-x-toestanden-fw] { display: grid; }
[data-im-x-toestanden-fw] > * { grid-area: 1 / 1; align-self: center; }
[data-im-x-toestanden-fw] > [hidden] { display: grid; visibility: hidden; }
[data-im-x-toestanden-fw] > .loading { display: flex; justify-content: center; align-items: center; text-align: center; }
[data-im-x-toestanden-fw] > .loading[hidden] { display: flex; }
/* Een verborgen paneel staat stil: geen eindeloze animatie die onzichtbaar doorloopt. */
[data-im-x-toestanden-fw] > [hidden], [data-im-x-toestanden-fw] > [hidden] * { animation: none; }
.im-x-toestanden-goed { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
/* 4. Laden in stappen */
.im-x-toestanden-stappen { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 6px; font-size: .85rem; color: var(--on-surface-variant); }
.im-x-toestanden-stappen li { display: flex; align-items: center; gap: 8px; transition: color .3s; }
.im-x-toestanden-stappen li::before { content: ""; flex: none; width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--outline-variant); box-sizing: border-box; transition: background-color .3s, border-color .3s; }
.im-x-toestanden-stappen li.im-x-toestanden-nu { color: var(--on-surface); font-weight: 600; }
.im-x-toestanden-stappen li.im-x-toestanden-nu::before { border-color: var(--primary); border-right-color: transparent; animation: im-x-toestanden-draai .8s linear infinite; }
.im-x-toestanden-stappen li.im-x-toestanden-af { color: var(--succes-tekst); }
.im-x-toestanden-stappen li.im-x-toestanden-af::before { background: var(--succes-tekst); border-color: var(--succes-tekst); }
@keyframes im-x-toestanden-draai { to { transform: rotate(360deg); } }
/* 5. Lege tabel */
.im-x-toestanden-tabel { width: 100%; border-collapse: collapse; font-size: .85rem; }
.im-x-toestanden-tabel th { text-align: left; padding: 8px; background: var(--surface-low); border-bottom: 1px solid var(--outline-variant); font-size: .78rem; }
.im-x-toestanden-tabel th:last-child { text-align: right; }
.im-x-toestanden-tabel td { padding: 18px 8px; text-align: center; color: var(--on-surface-variant); }
.im-x-toestanden-tabel svg line { stroke-dasharray: 60; stroke-dashoffset: 60; animation: im-x-toestanden-lijn .8s cubic-bezier(.2,.8,.2,1) forwards; }
.im-x-toestanden-tabel svg line:nth-child(2) { animation-delay: .12s; } .im-x-toestanden-tabel svg line:nth-child(3) { animation-delay: .24s; }
@keyframes im-x-toestanden-lijn { to { stroke-dashoffset: 0; } }
.im-x-toestanden-tabel td p { margin: 6px 0 0; }
@media (prefers-reduced-motion: reduce) { .im-x-toestanden-fouticoon path, .im-x-toestanden-tabel svg line { stroke-dashoffset: 0; } }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const flits = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  // 1. Skelet naar inhoud.
  const laad = (w) => {
    if (w.classList.contains("im-x-toestanden-laadt")) return;
    w.classList.add("im-x-toestanden-laadt"); w.setAttribute("aria-busy", "true");
    setTimeout(() => { w.classList.remove("im-x-toestanden-laadt"); w.removeAttribute("aria-busy");
      w.querySelectorAll(".im-x-toestanden-rijen li").forEach((li, i) => { li.style.animationDelay = (i * 90) + "ms"; flits(li, "im-x-toestanden-in"); }); }, 1400);
  };
  // 3. Fout, opnieuw proberen, gelukt.
  const fout = (w) => {
    clearTimeout(w._t);
    w.querySelector(".im-x-toestanden-fout").hidden = false; w.querySelector(".im-x-toestanden-bezig").hidden = true; w.querySelector(".im-x-toestanden-ok").hidden = true;
    const ico = w.querySelector(".im-x-toestanden-fouticoon"); ico.querySelectorAll("path").forEach((p) => { p.style.animation = "none"; void p.getBoundingClientRect(); p.style.animation = ""; });
  };
  // 4. Stappen. Zonder handeling loopt de lijst stil (geen aankondiging); na een klik of herspelen leest de statusregel voor.
  const stappen = (lijst, aankondigen) => {
    clearTimeout(lijst._t); lijst._klaar = false; const li = [...lijst.children]; let i = 0;
    const kader = lijst.closest(".im-x-toestanden-t"), laden = kader.querySelector(".loading"), st = laden.querySelector("span:last-child"), sp = kader.querySelector(".spinner");
    if (aankondigen) laden.setAttribute("role", "status"); else laden.removeAttribute("role");
    laden.setAttribute("aria-busy", "true"); sp.hidden = false;
    const volgende = () => {
      if (rustig) i = li.length;
      li.forEach((l, j) => { l.classList.toggle("im-x-toestanden-af", j < i); l.classList.toggle("im-x-toestanden-nu", j === i); });
      if (i < li.length) { st.textContent = li[i].textContent + "…"; i++; lijst._t = setTimeout(volgende, 1100); }
      else { st.textContent = "34 mutaties ingelezen."; sp.hidden = true; laden.setAttribute("aria-busy", "false"); lijst._klaar = true; }
    };
    volgende();
  };
  // De lijst start pas als de figuur in beeld is en stopt zodra hij uit beeld gaat.
  const stapIo = new IntersectionObserver((items) => { items.forEach((it) => { const l = it.target;
    if (it.isIntersecting) { if (!l._klaar) stappen(l, false); } else clearTimeout(l._t); }); });
  document.querySelectorAll(".im-x-toestanden-stappen").forEach((l) => stapIo.observe(l));
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null; if (!t) return;
    const l = t.closest("[data-im-x-toestanden-laad]"); if (l) laad(l.closest(".im-x-toestanden-t"));
    const o = t.closest("[data-im-x-toestanden-opnieuw]");
    if (o) { const w = o.closest(".im-x-toestanden-t"); clearTimeout(w._t); w.querySelector(".im-x-toestanden-fout").hidden = true; const b = w.querySelector(".im-x-toestanden-bezig"); b.hidden = false; b.tabIndex = -1; b.focus({ preventScroll: true }); flits(b, "im-x-toestanden-in");
      w._t = setTimeout(() => { b.hidden = true; const ok = w.querySelector(".im-x-toestanden-ok"); ok.hidden = false; ok.tabIndex = -1; if (w.contains(document.activeElement) || document.activeElement === document.body) ok.focus({ preventScroll: true }); flits(ok, "im-x-toestanden-in"); }, 1300); }
    const s = t.closest("[data-im-x-toestanden-stappen-start]"); if (s) { const l = s.closest(".im-x-toestanden-t").querySelector(".im-x-toestanden-stappen"); stappen(l, true); }
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-im-x-toestanden-laad]").forEach((l) => laad(l.closest(".im-x-toestanden-t")));
    e.target.querySelectorAll("[data-im-x-toestanden-fw]").forEach(fout);
    e.target.querySelectorAll(".im-x-toestanden-stappen").forEach((l) => { stappen(l, true); });
  });
})();
`;

const fouticoon = `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 6l8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M14 6l-8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const slot = `<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><path class="im-x-toestanden-beugel" d="M12 17v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#316bf3" stroke-width="2.2" stroke-linecap="round"/><rect x="9" y="16" width="18" height="13" rx="3" fill="#e5eeff" stroke="#00288e" stroke-width="1.6"/><circle cx="18" cy="22.5" r="1.8" fill="#00288e"/></svg>`;

export const varianten = [
  variant("Skelet naar inhoud", `<div class="im-x-toestanden-t" data-im-x-toestanden-w><div class="im-x-toestanden-kop"><strong>Laatste facturen</strong><button type="button" class="btn btn-secondary" data-im-x-toestanden-laad>Vernieuwen</button></div><div class="im-x-toestanden-wissel"><div class="skeletons" aria-hidden="true"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton short"></div></div><ul class="im-x-toestanden-rijen"><li><span>F-2026-0142</span><span>€ 1.210,00</span></li><li><span>F-2026-0141</span><span>€ 980,00</span></li><li><span>F-2026-0140</span><span>€ 452,75</span></li></ul></div></div>`,
    "Het skelet heeft precies de maat van de rijen; bij het laden wisselt het zacht naar de inhoud en vallen de rijen na elkaar in. Niets verspringt. Klik Vernieuwen."),
  variant("Geen toegang met slot", `<div class="empty im-x-toestanden-t im-x-toestanden-slot"><div class="empty-icon">${slot}</div><h4>Geen toegang</h4><p class="muted" style="margin:0">Uw rol leest deze administratie niet. Vraag de eigenaar om toegang.</p></div>`,
    "Het slot klikt zacht dicht bij in beeld komen en opnieuw bij hover. Een lege toestand zonder actie; de tekst zegt wat de gebruiker kan doen."),
  variant("Fout met opnieuw proberen", `<div class="im-x-toestanden-t" data-im-x-toestanden-fw><div class="empty im-x-toestanden-fout" role="alert"><div class="empty-icon im-x-toestanden-fouticoon">${fouticoon}</div><h4>Gegevens niet geladen</h4><p class="muted" style="margin:0">De verbinding viel weg. Er is niets verloren gegaan.</p><button type="button" class="btn btn-primary" data-im-x-toestanden-opnieuw>Opnieuw proberen</button></div><div class="loading im-x-toestanden-bezig" role="status" aria-busy="true" hidden><span class="spinner" aria-hidden="true"></span> Opnieuw laden…</div><div class="empty im-x-toestanden-ok" role="status" hidden><div class="empty-icon im-x-toestanden-goed">✓</div><h4>Gegevens geladen</h4></div></div>`,
    "Een fouttoestand die Melding en LegeToestand combineert: het kruis tekent zich, de knop laadt opnieuw en de toestand gaat zacht over in geladen."),
  variant("Laden in stappen", `<div class="im-x-toestanden-t"><div class="loading" aria-busy="true"><span class="spinner" aria-hidden="true"></span><span>Bestand lezen…</span></div><ol class="im-x-toestanden-stappen"><li class="im-x-toestanden-nu">Bestand lezen</li><li>Mutaties herkennen</li><li>Dubbele mutaties zoeken</li></ol><button type="button" class="btn btn-text" data-im-x-toestanden-stappen-start style="margin-top:6px">Nog eens inlezen</button></div>`,
    "Bij een langere taak laat de lijst zien welke stap loopt: een draaiend rondje bij de huidige stap, groen bij afgeronde stappen. De statusregel leest de stap voor."),
  variant("Lege tabel", `<div class="im-x-toestanden-t"><table class="im-x-toestanden-tabel"><thead><tr><th scope="col">Factuur</th><th scope="col">Bedrag</th></tr></thead><tbody><tr><td colspan="2"><svg width="64" height="30" viewBox="0 0 64 30" aria-hidden="true"><line x1="4" y1="6" x2="60" y2="6" stroke="#c9d3ee" stroke-width="2" stroke-linecap="round"/><line x1="4" y1="15" x2="48" y2="15" stroke="#c9d3ee" stroke-width="2" stroke-linecap="round"/><line x1="4" y1="24" x2="54" y2="24" stroke="#a9bdf5" stroke-width="2" stroke-linecap="round"/></svg><p><strong>Geen facturen in deze periode</strong></p><p>Kies een andere periode of maak een factuur.</p></td></tr></tbody></table></div>`,
    "Een tabel zonder rijen houdt haar kop en toont één rij met uitleg; drie lijnen tekenen zich als lege regels. Zo blijft duidelijk welke gegevens hier zouden staan."),
];
