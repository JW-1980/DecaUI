// Wizard: twee varianten met diepte (verzoek operator 25-11-2026). 1) Stappen als gestapelde kaarten waarvan de huidige
// bovenop ligt (niveau 3, afgeronde kaarten steken boven uit, komende kaarten onder); 2) een verzonken stapbaan met een
// opgetild schuifvlak, een werkvlak op een ondergrond en een zwevende actiebalk. Schaduwen zijn tweelaags met #0f2a5c op
// lage dekking (de themalaag maakt er --immersie-schaduw van); alleen transform en opacity bewegen.
import { diepte } from "../runtime.mjs";

export const css = `
.im-d-wizard {
  --im-d-wizard-grond: light-dark(var(--surface-low), var(--surface-lowest));
  --im-d-wizard-vlak: light-dark(var(--surface-lowest), var(--surface-high));
  --im-d-wizard-achter: light-dark(var(--surface-low), var(--surface-low));
  --im-d-wizard-rand: light-dark(transparent, color-mix(in srgb, var(--on-surface) 12%, transparent));
  --im-d-wizard-ease: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 12px;
  background: var(--im-d-wizard-grond); font-size: .86rem; text-align: left; min-width: 0;
}
.im-d-wizard * { box-sizing: border-box; }
.im-d-wizard p { margin: 0; }
.im-d-wizard :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-d-wizard [hidden] { display: none; }
.im-d-wizard-bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; }
/* Optillen bij aanwijzen of focus, indrukken bij klikken: de hogere schaduw staat vooraf op ::after. */
.im-d-wizard-til { position: relative; transition: transform .25s var(--im-d-wizard-ease); }
.im-d-wizard-til::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c15, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.im-d-wizard-til:hover:not(:disabled), .im-d-wizard-til:focus-visible { transform: translateY(-2px); }
.im-d-wizard-til:hover:not(:disabled)::after, .im-d-wizard-til:focus-visible::after { opacity: 1; }
.im-d-wizard-til:active:not(:disabled) { transform: translateY(0) scale(.98); }
.im-d-wizard-til:active:not(:disabled)::after { opacity: 0; }
/* Verzonken velden: fijne binnenschaduw bovenaan. */
.im-d-wizard .input { background: light-dark(var(--surface-low), var(--surface-lowest)); box-shadow: inset 0 1px 2px #0f2a5c1a; }
.im-d-wizard .field { margin-bottom: 10px; }
.im-d-wizard-keus { display: grid; gap: 6px; margin: 0; padding: 0; border: 0; min-width: 0; }
.im-d-wizard-keus legend { margin-bottom: 6px; padding: 0; }
.im-d-wizard-keus label { position: relative; display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--im-d-wizard-vlak); cursor: pointer; transition: transform .25s var(--im-d-wizard-ease); }
.im-d-wizard-keus label::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c15, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.im-d-wizard-keus label:has(input:checked) { border-color: var(--secondary); transform: translateY(-1px); }
.im-d-wizard-keus label:has(input:checked)::after { opacity: 1; }
.im-d-wizard-keus input { flex: none; width: 18px; height: 18px; margin: 0; accent-color: var(--secondary); }
.im-d-wizard-regels { margin: 0; display: grid; }
.im-d-wizard-regels div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; padding: 6px 0; border-bottom: 1px solid var(--outline-variant); }
.im-d-wizard-regels dt { color: var(--on-surface-variant); }
.im-d-wizard-regels dd { margin: 0; }
.im-d-wizard-regels div:last-child { border-bottom: 0; }
.im-d-wizard-voet { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
.im-d-wizard-voet > div { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-left: auto; }
.im-d-wizard .btn[disabled] { opacity: .5; }
.im-d-wizard-melding { margin-top: 10px; padding: 8px 10px; border-radius: 8px; border-left: 3px solid var(--secondary); background: var(--im-d-wizard-achter); color: var(--on-surface); }
.im-d-wizard-melding:empty { display: none; }
.im-d-wizard-baan .im-d-wizard-melding { margin-top: 0; }

/* Variant 1: gestapelde kaarten. Alle kaarten liggen op dezelfde plek; de afstand tot de huidige bepaalt hoogte en schaal. */
.im-d-wizard-stapel { padding-top: 14px; }
.im-d-wizard-stapel-vlak { display: grid; grid-template: 1fr / minmax(0, 1fr); padding: 44px 0 20px; }
.im-d-wizard-kaart { --k: 0; grid-area: 1 / 1; min-width: 0; position: relative; display: flex; flex-direction: column; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--im-d-wizard-vlak); box-shadow: inset 0 1px 0 var(--im-d-wizard-rand), 0 4px 8px #0f2a5c1a, 0 12px 28px #0f2a5c26; transition: transform .55s var(--im-d-wizard-ease), opacity .4s ease, visibility 0s; will-change: transform; }
.im-d-wizard-kaart.im-d-wizard-vorig { z-index: 1; transform-origin: 50% 0; transform: translateY(calc(var(--k) * -22px)) scale(calc(1 - var(--k) * .04)); background: var(--im-d-wizard-achter); box-shadow: inset 0 1px 0 var(--im-d-wizard-rand), 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c1a; }
.im-d-wizard-kaart.im-d-wizard-nu { z-index: 5; transform: none; }
.im-d-wizard-kaart.im-d-wizard-volgend { z-index: 0; transform-origin: 50% 100%; transform: translateY(calc(var(--k) * 8px)) scale(calc(1 - var(--k) * .04)); background: var(--im-d-wizard-achter); box-shadow: 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c1a; }
.im-d-wizard-kaart.im-d-wizard-ver { opacity: 0; visibility: hidden; transition: transform .55s var(--im-d-wizard-ease), opacity .3s ease, visibility 0s .55s; }
.im-d-wizard-kop { display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; gap: 8px; min-height: 22px; padding: 0 12px; line-height: 22px; font-size: .74rem; color: var(--on-surface-variant); transition: color .3s ease; }
.im-d-wizard-kop .im-d-wizard-naam { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.im-d-wizard-nu .im-d-wizard-kop { min-height: 40px; padding: 8px 14px 0; line-height: 1.3; color: var(--on-surface); align-items: flex-start; }
.im-d-wizard-nu .im-d-wizard-naam { white-space: normal; overflow: visible; font-size: .95rem; overflow-wrap: break-word; }
.im-d-wizard-kaart:not(.im-d-wizard-nu) .im-d-wizard-kop .badge { display: none; }
.im-d-wizard-romp { flex: 1; min-width: 0; padding: 4px 14px 14px; }
.im-d-wizard-kaart:not(.im-d-wizard-nu) .im-d-wizard-romp { visibility: hidden; }
.im-d-wizard-stapel-voet { margin-top: 2px; padding-top: 12px; border-top: 1px solid var(--outline-variant); }
.im-d-wizard-kop-tekst { margin: 0; font-size: inherit; font-weight: inherit; color: inherit; }
.im-d-wizard-nu .im-d-wizard-kop-tekst:focus { outline: none; }

/* Variant 2: verzonken stapbaan met een opgetild schuifvlak, een werkvlak en een zwevende actiebalk. */
.im-d-wizard-baan { display: grid; gap: 14px; }
.im-d-wizard-goot { position: relative; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); margin: 0; padding: 4px; list-style: none; border-radius: 10px; background: light-dark(var(--surface-low), var(--surface-lowest)); border: 1px solid var(--outline-variant); box-shadow: inset 0 2px 4px #0f2a5c1f, inset 0 1px 1px #0f2a5c26; }
.im-d-wizard-goot::before { content: ""; position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / var(--n)); border-radius: 7px; background: var(--im-d-wizard-vlak); border: 1px solid var(--outline-variant); box-shadow: inset 0 1px 0 var(--im-d-wizard-rand), 0 2px 4px #0f2a5c1a, 0 4px 12px #0f2a5c26; transform: translateX(calc(var(--i, 0) * 100%)); transition: transform .5s var(--im-d-wizard-ease); pointer-events: none; }
.im-d-wizard-goot li { position: relative; z-index: 1; min-width: 0; display: flex; }
.im-d-wizard-goot button { flex: 1; min-width: 0; min-height: 44px; padding: 0 3px; border: 0; border-radius: 7px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: clamp(.66rem, 2.4vw, .78rem); font-weight: 600; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0; line-height: 1.25; transition: color .3s ease; }
.im-d-wizard-goot button:disabled { cursor: default; }
.im-d-wizard-goot button[aria-current="step"] { color: var(--on-surface); }
.im-d-wizard-goot .im-d-wizard-nr { font-size: .68rem; font-weight: 400; }
.im-d-wizard-goot button:not(:disabled):not([aria-current="step"]):hover { color: var(--on-surface); }
.im-d-wizard-werk { perspective: 900px; display: grid; grid-template: 1fr / minmax(0, 1fr); }
.im-d-wizard-blad { grid-area: 1 / 1; min-width: 0; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--im-d-wizard-vlak); box-shadow: inset 0 1px 0 var(--im-d-wizard-rand), 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c1a; transform-origin: 50% 0; opacity: 0; visibility: hidden; transform: translateY(10px) rotateX(3deg); transition: transform .5s var(--im-d-wizard-ease), opacity .3s ease, visibility 0s .5s; }
.im-d-wizard-blad.im-d-wizard-nu { opacity: 1; visibility: visible; transform: none; transition: transform .5s var(--im-d-wizard-ease), opacity .35s ease, visibility 0s; }
.im-d-wizard-blad h4 { margin: 0 0 8px; font-size: .95rem; }
.im-d-wizard-blad h4:focus { outline: none; }
.im-d-wizard-balk { padding: 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--im-d-wizard-vlak); box-shadow: inset 0 1px 0 var(--im-d-wizard-rand), 0 4px 8px #0f2a5c1a, 0 12px 28px #0f2a5c26; }

@media (prefers-reduced-motion: reduce) {
  .im-d-wizard *, .im-d-wizard *::after { transition-duration: 0s !important; transition-delay: 0s !important; }
}
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-im-d-wizard]").forEach((w) => {
    const kaarten = [...w.querySelectorAll("[data-im-d-wizard-kaart]")];
    const knoppen = [...w.querySelectorAll("[data-im-d-wizard-ga]")];
    const status = w.querySelector("[role=status]");
    const vorige = w.querySelector("[data-im-d-wizard-stap='-1']");
    const volgende = w.querySelector("[data-im-d-wizard-stap='1']");
    const melding = w.querySelector(".im-d-wizard-melding");
    const n = kaarten.length;
    let huidig = 0, timer = 0;
    const meld = (t) => { if (!melding) return; melding.textContent = ""; setTimeout(() => { melding.textContent = t; }, 30); };
    const zet = (i, focus) => {
      if (melding) melding.textContent = "";
      w.querySelectorAll("[data-im-d-wizard-sam]").forEach((el) => {
        const r = w.querySelector("input[name='" + el.dataset.imDWizardSam + "']:checked");
        if (r) el.textContent = r.closest("label").textContent.trim();
      });
      huidig = Math.max(0, Math.min(n - 1, i));
      w.style.setProperty("--i", huidig);
      kaarten.forEach((k, j) => {
        const d = j - huidig;
        k.classList.toggle("im-d-wizard-nu", d === 0);
        k.classList.toggle("im-d-wizard-vorig", d < 0);
        k.classList.toggle("im-d-wizard-volgend", d > 0);
        k.classList.toggle("im-d-wizard-ver", Math.abs(d) > 2);
        k.style.setProperty("--k", Math.min(Math.abs(d), 2));
        k.inert = d !== 0;
        k.setAttribute("aria-hidden", d === 0 ? "false" : "true");
      });
      knoppen.forEach((b, j) => {
        if (j === huidig) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
        b.disabled = j > huidig;
        const nr = b.querySelector(".im-d-wizard-nr");
        if (nr) nr.textContent = j < huidig ? "✓ klaar" : "stap " + (j + 1);
      });
      if (vorige) vorige.disabled = huidig === 0;
      if (volgende) {
        volgende.textContent = huidig === n - 1 ? volgende.dataset.laatste : "Volgende: " + kaarten[huidig + 1].dataset.naam;
        volgende.disabled = false;
      }
      const naam = kaarten[huidig].dataset.naam;
      if (status) status.textContent = "Stap " + (huidig + 1) + " van " + n + ": " + naam;
      if (focus) {
        const kop = kaarten[huidig].querySelector("[tabindex='-1']");
        if (kop) setTimeout(() => kop.focus({ preventScroll: true }), rustig ? 0 : 60);
      }
    };
    w.addEventListener("click", (e) => {
      const s = e.target.closest("[data-im-d-wizard-stap]");
      if (e.target.closest("[data-im-d-wizard-annuleer]")) { clearTimeout(timer); zet(0, true); meld("Geannuleerd; er is niets opgeslagen en niets verstuurd."); return; }
      if (s) {
        clearTimeout(timer);
        if (Number(s.dataset.imDWizardStap) > 0 && huidig === n - 1) { meld("Concept opgeslagen; er is niets verstuurd. Je kunt het later afmaken."); return; }
        zet(huidig + Number(s.dataset.imDWizardStap), true); return;
      }
      const g = e.target.closest("[data-im-d-wizard-ga]");
      if (g && !g.disabled) { clearTimeout(timer); zet(knoppen.indexOf(g), true); }
    });
    // Opnieuw afspelen: terug naar stap 1 en rustig door de stappen heen.
    const fig = w.closest("figure");
    const speel = () => {
      clearTimeout(timer);
      zet(0, false);
      const stap = () => {
        if (!fig || !fig.classList.contains("im-actief") || huidig >= n - 1) return;
        timer = setTimeout(() => { zet(huidig + 1, false); stap(); }, rustig ? 0 : 900);
      };
      timer = setTimeout(stap, rustig ? 0 : 500);
    };
    if (fig) fig.addEventListener("im-herspeel", speel);
    zet(1, false);
  });
})();
`;

const velden1 = (p) => `<div class="field"><label class="label" for="im-d-wizard-${p}oms">Omschrijving van het activum</label><input class="input" id="im-d-wizard-${p}oms" value="Laptop Dell" autocomplete="off"></div><div class="field" style="margin:0"><label class="label" for="im-d-wizard-${p}dat">Aanschafdatum</label><input class="input" id="im-d-wizard-${p}dat" value="12-03-2026" autocomplete="off"></div>`;
const keus = (naam, titel, opties) => `<fieldset class="im-d-wizard-keus"><legend class="label">${titel}</legend>${opties.map(([w, t], i) => `<label><input type="radio" name="${naam}" value="${w}"${i === 0 ? " checked" : ""}>${t}</label>`).join("")}</fieldset>`;
const controle = (meth, btw) => `<dl class="im-d-wizard-regels"><div><dt>Activum</dt><dd>Laptop Dell</dd></div><div><dt>Aanschafwaarde (excl. btw)</dt><dd class="im-d-wizard-bedrag">€&nbsp;1.000,00</dd></div><div><dt>Afschrijving</dt><dd data-im-d-wizard-sam="${meth}">Lineair, 5 jaar</dd></div>${btw ? `<div><dt>Btw-tarief</dt><dd data-im-d-wizard-sam="${btw}">21% (hoog tarief)</dd></div>` : ""}</dl>`;

const stand = { 0: ' im-d-wizard-vorig" style="--k:1', 1: ' im-d-wizard-nu', 2: ' im-d-wizard-volgend" style="--k:1', 3: ' im-d-wizard-volgend" style="--k:2' };
const kaart = (i, naam, titel, romp, n) => `<section class="im-d-wizard-kaart${stand[i]}" data-im-d-wizard-kaart data-naam="${naam}" aria-labelledby="im-d-wizard-kt${i}"><div class="im-d-wizard-kop"><h4 class="im-d-wizard-kop-tekst im-d-wizard-naam" id="im-d-wizard-kt${i}" tabindex="-1">${titel}</h4><span class="badge badge-neutraal">Stap ${i + 1} van ${n}</span></div><div class="im-d-wizard-romp">${romp}</div></section>`;

const stapel = `<div class="im-d-wizard im-d-wizard-stapel" data-im-d-wizard>
<div class="im-d-wizard-stapel-vlak">${[
  kaart(0, "Basis", "Basisgegevens", velden1("s"), 4),
  kaart(1, "Afschrijving", "Afschrijving kiezen", keus("im-d-wizard-meth", "Methode", [["lineair", "Lineair, 5 jaar"], ["degressief", "Degressief, 20% per jaar"]]), 4),
  kaart(2, "Btw", "Btw bij de aanschaf", keus("im-d-wizard-btw", "Tarief", [["21", "21% (hoog tarief)"], ["9", "9% (laag tarief)"], ["0", "Verlegd of vrijgesteld"]]), 4),
  kaart(3, "Controle", "Controleren", controle("im-d-wizard-meth", "im-d-wizard-btw") + `<p class="muted" style="margin-top:8px">Je slaat het activum zelf op; er wordt niets verstuurd.</p>`, 4),
].join("")}</div>
<div class="im-d-wizard-voet im-d-wizard-stapel-voet"><button type="button" class="btn btn-text im-d-wizard-til" data-im-d-wizard-annuleer>Annuleren</button><div><button type="button" class="btn btn-secondary im-d-wizard-til" data-im-d-wizard-stap="-1">Vorige</button><button type="button" class="btn btn-primary im-d-wizard-til" data-im-d-wizard-stap="1" data-laatste="Opslaan">Volgende: Afschrijving</button></div></div>
<p class="sr-only" role="status" aria-live="polite"></p>
<p class="im-d-wizard-melding" role="status" aria-live="polite"></p>
</div>`;

const blad = (i, naam, titel, romp) => `<section class="im-d-wizard-blad${i === 1 ? " im-d-wizard-nu" : ""}" data-im-d-wizard-kaart data-naam="${naam}" aria-labelledby="im-d-wizard-bt${i}"><h4 id="im-d-wizard-bt${i}" tabindex="-1">${titel}</h4>${romp}</section>`;
const stappenBaan = ["Basis", "Afschrijving", "Controle"];
const baan = `<div class="im-d-wizard im-d-wizard-baan" data-im-d-wizard style="--n:3;--i:1">
<ol class="im-d-wizard-goot" aria-label="Stappen">${stappenBaan.map((s, i) => `<li><button type="button" data-im-d-wizard-ga>${s}<span class="im-d-wizard-nr">stap ${i + 1}</span></button></li>`).join("")}</ol>
<div class="im-d-wizard-werk">${[
  blad(0, "Basis", "Basisgegevens", velden1("b")),
  blad(1, "Afschrijving", "Afschrijving kiezen", keus("im-d-wizard-meth2", "Methode", [["lineair", "Lineair, 5 jaar"], ["degressief", "Degressief, 20% per jaar"]])),
  blad(2, "Controle", "Controleren", controle("im-d-wizard-meth2", "") + `<p class="muted" style="margin-top:8px">Je slaat het activum zelf op; er wordt niets verstuurd.</p>`),
].join("")}</div>
<div class="im-d-wizard-balk im-d-wizard-voet"><button type="button" class="btn btn-text im-d-wizard-til" data-im-d-wizard-annuleer>Annuleren</button><div><button type="button" class="btn btn-secondary im-d-wizard-til" data-im-d-wizard-stap="-1">Vorige</button><button type="button" class="btn btn-primary im-d-wizard-til" data-im-d-wizard-stap="1" data-laatste="Opslaan">Volgende</button></div></div>
<p class="sr-only" role="status" aria-live="polite"></p>
<p class="im-d-wizard-melding" role="status" aria-live="polite"></p>
</div>`;

export const varianten = [
  diepte(
    "Stapelkaarten",
    stapel,
    "Elke stap is een kaart op een stapel. De huidige ligt bovenop met de schaduw van een zwevend paneel; afgeronde stappen steken als smalle randen boven uit en komende stappen als randen eronder, zodat je ziet waar je bent. Bij Volgende zakt de kaart terug en komt de volgende naar voren. De stap staat ook in tekst (Stap 2 van 4) en wordt voorgelezen; Vorige brengt de kaart terug. Gebruik dit bij een korte wizard van drie tot vijf stappen.",
  ),
  diepte(
    "Verzonken stapbaan",
    baan,
    "De stappen liggen in een verzonken goot; de actieve stap is een opgetild vlak dat naar de volgende schuift. Het werkvlak ligt als vel op de ondergrond en kantelt een paar graden naar voren bij een nieuwe stap. De actiebalk zweeft eronder en tilt op bij aanwijzen. Afgeronde stappen zijn knoppen en dragen ook de tekst klaar, zodat de stand niet alleen uit diepte blijkt. Gebruik dit als de gebruiker vaak terug moet naar een eerdere stap.",
  ),
];
