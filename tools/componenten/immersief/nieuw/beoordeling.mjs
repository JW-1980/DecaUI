// Kandidaat-component Beoordeling (sterren): invoer als radiogroep en alleen-lezenweergave met gemiddelde.
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Echte <input type="radio"> per ster, met label.
import { variant, staat } from "../runtime.mjs";

const N = "nw-beoordeling-";
const X = "im-x-beoordeling-";
let teller = 0;

const PUNTEN = "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2";
const ster = `<svg class="${N}svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polygon points="${PUNTEN}"/></svg>`;
const sterTekst = (n) => (n > 0 ? `${n} van 5 sterren` : "Kies 1 tot en met 5 sterren.");
const FOUT = "Kies eerst een beoordeling; zonder sterren kan hij niet worden verstuurd.";

// Invoer: fieldset + legend, een radiogroep met vijf echte radio's. `pre` kiest het voorvoegsel van de id's.
const groep = (legenda, o = {}) => {
  const { waarde = 0, fout = false, pre = N, cls = "", focus = 0, sterHtml = ster, voor = "", na = "", uit = false, tekst = true, naamKlas = "", achter = "" } = o;
  const id = `${pre}${++teller}`;
  const d = fout ? ` aria-describedby="${id}-f"` : "";
  const labels = [1, 2, 3, 4, 5]
    .map(
      (n) =>
        `<label class="${N}ster${focus === n ? ` ${N}focus` : ""}"><input type="radio" name="${id}" value="${n}"${waarde === n ? " checked" : ""}${uit ? " disabled" : ""}${fout ? ' aria-invalid="true"' : ""}${d}><span class="${N}sr">${n} van 5 sterren</span>${sterHtml}</label>`,
    )
    .join("");
  return `<fieldset class="${N}groep ${cls}" data-bo><legend id="${id}-l" class="${naamKlas}">${legenda}</legend>${voor}<div class="${N}sterren" role="radiogroup" aria-labelledby="${id}-l" data-w="${waarde}" data-v="${waarde}">${labels}${na}</div>${tekst ? `<p class="note ${N}tekst" data-bo-tekst aria-live="polite">${sterTekst(waarde)}</p>` : ""}${achter}<p class="${N}fout" id="${id}-f" data-bo-fout${fout ? "" : " hidden"}>${FOUT}</p></fieldset>`;
};

// Alleen lezen: gemiddelde in tienden (43 = 4,3). Elke ster krijgt een deel gevuld; de waarde staat ook als tekst.
const tien = (g) => `${Math.floor(g / 10)},${g % 10}`;
const lezen = (g, px = 20, cls = "") =>
  `<span class="${N}ro ${cls}" role="img" aria-label="${tien(g)} van 5 sterren" style="--sz:${px}px">${[0, 1, 2, 3, 4]
    .map((i) => {
      const p = Math.max(0, Math.min(100, g * 10 - i * 100));
      return `<span class="${N}rs"><svg class="${N}svg ${N}leeg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polygon points="${PUNTEN}"/></svg><svg class="${N}svg ${N}vol" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="clip-path: inset(0 ${100 - p}% 0 0)"><polygon points="${PUNTEN}"/></svg></span>`;
    })
    .join("")}</span>`;

// 23 verzonnen beoordelingen als voorbeeldinvoer; alleen som en aantal worden getoond, nooit de verdeling per ster.
// Gemiddelde in tienden met gehele getallen: intdiv(20 × som + aantal, 2 × aantal) (PARTNERGIDS-FO §9.7).
const verdeling = [
  [5, 14],
  [4, 5],
  [3, 3],
  [2, 1],
  [1, 0],
];
const aantalTotaal = verdeling.reduce((s, [, c]) => s + c, 0);
const somSterren = verdeling.reduce((s, [n, c]) => s + n * c, 0);
const gemiddeldTien = Math.floor((20 * somSterren + aantalTotaal) / (2 * aantalTotaal)); // HALF_UP in tienden
const gemiddeldTekst = tien(gemiddeldTien);

const reacties = [
  [5, "Duidelijke uitleg, ik kon direct verder met mijn btw-aangifte.", "november 2026"],
  [4, "Snel geholpen; de afschrijvingen waren daarna helder.", "oktober 2026"],
  [3, "Goede hulp, maar het duurde even voor er antwoord kwam.", "oktober 2026"],
];

const aan = (root, sub, ext = "") => [1, 2, 3, 4, 5].map((v) => `${root}[data-v="${v}"] .${N}ster:nth-child(-n+${v})${ext} ${sub}`.replace(/\s+/g, " ")).join(",\n");

export const css = `
.${N}groep { min-width: 0; margin: 0; padding: 0; border: 0; }
.${N}groep legend { padding: 0; margin-bottom: 4px; font-size: .95rem; font-weight: 700; color: var(--on-surface); }
.${N}sterren { position: relative; display: flex; flex-wrap: nowrap; max-width: 100%; }
.${N}ster { position: relative; display: grid; place-items: center; flex: 0 0 44px; width: 44px; height: 44px; border-radius: 8px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.${N}ster input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: inherit; }
.${N}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${N}svg { width: 30px; height: 30px; fill: transparent; stroke: var(--outline); stroke-width: 1.6; stroke-linejoin: round; transition: fill .2s, stroke .2s, transform .25s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
${aan(`.${N}sterren`, `.${N}svg`)} { fill: var(--primary); stroke: var(--primary); }
.${N}sterren[data-h] .${N}ster .${N}svg { transition-duration: .12s; }
${aan(`.${N}sterren[data-h]`, `.${N}svg`)} { fill: #9db8f2; stroke: #5b82e0; }
.${N}ster:has(input:focus-visible), .${N}focus { outline: 3px solid var(--secondary); outline-offset: -2px; }
.${N}ster:has(input:disabled) { cursor: default; }
.${N}tekst { margin: 2px 0 0; min-height: 1.3em; font-variant-numeric: tabular-nums; }
.${N}fout { margin: 6px 0 0; color: var(--kritiek-tekst); font-size: .8rem; overflow-wrap: anywhere; }
.${N}fout::before { content: "Let op: "; font-weight: 700; }
.${N}fout[hidden], .${X}uitklap [hidden], .${X}klaar[hidden], [data-bo-stuur][hidden] { display: none !important; }
.${N}melding:empty { margin: 0; }
.${N}melding:focus-visible, .${X}klaar:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}sterren:has(input[aria-invalid="true"]) .${N}svg { stroke: var(--error); }
${aan(`.${N}sterren:has(input[aria-invalid="true"])`, `.${N}svg`)} { stroke: var(--primary); }
/* alleen lezen */
.${N}ro { display: inline-flex; flex: none; vertical-align: middle; }
.${N}rs { position: relative; display: grid; width: var(--sz, 20px); height: var(--sz, 20px); }
.${N}rs .${N}svg { grid-area: 1 / 1; width: 100%; height: 100%; }
.${N}rs .${N}vol { fill: var(--primary); stroke: var(--primary); }
.${N}rs .${N}leeg { stroke: var(--outline); }
.${N}gem { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font-size: .95rem; overflow-wrap: anywhere; }
.${N}gem strong { font-variant-numeric: tabular-nums; }
.${N}gem .${N}sec { color: var(--on-surface-variant); }
.${N}lijst { list-style: none; display: grid; gap: 8px; margin: 10px 0 0; padding: 0; }
.${N}lijst li { min-width: 0; padding: 10px 12px; border-radius: 8px; background: var(--surface-low); }
.${N}lijst .${N}kop { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; font-size: .78rem; color: var(--on-surface-variant); }
.${N}lijst p { margin: 4px 0 0; font-size: .9rem; overflow-wrap: anywhere; }
.${N}smal { max-width: 320px; padding: 10px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.${N}veld { display: grid; gap: 4px; margin-top: 10px; min-width: 0; }
.${N}veld label { font-size: .85rem; font-weight: 600; }
.${N}veld textarea { width: 100%; min-width: 0; max-width: 100%; box-sizing: border-box; resize: vertical; font: inherit; }
.${N}teller { margin: 0; text-align: right; font-size: .78rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${N}acties { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.${N}breed { width: 100%; }
.states > .state:has(.${N}breed) { grid-column: 1 / -1; }
@media (prefers-reduced-motion: reduce) { .${N}svg { transition: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; max-width: 420px; min-width: 0; }
/* 1 golf: de sterren vullen één voor één van links naar rechts */
.${X}golf .${N}svg { transition: fill .3s ease, stroke .3s ease; }
.${X}golf .${N}ster:nth-child(2) .${N}svg { transition-delay: .06s; }
.${X}golf .${N}ster:nth-child(3) .${N}svg { transition-delay: .12s; }
.${X}golf .${N}ster:nth-child(4) .${N}svg { transition-delay: .18s; }
.${X}golf .${N}ster:nth-child(5) .${N}svg { transition-delay: .24s; }
.${X}golf .${N}sterren[data-h] .${N}svg { transition-delay: 0s; }
/* 2 gekozen ster springt op met een ring */
.${X}pop .${N}ster input:checked ~ .${N}svg { animation: ${X}pop .5s cubic-bezier(.3,1.6,.5,1) both; }
.${X}pop .${N}ster::after { content: ""; position: absolute; inset: 0; margin: auto; width: 30px; height: 30px; border-radius: 50%; border: 2px solid #7fa3f5; opacity: 0; pointer-events: none; }
.${X}pop .${N}ster:has(input:checked)::after { animation: ${X}ring .7s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}pop { 0% { transform: scale(.7); } 60% { transform: scale(1.18); } 100% { transform: scale(1); } }
@keyframes ${X}ring { 0% { opacity: .8; transform: scale(.7); } 100% { opacity: 0; transform: scale(1.7); } }
/* 3 gemiddelde en aantal, zonder verdeling per ster (PLUGINPLATFORM-FO §8.1, PARTNERGIDS-FO §9.7) */
.${X}kaart { display: grid; gap: 10px; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); }
.${X}groot { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; }
.${X}getal { font-size: 2.2rem; font-weight: 700; line-height: 1; color: var(--primary); font-variant-numeric: tabular-nums; }
.${X}regel { margin: 4px 0 0; font-size: .9rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${X}regel b { color: var(--on-surface); white-space: nowrap; }
.${X}leeg { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin: 0; padding-top: 10px; border-top: 1px solid var(--outline-variant); font-size: .85rem; color: var(--on-surface-variant); }
/* 4 woordlabel dat meeschuift */
.${X}woord { display: inline-block; min-width: 0; margin-top: 2px; padding: 2px 10px; border-radius: 999px; background: var(--info-vlak); border: 1px solid var(--info-rand); color: var(--info-tekst); font-size: .82rem; font-weight: 600; }
.${X}woord.${X}wis { animation: ${X}wis .35s cubic-bezier(.2,.8,.2,1); }
.${X}woord:empty { display: none; }
@keyframes ${X}wis { from { opacity: 0; transform: translateY(6px); } }
/* 5 toelichting klapt open na de keuze */
.${X}uitklap { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows .4s cubic-bezier(.2,.8,.2,1), visibility 0s .4s; }
.${X}uitklap > div { min-height: 0; overflow: hidden; }
.${X}vak:has(input:checked) .${X}uitklap { grid-template-rows: 1fr; visibility: visible; transition-delay: 0s; }
.${X}vak { padding: 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); }
/* 6 strijken met een bel boven de gekozen ster */
.${X}strijk .${N}sterren { touch-action: pan-y; user-select: none; margin-top: 30px; }
.${X}bel { position: absolute; left: 0; top: -30px; width: 44px; height: 26px; display: grid; place-items: center; border-radius: 8px; background: var(--primary); color: #fff; font-size: .82rem; font-weight: 700; font-variant-numeric: tabular-nums; pointer-events: none; transition: transform .25s cubic-bezier(.2,.8,.2,1), opacity .2s; opacity: 0; }
.${X}bel::after { content: ""; position: absolute; bottom: -4px; left: 50%; width: 8px; height: 8px; margin-left: -4px; background: var(--primary); transform: rotate(45deg); }
.${X}strijk .${N}sterren:not([data-v="0"]) .${X}bel { opacity: 1; }
.${X}strijk .${N}sterren[data-v="1"] .${X}bel { transform: translateX(0); }
.${X}strijk .${N}sterren[data-v="2"] .${X}bel { transform: translateX(44px); }
.${X}strijk .${N}sterren[data-v="3"] .${X}bel { transform: translateX(88px); }
.${X}strijk .${N}sterren[data-v="4"] .${X}bel { transform: translateX(132px); }
.${X}strijk .${N}sterren[data-v="5"] .${X}bel { transform: translateX(176px); }
/* 7 verloopvulling met één lichtstreep bij vijf sterren */
.${X}glans .${N}sterren { overflow: hidden; border-radius: 10px; }
.${X}glans .${N}sterren[data-v="5"]::after { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 60px; background: linear-gradient(100deg, transparent, rgba(255,255,255,.75), transparent); transform: translateX(-80px); animation: ${X}streep 1.1s cubic-bezier(.2,.8,.2,1) .1s both; pointer-events: none; }
@keyframes ${X}streep { to { transform: translateX(280px); } }
.${X}glans .${N}svg { transition: fill .25s, stroke .25s; }
${aan(`.${X}glans .${N}sterren`, `.${N}svg`)} { fill: url(#${X}verloop); stroke: #00288e; }
${aan(`.${X}glans .${N}sterren[data-h]`, `.${N}svg`)} { fill: #bcd0fa; stroke: #5b82e0; }
/* 8 versturen en vergrendelen */
.${X}stroom { padding: 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); }
.${X}stroom .${N}acties { align-items: center; }
.${X}klaar { display: flex; align-items: center; gap: 10px; margin-top: 10px; padding: 8px 12px; border: 1px solid var(--succes-rand); border-radius: 8px; background: var(--succes-vlak); color: var(--succes-tekst); font-size: .88rem; overflow-wrap: anywhere; }
.${X}klaar svg { flex: none; width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.${X}klaar path { stroke-dasharray: 22; stroke-dashoffset: 0; animation: ${X}teken .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}teken { from { stroke-dashoffset: 22; } }
.${X}stroom[data-fase="verstuurd"] .${N}sterren { opacity: .85; }
@media (prefers-reduced-motion: reduce) { .${X}uitklap, .${X}bel { transition: none; } }
`;

export const js = `(() => {
  const woorden = ["", "Onvoldoende", "Matig", "Voldoende", "Goed", "Uitstekend"];
  const tekst = (n) => (n > 0 ? n + " van 5 sterren" : "Kies 1 tot en met 5 sterren.");
  const sterren = (g) => g.querySelector("[data-w]");
  const zetWoord = (g, n) => g.querySelectorAll("[data-bo-woord]").forEach((w) => {
    w.textContent = woorden[n] || "";
    w.classList.remove("${X}wis"); void w.offsetWidth; if (n) w.classList.add("${X}wis");
  });
  document.addEventListener("change", (e) => {
    const i = e.target;
    if (!(i instanceof HTMLInputElement) || i.type !== "radio") return;
    const g = i.closest("[data-bo]");
    if (!g) return;
    const n = Number(i.value), s = sterren(g);
    s.dataset.w = s.dataset.v = String(n); s.removeAttribute("data-h");
    g.querySelectorAll("[data-bo-tekst]").forEach((t) => { t.textContent = tekst(n); });
    g.querySelectorAll('input[type="radio"]').forEach((r) => r.removeAttribute("aria-invalid"));
    g.querySelectorAll("[data-bo-fout]").forEach((f) => { f.hidden = true; });
    zetWoord(g, n);
    g.querySelectorAll("[data-bo-bel]").forEach((b) => { b.textContent = String(n); });
    const stroom = g.closest("[data-bo-flow]");
    if (stroom) stroom.querySelectorAll("[data-bo-stuur]").forEach((b) => { b.disabled = false; });
  });
  // Voorbeeld bij aanwijzen met de muis; aanraking en toetsenbord gebruiken de gekozen waarde.
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
    const l = e.target.closest(".${N}ster");
    const i = l && l.querySelector("input");
    if (!i || i.disabled) return;
    const s = l.parentElement;
    s.dataset.v = i.value; s.dataset.h = "1";
  });
  document.addEventListener("pointerout", (e) => {
    if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
    const s = e.target.closest("[data-w]");
    if (!s || s.contains(e.relatedTarget)) return;
    s.dataset.v = s.dataset.w; s.removeAttribute("data-h");
  });
  // Strijken: met de vinger of muis over de sterren schuiven kiest de ster onder de aanwijzer.
  let strijk = null;
  const kies = (x, y) => {
    if (!strijk) return;
    const el = document.elementFromPoint(x, y);
    const l = el && el.closest && el.closest(".${N}ster");
    const i = l && l.querySelector("input");
    if (i && !i.checked && !i.disabled && strijk.contains(l)) { i.checked = true; i.dispatchEvent(new Event("change", { bubbles: true })); }
  };
  document.addEventListener("pointerdown", (e) => {
    const g = e.target instanceof Element && e.target.closest("[data-bo-strijk] [data-w]");
    if (g) strijk = g;
  });
  document.addEventListener("pointermove", (e) => kies(e.clientX, e.clientY), { passive: true });
  ["pointerup", "pointercancel"].forEach((t) => document.addEventListener(t, () => { strijk = null; }));
  // Teller van de toelichting.
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLTextAreaElement) || !t.hasAttribute("data-bo-toel")) return;
    const c = t.parentElement.querySelector("[data-bo-aantal]");
    if (c) c.textContent = t.value.length + "/600";
  });
  // Formulier: zonder keuze een fout, met keuze een bevestiging. Verzenden blijft een bewuste handeling van de gebruiker.
  document.addEventListener("click", (e) => {
    const b = e.target instanceof Element && e.target.closest("[data-bo-verstuur],[data-bo-stuur]");
    if (!b) return;
    const g = b.closest("[data-bo-form]") || b.closest("[data-bo-flow]");
    if (!g) return;
    const gekozen = g.querySelector('input[type="radio"]:checked');
    if (b.hasAttribute("data-bo-verstuur")) {
      const f = g.querySelector("[data-bo-fout]");
      if (!gekozen) {
        g.querySelectorAll('input[type="radio"]').forEach((r) => r.setAttribute("aria-invalid", "true"));
        if (f) f.hidden = false;
        const eerste = g.querySelector('input[type="radio"]'); if (eerste) eerste.focus();
        return;
      }
      b.disabled = true;
      g.querySelectorAll('input[type="radio"]').forEach((r) => { r.disabled = true; });
      g.querySelectorAll("[data-bo-toel]").forEach((t) => { t.readOnly = true; });
      g.querySelectorAll("[data-bo-klaar]").forEach((k) => { k.textContent = "Je gaf " + gekozen.value + " van 5 sterren."; k.focus({ preventScroll: true }); });
      return;
    }
    if (!gekozen) return;
    g.dataset.fase = "verstuurd";
    g.querySelectorAll('input[type="radio"]').forEach((r) => { r.disabled = true; });
    b.hidden = true;
    g.querySelectorAll(".${X}klaar").forEach((k) => { k.hidden = false; const t = k.querySelector("span"); if (t) t.textContent = "Verstuurd: " + gekozen.value + " van 5 sterren. Beoordelen kan één keer."; k.focus({ preventScroll: true }); });
  });
  // Opnieuw afspelen zet de versturenstroom terug.
  document.addEventListener("im-herspeel", (e) => {
    const g = e.target instanceof Element && e.target.querySelector("[data-bo-flow]");
    if (!g) return;
    g.dataset.fase = "kiezen";
    g.querySelectorAll('input[type="radio"]').forEach((r) => { r.disabled = false; });
    g.querySelectorAll("[data-bo-stuur]").forEach((b) => { b.hidden = false; b.disabled = !g.querySelector('input[type="radio"]:checked'); });
    g.querySelectorAll(".${X}klaar").forEach((k) => { k.hidden = true; });
  });
})();`;

const verloop = (id) => `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#316bf3"/><stop offset="1" stop-color="#00288e"/></linearGradient></defs></svg>`;
const veld = (id, tekstId) => `<div class="${N}veld"><label for="${id}">Toelichting (optioneel)</label><textarea id="${id}" class="input" rows="3" maxlength="600" data-bo-toel aria-describedby="${id}-t"></textarea><p class="${N}teller" id="${id}-t" data-bo-aantal>0/600</p></div>`;

const lijstReacties = `<ul class="${N}lijst">${reacties
  .map(([n, t, m]) => `<li><div class="${N}kop">${lezen(n * 10, 14)}<span>${n} van 5 sterren</span><span>Hulpvrager · ${m}</span></div><p>${t}</p></li>`)
  .join("")}</ul>`;

export const sectie = {
  titel: "Beoordeling (sterren)",
  doel: "Een score van één tot en met vijf sterren, als invoer (radiogroep) en als alleen-lezenweergave met een gemiddelde, altijd met de waarde ook als tekst. Nog geen component in packages/ui; de sterrenrij is los gebouwd in 2 bestanden (apps/web/src/gemeenschap/experthulp/Beoordelen.tsx als invoer, apps/web/src/gemeenschap/experthulp/Gedeeld2.tsx als weergave); het sterpictogram of de score als tekst komt in nog 4 bestanden voor (o.a. apps/web/src/gemeenschap/experthulp/AdminBeoordelingen.tsx, apps/web/src/gemeenschap/experthulp/MijnBeoordelingen.tsx).",
  props: [
    ["label", "string", "Vraag boven de sterren (`legend` van de fieldset); vormt de toegankelijke naam van de radiogroep."],
    ["waarde", "number (0 tot en met max)", "Gekozen aantal sterren; 0 is leeg. In de alleen-lezenweergave een gemiddelde in tienden."],
    ["max", "number", "Aantal sterren, standaard 5."],
    ["alleenLezen", "boolean", "Toont de score als afbeelding met tekstalternatief (`role=img`), zonder invoer; ondersteunt een gedeeltelijk gevulde laatste ster."],
    ["onWijzig", "(waarde: number) => void", "Wordt aangeroepen bij een keuze; het component verstuurt zelf niets."],
    ["fout", "string", "Foutmelding bij een verplichte score; zet `aria-invalid` op de radio's en wordt met `aria-describedby` gekoppeld."],
    ["Toetsenbord", "Tab, pijltjes", "Tab komt in de groep, de pijltoetsen wisselen de ster (native radiogedrag); zichtbare focusring op het label."],
  ],
  staten: [
    staat("Leeg", groep("Hoe ging de sessie?"), "Vijf lege sterren van 44px aanraakdoel; de tekst *Kies 1 tot en met 5 sterren.* is de uitleg en wordt voorgelezen bij een wijziging (`aria-live=polite`). Probeer het."),
    staat("Drie van vijf gekozen", groep("Hoe ging de sessie?", { waarde: 3 }), "De gekozen waarde staat ook als tekst (*3 van 5 sterren*): kleur is niet de enige drager. Aanwijzen met de muis toont een lichter voorbeeld."),
    staat("Focus (toetsenbord)", groep("Hoe ging de sessie?", { waarde: 4, focus: 4 }), "Zichtbare ring van 3px om het label; de focus zit op de echte radio. Pijltoetsen wisselen tussen de sterren."),
    staat(
      "Alleen lezen met gemiddelde",
      `<p class="${N}gem">${lezen(gemiddeldTien, 20)}<strong>${gemiddeldTekst} van 5</strong><span class="${N}sec">(${aantalTotaal} beoordelingen)</span></p>${lijstReacties}`,
      "`role=img` met tekstalternatief; het gemiddelde vult de laatste ster gedeeltelijk. De score staat altijd ook als tekst.",
    ),
    staat(
      "Fout (verplicht)",
      `<div data-bo-form>${groep("Hoe ging de sessie?", { fout: true })}<div class="${N}acties"><button type="button" class="btn btn-primary" data-bo-verstuur>Beoordeling versturen</button></div><p class="note ${N}melding" data-bo-klaar role="status" tabindex="-1"></p></div>`,
      "Rode stroken en tekst, nooit alleen kleur; `aria-invalid=true` en `aria-describedby` naar de melding. Kies een ster en de melding verdwijnt. Let op: het product toont geen verplicht-foutmelding maar schakelt de knop uit zolang er geen ster is gekozen (`disabled={bezig || score < 1}`); deze melding is een voorstel.",
    ),
    staat(
      "Formulier op telefoonbreedte (320px)",
      `<div class="${N}smal ${N}breed" data-bo-form>${groep("Hoe ging de sessie?", { waarde: 4 })}${veld(`${N}toel-1`)}<div class="${N}acties"><button type="button" class="btn btn-primary" data-bo-verstuur>Beoordeling versturen</button></div><p class="note ${N}melding" data-bo-klaar role="status" tabindex="-1"></p></div>`,
      "Vijf sterren van 44px passen op 320px naast elkaar (220px); de toelichting en de knop staan eronder op volle breedte. Na het versturen worden de sterren vergrendeld en staat er *Je gaf 4 van 5 sterren.* (zoals het product); de focus gaat naar die melding.",
    ),
  ],
  verbeterpunten: [
    "Eén component voor invoer en weergave: nu staat de radiogroep in Beoordelen.tsx en de weergave los in Gedeeld2.tsx, beide met eigen `Star`-opmaak.",
    "De toegankelijkheid zit er dan standaard in: echte radio's (pijltoetsen), een 44px-doel, een tekstalternatief en de waarde als tekst in plaats van alleen kleur.",
    "Geen tweede keuzecomponent: een beoordeling is een ordinale schaal en blijft daarmee onderscheiden van keuzerondjes voor tekstopties.",
  ],
};

const jv = (html) => `<div class="${X}vol">${html}</div>`;

export const varianten = [
  variant("Golf van links naar rechts", jv(groep("Hoe ging de sessie?", { waarde: 3, pre: X, cls: `${X}golf` })), "De sterren vullen één voor één van links naar rechts (60 ms verschil); alleen `fill` en `stroke`, ook met het toetsenbord."),
  variant("Opspringende ster met ring", jv(groep("Hoe ging de sessie?", { waarde: 4, pre: X, cls: `${X}pop` })), "De gekozen ster veert licht op en een dunne ring dijt uit en verdwijnt; geen blijvende beweging."),
  variant(
    "Gemiddelde met aantal",
    `<div class="${X}vol ${X}kaart"><div class="${X}groot"><span class="${X}getal" data-im-tel="${Math.floor(gemiddeldTien / 10)}.${gemiddeldTien % 10}" data-im-prefix="" data-im-decimalen="1" aria-hidden="true">${gemiddeldTekst}</span><div>${lezen(gemiddeldTien, 22)}<p class="${X}regel"><b>${gemiddeldTekst} van 5</b> · <b>${aantalTotaal} waarderingen</b></p></div></div><p class="${X}leeg"><span aria-hidden="true">${lezen(0, 16)}</span><span>Zonder waarderingen: <b>Nog geen waarderingen</b></span></p></div>`,
    "Alleen lezen: het gemiddelde telt een keer op en staat altijd met het aantal (*4,4 van 5 · 23 waarderingen*); zonder waarderingen staat er *Nog geen waarderingen*. Regel uit PLUGINPLATFORM-FO §8.1: \"Gemiddelde: HALF_UP in tienden met gehele getallen; altijd met het aantal; geen verdeling per ster; geen minimum\" (PG §9.7). Daarom geen balken per ster en geen drempel.",
  ),
  variant(
    "Woord bij de score",
    jv(groep("Hoe ging de sessie?", { waarde: 4, pre: X, achter: `<span class="${X}woord" data-bo-woord>Goed</span>` })),
    "Een korte tekst (*Onvoldoende* tot *Uitstekend*) schuift in naast het getal; de zin *4 van 5 sterren* blijft staan.",
  ),
  variant(
    "Toelichting klapt open",
    `<div class="${X}vol ${X}vak">${groep("Hoe ging de sessie?", { waarde: 3, pre: X })}<div class="${X}uitklap"><div>${veld(`${X}toel-1`)}</div></div></div>`,
    "Pas na een keuze klapt de toelichting open (hoogte via een rasterrij); gesloten is zij niet te focussen.",
  ),
  variant(
    "Strijken met de vinger",
    `<div class="${X}vol ${X}strijk" data-bo-strijk>${groep("Hoe ging de sessie?", { waarde: 2, pre: X, na: `<span class="${X}bel" aria-hidden="true" data-bo-bel>2</span>` })}</div>`,
    "Schuif met vinger of muis over de sterren; een kleine bel boven de ster toont de waarde. Tikken en pijltoetsen werken gewoon.",
  ),
  variant("Verloopvulling met lichtstreep", `<div class="${X}vol ${X}glans">${verloop(`${X}verloop`)}${groep("Hoe ging de sessie?", { waarde: 5, pre: X })}</div>`, "Gekozen sterren hebben een zachte blauwe vulling; bij vijf sterren loopt één keer een lichtstreep over de rij."),
  variant(
    "Versturen en vergrendelen",
    `<div class="${X}vol ${X}stroom" data-bo-flow data-fase="kiezen">${groep("Hoe ging de sessie?", { waarde: 4, pre: X })}<div class="${N}acties"><button type="button" class="btn btn-primary" data-bo-stuur>Beoordeling versturen</button></div><p class="${X}klaar" tabindex="-1" role="status" hidden><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span></span></p></div>`,
    "Pas na een klik van de gebruiker wordt de beoordeling vastgelegd en vergrendeld; *Opnieuw afspelen* zet de demo terug.",
  ),
];
