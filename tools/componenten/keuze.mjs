// Keuzehulp van de catalogus: leest immersief/keuze.json (docs/IMMERSIEF-BEELDTAAL.md) en zet op elke variant
// een etiket (familie, rol, sterkte) en bij de gekozen varianten *Standaard* of *Accent*. Zonder keuze.json doet
// deze module niets: de catalogus is dan gelijk aan de catalogus zonder keuzehulp.
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const hier = dirname(fileURLToPath(import.meta.url));
export const KEUZE_PAD = resolve(hier, "immersief", "keuze.json");
const LEEG = { families: [], budget: [], kiezen: [], componenten: {} };

export function leesKeuze(pad = process.env.CATALOGUS_KEUZE ?? KEUZE_PAD) {
  if (!existsSync(pad)) return LEEG;
  const ruw = JSON.parse(readFileSync(pad, "utf8"));
  return { ...LEEG, ...ruw };
}

const ENTITEITEN = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };
/** Zelfde afleiding als `titelVan` in genereer-handleiding.mjs: de platte tekst van de figcaption. */
export function titelVan(html) {
  const m = /<figcaption>([\s\S]*?)<\/figcaption>/.exec(html);
  if (!m) return null;
  return m[1]
    .replace(/<[^>]*>/g, "")
    .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (e) => ENTITEITEN[e])
    .replace(/\s+/g, " ")
    .trim();
}

const esc = (waarde) =>
  String(waarde ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const tekst = (waarde) => esc(waarde).replace(/`([^`]+)`/g, "<code>$1</code>");

const STERKTE = { geen: "geen beweging", subtiel: "subtiele beweging", duidelijk: "duidelijke beweging" };
const SOORT = { standaard: "Standaard", accent: "Accent" };

/** `standaard`, `accent` of null voor deze variant van dit component. */
export function soortVan(keuze, id, titel) {
  const k = keuze.componenten?.[id];
  if (!k || titel === null) return null;
  return titel === k.standaard ? "standaard" : titel === k.accent ? "accent" : null;
}

/** Vaste variantcode: `<component-id>·<n>` (n vanaf 1) of, voor een variant met diepte, `<component-id>·D<n>`. */
export function variantCode(id, index, metDiepte = false) {
  return `${id}·${metDiepte ? "D" : ""}${index + 1}`;
}

/** Zet het etiket onder de titel van de variant en `data-keuze` op de figuur. Met `code` krijgt de variant de knop *Code kopiëren*. */
export function markeer(keuze, id, html, code = null) {
  const k = keuze.componenten?.[id];
  const titel = titelVan(html);
  const soort = k ? soortVan(keuze, id, titel) : null;
  const v = k?.varianten?.[titel];
  const familie = v ? (keuze.families.find((f) => f.id === v.familie)?.titel ?? v.familie) : null;
  const delen = [familie, v?.rol, v ? STERKTE[v.sterkte] : null].filter(Boolean);
  if (!soort && delen.length === 0 && !code) return html;
  // `let_op`: een variant die tegen een vastgelegde regel ingaat; hij blijft als verkenning staan, maar wordt niet overgenomen.
  const letOp = v?.let_op ? `<span class="im-keuze-letop">Niet overnemen: ${tekst(v.let_op)}.</span>` : "";
  const codeKnop = code
    ? `<span class="im-code"><code>${esc(code)}</code><button type="button" class="im-code-knop" data-code="${esc(code)}" data-titel="${esc(titel ?? "")}" aria-label="Code ${esc(code)} kopiëren">Code kopiëren</button></span>`
    : "";
  const etiket = `<p class="im-keuze">${soort ? `<strong>${SOORT[soort]}</strong>` : ""}${esc(delen.join(" · "))}${letOp}${codeKnop}</p>`;
  const metEtiket = html.replace("</figcaption>", () => `</figcaption>${etiket}`);
  return soort ? metEtiket.replace(/^<figure class="([^"]*)"/, (_, klasse) => `<figure class="${klasse}" data-keuze="${soort}"`) : metEtiket;
}

/** Eén regel boven de varianten van een component: wat is gekozen en waarom. */
export function keuzeRegel(keuze, id) {
  const k = keuze.componenten?.[id];
  if (!k?.standaard) return "";
  return `<p class="im-keuze-regel"><strong>Keuze (voorstel):</strong> standaard <em>${esc(k.standaard)}</em>${k.accent ? `, accent <em>${esc(k.accent)}</em>` : ", geen accent"}.${k.reden ? ` ${tekst(k.reden)}` : ""}${k.gelijktrekken ? ` <span class="im-keuze-open">Nog gelijk te trekken: ${tekst(k.gelijktrekken)}</span>` : ""}</p>`;
}

/** Het blok bovenaan de catalogus: kiezen in drie stappen, het bewegingsbudget en de families. */
export function keuzeBlok(keuze) {
  const ids = Object.keys(keuze.componenten ?? {});
  if (ids.length === 0) return "";
  const telling = new Map();
  let accenten = 0;
  for (const id of ids) {
    const k = keuze.componenten[id];
    const familie = k.varianten?.[k.standaard]?.familie;
    if (familie) telling.set(familie, (telling.get(familie) ?? 0) + 1);
    if (k.accent) accenten += 1;
  }
  const lijst = (punten) => `<ol>${punten.map((p) => `<li>${tekst(p)}</li>`).join("")}</ol>`;
  const rijen = keuze.families
    .map((f) => `<tr><td><strong>${esc(f.titel)}</strong></td><td>${tekst(f.regel)}</td><td class="amount">${telling.get(f.id) ?? 0}</td></tr>`)
    .join("");
  return `
<section class="keuzehulp" id="keuzehulp">
  <p class="kicker">Keuzehulp · voorstel</p>
  <h2>Welke variant gebruikt u waar</h2>
  <p>U hoeft niet per component uit acht varianten te kiezen. Gelijke componenten volgen dezelfde <em>familieregel</em>; daaruit volgt per component één variant die de <strong>Standaard</strong> is en hoogstens één <strong>Accent</strong> voor een bijzondere plek of een bijzonder moment. De overige varianten blijven staan als verkenning. Van de ${ids.length} componenten hebben er ${accenten} een accent. De onderbouwing en de beslispunten staan in <a href="IMMERSIEF-BEELDTAAL.md">docs/IMMERSIEF-BEELDTAAL.md</a>; met <em>Alleen de keuze</em> in de zijbalk ziet u alleen de gekozen varianten.</p>
  ${keuze.kiezen.length ? `<h3>Kiezen in drie stappen</h3>${lijst(keuze.kiezen)}` : ""}
  ${keuze.budget.length ? `<details class="keuzehulp-meer"><summary>Het bewegingsbudget per scherm (${keuze.budget.length} regels)</summary>${lijst(keuze.budget)}</details>` : ""}
  ${rijen ? `<details class="keuzehulp-meer"><summary>De ${keuze.families.length} families en hun regel</summary><div class="keuzehulp-tabel"><table class="props"><thead><tr><th>Familie</th><th>Regel</th><th class="amount">Standaard bij</th></tr></thead><tbody>${rijen}</tbody></table></div></details>` : ""}
</section>`;
}

const CODE_CSS = `.im-code { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 6px; }
.im-code code { padding: 2px 6px; border-radius: 4px; background: var(--surface-low); color: var(--on-surface); font-size: .78rem; }
.im-code-knop { min-width: 44px; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .78rem; font-weight: 600; cursor: pointer; }
.im-code-knop:hover { background: var(--surface-low); }
.im-code-knop:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
.codemelding { position: fixed; left: 50%; bottom: 16px; z-index: 50; max-width: calc(100vw - 32px); transform: translateX(-50%); padding: 10px 16px; border-radius: 8px; background: var(--on-surface); color: var(--surface-lowest); font-size: .86rem; overflow-wrap: anywhere; }
.codemelding:empty { display: none; }
@media print { .im-code-knop, .codemelding { display: none; } }`;

// Eén listener voor het hele document (event delegation), ook voor luie secties die later ontstaan.
const CODE_JS = `(() => {
  const melding = document.getElementById("codemelding");
  let timer = 0;
  const toon = (tekst) => {
    if (!melding) return;
    melding.textContent = tekst;
    clearTimeout(timer);
    timer = setTimeout(() => { melding.textContent = ""; }, 3000);
  };
  // Terugval zonder klembord-API: de tekst selecteren in een tijdelijk veld en kopiëren.
  const terugval = (tekst) => {
    const veld = document.createElement("textarea");
    veld.value = tekst; veld.setAttribute("readonly", ""); veld.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(veld); veld.select();
    let gelukt = false;
    try { gelukt = document.execCommand("copy"); } catch (e) { gelukt = false; }
    veld.remove();
    return gelukt;
  };
  document.addEventListener("click", (e) => {
    const knop = e.target instanceof Element ? e.target.closest(".im-code-knop") : null;
    if (!knop) return;
    const tekst = "Gebruik variant " + knop.dataset.code + " (" + knop.dataset.titel + ") op scherm: ";
    const klaar = () => toon("Gekopieerd: " + knop.dataset.code + ". Plak het in de chat en typ erachter het scherm.");
    const mislukt = () => toon(terugval(tekst) ? "Gekopieerd: " + knop.dataset.code + "." : "Kopiëren is niet gelukt. Typ de code " + knop.dataset.code + " over.");
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(tekst).then(klaar, mislukt); else mislukt();
  });
})();`;

/** De schakelaar in de zijbalk; zonder script blijft hij verborgen en staan alle varianten in beeld. */
export function keuzeSchakelaar(keuze) {
  const heeftKeuze = Object.keys(keuze.componenten ?? {}).length > 0;
  const codeHtml = `<div id="codemelding" class="codemelding" role="status" aria-live="polite"></div>`;
  if (!heeftKeuze) return { html: codeHtml, css: CODE_CSS, js: CODE_JS };
  const html = codeHtml + `<fieldset class="keuzefilter" id="keuzefilter" hidden><legend>Varianten tonen</legend><label><input type="radio" name="keuzefilter" value="alle" checked> Alle varianten</label><label><input type="radio" name="keuzefilter" value="keuze"> Alleen de keuze</label></fieldset>`;
  const css = `.keuzefilter { margin: 0 0 14px; padding: 4px 8px 6px; border: 1px solid var(--outline-variant); border-radius: 6px; font-size: .82rem; }
.keuzefilter legend { padding: 0 4px; font-weight: 600; }
.keuzefilter label { display: flex; align-items: center; gap: 8px; min-height: 44px; cursor: pointer; }
.keuzefilter input { width: 18px; height: 18px; }
.keuzehulp { max-width: 900px; padding: 0 0 28px; }
.keuzehulp h2 { font-size: 1.5rem; margin: 0 0 6px; }
.keuzehulp h3 { font-size: 1rem; margin: 18px 0 6px; }
.keuzehulp ol { margin: 0; padding-left: 22px; }
.keuzehulp li { margin: 4px 0; }
.keuzehulp-meer { margin-top: 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.keuzehulp-meer summary { min-height: 44px; padding: 0 12px; line-height: 44px; font-weight: 600; cursor: pointer; }
.keuzehulp-meer > ol, .keuzehulp-tabel { margin: 0 12px 12px; }
.keuzehulp-meer > ol { padding-left: 22px; }
.keuzehulp-tabel { overflow-x: auto; }
.keuzehulp-tabel th:first-child { width: 24%; }
.keuzehulp-tabel th:last-child, .keuzehulp-tabel td:last-child { width: 1%; white-space: nowrap; text-align: right; }
.im-keuze { margin: -6px 0 10px; font-size: .74rem; line-height: 1.5; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.im-keuze strong { display: inline-block; margin-right: 8px; padding: 0 8px; border-radius: 999px; background: var(--primary); color: var(--on-primary); font-weight: 700; }
.im-state[data-keuze="accent"] .im-keuze strong { background: transparent; color: var(--primary); box-shadow: inset 0 0 0 1px var(--primary); }
.im-keuze-letop { display: block; margin-top: 2px; color: var(--error); }
.im-state[data-keuze] { border-color: var(--primary); }
.im-state[data-keuze="standaard"] { border-top-width: 3px; padding-top: 14px; }
.im-keuze-regel { margin: 0 0 12px; padding: 10px 12px; border-left: 3px solid var(--primary); border-radius: 0 6px 6px 0; background: var(--surface-low); font-size: .86rem; }
.im-keuze-open { display: block; margin-top: 4px; color: var(--on-surface-variant); }
html[data-toon="keuze"] .im-blok:has([data-keuze]) .im-state:not([data-keuze]) { display: none; }
html[data-toon="keuze"] .im-blok:has([data-keuze]) .im-diepte-deel:not(:has([data-keuze])) { display: none; }
@media print { .keuzefilter { display: none; } }
${CODE_CSS}`;
  const js = `(() => {
  const filter = document.getElementById("keuzefilter");
  if (!filter) return;
  const html = document.documentElement;
  // Altijd met alle varianten openen: een door de browser hersteld formulier telt niet.
  filter.querySelector('input[value="alle"]').checked = true;
  html.removeAttribute("data-toon");
  filter.addEventListener("change", (e) => {
    // De sectie die nu bovenaan staat, blijft na het in- of uitklappen bovenaan.
    const boven = [...document.querySelectorAll("section.component")].find((s) => s.getBoundingClientRect().bottom > 80);
    if (e.target.value === "keuze") html.setAttribute("data-toon", "keuze"); else html.removeAttribute("data-toon");
    if (boven && window.scrollY > 200) boven.scrollIntoView({ block: "start" });
  });
  filter.hidden = false;
})();
${CODE_JS}`;
  return { html, css, js };
}
