// Kandidaat-component Teller-badge: zeven sobere toestanden plus acht immersieve varianten.
// Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui (CLAUDE.md §2.1, §4.12).
// Alleen transform en opacity worden geanimeerd; een eindeloze animatie alleen bij de live-stip.
import { variant, staat } from "../runtime.mjs";

export const css = `
.nw-teller { display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px; background: var(--primary-container); color: #fff; font-size: .72rem; font-weight: 700; line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap; }
.nw-teller-aandacht { background: #b45309; }
.nw-teller-kritiek { background: #b91c1c; }
.nw-teller-neutraal { background: var(--surface-high); color: var(--primary); }
.nw-teller-punt { min-width: 10px; width: 10px; height: 10px; padding: 0; }
.nw-teller-op { position: absolute; top: -7px; right: -7px; min-width: 22px; height: 22px; border: 2px solid var(--surface-lowest); }
.nw-teller-op.nw-teller-punt { top: -3px; right: -3px; min-width: 14px; width: 14px; height: 14px; }
.nw-teller[hidden] { display: none; }
.nw-teller-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.nw-teller-ikoon { position: relative; display: inline-grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); cursor: pointer; }
.nw-teller-ikoon:hover { background: var(--surface-low); }
.nw-teller-ikoon svg, .nw-teller-item svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; flex: none; }
.nw-teller-ikoon:focus-visible, .nw-teller-item:focus-visible, .nw-teller-tab:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.nw-teller-focus { outline: 3px solid var(--secondary); outline-offset: 2px; }
.nw-teller-rij { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; min-width: 0; }
.nw-teller-cel { display: flex; flex-direction: column; align-items: center; gap: 8px; min-width: 64px; font-size: .76rem; color: var(--on-surface-variant); text-align: center; }
.nw-teller-menu { display: flex; flex-direction: column; gap: 2px; width: 100%; max-width: 300px; margin: 0; padding: 6px; list-style: none; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.nw-teller-item { display: flex; align-items: center; gap: 10px; box-sizing: border-box; width: 100%; min-height: 44px; padding: 0 10px; border: 0; border-radius: 8px; background: transparent; color: var(--on-surface); font: inherit; font-size: .9rem; text-align: left; text-decoration: none; cursor: pointer; }
.nw-teller-item .nw-teller { margin-left: auto; }
.nw-teller-item:hover { background: var(--surface-low); }
.nw-teller-item[aria-current] { background: var(--surface-low); color: var(--primary); font-weight: 600; }
.nw-teller-demo { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.nw-teller-stand { margin: 0; font-size: .84rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.nw-teller-demo .btn { min-height: 44px; padding: 0 12px; font-size: .84rem; }
.nw-teller-tel { width: 100%; max-width: 300px; margin: 0 auto; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); overflow: hidden; }
.nw-teller-tel-kop { padding: 10px 14px; font-size: .82rem; font-weight: 600; color: var(--primary); border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.nw-teller-tel-lijf { min-height: 96px; padding: 12px 14px; font-size: .8rem; color: var(--on-surface-variant); }
.nw-teller-balk { display: grid; grid-template-columns: repeat(5, minmax(44px, 1fr)); border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.nw-teller-tab { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 56px; padding: 4px 0; border: 0; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .68rem; cursor: pointer; }
.nw-teller-tab[aria-current="page"] { color: var(--primary); font-weight: 700; }
.nw-teller-tab svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.nw-teller-tab .nw-teller { position: absolute; top: 2px; left: calc(50% + 4px); min-width: 18px; height: 18px; padding: 0 5px; font-size: .66rem; border: 2px solid var(--surface-lowest); box-sizing: content-box; }
.nw-teller-tab .nw-teller-punt { min-width: 10px; width: 10px; height: 10px; padding: 0; top: 4px; }
/* varianten: gemeenschappelijk */
.im-x-teller-vak { width: 100%; max-width: 340px; min-width: 0; }
.im-x-teller-vak :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-teller-vak p { margin: 0; overflow-wrap: anywhere; }
.im-x-teller-stand { margin-top: 10px !important; font-size: .84rem; color: var(--on-surface-variant); }
.im-x-teller-vak .btn { min-height: 44px; padding: 0 12px; font-size: .84rem; }
.im-x-teller-bel { transform-origin: 50% 0; }
/* 1 pop */
.im-x-teller-pop .nw-teller-op { transform-origin: center; }
/* 2 overzicht */
.im-x-teller-uit { position: relative; min-height: 232px; }
.im-x-teller-paneel { position: absolute; top: 52px; left: 0; z-index: 2; box-sizing: border-box; width: min(100%, 280px); padding: 12px; border: 1px solid #c9d6f5; border-radius: 12px; background: linear-gradient(180deg, #f6f8ff, #fff); visibility: hidden; opacity: 0; transform: translateY(-6px); transition: opacity .25s, transform .3s cubic-bezier(.2, .8, .2, 1), visibility 0s .3s; }
.im-x-teller-open .im-x-teller-paneel { visibility: visible; opacity: 1; transform: none; transition-delay: 0s; }
.im-x-teller-paneel h4 { margin: 0 0 6px; font-size: .78rem; text-transform: uppercase; letter-spacing: .05em; color: var(--primary); }
.im-x-teller-paneel ul { display: flex; flex-direction: column; gap: 4px; margin: 0 0 8px; padding: 0; list-style: none; font-size: .86rem; }
.im-x-teller-paneel li { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 32px; }
/* 3 live */
.im-x-teller-ping::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: var(--primary-container); opacity: .5; animation: im-x-teller-ping 2.4s ease-out infinite; }
@keyframes im-x-teller-ping { 0% { transform: scale(1); opacity: .5; } 80%, 100% { transform: scale(2.8); opacity: 0; } }
.im-x-teller-live { display: flex; align-items: center; gap: 14px; }
.im-x-teller-live p { font-size: .88rem; }
.im-x-teller-live small { display: block; font-size: .76rem; color: var(--on-surface-variant); }
/* 4 verdeling */
.im-x-teller-kaart { padding: 6px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.im-x-teller-balkje { display: flex; gap: 3px; height: 6px; margin: 4px 10px 6px; }
.im-x-teller-balkje i { display: block; border-radius: 3px; transform-origin: left; }
.im-state.im-actief .im-x-teller-balkje i { animation: im-x-teller-groei .9s cubic-bezier(.2, .8, .2, 1) both; }
.im-state.im-actief .im-x-teller-balkje i:nth-child(2) { animation-delay: .12s; } .im-state.im-actief .im-x-teller-balkje i:nth-child(3) { animation-delay: .24s; }
@keyframes im-x-teller-groei { from { transform: scaleX(0); opacity: 0; } }
.im-x-teller-legenda { display: flex; flex-wrap: wrap; gap: 2px 12px; margin: 0 10px 6px; padding: 0; list-style: none; font-size: .76rem; color: var(--on-surface-variant); }
.im-x-teller-legenda li::before { content: ""; display: inline-block; width: 8px; height: 8px; margin-right: 5px; border-radius: 50%; background: var(--k, #316bf3); }
/* 5 onderbalk */
.im-x-teller-tab-weg .nw-teller { opacity: 0; transform: scale(.4); transition: opacity .25s, transform .3s cubic-bezier(.2, .8, .2, 1); }
.im-x-teller-tab-weg .nw-teller[hidden] { display: none; }
.im-x-teller-tabs .nw-teller-tab { font-size: .6rem; }
.im-x-teller-tabs .nw-teller-tab[aria-current="page"] { font-weight: 600; }
@media (max-width: 400px) { .im-x-teller-tel-ruimte { width: calc(100% + 12px); margin-inline: -6px; } }
/* 6 schuif */
.im-x-teller-schuif input[type="range"] { width: 100%; min-height: 44px; margin: 0; accent-color: #316bf3; }
.im-x-teller-schuif label { display: block; font-size: .8rem; color: var(--on-surface-variant); }
.im-x-teller-schuif .im-x-teller-vink { display: flex; align-items: center; gap: 8px; min-height: 44px; font-size: .84rem; color: var(--on-surface); }
.im-x-teller-schuif .im-x-teller-vink input { width: 20px; height: 20px; accent-color: #316bf3; }
.im-x-teller-schuif .nw-teller-rij { margin-bottom: 4px; }
.im-x-teller-uitvoer { font-size: .84rem; color: var(--on-surface-variant); }
/* 7 gekoppeld */
.im-x-teller-kop { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px 8px; }
.im-x-teller-kop h4 { margin: 0; font-size: .95rem; display: inline-flex; align-items: center; gap: 8px; }
.im-x-teller-kamer .nw-teller { transition: opacity .3s, transform .35s cubic-bezier(.2, .8, .2, 1); }
.im-x-teller-gelezen .nw-teller { opacity: 0; transform: scale(.4); }
.im-x-teller-gelezen { color: var(--on-surface-variant); }
.im-x-teller-voet { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px 10px; padding: 6px 4px 2px; }
/* 8 rollend */
.im-x-teller-rol { display: inline-grid; height: 1.2em; line-height: 1.2em; overflow: hidden; }
.im-x-teller-rol > span { grid-area: 1 / 1; text-align: center; }
.im-x-teller-knoppen { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
@media (prefers-reduced-motion: reduce) { .im-x-teller-paneel, .im-x-teller-tab-weg .nw-teller, .im-x-teller-kamer .nw-teller { transition: none; } }
`;

export const js = `(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = "cubic-bezier(.2,.8,.2,1)";
  const MAX = 99;
  const tekst = (n) => (n > MAX ? MAX + "+" : String(n));
  const meld = (n, enk, mv) => (n === 0 ? "Geen " + mv : n + " " + (n === 1 ? enk : mv));
  const pop = (el) => { if (!rustig && el && el.animate) el.animate([{ transform: "scale(.5)", opacity: 0 }, { transform: "scale(1.2)", opacity: 1, offset: .6 }, { transform: "scale(1)", opacity: 1 }], { duration: 420, easing: EASE }); };
  const zwaai = (el) => { if (!rustig && el && el.animate) el.animate([{ transform: "rotate(0)" }, { transform: "rotate(-14deg)", offset: .2 }, { transform: "rotate(10deg)", offset: .45 }, { transform: "rotate(-6deg)", offset: .7 }, { transform: "rotate(0)" }], { duration: 650, easing: "ease-out" }); };
  document.querySelectorAll("[data-im-x-teller-reset]").forEach((r) => { r._start = r.innerHTML; r._startN = r.dataset.n; });
  document.addEventListener("im-herspeel", (e) => { e.target.querySelectorAll("[data-im-x-teller-reset]").forEach((r) => { if (r._start != null) r.innerHTML = r._start; if (r._startN != null) r.dataset.n = r._startN; r.classList.remove("im-x-teller-open"); open.delete(r); }); });

  // Toestand 5: aantal ophogen en verlagen; bij nul verdwijnt de teller.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-nw-teller-act]");
    if (!k) return;
    const demo = k.closest(".nw-teller-demo");
    let n = Number(demo.dataset.n);
    const act = k.dataset.nwTellerAct;
    n = act === "plus" ? n + 1 : act === "min" ? Math.max(0, n - 1) : 0;
    demo.dataset.n = n;
    const badge = demo.querySelector(".nw-teller-op");
    badge.hidden = n === 0;
    badge.firstElementChild.textContent = tekst(n);
    demo.querySelector(".nw-teller-ikoon").setAttribute("aria-label", "Meldingen, " + (n === 0 ? "geen ongelezen" : n + " ongelezen"));
    demo.querySelector("[role=status]").textContent = meld(n, "ongelezen melding", "ongelezen meldingen");
    demo.querySelectorAll("[data-nw-teller-act=min],[data-nw-teller-act=alles]").forEach((b) => { b.disabled = n === 0; });
  });

  // Variant 1: nieuwe melding laat de teller poppen en de bel zwaaien.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-x-teller-nieuw]");
    if (!k) return;
    const root = k.closest(".im-x-teller-pop");
    const n = Number(root.dataset.n) + 1;
    root.dataset.n = n;
    const badge = root.querySelector(".nw-teller-op");
    root.querySelector(".im-x-teller-getal").textContent = tekst(n);
    root.querySelector(".nw-teller-ikoon").setAttribute("aria-label", "Meldingen, " + n + " ongelezen");
    root.querySelector(".im-x-teller-stand").textContent = n + " ongelezen meldingen";
    pop(badge); zwaai(root.querySelector(".im-x-teller-bel"));
  });

  // Variant 2: overzicht uitklappen met aria-expanded; Esc en buiten klikken sluiten.
  const open = new Set();
  const sluit = (root) => { open.delete(root); root.classList.remove("im-x-teller-open"); const b = root.querySelector("[data-im-x-teller-uit]"); if (b) b.setAttribute("aria-expanded", "false"); };
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-x-teller-uit]");
    if (!k && !open.size) return;
    open.forEach((r) => { if (!k || !r.contains(k)) sluit(r); });
    if (!k) return;
    const root = k.closest(".im-x-teller-uit");
    const nu = root.classList.toggle("im-x-teller-open");
    if (nu) open.add(root); else open.delete(root);
    k.setAttribute("aria-expanded", String(nu));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !open.size) return;
    [...open].forEach((r) => { sluit(r); const b = r.querySelector("[data-im-x-teller-uit]"); if (b) b.focus({ preventScroll: true }); });
  });

  // Variant 5: een tabblad kiezen wist de teller met een zachte overgang.
  document.addEventListener("click", (e) => {
    const tab = e.target.closest && e.target.closest(".im-x-teller-tabs .nw-teller-tab");
    if (!tab) return;
    const bar = tab.closest(".im-x-teller-tabs");
    bar.querySelectorAll(".nw-teller-tab").forEach((t) => { if (t === tab) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current"); });
    const badge = tab.querySelector(".nw-teller");
    if (badge && !badge.hidden) {
      tab.classList.add("im-x-teller-tab-weg");
      setTimeout(() => { badge.hidden = true; }, rustig ? 0 : 320);
    }
    tab.closest(".im-x-teller-vak").querySelector(".im-x-teller-stand").textContent = "Je bekijkt: " + tab.querySelector(".im-x-teller-naam").textContent + ". Tellers van andere tabs blijven staan.";
  });

  // Variant 6: schuif en stip-schakelaar tonen de drempels (0 verbergt, 99+ , alleen een stip).
  const teken6 = (root) => {
    const n = Number(root.querySelector("input[type=range]").value);
    const stip = root.querySelector("input[type=checkbox]").checked;
    const badge = root.querySelector(".nw-teller-op");
    const vorig = badge.dataset.n;
    badge.dataset.n = n + "|" + stip;
    badge.hidden = n === 0;
    badge.classList.toggle("nw-teller-punt", stip);
    badge.firstElementChild.textContent = stip ? "" : tekst(n);
    root.querySelector(".nw-teller-ikoon").setAttribute("aria-label", "Meldingen, " + (n === 0 ? "geen ongelezen" : (stip ? "nieuwe meldingen" : n + " ongelezen")));
    root.querySelector(".im-x-teller-uitvoer").textContent = n === 0 ? "Aantal 0: de teller is verborgen." : stip ? "Alleen een stip: er zijn ongelezen meldingen." : n > MAX ? "Aantal " + n + ": getoond als " + MAX + "+." : "Aantal " + n + ": getoond als " + n + ".";
    if (vorig && vorig !== badge.dataset.n && n > 0) pop(badge);
  };
  document.addEventListener("input", (e) => { const r = e.target.closest && e.target.closest(".im-x-teller-schuif"); if (r) teken6(r); });
  document.addEventListener("change", (e) => { const r = e.target.closest && e.target.closest(".im-x-teller-schuif"); if (r) teken6(r); });

  // Variant 7: kamers als gelezen markeren; het totaal volgt.
  const som = (root) => {
    let t = 0;
    root.querySelectorAll(".im-x-teller-kamer:not(.im-x-teller-gelezen)").forEach((k) => { t += Number(k.dataset.n); });
    const tot = root.querySelector(".im-x-teller-totaal");
    tot.hidden = t === 0;
    tot.firstElementChild.textContent = tekst(t);
    tot.querySelector(".nw-teller-sr").textContent = t + " ongelezen berichten in totaal";
    root.querySelector(".im-x-teller-stand").textContent = meld(t, "ongelezen bericht", "ongelezen berichten") + " in de Hub.";
  };
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest(".im-x-teller-kamer, [data-im-x-teller-alles]");
    if (!k) return;
    const root = k.closest(".im-x-teller-gekoppeld");
    if (k.matches("[data-im-x-teller-alles]")) root.querySelectorAll(".im-x-teller-kamer").forEach((x) => x.classList.add("im-x-teller-gelezen"));
    else k.classList.add("im-x-teller-gelezen");
    root.querySelectorAll(".im-x-teller-gelezen .nw-teller").forEach((b) => { b.setAttribute("aria-hidden", "true"); });
    som(root);
    pop(root.querySelector(".im-x-teller-totaal"));
  });

  // Variant 8: het getal rolt naar het nieuwe cijfer.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-x-teller-rol]");
    if (!k) return;
    const root = k.closest(".im-x-teller-rolbak");
    const dir = k.dataset.imXTellerRol === "plus" ? 1 : -1;
    const n = Math.max(1, Number(root.dataset.n) + dir);
    if (n === Number(root.dataset.n)) return;
    root.dataset.n = n;
    const rol = root.querySelector(".im-x-teller-rol");
    while (rol.children.length > 1) rol.firstElementChild.remove();
    const oud = rol.lastElementChild;
    const nieuw = document.createElement("span");
    nieuw.textContent = tekst(n);
    rol.appendChild(nieuw);
    if (rustig || !nieuw.animate) oud.remove();
    else {
      const a = oud.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(" + (-100 * dir) + "%)", opacity: 0 }], { duration: 380, easing: EASE, fill: "forwards" });
      a.onfinish = () => oud.remove();
      nieuw.animate([{ transform: "translateY(" + (100 * dir) + "%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: EASE });
    }
    root.querySelector(".nw-teller-sr").textContent = n + " ongelezen berichten";
    root.querySelector("[role=status]").textContent = n + " ongelezen berichten";
  });
})();`;

const ico = {
  bel: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>`,
  inbox: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 13l2-8h12l2 8v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/></svg>`,
  bank: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 10l8-6 8 6"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8M4 20h16"/></svg>`,
  scan: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 8V5h3M17 4h3v3M20 16v3h-3M7 20H4v-3M4 12h16"/></svg>`,
  overzicht: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="4" width="7" height="9" rx="1"/><rect x="13" y="4" width="7" height="5" rx="1"/><rect x="13" y="11" width="7" height="9" rx="1"/><rect x="4" y="15" width="7" height="5" rx="1"/></svg>`,
  code: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21M17 12v3M20 12v2"/></svg>`,
  hub: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5h16v11H9l-5 4z"/></svg>`,
  meer: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/></svg>`,
};
const getal = (n) => (n > 99 ? "99+" : String(n));
// teller met zichtbaar getal (verborgen voor schermlezers) en een spraaktekst; nul geeft niets
const teller = (n, o = {}) => (n <= 0 ? "" : `<span class="nw-teller${o.toon ? " nw-teller-" + o.toon : ""}${o.op ? " nw-teller-op" : ""}"><span aria-hidden="true">${getal(n)}</span><span class="nw-teller-sr">${o.sr}</span></span>`);
const punt = (sr, o = {}) => `<span class="nw-teller nw-teller-punt${o.op ? " nw-teller-op" : ""}"><span class="nw-teller-sr">${sr}</span></span>`;
const ikoon = (n, label, o = {}) => `<button type="button" class="nw-teller-ikoon${o.focus ? " nw-teller-focus" : ""}" aria-label="${label}">${ico.bel}${n > 0 ? `<span class="nw-teller nw-teller-op" aria-hidden="true">${getal(n)}</span>` : ""}</button>`;
const item = (icoonSvg, naam, badge, o = {}) => `<li><a class="nw-teller-item" href="#teller"${o.actief ? ' aria-current="page"' : ""}>${icoonSvg}<span>${naam}</span>${badge}</a></li>`;

export const sectie = {
  titel: "Teller-badge",
  doel: "Een klein rond of ovaal label dat een aantal toont: ongelezen meldingen op een bel, open taken in een menu-item, nieuwe berichten in de Hub. Hij kapt af op 99+, verdwijnt bij nul en kent een variant zonder getal (alleen een stip). Het getal is nooit het enige: schermlezers krijgen een zin zoals *3 ongelezen meldingen*. Nog geen component in packages/ui; nu 8 bestanden met een eigen teller (`UnreadPill` in `apps/web/src/gemeenschap/componenten.tsx`, `nav-teller` in `apps/mobiel/src/App.tsx` en de teller in `MeldingenBel`).",
  props: [
    ["aantal", "number", "Het aantal. Bij 0 (of negatief) rendert het component niets; geen *0*-badge."],
    ["max", "number", "Standaard 99. Daarboven staat `99+`; de spraaktekst noemt het echte aantal of *meer dan 99*."],
    ["label", "string", "Verplicht. De spraaktekst, bijvoorbeeld *ongelezen meldingen*; het component maakt er *3 ongelezen meldingen* van. Het zichtbare getal is `aria-hidden`."],
    ["toon", "'standaard' | 'neutraal' | 'aandacht' | 'kritiek'", "Kleur van de vulling. De betekenis zit ook in de spraaktekst, nooit alleen in de kleur."],
    ["punt", "boolean", "Alleen een stip zonder getal, met dezelfde verplichte spraaktekst (bijvoorbeeld *nieuwe meldingen*)."],
    ["op", "'icoon' | 'menu-item'", "Plaatsing: rechtsboven op een icoon (met een rand in de achtergrondkleur) of rechts in een menu-item."],
  ],
  staten: [
    staat("Getal op een icoon", `<div class="nw-teller-rij">${ikoon(3, "Meldingen, 3 ongelezen")}${ikoon(12, "Meldingen, 12 ongelezen", { focus: true })}</div>`, "De knop heeft de naam <em>Meldingen, 3 ongelezen</em>; het getal zelf is <code>aria-hidden</code>. Rechts staat dezelfde knop met zichtbare focusring. De teller heeft een rand in de achtergrondkleur, zodat hij los van het icoon leest."),
    staat("Op een menu-item", `<ul class="nw-teller-menu" aria-label="Hoofdmenu">${item(ico.inbox, "Inbox", teller(12, { sr: "12 ongelezen berichten" }), { actief: true })}${item(ico.bank, "Bank", teller(4, { toon: "neutraal", sr: "4 mutaties om te beoordelen" }))}${item(ico.scan, "Scaninbox", "")}</ul>`, "De naam van de link wordt <em>Inbox 12 ongelezen berichten</em>. Staat er niets te doen (Scaninbox), dan is er ook geen badge."),
    staat("99+", `<div class="nw-teller-rij"><div class="nw-teller-cel">${ikoon(99, "Meldingen, 99 ongelezen")}<span>99</span></div><div class="nw-teller-cel">${ikoon(124, "Meldingen, meer dan 99 ongelezen")}<span>124 wordt 99+</span></div></div>`, "Boven <code>max</code> staat <em>99+</em> en groeit de badge in de breedte mee in plaats van de tekst af te knippen. De spraaktekst zegt <em>meer dan 99</em>."),
    staat("Stip zonder getal", `<div class="nw-teller-rij"><div class="nw-teller-cel"><span class="nw-teller-ikoon" style="cursor:default">${ico.bel}${punt("Nieuwe meldingen", { op: true })}</span><span>Alleen een stip</span></div></div>`, "Voor een plek waar het aantal er niet toe doet of niet bekend is. De stip draagt dezelfde spraaktekst, hier <em>Nieuwe meldingen</em>."),
    staat("Nul verbergt", `<div class="nw-teller-demo" data-n="3"><div class="nw-teller-rij"><button type="button" class="nw-teller-ikoon" aria-label="Meldingen, 3 ongelezen">${ico.bel}<span class="nw-teller nw-teller-op"><span>3</span></span></button><button type="button" class="btn btn-secondary" data-nw-teller-act="plus">Nieuwe melding</button></div><div class="nw-teller-rij"><button type="button" class="btn btn-secondary" data-nw-teller-act="min">Eén gelezen</button><button type="button" class="btn btn-text" data-nw-teller-act="alles">Alles gelezen</button></div><p class="nw-teller-stand" role="status">3 ongelezen meldingen</p></div>`, "Probeer de knoppen: bij nul verdwijnt de badge helemaal en meldt de statusregel <em>Geen ongelezen meldingen</em>."),
    staat("Aandacht en kritiek", `<ul class="nw-teller-menu" aria-label="Taken">${item(ico.inbox, "Berichten", teller(5, { sr: "5 ongelezen berichten" }))}${item(ico.bank, "Facturen", teller(2, { toon: "aandacht", sr: "2 facturen vervallen binnen drie dagen" }))}${item(ico.bel, "Betalingen", teller(1, { toon: "kritiek", sr: "1 betaling mislukt" }))}</ul>`, "Standaard, aandacht en kritiek. De kleur is een extra signaal; wat er aan de hand is staat in de spraaktekst en in de naam van het menu-item."),
    staat("Telefoon: onderbalk", `<div class="nw-teller-tel"><div class="nw-teller-tel-kop">Overzicht</div><div class="nw-teller-tel-lijf">Vier scans wachten op koppeling; in de Hub staan veel ongelezen berichten.</div><nav class="nw-teller-balk" aria-label="Hoofdmenu"><button type="button" class="nw-teller-tab" aria-current="page">${ico.overzicht}<span>Overzicht</span></button><button type="button" class="nw-teller-tab">${ico.scan}<span>Scannen</span>${teller(4, { sr: "4 scans wachten" })}</button><button type="button" class="nw-teller-tab">${ico.code}<span>Code</span></button><button type="button" class="nw-teller-tab">${ico.hub}<span>Hub</span>${teller(124, { sr: "meer dan 99 ongelezen berichten" })}</button><button type="button" class="nw-teller-tab">${ico.meer}<span>Meer</span>${punt("Nieuw: update beschikbaar")}</button></nav></div>`, "De onderbalk heeft dezelfde vijf tabbladen als de mobiele metgezel-app (Overzicht, Scannen, Code, Hub, Meer). De tellers staan rechtsboven op het icoon; 99+ en de stip blijven binnen het tabblad en elk tabblad is 56 px hoog."),
  ],
  verbeterpunten: [
    "Acht losse tellers (`UnreadPill`, `nav-teller`, `MeldingenBel`) hebben elk eigen afronding, afmeting en afkapping; één component geeft overal hetzelfde 99+ en dezelfde maat.",
    "Nu is het getal soms het enige dat een schermlezer hoort. Met een verplicht `label` wordt het altijd een zin zoals *3 ongelezen meldingen*, en de stip heeft ook een tekst.",
    "Nul wordt op elke plek anders opgelost (soms *0*, soms niets); één component verbergt bij nul, zodat het zijmenu, de bovenbalk en het meldingencentrum zich gelijk gedragen.",
  ],
};

const bar = (k, w) => `<i style="flex:${w};background:${k}"></i>`;

export const varianten = [
  variant(
    "Pop en zwaaiende bel",
    `<div class="im-x-teller-vak"><div class="im-x-teller-pop" data-n="3" data-im-x-teller-reset><div class="nw-teller-rij"><button type="button" class="nw-teller-ikoon" aria-label="Meldingen, 3 ongelezen"><span class="im-x-teller-bel" style="display:inline-grid">${ico.bel}</span><span class="nw-teller nw-teller-op" aria-hidden="true"><span class="im-x-teller-getal">3</span></span></button><button type="button" class="btn btn-secondary" data-im-x-teller-nieuw>Nieuwe melding</button></div><p class="im-x-teller-stand" role="status">3 ongelezen meldingen</p></div></div>`,
    "Een nieuwe melding laat de teller kort groeien en terugveren en de bel eenmaal zwaaien. Klik op de knop; de statusregel leest het nieuwe aantal voor en de naam van de knop volgt.",
  ),
  variant(
    "Uitgeklapt overzicht",
    `<div class="im-x-teller-vak im-x-teller-uit" data-im-x-teller-reset><button type="button" class="nw-teller-ikoon" data-im-x-teller-uit aria-expanded="false" aria-controls="im-x-teller-paneel-1" aria-label="Meldingen, 7 ongelezen">${ico.bel}<span class="nw-teller nw-teller-op" aria-hidden="true">7</span></button><div id="im-x-teller-paneel-1" class="im-x-teller-paneel" role="group" aria-label="Ongelezen meldingen"><h4>Ongelezen</h4><ul><li><span>Factuur 2026-0412 betaald</span>${teller(1, { toon: "neutraal", sr: "1 melding" })}</li><li><span>Nieuw afschrift ING</span>${teller(4, { toon: "neutraal", sr: "4 mutaties" })}</li><li><span>Btw-aangifte Q4 klaar</span>${teller(2, { toon: "aandacht", sr: "2 controlepunten" })}</li></ul><button type="button" class="btn btn-secondary">Alle meldingen bekijken</button></div></div>`,
    "De teller opent een zacht overzicht met de verdeling per soort. De knop heeft <code>aria-expanded</code> en <code>aria-controls</code>; Esc of buiten klikken sluit en zet de focus terug.",
  ),
  variant(
    "Zachte puls voor live",
    `<div class="im-x-teller-vak"><div class="im-x-teller-live"><button type="button" class="nw-teller-ikoon" aria-label="Experthulp, 1 nieuwe aanvraag">${ico.bel}<span class="nw-teller nw-teller-punt nw-teller-op im-x-teller-ping" aria-hidden="true"></span></button><p>Een klant wacht in Experthulp<small>Nieuwe aanvraag, nog niet geopend</small></p><span class="nw-teller-sr" role="status">1 nieuwe aanvraag</span></div></div>`,
    "Een stip met een rustige ring die om de 2,4 seconden uitzet, alleen voor iets dat nu live wacht. Alleen schaal en doorzichtigheid; bij minder beweging staat de stip stil.",
  ),
  variant(
    "Verdeling naar ernst",
    `<div class="im-x-teller-vak"><div class="im-x-teller-kaart"><a class="nw-teller-item" href="#teller">${ico.bel}<span>Meldingen</span>${teller(7, { sr: "7 ongelezen meldingen, waarvan 1 kritiek en 2 aandacht" })}</a><div class="im-x-teller-balkje" aria-hidden="true">${bar("#b91c1c", 1)}${bar("#b45309", 2)}${bar("#316bf3", 4)}</div><ul class="im-x-teller-legenda"><li style="--k:#b91c1c">1 kritiek</li><li style="--k:#b45309">2 aandacht</li><li style="--k:#316bf3">4 info</li></ul></div></div>`,
    "Onder het totaal laat een dun balkje zien hoe de meldingen over de soorten verdeeld zijn; het groeit één keer in beeld. De verdeling staat ook als tekst en in de spraaktekst, dus niet alleen als kleur.",
  ),
  variant(
    "Onderbalk wist de teller",
    `<div class="im-x-teller-vak"><div class="nw-teller-tel im-x-teller-tel-ruimte" data-im-x-teller-reset><div class="nw-teller-tel-kop">Boekhouder</div><nav class="nw-teller-balk im-x-teller-tabs" aria-label="Hoofdmenu"><button type="button" class="nw-teller-tab" aria-current="page">${ico.overzicht}<span class="im-x-teller-naam">Overzicht</span></button><button type="button" class="nw-teller-tab">${ico.scan}<span class="im-x-teller-naam">Scannen</span>${teller(4, { sr: "4 scans wachten" })}</button><button type="button" class="nw-teller-tab">${ico.code}<span class="im-x-teller-naam">Code</span></button><button type="button" class="nw-teller-tab">${ico.hub}<span class="im-x-teller-naam">Hub</span>${teller(12, { sr: "12 ongelezen berichten" })}</button><button type="button" class="nw-teller-tab">${ico.meer}<span class="im-x-teller-naam">Meer</span>${punt("Nieuw: update beschikbaar")}</button></nav></div><p class="im-x-teller-stand" role="status">Tik op een tabblad om de teller te zien verdwijnen.</p></div>`,
    "Telefoonvorm met dezelfde vijf tabbladen als de metgezel-app, 56 px hoog. Een tabblad kiezen zet <code>aria-current</code> en laat de teller van dat tabblad zacht krimpen en verdwijnen; de andere tellers blijven staan.",
  ),
  variant(
    "Schuif met drempels",
    `<div class="im-x-teller-vak im-x-teller-schuif" data-im-x-teller-reset><div class="nw-teller-rij"><button type="button" class="nw-teller-ikoon" aria-label="Meldingen, 3 ongelezen">${ico.bel}<span class="nw-teller nw-teller-op"><span>3</span></span></button></div><label for="im-x-teller-aantal-1">Aantal ongelezen (0 tot 150)</label><input id="im-x-teller-aantal-1" type="range" min="0" max="150" step="1" value="3"><label class="im-x-teller-vink" for="im-x-teller-stip-1"><input id="im-x-teller-stip-1" type="checkbox">Alleen een stip tonen</label><p class="im-x-teller-uitvoer" role="status">Aantal 3: getoond als 3.</p></div>`,
    "Sleep de schuif om de drempels te zien: bij 0 verdwijnt de badge, vanaf 100 staat er 99+. Met de schakelaar wordt het een stip. Elke wijziging laat de badge kort terugveren; de uitleg eronder wordt voorgelezen.",
  ),
  variant(
    "Gekoppelde tellers",
    `<div class="im-x-teller-vak"><div class="im-x-teller-gekoppeld nw-teller-menu" style="max-width:none" data-im-x-teller-reset><div class="im-x-teller-kop"><h4>Hub <span class="nw-teller im-x-teller-totaal"><span aria-hidden="true">16</span><span class="nw-teller-sr">16 ongelezen berichten in totaal</span></span></h4></div><button type="button" class="nw-teller-item im-x-teller-kamer" data-n="3"><span>Btw-vragen</span>${teller(3, { sr: "3 ongelezen" })}</button><button type="button" class="nw-teller-item im-x-teller-kamer" data-n="1"><span>Experthulp</span>${teller(1, { sr: "1 ongelezen" })}</button><button type="button" class="nw-teller-item im-x-teller-kamer" data-n="12"><span>Algemeen</span>${teller(12, { toon: "neutraal", sr: "12 ongelezen" })}</button><div class="im-x-teller-voet"><span class="im-x-teller-stand" role="status" style="margin:0!important">16 ongelezen berichten in de Hub.</span><button type="button" class="btn btn-text" data-im-x-teller-alles>Alles gelezen</button></div></div></div>`,
    "Een kamer openen markeert hem als gelezen: zijn teller krimpt weg en het totaal bovenin rekent mee en veert terug. Klik op een kamer of op <em>Alles gelezen</em>; opnieuw afspelen zet alles terug.",
  ),
  variant(
    "Rollend getal",
    `<div class="im-x-teller-vak"><div class="im-x-teller-rolbak" data-n="12" data-im-x-teller-reset><ul class="nw-teller-menu" style="max-width:none"><li><div class="nw-teller-item">${ico.inbox}<span>Inbox</span><span class="nw-teller"><span class="im-x-teller-rol" aria-hidden="true"><span>12</span></span><span class="nw-teller-sr">12 ongelezen berichten</span></span></div></li></ul><div class="im-x-teller-knoppen"><button type="button" class="btn btn-secondary" data-im-x-teller-rol="plus">Bericht erbij</button><button type="button" class="btn btn-secondary" data-im-x-teller-rol="min">Bericht gelezen</button></div><p class="im-x-teller-stand" role="status">12 ongelezen berichten</p></div></div>`,
    "Het getal rolt omhoog bij een nieuw bericht en omlaag bij een gelezen bericht, in plaats van direct te wisselen. Alleen transform en opacity binnen een afgeknipt vakje; de nieuwe stand wordt voorgelezen.",
  ),
];
