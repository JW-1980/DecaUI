// HulpPaneel en Schermhulp: twee varianten met diepte (verzoek operator 25-11-2026). Ontwerpverkenning (status ONTWERP),
// geen implementatie in packages/ui. Hoogteniveaus met een tweelaagse schaduw van boven (#0f2a5c op lage dekking; de
// themalaag maakt er --immersie-schaduw van): 1 het vel van de pagina, 2 een veld dat opgetild wordt, 3 het hulpblad,
// 4 het hulppaneel over de pagina. Tonale hoogte via light-dark(): in het donkere thema is een hoger vlak lichter en
// krijgt het een fijne lichte bovenrand. Alleen transform en opacity bewegen; de hogere schaduw staat vooraf op ::after.
// A is modaal (sluier, focusval, Esc, focus terug naar de opener); B is niet-modaal, zoals het hulppaneel in het product.
import { diepte } from "../runtime.mjs";

const P = "im-d-hulp";

export const css = `
.${P}-raam {
  --${P}-grond: light-dark(var(--surface-low), var(--surface-lowest));
  --${P}-vlak1: light-dark(var(--surface-lowest), var(--surface-low));
  --${P}-vlak3: light-dark(var(--surface-lowest), var(--surface-high));
  --${P}-rand: light-dark(transparent, color-mix(in srgb, var(--on-surface) 12%, transparent));
  position: relative; display: grid; grid-template: 1fr / minmax(0, 1fr); width: 100%; min-width: 0; box-sizing: border-box;
  padding: 14px; border: 1px solid var(--outline-variant); border-radius: 12px; overflow: hidden; isolation: isolate;
  background: var(--${P}-grond); font-size: .86rem; text-align: left; container: imhulp / inline-size;
}
.${P}-raam > :not(.${P}-sluier) { grid-area: 1 / 1; min-width: 0; }
.${P}-raam :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${P}-raam p, .${P}-raam h4, .${P}-raam h5 { margin: 0; }
.${P}-raam [hidden] { display: none; }
/* Niveau 1: het vel van de pagina op de ondergrond. */
.${P}-vel { position: relative; z-index: 0; align-self: start; box-sizing: border-box; padding: 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--${P}-vlak1); box-shadow: inset 0 1px 0 var(--${P}-rand), 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c1a; transform-origin: 0 50%; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${P}-kop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; margin-bottom: 10px; }
.${P}-kop strong { font-size: .95rem; }
.${P}-velden { display: grid; gap: 10px; }
.${P}-raam .input { min-width: 0; }
.${P}-a .input { min-height: 48px; }
/* Optillen bij aanwijzen of focus, indrukken bij klikken. */
.${P}-til { position: relative; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${P}-til::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c15, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.${P}-til:hover, .${P}-til:focus-visible { transform: translateY(-2px); }
.${P}-til:hover::after, .${P}-til:focus-visible::after { opacity: 1; }
.${P}-til:active { transform: translateY(0) scale(.98); }
.${P}-til:active::after { opacity: 0; }
.${P}-opener { display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 1px 2px #0f2a5c15, 0 1px 3px #0f2a5c15; }
.${P}-vraag { display: inline-grid; place-items: center; flex: none; width: 20px; height: 20px; border: 1px solid currentColor; border-radius: 50%; font-size: .7rem; line-height: 1; }

/* ---- Variant A: het paneel schuift over de pagina, achter een sluier ---- */
.${P}-a { perspective: 900px; min-height: 440px; }
.${P}-a .${P}-vel.${P}-terug { transform: rotateY(3deg) scale(.95); }
.${P}-sluier { position: absolute; inset: 0; z-index: 1; background: color-mix(in srgb, var(--color-overlay) 24%, transparent); opacity: 0; visibility: hidden; transition: opacity .4s ease, visibility 0s .4s; }
.${P}-sluier.${P}-aan { opacity: 1; visibility: visible; transition: opacity .4s ease, visibility 0s; }
.${P}-raam .dialog.${P}-paneel { position: relative; z-index: 2; justify-self: end; align-self: stretch; display: flex; flex-direction: column; box-sizing: border-box; width: min(270px, 92%); margin: -14px -14px -14px 0; border-right: 0; border-radius: 12px 0 0 12px; background: var(--${P}-vlak3); box-shadow: inset 0 1px 0 var(--${P}-rand), 0 8px 16px #0f2a5c1a, 0 24px 56px #0f2a5c26; opacity: 0; visibility: hidden; transform: translateX(calc(100% + 24px)); transition: transform .55s cubic-bezier(.2,.8,.2,1), opacity .35s ease, visibility 0s .55s; }
.${P}-raam .dialog.${P}-paneel.${P}-open { opacity: 1; visibility: visible; transform: none; transition: transform .55s cubic-bezier(.2,.8,.2,1), opacity .35s ease, visibility 0s; }
.${P}-paneel .dialog-head { padding: 10px 6px 10px 14px; align-items: center; }
.${P}-raam .icon-btn { flex: none; min-width: 44px; }
.${P}-paneel .dialog-head h4 { font-size: .95rem; overflow-wrap: break-word; }
.${P}-paneel .dialog-body { flex: 1; min-height: 0; overflow: auto; display: grid; align-content: start; gap: 10px; padding: 12px 14px; }
.${P}-paneel .dialog-foot { flex-wrap: wrap; padding: 10px 14px; }
.${P}-paneel h5 { font-size: .8rem; }
.${P}-paneel dl { margin: 6px 0 0; }
.${P}-paneel dt { font-weight: 600; }
.${P}-paneel dd { margin: 0 0 6px; color: var(--on-surface-variant); }
.${P}-raam .${P}-let { padding: 10px 12px; font-size: .82rem; }
/* Verzonken goot voor de lange uitleg, onder een uitklapknop. */
.${P}-meer summary { display: flex; align-items: center; min-height: 44px; cursor: pointer; font-weight: 600; color: var(--primary); }
.${P}-goot { margin: 0 0 4px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: light-dark(var(--surface-low), var(--surface-lowest)); box-shadow: inset 0 2px 4px #0f2a5c1a; font-size: .82rem; line-height: 1.45; color: var(--on-surface-variant); }

/* ---- Variant B: opgetild hulpblad naast het formulier; het onderwerp tilt het veld op ---- */
.${P}-b { min-height: 0; }
.${P}-b .${P}-wand { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 16px; align-items: start; padding-bottom: 6px; }
.${P}-veld { position: relative; display: flex; flex-direction: column; gap: 4px; padding: 8px 10px 10px; border: 1px solid transparent; border-radius: 8px; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.${P}-veld::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c15, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .3s ease; pointer-events: none; z-index: -1; }
.${P}-veld.${P}-gekoppeld { transform: translateY(-2px); border-color: var(--secondary); background: var(--${P}-vak); }
.${P}-veld.${P}-gekoppeld::after { opacity: 1; }
.${P}-b { --${P}-vak: light-dark(var(--surface-lowest), var(--surface-high)); }
.${P}-veldkop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2px 8px; min-height: 22px; }
.${P}-tag { visibility: hidden; font-size: .72rem; font-weight: 700; color: var(--secondary); }
.${P}-gekoppeld .${P}-tag { visibility: visible; }
.${P}-blad { position: relative; z-index: 1; box-sizing: border-box; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--${P}-vlak3); box-shadow: inset 0 1px 0 var(--${P}-rand), 0 4px 8px #0f2a5c17, 0 12px 28px #0f2a5c24; transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .35s ease, visibility 0s; }
.${P}-blad[hidden] { display: block; visibility: hidden; opacity: 0; transform: translateY(10px) scale(.98); pointer-events: none; transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .35s ease, visibility 0s .45s; }
.${P}-bladkop { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 6px 8px 14px; border-bottom: 1px solid var(--outline-variant); }
.${P}-bladkop h4 { font-size: .95rem; overflow-wrap: break-word; }
.${P}-bladlijf { display: grid; gap: 10px; padding: 12px 14px 14px; }
.${P}-onderwerpen { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
.${P}-onderwerp { position: relative; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--${P}-vlak3); color: var(--on-surface); font: inherit; font-weight: 600; cursor: pointer; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${P}-onderwerp::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; box-shadow: 0 2px 4px #0f2a5c15, 0 4px 12px #0f2a5c1f; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.${P}-onderwerp:hover, .${P}-onderwerp:focus-visible, .${P}-onderwerp[aria-pressed="true"] { transform: translateY(-1px); }
.${P}-onderwerp:hover::after, .${P}-onderwerp:focus-visible::after, .${P}-onderwerp[aria-pressed="true"]::after { opacity: 1; }
.${P}-onderwerp[aria-pressed="true"] { border-color: var(--secondary); color: var(--primary); }
.${P}-onderwerp:active { transform: translateY(0) scale(.98); }
.${P}-b .${P}-goot { min-height: 4.4em; }
.${P}-b .${P}-opener { margin-top: 12px; }
@media (prefers-reduced-motion: reduce) {
  .${P}-raam *, .${P}-raam *::after { transition-duration: 0s !important; transition-delay: 0s !important; }
}
`;

export const js = `
(() => {
  const P = "im-d-hulp";
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const focusbaar = (d) => [...d.querySelectorAll("button, summary, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])")]
    .filter((x) => !x.disabled && !x.closest("[inert]") && getComputedStyle(x).visibility !== "hidden" && x.getClientRects().length > 0);

  // ---- Variant A: modaal paneel ----
  const koppelA = (raam) => {
    const pagina = raam.querySelector("." + P + "-vel");
    const sluier = raam.querySelector("." + P + "-sluier");
    const paneel = raam.querySelector("." + P + "-paneel");
    const opener = raam.querySelector("[data-im-d-hulp-open]");
    let timer = 0;
    const open = (focus) => {
      if (paneel.classList.contains(P + "-open")) return;
      pagina.inert = true; pagina.classList.add(P + "-terug");
      sluier.classList.add(P + "-aan"); paneel.classList.add(P + "-open");
      opener.setAttribute("aria-expanded", "true");
      if (focus) setTimeout(() => { const f = focusbaar(paneel); if (f.length) f[0].focus({ preventScroll: true }); }, rustig ? 0 : 60);
    };
    const sluit = (focus) => {
      if (!paneel.classList.contains(P + "-open")) return;
      paneel.classList.remove(P + "-open"); sluier.classList.remove(P + "-aan");
      pagina.inert = false; pagina.classList.remove(P + "-terug");
      opener.setAttribute("aria-expanded", "false");
      if (focus) opener.focus({ preventScroll: true });
    };
    raam.addEventListener("click", (e) => {
      const t = e.target;
      if (t.closest("[data-im-d-hulp-open]")) { open(true); return; }
      if (t.closest("[data-im-d-hulp-sluit]") || t === sluier) sluit(true);
    });
    raam.addEventListener("keydown", (e) => {
      if (!paneel.classList.contains(P + "-open")) return;
      if (e.key === "Escape") { e.preventDefault(); sluit(true); return; }
      if (e.key !== "Tab") return;
      const f = focusbaar(paneel);
      if (!f.length) return;
      if (!paneel.contains(document.activeElement)) { e.preventDefault(); f[0].focus({ preventScroll: true }); }
      else if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus({ preventScroll: true }); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus({ preventScroll: true }); }
    });
    // In rust staat het paneel al open, zodat de diepte meteen zichtbaar is.
    open(false);
    const fig = raam.closest("figure");
    if (fig) fig.addEventListener("im-herspeel", () => {
      clearTimeout(timer);
      sluit(false);
      timer = setTimeout(() => { if (fig.classList.contains("im-actief")) open(false); }, rustig ? 0 : 600);
    });
  };

  // ---- Variant B: niet-modaal hulpblad dat het gekoppelde veld optilt ----
  const koppelB = (raam) => {
    const blad = raam.querySelector("." + P + "-blad");
    const opener = raam.querySelector("[data-im-d-hulp-open]");
    const knoppen = [...raam.querySelectorAll("[data-im-d-hulp-onderwerp]")];
    const velden = [...raam.querySelectorAll("[data-im-d-hulp-veld]")];
    const uitleg = [...raam.querySelectorAll("[data-im-d-hulp-uitleg]")];
    let timer = 0;
    const kies = (naam) => {
      knoppen.forEach((k) => k.setAttribute("aria-pressed", k.dataset.imDHulpOnderwerp === naam ? "true" : "false"));
      velden.forEach((v) => v.classList.toggle(P + "-gekoppeld", v.dataset.imDHulpVeld === naam));
      uitleg.forEach((u) => { u.hidden = u.dataset.imDHulpUitleg !== naam; });
    };
    const toon = (aan, focus) => {
      blad.hidden = !aan;
      opener.setAttribute("aria-expanded", aan ? "true" : "false");
      if (aan) { opener.hidden = true; if (focus) setTimeout(() => (knoppen.find((k) => k.getAttribute("aria-pressed") === "true") || knoppen[0]).focus({ preventScroll: true }), rustig ? 0 : 60); }
      else { opener.hidden = false; velden.forEach((v) => v.classList.remove(P + "-gekoppeld")); if (focus) opener.focus({ preventScroll: true }); }
    };
    raam.addEventListener("click", (e) => {
      const t = e.target;
      const k = t.closest("[data-im-d-hulp-onderwerp]");
      if (k) { kies(k.dataset.imDHulpOnderwerp); return; }
      if (t.closest("[data-im-d-hulp-open]")) { toon(true, true); kies(knoppen[0].dataset.imDHulpOnderwerp); return; }
      if (t.closest("[data-im-d-hulp-sluit]")) toon(false, true);
    });
    // Niet-modaal: geen focusval; Esc in het blad sluit het en geeft de focus terug.
    blad.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); toon(false, true); } });
    kies(knoppen[0].dataset.imDHulpOnderwerp);
    const fig = raam.closest("figure");
    if (fig) fig.addEventListener("im-herspeel", () => {
      clearTimeout(timer);
      toon(false, false); velden.forEach((v) => v.classList.remove(P + "-gekoppeld"));
      timer = setTimeout(() => { if (fig.classList.contains("im-actief")) { toon(true, false); kies(knoppen[0].dataset.imDHulpOnderwerp); } }, rustig ? 0 : 500);
    });
  };

  document.querySelectorAll("." + P + "-a").forEach(koppelA);
  document.querySelectorAll("." + P + "-b").forEach(koppelB);
})();
`;

const sluitKnop = (naam) => `<button type="button" class="icon-btn" data-im-d-hulp-sluit aria-label="${naam}">×</button>`;

const A = `<div class="${P}-raam ${P}-a">
<div class="${P}-vel"><div class="${P}-kop"><strong>Btw-aangifte 4e kwartaal</strong><span class="badge badge-info">Concept</span></div><div class="${P}-velden"><div class="field"><label class="label" for="${P}-a-periode">Periode</label><input class="input" id="${P}-a-periode" value="Oktober t/m december 2026" readonly></div><div class="field"><label class="label" for="${P}-a-omzet">Omzet hoog tarief</label><input class="input" id="${P}-a-omzet" value="€&nbsp;12.450,00" readonly></div></div><button type="button" class="btn btn-secondary ${P}-opener ${P}-til" style="margin-top:12px" data-im-d-hulp-open aria-haspopup="dialog" aria-expanded="false" aria-controls="${P}-a-paneel"><span class="${P}-vraag" aria-hidden="true">?</span>Hulp bij dit scherm</button></div>
<div class="${P}-sluier" aria-hidden="true"></div>
<div class="dialog ${P}-paneel" id="${P}-a-paneel" role="dialog" aria-modal="true" aria-labelledby="${P}-a-t" aria-describedby="${P}-a-k"><div class="dialog-head"><div><h4 id="${P}-a-t">Hulp bij dit scherm</h4></div>${sluitKnop("Hulp sluiten")}</div><div class="dialog-body"><p id="${P}-a-k">Controleer de bedragen per rubriek voordat je de aangifte klaarzet.</p><section><h5>Velden</h5><dl><dt>Periode</dt><dd>Het tijdvak waarover je aangifte doet.</dd><dt>Omzet hoog tarief</dt><dd>Leveringen en diensten tegen 21%, zonder btw.</dd></dl></section><div class="alert alert-aandacht ${P}-let" role="note"><strong>Let op</strong><p>De periode is afgesloten.</p></div><details class="${P}-meer"><summary>Meer uitleg</summary><div class="${P}-goot"><p>De 21 controlepunten lopen vóór het verzenden. Verzenden doe je zelf, na een bevestiging.</p></div></details></div><div class="dialog-foot"><button type="button" class="btn btn-secondary" data-im-d-hulp-sluit>Sluiten</button></div></div>
</div>`;

const veld = (naam, id, label, waarde) =>
  `<div class="${P}-veld" data-im-d-hulp-veld="${naam}"><div class="${P}-veldkop"><label class="label" for="${id}">${label}</label><span class="${P}-tag">Hulp hierover</span></div><input class="input" id="${id}" value="${waarde}" readonly></div>`;

const B = `<div class="${P}-raam ${P}-b">
<div class="${P}-wand"><div class="${P}-vel"><div class="${P}-kop"><strong>Nieuwe verkoopfactuur</strong><span class="badge badge-neutraal">Concept</span></div><div class="${P}-velden">${veld("bedrag", `${P}-b-bedrag`, "Bedrag excl. btw", "€&nbsp;1.020,30")}${veld("tarief", `${P}-b-tarief`, "Btw-tarief", "21%")}${veld("periode", `${P}-b-datum`, "Factuurdatum", "25-11-2026")}</div><button type="button" class="btn btn-secondary ${P}-opener ${P}-til" data-im-d-hulp-open hidden aria-expanded="true" aria-controls="${P}-b-blad"><span class="${P}-vraag" aria-hidden="true">?</span>Hulp tonen</button></div>
<section class="${P}-blad" id="${P}-b-blad" aria-labelledby="${P}-b-t"><div class="${P}-bladkop"><h4 id="${P}-b-t">Hulp bij dit scherm</h4>${sluitKnop("Hulp verbergen")}</div><div class="${P}-bladlijf"><ul class="${P}-onderwerpen" aria-label="Onderwerpen"><li><button type="button" class="${P}-onderwerp" data-im-d-hulp-onderwerp="bedrag" aria-pressed="true">Bedrag</button></li><li><button type="button" class="${P}-onderwerp" data-im-d-hulp-onderwerp="tarief" aria-pressed="false">Btw-tarief</button></li><li><button type="button" class="${P}-onderwerp" data-im-d-hulp-onderwerp="periode" aria-pressed="false">Datum</button></li></ul><div class="${P}-goot" aria-live="polite"><p data-im-d-hulp-uitleg="bedrag">Het bedrag zonder btw. De btw rekent de rekenkern per regel uit en rondt af.</p><p data-im-d-hulp-uitleg="tarief" hidden>Het tarief volgt uit de btw-code van de regel. Een afwijkend tarief vraagt een andere code.</p><p data-im-d-hulp-uitleg="periode" hidden>De datum bepaalt in welk tijdvak de factuur valt. Een afgesloten periode weigert de boeking.</p></div></div></section></div>
</div>`;

export const varianten = [
  diepte(
    "Paneel over de pagina, achter een sluier",
    A,
    "Het hulppaneel ligt als venster op het hoogste niveau over de pagina: de pagina wordt kleiner, kantelt een paar graden en verdwijnt achter een getinte sluier, zodat zichtbaar blijft waar je vandaan komt. Het paneel opent met de knop Hulp bij dit scherm; Esc, de sluier of Sluiten brengt de pagina terug en de focus naar de knop. Let op: dit is een modale verkenning voor smalle schermen; het hulppaneel in het product is niet-modaal (zie de toestanden hierboven).",
  ),
  diepte(
    "Hulpblad dat het veld optilt",
    B,
    "Niet-modaal, zoals het hulppaneel in het product: het hulpblad zweeft op niveau 3 naast het formulier, de pagina blijft bruikbaar. Kies je een onderwerp, dan tilt het bijbehorende veld op (niveau 2, met de tekst Hulp hierover en een gekleurde rand), zodat je ziet waar de uitleg over gaat. Verbergen met Esc of de sluitknop geeft de focus terug aan Hulp tonen. Voor korte uitleg bij velden, zonder de lijst of het formulier te verlaten.",
  ),
];
