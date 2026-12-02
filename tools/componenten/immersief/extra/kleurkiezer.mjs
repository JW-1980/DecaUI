// Aanvullende immersieve varianten van Kleurkiezer. Klassen: .im-x-kleurkiezer-
import { variant } from "../runtime.mjs";

const p = "im-x-kleurkiezer-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}set { width: 100%; max-width: 320px; min-width: 0; border: 0; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; text-align: left; }
.${p}set legend { font-weight: 700; margin-bottom: 4px; }
.${p}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 44px; }
.${p}rij > span { min-width: 0; }
.${p}rij input[type="color"] { width: 44px; height: 44px; padding: 2px; border: 1px solid var(--outline-variant); border-radius: 8px; background: #fff; cursor: pointer; transition: transform .35s ${zacht}; }
.${p}rij input[type="color"]:hover { transform: scale(1.06); }
.${p}rij input[type="color"]:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* 1. Live staaf */
.${p}mini { flex: 1 1 80px; display: flex; align-items: flex-end; gap: 3px; height: 30px; min-width: 60px; }
.${p}mini i { flex: 1; border-radius: 2px 2px 0 0; background: var(--k); transition: background-color .45s ${zacht}; }
/* 2. Contrast */
.${p}meter { display: inline-flex; align-items: center; gap: 6px; padding: 3px 8px; border-radius: 12px; font-size: .76rem; font-weight: 600; font-variant-numeric: tabular-nums; transition: background-color .45s ${zacht}, color .45s ${zacht}; }
.${p}meter[data-ok="true"] { background: var(--succes-vlak); color: var(--succes-tekst); }
.${p}meter[data-ok="false"] { background: var(--aandacht-vlak); color: var(--aandacht-tekst); }
.${p}proef { display: inline-grid; place-items: center; min-width: 64px; height: 30px; padding: 0 8px; border-radius: 6px; background: var(--k); color: #fff; font-size: .78rem; font-weight: 600; transition: background-color .45s ${zacht}; }
/* 3. Standaard */
.${p}staal { position: relative; width: 44px; height: 44px; border-radius: 8px; border: 1px solid var(--outline-variant); overflow: hidden; background: var(--k); transition: background-color .5s ${zacht}; }
.${p}staal::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.7) 50%, transparent 70%); transform: translateX(-110%); }
.${p}set.${p}terug .${p}staal::after { animation: ${p}veeg .9s ${zacht}; }
@keyframes ${p}veeg { to { transform: translateX(110%); } }
.${p}set .hint { opacity: 0; transform: translateY(-3px); transition: opacity .4s ease, transform .45s ${zacht}; }
.${p}set.${p}terug .hint { opacity: 1; transform: none; }
/* 4. Grafiekvoorbeeld */
.${p}grafiek { display: flex; align-items: flex-end; gap: 6px; height: 70px; padding: 8px; border: 1px solid var(--outline-variant); border-radius: 8px; background: #fff; }
.${p}grafiek span { flex: 1; display: flex; align-items: flex-end; gap: 2px; height: 100%; }
.${p}grafiek i { flex: 1; border-radius: 2px 2px 0 0; transition: background-color .45s ${zacht}; }
.${p}grafiek i:nth-child(1) { background: var(--k1); } .${p}grafiek i:nth-child(2) { background: var(--k2); } .${p}grafiek i:nth-child(3) { background: var(--k3); }
/* 5. Kopiëren */
.${p}hex { flex: 1 1 100px; min-width: 0; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline); border-radius: 6px; font: .86rem var(--mono); text-transform: uppercase; }
.${p}kopie { position: relative; }
.${p}kopie svg { width: 18px; height: 18px; }
.${p}kopie .${p}v { stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset .45s ${zacht}; }
.${p}kopie .${p}d { transition: opacity .3s ease; }
.${p}kopie.${p}klaar .${p}v { stroke-dashoffset: 0; }
.${p}kopie.${p}klaar .${p}d { opacity: 0; }
`;

export const js = `
(() => {
  const P = "${p}";
  const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const lum = (h) => { const n = parseInt(h.slice(1), 16); return 0.2126 * lin(n >> 16 & 255) + 0.7152 * lin(n >> 8 & 255) + 0.0722 * lin(n & 255); };
  const nl = new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  function meet(inp) {
    const set = inp.closest("." + P + "set"), m = set.querySelector("." + P + "meter");
    set.style.setProperty("--k", inp.value);
    if (!m) return;
    const r = 1.05 / (lum(inp.value) + 0.05);
    const ok = r >= 4.5;
    m.dataset.ok = String(ok);
    m.textContent = (ok ? "✓ " : "! ") + "Contrast " + nl.format(r) + " : 1 " + (ok ? "voldoet" : "te weinig voor witte tekst");
  }
  document.querySelectorAll("." + P + "set [data-" + P + "meet]").forEach(meet);
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (!t.closest) return;
    if (t.matches("[data-" + P + "meet]")) meet(t);
    if (t.matches("[data-" + P + "var]")) { const s = t.closest("." + P + "set"); s.style.setProperty(t.dataset.imXKleurkiezerVar, t.value); s.classList.remove(P + "terug"); }
    if (t.matches("[data-" + P + "hexbron]")) { const s = t.closest("." + P + "set"); s.querySelector("." + P + "hex").value = t.value.toUpperCase(); }
  });
  document.addEventListener("click", (e) => {
    const r = e.target.closest && e.target.closest("[data-" + P + "standaard]");
    if (r) { const s = r.closest("." + P + "set"), inp = s.querySelector("input[type=color]"); inp.value = r.dataset.imXKleurkiezerStandaard; s.style.setProperty("--k", inp.value); s.classList.remove(P + "terug"); void s.offsetWidth; s.classList.add(P + "terug"); }
    const k = e.target.closest && e.target.closest("." + P + "kopie");
    if (k) {
      const s = k.closest("." + P + "set"), w = s.querySelector("." + P + "hex").value, st = s.querySelector("[role=status]");
      const klaar = () => { k.classList.add(P + "klaar"); st.textContent = w + " gekopieerd."; setTimeout(() => k.classList.remove(P + "klaar"), 1800); };
      try { navigator.clipboard.writeText(w).then(klaar, () => { st.textContent = "Kopiëren lukte niet; selecteer de code en kopieer handmatig."; }); }
      catch (_) { st.textContent = "Kopiëren lukte niet; selecteer de code en kopieer handmatig."; }
    }
  });
})();
`;

export const varianten = [
  variant(
    "Kleur met live minigrafiek",
    `<fieldset class="${p}set" style="--k:#00288e"><legend>Kleuren</legend><label class="${p}rij"><input type="color" value="#00288e" aria-label="Kleur van Omzet" data-${p}var="--k"><span>Omzet</span><span class="${p}mini" aria-hidden="true"><i style="height:40%"></i><i style="height:65%"></i><i style="height:50%"></i><i style="height:85%"></i><i style="height:70%"></i></span></label></fieldset>`,
    "Naast de kleurrij staat een minigrafiek die de gekozen kleur direct en vloeiend overneemt, zodat je de kleur ziet zoals hij in een rapport komt."
  ),
  variant(
    "Contrast dat meerekent",
    `<fieldset class="${p}set" style="--k:#ffe08a"><legend>Kleuren</legend><label class="${p}rij"><input type="color" value="#ffe08a" aria-label="Kleur van Omzet" data-${p}meet><span>Omzet</span><span class="${p}proef" aria-hidden="true">Tekst</span></label><p class="${p}meter" role="status" aria-live="polite" data-ok="false">Contrast wordt berekend…</p></fieldset>`,
    "Bij elke kleurwijziging rekent de kiezer de contrastverhouding met witte tekst uit (WCAG-formule) en toont die als getal met voldoet of te weinig; de kleur van het label is een extra, niet de enige aanwijzing."
  ),
  variant(
    "Terug naar standaard",
    `<fieldset class="${p}set" style="--k:#0f766e"><legend>Kleuren</legend><div class="${p}rij"><span class="${p}staal" aria-hidden="true"></span><label class="${p}rij"><input type="color" value="#0f766e" aria-label="Kleur van Omzet" data-${p}var="--k"><span>Omzet</span></label><button type="button" class="btn btn-text" data-${p}standaard="#0051d5">Standaard</button></div><p class="hint" role="status">De kleur is teruggezet naar het palet.</p></fieldset>`,
    "Standaard laat de staal vloeiend terugkleuren naar het palet, met één lichtstreep als bevestiging en een hint die rustig verschijnt. Voor de toestanden Eigen kleur en Terug naar standaard."
  ),
  variant(
    "Meerdere reeksen met voorbeeld",
    `<fieldset class="${p}set" style="--k1:#00288e;--k2:#0051d5;--k3:#9bb4f0"><legend>Kleuren</legend><div class="${p}grafiek" aria-hidden="true">${[[55, 40, 20], [70, 45, 25], [62, 50, 30], [88, 52, 35]].map((g) => `<span>${g.map((h) => `<i style="height:${h}%"></i>`).join("")}</span>`).join("")}</div>${[["Omzet", "#00288e", "--k1"], ["Kosten", "#0051d5", "--k2"], ["Resultaat", "#9bb4f0", "--k3"]].map(([n, k, v]) => `<label class="${p}rij"><input type="color" value="${k}" aria-label="Kleur van ${n}" data-${p}var="${v}"><span>${n}</span></label>`).join("")}</fieldset>`,
    "Een gegroepeerde staafgrafiek boven de drie kleurrijen kleurt direct mee, zodat je ziet of de reeksen genoeg van elkaar verschillen. Voor de toestand Meerdere reeksen."
  ),
  variant(
    "Kleurcode kopiëren",
    `<fieldset class="${p}set"><legend>Huiskleur</legend><div class="${p}rij"><input type="color" value="#0051d5" aria-label="Huiskleur" data-${p}hexbron style="width:44px;height:44px;padding:2px;border:1px solid var(--outline-variant);border-radius:8px;background:#fff"><input class="${p}hex" value="#0051D5" readonly aria-label="Kleurcode"><button type="button" class="btn btn-secondary ${p}kopie" aria-label="Kleurcode kopiëren"><svg viewBox="0 0 20 20" aria-hidden="true"><g class="${p}d" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="10" height="11" rx="2"/><path d="M4 13V5a2 2 0 0 1 2-2h7"/></g><path class="${p}v" d="M4 10.5l4 4 8-9" fill="none" stroke="#047857" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><p class="hint" role="status" aria-live="polite" style="opacity:1;transform:none"></p></fieldset>`,
    "De kopieerknop zet de code op het klembord; het pictogram wisselt rustig naar een getekend vinkje en een statusregel bevestigt het. Lukt kopiëren niet, dan zegt de regel dat. Voor het overnemen van de huiskleur in een ander programma."
  ),
];
