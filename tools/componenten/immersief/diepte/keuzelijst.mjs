// Twee varianten met diepte voor Keuzelijst. Ontwerpverkenning (status ONTWERP), geen implementatie in packages/ui.
// Hoogteniveaus: verzonken veld (kuil), opgetild veld bij focus 2, zwevende lijst 3.
import { diepte } from "../runtime.mjs";

const P = "im-d-keuzelijst";
const vink = `<svg class="${P}-vink" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const pijl = `<svg class="${P}-pijl" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6l6-6"/></svg>`;

// ---------- Variant A: verzonken veld dat bij focus omhoog komt (native select blijft de basis) ----------
const A = `<div class="${P}-a" data-im-dkl-a>
<div class="field"><label class="label" for="${P}-a1">Btw-code</label><span class="${P}-put"><select class="input" id="${P}-a1"><option>Hoog 21%</option><option>Laag 9%</option><option>Nul 0%</option></select></span><p class="hint">Aanwijzen of focus tilt het veld op.</p></div>
<div class="field"><label class="label" for="${P}-a2">Relatie</label><span class="${P}-put"><select class="input" id="${P}-a2" aria-invalid="true" aria-describedby="${P}-a2f"><option>Kies een relatie</option><option>Studio Noorderlicht</option></select></span><p class="error" id="${P}-a2f">Kies een relatie.</p></div>
</div>`;

// ---------- Variant B: zwevende lijst (select-only combobox) ----------
const OPTIES = [["Hoog 21%", "HOOG-21"], ["Laag 9%", "LAAG-09"], ["Nul 0% export", "NUL-EXPORT"], ["Verlegd", "VERLEGD-NL"]];
const B = (() => {
  const opts = OPTIES.map(([n, c], i) => `<li role="option" id="${P}-b-o${i}" class="${P}-opt" aria-selected="${i === 1 ? "true" : "false"}"><span class="${P}-optnaam">${n}</span><span class="${P}-code">${c}</span>${vink}</li>`).join("");
  return `<div class="${P}-b ${P}-open" data-im-dkl-b>
<div class="field"><span class="label" id="${P}-b-l">Btw-code</span><div class="${P}-anker"><button type="button" class="${P}-knop" id="${P}-b-k" data-start role="combobox" aria-haspopup="listbox" aria-expanded="true" aria-controls="${P}-b-lijst" aria-labelledby="${P}-b-l ${P}-b-k"><span class="${P}-waarde">Laag 9%</span>${pijl}</button><ul class="${P}-lijst" id="${P}-b-lijst" role="listbox" aria-labelledby="${P}-b-l">${opts}</ul></div></div>
<div class="field ${P}-onder"><label class="label" for="${P}-b-oms">Omschrijving</label><input class="input" id="${P}-b-oms" value="Kantoorartikelen"></div>
<p class="${P}-status" role="status"></p>
</div>`;
})();

export const css = `
.${P}-a, .${P}-b { --n1: 0 1px 2px rgba(15,42,92,.08), 0 1px 3px rgba(15,42,92,.10); --n2: 0 2px 4px rgba(15,42,92,.08), 0 4px 12px rgba(15,42,92,.12); --n3: 0 4px 8px rgba(15,42,92,.09), 0 12px 28px rgba(15,42,92,.14);
  width: 100%; max-width: 300px; min-width: 0; margin-bottom: 8px; padding: 6px 6px 14px; text-align: left; }
.${P}-a .field, .${P}-b .field { margin-bottom: 12px; }
.${P}-a .hint, .${P}-a .error { overflow-wrap: break-word; hyphens: manual; }
/* variant A: de kuil is een binnenschaduw bovenaan; bij focus of aanwijzen komt het veld naar niveau 2 */
.${P}-put { position: relative; display: block; border-radius: 6px; transition: transform .22s cubic-bezier(.2,.8,.2,1); }
.${P}-put .input { position: relative; appearance: none; padding-right: 36px; background-color: var(--surface-low); transition: background-color .2s; }
.${P}-put::before { content: ""; position: absolute; inset: 0; z-index: 1; border-radius: inherit; box-shadow: inset 0 2px 3px rgba(15,42,92,.14), inset 0 1px 1px rgba(15,42,92,.10); pointer-events: none; transition: opacity .22s; }
.${P}-put::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; box-shadow: var(--n2); opacity: 0; pointer-events: none; transition: opacity .22s; }
.${P}-put:hover, .${P}-put:focus-within { transform: translateY(-2px); }
.${P}-put:hover::before, .${P}-put:focus-within::before { opacity: 0; }
.${P}-put:hover::after, .${P}-put:focus-within::after { opacity: 1; }
.${P}-put:hover .input, .${P}-put:focus-within .input { background-color: var(--surface-lowest); }
.${P}-put:active { transform: translateY(0); }
.${P}-put:active::before { opacity: 1; }
.${P}-put:active::after { opacity: 0; }
.${P}-put .input:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
/* het pijltje: een eigen vlak op het veld, zonder het select zelf te veranderen */
.${P}-put { --pijl: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23707a8f' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6l6-6'/%3E%3C/svg%3E"); }
.${P}-put .input { background-image: var(--pijl); background-repeat: no-repeat; background-position: right 12px center; background-size: 14px; }
/* variant B: de knop ligt op niveau 1, de lijst zweeft op niveau 3 */
.${P}-b { min-height: 360px; }
.${P}-b .${P}-onder { margin-top: 156px; }
.${P}-anker { position: relative; }
.${P}-knop { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; box-shadow: var(--n1); transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.${P}-knop::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; box-shadow: var(--n2); opacity: 0; pointer-events: none; transition: opacity .2s; }
.${P}-knop:hover, .${P}-knop[aria-expanded="true"] { transform: translateY(-1px); }
.${P}-knop:hover::after, .${P}-knop[aria-expanded="true"]::after { opacity: 1; }
.${P}-knop:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${P}-waarde { min-width: 0; overflow-wrap: break-word; }
.${P}-pijl, .${P}-vink { width: 16px; height: 16px; flex: none; fill: none; stroke: var(--primary); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.${P}-knop[aria-expanded="true"] .${P}-pijl { transform: rotate(180deg); }
.${P}-lijst { position: absolute; top: calc(100% + 6px); left: 0; right: 0; z-index: 5; margin: 0; padding: 4px; list-style: none; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: var(--n3); transform-origin: top center; }
.${P}-lijst[hidden] { display: none; }
.${P}-open .${P}-lijst { animation: ${P}-op .26s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${P}-op { from { opacity: 0; transform: scale(.96) translateY(-6px); } }
.${P}-opt { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 6px 10px; border-radius: 6px; cursor: pointer; font-size: .92rem; }
.${P}-optnaam { flex: 1; min-width: 0; overflow-wrap: break-word; }
.${P}-code { flex: none; padding: 1px 5px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-low); color: var(--on-surface-variant); font: .7rem var(--mono); }
.${P}-vink { visibility: hidden; }
.${P}-opt[aria-selected="true"] { color: var(--primary); font-weight: 600; }
.${P}-opt[aria-selected="true"] .${P}-vink { visibility: visible; }
.${P}-opt.${P}-actief { background: var(--surface-low); box-shadow: inset 0 0 0 2px var(--secondary); }
.${P}-onder { transition: opacity .25s; }
.${P}-open .${P}-onder { opacity: .5; }
.${P}-status { margin: 0; min-height: 1.2em; color: var(--primary); font-size: .8rem; font-weight: 600; overflow-wrap: break-word; }
/* donker: een hoger vlak is hier lichter (surface-low/container), de kuil een donkere binnenrand en de lijst een lichter vlak met lichtere rand */
:root[data-theme="dark"] .${P}-put .input { background-color: var(--surface-lowest); }
:root[data-theme="dark"] .${P}-put:hover .input, :root[data-theme="dark"] .${P}-put:focus-within .input { background-color: var(--surface-container); border-color: var(--outline); }
:root[data-theme="dark"] .${P}-put::before { box-shadow: inset 0 2px 3px rgba(0,0,0,.65), inset 0 1px 0 rgba(0,0,0,.7), inset 0 -1px 0 rgba(255,255,255,.06); }
:root[data-theme="dark"] .${P}-put::after, :root[data-theme="dark"] .${P}-knop::after { box-shadow: 0 2px 4px rgba(0,0,0,.5), 0 4px 12px rgba(0,0,0,.45); }
:root[data-theme="dark"] .${P}-knop { box-shadow: 0 1px 2px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.4); }
:root[data-theme="dark"] .${P}-lijst { background: var(--surface-low); border-color: var(--outline); box-shadow: 0 4px 8px rgba(0,0,0,.5), 0 12px 28px rgba(0,0,0,.5); }
:root[data-theme="dark"] .${P}-opt.${P}-actief { background: var(--surface-container); }
@media (prefers-reduced-motion: reduce) {
  .${P}-open .${P}-lijst { animation: none; }
  .${P}-put, .${P}-put::before, .${P}-put::after, .${P}-knop, .${P}-knop::after, .${P}-onder { transition: none; }
}
`;

function motor(P) {
  const R = "[data-im-dkl-b]";
  const open = new Set();
  const kn = (r) => r.querySelector("." + P + "-knop");
  const li = (r) => r.querySelector("." + P + "-lijst");
  const opts = (r) => [...li(r).querySelectorAll("[role=option]")];
  const meld = (r, t) => { r.querySelector("." + P + "-status").textContent = t; };
  function actief(r, o) {
    opts(r).forEach((x) => x.classList.toggle(P + "-actief", x === o));
    if (o) kn(r).setAttribute("aria-activedescendant", o.id); else kn(r).removeAttribute("aria-activedescendant");
  }
  function sluit(r, focus) {
    kn(r).setAttribute("aria-expanded", "false");
    li(r).hidden = true;
    r.classList.remove(P + "-open");
    actief(r, null);
    open.delete(r);
    if (focus) kn(r).focus({ preventScroll: true });
  }
  function opent(r, o) {
    li(r).hidden = false;
    kn(r).setAttribute("aria-expanded", "true");
    r.classList.add(P + "-open");
    open.add(r);
    actief(r, o || opts(r).find((x) => x.getAttribute("aria-selected") === "true") || opts(r)[0]);
  }
  function kies(r, o) {
    opts(r).forEach((x) => x.setAttribute("aria-selected", x === o ? "true" : "false"));
    r.querySelector("." + P + "-waarde").textContent = o.querySelector("." + P + "-optnaam").textContent;
    meld(r, "Gekozen: " + o.querySelector("." + P + "-optnaam").textContent + " (voorbeeld; er wordt niets opgeslagen).");
    sluit(r, true);
  }
  document.querySelectorAll(R).forEach((r) => { if (r.classList.contains(P + "-open")) { open.add(r); actief(r, opts(r).find((x) => x.getAttribute("aria-selected") === "true")); } });

  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null;
    if (!t || t.closest(".im-herspeel")) return;
    const r = t.closest(R);
    for (const x of [...open]) if (x !== r) sluit(x, false);
    if (!r) return;
    if (t.closest("." + P + "-knop")) { if (open.has(r)) sluit(r, false); else opent(r); return; }
    const o = t.closest("[role=option]");
    if (o) kies(r, o);
  });
  document.addEventListener("mouseover", (e) => {
    const o = e.target.closest && e.target.closest("[data-im-dkl-b] [role=option]");
    if (o) actief(o.closest(R), o);
  });
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    const r = t.closest && t.closest(R);
    if (!r || !t.closest("." + P + "-knop")) return;
    const l = opts(r), a = l.findIndex((x) => x.classList.contains(P + "-actief"));
    const aan = open.has(r);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!aan) { opent(r); return; }
      actief(r, l[(a + (e.key === "ArrowDown" ? 1 : l.length - 1)) % l.length]);
    } else if (e.key === "Home" || e.key === "End") { if (aan) { e.preventDefault(); actief(r, l[e.key === "Home" ? 0 : l.length - 1]); } }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (aan && a >= 0) kies(r, l[a]); else opent(r); }
    else if (e.key === "Escape" && aan) { e.preventDefault(); sluit(r, true); }
    else if (e.key === "Tab" && aan) sluit(r, false);
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll(R).forEach((r) => { sluit(r, false); meld(r, ""); void r.offsetWidth; opent(r); });
    e.target.querySelectorAll("[data-im-dkl-a] select").forEach((s) => { s.blur(); });
  });
}
export const js = `(${motor.toString()})(${JSON.stringify(P)});`;

export const varianten = [
  diepte(
    "Verzonken veld dat bij focus omhoog komt",
    A,
    "Het veld ligt in rust in een kuil: een fijne binnenschaduw bovenaan. Aanwijzen of focus tilt het veld een stap omhoog (niveau 2) en maakt het lichter; indrukken zet het terug. Alleen opacity en transform bewegen. De native keuzelijst blijft de basis; de foutmelding staat ook als tekst.",
  ),
  diepte(
    "Zwevende lijst op een eigen laag",
    B,
    "De knop ligt op niveau 1 en de lijst zweeft op niveau 3 boven het volgende veld, dat dan op de achtergrond komt. Pijl omhoog en omlaag, Enter, Esc en een klik naast de lijst werken; de gekozen optie heeft een vinkje en dikgedrukte tekst. Bedoeld voor korte, vaste lijsten zoals btw-codes.",
  ),
];
