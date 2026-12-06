// Aanvullende immersieve varianten van RapportContainer (A4-vel). Klassen: .im-x-rapportcontainer-
import { variant } from "../runtime.mjs";

const p = "im-x-rapportcontainer-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}vel { position: relative; width: 100%; max-width: 320px; min-width: 0; min-height: 240px; padding: 20px; border: 1px solid var(--outline-variant); background: #fff; box-shadow: 0 4px 14px rgba(12,25,56,.08); text-align: left; font-size: .82rem; overflow: hidden; overflow-wrap: anywhere; }
.${p}vel h4 { margin: 0 0 2px; font-size: .95rem; }
.${p}vel .muted { margin: 0 0 10px; font-size: .78rem; }
.${p}tab { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.${p}tab td { padding: 5px 0; border-bottom: 1px solid #eef1f6; overflow-wrap: normal; }
.${p}tab td:last-child { text-align: right; white-space: nowrap; padding-left: 8px; }
.${p}tab tr.${p}tot td { font-weight: 700; border-bottom: 0; }
.${p}voet { margin-top: 14px; padding-top: 8px; border-top: 1px solid var(--outline-variant); color: var(--on-surface-variant); font-size: .76rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; }
.${p}voet .btn { min-height: 44px; min-width: 44px; padding: 0 10px; }
@media (max-width: 420px) { .${p}vel { padding: 14px 10px; } .${p}liniaal td:first-child { padding-left: 4px; } .${p}tab td:last-child { padding-left: 6px; } }
/* 1. Bladeren */
.${p}venster { overflow: hidden; }
.${p}spoor { display: flex; width: 200%; transform: translateX(0); transition: transform .6s ${zacht}; }
.${p}spoor > section { width: 50%; flex: none; padding-right: 2px; transition: opacity .5s ease; }
.${p}vel[data-pagina="2"] .${p}spoor { transform: translateX(-50%); }
.${p}vel[data-pagina="2"] .${p}spoor > section:first-child, .${p}vel[data-pagina="1"] .${p}spoor > section:last-child { opacity: 0; visibility: hidden; transition: opacity .5s ease, visibility 0s linear .6s; }
/* 2. Leesliniaal */
.${p}liniaal td { position: relative; z-index: 0; padding-top: 12px; padding-bottom: 12px; transition: color .35s ease; }
.${p}liniaal td::before { content: ""; position: absolute; inset: 1px 0; z-index: -1; background: var(--surface-low); opacity: 0; transition: opacity .4s ease; }
.${p}liniaal td:first-child::before { border-radius: 4px 0 0 4px; box-shadow: inset 3px 0 0 var(--secondary); }
.${p}liniaal td:last-child::before { border-radius: 0 4px 4px 0; }
.${p}liniaal tr:hover td::before, .${p}liniaal tr:focus-within td::before { opacity: 1; }
.${p}liniaal tr:hover td, .${p}liniaal tr:focus-within td { color: var(--primary); }
.${p}liniaal td:first-child { padding-left: 8px; }
.${p}liniaal td a { position: relative; display: inline-block; }
.${p}liniaal td a::after { content: ""; position: absolute; inset: -13px -8px; }
.${p}liniaal td a:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; border-radius: 2px; }
/* 3. Leeg */
.${p}leeg { display: grid; place-content: center; justify-items: center; gap: 10px; text-align: center; }
.${p}leeg svg { width: 64px; height: 80px; }
.${p}leeg svg .${p}omtrek { stroke-dasharray: 260; stroke-dashoffset: 0; animation: ${p}teken 1.6s ${zacht} .2s both; }
.${p}leeg svg .${p}regel { stroke-dasharray: 30; stroke-dashoffset: 0; animation: ${p}teken-regel .6s ${zacht} both; animation-delay: calc(1.2s + var(--i) * .2s); }
@keyframes ${p}teken { from { stroke-dashoffset: 260; } to { stroke-dashoffset: 0; } }
@keyframes ${p}teken-regel { from { stroke-dashoffset: 30; } to { stroke-dashoffset: 0; } }
.${p}leeg:hover .${p}papier, .${p}leeg:focus-within .${p}papier { transform: translateY(-3px) rotate(-2deg); }
.${p}papier { transition: transform .5s ${zacht}; }
.${p}leeg p { margin: 0; }
/* 4. Breed */
.${p}breed { max-width: 420px; }
.${p}rol { overflow-x: auto; overscroll-behavior-x: contain; background: linear-gradient(90deg, #fff 30%, rgba(255,255,255,0)) left / 24px 100% no-repeat local, linear-gradient(270deg, #fff 30%, rgba(255,255,255,0)) right / 24px 100% no-repeat local, radial-gradient(farthest-side at 0 50%, rgba(11,28,48,.16), transparent) left / 10px 100% no-repeat scroll, radial-gradient(farthest-side at 100% 50%, rgba(11,28,48,.16), transparent) right / 10px 100% no-repeat scroll; }
.${p}rol:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${p}rol table { min-width: 460px; }
.${p}rol th { text-align: left; font-size: .72rem; color: var(--on-surface-variant); font-weight: 600; padding: 4px 8px 4px 0; border-bottom: 1px solid var(--outline-variant); white-space: nowrap; }
.${p}rol td { white-space: nowrap; padding-right: 8px; }
.${p}rol th:not(:first-child), .${p}rol td:not(:first-child) { text-align: right; }
/* 5. Regels lopen in */
.${p}inloop tr { animation: ${p}in .5s ${zacht} both; animation-delay: calc(.2s + var(--i) * .12s); }
@keyframes ${p}in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.${p}inloop tr.${p}tot td { position: relative; }
.${p}inloop tr.${p}tot td::before { content: ""; position: absolute; left: 0; right: 0; top: -1px; height: 2px; background: var(--on-surface); transform-origin: left; animation: ${p}streep .7s ${zacht} 1s both; }
@keyframes ${p}streep { from { transform: scaleX(0); } to { transform: scaleX(1); } }
`;

export const js = `
(() => {
  const P = "${p}";
  function ga(vel, n) {
    vel.dataset.pagina = String(n);
    vel.querySelector("[data-" + P + "vorige]").disabled = n === 1;
    vel.querySelector("[data-" + P + "volgende]").disabled = n === 2;
    vel.querySelector("." + P + "nr").textContent = "Pagina " + n + " van 2";
  }
  document.addEventListener("click", (e) => {
    const l = e.target.closest && e.target.closest("." + P + "liniaal a[href='#']");
    if (l) { e.preventDefault(); return; }
    const v = e.target.closest && e.target.closest("[data-" + P + "vorige],[data-" + P + "volgende]");
    if (v) {
      const vel = v.closest("." + P + "vel"), vol = v.hasAttribute("data-" + P + "volgende");
      ga(vel, vol ? 2 : 1);
      vel.querySelector(vol ? "[data-" + P + "vorige]" : "[data-" + P + "volgende]").focus({ preventScroll: true });
    }
  });
  document.addEventListener("im-herspeel", (e) => e.target.querySelectorAll("." + P + "vel[data-pagina]").forEach((v) => ga(v, 1)));
})();
`;

const rij = (a, b, i = 0, tot = false) => `<tr${tot ? ` class="${p}tot"` : ""} style="--i:${i}"><td>${a}</td><td>${b}</td></tr>`;
const wv = (extra = "") => `<table class="${p}tab ${extra}"><tbody>${rij("Omzet", "€ 184.250,00", 0)}${rij("Kostprijs", "€ 72.310,40", 1)}${rij("Bedrijfskosten", "€ 61.004,15", 2)}${rij("Resultaat", "€ 50.935,45", 3, true)}</tbody></table>`;

export const varianten = [
  variant(
    "Pagina's die doorschuiven",
    `<article class="${p}vel" data-pagina="1" aria-label="Proefbalans 2026, twee pagina's (fictief)"><div class="${p}venster"><div class="${p}spoor"><section aria-label="Pagina 1"><h4>Proefbalans 2026</h4><p class="muted">Per 31-12-2026</p><table class="${p}tab"><tbody>${rij("1100 Bank", "€ 38.912,18")}${rij("1200 Debiteuren", "€ 12.450,00")}${rij("1600 Inventaris", "€ 10.000,00")}</tbody></table></section><section aria-label="Pagina 2"><h4>Proefbalans 2026</h4><p class="muted">Vervolg</p><table class="${p}tab"><tbody>${rij("2000 Crediteuren", "€ 8.204,60")}${rij("2100 Te betalen BTW", "€ 4.317,00")}</tbody></table></section></div></div><footer class="${p}voet"><span class="${p}nr" aria-live="polite">Pagina 1 van 2</span><span><button type="button" class="btn btn-text" data-${p}vorige disabled>Vorige</button><button type="button" class="btn btn-text" data-${p}volgende>Volgende</button></span></footer></article>`,
    "Vorige en Volgende schuiven de inhoud rustig opzij binnen hetzelfde vel; de voet zegt welke pagina je ziet en leest dat voor. Voor de toestand Met voet bij rapporten van meer pagina's."
  ),
  variant(
    "Leesliniaal",
    `<article class="${p}vel" aria-label="Winst-en-verliesrekening 2026 (fictief)"><h4>Winst-en-verliesrekening</h4><p class="muted">2026</p><table class="${p}tab ${p}liniaal"><tbody>${rij("Omzet", '<a href="#" style="color:inherit">€ 184.250,00</a>')}${rij("Kostprijs", '<a href="#" style="color:inherit">€ 72.310,40</a>')}${rij("Bedrijfskosten", '<a href="#" style="color:inherit">€ 61.004,15</a>')}${rij("Resultaat", "€ 50.935,45", 0, true)}</tbody></table><footer class="${p}voet">Pagina 1 van 1</footer></article>`,
    "Bij aanwijzen of toetsenbordfocus op een bedrag legt een zachte band zich onder de hele regel, zodat het oog de regel volgt van omschrijving naar bedrag. Voor lange rapporten."
  ),
  variant(
    "Leeg rapport dat zich schetst",
    `<article class="${p}vel ${p}leeg" aria-label="Leeg rapport"><svg viewBox="0 0 64 80" aria-hidden="true"><g class="${p}papier"><path class="${p}omtrek" d="M6 4h38l14 14v58H6z" fill="#fff" stroke="#9fb3e6" stroke-width="2" stroke-linejoin="round"/><path class="${p}regel" style="--i:0" d="M16 32h32" stroke="#c9d6f5" stroke-width="3" stroke-linecap="round"/><path class="${p}regel" style="--i:1" d="M16 44h32" stroke="#c9d6f5" stroke-width="3" stroke-linecap="round"/><path class="${p}regel" style="--i:2" d="M16 56h20" stroke="#c9d6f5" stroke-width="3" stroke-linecap="round"/></g></svg><p class="muted">Nog geen rapport gegenereerd.</p><button type="button" class="btn btn-secondary">Rapport maken</button></article>`,
    "Een vel tekent zich rustig met drie regels en kantelt een fractie bij aanwijzen of focus van de knop. Voor de toestand Leeg."
  ),
  variant(
    "Breed met scrollhint",
    `<article class="${p}vel ${p}breed" aria-label="Grootboek (fictief)"><h4>Grootboek</h4><p class="muted">Alle rekeningen, 2026</p><div class="${p}rol" tabindex="0" role="region" aria-label="Grootboektabel, scrolt horizontaal"><table class="${p}tab"><thead><tr><th>Rekening</th><th>Begin</th><th>Debet</th><th>Credit</th><th>Saldo</th></tr></thead><tbody><tr><td>1100 Bank</td><td>€ 21.400,00</td><td>€ 94.210,55</td><td>€ 76.698,37</td><td>€ 38.912,18</td></tr><tr><td>1200 Debiteuren</td><td>€ 9.120,00</td><td>€ 184.250,00</td><td>€ 180.920,00</td><td>€ 12.450,00</td></tr></tbody></table></div></article>`,
    "Op een smal scherm scrolt alleen de tabel; een zachte schaduw aan de rand die nog verborgen kolommen heeft, laat zien dat er meer is en verdwijnt aan het eind (geen script, geen animatie). Voor de toestand Breed."
  ),
  variant(
    "Regels die inlopen",
    `<article class="${p}vel" aria-label="Winst-en-verliesrekening 2026 (fictief)"><h4>Winst-en-verliesrekening</h4><p class="muted">2026</p>${wv(`${p}inloop`)}<footer class="${p}voet">Pagina 1 van 1</footer></article>`,
    "Zodra het vel in beeld komt (en opnieuw met de knop) lopen de regels een voor een in en trekt de totaallijn zich onder het resultaat. Voor het eerste tonen van een vers gegenereerd rapport."
  ),
];
