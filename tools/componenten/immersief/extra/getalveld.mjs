// Getalveld: acht varianten die het standaard getalveld volgen (.field, .label, .input of .group met
// .addon.right als eenheid). Het effect is een laag erop; de opbouw blijft die van de vijf toestanden.
import { variant } from "../runtime.mjs";

export const css = `
.im-x-getalveld-veld { width: 100%; max-width: 300px; min-width: 0; }
.im-x-getalveld-veld .hint, .im-x-getalveld-veld .error { overflow-wrap: anywhere; }
.im-x-getalveld-veld .group .input, .im-x-getalveld-veld .input { min-width: 0; font-variant-numeric: tabular-nums; }
.im-x-getalveld-veld .addon { flex: none; }
.im-x-getalveld-veld .hint.im-x-getalveld-fout { color: var(--kritiek-tekst); }
.im-x-getalveld-veld [hidden] { display: none; }
.im-x-getalveld-in { animation: im-x-getalveld-in .4s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-getalveld-in { from { opacity: 0; transform: translateY(-4px); } }
/* 1. Procent met vulling achter de waarde */
.im-x-getalveld-vul { position: relative; isolation: isolate; }
.im-x-getalveld-vul::before { content: ""; position: absolute; inset: 0; z-index: -1; transform-origin: left; transform: scaleX(var(--im-x-getalveld-v, 0)); background: linear-gradient(90deg, rgba(49, 107, 243, .10), rgba(124, 58, 237, .14)); transition: transform .5s cubic-bezier(.2,.8,.2,1); }
/* 2. Getal tikt bij pijltoetsen */
.im-x-getalveld-tik { animation: im-x-getalveld-tik .3s cubic-bezier(.2,.8,.2,1); }
.im-x-getalveld-tik.im-x-getalveld-neer { animation-name: im-x-getalveld-tikneer; }
@keyframes im-x-getalveld-tik { from { transform: translateY(5px); opacity: .4; } }
@keyframes im-x-getalveld-tikneer { from { transform: translateY(-5px); opacity: .4; } }
.im-x-getalveld-veld kbd { font-family: var(--mono); font-size: .72rem; padding: 0 4px; border: 1px solid var(--outline-variant); border-radius: 4px; background: var(--surface-lowest); }
/* 3. Decimalen-hulp: schaduwcijfers achter de invoer */
.im-x-getalveld-schaduw { position: relative; }
.im-x-getalveld-schaduw .input { font-family: var(--mono); background: transparent; position: relative; z-index: 1; }
.im-x-getalveld-schaduw-achter { position: absolute; inset: 0; display: flex; align-items: center; padding: 0 13px; font-family: var(--mono); white-space: pre; overflow: hidden; pointer-events: none; border-radius: 6px; background: var(--surface-low); }
.im-x-getalveld-schaduw-achter b { font-weight: 400; color: transparent; }
.im-x-getalveld-schaduw-achter i { font-style: normal; color: #5f6375; transition: opacity .3s; }
/* 4. Minimum en maximum op een lijn */
.im-x-getalveld-spoor { position: relative; height: 18px; margin-top: 2px; container-type: inline-size; }
.im-x-getalveld-spoor::before { content: ""; position: absolute; left: 0; right: 0; top: 8px; height: 2px; border-radius: 1px; background: linear-gradient(90deg, #c9d6fb, #d9cdf5); }
.im-x-getalveld-stip { position: absolute; left: 0; top: 2px; width: 14px; height: 14px; pointer-events: none; transform: translateX(calc(var(--im-x-getalveld-p, 0) * (100cqw - 14px))); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-getalveld-stip::before { content: ""; position: absolute; left: 0; top: 0; width: 14px; height: 14px; border-radius: 50%; background: linear-gradient(135deg, #00288e, #316bf3); box-shadow: 0 0 0 3px rgba(49, 107, 243, .18); }
.im-x-getalveld-grens { display: flex; justify-content: space-between; font-size: .72rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.im-x-getalveld-buiten .im-x-getalveld-stip::before { background: var(--kritiek-tekst); }
/* 5. Uren en minuten */
.im-x-getalveld-uitleg { display: inline-block; font-variant-numeric: tabular-nums; }
/* 6. Gekoppelde schuif */
.im-x-getalveld-schuif { width: 100%; height: 44px; margin: 0; background: transparent; accent-color: var(--secondary); appearance: none; -webkit-appearance: none; cursor: pointer; }
.im-x-getalveld-schuif::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: linear-gradient(90deg, #316bf3 0 var(--im-x-getalveld-s, 50%), var(--surface-container) var(--im-x-getalveld-s, 50%)); }
.im-x-getalveld-schuif::-moz-range-track { height: 4px; border-radius: 2px; background: var(--surface-container); }
.im-x-getalveld-schuif::-moz-range-progress { height: 4px; border-radius: 2px; background: #316bf3; }
.im-x-getalveld-schuif::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; margin-top: -8px; border-radius: 50%; background: #fff; border: 2px solid var(--secondary); transition: transform .2s cubic-bezier(.2,.8,.2,1); }
.im-x-getalveld-schuif::-moz-range-thumb { width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 2px solid var(--secondary); }
.im-x-getalveld-schuif:active::-webkit-slider-thumb { transform: scale(1.15); }
.im-x-getalveld-schuif:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; border-radius: 4px; }
/* 7. Vorige waarde */
.im-x-getalveld-was { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: .78rem; color: var(--on-surface-variant); min-height: 1.2em; }
.im-x-getalveld-was s { text-decoration-color: #9aa3c7; }
.im-x-getalveld-was b { padding: 0 6px; border-radius: 999px; background: var(--surface-container); color: var(--primary); font-variant-numeric: tabular-nums; }
/* 8. Berekend veld */
.im-x-getalveld-ber .input { position: relative; }
.im-x-getalveld-ber .group { position: relative; }
.im-x-getalveld-ber .group::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(100deg, transparent 35%, rgba(49, 107, 243, .18) 50%, transparent 65%); opacity: 0; transform: translateX(-70%); }
.im-x-getalveld-ber.im-x-getalveld-flits .group::after { animation: im-x-getalveld-veeg .8s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-getalveld-veeg { 0% { opacity: 1; transform: translateX(-70%); } 100% { opacity: 0; transform: translateX(70%); } }
.im-x-getalveld-ber .input[readonly] { color: var(--on-surface); cursor: default; }
.im-x-getalveld-ber .btn { align-self: flex-start; }
@media (prefers-reduced-motion: reduce) { .im-x-getalveld-vul::before, .im-x-getalveld-stip { transition: none; } }
`;

export const js = `
(() => {
  const lees = (t) => { const s = String(t).trim().replace(/\\./g, "").replace(",", "."); return /^-?\\d+(\\.\\d+)?$/.test(s) ? Number(s) : null; };
  const nl = (n, d = 0) => n.toLocaleString("nl-NL", { minimumFractionDigits: d, maximumFractionDigits: d });
  const flits = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };

  // 1. Vulling tot het percentage.
  const vul = (inp) => { const v = lees(inp.value); inp.closest(".group").style.setProperty("--im-x-getalveld-v", v === null ? 0 : Math.max(0, Math.min(1, v / 100))); };
  // 2. Pijltoetsen: ±1, met Shift ±10.
  document.addEventListener("keydown", (e) => {
    const inp = e.target.closest && e.target.closest("[data-im-x-getalveld-pijl]");
    if (!inp || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
    e.preventDefault();
    const d = (e.key === "ArrowUp" ? 1 : -1) * (e.shiftKey ? 10 : 1);
    inp.value = String(Math.max(0, Math.min(365, (lees(inp.value) ?? 0) + d)));
    inp.classList.toggle("im-x-getalveld-neer", d < 0); flits(inp, "im-x-getalveld-tik");
  });
  // 3. Decimalen-hulp: toont nog niet ingevulde decimalen als schaduwnullen.
  const schaduw = (inp) => {
    const max = Number(inp.dataset.decimalen), v = inp.value, achter = inp.parentElement.querySelector(".im-x-getalveld-schaduw-achter");
    const k = v.indexOf(","), gevuld = k < 0 ? 0 : v.length - k - 1, rest = Math.max(0, max - gevuld);
    achter.innerHTML = "<b></b><i></i>"; achter.firstChild.textContent = v; achter.lastChild.textContent = (k < 0 ? "," : "") + "0".repeat(k < 0 ? max : rest);
    const hint = inp.closest(".field").querySelector(".hint");
    hint.textContent = gevuld > max ? "Gebruik hoogstens " + max + " decimalen; er wordt niets afgerond." : rest ? "Nog " + rest + " van " + max + " decimalen mogelijk." : "Alle " + max + " decimalen ingevuld.";
    hint.classList.toggle("im-x-getalveld-fout", gevuld > max);
    inp.setAttribute("aria-invalid", String(gevuld > max));
  };
  // 4. Minimum en maximum.
  const spoor = (inp) => {
    const veld = inp.closest(".field"), v = lees(inp.value), min = Number(inp.dataset.min), max = Number(inp.dataset.max);
    const buiten = v === null || v < min || v > max; veld.classList.toggle("im-x-getalveld-buiten", buiten);
    inp.setAttribute("aria-invalid", String(buiten));
    veld.querySelector(".im-x-getalveld-spoor").style.setProperty("--im-x-getalveld-p", v === null ? 0 : Math.max(0, Math.min(1, (v - min) / (max - min))));
    const fout = veld.querySelector(".error"); fout.hidden = !buiten;
    if (buiten) fout.textContent = v === null ? "Vul een getal in." : "Kies een waarde van " + nl(min) + " tot en met " + nl(max) + ".";
  };
  // 5. Uren en minuten.
  const uren = (inp) => {
    const v = lees(inp.value), uit = inp.closest(".field").querySelector(".im-x-getalveld-uitleg");
    if (v === null || v < 0) { uit.textContent = "Vul uren in, bijvoorbeeld 1,5."; }
    else { const min = Math.round(v * 60), u = Math.floor(min / 60), m = min % 60;
      const exact = Math.abs(v * 60 - min) < 1e-9;
      uit.textContent = "= " + u + " uur" + (m ? " en " + m + " minuten" : "") + (exact ? "" : " (afgerond op hele minuten)"); }
    flits(uit, "im-x-getalveld-in");
  };
  // 6. Schuif en veld blijven gelijk.
  const schuif = (bron) => {
    const veld = bron.closest(".field"), inp = veld.querySelector(".input"), r = veld.querySelector(".im-x-getalveld-schuif");
    if (bron === r) inp.value = nl(Number(r.value)); else { const v = lees(inp.value); if (v !== null) r.value = String(Math.max(0, Math.min(100, v))); }
    r.style.setProperty("--im-x-getalveld-s", r.value + "%");
  };
  // 7. Vorige waarde en verschil.
  const was = (inp) => {
    const oud = Number(inp.dataset.was), v = lees(inp.value), uit = inp.closest(".field").querySelector(".im-x-getalveld-was");
    if (v === null || v === oud) { uit.innerHTML = ""; return; }
    const d = v - oud; uit.innerHTML = "<span>was <s></s></span><b></b>";
    uit.querySelector("s").textContent = nl(oud); uit.querySelector("b").textContent = (d > 0 ? "+" : "−") + nl(Math.abs(d)) + " dagen";
    flits(uit, "im-x-getalveld-in");
  };
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (!t.closest) return;
    if (t.matches("[data-im-x-getalveld-vul]")) vul(t);
    if (t.matches("[data-im-x-getalveld-decimalen]")) schaduw(t);
    if (t.matches("[data-im-x-getalveld-spoor]")) spoor(t);
    if (t.matches("[data-im-x-getalveld-uren]")) uren(t);
    if (t.closest("[data-im-x-getalveld-koppel]")) schuif(t);
    if (t.matches("[data-im-x-getalveld-was]")) was(t);
  });
  // 8. Herberekenen: alleen een demonstratie van de weergave van een percentage (geen geld); in het product levert de rekenkern de waarde.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-x-getalveld-herbereken]");
    if (!k) return;
    const veld = k.closest(".field"), inp = veld.querySelector("input"), jaren = Number(k.dataset.jaren) === 5 ? 4 : 5;
    k.dataset.jaren = String(jaren);
    inp.value = nl(100 / jaren, 2); veld.querySelector(".hint").textContent = "100% gedeeld door " + jaren + " jaar levensduur.";
    k.textContent = "Levensduur " + (jaren === 5 ? 4 : 5) + " jaar proberen";
    flits(veld, "im-x-getalveld-flits");
  });
  const start = (wortel) => {
    wortel.querySelectorAll("[data-im-x-getalveld-vul]").forEach(vul);
    wortel.querySelectorAll("[data-im-x-getalveld-decimalen]").forEach(schaduw);
    wortel.querySelectorAll("[data-im-x-getalveld-spoor]").forEach(spoor);
    wortel.querySelectorAll("[data-im-x-getalveld-uren]").forEach(uren);
    wortel.querySelectorAll("[data-im-x-getalveld-koppel] .im-x-getalveld-schuif").forEach(schuif);
  };
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target;
    f.querySelectorAll("[data-im-x-getalveld-vul]").forEach((i) => { i.closest(".group").style.setProperty("--im-x-getalveld-v", 0); requestAnimationFrame(() => requestAnimationFrame(() => vul(i))); });
    f.querySelectorAll("[data-im-x-getalveld-spoor]").forEach((i) => { i.closest(".field").querySelector(".im-x-getalveld-spoor").style.setProperty("--im-x-getalveld-p", 0); requestAnimationFrame(() => requestAnimationFrame(() => spoor(i))); });
    f.querySelectorAll(".im-x-getalveld-ber").forEach((v) => flits(v, "im-x-getalveld-flits"));
    f.querySelectorAll("[data-im-x-getalveld-pijl]").forEach((i) => flits(i, "im-x-getalveld-tik"));
  });
  start(document);
})();
`;

export const varianten = [
  variant(
    "Percentage met vulling",
    `<div class="field im-x-getalveld-veld"><label class="label" for="im-x-getalveld-1">Btw-tarief</label><div class="group im-x-getalveld-vul"><input class="input" id="im-x-getalveld-1" inputmode="decimal" value="21" data-im-x-getalveld-vul><span class="addon right" aria-hidden="true">%</span></div></div>`,
    "Het standaard percentageveld; achter de waarde vult een zacht verloop zich tot het percentage. Typ een ander getal en de vulling schuift rustig mee.",
  ),
  variant(
    "Pijltoetsen met tik",
    `<div class="field im-x-getalveld-veld"><label class="label" for="im-x-getalveld-2">Betalingstermijn</label><div class="group"><input class="input" id="im-x-getalveld-2" inputmode="numeric" value="14" data-im-x-getalveld-pijl aria-describedby="im-x-getalveld-2h"><span class="addon right" aria-hidden="true">dagen</span></div><p class="hint" id="im-x-getalveld-2h"><kbd>↑</kbd> <kbd>↓</kbd> verandert met 1, met <kbd>Shift</kbd> met 10.</p></div>`,
    "Met de pijltoetsen verandert het getal en tikt het een paar pixels omhoog of omlaag, in de richting van de wijziging. Geen extra knoppen; het veld blijft het standaardveld.",
  ),
  variant(
    "Decimalen-hulp",
    `<div class="field im-x-getalveld-veld"><label class="label" for="im-x-getalveld-3">Koers</label><div class="im-x-getalveld-schaduw"><span class="im-x-getalveld-schaduw-achter" aria-hidden="true"></span><input class="input" id="im-x-getalveld-3" inputmode="decimal" autocomplete="off" value="1,1234" data-im-x-getalveld-decimalen data-decimalen="6" aria-describedby="im-x-getalveld-3h"></div><p class="hint" id="im-x-getalveld-3h" aria-live="polite"></p></div>`,
    "Lichte schaduwnullen achter de invoer laten zien hoeveel decimalen nog kunnen (hier zes, voor koersen). Te veel decimalen geeft een fout; er wordt nooit afgerond.",
  ),
  variant(
    "Minimum en maximum",
    `<div class="field im-x-getalveld-veld"><label class="label" for="im-x-getalveld-4">Afschrijving per jaar</label><div class="group"><input class="input" id="im-x-getalveld-4" inputmode="decimal" value="20" data-im-x-getalveld-spoor data-min="0" data-max="100" aria-describedby="im-x-getalveld-4f"><span class="addon right" aria-hidden="true">%</span></div><div class="im-x-getalveld-spoor" aria-hidden="true"><span class="im-x-getalveld-stip"></span></div><div class="im-x-getalveld-grens" aria-hidden="true"><span>0%</span><span>100%</span></div><p class="error" id="im-x-getalveld-4f" role="alert" hidden></p></div>`,
    "Onder het veld glijdt een stip over een lijn van minimum naar maximum. Buiten het bereik wordt de stip rood en zegt een melding welk bereik geldt.",
  ),
  variant(
    "Uren en minuten",
    `<div class="field im-x-getalveld-veld"><label class="label" for="im-x-getalveld-5">Gewerkte tijd</label><div class="group"><input class="input" id="im-x-getalveld-5" inputmode="decimal" value="1,75" data-im-x-getalveld-uren aria-describedby="im-x-getalveld-5h"><span class="addon right" aria-hidden="true">uur</span></div><p class="hint" id="im-x-getalveld-5h" aria-live="polite"><span class="im-x-getalveld-uitleg"></span></p></div>`,
    "Decimale uren worden onder het veld als uren en minuten uitgeschreven en schuiven zacht in. Zo ziet de gebruiker dat 1,75 uur 1 uur en 45 minuten is.",
  ),
  variant(
    "Gekoppelde schuif",
    `<div class="field im-x-getalveld-veld" data-im-x-getalveld-koppel><label class="label" for="im-x-getalveld-6">Privégebruik</label><div class="group"><input class="input" id="im-x-getalveld-6" inputmode="decimal" value="25"><span class="addon right" aria-hidden="true">%</span></div><input type="range" class="im-x-getalveld-schuif" min="0" max="100" step="1" value="25" aria-label="Privégebruik in procent"></div>`,
    "Het getalveld met een schuif eronder; beide blijven gelijk. Het gevulde deel van de schuif is blauw. Voor een ruwe schatting; het exacte getal typt u in het veld.",
  ),
  variant(
    "Vorige waarde",
    `<div class="field im-x-getalveld-veld"><label class="label" for="im-x-getalveld-7">Betalingstermijn</label><div class="group"><input class="input" id="im-x-getalveld-7" inputmode="numeric" value="14" data-im-x-getalveld-was data-was="14" aria-describedby="im-x-getalveld-7h"><span class="addon right" aria-hidden="true">dagen</span></div><p class="hint" id="im-x-getalveld-7h" aria-live="polite"><span class="im-x-getalveld-was"></span></p></div>`,
    "Na een wijziging verschijnt de oude waarde doorgestreept met het verschil in een zacht label. Handig bij het aanpassen van instellingen die al in gebruik zijn.",
  ),
  variant(
    "Berekend en alleen-lezen",
    `<div class="field im-x-getalveld-veld im-x-getalveld-ber"><label class="label" for="im-x-getalveld-8">Afschrijvingspercentage</label><div class="group"><input class="input" id="im-x-getalveld-8" readonly value="20,00" aria-describedby="im-x-getalveld-8h"><span class="addon right" aria-hidden="true">%</span></div><p class="hint" id="im-x-getalveld-8h" aria-live="polite">100% gedeeld door 5 jaar levensduur.</p><button type="button" class="btn btn-text" data-im-x-getalveld-herbereken data-jaren="5">Levensduur 4 jaar proberen</button></div>`,
    "Een afgeleide waarde die niet te typen is. Als zij opnieuw wordt berekend, veegt een zachte glans over het veld; de uitleg zegt waar het getal vandaan komt.",
  ),
];
