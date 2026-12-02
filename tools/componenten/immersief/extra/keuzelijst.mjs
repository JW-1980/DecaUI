// Keuzelijst: zes aanvullende varianten. Native select blijft de basis waar het kan; de overige
// volgen dezelfde veldopbouw (.field, .label, .input, .hint, .error).
import { variant } from "../runtime.mjs";

export const css = `
.im-x-keuzelijst-v { width: 100%; max-width: 300px; min-width: 0; }
.im-x-keuzelijst-v .hint, .im-x-keuzelijst-v .error { overflow-wrap: anywhere; }
.im-x-keuzelijst-v [hidden] { display: none !important; }
.im-x-keuzelijst-in { animation: im-x-keuzelijst-in .4s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-keuzelijst-in { from { opacity: 0; transform: translateY(-4px); } }
.im-x-keuzelijst-sel { position: relative; }
.im-x-keuzelijst-sel select { appearance: none; padding-right: 36px; transition: border-color .35s; }
.im-x-keuzelijst-sel::after { content: ""; position: absolute; right: 15px; top: 50%; width: 7px; height: 7px; border: solid var(--primary); border-width: 0 2px 2px 0; transform: translateY(-70%) rotate(45deg); pointer-events: none; }
/* 1. Gekozen waarde licht op */
.im-x-keuzelijst-sel::before { content: ""; position: absolute; inset: 0; border-radius: 6px; pointer-events: none; z-index: 1; background: linear-gradient(100deg, transparent 30%, rgba(49, 107, 243, .16) 50%, transparent 70%); opacity: 0; transform: translateX(-50%); }
.im-x-keuzelijst-sel.im-x-keuzelijst-flits::before { animation: im-x-keuzelijst-veeg .7s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-keuzelijst-veeg { 0% { opacity: 1; transform: translateX(-50%); } 100% { opacity: 0; transform: translateX(50%); } }
/* 2. Segmenten met glijdende markering */
.im-x-keuzelijst-seg { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 3px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface-low); min-width: 0; }
.im-x-keuzelijst-fs { border: 0; padding: 0; margin: 0; }
.im-x-keuzelijst-fs legend { padding: 0; margin-bottom: 4px; font-size: .78rem; font-weight: 600; }
.im-x-keuzelijst-seg input { position: absolute; opacity: 0; pointer-events: none; }
.im-x-keuzelijst-seg label { position: relative; z-index: 1; display: grid; place-items: center; min-height: 44px; padding: 0 2px; border-radius: 6px; font-size: .82rem; font-weight: 600; color: var(--on-surface-variant); cursor: pointer; text-align: center; hyphens: manual; transition: color .3s; }
.im-x-keuzelijst-seg input:checked + label { color: var(--primary); }
.im-x-keuzelijst-seg input:focus-visible + label { outline: 2px solid var(--secondary); outline-offset: 1px; }
.im-x-keuzelijst-schuif { position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 3); border-radius: 6px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-x-keuzelijst-schuif::after { content: ""; position: absolute; left: 14px; right: 14px; bottom: 3px; height: 2px; border-radius: 1px; background: linear-gradient(90deg, #00288e, #7c3aed); }
.im-x-keuzelijst-seg:has(input:nth-of-type(2):checked) .im-x-keuzelijst-schuif { transform: translateX(100%); }
.im-x-keuzelijst-seg:has(input:nth-of-type(3):checked) .im-x-keuzelijst-schuif { transform: translateX(200%); }
/* 3. Zoekbaar met markering */
.im-x-keuzelijst-lijst { list-style: none; margin: 4px 0 0; padding: 4px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); max-height: 196px; overflow: auto; }
.im-x-keuzelijst-lijst button { width: 100%; min-height: 44px; display: flex; flex-wrap: wrap; gap: 0 8px; align-items: center; padding: 4px 8px; border: 0; border-radius: 6px; background: none; color: var(--on-surface); font: inherit; font-size: .88rem; text-align: left; cursor: pointer; animation: im-x-keuzelijst-in .3s cubic-bezier(.2,.8,.2,1) both; }
.im-x-keuzelijst-lijst button:hover, .im-x-keuzelijst-lijst button:focus-visible { background: var(--surface-low); outline: none; }
.im-x-keuzelijst-lijst button:focus-visible { box-shadow: inset 0 0 0 2px var(--secondary); }
.im-x-keuzelijst-lijst b { white-space: nowrap; flex: none; font-family: var(--mono); font-weight: 600; color: var(--primary); font-size: .82rem; }
.im-x-keuzelijst-lijst mark { background: linear-gradient(transparent 60%, rgba(124, 58, 237, .18) 60%); color: inherit; }
.im-x-keuzelijst-lijst span { flex: 1 1 auto; min-width: 0; }
.im-x-keuzelijst-geen { padding: 8px; font-size: .82rem; color: var(--on-surface-variant); }
/* 4. Meervoudig met chips */
.im-x-keuzelijst-chips { display: flex; flex-wrap: wrap; gap: 6px; min-height: 32px; }
.im-x-keuzelijst-chip { display: inline-flex; align-items: center; gap: 2px; padding-left: 10px; border: 1px solid var(--info-rand); border-radius: 999px; background: var(--info-vlak); color: var(--info-tekst); font-size: .8rem; font-weight: 600; animation: im-x-keuzelijst-plop .4s cubic-bezier(.3,1.4,.5,1) both; }
.im-x-keuzelijst-chip button { position: relative; width: 32px; height: 32px; border: 0; border-radius: 50%; background: none; color: inherit; font: inherit; cursor: pointer; }
.im-x-keuzelijst-chip button::after { content: ""; position: absolute; inset: -6px; }
.im-x-keuzelijst-chip button:focus-visible { outline: 2px solid var(--secondary); }
@keyframes im-x-keuzelijst-plop { from { opacity: 0; transform: scale(.7); } }
.im-x-keuzelijst-vakjes { display: grid; gap: 2px; margin-top: 4px; }
.im-x-keuzelijst-vakjes label { display: flex; align-items: center; gap: 8px; min-height: 44px; font-size: .88rem; cursor: pointer; }
.im-x-keuzelijst-vakjes input { width: 18px; height: 18px; accent-color: var(--primary); }
/* 5. Fout die oplost */
.im-x-keuzelijst-v select[aria-invalid="true"] { border-color: var(--error); }
.im-x-keuzelijst-goed { display: flex; gap: 6px; align-items: center; color: var(--succes-tekst); font-size: .78rem; font-weight: 600; }
.im-x-keuzelijst-goed::before { content: "\\2713"; width: 16px; height: 16px; border-radius: 50%; background: var(--succes-tekst); color: #fff; font-size: .66rem; display: grid; place-items: center; animation: im-x-keuzelijst-plop .45s cubic-bezier(.3,1.5,.5,1) both; }
/* 6. AI-voorstel */
.im-x-keuzelijst-ai { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: .78rem; color: var(--on-surface-variant); }
.im-x-keuzelijst-voorstel { position: relative; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 14px; border: 1px solid transparent; border-radius: 999px; background: linear-gradient(var(--surface-lowest), var(--surface-lowest)) padding-box, linear-gradient(90deg, #316bf3, #7c3aed) border-box; color: var(--primary); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; animation: im-x-keuzelijst-in .5s cubic-bezier(.2,.8,.2,1) .2s both; }
.im-x-keuzelijst-voorstel::before { content: "\\2726"; color: #7c3aed; }
.im-x-keuzelijst-voorstel:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .im-x-keuzelijst-schuif { transition: none; } }
`;

export const js = `
(() => {
  const flits = (el, k) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); };
  // 1. Gekozen waarde licht op.
  document.addEventListener("change", (e) => {
    const sel = e.target.closest && e.target.closest("[data-im-x-keuzelijst-licht]");
    if (!sel) return;
    flits(sel.parentElement, "im-x-keuzelijst-flits");
    const hint = sel.closest(".field").querySelector(".hint"); hint.textContent = "Gekozen: " + sel.selectedOptions[0].text + ". Dit tarief komt op de factuurregel."; flits(hint, "im-x-keuzelijst-in");
  });
  // 3. Zoeken in rekeningen.
  const rekeningen = [["4000", "Omzet uit verkoop producten"], ["4010", "Omzet uit diensten"], ["4020", "Omzet uit verkopen - laag tarief"], ["5000", "Lonen - brutosalaris"], ["6100", "Huur bedrijfspand"], ["6200", "Kantoorbehoeften en schrijfgerei"], ["6700", "Autokosten - brandstof/laden"], ["6900", "Verkoopkosten - commissie"]];
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const zoek = (inp) => {
    const q = inp.value.trim().toLowerCase(), lijst = inp.closest(".field").querySelector(".im-x-keuzelijst-lijst");
    const hits = rekeningen.filter(([n, t]) => !q || (n + " " + t).toLowerCase().includes(q));
    const mark = (t) => { if (!q) return esc(t); const i = t.toLowerCase().indexOf(q); return i < 0 ? esc(t) : esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length)); };
    lijst.innerHTML = hits.length ? hits.map(([n, t], i) => "<li><button type='button' data-nr='" + n + "' style='animation-delay:" + (i * 30) + "ms'><b>" + mark(n) + "</b><span>" + mark(t) + "</span></button></li>").join("") : "<li class='im-x-keuzelijst-geen'>Geen rekening gevonden.</li>";
    inp.closest(".field").querySelector(".hint").textContent = hits.length + (hits.length === 1 ? " rekening" : " rekeningen");
  };
  document.addEventListener("input", (e) => { const inp = e.target.closest && e.target.closest("[data-im-x-keuzelijst-zoek]"); if (inp) zoek(inp); });
  document.addEventListener("keydown", (e) => {
    const inp = e.target.closest && e.target.closest("[data-im-x-keuzelijst-zoek]");
    if (inp && e.key === "ArrowDown") { e.preventDefault(); const b = inp.closest(".field").querySelector(".im-x-keuzelijst-lijst button"); if (b) b.focus(); return; }
    const b = e.target.closest && e.target.closest(".im-x-keuzelijst-lijst button");
    if (!b || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
    e.preventDefault(); const li = b.parentElement[e.key === "ArrowDown" ? "nextElementSibling" : "previousElementSibling"];
    if (li && li.querySelector("button")) li.querySelector("button").focus(); else if (e.key === "ArrowUp") b.closest(".field").querySelector("input").focus();
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".im-x-keuzelijst-lijst button");
    if (b) { const inp = b.closest(".field").querySelector("input"); inp.value = b.textContent.replace(/^(\\d{4})/, "$1 "); zoek(inp); inp.focus({ preventScroll: true }); inp.closest(".field").querySelector(".hint").textContent = "Gekozen: " + inp.value + "."; }
  });
  // 4. Meervoudige keuze als chips.
  const chips = (veld) => {
    const doel = veld.querySelector(".im-x-keuzelijst-chips"), aan = [...veld.querySelectorAll(".im-x-keuzelijst-vakjes input:checked")];
    const bestaand = new Set([...doel.children].map((c) => c.dataset.w));
    [...doel.children].forEach((c) => { if (!aan.some((i) => i.value === c.dataset.w)) c.remove(); });
    aan.forEach((i) => { if (bestaand.has(i.value)) return; const c = document.createElement("span"); c.className = "im-x-keuzelijst-chip"; c.dataset.w = i.value; c.textContent = i.value; const x = document.createElement("button"); x.type = "button"; x.textContent = "\\u00d7"; x.setAttribute("aria-label", i.value + " verwijderen"); c.appendChild(x); doel.appendChild(c); });
    veld.querySelector(".hint").textContent = aan.length ? aan.length + " gekozen" : "Nog niets gekozen";
  };
  document.addEventListener("change", (e) => { const i = e.target.closest && e.target.closest(".im-x-keuzelijst-vakjes input"); if (i) chips(i.closest(".field")); });
  document.addEventListener("click", (e) => {
    const x = e.target.closest && e.target.closest(".im-x-keuzelijst-chip button");
    if (!x) return;
    const veld = x.closest(".field"), w = x.parentElement.dataset.w, vak = [...veld.querySelectorAll(".im-x-keuzelijst-vakjes input")].find((i) => i.value === w);
    vak.checked = false; chips(veld); vak.focus({ preventScroll: true });
  });
  document.querySelectorAll("[data-im-x-keuzelijst-multi]").forEach(chips);
  // 5. Fout die oplost.
  document.addEventListener("change", (e) => {
    const sel = e.target.closest && e.target.closest("[data-im-x-keuzelijst-verplicht]");
    if (!sel) return;
    const veld = sel.closest(".field"), ok = sel.value !== "";
    sel.setAttribute("aria-invalid", String(!ok)); veld.querySelector(".error").hidden = ok;
    const goed = veld.querySelector(".im-x-keuzelijst-goed"); goed.hidden = !ok; if (ok) flits(goed, "im-x-keuzelijst-in");
  });
  // 6. AI-voorstel: alleen een voorstel; de gebruiker neemt het over met een klik.
  document.addEventListener("click", (e) => {
    const v = e.target.closest && e.target.closest(".im-x-keuzelijst-voorstel");
    if (!v) return;
    const veld = v.closest(".field"), sel = veld.querySelector("select"); sel.value = v.dataset.waarde;
    flits(sel.parentElement, "im-x-keuzelijst-flits");
    const ai = veld.querySelector(".im-x-keuzelijst-ai"); ai.textContent = "Voorstel overgenomen. U kunt het nog wijzigen."; flits(ai, "im-x-keuzelijst-in"); sel.focus({ preventScroll: true });
  });
  document.querySelectorAll("[data-im-x-keuzelijst-zoek]").forEach(zoek);
  document.addEventListener("im-herspeel", (e) => {
    const sels = [...e.target.querySelectorAll(".im-x-keuzelijst-sel")];
    sels.forEach((s) => s.classList.remove("im-x-keuzelijst-flits")); void e.target.offsetWidth;
    sels.forEach((s) => s.classList.add("im-x-keuzelijst-flits"));
    e.target.querySelectorAll("[data-im-x-keuzelijst-zoek]").forEach(zoek);
  });
})();
`;

export const varianten = [
  variant("Gekozen waarde licht op", `<div class="field im-x-keuzelijst-v"><label class="label" for="im-x-keuzelijst-1">Btw-code</label><div class="im-x-keuzelijst-sel"><select class="input" id="im-x-keuzelijst-1" data-im-x-keuzelijst-licht aria-describedby="im-x-keuzelijst-1h"><option>Hoog 21%</option><option>Laag 9%</option><option>Nul 0%</option></select></div><p class="hint" id="im-x-keuzelijst-1h" aria-live="polite">Kies het tarief voor deze regel.</p></div>`,
    "Een native keuzelijst; na een keuze veegt een zachte glans over het veld en bevestigt de hulptekst de keuze. Alle native toegankelijkheid blijft."),
  variant("Segmenten met glijder", `<fieldset class="im-x-keuzelijst-fs im-x-keuzelijst-v"><legend>Soort relatie</legend><div class="im-x-keuzelijst-seg"><span class="im-x-keuzelijst-schuif" aria-hidden="true"></span><input type="radio" name="im-x-keuzelijst-2" id="im-x-keuzelijst-2a" checked><label for="im-x-keuzelijst-2a">Klant</label><input type="radio" name="im-x-keuzelijst-2" id="im-x-keuzelijst-2b"><label for="im-x-keuzelijst-2b">Leverancier</label><input type="radio" name="im-x-keuzelijst-2" id="im-x-keuzelijst-2c"><label for="im-x-keuzelijst-2c">Beide</label></div></fieldset>`,
    "Voor twee tot vier korte opties: een vlak met verlooplijn glijdt naar de gekozen optie. Echte keuzerondjes, dus pijltoetsen en schermlezers werken zonder script."),
  variant("Zoekbaar met markering", `<div class="field im-x-keuzelijst-v"><label class="label" for="im-x-keuzelijst-3">Grootboekrekening</label><input class="input" id="im-x-keuzelijst-3" type="search" autocomplete="off" value="kant" data-im-x-keuzelijst-zoek aria-describedby="im-x-keuzelijst-3h"><ul class="im-x-keuzelijst-lijst" aria-label="Gevonden rekeningen"></ul><p class="hint" id="im-x-keuzelijst-3h" aria-live="polite"></p></div>`,
    "Voor lange lijsten: typ een deel van het nummer of de naam; de treffers vallen na elkaar in en het gezochte deel krijgt een zachte markering. Pijl omlaag gaat de lijst in."),
  variant("Meervoudig met chips", `<div class="field im-x-keuzelijst-v" data-im-x-keuzelijst-multi><span class="label" id="im-x-keuzelijst-4l">Kostenplaatsen</span><div class="im-x-keuzelijst-chips" aria-live="polite"></div><div class="im-x-keuzelijst-vakjes" role="group" aria-labelledby="im-x-keuzelijst-4l"><label><input type="checkbox" value="Winkel" checked> Winkel</label><label><input type="checkbox" value="Bakkerij" checked> Bakkerij</label><label><input type="checkbox" value="Bezorging"> Bezorging</label></div><p class="hint"></p></div>`,
    "Elke gekozen optie verschijnt als chip die veerkrachtig in beeld springt; het kruisje (met een raakvlak van 44 px) haalt haar weg en zet de focus op het vakje terug."),
  variant("Fout die oplost", `<div class="field im-x-keuzelijst-v"><label class="label" for="im-x-keuzelijst-5">Relatie</label><div class="im-x-keuzelijst-sel"><select class="input" id="im-x-keuzelijst-5" aria-invalid="true" aria-describedby="im-x-keuzelijst-5f" data-im-x-keuzelijst-verplicht><option value="">Kies een relatie</option><option>Bakkerij De Korf B.V.</option><option>Molen De Hoop</option></select></div><p class="error" id="im-x-keuzelijst-5f" role="alert">Kies een relatie.</p><p class="im-x-keuzelijst-goed" role="status" hidden>Relatie gekozen.</p></div>`,
    "Een verplichte keuze met fout. Na een geldige keuze kleurt de rand rustig terug en springt een groen vinkje in beeld in plaats van de melding."),
  variant("Met AI-voorstel", `<div class="field im-x-keuzelijst-v"><label class="label" for="im-x-keuzelijst-6">Grootboekrekening</label><div class="im-x-keuzelijst-sel"><select class="input" id="im-x-keuzelijst-6"><option value="">Kies een rekening</option><option value="6200">6200 Kantoorbehoeften en schrijfgerei</option><option value="6700">6700 Autokosten - brandstof/laden</option><option value="6900">6900 Verkoopkosten - commissie</option></select></div><p class="im-x-keuzelijst-ai" aria-live="polite">Voorstel: <button type="button" class="im-x-keuzelijst-voorstel" data-waarde="6200">6200 Kantoorbehoeften en schrijfgerei</button></p></div>`,
    "Een AI-voorstel staat als knop met verlooprand onder de lege keuzelijst. Het voorstel boekt niets: pas na een klik vult het de keuzelijst, en de gebruiker kan het nog wijzigen."),
];
