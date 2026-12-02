// Immersieve varianten van Selectievakje, Keuzerondje en Schakelaar (packages/ui, ronde 2). Klassen: .im-x-keuzevelden-
// Elke variant gebruikt native invoer (checkbox, radio, checkbox met role="switch") met een label; het hele label is
// het aanraakdoel van 44 px. Samenhang met de kandidaten: het vinkje tekent zich (Selectievakje "Tekenend vinkje"),
// het punt groeit (Keuzerondjes "Tegels met vinkpunt") en de standtekst schuift mee (Schakelaar "Standtekst die
// meeschuift"); alles hoogstens 200 ms, alleen transform en opacity.
import { variant } from "../runtime.mjs";

const p = "im-x-keuzevelden-";
const zacht = "cubic-bezier(.2,.8,.2,1)";

export const css = `
.${p}w { width: 100%; max-width: 380px; min-width: 0; text-align: left; display: grid; gap: 2px; }
.${p}w .keuze { min-width: 0; overflow-wrap: anywhere; cursor: pointer; border-radius: 6px; padding: 0 6px; }
.${p}w fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
.${p}w legend { padding: 0; margin-bottom: 4px; font-weight: 600; }
/* Eigen tekening op native invoer */
.${p}w input.${p}v, .${p}w input.${p}r { appearance: none; -webkit-appearance: none; position: relative; flex: none; width: 20px; height: 20px; margin: 0; border: 2px solid var(--outline); background: var(--surface-lowest); transition: background-color 160ms ${zacht}, border-color 160ms ${zacht}; cursor: pointer; }
.${p}w input.${p}v { border-radius: 4px; }
.${p}w input.${p}r { border-radius: 50%; }
.${p}w input.${p}v::after { content: ""; position: absolute; left: 5px; top: 1px; width: 6px; height: 11px; border: solid var(--on-primary); border-width: 0 2px 2px 0; transform: rotate(45deg) scale(0); transform-origin: 60% 60%; transition: transform 180ms ${zacht}; }
.${p}w input.${p}v:checked { background: var(--primary); border-color: var(--primary); }
.${p}w input.${p}v:checked::after { transform: rotate(45deg) scale(1); }
.${p}w input.${p}v:indeterminate { background: var(--primary); border-color: var(--primary); }
.${p}w input.${p}v:indeterminate::after { left: 3px; top: 7px; width: 10px; height: 0; border-width: 0 0 2px 0; transform: none; }
.${p}w input.${p}r::after { content: ""; position: absolute; inset: 3px; border-radius: 50%; background: var(--primary); transform: scale(0); transition: transform 180ms ${zacht}; }
.${p}w input.${p}r:checked { border-color: var(--primary); }
.${p}w input.${p}r:checked::after { transform: scale(1); }
.${p}w input:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.${p}w input[aria-invalid="true"] { border-color: var(--error); }
.${p}w input:disabled { border-color: var(--outline-variant); background: var(--surface-container); cursor: not-allowed; }
/* Schakelaar met standtekst */
.${p}w input.${p}s { appearance: none; -webkit-appearance: none; position: relative; flex: none; width: 40px; height: 24px; margin: 0; border-radius: 999px; background: var(--outline); cursor: pointer; transition: background-color 180ms ${zacht}; }
.${p}w input.${p}s::after { content: ""; position: absolute; left: 3px; top: 3px; width: 18px; height: 18px; border-radius: 50%; background: var(--surface-lowest); box-shadow: 0 1px 2px rgb(11 28 48 / .3); transition: transform 180ms ${zacht}; }
.${p}w input.${p}s:checked { background: var(--primary); }
.${p}w input.${p}s:checked::after { transform: translateX(16px); }
.${p}w input.${p}s:disabled { background: var(--outline-variant); }
.${p}stand { position: relative; display: inline-grid; margin-left: auto; min-width: 2.2em; font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); }
.${p}stand > span { grid-area: 1 / 1; transition: opacity 160ms ease, transform 180ms ${zacht}; }
.${p}stand .${p}aan { opacity: 0; transform: translateY(6px); color: var(--primary); }
.keuze:has(input:checked) .${p}stand .${p}aan { opacity: 1; transform: none; }
.keuze:has(input:checked) .${p}stand .${p}uit { opacity: 0; transform: translateY(-6px); }
/* Fout en herstel */
.${p}fout, .${p}ok { font-size: .8rem; }
.${p}fout { color: var(--error); }
.${p}reg { min-width: 0; }
.${p}reg p { margin: 0 6px; }
.${p}reg:empty, .${p}reg p:empty { display: none; }
.${p}verder { align-self: start; justify-self: start; min-height: 44px; margin: 4px 6px 0; padding: 0 16px; border: 0; border-radius: 8px; background: var(--primary); color: var(--on-primary); font: inherit; font-weight: 600; cursor: pointer; }
.${p}verder:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.${p}ok { color: var(--succes-tekst); }
.${p}fout:not([hidden]), .${p}ok:not([hidden]), .${p}uitleg:not([hidden]) { animation: ${p}in 200ms ${zacht}; }
.${p}fout[hidden], .${p}ok[hidden], .${p}uitleg[hidden] { display: none; }
@keyframes ${p}in { from { opacity: 0; transform: translateY(-3px); } to { opacity: 1; transform: none; } }
/* Hele label */
.${p}vlak .keuze { transition: background-color 160ms ${zacht}; }
.${p}vlak .keuze:hover, .${p}vlak .keuze:focus-within { background: var(--surface-low); }
.${p}vlak .keuze:active { transform: scale(.99); transition: transform 100ms ease; }
/* Groep */
.${p}sub { padding-left: 28px; }
/* Toelichting */
.${p}uitleg { margin: -4px 6px 6px 38px; font-size: .8rem; color: var(--on-surface-variant); }
/* Bewaard */
.${p}rij { display: flex; align-items: center; gap: 8px; min-width: 0; }
.${p}rij > .keuze { flex: 1 1 auto; }
.${p}bewaard { flex: none; margin-right: 6px; font-size: .8rem; color: var(--succes-tekst); opacity: 0; transform: translateX(4px); transition: opacity 180ms ease, transform 180ms ${zacht}; }
.${p}bewaard.${p}zicht { opacity: 1; transform: none; }
/* Reden */
.${p}reden { margin: 0 6px 0 58px; font-size: .8rem; color: var(--on-surface-variant); }
/* Segment */
.${p}seg { position: relative; display: flex; padding: 4px; border-radius: 8px; background: var(--surface-container); isolation: isolate; }
.${p}seg label { position: relative; flex: 1 1 0; display: flex; align-items: center; justify-content: center; min-height: 44px; min-width: 0; padding: 0 6px; border-radius: 6px; font-weight: 600; color: var(--on-surface-variant); cursor: pointer; transition: color 160ms ease; overflow-wrap: anywhere; text-align: center; }
.${p}seg input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
.${p}seg label:has(input:checked) { color: var(--on-surface); }
.${p}seg label:has(input:focus-visible) { outline: 3px solid var(--primary); outline-offset: -2px; }
.${p}merk { position: absolute; z-index: -1; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / var(--n, 3)); border-radius: 6px; background: var(--surface-lowest); border: 2px solid var(--primary); box-shadow: 0 1px 2px rgb(11 28 48 / .12); transform: translateX(calc(var(--i, 0) * 100%)); transition: transform 220ms ${zacht}; }
@media (prefers-reduced-motion: reduce) { .${p}w *, .${p}w *::after { transition-duration: 0s !important; animation: none !important; } }
`;

export const js = `
(() => {
  const P = "${p}";
  // Verplicht akkoord: de melding start leeg en verborgen; de live-regio (altijd aanwezig) krijgt pas tekst na verlaten of Verder.
  const toets = (w, el, herstel) => {
    const fout = w.querySelector("." + P + "fout"), ok = w.querySelector("." + P + "ok");
    if (el.checked) {
      el.removeAttribute("aria-invalid"); fout.hidden = true; fout.textContent = "";
      if (herstel) { ok.textContent = "✓ In orde"; ok.hidden = false; }
    } else {
      el.setAttribute("aria-invalid", "true"); ok.hidden = true; ok.textContent = "";
      fout.textContent = "Vink dit aan om door te gaan."; fout.hidden = false;
    }
  };
  document.addEventListener("focusout", (e) => {
    const el = e.target;
    if (!el.closest) return;
    const w = el.closest("." + P + "verplicht");
    if (w && el.matches("input[type=checkbox]") && !el.checked) toets(w, el, false);
  });
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("." + P + "verder");
    if (!k) return;
    const w = k.closest("." + P + "w"), el = w.querySelector("input[type=checkbox]");
    toets(w, el, false); if (!el.checked) el.focus();
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (!el.closest || !el.closest("." + P + "w")) return;
    const w = el.closest("." + P + "w");
    if (w.classList.contains(P + "verplicht")) toets(w, el, true);
    if (w.classList.contains(P + "groep")) {
      const hoofd = w.querySelector("." + P + "hoofd"), subs = [...w.querySelectorAll("." + P + "sub input")];
      if (el === hoofd) subs.forEach((s) => { s.checked = hoofd.checked; });
      const n = subs.filter((s) => s.checked).length;
      hoofd.checked = n === subs.length; hoofd.indeterminate = n > 0 && n < subs.length;
    }
    if (w.classList.contains(P + "toel")) {
      w.querySelectorAll("." + P + "uitleg").forEach((u) => { u.hidden = u.dataset.bij !== el.id; });
    }
    if (w.classList.contains(P + "bew")) {
      const b = el.closest("." + P + "rij").querySelector("." + P + "bewaard");
      clearTimeout(b._t); clearTimeout(b._u); b.textContent = "✓ Bewaard"; b.classList.add(P + "zicht");
      b._t = setTimeout(() => { b.classList.remove(P + "zicht"); b._u = setTimeout(() => { b.textContent = ""; }, 200); }, 2500);
    }
    if (w.classList.contains(P + "segw")) {
      const seg = el.closest("." + P + "seg"), i = [...seg.querySelectorAll("input")].indexOf(el);
      seg.style.setProperty("--i", i);
    }
  });
})();
`;

let n = 0;
const id = () => `${p}${++n}`;
const vak = (tekst, { checked = false, extra = "", soort = "v" } = {}) => {
  const i = id();
  return `<label class="keuze" for="${i}"><input type="checkbox" class="${p}${soort}" id="${i}"${checked ? " checked" : ""}${extra}> ${tekst}</label>`;
};
const rondje = (naam, tekst, { checked = false } = {}) => {
  const i = id();
  return { i, html: `<label class="keuze" for="${i}"><input type="radio" class="${p}r" name="${naam}" id="${i}"${checked ? " checked" : ""}> ${tekst}</label>` };
};
const schakel = (tekst, { checked = false, extra = "", na = "" } = {}) => {
  const i = id();
  return `<label class="keuze" for="${i}"><input type="checkbox" role="switch" class="${p}s" id="${i}"${checked ? " checked" : ""}${extra}> ${tekst}${na}</label>`;
};
const stand = `<span class="${p}stand" aria-hidden="true"><span class="${p}uit">Uit</span><span class="${p}aan">Aan</span></span>`;
const w = (klasse, inhoud) => `<div class="${p}w ${klasse}">${inhoud}</div>`;

const tv = [rondje(`${p}tv1`, "Maand", { checked: true }), rondje(`${p}tv1`, "Kwartaal")];
const toel = [rondje(`${p}tv2`, "Per regel afronden", { checked: true }), rondje(`${p}tv2`, "Op het factuurtotaal per tarief")];
const seg = ["Maand", "Kwartaal", "Jaar"].map((t, i) => {
  const x = id();
  return `<label for="${x}"><input type="radio" name="${p}seg" id="${x}"${i === 0 ? " checked" : ""}>${t}</label>`;
});
const foutId = id();
const redenId = id();

export const varianten = [
  variant(
    "Vinkje, punt en standtekst",
    w("", `${vak("Herinnering sturen", { checked: true })}<fieldset><legend>Tijdvak</legend>${tv.map((r) => r.html).join("")}</fieldset>${schakel("Automatisch indelen", { checked: true, na: stand })}`),
    "De drie samen in hun vaste beweging: het vinkje tekent zich, het punt groeit en bij de schakelaar schuift de standtekst Aan of Uit mee (alle drie 180 ms). De stand hangt nooit alleen aan kleur."
  ),
  variant(
    "Fout na verlaten en herstel",
    w(`${p}verplicht`, `${vak("Akkoord met de voorwaarden", { extra: ` aria-describedby="${foutId}"` })}<div class="${p}reg" id="${foutId}" aria-live="polite"><p class="${p}fout" hidden></p><p class="${p}ok" hidden></p></div><button type="button" class="${p}verder">Verder</button>`),
    "De melding start verborgen en valt pas zacht in (200 ms) na het verlaten van het vakje zonder vinkje of na Verder; een altijd aanwezige live-regio meldt het. Aanvinken verbergt de fout en toont In orde. Voor verplichte akkoorden."
  ),
  variant(
    "Hele label als aanraakvlak",
    w(`${p}vlak`, `${vak("Btw verlegd")}${vak("Factuur per e-mail versturen na akkoord", { checked: true })}${schakel("Bijlage meesturen", { na: stand })}`),
    "Het hele label (44 px) krijgt bij aanwijzen of focus een zachte tint en geeft bij indrukken een korte indruk van 100 ms; zo is duidelijk dat de hele regel klikbaar is."
  ),
  variant(
    "Hoofdvakje met groep",
    w(`${p}groep`, `${vak("Alle herinneringen", { extra: ` class="${p}v ${p}hoofd"` }).replace(`class="${p}v" `, "")}<div class="${p}sub">${vak("Eerste herinnering")}${vak("Tweede herinnering")}${vak("Aanmaning")}</div>`),
    "Het hoofdvakje toont gemengd (streepje) als een deel is aangevinkt en zet de hele groep in één keer aan of uit. Voor lijsten van gelijke keuzes."
  ),
  variant(
    "Keuzerondje met toelichting",
    w(`${p}toel`, `<fieldset><legend>Btw-afronding</legend>${toel[0].html}<p class="${p}uitleg" data-bij="${toel[0].i}">Elke regel wordt afgerond, daarna opgeteld.</p>${toel[1].html}<p class="${p}uitleg" data-bij="${toel[1].i}" hidden>De btw wordt per tarief over het factuurtotaal afgerond.</p></fieldset>`),
    "Onder het gekozen rondje komt een korte toelichting op (200 ms); de andere verdwijnt. Voor keuzes waarvan het gevolg niet uit het label blijkt."
  ),
  variant(
    "Schakelaar met bewaard",
    w(`${p}bew`, `<div class="${p}rij">${schakel("Automatisch indelen", { checked: true })}<span class="${p}bewaard" role="status" aria-live="polite"></span></div><div class="${p}rij">${schakel("Bankregels koppelen")}<span class="${p}bewaard" role="status" aria-live="polite"></span></div>`),
    "Een instelling die direct geldt, bevestigt op de regel zelf met een vinkje en Bewaard; na enkele seconden verdwijnt de bevestiging weer."
  ),
  variant(
    "Uitgeschakeld met reden",
    w("", `${schakel("Peppol-ontvangst", { extra: ` disabled aria-describedby="${redenId}"`, na: stand })}<p class="${p}reden" id="${redenId}">Eerst een Peppol-toegangspunt koppelen bij Instellingen.</p>`),
    "De uitgeschakelde schakelaar noemt zonder beweging waarom hij niet kan; de reden is via aria-describedby aan het veld gekoppeld."
  ),
  variant(
    "Segment van keuzerondjes",
    w(`${p}segw`, `<fieldset><legend>Periode</legend><div class="${p}seg" style="--n:${seg.length}"><span class="${p}merk" aria-hidden="true"></span>${seg.join("")}</div></fieldset>`),
    "Een groep keuzerondjes als segment: het witte vlak glijdt in 220 ms naar de keuze; pijltjestoetsen werken native. Voor drie korte, gelijkwaardige opties."
  ),
];
