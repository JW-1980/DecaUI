// Kandidaat-component Veldgroep (fieldset met legend, hulptekst, groepsfout). Ontwerp, geen implementatie in packages/ui (§2.1).
import { variant, staat } from "../runtime.mjs";

const veld = (id, label, waarde = "", extra = "") =>
  `<div class="field"><label class="label" for="${id}">${label}</label><input class="input" id="${id}" type="text" autocomplete="off"${waarde ? ` value="${waarde}"` : ""}${extra ? " " + extra : ""}></div>`;
const optie = (naam, id, tekst, soort = "radio", extra = "") =>
  `<label class="nw-vg-optie" for="${id}"><input type="${soort}" name="${naam}" id="${id}"${extra ? " " + extra : ""}><span>${tekst}</span></label>`;
const groep = (pfx, legenda, inhoud, { hint = "", fout = "", uit = false, kol = 1, verborgen = false, rij = false } = {}) => {
  const desc = [hint && `${pfx}-h`, fout && `${pfx}-f`].filter(Boolean).join(" ");
  return `<div class="nw-vg-wrap"><fieldset class="nw-vg${fout ? " heeft-fout" : ""}"${uit ? " disabled" : ""}${desc ? ` aria-describedby="${desc}"` : ""}><legend${verborgen ? ' class="sr-only"' : ""}>${legenda}</legend>${hint ? `<p class="nw-vg-hint" id="${pfx}-h">${hint}</p>` : ""}<div class="${rij ? "nw-vg-rij" : "nw-vg-velden" + (kol === 2 ? " nw-vg-k2" : "")}">${inhoud}</div>${fout ? `<p class="nw-vg-fout" id="${pfx}-f"><span aria-hidden="true">&#9888;</span><span><span class="sr-only">Fout: </span>${fout}</span></p>` : ""}</fieldset></div>`;
};
const breed = (html) => html.replace('<figure class="state">', '<figure class="state nw-vg-breed">');
const adres = (p) => veld(`${p}-straat`, "Straat", "Dorpsstraat") + veld(`${p}-nr`, "Huisnummer", "14") + veld(`${p}-pc`, "Postcode", "3511 AB") + veld(`${p}-pl`, "Plaats", "Utrecht");

export const css = `
.nw-vg-wrap { container-type: inline-size; width: 100%; min-width: 0; }
.nw-vg { margin: 0; min-width: 0; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--on-surface); }
.nw-vg > legend:not(.sr-only) { float: left; width: 100%; padding: 0; margin: 0 0 4px; font-size: 1rem; font-weight: 700; overflow-wrap: anywhere; }
.nw-vg > legend:not(.sr-only) ~ * { clear: both; }
.nw-vg-hint { margin: 0 0 12px; color: var(--on-surface-variant); font-size: .82rem; }
.nw-vg-velden { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); margin-top: 12px; }
.nw-vg-hint + .nw-vg-velden, .nw-vg-hint + .nw-vg-rij { margin-top: 0; }
.nw-vg-rij { display: flex; flex-wrap: wrap; gap: 12px; }
.nw-vg-rij > * { flex: 1 1 140px; min-width: 0; }
.nw-vg-optie { display: flex; align-items: center; gap: 10px; min-height: 44px; cursor: pointer; }
.nw-vg-optie input { flex: none; width: 20px; height: 20px; margin: 0; accent-color: var(--primary); }
.nw-vg-fout { display: flex; gap: 8px; margin: 12px 0 0; color: var(--kritiek-tekst); font-size: .85rem; font-weight: 600; }
.nw-vg.heeft-fout { border-color: var(--kritiek-rand); border-left: 4px solid var(--kritiek-tekst); background: var(--kritiek-vlak); }
.nw-vg:disabled { background: var(--surface-low); color: var(--on-disabled); }
.nw-vg:disabled .nw-vg-optie { cursor: not-allowed; }
@container (min-width: 460px) { .nw-vg-k2 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.nw-vg-breed { grid-column: 1 / -1; }
.nw-vg-smal { max-width: 300px; }

/* Variant 1: vulgraad */
.im-x-veldgroep-voortgang { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 12px; margin: 4px 0 12px; }
.im-x-veldgroep-voortgang .bar { display: block; height: 6px; border-radius: 6px; background: var(--surface-container); overflow: hidden; }
.im-x-veldgroep-voortgang .bar i { display: block; height: 100%; border-radius: 6px; background: linear-gradient(90deg, #316bf3, #00288e); transform-origin: left center; transform: scaleX(var(--p, 0)); transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.im-x-veldgroep-voortgang .tekst { font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.im-x-veldgroep-voortgang.klaar .tekst { color: var(--succes-tekst); }

/* Variant 2: focuslicht */
.im-x-veldgroep-licht { position: relative; isolation: isolate; }
.im-x-veldgroep-licht::before { content: ""; position: absolute; inset: -1px; z-index: -1; border-radius: 11px; border: 2px solid var(--secondary); box-shadow: 0 0 0 5px rgba(49,107,243,.14); opacity: 0; transition: opacity .35s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-veldgroep-licht:focus-within::before { opacity: 1; }
.im-x-veldgroep-licht > legend { transition: color .3s; }
.im-x-veldgroep-licht:focus-within > legend { color: var(--primary); }
.im-x-veldgroep-licht .hulp { margin: 12px 0 0; color: var(--on-surface-variant); font-size: .8rem; }

/* Variant 3: inklapbare groep */
.nw-vg.im-x-veldgroep-uit > legend { margin: 0; }
.im-x-veldgroep-uit .kop { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; min-height: 44px; padding: 0; border: 0; background: transparent; color: var(--on-surface); font: inherit; font-weight: 700; text-align: left; cursor: pointer; }
.im-x-veldgroep-uit .kop svg { flex: none; transition: transform .3s cubic-bezier(.2,.8,.2,1); color: var(--primary); }
.im-x-veldgroep-uit .kop[aria-expanded="true"] svg { transform: rotate(180deg); }
.im-x-veldgroep-uit .samenvatting { margin: 0; color: var(--on-surface-variant); font-size: .85rem; overflow-wrap: anywhere; }
.im-x-veldgroep-uit .inhoud:not([hidden]) { animation: im-x-veldgroep-in .4s cubic-bezier(.2,.8,.2,1) both; margin-top: 8px; }
@keyframes im-x-veldgroep-in { from { opacity: 0; transform: translateY(-8px); } }

/* Variant 4: controle met schudden */
.im-x-veldgroep-check .nw-vg-fout[hidden] { display: none; }
.im-x-veldgroep-check.schud { animation: im-x-veldgroep-schud .45s cubic-bezier(.36,.07,.19,.97) both; }
@keyframes im-x-veldgroep-schud { 20% { transform: translateX(-5px); } 40% { transform: translateX(5px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(3px); } }
.im-x-veldgroep-check .uitkomst { margin: 12px 0 0; font-size: .85rem; font-weight: 600; color: var(--succes-tekst); }
.im-x-veldgroep-check .acties { margin-top: 12px; }

/* Variant 5: segmentkeuze */
.im-x-veldgroep-seg { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 4px; border-radius: 999px; background: var(--surface-container); margin-top: 4px; }
.im-x-veldgroep-seg input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
.im-x-veldgroep-seg label { position: relative; z-index: 1; display: grid; place-items: center; min-height: 44px; padding: 0 2px; font-size: .92rem; border-radius: 999px; color: var(--on-surface-variant); font-weight: 600; text-align: center; cursor: pointer; transition: color .3s; }
.im-x-veldgroep-seg input:checked + label { color: #fff; }
.im-x-veldgroep-seg input:focus-visible + label { outline: 2px solid var(--secondary); outline-offset: 2px; }
.im-x-veldgroep-seg .pil { position: absolute; left: 4px; top: 4px; bottom: 4px; width: calc((100% - 8px) / 3); border-radius: 999px; background: linear-gradient(135deg, #0051d5, #00288e); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
@container (max-width: 340px) { .im-x-veldgroep-seg label { font-size: .8rem; padding: 0; } }
.im-x-veldgroep-seg:has(input:nth-of-type(2):checked) .pil { transform: translateX(100%); }
.im-x-veldgroep-seg:has(input:nth-of-type(3):checked) .pil { transform: translateX(200%); }

/* Variant 6: schakelbare groep */
.nw-vg.im-x-veldgroep-sch > legend { margin: 0; }
.im-x-veldgroep-sch .velden { display: grid; gap: 12px; margin-top: 8px; transition: opacity .35s cubic-bezier(.2,.8,.2,1), transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-veldgroep-sch:disabled .velden { opacity: .55; transform: translateY(-2px); }

/* Variant 7: stappenrail */
.im-x-veldgroep-rail { list-style: none; margin: 0; padding: 0; width: 100%; }
.im-x-veldgroep-rail > li { position: relative; padding: 0 0 14px 40px; }
.im-x-veldgroep-rail > li::before { content: ""; position: absolute; left: 13px; top: 32px; bottom: 0; width: 2px; border-radius: 2px; background: var(--outline-variant); }
.im-x-veldgroep-rail > li:last-child { padding-bottom: 0; }
.im-x-veldgroep-rail > li:last-child::before { display: none; }
.im-x-veldgroep-rail .knoop { position: absolute; left: 0; top: 4px; display: grid; place-items: center; width: 28px; height: 28px; border: 2px solid var(--outline); border-radius: 50%; background: var(--surface-lowest); color: var(--on-surface-variant); font-size: .8rem; font-weight: 700; transition: background .35s, border-color .35s, color .35s; }
.im-x-veldgroep-rail li.actief .knoop { border-color: var(--secondary); color: var(--primary); box-shadow: 0 0 0 4px rgba(49,107,243,.14); }
.im-x-veldgroep-rail li.klaar .knoop { border-color: var(--succes-tekst); background: var(--succes-tekst); color: #fff; }
.im-x-veldgroep-rail li.klaar::before { background: var(--succes-tekst); }
.im-x-veldgroep-rail .nw-vg { padding: 12px 14px; }
.im-x-veldgroep-rail .nw-vg:disabled { opacity: .7; }
.im-x-veldgroep-rail .acties { margin-top: 12px; }
.im-x-veldgroep-rail li.actief .nw-vg { border-color: var(--secondary); }

/* Variant 8: live voorbeeld */
.im-x-veldgroep-live { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; width: 100%; }
@container (min-width: 520px) { .im-x-veldgroep-live { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; } }
.im-x-veldgroep-voorbeeld { margin: 0; padding: 14px 16px; border: 1px dashed var(--outline); border-radius: 10px; background: linear-gradient(135deg, #f3f6ff, #eef2ff); font-size: .9rem; line-height: 1.5; overflow-wrap: anywhere; }
.im-x-veldgroep-voorbeeld h4 { margin: 0 0 6px; color: var(--on-surface-variant); font-size: .72rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.im-x-veldgroep-voorbeeld p { margin: 0; }
.im-x-veldgroep-voorbeeld .flits { animation: im-x-veldgroep-flits .6s cubic-bezier(.2,.8,.2,1); }
@keyframes im-x-veldgroep-flits { from { opacity: .25; transform: translateX(-4px); } }
@media (prefers-reduced-motion: reduce) { .im-x-veldgroep-check.schud { animation: none !important; } }
`;

export const js = `(() => {
  const tel = (g) => {
    const velden = g.querySelectorAll("input"); let n = 0;
    velden.forEach((i) => { if (i.value.trim()) n++; });
    const p = g.querySelector(".im-x-veldgroep-voortgang");
    p.style.setProperty("--p", String(n / velden.length));
    p.classList.toggle("klaar", n === velden.length);
    p.querySelector(".tekst").textContent = n === velden.length ? "Alles ingevuld" : n + " van " + velden.length + " ingevuld";
  };
  const naam = (g) => (g.querySelector("[data-vg-naam]").value.trim()) || "Naam van de klant";
  const toonVoorbeeld = (g, bron) => {
    const v = g.querySelector(".im-x-veldgroep-voorbeeld"); if (!v) return;
    const w = (s) => g.querySelector("[data-vg-" + s + "]").value.trim();
    const regels = { naam: naam(g), straat: (w("straat") + " " + w("nr")).trim() || "Straat en huisnummer", plaats: (w("pc") + " " + w("pl")).trim() || "Postcode en plaats" };
    for (const k in regels) { const p = v.querySelector("[data-vg-uit='" + k + "']"); if (p.textContent !== regels[k]) { p.textContent = regels[k]; if (bron) { p.classList.remove("flits"); void p.offsetWidth; p.classList.add("flits"); } } }
  };
  const kies = (li, stap) => {
    li.classList.toggle("actief", stap === "actief"); li.classList.toggle("klaar", stap === "klaar");
    li.querySelector("fieldset").disabled = stap !== "actief";
    const k = li.querySelector(".knoop"); k.textContent = stap === "klaar" ? "\\u2713" : li.dataset.nr;
    const s = li.querySelector(".sr-only.stand"); if (s) s.textContent = stap === "klaar" ? " (afgerond)" : stap === "actief" ? " (huidige stap)" : " (nog niet beschikbaar)";
  };
  const rail = (r) => { r.querySelectorAll("li").forEach((li, i) => kies(li, i === 0 ? "actief" : "wacht")); };
  document.addEventListener("input", (e) => {
    const g = e.target.closest && e.target.closest("[data-vg-voortgang]"); if (g) tel(g);
    const l = e.target.closest && e.target.closest("[data-vg-live]"); if (l) toonVoorbeeld(l, true);
    const c = e.target.closest && e.target.closest("[data-vg-check]");
    if (c && c.querySelector("input:checked")) { const q = c.querySelector("fieldset"); q.querySelector(".nw-vg-fout").hidden = true; q.classList.remove("heeft-fout", "schud"); q.removeAttribute("aria-describedby"); q.querySelector(".uitkomst").textContent = ""; }
  });
  document.addEventListener("change", (e) => {
    const s = e.target.closest && e.target.closest("[data-vg-schakel]");
    if (s) { const f = s.closest("fieldset"); f.disabled = !s.checked; f.querySelector(".uitleg").textContent = s.checked ? "Vul het factuuradres in." : "De velden zijn uitgeschakeld zolang het factuuradres gelijk is aan het bezoekadres."; }
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : e.target.parentElement; if (!t) return;
    const kop = t.closest("[data-vg-kop]");
    if (kop) {
      const open = kop.getAttribute("aria-expanded") !== "true", f = kop.closest("fieldset");
      kop.setAttribute("aria-expanded", String(open)); f.querySelector(".inhoud").hidden = !open; f.querySelector(".samenvatting").hidden = open; return;
    }
    const ctl = t.closest("[data-vg-controleer]");
    if (ctl) {
      const f = ctl.closest("[data-vg-check]") || ctl.closest(".im-x-veldgroep-check"), fs = f.querySelector("fieldset") || f;
      const gekozen = Array.from(fs.querySelectorAll("input:checked")).map((i) => i.value);
      const fout = fs.querySelector(".nw-vg-fout"), uit = fs.querySelector(".uitkomst");
      if (!gekozen.length) {
        fout.hidden = false; fs.classList.add("heeft-fout"); fs.setAttribute("aria-describedby", fout.id); uit.textContent = "";
        fs.classList.remove("schud"); void fs.offsetWidth; fs.classList.add("schud"); fs.querySelector("input").focus({ preventScroll: true });
      } else { fout.hidden = true; fs.classList.remove("heeft-fout", "schud"); fs.removeAttribute("aria-describedby"); uit.textContent = "Gekozen: " + gekozen.join(", ") + ". Er is niets verzonden."; }
      return;
    }
    const vol = t.closest("[data-vg-volgende]");
    if (vol) {
      const li = vol.closest("li"), r = li.parentElement, v = li.nextElementSibling;
      kies(li, "klaar"); if (v) { kies(v, "actief"); const i = v.querySelector("input"); if (i) i.focus({ preventScroll: true }); } else { const st = vol.closest("ol").parentElement.querySelector("[role=status]"); st.textContent = "Alle stappen zijn afgerond. Er is niets verzonden."; st.focus({ preventScroll: true }); }
    }
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll(".im-x-veldgroep-rail").forEach((r) => { rail(r); r.parentElement.querySelector("[role=status]").textContent = ""; });
    fig.querySelectorAll("[data-vg-check]").forEach((c) => { const q = c.querySelector("fieldset"); q.querySelectorAll("input").forEach((i) => { i.checked = false; }); q.querySelector(".nw-vg-fout").hidden = true; q.classList.remove("heeft-fout", "schud"); q.removeAttribute("aria-describedby"); q.querySelector(".uitkomst").textContent = ""; });
    fig.querySelectorAll(".im-x-veldgroep-licht").forEach((f) => { const i = f.querySelector("input"); if (i) i.focus({ preventScroll: true }); });
  });
  document.querySelectorAll("[data-vg-voortgang]").forEach(tel);
  document.querySelectorAll("[data-vg-live]").forEach((l) => toonVoorbeeld(l, false));
  document.querySelectorAll(".im-x-veldgroep-rail").forEach(rail);
})();`;

const chev = `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const stap = (nr, titel, inhoud, knop) =>
  `<li data-nr="${nr}"${nr === 1 ? ' class="actief"' : ""}><span class="knoop" aria-hidden="true">${nr}</span><div class="nw-vg-wrap"><fieldset class="nw-vg"${nr === 1 ? "" : " disabled"}><legend>Stap ${nr}: ${titel}<span class="sr-only stand">${nr === 1 ? " (huidige stap)" : " (nog niet beschikbaar)"}</span></legend><div class="nw-vg-velden">${inhoud}</div><div class="acties"><button type="button" class="btn btn-primary" data-vg-volgende>${knop}</button></div></fieldset></div></li>`;

export const sectie = {
  titel: "Veldgroep",
  doel: "Groepeert samenhorende velden in een `<fieldset>` met `<legend>`, een hulptekst en een groepsfout, als sectie in een formulier of als radio- en selectievakjegroep. Nog geen component in packages/ui; nu los gebouwd in 104 bestanden met 38 verschillende klassen (o.a. apps/web/src/paginas/BtwCodesPagina.tsx, …/SalarisPaginas.tsx en apps/mobiel/src/HubActies.tsx).",
  props: [
    ["legenda", "ReactNode", "Verplichte naam van de groep; wordt als `<legend>` getoond en door schermlezers voor elk veld voorgelezen."],
    ["verborgenLegenda", "boolean", "Legenda alleen voor schermlezers (`sr-only`), voor een compacte groep waarvan de context al duidelijk is."],
    ["beschrijving", "ReactNode", "Hulptekst onder de legenda; gekoppeld met `aria-describedby`."],
    ["fout", "ReactNode", "Groepsfout onder de velden, met het woord *Fout* voor schermlezers en een pictogram; gekoppeld met `aria-describedby`. De rand wordt rood."],
    ["kolommen", "1 | 2 | 3", "Aantal kolommen met velden vanaf een container van 460px; daaronder altijd onder elkaar."],
    ["uitgeschakeld", "boolean", "Zet `disabled` op de `<fieldset>`: alle velden erin zijn uitgeschakeld. Leg in de beschrijving uit waarom."],
    ["children", "ReactNode", "De velden of opties van de groep."],
    ["Toetsenbord", "Tab, pijltjes", "De fieldset is niet zelf focusbaar. Binnen een radiogroep verplaatsen de pijltoetsen de keuze; elke optie is minstens 44px hoog."],
  ],
  staten: [
    breed(staat("Standaard", groep("nw-veldgroep-a", "Factuuradres", adres("nw-veldgroep-a"), { kol: 2 }), "Legenda boven de velden; twee kolommen vanaf een container van 460px, daaronder onder elkaar.")),
    staat("Met beschrijving", groep("nw-veldgroep-b", "Betaaltermijn", optie("nw-veldgroep-b-t", "nw-veldgroep-b-1", "14 dagen") + optie("nw-veldgroep-b-t", "nw-veldgroep-b-2", "30 dagen", "radio", "checked") + optie("nw-veldgroep-b-t", "nw-veldgroep-b-3", "60 dagen"), { hint: "Geldt voor nieuwe facturen aan deze klant." }), "De hulptekst hoort bij de hele groep en wordt na de legenda voorgelezen."),
    staat("Met groepsfout", groep("nw-veldgroep-c", "Btw-tarieven op deze factuur", optie("nw-veldgroep-c-t", "nw-veldgroep-c-1", "21% (hoog tarief)", "checkbox") + optie("nw-veldgroep-c-t", "nw-veldgroep-c-2", "9% (laag tarief)", "checkbox") + optie("nw-veldgroep-c-t", "nw-veldgroep-c-3", "0% (vrijgesteld)", "checkbox"), { fout: "Kies minstens één btw-tarief." }), "De fout hoort bij de groep, niet bij één veld; <code>aria-describedby</code> op de fieldset koppelt hem."),
    staat("Uitgeschakeld", groep("nw-veldgroep-d", "Bankkoppeling", veld("nw-veldgroep-d-iban", "IBAN", "NL91 ABNA 0417 1643 00") + veld("nw-veldgroep-d-naam", "Naam rekeninghouder", "Bakkerij De Gouden Korst"), { uit: true, hint: "Alleen de eigenaar kan de bankkoppeling wijzigen." }), "<code>disabled</code> op de fieldset schakelt alle velden uit; de reden staat in de hulptekst."),
    staat("Compact (legenda verborgen)", groep("nw-veldgroep-e", "Periode", veld("nw-veldgroep-e-van", "Van", "01-10-2026") + veld("nw-veldgroep-e-tot", "Tot", "31-12-2026"), { verborgen: true, rij: true }), "De legenda <em>Periode</em> is alleen zichtbaar voor schermlezers; de labels van de velden zijn genoeg voor het oog."),
    staat("Telefoonvorm (smal)", `<div class="nw-vg-smal">${groep("nw-veldgroep-f", "Factuuradres", adres("nw-veldgroep-f"), { kol: 2, hint: "Op een telefoon staan de velden onder elkaar." })}</div>`, "Onder 460px container staat elk veld op een eigen regel; de aanraakdoelen blijven 44px."),
  ],
  verbeterpunten: [
    "Eén component vervangt 104 losse `<fieldset>`-bouwsels met 38 klassen; legenda, hulptekst en fout zijn dan altijd op dezelfde manier gekoppeld.",
    "De groepsfout met `aria-describedby`, het woord *Fout* voor schermlezers en een pictogram naast kleur is standaard, in plaats van per formulier opnieuw te bouwen.",
    "De kolomindeling volgt de breedte van de container en niet van het venster, zodat dezelfde groep in een dialoog, een zijpaneel en een pagina goed staat; `Keuzekaarten` kan erop bouwen.",
  ],
};

export const varianten = [
  variant(
    "Vulgraad",
    `<div style="width:100%" class="nw-vg-wrap" data-vg-voortgang><fieldset class="nw-vg"><legend>Bedrijfsgegevens</legend><div class="im-x-veldgroep-voortgang" style="--p:.5"><span class="bar" aria-hidden="true"><i></i></span><span class="tekst" role="status" aria-live="polite">2 van 4 ingevuld</span></div><div class="nw-vg-velden nw-vg-k2" style="margin-top:0">${veld("im-x-veldgroep-v-naam", "Bedrijfsnaam", "Bakkerij De Gouden Korst") + veld("im-x-veldgroep-v-kvk", "KvK-nummer", "12345678") + veld("im-x-veldgroep-v-btw", "Btw-nummer") + veld("im-x-veldgroep-v-iban", "IBAN")}</div></fieldset></div>`,
    "De groep telt tijdens het typen hoeveel velden zijn ingevuld, met een balk en tekst; de tekst staat in een beleefde live-regio.",
  ),
  variant(
    "Focuslicht",
    `<div class="nw-vg-wrap"><fieldset class="nw-vg im-x-veldgroep-licht"><legend>Contactpersoon</legend><div class="nw-vg-velden nw-vg-k2" style="margin-top:8px">${veld("im-x-veldgroep-l-naam", "Naam", "Sanne de Boer") + veld("im-x-veldgroep-l-mail", "E-mailadres", "sanne@goudenkorst.example")}</div><p class="hulp">Een zachte rand toont welke groep nu wordt ingevuld.</p></fieldset></div>`,
    "Zodra de focus in de groep komt, licht de rand van de hele groep zacht op en kleurt de legenda mee; werkt ook met toetsenbord en tik.",
  ),
  variant(
    "Inklapbare groep",
    `<div class="nw-vg-wrap"><fieldset class="nw-vg im-x-veldgroep-uit"><legend><button type="button" class="kop" data-vg-kop aria-expanded="false" aria-controls="im-x-veldgroep-u-inhoud"><span>Verzendadres</span>${chev}</button></legend><p class="samenvatting">Dorpsstraat 14, 3511 AB Utrecht</p><div class="inhoud" id="im-x-veldgroep-u-inhoud" hidden><div class="nw-vg-velden nw-vg-k2" style="margin-top:0">${veld("im-x-veldgroep-u-straat", "Straat", "Dorpsstraat") + veld("im-x-veldgroep-u-nr", "Huisnummer", "14") + veld("im-x-veldgroep-u-pc", "Postcode", "3511 AB") + veld("im-x-veldgroep-u-pl", "Plaats", "Utrecht")}</div></div></fieldset></div>`,
    "De legenda is een knop met <code>aria-expanded</code>; dichtgeklapt staat de samenvatting van de waarden erbij.",
  ),
  variant(
    "Controle met schudden",
    `<div class="nw-vg-wrap" data-vg-check><fieldset class="nw-vg im-x-veldgroep-check"><legend>Btw-tarieven</legend><p class="nw-vg-hint">Kies waarvoor deze factuur regels bevat.</p><div class="nw-vg-rij">${optie("im-x-veldgroep-c", "im-x-veldgroep-c-1", "21%", "checkbox", 'value="21%"') + optie("im-x-veldgroep-c", "im-x-veldgroep-c-2", "9%", "checkbox", 'value="9%"') + optie("im-x-veldgroep-c", "im-x-veldgroep-c-3", "0%", "checkbox", 'value="0%"')}</div><p class="nw-vg-fout" id="im-x-veldgroep-c-f" hidden><span aria-hidden="true">&#9888;</span><span><span class="sr-only">Fout: </span>Kies minstens één btw-tarief.</span></p><p class="uitkomst" role="status"></p><div class="acties"><button type="button" class="btn btn-secondary" data-vg-controleer>Controleren</button></div></fieldset></div>`,
    "Zonder keuze verschijnt de groepsfout, de groep schudt kort en de focus gaat naar het eerste vakje; met een keuze verdwijnt de fout. De tekst draagt de boodschap, het schudden niet.",
  ),
  variant(
    "Segmentkeuze",
    `<div class="nw-vg-wrap"><fieldset class="nw-vg"><legend>Btw-tijdvak</legend><p class="nw-vg-hint">Bepaalt hoe vaak de aangifte wordt voorbereid.</p><div class="im-x-veldgroep-seg"><input type="radio" name="im-x-veldgroep-s" id="im-x-veldgroep-s-1"><label for="im-x-veldgroep-s-1">Maand</label><input type="radio" name="im-x-veldgroep-s" id="im-x-veldgroep-s-2" checked><label for="im-x-veldgroep-s-2">Kwartaal</label><input type="radio" name="im-x-veldgroep-s" id="im-x-veldgroep-s-3"><label for="im-x-veldgroep-s-3">Jaar</label><span class="pil" aria-hidden="true"></span></div></fieldset></div>`,
    "Een radiogroep als segmentbalk waarvan de pil naar de gekozen optie glijdt; pijltoetsen werken zoals bij elke radiogroep.",
  ),
  variant(
    "Schakelbare groep",
    `<div class="nw-vg-wrap"><fieldset class="nw-vg im-x-veldgroep-sch" disabled><legend>${optie("im-x-veldgroep-w", "im-x-veldgroep-w-aan", "Factuuradres wijkt af van het bezoekadres", "checkbox", "data-vg-schakel")}</legend><p class="nw-vg-hint uitleg" style="margin:4px 0 0">De velden zijn uitgeschakeld zolang het factuuradres gelijk is aan het bezoekadres.</p><div class="velden">${veld("im-x-veldgroep-w-straat", "Straat en huisnummer", "Postbus 120") + veld("im-x-veldgroep-w-pc", "Postcode en plaats", "3500 AC Utrecht")}</div></fieldset></div>`,
    "Een vakje in de legenda zet de hele groep aan of uit (<code>disabled</code> op de fieldset); de velden vervagen rustig en de uitleg wisselt mee.",
  ),
  variant(
    "Stappenrail",
    `<div style="width:100%"><ol class="im-x-veldgroep-rail">${stap(1, "Bedrijf", veld("im-x-veldgroep-r-naam", "Bedrijfsnaam", "Bakkerij De Gouden Korst"), "Volgende stap") + stap(2, "Adres", veld("im-x-veldgroep-r-straat", "Straat en huisnummer", "Dorpsstraat 14") + veld("im-x-veldgroep-r-pl", "Postcode en plaats", "3511 AB Utrecht"), "Volgende stap") + stap(3, "Bevestigen", veld("im-x-veldgroep-r-mail", "E-mailadres voor facturen", "administratie@goudenkorst.example"), "Stappen afronden")}</ol><p class="note" role="status" tabindex="-1" style="margin:6px 0 0"></p></div>`,
    "Elke groep is een stap; alleen de huidige stap is bewerkbaar (<code>disabled</code> op de rest), een afgeronde stap krijgt een vinkje en de focus gaat naar de volgende.",
  ),
  variant(
    "Live voorbeeld",
    `<div class="nw-vg-wrap" style="width:100%"><div class="im-x-veldgroep-live" data-vg-live><fieldset class="nw-vg"><legend>Adres van de klant</legend><div class="nw-vg-velden" style="margin-top:8px"><div class="field"><label class="label" for="im-x-veldgroep-p-naam">Naam</label><input class="input" id="im-x-veldgroep-p-naam" data-vg-naam value="Bakkerij De Gouden Korst" autocomplete="off"></div><div class="field"><label class="label" for="im-x-veldgroep-p-straat">Straat</label><input class="input" id="im-x-veldgroep-p-straat" data-vg-straat value="Dorpsstraat" autocomplete="off"></div><div class="field"><label class="label" for="im-x-veldgroep-p-nr">Huisnummer</label><input class="input" id="im-x-veldgroep-p-nr" data-vg-nr value="14" autocomplete="off"></div><div class="field"><label class="label" for="im-x-veldgroep-p-pc">Postcode</label><input class="input" id="im-x-veldgroep-p-pc" data-vg-pc value="3511 AB" autocomplete="off"></div><div class="field"><label class="label" for="im-x-veldgroep-p-pl">Plaats</label><input class="input" id="im-x-veldgroep-p-pl" data-vg-pl value="Utrecht" autocomplete="off"></div></div></fieldset><div class="im-x-veldgroep-voorbeeld" role="group" aria-label="Voorbeeld op de factuur"><h4>Zo staat het op de factuur</h4><p data-vg-uit="naam">Bakkerij De Gouden Korst</p><p data-vg-uit="straat">Dorpsstraat 14</p><p data-vg-uit="plaats">3511 AB Utrecht</p></div></div></div>`,
    "Naast de groep staat het adresblok zoals het op de factuur komt; het ververst bij elke toets, op een telefoon onder de velden.",
  ),
];
