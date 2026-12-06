// Kandidaat-component Selectievakje (checkbox, onbepaald, groep met alles selecteren).
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Echte <input type="checkbox"> met label.
import { variant, staat } from "../runtime.mjs";

const N = "nw-selectievakje-";
const X = "im-x-selectievakje-";
let teller = 0;
const esc = (w) => String(w ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const vink = `<svg class="${N}svg" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path class="${N}vink" d="M3.5 8.5l3 3 6-7" pathLength="20"/><path class="${N}streep" d="M4 8h8"/></svg>`;

// Eén selectievakje met label, optionele hulptekst en fout. `pre` kiest het voorvoegsel van de id's.
const sv = (label, o = {}) => {
  const { checked = false, onb = false, uit = false, fout = "", besch = "", rij = "", lab = "", bedrag = "", item = false, alles = false, pre = N, vak = "", extra = "" } = o;
  const id = `${pre}${++teller}`;
  const d = [besch ? `${id}-h` : "", fout ? `${id}-f` : ""].filter(Boolean).join(" ");
  return `<div class="${N}rij ${rij}"><label class="${N}etiket ${uit ? N + "uit " : ""}${lab}" for="${id}"><input type="checkbox" id="${id}" name="${id}"${checked ? " checked" : ""}${uit ? " disabled" : ""}${onb ? ` data-nw-onbepaald` : ""}${fout ? ` aria-invalid="true"` : ""}${d ? ` aria-describedby="${d}"` : ""}${item ? ` data-sv-item data-centen="${bedrag ?? 0}"` : ""}${alles ? " data-sv-alles" : ""}><span class="${N}box ${vak}" aria-hidden="true">${extra}${vink}</span><span class="${N}t">${String(label).replaceAll("Kantoorbenodigdheden", "Kantoor&shy;benodigdheden").replaceAll("Kantoorvakhandel", "Kantoor&shy;vakhandel")}</span></label>${besch ? `<p class="note ${N}besch" id="${id}-h">${besch}</p>` : ""}${fout ? `<p class="${N}fout" id="${id}-f">${fout}</p>` : ""}</div>`;
};

const factuur = [
  ["Bakkerij De Gouden Korst", "1210.00", true],
  ["Studio Noorderlicht", "842.50", true],
  ["Van Dijk Transport", "3499.95", false],
  ["Kantoorvakhandel Zuid", "128.75", false],
];
// Geld in gehele centen (CLAUDE.md I1): nooit Number op euro's. "1210.00" -> 121000n.
const naarCenten = (s) => { const [e, c = ""] = String(s).split("."); return BigInt(e) * 100n + BigInt((c + "00").slice(0, 2)); };
const fmtCenten = (c) => "€\u00a0" + String(c / 100n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + String(c % 100n).padStart(2, "0");
const euro = (s) => fmtCenten(naarCenten(s));

const groep = (legenda, { pre = N, cls = "", rijen = factuur, kop = "Alles selecteren", telling = true, som = false, knop = false, voortgang = false, lab = "" } = {}) => {
  const n = rijen.filter((r) => r[2]).length;
  const alles = n === rijen.length ? { checked: true } : n > 0 ? { onb: true } : {};
  return `<fieldset class="${N}groep ${cls}" data-sv-groep><legend>${legenda}</legend>${voortgang ? `<div class="${N}balk" aria-hidden="true"><span></span></div>` : ""}${sv(kop, { alles: true, pre, lab: N + "alles " + lab, ...alles })}<div class="${N}items">${rijen.map(([naam, bedrag, aan]) => sv(bedrag === null ? naam : `${naam}<span class="${N}bedrag">${euro(bedrag)}</span>`, { item: true, bedrag: bedrag === null ? 0n : naarCenten(bedrag), checked: aan, pre, lab })).join("")}</div>${telling ? `<p class="note ${N}tel" data-sv-teller aria-live="polite">${n} van ${rijen.length} geselecteerd</p>` : ""}${som ? `<p class="${N}som">Totaal geselecteerd <strong data-sv-som>${fmtCenten(rijen.filter((r) => r[2] && r[1] !== null).reduce((s, r) => s + naarCenten(r[1]), 0n))}</strong></p>` : ""}${knop ? `<button type="button" class="btn btn-primary" data-sv-knop>Betaalrun klaarzetten</button>` : ""}</fieldset>`;
};

export const css = `
.${N}rij { display: block; min-width: 0; }
.${N}etiket { position: relative; display: flex; align-items: flex-start; gap: 12px; min-height: 44px; padding: 10px 6px; border-radius: 8px; color: var(--on-surface); cursor: pointer; overflow-wrap: break-word; }
.${N}etiket input { position: absolute; left: 6px; top: 10px; width: 24px; height: 24px; margin: 0; opacity: 0; cursor: inherit; }
.${N}box { position: relative; flex: none; display: grid; place-items: center; width: 24px; height: 24px; border: 2px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); transition: background-color .18s, border-color .18s; }
.${N}svg { width: 18px; height: 18px; fill: none; stroke: #fff; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.${N}vink, .${N}streep { opacity: 0; transition: opacity .15s; }
.${N}t { min-width: 0; flex: 1; padding-top: 1px; font-size: .95rem; line-height: 1.35; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; }
.${N}bedrag { font-variant-numeric: tabular-nums; color: var(--on-surface-variant); white-space: nowrap; }
.${N}etiket:hover input:not(:disabled) + .${N}box { border-color: var(--primary); }
.${N}etiket input:checked + .${N}box, .${N}etiket input:indeterminate + .${N}box { background: var(--primary); border-color: var(--primary); }
.${N}etiket input:checked + .${N}box .${N}vink { opacity: 1; }
.${N}etiket input:indeterminate + .${N}box .${N}vink { opacity: 0; }
.${N}etiket input:indeterminate + .${N}box .${N}streep { opacity: 1; }
.${N}etiket input:focus-visible + .${N}box, .${N}focus .${N}box { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}etiket input[aria-invalid="true"] + .${N}box { border-color: var(--error); border-width: 2px; background: var(--kritiek-vlak); }
.${N}etiket input[aria-invalid="true"]:checked + .${N}box { background: var(--primary); }
.${N}uit { color: var(--on-disabled); cursor: not-allowed; }
.${N}uit .${N}box { background: var(--disabled); border-color: var(--outline-variant); }
.${N}uit input:checked + .${N}box, .${N}uit input:indeterminate + .${N}box { background: var(--outline); border-color: var(--outline); }
.${N}besch { margin: 0 0 6px 42px; }
.${N}fout { margin: 0 0 6px 42px; color: var(--kritiek-tekst); font-size: .78rem; }
.${N}fout::before { content: "Let op: "; font-weight: 700; }
.${N}groep { min-width: 0; margin: 0; padding: 0; border: 0; }
.${N}groep legend { padding: 0; margin-bottom: 4px; font-size: .78rem; font-weight: 700; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .04em; }
.${N}alles .${N}t { font-weight: 700; }
.${N}items { margin-left: 12px; padding-left: 8px; border-left: 2px solid var(--outline-variant); }
.${N}tel { margin: 6px 6px 0; }
.${N}som { margin: 6px 6px 10px; font-size: .9rem; }
.${N}groep .btn { margin-left: 6px; }
.${N}groep .btn:disabled { opacity: .5; cursor: not-allowed; }
.${N}tabel { width: 100%; border-collapse: collapse; font-size: .85rem; }
.${N}tabel th, .${N}tabel td { padding: 2px 6px; border-bottom: 1px solid var(--outline-variant); text-align: left; }
.${N}tabel th:first-child, .${N}tabel td:first-child { width: 44px; min-width: 44px; padding-left: 0; padding-right: 0; }
.${N}tabel .${N}etiket { padding: 8px 0; min-height: 44px; min-width: 44px; justify-content: center; }
.${N}tabel .${N}etiket input { left: 50%; margin-left: -12px; }
.${N}tabel .${N}t { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}kolommen { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); column-gap: 12px; }
.${N}smal { max-width: 300px; border: 1px dashed var(--outline-variant); border-radius: 8px; padding: 6px; }
.${N}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (prefers-reduced-motion: reduce) { .${N}box, .${N}vink, .${N}streep { transition: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
.${X}vol .${N}etiket { width: 100%; }
/* 1 tekenend vinkje */
.${X}teken .${N}vink { opacity: 1; stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset .38s cubic-bezier(.2,.8,.2,1) .05s; }
.${X}teken input:checked + .${N}box .${N}vink { stroke-dashoffset: 0; }
.${X}teken input:indeterminate + .${N}box .${N}vink { stroke-dashoffset: 20; }
.${X}teken .${N}box { border-radius: 8px; }
/* 2 zachte halo */
.${X}halo .${N}box::after { content: ""; position: absolute; inset: -2px; border-radius: 8px; border: 2px solid #7fa3f5; opacity: 0; pointer-events: none; }
.${X}halo input:checked + .${N}box::after { animation: ${X}halo .7s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}halo { 0% { opacity: .9; transform: scale(1); } 100% { opacity: 0; transform: scale(2.1); } }
/* 3 selectie met som */
.${X}kaart { padding: 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: linear-gradient(180deg, #fff, #f3f6ff); }
.${X}kaart .${N}som strong { display: inline-block; padding: 2px 8px; border-radius: 6px; background: var(--info-vlak); border: 1px solid var(--info-rand); color: var(--info-tekst); font-variant-numeric: tabular-nums; }
/* 4 veerkracht */
.${X}veer input:checked + .${N}box { animation: ${X}veer .5s cubic-bezier(.3,1.6,.5,1) both; }
.${X}veer input:checked + .${N}box .${N}svg { animation: ${X}pop .5s cubic-bezier(.3,1.6,.5,1) both; }
@keyframes ${X}veer { 0% { transform: scale(.75); } 55% { transform: scale(1.14); } 100% { transform: scale(1); } }
@keyframes ${X}pop { 0% { transform: scale(0); } 100% { transform: scale(1); } }
/* 5 kaartrij met spot */
.${X}rijkaart { position: relative; overflow: hidden; margin-bottom: 8px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); isolation: isolate; align-items: center; transition: border-color .25s; }
.${X}rijkaart::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, #e1eaff, #f1f5ff); transform: scaleX(0); transform-origin: left; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.${X}rijkaart::after { content: ""; position: absolute; inset: 0; z-index: -1; background: radial-gradient(circle 80px at var(--mx) var(--my), rgba(49,107,243,.14), transparent); opacity: 0; transition: opacity .25s; }
.${X}rijkaart:hover::after { opacity: 1; }
.${X}rijkaart:has(input:checked) { border-color: #9db8f2; }
.${X}rijkaart:has(input:checked)::before { transform: scaleX(1); }
.${X}rijkaart:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}rijkaart input { left: 12px; top: 50%; margin-top: -12px; }
.${X}rijkaart .${N}t { align-items: center; }
/* 6 vulling van onderaf */
.${X}vul .${N}box { overflow: hidden; background: var(--surface-lowest) !important; border-color: var(--outline); }
.${X}vul input:checked + .${N}box, .${X}vul input:indeterminate + .${N}box { border-color: var(--primary); }
.${X}vul .${N}vulling { position: absolute; inset: 0; background: linear-gradient(0deg, #00288e, #316bf3); transform: scaleY(0); transform-origin: bottom; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}vul input:checked + .${N}box .${N}vulling, .${X}vul input:indeterminate + .${N}box .${N}vulling { transform: scaleY(1); }
.${X}vul .${N}svg { position: relative; }
/* 7 checklist met voortgang */
.${X}lijst { padding: 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); }
.${X}lijst .${N}balk { height: 6px; margin: 4px 6px 8px; border-radius: 999px; background: var(--surface-container); overflow: hidden; }
.${X}lijst .${N}balk span { display: block; height: 100%; width: 100%; border-radius: inherit; background: linear-gradient(90deg, #00288e, #316bf3); transform: scaleX(var(--sv-p, 0)); transform-origin: left; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${X}lijst .${N}items { margin-left: 0; padding-left: 0; border-left: 0; }
.${X}lijst .${N}t { justify-content: flex-start; }
.${X}lijst .${N}tel { margin-top: 2px; }
/* 8 doorhalen */
.${X}door .${N}t { position: relative; display: block; flex: 0 1 auto; transition: color .3s; }
.${X}door .${N}t::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 2px; margin-top: -1px; border-radius: 2px; background: var(--primary); transform: scaleX(0); transform-origin: left; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.${X}door input:checked ~ .${N}t { color: var(--on-surface-variant); }
.${X}door input:checked ~ .${N}t::after { transform: scaleX(1); }
@media (prefers-reduced-motion: reduce) { .${X}teken .${N}vink, .${X}vul .${N}vulling, .${X}lijst .${N}balk span, .${X}door .${N}t::after, .${X}rijkaart::before { transition: none; } }
`;

export const js = `(() => {
  // Geld in gehele centen (BigInt), nooit Number op euro's (CLAUDE.md I1).
  const fmt = (c) => "€\\u00a0" + String(c / 100n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".") + "," + String(c % 100n).padStart(2, "0");
  const bijwerken = (g) => {
    const alles = g.querySelector("[data-sv-alles]");
    const items = [...g.querySelectorAll("[data-sv-item]")];
    const n = items.filter((i) => i.checked).length;
    if (alles) { alles.checked = items.length > 0 && n === items.length; alles.indeterminate = n > 0 && n < items.length; }
    const som = items.reduce((s, i) => (i.checked ? s + BigInt(i.dataset.centen || "0") : s), 0n);
    g.querySelectorAll("[data-sv-teller]").forEach((e) => { e.textContent = n + " van " + items.length + " geselecteerd"; });
    g.querySelectorAll("[data-sv-som]").forEach((e) => { e.textContent = fmt(som); });
    g.style.setProperty("--sv-p", items.length ? String(n / items.length) : "0");
    g.querySelectorAll("[data-sv-knop]").forEach((b) => { b.disabled = n === 0; });
  };
  document.querySelectorAll("[data-nw-onbepaald]").forEach((i) => { i.indeterminate = true; });
  document.querySelectorAll("[data-sv-groep]").forEach(bijwerken);
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement) || t.type !== "checkbox") return;
    if (t.hasAttribute("data-nw-onbepaald")) { t.removeAttribute("data-nw-onbepaald"); t.indeterminate = false; }
    const g = t.closest("[data-sv-groep]");
    if (!g) return;
    if (t.hasAttribute("data-sv-alles")) g.querySelectorAll("[data-sv-item]").forEach((i) => { if (!i.disabled) i.checked = t.checked; });
    bijwerken(g);
  });
})();`;

export const sectie = {
  titel: "Selectievakje",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Selectievakje.tsx",
  exports: ["Selectievakje", "SelectievakjeGroep"],
  doel: "Een ja/nee-keuze of een meervoudige selectie met een echt `<input type=\"checkbox\">` en een label, inclusief de onbepaalde stand en een groep met *alles selecteren*. Bestaat in packages/ui als `Selectievakje` en `SelectievakjeGroep` (packages/ui/src/componenten/Selectievakje.tsx); de gebruikscontrole telde vóór de bouw 193 bestanden met een los `type=\"checkbox\"`.",
  props: [
    ["label", "ReactNode", "Zichtbaar label; vormt de toegankelijke naam en vergroot de raakzone (hele regel klikbaar, minimaal 44px hoog)."],
    ["beschrijving", "ReactNode", "Hulptekst onder het label, gekoppeld met `aria-describedby`."],
    ["fout", "string", "Foutmelding; zet `aria-invalid` en wordt met `aria-describedby` gekoppeld. De melding noemt het gevolg en de actie."],
    ["onbepaald", "boolean", "Zet de DOM-eigenschap `indeterminate` (kan niet via een attribuut) voor *alles selecteren* met een deelselectie."],
    ["checked / defaultChecked", "boolean", "Beheerde of onbeheerde stand; gewone `onChange`."],
    ["disabled", "boolean", "Niet bedienbaar; behoudt de stand, gedempte kleuren, niet focusbaar."],
    ["SelectievakjeGroep", "{ legenda; opties; waarden; onChange; alles? }", "Fieldset met legend, optioneel een kopvakje *alles selecteren* dat zelf de onbepaalde stand toont en een live tellende regel (`aria-live=polite`)."],
    ["Toetsenbord", "Spatie", "Wisselt de stand; Tab loopt door de vakjes; zichtbare focusring op het vakje, niet op de hele rij."],
  ],
  staten: [
    staat("Uit en aan", sv("Btw automatisch berekenen", { pre: N }) + sv("Factuur per e-mail versturen", { checked: true }), "Vakje 24px, rand 2px; aan = primaire vulling met wit vinkje. Het label is de klikzone."),
    staat("Onbepaald", sv("Alle facturen", { onb: true }) + `<p class="note ${N}besch" style="margin-top:0">Onbepaald toont een streep: een deel van de onderliggende vakjes is gekozen. De eerste klik selecteert alles.</p>`, "`indeterminate` is een DOM-eigenschap; het script zet hem en de stand verdwijnt bij de eerste klik."),
    staat("Focus (toetsenbord)", sv("Herinnering automatisch klaarzetten", { checked: true, lab: N + "focus" }), "Zichtbare ring van 3px rond het vakje; de focus zit op de echte input."),
    staat("Met hulptekst", sv("Aan KOR-regeling deelnemen", { besch: "Alleen als uw omzet onder de grens blijft. Controleer dit bij uw adviseur." }), "Hulptekst via `aria-describedby`; wijzigt niet met de stand."),
    staat("Met fout", sv("Ik ga akkoord met de verwerking van deze boeking", { fout: "Vink dit aan om door te gaan; zonder akkoord wordt er niets geboekt.", rij: "" }), "Rode rand plus tekst, nooit alleen kleur; `aria-invalid=true` en `aria-describedby` naar de melding."),
    staat("Uitgeschakeld", sv("Cloudsync inschakelen", { uit: true, besch: "Alleen beschikbaar met een cloudwerkomgeving." }) + sv("Back-up bewaard", { uit: true, checked: true }), "Gedempt en niet focusbaar; de stand blijft leesbaar en de reden staat erbij."),
    staat("Groep met alles selecteren", groep("Open facturen", { som: true }), "Kopvakje = *alles*; toont onbepaald bij een deelselectie. Probeer het: de teller en het totaal volgen mee."),
    staat("In een tabel (kolom met vakjes)", `<table class="${N}tabel" data-sv-groep><thead><tr><th scope="col">${sv("Alles selecteren", { alles: true, onb: true, lab: N + "kolomkop" })}</th><th scope="col">Factuur</th></tr></thead><tbody><tr><td>${sv("Selecteer factuur 2026-0101", { checked: true, item: true })}</td><td>2026-0101</td></tr><tr><td>${sv("Selecteer factuur 2026-0102", { item: true })}</td><td>2026-0102</td></tr></tbody></table>`, "Het label staat verborgen als tekst voor schermlezers; de cel blijft 44px breed en hoog."),
    staat("Smal scherm (320px)", `<div class="${N}smal"><div class="${N}kolommen">${sv("Btw-aangifte automatisch klaarzetten voor het kwartaal", { checked: true })}${sv("Meldingen per e-mail")}</div></div>`, "Lange labels breken af naast het vakje; op brede schermen staat een groep optioneel in kolommen."),
  ],
  verbeterpunten: [
    "Eén component vervangt 193 losse bouwsels met uiteenlopende klassen (`size-4`, `size-5`, `mt-1`) en een wisselende raakzone; de 44px-zone zit er standaard in.",
    "De onbepaalde stand en de groep met *alles selecteren* (tellen, totaal) worden eenmalig goed gebouwd in plaats van per tabel opnieuw.",
    "Label, hulptekst en fout zijn altijd gekoppeld (`for`, `aria-describedby`, `aria-invalid`), zodat een vakje nooit zonder naam of zonder foutkoppeling verschijnt.",
  ],
};

const jv = (v) => `<div class="${X}vol">${v}</div>`;

export const varianten = [
  variant("Tekenend vinkje", jv(sv("Btw-aangifte controleren", { vak: X + "teken", lab: X + "teken", checked: true }) + sv("Bijlagen toevoegen", { lab: X + "teken", pre: X })), "Het vinkje wordt in 0,4 s getekend (alleen de lijn die loopt); een rustige bevestiging, werkt ook met het toetsenbord."),
  variant("Zachte halo", jv(sv("Herinnering versturen na bevestiging", { lab: X + "halo", pre: X }) + sv("Factuur als PDF bewaren", { lab: X + "halo", pre: X, checked: true })), "Bij het aanvinken dijt een lichte ring uit het vakje en verdwijnt; geen blijvend effect, geen loop."),
  variant("Selectie met som", `<div class="${X}vol ${X}kaart">${groep("Open facturen", { pre: X, som: true, knop: true })}</div>`, "De betaalrun-selectie: kopvakje met onbepaalde stand, teller en een live totaal. De knop blijft uit zonder selectie; er wordt niets zelf betaald."),
  variant("Veerkracht", jv(sv("Automatisch indelen", { lab: X + "veer", pre: X, checked: true }) + sv("Bonnetjes scannen", { lab: X + "veer", pre: X })), "Het vakje veert licht door bij het aanvinken en het vinkje springt erin (transform, 0,5 s)."),
  variant("Kaartrij met glans", jv(["Zakelijke lunch", "Kilometervergoeding", "Kantoorbenodigdheden"].map((n, i) => sv(`${n}<span class="${N}bedrag">${euro(["32.50", "58.40", "114.95"][i])}</span>`, { lab: X + "rijkaart", pre: X, checked: i === 1, extra: "" }).replace(`class="${N}etiket `, `data-im-spot class="${N}etiket `)).join("")), "De hele regel is het vakje: een zachte blauwe baan schuift in vanaf links bij selectie en een lichtvlek volgt de aanwijzer."),
  variant("Vulling van onderaf", jv(sv("Declaratie goedgekeurd", { lab: X + "vul", pre: X, checked: true, extra: `<span class="${N}vulling"></span>` }) + sv("Alles selecteren", { lab: X + "vul", pre: X, onb: true, extra: `<span class="${N}vulling"></span>` }) + sv("Nog niet gecontroleerd", { lab: X + "vul", pre: X, extra: `<span class="${N}vulling"></span>` })), "Het vakje loopt van onderaf vol met een zachte blauwe verloop; ook de onbepaalde stand vult."),
  variant("Afsluitchecklist met voortgang", `<div class="${X}vol ${X}lijst">${groep("Jaarafsluiting 2026", { pre: X, kop: "Alle stappen", rijen: [["Bank afgestemd", null, true], ["Btw-aangifte ingediend door&nbsp;u", null, true], ["Afschrijvingen gecontroleerd", null, false], ["Voorstel jaarrekening bekeken", null, false]], voortgang: true, lab: "" })}</div>`, "Een voortgangsbalk groeit mee met de afgevinkte stappen en de tellende regel meldt het aantal; de app sluit het jaar nooit zelf af, dat blijft aan u."),
  variant("Doorhalen", jv(["Bonnetjes inscannen", "Bank afstemmen", "Btw controleren"].map((n, i) => sv(n, { lab: X + "door", pre: X, checked: i === 0 })).join("")), "Takenlijst-stijl: een lijn trekt van links naar rechts door het label en de tekst wordt gedempt; de stand blijft ook als vinkje zichtbaar."),
];
