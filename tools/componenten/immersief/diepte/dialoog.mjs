// Dialoog: twee varianten met diepte (verzoek operator 25-11-2026). Hoogteniveaus met een tweelaagse schaduw van boven
// (#0f2a5c op lage dekking; de themalaag maakt er --immersie-schaduw van), getinte sluiers per laag, tonale hoogte
// (in een donker thema is een hoger vlak lichter en krijgt het een fijne lichte bovenrand) en terugwijken van de laag
// eronder. Alleen transform en opacity bewegen; de schaduwen staan vast of vooraf op ::after.
// Elk venster is modaal: focusval, Esc sluit alleen de bovenste laag, de focus gaat terug naar de opener.
import { diepte } from "../runtime.mjs";

export const css = `
.im-d-dialoog-raam {
  --im-d-dialoog-grond: light-dark(var(--surface-low), var(--surface-lowest));
  --im-d-dialoog-vlak1: light-dark(var(--surface-lowest), var(--surface-low));
  --im-d-dialoog-vlak4: light-dark(var(--surface-lowest), var(--surface-high));
  --im-d-dialoog-rand: light-dark(transparent, color-mix(in srgb, var(--on-surface) 12%, transparent));
  /* De rand van het tweede vel: in licht een zachte schaduwlijn, in donker een lichte randlijn (zwart valt weg op donker). */
  --im-d-dialoog-vel2: light-dark(#0f2a5c26, var(--outline-variant));
  --im-d-dialoog-sluier1: light-dark(color-mix(in srgb, var(--color-overlay) 24%, transparent), color-mix(in srgb, var(--color-overlay) 42%, transparent));
  --im-d-dialoog-sluier2: light-dark(color-mix(in srgb, var(--color-overlay) 16%, transparent), color-mix(in srgb, var(--color-overlay) 28%, transparent));
  container: im-d-dialoog / inline-size;
  position: relative; display: grid; grid-template: 1fr / minmax(0, 1fr); width: 100%; min-height: 280px; box-sizing: border-box;
  padding: 14px; border: 1px solid var(--outline-variant); border-radius: 12px; overflow: hidden; isolation: isolate;
  background: var(--im-d-dialoog-grond); font-size: .86rem; text-align: left;
}
.im-d-dialoog-raam > :not(.im-d-dialoog-sluier) { grid-area: 1 / 1; min-width: 0; }
.im-d-dialoog-raam :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-d-dialoog-raam p { margin: 0; }
/* Niveau 1: het vel van de pagina op de ondergrond. */
.im-d-dialoog-vel { position: relative; z-index: 0; align-self: start; box-sizing: border-box; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--im-d-dialoog-vlak1); box-shadow: inset 0 1px 0 var(--im-d-dialoog-rand), 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c1a; transform-origin: 50% 0; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
/* Het memoriaal ligt op een tweede vel: een smallere rand eronder. */
.im-d-dialoog-stapel .im-d-dialoog-vel { align-self: center; margin-bottom: 6px; box-shadow: inset 0 1px 0 var(--im-d-dialoog-rand), 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c1a, 0 6px 0 -3px var(--im-d-dialoog-vlak1), 0 6px 0 -2px var(--im-d-dialoog-vel2); }
.im-d-dialoog-vel-kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; margin-bottom: 8px; }
.im-d-dialoog-vel-kop strong { font-size: .95rem; }
.im-d-dialoog-regels { margin: 0 0 12px; padding: 0; list-style: none; display: grid; gap: 4px; }
.im-d-dialoog-regels li { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: baseline; gap: 2px 8px; padding: 5px 0; border-bottom: 1px solid var(--outline-variant); }
.im-d-dialoog-bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; }
.im-d-dialoog-dc { font-size: .74rem; font-weight: 600; color: var(--on-surface-variant); }
/* Optillen bij aanwijzen of focus, indrukken bij klikken: de hogere schaduw staat vooraf op ::after. */
.im-d-dialoog-til { position: relative; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.im-d-dialoog-til::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c15, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.im-d-dialoog-til:hover, .im-d-dialoog-til:focus-visible { transform: translateY(-2px); }
.im-d-dialoog-til:hover::after, .im-d-dialoog-til:focus-visible::after { opacity: 1; }
.im-d-dialoog-til:active { transform: translateY(0) scale(.98); }
.im-d-dialoog-til:active::after { opacity: 0; }
.im-d-dialoog-vel > .btn.im-d-dialoog-til { box-shadow: 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c15; }
/* Sluiers: een per laag; de tweede is lichter, zodat de lagen samen niet te donker worden. */
.im-d-dialoog-sluier { position: absolute; inset: 0; z-index: 1; background: var(--im-d-dialoog-sluier1); opacity: 0; visibility: hidden; transition: opacity .4s ease, visibility 0s .4s; }
.im-d-dialoog-sluier[data-laag="2"] { z-index: 3; background: var(--im-d-dialoog-sluier2); }
.im-d-dialoog-sluier.im-d-dialoog-aan { opacity: 1; visibility: visible; transition: opacity .4s ease, visibility 0s; }
/* Niveau 4: het venster. */
.im-d-dialoog-raam .dialog.im-d-dialoog-laag { position: relative; z-index: 2; box-sizing: border-box; background: var(--im-d-dialoog-vlak4); box-shadow: inset 0 1px 0 var(--im-d-dialoog-rand), 0 8px 16px #0f2a5c1a, 0 24px 56px #0f2a5c26; opacity: 0; visibility: hidden; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .35s ease, visibility 0s .5s; }
.im-d-dialoog-raam .dialog.im-d-dialoog-open { opacity: 1; visibility: visible; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .35s ease, visibility 0s; }
.im-d-dialoog-raam .dialog-head { padding: 8px 6px 8px 14px; align-items: center; }
.im-d-dialoog-raam .dialog-head .icon-btn { flex: none; min-width: 44px; min-height: 44px; }
.im-d-dialoog-raam .dialog-head > div { min-width: 0; }
.im-d-dialoog-raam .dialog-head h4 { font-size: .95rem; overflow-wrap: break-word; }
.im-d-dialoog-raam .dialog-body { padding: 8px 14px 10px; }
.im-d-dialoog-raam .dialog-foot { flex-wrap: wrap; gap: 8px; padding: 8px 14px 10px; }
/* Gestapelde vensters: het eerste staat boven, het tweede komt een laag hoger en iets lager in beeld. */
.im-d-dialoog-stapel .im-d-dialoog-laag[data-laag="1"] { align-self: start; transform: translateY(14px) scale(.97); transform-origin: 50% 0; }
.im-d-dialoog-stapel .im-d-dialoog-laag[data-laag="1"].im-d-dialoog-open { transform: none; }
.im-d-dialoog-stapel .im-d-dialoog-laag[data-laag="2"] { z-index: 4; align-self: end; margin-top: 18px; transform: translateY(22px) scale(.98); }
.im-d-dialoog-stapel .im-d-dialoog-laag[data-laag="2"].im-d-dialoog-open { transform: none; }
/* De laag eronder wijkt terug: kleiner en iets naar achteren; de sluier erboven dimt haar. */
.im-d-dialoog-stapel .im-d-dialoog-vel.im-d-dialoog-terug { transform: scale(.97); }
.im-d-dialoog-stapel .im-d-dialoog-laag.im-d-dialoog-open.im-d-dialoog-terug { transform: translateY(-6px) scale(.93); }
.im-d-dialoog-pad { font-size: .74rem; margin: 0 0 2px; }
/* Verzonken veld: fijne binnenschaduw bovenaan. */
.im-d-dialoog-put { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin-top: 4px; padding: 4px 4px 4px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: light-dark(var(--surface-low), var(--surface-lowest)); box-shadow: inset 0 1px 2px #0f2a5c1a; }
.im-d-dialoog-put output { flex: 1 1 8em; min-width: 0; font-weight: 600; }
.im-d-dialoog-put .btn { flex: none; }
.im-d-dialoog-keus { display: grid; gap: 4px; margin: 0; padding: 0; border: 0; min-width: 0; }
.im-d-dialoog-keus legend { margin-bottom: 4px; padding: 0; }
.im-d-dialoog-keus label { position: relative; display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--im-d-dialoog-vlak4); cursor: pointer; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.im-d-dialoog-keus label::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c15, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.im-d-dialoog-keus label:has(input:checked) { border-color: var(--secondary); transform: translateY(-1px); }
.im-d-dialoog-keus label:has(input:checked)::after { opacity: 1; }
.im-d-dialoog-keus input { flex: none; width: 18px; height: 18px; margin: 0; accent-color: var(--secondary); }
/* Zijpaneel: de pagina wijkt terug met een kleine kanteling, het paneel schuift erover. */
.im-d-dialoog-zij { perspective: 900px; }
.im-d-dialoog-zij .im-d-dialoog-vel { transform-origin: 0 50%; }
.im-d-dialoog-zij .im-d-dialoog-vel.im-d-dialoog-terug { transform: rotateY(3deg) scale(.95); }
.im-d-dialoog-lijst { margin: 0; padding: 0; list-style: none; display: grid; gap: 4px; }
.im-d-dialoog-rij { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 2px 10px; width: 100%; min-height: 52px; box-sizing: border-box; padding: 6px 10px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--on-surface); font: inherit; text-align: left; cursor: pointer; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.im-d-dialoog-rij:hover, .im-d-dialoog-rij:focus-visible { border-color: var(--outline-variant); background: var(--im-d-dialoog-vlak4); }
.im-d-dialoog-rij span { min-width: 0; overflow-wrap: break-word; }
.im-d-dialoog-rij small { display: block; color: var(--on-surface-variant); }
.im-d-dialoog-raam .dialog.im-d-dialoog-paneel { justify-self: end; align-self: stretch; width: min(270px, 92%); margin: -14px -14px -14px 0; display: flex; flex-direction: column; border-radius: 12px 0 0 12px; border-right: 0; transform: translateX(calc(100% + 24px)); transition-duration: .55s, .35s, 0s; }
.im-d-dialoog-raam .dialog.im-d-dialoog-paneel.im-d-dialoog-open { transform: none; }
.im-d-dialoog-paneel .dialog-body { flex: 1; overflow: auto; }
.im-d-dialoog-paneel .dialog-head .badge { margin-top: 4px; }
/* Smal paneel (en elk venster in een smal kader): de knoppen delen de rij of staan even breed onder elkaar. */
.im-d-dialoog-paneel .dialog-foot .btn { flex: 1 1 auto; }
@container im-d-dialoog (max-width: 300px) {
  .im-d-dialoog-raam .dialog-foot .btn { flex: 1 1 auto; }
  /* Smal: de rekening krijgt een eigen regel, debet/credit en bedrag staan rechts eronder. */
  .im-d-dialoog-regels li { grid-template-columns: minmax(0, 1fr) auto; }
  .im-d-dialoog-regels li > :first-child { grid-column: 1 / -1; }
  .im-d-dialoog-regels .im-d-dialoog-dc { justify-self: end; }
}
.im-d-dialoog-cijfers { margin: 0; display: grid; }
.im-d-dialoog-cijfers div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; padding: 5px 0; border-bottom: 1px solid var(--outline-variant); }
.im-d-dialoog-cijfers dt { color: var(--on-surface-variant); }
.im-d-dialoog-cijfers dd { margin: 0; white-space: nowrap; font-variant-numeric: tabular-nums; }
.im-d-dialoog-cijfers div:last-child { border-bottom: 0; font-weight: 700; }
.im-d-dialoog-cijfers div:last-child dt { color: var(--on-surface); }
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const focusbaar = (d) => [...d.querySelectorAll("button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")]
    .filter((x) => !x.disabled && !x.closest("[inert]") && getComputedStyle(x).visibility !== "hidden" && !(x.type === "radio" && !x.checked && x.name && d.querySelector("input[name='" + x.name + "']:checked")));
  const geopend = (raam) => [...raam.querySelectorAll(".im-d-dialoog-laag.im-d-dialoog-open")].sort((a, b) => a.dataset.laag - b.dataset.laag);
  const bovenste = (raam) => geopend(raam).pop() || null;
  const sluierVan = (raam, d) => raam.querySelector(".im-d-dialoog-sluier[data-laag='" + d.dataset.laag + "']");
  const open = (raam, d, opener) => {
    if (d.classList.contains("im-d-dialoog-open")) return;
    const onder = bovenste(raam) || raam.querySelector(".im-d-dialoog-vel");
    onder.inert = true; onder.classList.add("im-d-dialoog-terug");
    d._onder = onder; d._opener = opener;
    // Venster met een rekeningveld: onthoud de waarde, zodat Annuleren, Esc, × en de sluier haar terugzetten.
    const veld = d.querySelector("[data-im-d-dialoog-rekening]");
    if (veld) d._oud = veld.textContent;
    // Keuzevenster: het gekozen rondje volgt de waarde die nu in het veld staat.
    const huidig = raam.querySelector("[data-im-d-dialoog-rekening]");
    d.querySelectorAll("input[type=radio]").forEach((r) => { r.checked = !!huidig && r.value === huidig.textContent; });
    sluierVan(raam, d).classList.add("im-d-dialoog-aan");
    d.classList.add("im-d-dialoog-open");
    if (opener) opener.setAttribute("aria-expanded", "true");
    const f = d.querySelector("input:checked") || focusbaar(d)[0];
    if (f) setTimeout(() => f.focus({ preventScroll: true }), rustig ? 0 : 60);
  };
  const sluit = (raam, bewaar = false) => {
    const d = bovenste(raam);
    if (!d) return;
    const veld = d.querySelector("[data-im-d-dialoog-rekening]");
    if (veld && d._oud !== undefined) {
      if (bewaar) { const r = raam.querySelector("[data-im-d-dialoog-regel]"); if (r) r.textContent = veld.textContent; }
      else veld.textContent = d._oud;
    }
    d.classList.remove("im-d-dialoog-open");
    sluierVan(raam, d).classList.remove("im-d-dialoog-aan");
    if (d._onder) { d._onder.inert = false; d._onder.classList.remove("im-d-dialoog-terug"); }
    if (d._opener) { d._opener.setAttribute("aria-expanded", "false"); d._opener.focus({ preventScroll: true }); }
  };
  // Zijpaneel: de gegevens van de gekozen rij (vaste voorbeeldbedragen, geen berekening in de demo).
  const vul = (raam, rij) => {
    raam.querySelectorAll("[data-veld]").forEach((el) => { el.textContent = rij.dataset[el.dataset.veld] || ""; });
  };
  document.querySelectorAll(".im-d-dialoog-raam").forEach((raam) => {
    let timer = 0;
    raam.addEventListener("click", (e) => {
      const t = e.target;
      const o = t.closest("[data-im-d-dialoog-open]");
      if (o) { if (o.dataset.imDDialoogRij !== undefined) vul(raam, o); open(raam, raam.querySelector("#" + o.getAttribute("aria-controls")), o); return; }
      const neem = t.closest("[data-im-d-dialoog-neem]");
      if (neem) {
        const keus = neem.closest(".dialog").querySelector("input:checked");
        const doel = raam.querySelector("[data-im-d-dialoog-rekening]");
        if (keus && doel) doel.textContent = keus.value;
        sluit(raam); return;
      }
      if (t.closest("[data-im-d-dialoog-bewaar]")) { sluit(raam, true); return; }
      if (t.closest("[data-im-d-dialoog-sluit]") || t.classList.contains("im-d-dialoog-sluier")) sluit(raam);
    });
    // Esc sluit alleen de bovenste laag; Tab blijft binnen het bovenste venster (focusval).
    raam.addEventListener("keydown", (e) => {
      const d = bovenste(raam);
      if (!d) return;
      if (e.key === "Escape") { e.preventDefault(); sluit(raam); return; }
      if (e.key !== "Tab") return;
      const f = focusbaar(d);
      if (!f.length) return;
      if (!d.contains(document.activeElement)) { e.preventDefault(); f[0].focus({ preventScroll: true }); }
      else if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus({ preventScroll: true }); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus({ preventScroll: true }); }
    });
    // Opnieuw afspelen: alles dicht en de lagen opnieuw openen (bij de stapel ook de tweede laag).
    const fig = raam.closest("figure");
    if (fig) fig.addEventListener("im-herspeel", () => {
      clearTimeout(timer);
      while (bovenste(raam)) sluit(raam);
      const eerste = raam.querySelector(".im-d-dialoog-vel [data-im-d-dialoog-open]");
      timer = setTimeout(() => {
        eerste.click();
        const tweede = raam.querySelector(".im-d-dialoog-laag [data-im-d-dialoog-open]");
        if (tweede) timer = setTimeout(() => { if (fig.classList.contains("im-actief")) tweede.click(); }, rustig ? 0 : 750);
      }, rustig ? 0 : 450);
    });
  });
})();
`;

// Een memoriaalregel: rekening, debet of credit (zichtbaar als D of C, voluit voor een schermlezer) en bedrag.
const regel = (rekening, dc, voluit, bedrag, extra = "") =>
  `<li><span${extra}>${rekening}</span><span class="im-d-dialoog-dc"><span aria-hidden="true">${dc}</span><span class="sr-only">${voluit}</span></span><span class="im-d-dialoog-bedrag">€&nbsp;${bedrag}</span></li>`;

const sluitKnop = `<button type="button" class="icon-btn" data-im-d-dialoog-sluit aria-label="Sluiten">×</button>`;

const stapel = `<div class="im-d-dialoog-raam im-d-dialoog-stapel">
<div class="im-d-dialoog-vel"><div class="im-d-dialoog-vel-kop"><strong>Memoriaal M-2026-031</strong><span class="badge badge-neutraal">Concept</span></div><ul class="im-d-dialoog-regels">${regel("1200 · Debiteuren", "D", "debet", "1.234,56")}${regel("4000 · Omzet producten", "C", "credit", "1.020,30", " data-im-d-dialoog-regel")}${regel("2100 · Te betalen btw", "C", "credit", "214,26")}</ul><button type="button" class="btn btn-secondary im-d-dialoog-til" data-im-d-dialoog-open aria-haspopup="dialog" aria-expanded="false" aria-controls="im-d-dialoog-v1">Regel 2 bewerken</button></div>
<div class="im-d-dialoog-sluier" data-laag="1" aria-hidden="true"></div>
<div class="dialog im-d-dialoog-laag" id="im-d-dialoog-v1" data-laag="1" role="dialog" aria-modal="true" aria-labelledby="im-d-dialoog-t1"><div class="dialog-head"><h4 id="im-d-dialoog-t1">Boekingsregel bewerken</h4>${sluitKnop}</div><div class="dialog-body"><span class="label" id="im-d-dialoog-l1">Rekening, credit €&nbsp;1.020,30</span><div class="im-d-dialoog-put"><output id="im-d-dialoog-rek" aria-labelledby="im-d-dialoog-l1 im-d-dialoog-rek" data-im-d-dialoog-rekening>4000 · Omzet producten</output><button type="button" class="btn btn-secondary im-d-dialoog-til" data-im-d-dialoog-open aria-haspopup="dialog" aria-expanded="false" aria-controls="im-d-dialoog-v2" aria-describedby="im-d-dialoog-l1">Kiezen…</button></div></div><div class="dialog-foot"><button type="button" class="btn btn-secondary" data-im-d-dialoog-sluit>Annuleren</button><button type="button" class="btn btn-primary" data-im-d-dialoog-bewaar>Opslaan</button></div></div>
<div class="im-d-dialoog-sluier" data-laag="2" aria-hidden="true"></div>
<div class="dialog im-d-dialoog-laag" id="im-d-dialoog-v2" data-laag="2" role="dialog" aria-modal="true" aria-labelledby="im-d-dialoog-t2" aria-describedby="im-d-dialoog-p2"><div class="dialog-head"><div><p class="muted im-d-dialoog-pad" id="im-d-dialoog-p2">Boekingsregel bewerken ›</p><h4 id="im-d-dialoog-t2">Rekening kiezen</h4></div>${sluitKnop}</div><div class="dialog-body"><fieldset class="im-d-dialoog-keus"><legend class="label">Omzetrekening, 21% btw</legend><label><input type="radio" name="im-d-dialoog-rek" value="4000 · Omzet producten" checked>4000 · Omzet producten</label><label><input type="radio" name="im-d-dialoog-rek" value="4010 · Omzet diensten">4010 · Omzet diensten</label><label><input type="radio" name="im-d-dialoog-rek" value="4200 · Omzet uren">4200 · Omzet uren</label></fieldset></div><div class="dialog-foot"><button type="button" class="btn btn-secondary" data-im-d-dialoog-sluit>Terug</button><button type="button" class="btn btn-primary" data-im-d-dialoog-neem>Kiezen</button></div></div>
</div>`;

const rij = (klant, nummer, verval, excl, btw, totaal) =>
  `<li><button type="button" class="im-d-dialoog-rij im-d-dialoog-til" data-im-d-dialoog-open data-im-d-dialoog-rij aria-haspopup="dialog" aria-expanded="false" aria-controls="im-d-dialoog-p" data-klant="${klant}" data-nummer="${nummer}" data-verval="Vervalt ${verval}" data-excl="€&nbsp;${excl}" data-btw="€&nbsp;${btw}" data-totaal="€&nbsp;${totaal}"><span>${klant}<small>${nummer}</small></span><span class="im-d-dialoog-bedrag">€&nbsp;${totaal}</span></button></li>`;

const zij = `<div class="im-d-dialoog-raam im-d-dialoog-zij">
<div class="im-d-dialoog-vel"><div class="im-d-dialoog-vel-kop"><strong>Openstaande facturen</strong><span class="badge badge-aandacht">3 open</span></div><ul class="im-d-dialoog-lijst">${rij("Jansen B.V.", "2026-0145", "12-12-2026", "1.020,30", "214,26", "1.234,56")}${rij("Bakkerij Smit", "2026-0146", "15-12-2026", "400,00", "84,00", "484,00")}${rij("Fietsenmaker Bos", "2026-0147", "19-12-2026", "87,50", "18,38", "105,88")}</ul></div>
<div class="im-d-dialoog-sluier" data-laag="1" aria-hidden="true"></div>
<div class="dialog im-d-dialoog-laag im-d-dialoog-paneel" id="im-d-dialoog-p" data-laag="1" role="dialog" aria-modal="true" aria-labelledby="im-d-dialoog-pt" aria-describedby="im-d-dialoog-pk"><div class="dialog-head"><div><h4 id="im-d-dialoog-pt">Factuur <span class="im-d-dialoog-bedrag" data-veld="nummer">2026-0145</span></h4><p class="muted" id="im-d-dialoog-pk" data-veld="klant">Jansen B.V.</p><span class="badge badge-aandacht" data-veld="verval">Vervalt 12-12-2026</span></div>${sluitKnop}</div><div class="dialog-body"><dl class="im-d-dialoog-cijfers"><div><dt>Excl. btw</dt><dd data-veld="excl">€&nbsp;1.020,30</dd></div><div><dt>Btw 21%</dt><dd data-veld="btw">€&nbsp;214,26</dd></div><div><dt>Totaal</dt><dd data-veld="totaal">€&nbsp;1.234,56</dd></div></dl></div><div class="dialog-foot"><button type="button" class="btn btn-secondary" data-im-d-dialoog-sluit>Sluiten</button><button type="button" class="btn btn-primary" data-im-d-dialoog-sluit>Factuur openen</button></div></div>
</div>`;

export const varianten = [
  diepte(
    "Gestapelde vensters",
    stapel,
    "Het memoriaal ligt als vel op een tweede vel. Het venster komt naar voren met de schaduw van een venster; kies je een rekening, dan opent een tweede venster een laag hoger: het eerste wijkt iets terug en verdwijnt achter een tweede, lichtere sluier, en de kop van het nieuwe venster zegt waarboven het ligt. Esc sluit alleen de bovenste laag en de focus gaat terug naar de knop die hem opende; Annuleren, Esc of de sluier zet de rekening terug, alleen Opslaan houdt haar. Gebruik een tweede laag alleen voor een korte keuze binnen een venster, nooit een derde.",
  ),
  diepte(
    "Zijpaneel, pagina wijkt terug",
    zij,
    "De rijen tillen op bij aanwijzen of focus en zakken terug bij klikken. Het modale zijpaneel schuift over de pagina, die kleiner wordt, licht kantelt en achter een sluier verdwijnt: zo blijft zichtbaar waar je vandaan komt. Esc, de sluier of Sluiten brengt de pagina terug naar voren en de focus naar de rij. Voor details van één regel uit een lijst, zonder de lijst te verlaten.",
  ),
];
