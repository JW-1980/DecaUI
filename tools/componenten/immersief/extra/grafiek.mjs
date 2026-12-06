// Aanvullende immersieve varianten van Grafiek. Klassen: .im-x-grafiek-
import { variant } from "../runtime.mjs";

const p = "im-x-grafiek-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}kader { position: relative; width: 100%; max-width: 330px; min-width: 0; min-height: 140px; padding: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: #fff; text-align: left; overflow-wrap: anywhere; }
.${p}kader svg { display: block; width: 100%; height: auto; overflow: visible; }
.${p}maanden { display: grid; grid-template-columns: repeat(6, 16%); margin: 2px 0 0 1.667%; padding: 0; list-style: none; font: .78rem var(--font); color: var(--on-surface-variant); text-align: center; }
/* 1. Leeg */
.${p}leeg { display: grid; place-items: center; }
.${p}leeg svg { position: absolute; inset: 10px; width: calc(100% - 20px); height: calc(100% - 20px); }
.${p}leeg .${p}as { stroke: var(--outline-variant); stroke-width: 1.5; fill: none; stroke-dasharray: 400; stroke-dashoffset: 400; animation: ${p}teken 1.4s ${zacht} .2s forwards; }
.${p}leeg .${p}stip { stroke: #c9d6f5; stroke-width: 2; stroke-dasharray: 3 6; fill: none; opacity: 0; animation: ${p}fade .8s ease 1.2s forwards; }
@keyframes ${p}teken { to { stroke-dashoffset: 0; } }
@keyframes ${p}fade { to { opacity: 1; } }
.${p}leeg p { position: relative; margin: 0; padding: 6px 10px; border-radius: 6px; background: rgba(255,255,255,.9); font-size: .84rem; text-align: center; }
/* 2. Fout */
.${p}fout { display: grid; place-content: center; justify-items: center; gap: 8px; border-style: dashed; border-color: var(--outline); text-align: center; }
.${p}fout p { margin: 0; font-size: .84rem; }
.${p}fout .error { color: var(--error); }
.${p}draai { display: inline-block; transition: transform .8s ${zacht}; }
.${p}fout.${p}bezig .${p}draai { transform: rotate(360deg); }
.${p}fout .btn[aria-busy="true"] { cursor: progress; }
/* 3. Legenda-filter */
.${p}leg { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 6px; padding: 0; list-style: none; }
.${p}leg button { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 18px; background: var(--surface-lowest); color: var(--on-surface); font: .78rem var(--font); cursor: pointer; position: relative; transition: opacity .4s ease, background-color .4s ${zacht}; }
.${p}leg button::after { content: ""; position: absolute; inset: -4px 0; }
.${p}leg button i { width: 10px; height: 10px; border-radius: 3px; }
.${p}leg button[aria-pressed="false"] { opacity: .55; background: var(--surface); }
.${p}leg button[aria-pressed="false"] span { text-decoration: line-through; }
.${p}reeks rect { transform-box: fill-box; transform-origin: bottom; transform: scaleY(0); animation: ${p}groei .8s ${zacht} forwards; animation-delay: calc(var(--i) * 70ms); transition: opacity .45s ease; }
@keyframes ${p}groei { to { transform: scaleY(1); } }
.${p}reeks.${p}uit rect { opacity: 0; }
/* 4. Horizontaal */
.${p}hbalken { list-style: none; margin: 0; padding: 4px 2px; display: grid; gap: 10px; }
.${p}hbalken li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 10px; font-size: .8rem; }
.${p}hbalken strong { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
.${p}hbalken .${p}spoor { grid-column: 1 / -1; height: 8px; border-radius: 4px; background: var(--surface-container); overflow: hidden; }
.${p}hbalken .${p}spoor i { display: block; height: 100%; width: calc(var(--w) * 1%); border-radius: 4px; background: var(--k, #1e40af); transform-origin: left; transform: scaleX(0); animation: ${p}breed .9s ${zacht} forwards; animation-delay: calc(var(--i) * 110ms); }
@keyframes ${p}breed { to { transform: scaleX(1); } }
.${p}hbalken li:hover .${p}spoor i { filter: brightness(1.15); }
@media (prefers-reduced-motion: reduce) { .${p}leeg .${p}as, .${p}leeg .${p}stip, .${p}reeks rect, .${p}hbalken .${p}spoor i { animation: none; stroke-dashoffset: 0; opacity: 1; transform: none; } .${p}reeks.${p}uit rect { opacity: 0; } .${p}draai { transition: none; } }
`;

export const js = `
(() => {
  const P = "${p}";
  document.addEventListener("click", (e) => {
    const r = e.target.closest && e.target.closest("[data-" + P + "opnieuw]");
    if (r && r.getAttribute("aria-busy") !== "true") {
      const k = r.closest("." + P + "fout"), st = k.querySelector("[role=status]");
      k.classList.add(P + "bezig"); r.setAttribute("aria-busy", "true"); st.textContent = "Opnieuw laden…";
      setTimeout(() => { k.classList.remove(P + "bezig"); r.removeAttribute("aria-busy"); st.textContent = "De grafiek kon opnieuw niet worden geladen. Probeer het later nog eens."; }, 900);
    }
    const l = e.target.closest && e.target.closest("[data-" + P + "reeks]");
    if (l) {
      const aan = l.getAttribute("aria-pressed") !== "true";
      l.setAttribute("aria-pressed", String(aan));
      l.closest("." + P + "kader").querySelector("." + P + "reeks-" + l.dataset.imXGrafiekReeks).classList.toggle(P + "uit", !aan);
    }
  });
})();
`;

const omzet = [42, 58, 51, 74, 66, 88];
const kosten = [30, 36, 40, 44, 41, 52];
const mnd = ["jan", "feb", "mrt", "apr", "mei", "jun"];
const dubbel = `<svg viewBox="0 0 300 124" role="img" aria-label="Omzet en kosten per maand 2026 (fictief)">${["omzet", "kosten"]
  .map((r, ri) => `<g class="${p}reeks ${p}reeks-${r}">${(ri ? kosten : omzet).map((v, i) => `<rect style="--i:${i + ri * 2}" x="${14 + i * 48 + ri * 16}" y="${120 - v}" width="14" height="${v}" rx="3" fill="${ri ? "#7c9cf0" : "#1e40af"}"><title>${mnd[i]} ${r}: €\u00a0${v}.000,00</title></rect>`).join("")}</g>`)
  .join("")}</svg><ul class="${p}maanden" aria-hidden="true">${mnd.map((m) => `<li>${m}</li>`).join("")}</ul>`;

// Bedragen in gehele centen (I1); alleen de weergave maakt er euro's van.
const posten = [["Personeel", 3050208n, 100, "#1e40af"], ["Huisvesting", 1830125n, 60, "#3b63d8"], ["Automatisering", 732050n, 24, "#7c9cf0"], ["Overig", 488032n, 16, "#a9bdf5"]];
const nl = (c) => "€\u00a0" + (c / 100n).toLocaleString("nl-NL") + "," + String(c % 100n).padStart(2, "0");

export const varianten = [
  variant(
    "Leeg met schetsende assen",
    `<div class="${p}kader ${p}leeg" role="img" aria-label="Lege grafiek: nog geen gegevens voor deze periode"><svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true"><path class="${p}as" d="M10 6V110H296"/><path class="${p}stip" d="M20 92 C80 80 120 86 160 62 S240 40 290 30"/></svg><p class="muted">Nog geen gegevens voor deze periode.</p></div>`,
    "De assen tekenen zich rustig en een gestippelde schets van een lijn vloeit in, zodat je herkent welke grafiek hier komt. Voor de toestand Leeg."
  ),
  variant(
    "Fout met opnieuw proberen",
    `<div class="${p}kader ${p}fout"><p class="error">De grafiek kon niet worden geladen.</p><button type="button" class="btn btn-secondary" data-${p}opnieuw><span class="${p}draai" aria-hidden="true">↻</span> Opnieuw</button><p class="muted" role="status" aria-live="polite"></p></div>`,
    "Opnieuw laat het pijltje één rustige slag draaien en meldt in een statusregel wat er gebeurt; de foutmelding blijft staan tot er echt gegevens zijn. Voor de toestand Fout."
  ),
  variant(
    "Twee reeksen met legendafilter",
    `<div class="${p}kader"><ul class="${p}leg" aria-label="Reeksen tonen of verbergen"><li><button type="button" aria-pressed="true" data-${p}reeks="omzet"><i style="background:#1e40af"></i><span>Omzet</span></button></li><li><button type="button" aria-pressed="true" data-${p}reeks="kosten"><i style="background:#7c9cf0"></i><span>Kosten</span></button></li></ul>${dubbel}</div>`,
    "Staven groeien gestaffeld op; een klik op een legendalabel laat die reeks zacht vervagen en het label wordt doorgestreept (niet alleen kleur). Voor het vergelijken van omzet en kosten."
  ),
  variant(
    "Horizontale balken met bedragen",
    `<div class="${p}kader"><ul class="${p}hbalken" aria-label="Kosten 2026 per soort (fictief)">${posten.map(([n, b, w, k], i) => `<li><span>${n}</span><strong>${nl(b)}</strong><span class="${p}spoor" aria-hidden="true"><i style="--w:${w};--i:${i};--k:${k}"></i></span></li>`).join("")}</ul></div>`,
    "Balken schuiven van links in, met het bedrag erboven als tekst, zodat lange namen en bedragen ook op een telefoon passen. Voor een kostenverdeling met meer dan vijf posten."
  ),
];
