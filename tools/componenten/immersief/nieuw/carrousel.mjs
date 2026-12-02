// Sectie Carrousel (bestaand onderdeel zonder eigen sectie): BannerCarrousel uit packages/ui/src/componenten/BannerKaart.tsx.
// De toestanden tonen wat de code nu doet: altijd één banner, Vorige/Volgende die rondgaan, "n van m" en een
// live-regio; geen stippen, geen veegbeweging en geen automatisch wisselen. De varianten zijn een laag erop.
// Alle voorbeeldtekst is verzonnen. De "advertenties" zijn voorbeeldbanners; er is geen bedrag en niets wordt geboekt.
import { variant, staat } from "../runtime.mjs";

const N = "nw-carrousel-";
const X = "im-x-carrousel-";

const DIA = [
  { t: "Boekhoudkoppeling voor uw webshop", k: 12 },
  { t: "Factuurpapier in uw eigen huisstijl", k: 20 },
  { t: "Online cursus: de btw-aangifte stap voor stap", k: 16 },
  { t: "Zakelijke rekening met bankkoppeling", k: 24 },
];

const IC = {
  links: `<svg viewBox='0 0 24 24' width='20' height='20' focusable='false' aria-hidden='true' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='m15 18-6-6 6-6'/></svg>`,
  rechts: `<svg viewBox='0 0 24 24' width='20' height='20' focusable='false' aria-hidden='true' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='m9 18 6-6-6-6'/></svg>`,
  extern: `<svg viewBox='0 0 24 24' width='16' height='16' focusable='false' aria-hidden='true' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'/></svg>`,
  speel: `<svg viewBox='0 0 24 24' width='16' height='16' focusable='false' aria-hidden='true' fill='currentColor'><path d='M8 5v14l11-7z'/></svg>`,
  pauze: `<svg viewBox='0 0 24 24' width='16' height='16' focusable='false' aria-hidden='true' fill='currentColor'><path d='M7 5h4v14H7zM13 5h4v14h-4z'/></svg>`,
};

/** Eén dia: de kaart van BannerKaart in vereenvoudigde vorm (label, beeld van 728 x 90, titel, actie). */
const dia = (d, j, n, start, modus) => {
  const actief = j === start;
  const stand = modus === "hidden"
    ? (actief ? "" : " hidden")
    : `${actief ? " data-actief" : " inert"} style="--p:${(j - start + n) % n}"`;
  // Zoals het product: een `role="note"` met de naam "Advertentie: <titel>". De varianten gebruiken een groep met
  // `aria-roledescription` en de positie als naam; dat is een voorstel (zie de verbeterpunten).
  const rol = modus === "hidden"
    ? `role="note" aria-label="Advertentie: ${d.t}"`
    : `role="group" aria-roledescription="advertentie" aria-label="${j + 1} van ${n}"`;
  return `<article class="${N}dia" ${rol}${stand}>`
    + `<span class="${N}label">Advertentie</span>`
    + `<div class="${N}beeld" role="img" aria-label="Voorbeeldbanner: ${d.t}" style="--k:${d.k}%"></div>`
    + `<p class="${N}titel">${d.t}</p>`
    + `<div class="${N}actie"><button type="button" class="btn btn-secondary ${N}knop">Bekijk het aanbod ${IC.extern}</button>`
    + `<span class="${N}host">Opent de website van de adverteerder in uw browser</span></div></article>`;
};

const bed = (n, start, o = {}) =>
  n < 2 ? "" :
  `<div class="${N}bed">`
  + `<button type="button" class="btn btn-secondary ${N}knop" data-ca-v>Vorige advertentie</button>`
  + `<span class="${N}pos" data-ca-pos>${start + 1} van ${n}</span>`
  + `<button type="button" class="btn btn-secondary ${N}knop" data-ca-n>Volgende advertentie</button>${o.extra || ""}</div>`;

const stippen = (n, start) =>
  `<div class="${X}stippen" role="group" aria-label="Advertentie kiezen" style="--n:${n};--i:${start}">`
  + Array.from({ length: n }, (_, j) => `<button type="button" class="${X}stip" data-ca-naar="${j}" aria-label="Ga naar advertentie ${j + 1}"${j === start ? ` aria-current="true"` : ""}></button>`).join("")
  + `<span class="${X}markering" aria-hidden="true"></span></div>`;

const strook = (n, start) =>
  `<div class="${X}strook" role="group" aria-label="Advertentie kiezen">`
  + DIA.slice(0, n).map((d, j) => `<button type="button" class="${X}thumb" data-ca-naar="${j}" aria-label="Advertentie ${j + 1}: ${d.t}"${j === start ? ` aria-current="true"` : ""}><span class="${X}mini" style="--k:${d.k}%"></span><span class="${X}nr">${j + 1}</span></button>`).join("")
  + `</div>`;

const segmenten = (n, start) =>
  `<div class="${X}segs" aria-hidden="true">`
  + Array.from({ length: n }, (_, j) => `<span class="${X}seg" data-ca-seg data-s="${j < start ? "voor" : j === start ? "nu" : "na"}"><span class="${X}fill"></span></span>`).join("")
  + `</div>`;

/**
 * Een carrousel. modus: hidden (zoals het product: alleen de huidige dia bestaat), fade, schuif, peek, kaarten, auto.
 * o: start, n, klasse (variantklasse op de wortel), live (live-regio zichtbaar), zij, onder (extra onder de balk), voor.
 */
const car = (modus, o = {}) => {
  const n = o.n ?? 4;
  const start = o.start ?? 0;
  const data = DIA.slice(0, n);
  const spoorKlasse = modus === "fade" || modus === "auto" ? ` ${N}stapel` : modus === "kaarten" ? ` ${N}stapel ${X}kaartspoor` : "";
  const dias = data.map((d, j) => dia(d, j, n, start, modus)).join("");
  const zijL = o.zij ? `<button type="button" class="${X}zijpijl" data-ca-v aria-label="Vorige advertentie">${IC.links}</button>` : "";
  const zijR = o.zij ? `<button type="button" class="${X}zijpijl" data-ca-n aria-label="Volgende advertentie">${IC.rechts}</button>` : "";
  return `<section class="${N}root ${o.klasse || ""}" data-nw-ca="${modus}" data-i="${start}" aria-label="Advertenties">`
    + `<div class="${o.live ? N + "livezicht" : N + "sr"}" data-ca-live aria-live="polite">Advertentie ${start + 1} van ${n}</div>`
    + (o.voor || "")
    + `<div class="${N}kader">${zijL}<div class="${N}vp"><div class="${N}spoor${spoorKlasse}">${dias}</div></div>${zijR}</div>`
    + (o.onder || "")
    + (o.bed === false ? "" : bed(n, start, { extra: o.extra }))
    + `</section>`;
};

const tel = (t, html) => `<div class="${X}tel"><span class="${X}telnaam">${t}</span>${html}</div>`;

export const css = `
.${N}root { container-type: inline-size; width: 100%; display: grid; gap: 10px; min-width: 0; max-width: 100%; font-size: .9rem; color: var(--on-surface); }
.${N}sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.${N}livezicht { font-size: .8rem; color: var(--on-surface-variant); padding: 6px 10px; border: 1px dashed var(--outline-variant); border-radius: 8px; overflow-wrap: break-word; }
.${N}livezicht::before { content: "Schermlezer meldt: "; font-weight: 600; }
.${N}kader { display: grid; grid-template-columns: minmax(0, 1fr); min-width: 0; }
.${N}vp { min-width: 0; position: relative; }
.${N}spoor { position: relative; min-width: 0; }
.${N}dia { min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; align-content: start; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}dia[hidden] { display: none; }
.${N}label { font-size: .72rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--on-surface-variant); }
.${N}beeld { width: 100%; aspect-ratio: 728 / 90; min-height: 36px; border-radius: 6px; background: linear-gradient(100deg, color-mix(in srgb, var(--primary) var(--k, 14%), var(--surface-lowest)), var(--surface-container)); border: 1px solid var(--outline-variant); }
.${N}titel { margin: 0; font-weight: 600; font-size: .95rem; line-height: 1.3; overflow-wrap: normal; hyphens: manual; }
.${N}actie { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; min-width: 0; }
.${N}host { font-size: .8rem; color: var(--on-surface-variant); min-width: 0; overflow-wrap: break-word; }
.btn.${N}knop { min-height: 44px; min-width: 44px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
.${N}bed { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.${N}pos { min-width: 4.2em; text-align: center; font-size: .85rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${N}root :focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
.${N}tel + .${N}tel, .${N}stapelrij > * + * { margin-top: 12px; }
.btn.${N}knop { white-space: nowrap; }
/* Voorstel (alleen in de varianten, niet in het product): op een smal gebied de teller boven en de knoppen op volle breedte. */
@container (max-width: 380px) {
  .${N}root:not([data-nw-ca="hidden"]) .${N}bed .btn { flex: 1 1 100%; }
  .${N}root:not([data-nw-ca="hidden"]) .${N}bed .${N}pos { order: -1; flex: 1 1 100%; text-align: left; }
}
/* Zoals het product: de nieuwe kaart komt bij elke wissel binnen met anim-tip (260 ms, 120 ms vertraging); uit met
   "Animaties uit" of "tips uit", niet met prefers-reduced-motion (dat volgt het product bewust niet). */
.${N}root[data-nw-ca="hidden"] .${N}dia { animation: ${N}tip 260ms cubic-bezier(.2,.8,.2,1) both; animation-delay: 120ms; }
@keyframes ${N}tip { from { opacity: 0; transform: translateY(4px) scale(.98); } to { opacity: 1; transform: none; } }
html.animaties-uit .${N}root[data-nw-ca="hidden"] .${N}dia, html[data-anim-tips="uit"] .${N}root[data-nw-ca="hidden"] .${N}dia { animation: none; }
.${N}stapel { display: grid; }
.${N}stapel > .${N}dia { grid-area: 1 / 1; }

/* Variant: zacht overvloeien en richting (alleen opacity en transform) */
.${X}fade .${N}stapel > .${N}dia { opacity: 0; visibility: hidden; transition: opacity 200ms ease, visibility 0s linear 200ms; }
.${X}fade .${N}stapel > .${N}dia[data-actief] { opacity: 1; visibility: visible; transition: opacity 200ms ease; }
.${X}richting[data-r="n"] { --dx: 16px; }
.${X}richting[data-r="v"] { --dx: -16px; }
.${X}richting[data-w] .${N}stapel > .${N}dia[data-actief] { animation: ${X}in 260ms cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}in { from { opacity: 0; transform: translateX(var(--dx, 0)); } to { opacity: 1; transform: none; } }

/* Variant: schuiven en vegen met scroll-snap */
.${X}schuif .${N}spoor, .${X}peek .${N}spoor { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain; }
.${X}schuif .${N}spoor::-webkit-scrollbar, .${X}peek .${N}spoor::-webkit-scrollbar { display: none; }
.${X}schuif .${N}dia { flex: 0 0 90%; scroll-snap-align: start; }
.${X}schuif .${N}dia:not([data-actief]) { opacity: .55; transition: opacity 200ms ease; }
.${X}schuif .${N}dia[data-actief] { transition: opacity 200ms ease; }

/* Variant: stippen met glijdende markering */
.${X}stippen { position: relative; display: flex; width: calc(var(--n) * 44px); max-width: 100%; height: 44px; }
.${X}stip { position: relative; flex: 0 0 44px; width: 44px; height: 44px; padding: 0; border: 0; background: none; cursor: pointer; }
.${X}stip::before { content: ""; position: absolute; left: 18px; top: 18px; width: 8px; height: 8px; border-radius: 50%; background: color-mix(in srgb, var(--on-surface-variant) 70%, var(--surface-lowest)); }
.${X}markering { position: absolute; left: 12px; top: 18px; width: 20px; height: 8px; border-radius: 4px; background: var(--primary); pointer-events: none; transform: translateX(calc(var(--i) * 44px)); transition: transform 260ms cubic-bezier(.2,.8,.2,1); }

/* Variant: voorbeeldstrook */
.${X}strook { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.${X}thumb { min-height: 44px; min-width: 0; display: grid; gap: 4px; padding: 6px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface-variant); font: inherit; font-size: .75rem; cursor: pointer; transition: border-color 180ms ease, background-color 180ms ease, color 180ms ease; }
.${X}thumb[aria-current="true"] { border-color: var(--primary); background: color-mix(in srgb, var(--primary) 8%, var(--surface-lowest)); color: var(--on-surface); font-weight: 600; }
.${X}mini { display: block; height: 14px; border-radius: 4px; background: linear-gradient(100deg, color-mix(in srgb, var(--primary) var(--k, 14%), var(--surface-lowest)), var(--surface-container)); }
.${X}nr { display: block; text-align: center; }

/* Variant: naastgelegen dia's zichtbaar (peek) */
.${X}peek .${N}spoor { padding-inline: 8%; }
.${X}peek .${N}dia { flex: 0 0 84%; scroll-snap-align: center; opacity: .6; transition: opacity 240ms ease; }
.${X}peek .${N}dia[data-actief] { opacity: 1; }
.${X}tel { width: 100%; max-width: 340px; margin-inline: auto; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 20px; background: var(--surface-low); min-width: 0; }
.${X}telnaam { display: block; margin-bottom: 8px; font-size: .72rem; letter-spacing: .04em; text-transform: uppercase; color: var(--on-surface-variant); text-align: center; }

/* Variant: pauzeerbare rondgang met voortgang per dia */
.${X}autobed { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; min-width: 0; }
.${X}status { font-size: .8rem; color: var(--on-surface-variant); min-width: 0; overflow-wrap: break-word; }
.${X}segs { display: flex; gap: 4px; }
.${X}seg { flex: 1 1 0; height: 3px; border-radius: 2px; background: var(--surface-container); overflow: hidden; }
.${X}fill { display: block; height: 100%; background: var(--primary); transform-origin: left; transform: scaleX(0); }
.${X}seg[data-s="voor"] .${X}fill, .${X}seg[data-s="nu"] .${X}fill { transform: none; }
.${X}seg[data-s="voor"] .${X}fill { opacity: .45; }
.${X}auto[data-spelen] .${X}seg[data-s="nu"] .${X}fill { animation: ${X}loop 6000ms linear forwards; }
.${X}auto:has(.${N}kader:hover) .${X}fill, .${X}auto:has(.${N}kader:focus-within) .${X}fill { animation-play-state: paused !important; }
@keyframes ${X}loop { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.${X}auto .${N}stapel > .${N}dia { opacity: 0; visibility: hidden; transition: opacity 200ms ease, visibility 0s linear 200ms; }
.${X}auto .${N}stapel > .${N}dia[data-actief] { opacity: 1; visibility: visible; transition: opacity 200ms ease; }
.${X}reduceer { display: none; font-size: .8rem; color: var(--on-surface-variant); }

/* Variant: zijpijlen vanaf een brede kolom */
.im-grid > .im-state:has(.${X}breed) { grid-column: 1 / -1; }
.${X}breed { width: 100%; display: grid; gap: 12px; min-width: 0; }
.${X}zijpijl { display: none; width: 44px; height: 44px; padding: 0; align-items: center; justify-content: center; border: 1px solid var(--outline-variant); border-radius: 50%; background: var(--surface-lowest); color: var(--primary); cursor: pointer; transition: background-color 150ms ease, transform 100ms ease; }
.${X}zijpijl:hover { background: var(--surface-container); }
.${X}zijpijl:active { transform: scale(.94); }
@container (min-width: 520px) {
  .${X}zij .${N}kader { grid-template-columns: 44px minmax(0, 1fr) 44px; align-items: center; gap: 10px; }
  .${X}zij .${X}zijpijl { display: inline-flex; }
  .${X}zij .${N}bed .btn { display: none; }
  .${X}zij .${N}bed { justify-content: center; }
}

/* Variant: kaartstapel (decoratief) */
.${X}kaartspoor { padding-bottom: 22px; }
.${X}kaarten .${N}dia { z-index: calc(10 - var(--p)); transform-origin: 50% 100%; transform: translateY(calc(var(--p) * 9px)) scale(calc(1 - var(--p) * .045)); opacity: calc(1 - var(--p) * .4); transition: transform 280ms cubic-bezier(.2,.8,.2,1), opacity 280ms ease; }
.${X}kaarten .${N}dia:not([data-actief]) > * { visibility: hidden; }

@media (prefers-reduced-motion: reduce) {
  .${N}root:not([data-nw-ca="hidden"]), .${N}root:not([data-nw-ca="hidden"]) *, .${N}root:not([data-nw-ca="hidden"]) *::before, .${N}root:not([data-nw-ca="hidden"]) *::after { transition: none !important; animation: none !important; scroll-behavior: auto; }
  .${X}autobed { display: none; }
  .${X}reduceer { display: block; }
}
`;

export const js = `(() => {
  const N = "${N}", X = "${X}";
  const kleiner = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wortel = (el) => el.closest("[data-nw-ca]");
  function ga(r, i, o) {
    o = o || {};
    const s = r.querySelectorAll("." + N + "dia"), n = s.length;
    if (!n) return;
    i = ((i % n) + n) % n;
    const modus = r.dataset.nwCa;
    r.dataset.i = i;
    if (o.r) r.dataset.r = o.r;
    if (o.wissel) r.dataset.w = "";
    s.forEach((d, j) => {
      const act = j === i;
      if (modus === "hidden") d.hidden = !act;
      else { d.toggleAttribute("inert", !act); d.toggleAttribute("data-actief", act); d.style.setProperty("--p", (j - i + n) % n); }
    });
    const pos = r.querySelector("[data-ca-pos]");
    if (pos) pos.textContent = (i + 1) + " van " + n;
    const live = r.querySelector("[data-ca-live]");
    if (live) live.textContent = "Advertentie " + (i + 1) + " van " + n;
    r.querySelectorAll("[data-ca-naar]").forEach((b) => {
      if (+b.dataset.caNaar === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
    const st = r.querySelector("." + X + "stippen");
    if (st) st.style.setProperty("--i", i);
    r.querySelectorAll("[data-ca-seg]").forEach((g, j) => { g.dataset.s = j < i ? "voor" : j === i ? "nu" : "na"; });
    if ((modus === "schuif" || modus === "peek") && !o.geenScroll) {
      const sp = r.querySelector("." + N + "spoor"), d = s[i];
      const links = modus === "schuif" ? d.offsetLeft : d.offsetLeft - (sp.clientWidth - d.offsetWidth) / 2;
      sp.scrollTo({ left: links, behavior: kleiner() || o.direct ? "auto" : "smooth" });
    }
    if (modus === "auto" && r.hasAttribute("data-spelen")) {
      if (i === n - 1) zet(r, false);
      else { r.removeAttribute("data-spelen"); void r.offsetWidth; r.setAttribute("data-spelen", ""); }
    }
  }
  function zet(r, aan) {
    const knop = r.querySelector("[data-ca-pauze]"), st = r.querySelector("[data-ca-status]");
    if (aan && kleiner()) return;
    r.toggleAttribute("data-spelen", aan);
    if (knop) knop.innerHTML = aan ? "Pauzeren" : "Automatisch wisselen starten";
    if (st) st.textContent = aan ? "Wisselt elke 6 seconden; pauzeert bij aanwijzen en focus op de dia." : "Automatisch wisselen staat uit. U bladert zelf.";
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ca-v],[data-ca-n],[data-ca-naar],[data-ca-pauze]");
    if (!b) return;
    const r = wortel(b);
    if (!r) return;
    const i = +r.dataset.i || 0;
    if (b.hasAttribute("data-ca-v")) ga(r, i - 1, { r: "v", wissel: 1 });
    else if (b.hasAttribute("data-ca-n")) ga(r, i + 1, { r: "n", wissel: 1 });
    else if (b.hasAttribute("data-ca-naar")) { const k = +b.dataset.caNaar; ga(r, k, { r: k < i ? "v" : "n", wissel: 1 }); }
    else if (b.hasAttribute("data-ca-pauze")) {
      const aan = !r.hasAttribute("data-spelen");
      zet(r, aan);
    }
  });
  // Vegen: na het uitrollen van de scroll de dichtstbijzijnde dia kiezen (alleen lezen, dan schrijven).
  document.addEventListener("scroll", (e) => {
    const sp = e.target;
    if (!sp.classList || !sp.classList.contains(N + "spoor")) return;
    const r = wortel(sp);
    if (!r || (r.dataset.nwCa !== "schuif" && r.dataset.nwCa !== "peek")) return;
    clearTimeout(sp._ca);
    sp._ca = setTimeout(() => {
      const s = sp.querySelectorAll("." + N + "dia"), midden = sp.scrollLeft + sp.clientWidth / 2;
      let k = 0, best = Infinity;
      s.forEach((d, j) => { const af = r.dataset.nwCa === "schuif" ? Math.abs(d.offsetLeft - sp.scrollLeft) : Math.abs(d.offsetLeft + d.offsetWidth / 2 - midden); if (af < best) { best = af; k = j; } });
      if (k !== (+r.dataset.i || 0)) ga(r, k, { geenScroll: 1, wissel: 1 });
    }, 90);
  }, true);
  // Automatisch wisselen: de vulling van het huidige segment is de timer; hij stopt bij de laatste dia.
  document.addEventListener("animationend", (e) => {
    if (e.animationName !== X + "loop") return;
    const r = wortel(e.target);
    if (r && r.hasAttribute("data-spelen")) ga(r, (+r.dataset.i || 0) + 1, { r: "n", wissel: 1 });
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-nw-ca]").forEach((r) => {
      if (r.dataset.nwCa === "hidden") return;
      clearTimeout(r._ha);
      if (r.dataset.nwCa === "auto") zet(r, false);
      ga(r, 0, { r: "v", direct: 1 });
      // Eenmalige demonstratie van de overvloei: naar dia 2 en na een moment terug naar dia 1.
      if (r.dataset.nwCa === "fade") {
        r._ha = setTimeout(() => { ga(r, 1, { r: "n", wissel: 1 }); r._ha = setTimeout(() => ga(r, 0, { r: "v", wissel: 1 }), 1100); }, 250);
      }
    });
  });
})();`;

export const sectie = {
  titel: "Carrousel",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/BannerKaart.tsx",
  exports: ["BannerCarrousel"],
  doel: "Een reeks dia's waar je doorheen bladert (Bootstrap Carousel, Material Carousel); in het product de `BannerCarrousel` voor advertenties en partnertips: altijd één `BannerKaart` zichtbaar, met Vorige en Volgende die rondgaan, de tekst *n van m* en een live-regio voor schermlezers. Er zijn geen stippen, geen veegbeweging en geen automatisch wisselen. Het component bestaat in packages/ui/src/componenten/BannerKaart.tsx maar heeft nu 0 gebruikers buiten packages/ui (eigen telling 25-11: alleen de eigen test en packages/ui/src/verfijningen-componenten.test.tsx); er is dus nog niets los gebouwd in apps/web. Het verschilt van de bannerkaart (één banner) en van tabbladen (benoemde panelen die naast elkaar bestaan).",
  props: [
    ["banners", "readonly BannerKaartProps[]", "De banners. Verplicht. Een lege lijst rendert niets (`null`); bij één banner verdwijnen Vorige, Volgende en de teller."],
    ["start", "number (standaard 0)", "Startindex, 0-gebaseerd; wordt begrensd tot 0 … aantal − 1."],
    ["vorigeLabel", "string (standaard \"Vorige advertentie\")", "Naam van de knop Vorige."],
    ["volgendeLabel", "string (standaard \"Volgende advertentie\")", "Naam van de knop Volgende."],
    ["label", "string (standaard \"Advertenties\")", "Toegankelijke naam van het carrouselgebied (`section` met `aria-label`)."],
    ["className", "string (standaard \"\")", "Extra klassen op het gebied."],
    ["teller (afgeleid)", "\"n van m\"", "Zichtbare tekst tussen de knoppen; de live-regio (`aria-live=\"polite\"`, alleen voor schermlezers) meldt \"Advertentie n van m\"."],
    ["rondgaan (afgeleid)", "gedrag", "Volgende op de laatste dia gaat naar de eerste; Vorige op de eerste gaat naar de laatste."],
    ["bediening (afgeleid)", "minstens 44 px", "De knoppen zijn `Knop` (secundair) en wrappen op een smal scherm; elke wissel mount de nieuwe `BannerKaart` opnieuw (`key`), zodat de vertoning daar wordt geteld."],
  ],
  staten: [
    staat(
      "Eerste dia",
      car("hidden", { start: 0 }),
      "Zoals het product nu doet: één dia, daaronder Vorige, *1 van 4* en Volgende. De andere dia's bestaan niet in de pagina (zoals in de code: alleen `huidig` wordt gerenderd). De dia is een vereenvoudigde `BannerKaart` (`role=note`, naam *Advertentie: titel*) met het label *Advertentie*, een beeld van 728 × 90, de titel en één actie. Weggelaten ten opzichte van het product: de uitlegknop *Waarom zie ik dit?* en de verberg-actie die daarachter staat.",
    ),
    staat(
      "Volgende dia via de knop",
      car("hidden", { start: 1 }),
      "Begint bij dia 2 (`start = 1`). Klik op *Volgende advertentie* of *Vorige advertentie*: de dia wisselt, de teller springt mee en de live-regio meldt de nieuwe stand. De nieuwe `BannerKaart` wordt bij elke wissel opnieuw gemount (`key`) en komt binnen met de bestaande `anim-tip`: 260 ms, zacht omhoog en in (4 px, schaal .98 naar 1), na 120 ms vertraging.",
    ),
    staat(
      "Positie in tekst en voor schermlezers",
      car("hidden", { start: 0, live: true }),
      "De teller *n van m* is de zichtbare positie; de live-regio erboven (hier zichtbaar gemaakt, in het product alleen voor schermlezers) meldt bij elke wissel *Advertentie n van m*. Klik op een knop en de melding verandert mee. Stippen of miniaturen bestaan nu niet: de positie staat alleen in tekst.",
    ),
    staat(
      "Eén dia (geen bediening)",
      car("hidden", { n: 1 }),
      "Bij één banner tonen Vorige, Volgende en de teller zich niet (`banners.length > 1`); alleen de dia en de verborgen live-regio blijven. Een lege lijst rendert niets.",
    ),
    staat(
      "Laatste dia, rondgaan en geen automatisch wisselen",
      car("hidden", { start: 3 }),
      "Begint bij de laatste dia (*4 van 4*). *Volgende advertentie* gaat terug naar de eerste, *Vorige advertentie* naar dia 3. Het component wisselt nooit zelf: er is geen timer, dus WCAG 2.2.2 (pauzeknop) is niet aan de orde. Bij elke wissel speelt wel de `anim-tip`-binnenkomst (260 ms). Die gaat uit met de instelling *Animaties uit* (`html.animaties-uit`) of *tips uit* (`data-anim-tips=uit`); `prefers-reduced-motion` wordt in het product bewust niet gevolgd (`animaties.css`).",
    ),
    staat(
      "Op een telefoon (320 px)",
      tel("Telefoon · 320 px", car("hidden", { start: 0 })),
      "Smal gebied: de knoppen en de teller staan in één rij die wrapt (`flex-wrap`, de teller tussen Vorige en Volgende, knoptekst breekt niet af); als de rij niet past, valt het laatste onderdeel naar de volgende regel. De knoppen blijven minstens 44 px hoog. Er is geen veegbeweging; bladeren gaat alleen met de knoppen.",
    ),
  ],
  verbeterpunten: [
    "Voorstel: een carrousel is een gangbaar patroon (de inventaris telt 6 bronfamilies) en de BannerCarrousel is de enige in onze code, maar zonder gebruiker. Een gedeeld component `Carrousel` (met `BannerCarrousel` als dunne laag erop) voorkomt dat het straks bij elk scherm met meerdere kaarten opnieuw wordt gebouwd.",
    "Voorstel: op een smal gebied de teller boven en de knoppen op de volle breedte zetten (zoals de varianten laten zien; het product wrapt nu één rij), en de dia een groep met `aria-roledescription` met de positie als naam geven in plaats van `role=\"note\"`.",
    "Voorstel: bladeren zonder knoppen mogelijk maken, zonder de knoppen te vervangen: veegbeweging met scroll-snap op een telefoon, en stippen of miniaturen die de positie tonen (een extra routebesturing, ook voor toetsenbord en schermlezer).",
    "Voorstel: nooit automatisch wisselen zonder zichtbare pauzeknop (WCAG 2.2.2), niet met `prefers-reduced-motion`, en belangrijke informatie nooit alleen in een latere dia zetten; de eerste dia moet het hele bericht dragen.",
  ],
};

export const varianten = [
  variant(
    "Zacht overvloeien",
    car("fade", { klasse: X + "fade" }),
    "Het product laat de nieuwe kaart binnenkomen met `anim-tip` (260 ms, omhoog en in) nadat de oude is verdwenen. Deze variant laat de oude en de nieuwe dia op dezelfde plek in 200 ms in elkaar overvloeien, zonder verschuiving en zonder leeg moment; de nieuwe dia is direct bruikbaar, de oude is `inert`. Klik op de knop rechtsboven (opnieuw afspelen) en je ziet één keer de overvloei naar dia 2 en terug. Familie *toestand wisselt*; de kandidaat-standaard.",
  ),
  variant(
    "Schuiven en vegen",
    car("schuif", { klasse: X + "schuif" }),
    "De dia's staan naast elkaar in een scroll-snap-rij: op een telefoon veeg je met een vinger; de rand van de volgende dia blijft in beeld als aanwijzing dat er meer is. Met de knoppen schuift de rij zacht naar de volgende dia. Na het vegen volgen teller en live-regio vanzelf. Met *beweging uit* springt de rij zonder overgang.",
  ),
  variant(
    "Stippen met glijdende markering",
    car("fade", { klasse: `${X}fade ${X}richting`, onder: stippen(4, 0) }),
    "Onder de dia staan vier stippen van 44 px aanraakoppervlak; een langwerpige markering glijdt naar de gekozen plek en de nieuwe dia schuift 16 px in vanuit de richting van de beweging. Elke stip heeft een naam (*Ga naar advertentie 3*) en `aria-current`. De positie staat daarnaast nog in tekst.",
  ),
  variant(
    "Voorbeeldstrook",
    car("fade", { klasse: X + "fade", onder: strook(4, 0) }),
    "Vier miniaturen met nummer onder de dia: de gekozen miniatuur krijgt een blauwe rand en tint (`aria-current`), zodat je ziet wat er is en direct kunt springen. Past bij een groter aantal dia's waar je wilt kunnen vergelijken.",
  ),
  variant(
    "Naastgelegen dia's zichtbaar",
    tel("Telefoon · veeg of tik", car("peek", { klasse: X + "peek" })),
    "Aan beide kanten piept de buurdia een stukje in beeld, lichter, zodat duidelijk is dat er meer is. De gekozen dia staat op volle sterkte. Veeg, of gebruik de knoppen; de buurdia's zijn niet bedienbaar tot ze gekozen zijn.",
  ),
  variant(
    "Pauzeerbare rondgang met voortgang",
    car("auto", {
      klasse: `${X}fade ${X}auto`,
      voor: `${segmenten(4, 0)}`,
      extra: "",
      onder: `<div class="${X}autobed"><button type="button" class="btn btn-secondary ${N}knop" data-ca-pauze>Automatisch wisselen starten</button><span class="${X}status" data-ca-status role="status">Automatisch wisselen staat uit. U bladert zelf.</span></div><p class="${X}reduceer">Beweging staat uit in uw systeem: er wisselt niets vanzelf.</p>`,
    }),
    "Automatisch wisselen staat uit tot u het aanzet (WCAG 2.2.2): de knop start en pauzeert, de vulling van het huidige segment toont de resterende tijd (6 s) en stopt bij aanwijzen of focus op de dia en bij de laatste dia. Het wisselt nooit met *beweging uit*. Nog niet in het product: de code kent geen timer.",
  ),
  variant(
    "Zijpijlen op een brede kolom",
    `<div class="${X}breed">${car("fade", { klasse: `${X}fade ${X}richting ${X}zij`, zij: true })}${tel("Telefoon · 320 px", car("fade", { klasse: `${X}fade ${X}richting ${X}zij`, zij: true }))}</div>`,
    "In een brede kolom (vanaf 520 px) staan ronde pijlen links en rechts van de dia en blijft onder de dia alleen de tekst *n van m*; op een telefoon vallen de pijlen weg en komen de knoppen met tekst terug. Aanwijzen kleurt de pijl, indrukken duwt hem 100 ms in.",
  ),
  variant(
    "Kaartstapel",
    car("kaarten", { klasse: X + "kaarten" }),
    "De volgende dia's liggen als randen achter de eerste, steeds iets lager en kleiner; bij een wissel schuift de stapel één plek door. Puur decoratief en bedoeld voor een bijzondere plek zoals een introductie; de inhoud van de achterste kaarten is verborgen en niet bedienbaar.",
  ),
];
