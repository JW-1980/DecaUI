// Genereert docs/componenten.html: één statische catalogus van alle publieke UI-componenten,
// met per component de props, vijf toestanden en een korte verbeteranalyse. Opent licht; de themakiezer toont de andere thema's.
// Gebruik: node tools/componenten/genereer-catalogus.mjs
// Thema's: de kleuren komen uit packages/ui/src/tokens.css en de vaste kleuren van de immersieve varianten worden
// bij het genereren naar tokens vertaald (tools/componenten/thema-voorbeeld.mjs, docs/THEMA-IMMERSIEF-FO.md §3.3).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readdirSync } from "node:fs";
import { basisCss, basisJs, rimpelCss } from "./immersief/runtime.mjs";
import { leesThemaNamen, leesThemas, lichtOntwerpCss, themaCss, themakiezer, vertaalKleuren } from "./thema-voorbeeld.mjs";
import { keuzeBlok, keuzeRegel, keuzeSchakelaar, leesKeuze, markeer, variantCode } from "./keuze.mjs";

const hier = dirname(fileURLToPath(import.meta.url));

// Voorbeeldmodus: `--uit <pad>` schrijft naar een ander bestand dan docs/componenten.html (nooit in docs/), met
// `--alleen <id>` één component (voor een schermafbeelding), zonder `--alleen` de hele catalogus. In de
// voorbeeldmodus wordt een module die niet laadt overgeslagen met een waarschuwing; zonder `--uit` is dat fataal.
const argument = (naam) => {
  const i = process.argv.indexOf(naam);
  if (i < 0) return undefined;
  const waarde = process.argv[i + 1];
  if (!waarde || waarde.startsWith("--")) {
    console.error(`${naam} vraagt een waarde.`);
    process.exit(2);
  }
  return waarde;
};
const BEKENDE_VLAGGEN = new Set(["--alleen", "--uit", "--tel", "--controleer"]);
const onbekend = process.argv.slice(2).filter((a) => a.startsWith("-") && !BEKENDE_VLAGGEN.has(a));
if (onbekend.length > 0) {
  console.error(`Onbekende vlag: ${onbekend.join(", ")}. Bekend: ${[...BEKENDE_VLAGGEN].join(", ")}.`);
  process.exit(2);
}
const alleen = argument("--alleen");
const uitPad = argument("--uit");
if (alleen && !uitPad) {
  console.error("--alleen <id> vraagt --uit <pad>, zodat docs/componenten.html niet wordt overschreven.");
  process.exit(2);
}
const docsMap = resolve(hier, "..", "..", "docs");
if (uitPad && !relative(docsMap, resolve(uitPad)).startsWith("..") && !isAbsolute(relative(docsMap, resolve(uitPad)))) {
  console.error(`--uit schrijft nooit in docs/ (${resolve(uitPad)}); de catalogus in docs/ bouwt u zonder --uit.`);
  process.exit(2);
}

async function laad(relatief) {
  try {
    return await import(new URL(relatief, import.meta.url).href);
  } catch (fout) {
    if (!uitPad) throw fout;
    console.warn(`Overgeslagen (laadt niet): ${relatief}: ${fout.message}`);
    return {};
  }
}
const mapModules = async (map) => {
  let namen = [];
  try {
    namen = readdirSync(resolve(hier, "immersief", map)).filter((n) => n.endsWith(".mjs")).sort();
  } catch {
    return [];
  }
  const uit = [];
  for (const naam of namen) {
    const id = naam.slice(0, -4);
    if (alleen && id !== alleen) continue;
    uit.push({ id, module: await laad(`./immersief/${map}/${naam}`) });
  }
  return uit;
};

// Oorspronkelijke varianten per deelbestand (object id -> lijst), aanvullingen per component in
// immersief/extra/<id>.mjs (lijst) en kandidaat-componenten in immersief/nieuw/<id>.mjs (sectie + lijst).
const delen = [];
for (const naam of ["deel-a", "deel-b", "deel-c", "nieuw"]) delen.push(await laad(`./immersief/${naam}.mjs`));
const extra = await mapModules("extra");
const kandidaten = await mapModules("nieuw");
// Varianten met diepte (hoogstens twee per component) in immersief/diepte/<id>.mjs.
const diepteModules = await mapModules("diepte");
const nieuweSecties = [...(delen[3].nieuweSecties ?? []), ...kandidaten.filter((k) => k.module.sectie).map((k) => ({ ...k.module.sectie, id: k.id }))];

const immersief = {};
const voegToe = (id, lijst) => {
  if (Array.isArray(lijst) && lijst.length > 0) (immersief[id] ??= []).push(...lijst);
};
for (const d of delen) for (const [id, lijst] of Object.entries(d.varianten ?? {})) voegToe(id, lijst);
for (const { id, module } of [...extra, ...kandidaten]) voegToe(id, module.varianten);
const diepteVarianten = {};
for (const { id, module } of diepteModules) if (Array.isArray(module.varianten) && module.varianten.length > 0) diepteVarianten[id] = module.varianten;
// Keuzehulp (voorstel): welke variant de standaard is en welke het accent, uit immersief/keuze.json.
const keuze = leesKeuze();
const schakelaar = keuzeSchakelaar(keuze);
const modules = [...delen, ...extra.map((e) => e.module), ...kandidaten.map((k) => k.module), ...diepteModules.map((d) => d.module)];
// Luie secties (prestatie, bevinding EIND-17): een kandidaat uit immersief/nieuw/<id>.mjs waarvan alle varianten en
// scripts uit modules voor alleen dat id komen. Zijn inhoud staat in een <template> en zijn scripts draaien pas als
// de sectie in beeld komt. Secties met varianten uit deel-a/b/c of nieuw.mjs blijven direct in de pagina, omdat die
// scripts meerdere secties tegelijk bedienen.
const gedeeldeIds = new Set(delen.flatMap((d) => [...Object.keys(d.varianten ?? {}), ...(d.nieuweSecties ?? []).map((x) => x.id)]));
// In de voorbeeldmodus (--alleen) is er één sectie; die staat direct in de pagina.
const luieIds = alleen ? new Set() : new Set(kandidaten.filter((k) => k.module.sectie && !gedeeldeIds.has(k.id)).map((k) => k.id));
const moduleVoorId = [
  ...delen.map((m) => ({ id: null, m })),
  ...[...extra, ...kandidaten, ...diepteModules].map(({ id, module }) => ({ id, m: module })),
];
// Themalaag: tokens uit tokens.css, de vaste kleuren van de varianten vertaald naar tokens (de bronnen blijven gelijk).
const tokensCss = readFileSync(resolve(hier, "..", "..", "packages", "ui", "src", "tokens.css"), "utf8");
const kleurvertaling = vertaalKleuren([basisCss, rimpelCss, ...modules.map((d) => d.css ?? "")].join("\n"), tokensCss);
const immersiefCss = `/* immersief:begin */\n${kleurvertaling.css}\n/* immersief:eind */`;
const kiezer = themakiezer(
  leesThemaNamen(readFileSync(resolve(hier, "..", "..", "packages", "weergave", "src", "index.ts"), "utf8")),
  leesThemas(tokensCss).themas.map((t) => t.id),
);
// Schuifhint van de staat Flyout "Lang, met schuifhint": zoals GroepFlyout staat het verloop er alleen zolang onder de
// lijst nog items zijn (FLYOUT-CATALOGUS-1, ontwerpreview ronde 2, N5).
const flyoutSchuifhintJs = `(() => {
  const werkBij = (lijst) => {
    const hint = lijst.parentElement && lijst.parentElement.querySelector(".flyout-schuifhint");
    if (hint) hint.hidden = !(lijst.scrollHeight > lijst.clientHeight + 2 && lijst.scrollTop + lijst.clientHeight < lijst.scrollHeight - 2);
  };
  document.addEventListener("scroll", (e) => { if (e.target instanceof Element && e.target.matches("[data-flyout-schuiflijst]")) werkBij(e.target); }, true);
  const alles = () => document.querySelectorAll("[data-flyout-schuiflijst]").forEach(werkBij);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", alles); else alles();
})();`;
// Elke module krijgt een eigen <script>: een fout in de ene module zet de andere niet stil.
const immersiefScripts = [
  ...[kiezer.js, schakelaar.js, basisJs, flyoutSchuifhintJs].map((js) => ({ id: null, js })),
  ...moduleVoorId.map(({ id, m }) => ({ id, js: m.js ?? "" })),
]
  .filter(({ js }) => js.trim() !== "")
  .map(({ id, js }) => (id && luieIds.has(id) ? `<script type="text/plain" data-lui-voor="${id}">${js}</script>` : `<script>${js}</script>`))
  .join("\n");

const doel = resolve(hier, "..", "..", "docs", "componenten.html");

const esc = (waarde) =>
  String(waarde ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

/** Escaping plus `code`-markering voor tekst tussen backticks. */
const tekst = (waarde) =>
  esc(waarde)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/(^|[\s(>])\*([^*<>\n]{1,80})\*(?=[\s.,;:)<]|$)/g, "$1<em>$2</em>");

const staat = (titel, html, noot = "") =>
  `<figure class="state"><figcaption>${esc(titel)}</figcaption>${html}${noot ? `<p class="note">${tekst(noot)}</p>` : ""}</figure>`;

const propsTabel = (props) =>
  props.length === 0
    ? `<p class="note">Geen eigen props; alle native HTML-attributen worden doorgegeven.</p>`
    : `<table class="props"><thead><tr><th>Prop / attribuut</th><th>Type</th><th>Betekenis</th></tr></thead><tbody>${props
        .map(([naam, type, uitleg]) => `<tr><td><code>${esc(naam)}</code></td><td><code>${esc(type)}</code></td><td>${tekst(uitleg)}</td></tr>`)
        .join("")}</tbody></table>`;

const verbeter = (punten) =>
  `<div class="improve"><strong>Toegevoegd of verfijnd (23-11-2026)</strong><p class="note">Deze punten zijn gebouwd in <code>packages/ui</code> en met tests bewezen; de catalogus toont hierboven de vijf oorspronkelijke toestanden.</p><ul>${punten.map((p) => `<li>${tekst(p)}</li>`).join("")}</ul></div>`;

const voorstel = (punten) =>
  `<div class="improve"><strong>Waarom standaardiseren</strong><p class="note">Dit component bestaat nog niet in <code>packages/ui</code>; de toestanden hierboven zijn een ontwerpvoorstel (status ONTWERP).</p><ul>${punten.map((p) => `<li>${tekst(p)}</li>`).join("")}</ul></div>`;

// Bestaand component dat later een sectie kreeg: de punten zijn voorstellen, geen gebouwde uitbreidingen.
const verbeterkansen = (punten, bronbestand) =>
  `<div class="improve"><strong>Mogelijke verbeteringen (voorstel)</strong><p class="note">Dit component bestaat in <code>${esc(bronbestand)}</code>; de toestanden hierboven tonen wat het nu kan. De punten hieronder zijn voorstellen en nog niet gebouwd.</p><ul>${punten.map((p) => `<li>${tekst(p)}</li>`).join("")}</ul></div>`;

// Een bouwsel dat nu alleen in de app staat (bronbestand buiten packages/ui) is een kandidaat voor packages/ui:
// de toestanden tonen wat het nu doet, de punten zijn voorstellen.
const inAppVoorstel = (punten, bronbestand) =>
  `<div class="improve"><strong>Waarom standaardiseren</strong><p class="note">Dit bouwsel bestaat nu in <code>${esc(bronbestand)}</code>, maar nog niet in <code>packages/ui</code>; de toestanden hierboven tonen wat het nu doet. De punten hieronder zijn voorstellen (status ONTWERP).</p><ul>${punten.map((p) => `<li>${tekst(p)}</li>`).join("")}</ul></div>`;

const sectie = ({ id, titel, doel: beschrijving, props = [], staten, verbeterpunten = [], kandidaat = false, bronbestand = null }) => {
  const inApp = !kandidaat && Boolean(bronbestand) && !bronbestand.startsWith("packages/ui/");
  const inhoud = `
  <h3>Props en attributen</h3>
  ${propsTabel(props)}
  <h3>Vijf toestanden</h3>
  <div class="states">${staten.join("")}</div>
  ${kandidaat ? voorstel(verbeterpunten) : inApp ? inAppVoorstel(verbeterpunten, bronbestand) : bronbestand ? verbeterkansen(verbeterpunten, bronbestand) : verbeter(verbeterpunten)}
  ${immersiefBlok(id)}`;
  const lui = luieIds.has(id);
  // Geschatte hoogte van een luie sectie, zodat de schuifbalk niet springt: rijen van drie figuren.
  const figuren = staten.length + (immersief[id]?.length ?? 0) + (diepteVarianten[id]?.length ?? 0);
  const hoogte = 700 + Math.ceil(figuren / 3) * 430;
  return `
<section class="component" id="${esc(id)}"${lui ? ` data-lui style="--lui-h: ${hoogte}px"` : ""}>
  <header class="component-head">
    <p class="kicker">${kandidaat ? "Kandidaat-component · nog niet in packages/ui" : inApp ? "Kandidaat-component · bestaat in de app, nog niet in packages/ui" : "Component"}</p>
    <h2>${tekst(titel)}</h2>
    <p>${tekst(beschrijving)}</p>
  </header>${lui ? `\n  <p class="im-lui-plek">De toestanden en varianten worden geladen zodra deze sectie in beeld komt (daarvoor is JavaScript nodig).</p>\n  <template data-lui>${inhoud}\n  </template>` : inhoud}
</section>`;
};

function immersiefBlok(id) {
  const lijst = immersief[id];
  if (!lijst || lijst.length === 0) return "";
  const metDiepte = diepteVarianten[id] ?? [];
  const diepteBlok = metDiepte.length
    ? `<div class="im-diepte-deel"><h4 class="im-diepte-kop">Met diepte (${metDiepte.length})</h4><p class="note">Lagen, schaduw en hoogte maken zichtbaar wat boven wat ligt; de inhoud en de bediening zijn dezelfde als hierboven.</p><div class="im-grid im-diepte-blok">${metDiepte.map((v, i) => markeer(keuze, id, v, variantCode(id, i, true))).join("")}</div></div>`
    : "";
  return `<div class="im-blok"><h3>Immersieve varianten (${lijst.length})</h3><p class="note">Ontwerpverkenning voor een rijkere beleving; nog geen onderdeel van <code>packages/ui</code>. Geaccepteerd als ontwerp zonder Stitch (besluit STITCH-CATALOGUS-1); kies de standaard volgens de keuzehulp. Beweging stopt buiten beeld en bij <code>prefers-reduced-motion</code>.</p>${keuzeRegel(keuze, id)}<div class="im-grid">${lijst.map((v, i) => markeer(keuze, id, v, variantCode(id, i))).join("")}</div>${diepteBlok}</div>`;
}

const knop = (variant, tekst, extra = "") => `<button class="btn btn-${variant}" ${extra}>${tekst}</button>`;

const BADGE_ICOON = { succes: "✓", aandacht: "⚠", kritiek: "✕", info: "i", neutraal: "•" };
const badge = (toon, tekst) =>
  `<span class="badge badge-${toon}"><span aria-hidden="true">${BADGE_ICOON[toon] ?? "•"}</span>${tekst}</span>`;

const alert = (toon, titel, tekst = "") =>
  `<div class="alert alert-${toon}" role="${toon === "kritiek" || toon === "aandacht" ? "alert" : "status"}"><strong>${titel}</strong>${tekst ? `<p>${tekst}</p>` : ""}</div>`;

let veldTeller = 0;
const veld = (label, inhoud, hulp = "", fout = "") => {
  const id = `veld-${++veldTeller}`;
  const metId = inhoud.replace(/<(input|select) class="(input(?: [^"]*)?)"/, `<$1 class="$2" id="${id}"`);
  return `<div class="field"><label class="label" for="${id}">${label}</label>${metId}${hulp && !fout ? `<p class="hint">${hulp}</p>` : ""}${fout ? `<p class="error" role="alert">${fout}</p>` : ""}</div>`;
};

const invoer = (waarde = "", extra = "") => `<input class="input" value="${waarde}" ${extra}>`;

const tabelRij = (cellen, attr = "") => `<tr ${attr}>${cellen.map((c, i) => `<td class="${i === cellen.length - 1 ? "amount" : ""}">${c}</td>`).join("")}</tr>`;

const taken = [
  ["Btw-aangifte controleren", "De aangifte is nog niet verzonden.", "aandacht", "Open", false],
  ["Grootboek bijwerken", "De mutaties van deze maand zijn verwerkt.", "succes", "Klaar", true],
  ["Jaarrekening opstellen", "Wacht op de accountant.", "info", "Bezig", false],
];

const takenlijst = (rijen, readonly = false) =>
  `<ul class="tasks">${rijen
    .map(
      ([titel, tekst, toon, status, klaar]) => `<li class="task">
      <div><div class="task-head">${
        readonly
          ? `<span class="task-title">${titel}</span>`
          : `<label class="task-check"><input type="checkbox" ${klaar ? "checked" : ""}><span class="task-title">${titel}</span></label>`
      }${badge(toon, status)}</div>
      <p class="task-desc">${tekst}</p></div></li>`,
    )
    .join("")}</ul>`;

const revisie = (versie, datum, wie, wijzigingen, reden = "", open = false) => `<li class="rev">
  <div class="rev-head"><strong>Versie ${versie}</strong><span>${datum}</span><span>Door ${wie}</span><span class="rev-count">${wijzigingen}</span></div>
  ${reden ? `<p class="note">Reden: ${reden}</p>` : ""}
  <details ${open ? "open" : ""}><summary>Gewijzigde velden tonen</summary><dl class="diff"><div><dt>Naam:</dt><dd><span class="sr-only">Oude waarde</span><span class="old">Oude naam</span> → <span class="sr-only">Nieuwe waarde</span><span class="new">Nieuwe naam</span></dd></div></dl></details>
  <button class="btn btn-text">Deze versie herstellen</button>
</li>`;

const stapper = (stappen, huidig, variant = "") => {
  const interactief = variant !== "readonly";
  return `<ol class="stepper ${variant}" aria-label="Stappen">${stappen
    .map((s, i) => {
      const n = i + 1;
      const klaar = n < huidig;
      const inhoud = `<span class="num" aria-hidden="true">${klaar ? "✓" : n}</span><span>${s}${n === huidig ? ' <span class="sr-only">(huidige stap)</span>' : klaar ? ' <span class="sr-only">(afgerond)</span>' : ""}</span>`;
      return `<li class="step ${n === huidig ? "active" : ""} ${klaar ? "done" : ""}" ${n === huidig ? 'aria-current="step"' : ""}>${interactief ? `<button class="step-knop" type="button">${inhoud}</button>` : inhoud}</li>`;
    })
    .join("")}</ol>`;
};

const paginering = (pagina, aantal, extra = "") => `<nav class="pager" aria-label="Paginering voorbeeld">
  <button class="btn btn-secondary" ${pagina <= 1 ? "disabled" : ""}>Vorige</button>
  <span aria-live="polite">Pagina ${pagina} van ${aantal}</span>
  <button class="btn btn-secondary" ${pagina >= aantal ? "disabled" : ""}>Volgende</button>${extra}
</nav>`;

const dialoog = (titel, body, voet = "", groot = false) => `<div class="dialog ${groot ? "dialog-groot" : ""}" role="dialog" aria-modal="true" aria-label="${esc(titel)}">
  <div class="dialog-head"><h4>${titel}</h4><button class="icon-btn" aria-label="Sluiten">×</button></div>
  <div class="dialog-body">${body}</div>${voet ? `<div class="dialog-foot">${voet}</div>` : ""}
</div>`;

const grafiekBalken = (waarden) => `<div class="chart bars" role="img" aria-label="Omzet per maand: ${waarden.map((w, i) => `${["januari", "februari", "maart", "april", "mei", "juni"][i]} ${w}`).join(", ")}">${waarden
  .map((w, i) => `<div class="bar"><span style="height:${w}%"></span><small>${["jan", "feb", "mrt", "apr", "mei", "jun"][i]}</small></div>`)
  .join("")}</div>`;

const lijn = `<svg class="chart line" viewBox="0 0 320 140" role="img" aria-label="Omzet per maand: januari 40, februari 65, maart 50, april 80, mei 60, juni 90"><polyline points="10,110 60,80 110,95 160,50 210,65 260,30 310,40" fill="none" stroke="var(--primary)" stroke-width="3"/></svg>`;

const voortgang = (percentage, label, toon = "", extra = "") => {
  const waarde = percentage === null ? "" : ` aria-valuenow="${percentage}"`;
  return `<div class="progress ${toon}" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="100"${waarde}${extra}><span${percentage === null ? "" : ` style="width:${percentage}%"`}></span></div>`;
};
const taart = `<div class="pie" role="img" aria-label="Verdeling: omzet 60 procent, kosten 25 procent, resultaat 15 procent"><span style="--p:60"></span><span style="--p:25"></span><span style="--p:15"></span></div>`;

const secties = [];

// 1. Knop
secties.push(
  sectie({
    id: "knop",
    titel: "Knop",
    doel: "Commandoknop met vier varianten, een optioneel decoratief icoon en een minimale hoogte van 44 px. Elke variant heeft hover-, focus- en uitgeschakelde toestanden.",
    props: [
      ["variant", '"primair" | "secundair" | "tekst" | "gevaar"', "Visuele rol; standaard primair."],
      ["icoon", "ReactNode", "Decoratief pictogram vóór de tekst; krijgt aria-hidden."],
      ["breed", "boolean", "Vult de beschikbare breedte."],
      ["type", '"button" | "submit" | "reset"', "Standaard button, zodat een knop in een formulier niet per ongeluk verzendt."],
      ["hulpanker", "string", "Eigen hulpanker (ZES-B10) in `data-hulpanker`; F1 op de knop opent de hulp bij de uitleg van deze knop. De app bouwt het met `knopAnker(route, element)`."],
      ["…rest", "ButtonHTMLAttributes", "disabled, onClick, aria-*, form, title enz. gaan rechtstreeks naar de knop."],
    ],
    staten: [
      staat("Primair", knop("primary", "Opslaan")),
      staat("Secundair", knop("secondary", "Annuleren")),
      staat("Tekst", knop("text", "Meer uitleg")),
      staat("Gevaar", knop("danger", "Verwijderen")),
      staat("Uitgeschakeld met icoon", `<button class="btn btn-primary" disabled><span aria-hidden="true">+</span> Toevoegen</button>`, "De knop blijft zichtbaar; alleen de actie is uit."),
      staat("Uitgeschakeld, alle varianten", `<div style="display:flex;flex-wrap:wrap;gap:8px">${knop("primary", "Opslaan", "disabled")}${knop("secondary", "Annuleren", "disabled")}${knop("text", "Meer uitleg", "disabled")}${knop("danger", "Verwijderen", "disabled")}</div>`, "PASSKEY-COMP-1 (F24 punt 2): elke variant krijgt het uitgeschakelde vlak (`disabled-vlak`), de uitgeschakelde tekst (`on-disabled`, 8,41:1 licht en 8,14:1 donker) en geen rand; geen blauw, geen hover, cursor *niet toegestaan*. De knop draagt `disabled` (ook met `bezig`)."),
      staat("Bezig (standaard Knop)", `<div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-primary" disabled aria-busy="true"><span class="spinner" aria-hidden="true" style="border-color:currentColor;border-top-color:transparent"></span> Opslaan</button><button class="btn btn-secondary" disabled aria-busy="true"><span class="spinner" aria-hidden="true" style="border-color:currentColor;border-top-color:transparent"></span> Inloggen met passkey</button></div>`, "Standaard Knop met `bezig` (zoals `Knop.tsx`): de draaier (Loader2) vervangt het icoon, de knop krijgt `aria-busy=\"true\"` en `disabled` en dus de uitgeschakelde stand; de tekst blijft staan. De draaier staat stil bij `prefers-reduced-motion`."),
      staat("Gevaar naast uitgeschakeld", `<div style="display:flex;flex-wrap:wrap;gap:8px">${knop("danger", "Passkey verwijderen")}${knop("danger", "Passkey verwijderen", "disabled")}</div>`, "PASSKEY-COMP-1 (F24 punt 3, G27): de rand van de gevaarknop is `error` (6,41:1 licht, 10,26:1 donker tegen de kaart; was `status-kritiek-rand`, 1,43 en 2,54)."),
    ],
    verbeterpunten: [
      "Een laadtoestand (`bezig`) die zelf een spinner en `aria-busy` zet, zodat elke pagina dat niet opnieuw hoeft te doen.",
      "Een `volgende`/`vorige`-icoonvariant met vaste plaats, zodat wizardvoeten niet zelf iconen hoeven te kiezen.",
      "Een `kopieer`-variant die het klembordresultaat in de knop zelf toont (zie ook KopieerKnop).",
    ],
  }),
);

// 2. Kaart
secties.push(
  sectie({
    id: "kaart",
    titel: "Kaart",
    doel: "Container met een kop, optioneel icoon en acties. Diepte via een tint, 1px-rand en de rustschaduw van niveau 1; een klikbare kaart tilt bij aanwijzen of focus naar niveau 3 (KAARTSCHADUW-1). Padding is een bewuste keuze, niet iets om met className te overschrijven.",
    props: [
      ["titel", "ReactNode", "Kop van de kaart; zonder titel geen kopregel."],
      ["niveau", "2 | 3", "Kopniveau (h2 of h3)."],
      ["icoon", "ReactNode", "Decoratief icoon links van de titel."],
      ["acties", "ReactNode", "Knoppen of links rechts in de kop."],
      ["as", '"section" | "article" | "div"', "Semantisch element."],
      ["padding", '"standaard" | "compact" | "geen"', "20 px, 16 px of geen inwendige ruimte."],
      ["samenvatting", "ReactNode", "Vaste regel onder de titel, zodat kaarten in een raster gelijk blijven."],
      ["alsLink / href / onClick", "boolean / string / () => void", "Maakt de hele kaart klikbaar met één focusstaat."],
      ["leeg", "ReactNode", "Vaste lege toestand als de kaart geen inhoud heeft."],
      ["accent", '"primair" | "succes" | "aandacht" | "kritiek" | "neutraal" | "geen"', "De 2px accentrand bovenaan; standaard primair."],
      ["accentLabel", "string", "Korte statustekst; verschijnt als chip boven in de kaart en als beschrijving bij de link."],
      ["icoonvlak", "boolean", "Zet het icoon in een getint vierkant; standaard aan."],
    ],
    staten: [
      staat("Standaard", `<section class="card"><div class="card-head"><h4>Openstaand</h4></div><p class="big-amount">€ 12.450,00</p><p class="muted">Debiteuren ouder dan 30 dagen</p></section>`),
      staat("Compact", `<section class="card compact"><div class="card-head"><h4>Omzet</h4></div><p class="big-amount">€ 48.215,40</p></section>`),
      staat("Geen padding, met tabel", `<section class="card flush"><div class="card-head"><h4>Facturen</h4></div><table class="table"><tbody><tr><td>F-2026-001</td><td class="amount">€ 1.210,00</td></tr><tr><td>F-2026-002</td><td class="amount">€ 980,00</td></tr></tbody></table></section>`),
      staat("Met acties", `<section class="card"><div class="card-head"><h4>Relaties</h4><button class="btn btn-secondary">Toevoegen</button></div><p class="muted">24 relaties</p></section>`),
      staat("Met icoon", `<section class="card"><div class="card-head"><h4><span class="icoon" aria-hidden="true">▤</span> Btw-stand</h4></div><p class="big-amount">€ 3.420,00</p><p class="muted">Te betalen dit kwartaal</p></section>`),
    ],
    verbeterpunten: [
      "Een `samenvatting`-slot voor een vaste regel onder de titel (periode, eigenaar of status), zodat kaarten in een raster dezelfde hoogte houden.",
      "Een `alsLink`-variant die de hele kaart klikbaar maakt met één duidelijke focusstaat.",
      "Een vaste `leeg`-toestand, zodat een kaart zonder inhoud nooit als een kale rand verschijnt.",
    ],
  }),
);

// 3. Invoerveld
secties.push(
  sectie({
    id: "invoerveld",
    titel: "Invoerveld",
    doel: "Tekstveld met label, hulptekst, foutmelding en een invoergroep voor een niet-bewerkbaar voor- of achtervoegsel. De fout is gekoppeld via aria-describedby en aria-invalid.",
    props: [
      ["label", "string", "Zichtbaar en programmatisch label."],
      ["labelMeta", "ReactNode", "Korte meta rechts naast het label, bijvoorbeeld Standaard gevuld."],
      ["grootte", '"normaal" | "compact"', "Compact verkleint de tekst en padding, maar houdt 44 px."],
      ["hulptekst", "ReactNode", "Korte uitleg onder het veld. Bij een fout staat zij in de uitleg-popover van de foutmelding (Hulp bij dit veld)."],
      ["hulpBijFout", "boolean", "Houd de hulptekst ook bij een fout onder het veld en in aria-describedby (standaard uit, F27). Alleen voor hulp die iets zegt dat de foutmelding niet zegt."],
      ["fout", "string | null", "Nederlandse foutmelding; zet aria-invalid."],
      ["voorvoegsel", "ReactNode", "Niet-bewerkbaar deel vóór de waarde, bijvoorbeeld €."],
      ["nasuffix", "ReactNode", "Niet-bewerkbaar deel na de waarde, bijvoorbeeld %."],
      ["…rest", "InputHTMLAttributes", "value, onChange, type, inputMode, required, disabled enz."],
    ],
    staten: [
      staat("Normaal", veld("Naam", invoer("Bakkerij De Korf B.V."))),
      staat("Met hulptekst", veld("IBAN", invoer("NL91 ABNA 0417 1643 00"), "Zonder spaties mag ook.")),
      staat("Met fout", veld("E-mailadres", invoer("geen-adres", 'aria-invalid="true"'), "", "Vul een geldig e-mailadres in.")),
      staat("Uitgeschakeld", veld("Administratie", invoer("Bakkerij De Korf B.V.", "disabled"))),
      staat("Invoergroep met €", `<div class="field"><label class="label" for="invoer-bedrag">Bedrag</label><div class="group"><span class="addon" aria-hidden="true">€</span><input class="input" id="invoer-bedrag" aria-label="Bedrag" value="1.234,56"></div></div>`, "Het teken is decoratie en zit nooit in de waarde."),
    ],
    verbeterpunten: [
      "Een `Tekstvak`-variant met meerdere regels en dezelfde label/fout-koppeling.",
      "Een datumvariant met een vaste notatie en een duidelijke fout bij een ongeldige datum.",
      "Een `invoerGrootte`-optie (compact voor tabellen) zonder de 44px-toegankelijkheidsmaat te verliezen.",
    ],
  }),
);

// 4. Keuzelijst
secties.push(
  sectie({
    id: "keuzelijst",
    titel: "Keuzelijst",
    doel: "Native select met label, hulptekst, fout en optionele groepen. Native blijft de standaard: toetsenbord, schermlezer en mobiel werken zonder extra code.",
    props: [
      ["label / hulptekst / fout", "als Invoerveld", "Dezelfde veldkoppeling."],
      ["opties", "{ waarde, label, uitgeschakeld?, groep? }[]", "Opeenvolgende opties met dezelfde groep komen onder één optgroup."],
      ["…rest", "SelectHTMLAttributes", "value, onChange, required, disabled enz."],
    ],
    staten: [
      staat("Normaal", veld("Btw-code", `<select class="input"><option>Hoog 21%</option><option>Laag 9%</option><option>Nul 0%</option></select>`)),
      staat("Met groepen", veld("Rekening", `<select class="input"><optgroup label="Opbrengsten"><option>8000 Omzet</option></optgroup><optgroup label="Kosten"><option>4000 Inkoop</option></optgroup></select>`)),
      staat("Met fout", veld("Relatie", `<select class="input" aria-invalid="true"><option>Kies een relatie</option></select>`, "", "Kies een relatie.")),
      staat("Uitgeschakeld", veld("Vervallen code", `<select class="input" disabled><option>Hoog 21% (vervallen)</option></select>`)),
      staat("Leeg", veld("Soort", `<select class="input"><option></option><option>Klant</option><option>Leverancier</option></select>`)),
    ],
    verbeterpunten: [
      "Een zoekbare variant voor lijsten boven de twaalf opties (`zoekbaar=\"automatisch\"`); bewust expliciet, zodat een bestaand formulier niet stil van vorm verandert.",
      "Een `leegLabel`-prop die een echte lege optie toont zonder een verzonnen waarde.",
      "Een `meervoudig`-variant met chips in plaats van een native multi-select.",
    ],
  }),
);

// 4b. VeldFout
secties.push(
  sectie({
    id: "veldfout",
    titel: "VeldFout",
    doel: "Gedeelde foutweergave voor een invoerveld: de badge, de inline melding met role=alert, het foutpictogram en de uitleg-popover met hover, focus, klik en Escape. Zolang de popover dicht is, staat de tekst niet dubbel in de DOM. De uitlegknop (gecentreerd 24px-pictogram met de focusring erop; klikdoel 40 x 24px, binnen de eigen rij, 0px overlap met het veld en het volgende veld, WCAG 2.2 2.5.8) staat met het pictogram gecentreerd op de eerste foutregel (PASSKEY-COMP-2, F27, F-C3). Invoerveld, Tekstvak en Keuzelijst verbergen hun hulptekst onder het veld zolang er een fout is (`hulpBijFout`, standaard uit), zodat de hulp de foutmelding niet herhaalt; de hulptekst staat dan in de popover onder *Hulp bij dit veld* (F-C1). `Zoekkeuze` los gebruikt houdt `hulptekst` onder het veld (geen `hulpBijFout`); via `Keuzelijst zoekbaar` gaat de hulp bij een fout als `hulpInFout` naar de popover.",
    props: [
      ["id", "string", "Id van het invoerveld; de melding krijgt `${id}-fout`, zodat aria-describedby blijft werken."],
      ["fout", "string", "De Nederlandse foutmelding; verplicht voor VeldFout."],
      ["hulp", "ReactNode", "De hulptekst van het veld die bij een fout niet meer onder het veld staat; staat in de popover onder *Hulp bij dit veld* (F-C1)."],
      ["VeldFoutBadge", "{ fout }", "Badge *Ongeldige invoer* in de labelregel."],

    ],
    staten: [
      staat("Inline met badge", veld("E-mailadres", invoer("geen-adres", 'aria-invalid="true"'), "", "Vul een geldig e-mailadres in.")),
      staat("Alleen de badge", `<div class="field"><div class="labelrow"><label class="label" for="veldfout-badge">E-mailadres</label><span class="badge">Ongeldige invoer</span></div><input class="input" id="veldfout-badge" aria-invalid="true" value="geen-adres"></div>`, "De badge is tekst, geen kleur alleen."),
      staat("Invoergroep met fout", `<div class="field"><label class="label" for="veldfout-groep">Bedrag</label><div class="group error"><span class="addon">€</span><input class="input" id="veldfout-groep" aria-invalid="true" value="12,345"></div><p class="error" role="alert">Gebruik hooguit twee decimalen.</p></div>`, "De rand van de groep is fout; het pictogram staat naast de melding."),
      staat("Keuzelijst met fout", veld("Relatie", `<select class="input" aria-invalid="true"><option>Kies een relatie</option></select>`, "", "Kies een relatie.")),
      staat("Met uitleg-popover", `<div class="field"><label class="label" for="veldfout-mail">E-mailadres</label><input class="input" id="veldfout-mail" aria-invalid="true" value="geen-adres"><p class="error" role="alert">Vul een geldig e-mailadres in.</p><div class="popover"><strong>Controleer dit veld</strong><p>Vul een geldig e-mailadres in.</p><p>Pas de invoer aan en probeer het opnieuw.</p></div></div>`, "De popover herhaalt de melding en zegt wat te doen."),
    ],
    verbeterpunten: [
      "Een optionele `uitleg`-prop per foutsoort, zodat de popover niet alleen dezelfde melding herhaalt.",
      "Plaatsing met botsingsdetectie, zodat de popover niet over de volgende rij valt.",
    ],
  }),
);

// 5. Bedragveld
secties.push(
  sectie({
    id: "bedragveld",
    titel: "Bedragveld",
    doel: "Bedrag in Nederlandse notatie met een niet-bewerkbaar €-voorvoegsel. Bij blur wordt een punt alleen dan een komma als dat ondubbelzinnig is; de contractvorm blijft exact.",
    props: [
      ["waarde", "string", "Weergavetekst in NL-notatie."],
      ["onWijzig", "(tekst: string) => void", "Nieuwe weergavetekst, ook na normalisatie."],
      ["onGelezen", "(uitkomst: GelezenBedrag) => void", "De gelezen waarde bij blur."],
      ["decimalen", "number", "Maximaal aantal decimalen; standaard 2."],
      ["valuta", "string", "EUR toont €; een andere code toont de code."],
      ["label / fout / disabled", "als Invoerveld", "Dezelfde veldkoppeling."],
    ],
    staten: [
      staat("Leeg", `<div class="field"><label class="label" for="bedrag-leeg">Bedrag</label><div class="group"><span class="addon" aria-hidden="true">€</span><input class="input" id="bedrag-leeg" aria-label="Bedrag" placeholder="0,00"></div></div>`),
      staat("Ingevuld", `<div class="field"><label class="label" for="bedrag-gevuld">Bedrag</label><div class="group"><span class="addon" aria-hidden="true">€</span><input class="input" id="bedrag-gevuld" aria-label="Bedrag" value="1.234,56"></div></div>`),
      staat("Fout", `<div class="field"><label class="label" for="bedrag-fout">Bedrag</label><div class="group error-border"><span class="addon" aria-hidden="true">€</span><input class="input" id="bedrag-fout" aria-label="Bedrag" value="12.345" aria-invalid="true" aria-describedby="bedrag-fout-uitleg"></div><p class="error" id="bedrag-fout-uitleg">Gebruik een komma voor de decimalen, bijvoorbeeld 1.234,56.</p></div>`),
      staat("Uitgeschakeld", `<div class="field"><label class="label" for="bedrag-uit">Bedrag</label><div class="group"><span class="addon" aria-hidden="true">€</span><input class="input" id="bedrag-uit" aria-label="Bedrag" value="1.234,56" disabled></div></div>`),
      staat("Vreemde valuta", `<div class="field"><label class="label" for="bedrag-usd">Bedrag in USD</label><div class="group"><span class="addon" aria-hidden="true">USD</span><input class="input" id="bedrag-usd" aria-label="Bedrag in USD" value="1.234,56"></div></div>`),
    ],
    verbeterpunten: [
      "Een optionele rekenmachine in de invoergroep (UI-spec noemt die; hij bestaat nog niet).",
      "Een `toonContractvorm`-devoptie om bij het debuggen de gelezen waarde naast het veld te zien.",
      "Een paste-normalisatie die een geplakte `€ 1.234,56` meteen naar dezelfde groepsvorm brengt.",
    ],
  }),
);

// 6. Getalveld
secties.push(
  sectie({
    id: "getalveld",
    titel: "Getalveld",
    doel: "Getalveld zonder valutasymbool, met dezelfde NL-normalisatie en een instelbaar aantal decimalen. Voor percentages, aantallen, uren en koersen.",
    props: [
      ["waarde / onWijzig / onGelezen", "als Bedragveld", "Dezelfde contractvorm en blur-normalisatie."],
      ["decimalen", "number", "Standaard 2; koersen gebruiken 4-6."],
      ["voorvoegsel / nasuffix", "ReactNode", "Bijvoorbeeld % als achtervoegsel."],
    ],
    staten: [
      staat("Percentage", `<div class="field"><label class="label" for="getal-percentage">Btw-tarief</label><div class="group"><input class="input" id="getal-percentage" aria-label="Btw-tarief" value="21"><span class="addon right" aria-hidden="true">%</span></div></div>`),
      staat("Koers met zes decimalen", `<div class="field"><label class="label" for="getal-koers">Koers</label><input class="input" id="getal-koers" aria-label="Koers" value="1,123456"></div>`),
      staat("Fout", `<div class="field"><label class="label" for="getal-fout">Aantal</label><input class="input" id="getal-fout" aria-label="Aantal" value="1,23456" aria-invalid="true" aria-describedby="getal-fout-uitleg"><p class="error" id="getal-fout-uitleg">Gebruik hoogstens 2 decimalen.</p></div>`),
      staat("Uitgeschakeld", `<div class="field"><label class="label" for="getal-uit">Aantal</label><input class="input" id="getal-uit" aria-label="Aantal" value="12" disabled></div>`),
      staat("Met voorvoegsel", `<div class="field"><label class="label" for="getal-chf">Bedrag in vreemde valuta</label><div class="group"><span class="addon" aria-hidden="true">CHF</span><input class="input" id="getal-chf" aria-label="Bedrag in vreemde valuta" value="250,00"></div></div>`),
    ],
    verbeterpunten: [
      "Een `eenheid`-prop die voorvoegsel, suffix en spraaktekst in één keer goed zet.",
      "Een `rekenmachine`-optie, gedeeld met Bedragveld.",
      "Een `stap`- en `min`/`max`-validatie die ook bij plakken werkt.",
    ],
  }),
);

// 7. Bedrag
secties.push(
  sectie({
    id: "bedrag",
    titel: "Bedrag",
    doel: "Bedragweergave die nooit afbreekt: teken, valuta en getal blijven één eenheid. Ondersteunt EUR en vreemde valuta's, drie typografische varianten en een optioneel plusteken.",
    props: [
      ["waarde", "string", "Exacte decimale tekst uit de kern."],
      ["teken", '"negatief" | "altijd"', "Altijd toont ook een plus bij positieve bedragen."],
      ["variant", '"tekst" | "kerncijfer" | "tabel"', "Inter met tabular nums, of monospace voor uitlijning."],
      ["valuta", "string", "EUR toont €; anders de valutacode."],
      ["className", "string", "Extra stijl, bijvoorbeeld font-semibold."],
    ],
    staten: [
      staat("Positief", `<span class="amount">€ 1.234,56</span>`),
      staat("Negatief", `<span class="amount">− € 1.234,56</span>`),
      staat("Nul", `<span class="amount">€ 0,00</span>`),
      staat("Kerncijfer", `<span class="amount kpi">€ 48.215,40</span>`),
      staat("Vreemde valuta", `<span class="amount">USD 1.234,56</span>`),
    ],
    verbeterpunten: [
      "Een `leeg`-prop met een expliciete tekst in plaats van altijd een streepje.",
      "Een `valutapositie`-optie (code vóór of na het getal) per land.",
      "Een `kopieerbaar`-variant die de exacte contractwaarde kopieert, niet de weergave.",
    ],
  }),
);

// 8. Aantal
secties.push(
  sectie({
    id: "aantal",
    titel: "Aantal",
    doel: "Een aantal in Nederlandse notatie met duizendtallen en tabulaire cijfers. Rondt nooit af: meer decimalen blijven zichtbaar.",
    props: [
      ["waarde", "string | number", "Exacte tekst of een gewoon getal."],
      ["decimalen", "number", "Maximum; meer decimalen worden nooit afgekapt."],
      ["className", "string", "Extra stijl."],
    ],
    staten: [staat("Nul", `<span class="amount">0</span>`), staat("Duizendtal", `<span class="amount">1.234</span>`), staat("Decimaal", `<span class="amount">12,5</span>`), staat("Groot", `<span class="amount kpi">1.234.567</span>`), staat("Ongeldig", `<span class="amount">—</span>`, "Een ongeldige waarde wordt nooit als 0 getoond.")],
    verbeterpunten: ["Een `eenheid`-prop (uur, stuk, kg) met een vaste spatie.", "Een `compact`-variant voor tabellen.", "Een `aria-label` met de volledige uitgesproken waarde."],
  }),
);

// 9. Percentage
secties.push(
  sectie({
    id: "percentage",
    titel: "Percentage",
    doel: "Percentage in Nederlandse notatie: komma, duizendtallen en een procentteken. Overbodige eindnullen vervallen, maar er wordt nooit afgerond.",
    props: [
      ["waarde", "string | number", "Percentage als decimale tekst of getal."],
      ["decimalen", "number", "Maximum; standaard 2."],
      ["className", "string", "Extra stijl."],
    ],
    staten: [staat("Nul", `<span class="amount">0%</span>`), staat("Heel", `<span class="amount">21%</span>`), staat("Decimaal", `<span class="amount">1,5%</span>`), staat("Negatief", `<span class="amount">− 6,2%</span>`), staat("Ongeldig", `<span class="amount">—</span>`)],
    verbeterpunten: ["Een `tabel`-variant die rechts uitlijnt.", "Een `zonderTeken`-optie voor vergelijkingen.", "Een `basis`-optie (0-1 of 0-100) om fouten bij datacontracten te voorkomen."],
  }),
);

// 10. Statuslabel
secties.push(
  sectie({
    id: "statuslabel",
    titel: "Statuslabel",
    doel: "Klein label met pictogram, tekst en kleur. Kleur is nooit de enige drager; een livetoestand wordt als status voorgelezen.",
    props: [
      ["toon", '"succes" | "aandacht" | "kritiek" | "info" | "neutraal"', "Semantische kleur en pictogram."],
      ["icoon", "ReactNode", "Ander pictogram dan de standaard van de toon."],
      ["afbreken", "boolean", "Laat lange tekst over meerdere regels lopen."],
      ["live", "boolean", "Leest een veranderende status voor via role=status."],
      ["onKlik / klikLabel / opent", '() => void / string / "dialog" | "menu"', "Maakt het hele label een knop met pijltje (aanraakdoel 44 px) die een venster of menu opent; niet samen met verwijderbaar."],
    ],
    staten: [staat("Succes", badge("succes", "Betaald")), staat("Aandacht", badge("aandacht", "Te laat")), staat("Kritiek", badge("kritiek", "Geblokkeerd")), staat("Info", badge("info", "Concept")), staat("Neutraal", badge("neutraal", "Onbekend")), staat("Klikbaar (onKlik)", `<button type="button" aria-haspopup="dialog" style="background:none;border:0;padding:0;cursor:pointer">${badge("aandacht", "Let op · 79 ›")}</button>`)],
    verbeterpunten: ["Een `statuskaart`-helper die domeinstatussen aan een toon koppelt (concept, definitief, betaald).", "Een `teller`-variant voor filters.", "Een `verwijderbaar`-variant voor tijdelijke statussen."],
  }),
);

// 11. Melding
secties.push(
  sectie({
    id: "melding",
    titel: "Melding",
    doel: "Banner voor succes, aandacht, kritiek of informatie. Kritiek en aandacht worden als alert voorgelezen; een melding vertelt wat er mis is, wat het betekent en wat nu te doen.",
    props: [
      ["toon", '"succes" | "aandacht" | "kritiek" | "info"', "Bepaalt kleur, pictogram en rol."],
      ["titel", "ReactNode", "De kern van de melding."],
      ["label", "string", "Klein label naast de titel, bijvoorbeeld Fout."],
      ["children", "ReactNode", "Uitleg en vervolgstap."],
      ["acties", "ReactNode", "Herstelknoppen."],
      ["stil", "boolean", "Geen live-regio, voor uitkomsten die bij elke toets opnieuw berekend worden."],
      ["sluitbaar / onSluiten", "boolean / () => void", "Vaste sluitknop."],
      ["duur", "number", "Verdwijnt na zoveel ms, alleen bij succes."],
      ["foutcode", "string", "Technische code voor support."],
    ],
    staten: [staat("Succes", alert("succes", "De factuur is opgeslagen.")), staat("Aandacht", alert("aandacht", "De btw-aangifte is nog niet compleet.", "Controleer de rubrieken 1a en 1b.")), staat("Kritiek", alert("kritiek", "De boeking is geweigerd.", "De periode is afgesloten.")), staat("Info", alert("info", "De app werkt lokaal.", "Er is geen cloudverbinding nodig.")), staat("Met actie", alert("aandacht", "De verbinding is verbroken.", "Probeer het opnieuw.") + `<div style="margin-top:.5rem">${knop("secondary", "Opnieuw proberen")}</div>`)],
    verbeterpunten: ["Een `sluitbaar`-optie met een vaste sluitknop.", "Een `duur`-optie voor automatisch verdwijnen (alleen voor succes).", "Een `foutcode`-slot voor support."],
  }),
);

// 12. Toestanden
secties.push(
  sectie({
    id: "toestanden",
    titel: "LegeToestand, Skelet, Laden, LaadSkelet en Laadwissel",
    doel: "De vaste toestanden voor een scherm dat nog niets, nog niet alles of niets meer toont. Nooit een witte pagina en nooit een lege tabel zonder uitleg. `LaadSkelet` combineert `Laden` en `Skelet` voor een pagina of kaart; `Laadwissel` (SKELET-OVERGANG-1) wisselt van skelet naar inhoud met `toestanden·4` zonder sprong in de lay-out.",
    props: [
      ["LegeToestand.icoon", "ReactNode", "Decoratief pictogram."],
      ["LegeToestand.titel", "string", "Wat er ontbreekt."],
      ["LegeToestand.children", "ReactNode", "Waarom het leeg is."],
      ["LegeToestand.actie", "ReactNode", "Één duidelijke vervolgactie."],
      ["LegeToestand.niveau", "1 | 2 | 3", "Kopniveau."],
      ["Skelet.className", "string", "Afmeting en vorm van het blok."],
      ["Laden.label", "string", "Voor schermlezers, in een `role=\"status\"` zonder `aria-busy` (COMPONENT-LADEN-1); `aria-busy` zet de container die laadt, bijvoorbeeld de `Kaart`."],
      ["LaadSkelet.regels / label", "number / string", "Aantal skeletregels en de voorgelezen tekst."],
      ["Laadwissel.laden / skelet / regels / label", "boolean / ReactNode / number / string", "Laden toont het skelet met `aria-busy` op de container; daarna vaagt het skelet in 400 ms weg en de inhoud in, in dezelfde rastercel. Met animaties uit direct de eindtoestand."],
    ],
    staten: [
      staat("Lege toestand met actie", `<div class="empty"><div class="empty-icon">▤</div><h4>Nog geen facturen</h4><p class="muted">Maak de eerste factuur aan.</p>${knop("primary", "Factuur maken")}</div>`),
      staat("Lege toestand zonder actie", `<div class="empty"><div class="empty-icon">🔒</div><h4>Geen toegang</h4><p class="muted">Uw rol leest deze administratie niet.</p></div>`),
      staat("Skeletregels", `<div class="skeletons"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton short"></div></div>`),
      staat("LaadSkelet", `<div class="loading" role="status"><span class="spinner" aria-hidden="true"></span> Gegevens laden…</div><div class="skeletons" style="margin-top:8px"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton short"></div></div>`),
      staat("Laadwissel: skelet en inhoud in één cel", `<div style="display:grid" aria-busy="false"><div class="skeletons" style="grid-area:1/1;opacity:.35" aria-hidden="true"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton short"></div></div><div style="grid-area:1/1"><p>3 artikelen, waarde € 1.234,56</p></div></div>`, "Tijdens de wissel liggen skelet en inhoud op elkaar; de hoogte blijft gelijk (SKELET-OVERGANG-1)."),
      staat("Laden in een kaart die laadt", `<section class="card" aria-busy="true" aria-label="Mobiele back-ups"><div class="loading" role="status"><span class="spinner" aria-hidden="true"></span> Gegevens laden…</div></section>`, "`aria-busy` op de kaart, niet op de status (COMPONENT-LADEN-1)."),
    ],
    verbeterpunten: ["Een `TabelLeeg`-rij die dezelfde tekst in een tabel toont.", "Een `fout`-variant die Melding en LegeToestand combineert.", "Een `minHoogte`-prop zodat een laadtoestand niet verspringt.", "Gebouwd 12-12-2026: `Laadwissel` (SKELET-OVERGANG-1), eerste gebruik op Voorraad."],
  }),
);

// 13. Paginakop
secties.push(
  sectie({
    id: "paginakop",
    titel: "Paginakop",
    doel: "De kop van een pagina: één titel, een korte intro en de acties. Op afdruk verdwijnen de acties. Optioneel een hulpknop naast de titel.",
    props: [
      ["titel", "string", "De h1."],
      ["intro", "ReactNode", "Korte uitleg."],
      ["acties", "ReactNode", "Primaire en secundaire knoppen."],
      ["hulp", "ReactNode", "Bijvoorbeeld een begrip-knop."],
    ],
    staten: [
      staat("Alleen titel", `<header class="page-head"><h2 class="page-title">Facturen</h2></header>`),
      staat("Met intro", `<header class="page-head"><h2 class="page-title">Facturen</h2><p class="page-intro">Alle verkoopfacturen van deze administratie.</p></header>`),
      staat("Met acties", `<header class="page-head"><div><h2 class="page-title">Relaties</h2></div><div class="page-actions">${knop("secondary", "Exporteren")}${knop("primary", "Toevoegen")}</div></header>`),
      staat("Met hulp", `<header class="page-head"><div><h2 class="page-title">Btw-aangifte <span class="help-dot" aria-hidden="true">?</span></h2></div></header>`),
      staat("Lange titel en intro", `<header class="page-head"><div><h2 class="page-title">Jaarrekening en fiscale winstberekening</h2><p class="page-intro">Stel de jaarrekening op en controleer de aansluiting met de aangifte vennootschapsbelasting.</p></div></header>`),
    ],
    verbeterpunten: ["Een `terug`-link met vaste plaats.", "Een `status`-slot voor een badge naast de titel.", "Een `compact`-variant voor instellingenschermen."],
  }),
);

// 14. Tabel
secties.push(
  sectie({
    id: "tabel",
    titel: "Tabel, TabelKop, TabelRij, TabelCel, TabelScroller, TabelSkelet",
    doel: "De standaard voor handgebouwde tabellen: verplicht bijschrift, semantische koppen, zebra uit de globale CSS, een horizontaal scrollgebied met toetsenbordtoegang en een optionele gemarkeerde rij. `TabelSkelet` vult een tabel met skeletregels tijdens het laden.",
    props: [
      ["Tabel.caption", "ReactNode", "Toegankelijke naam; standaard visueel verborgen."],
      ["Tabel.visuallyHiddenCaption", "boolean", "Toon het bijschrift zichtbaar of niet."],
      ["TabelKop.bedrag", "boolean", "Rechts uitlijnen."],
      ["TabelKop.sorteer", "SorteerKopProps", "Maakt de kop sorteerbaar."],
      ["TabelRij.gemarkeerd", "boolean", "Balk links in de hoofdkleur."],
      ["Tabel.variant", '"tabel" | "kaarten" | "gestapeld"', "Op telefoonbreedte (< 768 px) stapelen `kaarten` en `gestapeld` elke rij als blok met de kolomkop als label per cel. `gestapeld` (COMPONENT-TABEL-STAPEL-1) houdt de kopregel visueel verborgen in de tabel, zodat de schermlezer de kolomkop één keer leest; het zichtbare label is `aria-hidden`. Niet met `TabelKop sorteer`."],
      ["TabelCel.label", "string", "Eigen label per cel in de gestapelde weergave; anders de tekst van de kolomkop."],
      ["TabelCel.variant", '"standaard" | "bedrag" | "mono"', "Uitlijning en typografie."],
      ["TabelScroller.label", "string", "Naam van het scrollgebied."],
      ["TabelSkelet.regels / kolommen", "number / number", "Skeletregels en het aantal kolommen."],
    ],
    staten: [
      staat("Basis", `<table class="table"><caption class="sr-only">Facturen</caption><thead><tr><th scope="col">Klant</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody><tr><th scope="row">Zon</th><td class="amount">€ 100,00</td></tr><tr><th scope="row">Appel</th><td class="amount">€ 200,00</td></tr></tbody></table>`),
      staat("Zebra", `<table class="table zebra"><caption class="sr-only">Facturen</caption><thead><tr><th scope="col">Klant</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody><tr><th scope="row">Zon</th><td class="amount">€ 100,00</td></tr><tr><th scope="row">Appel</th><td class="amount">€ 200,00</td></tr><tr><th scope="row">Bakker</th><td class="amount">€ 300,00</td></tr></tbody></table>`),
      staat("Gemarkeerde rij", `<table class="table"><caption class="sr-only">Gemarkeerde regel</caption><thead><tr><th scope="col">Regel</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody><tr><th scope="row">Regel 1</th><td class="amount">€ 10,00</td></tr><tr class="marked"><th scope="row">Regel 2</th><td class="amount">€ 20,00</td></tr></tbody></table>`),
      staat("Leeg", `<table class="table"><caption class="sr-only">Facturen</caption><tbody><tr><td colspan="2" class="empty-cell">Nog geen facturen.</td></tr></tbody></table>`),
      staat("Gestapeld (telefoon)", `<table class="table gestapeld"><caption class="sr-only">Mobiele back-ups</caption><thead><tr><th scope="col">Telefoon</th><th scope="col">Gemaakt</th><th scope="col">Ontvangen</th></tr></thead><tbody><tr><td data-label="Telefoon">Galaxy A54</td><td data-label="Gemaakt">1-12-2026</td><td data-label="Ontvangen">1-12-2026</td></tr><tr><td data-label="Telefoon">Pixel 8</td><td data-label="Gemaakt">3-12-2026</td><td data-label="Ontvangen">3-12-2026</td></tr></tbody></table>`, "Kolomkop visueel verborgen maar in de tabel; het label per cel is alleen visueel (COMPONENT-TABEL-STAPEL-1)."),
      staat("Bedragen rechts en mono", `<table class="table"><caption class="sr-only">Boekingen</caption><thead><tr><th scope="col">Datum</th><th scope="col">Omschrijving</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody><tr><th scope="row">16-10-2026</th><td>Advies</td><td class="amount mono">€ 1.210,00</td></tr><tr><th scope="row">17-10-2026</th><td>Hosting</td><td class="amount mono">€ 49,00</td></tr></tbody></table>`),
    ],
    verbeterpunten: ["Een `TabelLeeg`-rij met een actie.", "Een mobiele kaartvariant (`variant=\"kaarten\"`).", "Een `TabelScroller` die de scrollpositie en focus na een update behoudt."],
  }),
);

// 14b. Regeltabel
secties.push(
  sectie({
    id: "regeltabel",
    titel: "Regeltabel, regelLabel",
    doel: "Tabel waaraan de gebruiker regels toevoegt (factuurregels, journaalregels, opdrachtregels). De kolomkoppen staan één keer bovenaan en zijn het zichtbare label; de velden in een regel hebben geen zichtbaar label maar wel een unieke, visueel verborgen naam (`regelLabel`: `Omschrijving, regel 4`). Het regelnummer staat één keer per regel in een smalle eerste kolom. Verwijderen is een pictogramknop met tooltip; toevoegen een gestippelde regel onder de tabel. Onder 640 px wordt elke regel een kaart met de kop `Regel 4` en bij elk veld alleen de kolomnaam. Onderbouwing: W3C-techniek ARIA9, WebAIM *Advanced form labeling*, Adrian Roselli *Uniquely labeling fields in a table*.",
    props: [
      ["Regeltabel.caption", "string", "Toegankelijke naam van de tabel."],
      ["Regeltabel.kolommen", "RegeltabelKolom<T>[]", "`id`, `kop`, `cel(regel, { nr, index, label })`, optioneel `uitlijning`, `breedte` en `uitleg` (ZES-B10: i-icoon bij de kolomkop, één keer per kolom; op een telefoon bij de kolomnaam van de eerste regel)."],
      ["Regeltabel.regels / sleutel", "T[] / (regel, index) => string | number", "De regels en een stabiele sleutel per regel."],
      ["Regeltabel.onToevoegen / toevoegenLabel / toevoegenUitgeschakeld", "() => void / string / boolean", "De gestippelde toevoegregel; uit bij een maximum."],
      ["Regeltabel.onVerwijderen / kanVerwijderen / verwijderLabel", "(index, regel) => void / (regel, index) => boolean / (nr) => string", "Verwijderknop per regel met naam en tooltip `Regel n verwijderen`."],
      ["Regeltabel.detail", "(regel, ctx) => ReactNode", "Extra inhoud over de volle breedte onder de velden van een regel."],
      ["Regeltabel.totalen / minBreedte", "ReactNode / string", "Totaalregel onder de tabel; minimale rasterbreedte met horizontaal scrollen."],
      ["regelLabel(kolom, n, woord?)", "string", "Unieke naam `Kolom, regel n`; gebruik met `labelZichtbaar={false}`."],
    ],
    staten: [
      staat("Basis", `<table class="table"><caption class="sr-only">Factuurregels</caption><thead><tr><th scope="col" aria-label="Regelnummer">#</th><th scope="col">Omschrijving</th><th scope="col" class="amount">Bedrag</th><th scope="col"><span class="sr-only">Acties</span></th></tr></thead><tbody><tr><td class="mono">1</td><td><input class="input" aria-label="Omschrijving, regel 1" value="Advies"></td><td class="amount"><input class="input" aria-label="Bedrag, regel 1" value="€ 100,00"></td><td><button class="btn btn-tekst" aria-label="Regel 1 verwijderen" title="Regel 1 verwijderen">🗑</button></td></tr><tr><td class="mono">2</td><td><input class="input" aria-label="Omschrijving, regel 2" value="Hosting"></td><td class="amount"><input class="input" aria-label="Bedrag, regel 2" value="€ 49,00"></td><td><button class="btn btn-tekst" aria-label="Regel 2 verwijderen" title="Regel 2 verwijderen">🗑</button></td></tr></tbody></table><button class="btn btn-secundair" style="width:100%;border-style:dashed" >+ Regel toevoegen</button>`),
      staat("Met totaal", `<table class="table"><caption class="sr-only">Factuurregels</caption><thead><tr><th scope="col" aria-label="Regelnummer">#</th><th scope="col">Omschrijving</th><th scope="col" class="amount">Bedrag</th><th scope="col"><span class="sr-only">Acties</span></th></tr></thead><tbody><tr><td class="mono">1</td><td><input class="input" aria-label="Omschrijving, regel 1" value="Advies"></td><td class="amount"><input class="input" aria-label="Bedrag, regel 1" value="€ 100,00"></td><td><button class="btn btn-tekst" aria-label="Regel 1 verwijderen" title="Regel 1 verwijderen">🗑</button></td></tr><tr><td class="mono">2</td><td><input class="input" aria-label="Omschrijving, regel 2" value="Hosting"></td><td class="amount"><input class="input" aria-label="Bedrag, regel 2" value="€ 49,00"></td><td><button class="btn btn-tekst" aria-label="Regel 2 verwijderen" title="Regel 2 verwijderen">🗑</button></td></tr></tbody></table><button class="btn btn-secundair" style="width:100%;border-style:dashed" >+ Regel toevoegen</button><p class="note" style="text-align:right"><strong>Totaal € 149,00</strong> · In balans</p>`),
      staat("Leeg", `<table class="table"><caption class="sr-only">Factuurregels</caption><thead><tr><th scope="col" aria-label="Regelnummer">#</th><th scope="col">Omschrijving</th><th scope="col" class="amount">Bedrag</th><th scope="col"><span class="sr-only">Acties</span></th></tr></thead><tbody></tbody></table><button class="btn btn-secundair" style="width:100%;border-style:dashed" >+ Regel toevoegen</button>`),
      staat("Maximum bereikt", `<table class="table"><caption class="sr-only">Factuurregels</caption><thead><tr><th scope="col" aria-label="Regelnummer">#</th><th scope="col">Omschrijving</th><th scope="col" class="amount">Bedrag</th><th scope="col"><span class="sr-only">Acties</span></th></tr></thead><tbody><tr><td class="mono">1</td><td><input class="input" aria-label="Omschrijving, regel 1" value="Contactpersoon"></td><td class="amount"><input class="input" aria-label="Bedrag, regel 1" value=""></td><td><button class="btn btn-tekst" aria-label="Regel 1 verwijderen" title="Regel 1 verwijderen">🗑</button></td></tr></tbody></table><button class="btn btn-secundair" style="width:100%;border-style:dashed" disabled>+ Regel toevoegen</button><p class="note">Er kunnen hooguit 20 regels worden vastgelegd.</p>`),
      staat("Smal scherm (kaart)", `<div style="max-width:320px;border:1px solid var(--outline-variant);border-radius:8px;padding:12px"><p><strong>Regel 4</strong></p><p class="note">Omschrijving</p><input class="input" aria-label="Omschrijving, regel 4" value="Advies"><p class="note">Bedrag</p><input class="input" aria-label="Bedrag, regel 4" value="€ 100,00"></div>`, "Onder 640 px: kaartkop `Regel 4`, daarna per veld alleen de kolomnaam, nooit `Label 4`."),
    ],
    verbeterpunten: ["Eén patroon voor alle regeltabellen in plaats van per scherm een eigen rijopbouw.", "Het veldlabel bevat nooit een regelnummer; de unieke naam voor schermlezers komt uit `regelLabel`."],
  }),
);

// 15. Tabelhulp
secties.push(
  sectie({
    id: "tabelhulp",
    titel: "SorteerKop, TabelWerkbalk, TabelGeenResultaat",
    doel: "De hulpstukken rond een tabel: een sorteerbare kop met aria-sort, een werkbalk met een standaard dicht filterpaneel en afdrukken, en een lege toestand voor een filter dat niets overlaat.",
    props: [
      ["SorteerKop.richting", '"oplopend" | "aflopend" | null', "Huidige sorteerstand."],
      ["SorteerKop.onSorteer", "() => void", "Wisselt op → af → uit."],
      ["SorteerKop.bedrag", "boolean", "Rechts uitlijnen en pijl links."],
      ["TabelWerkbalk.filters", "ReactNode", "Inhoud van het uitklappaneel."],
      ["TabelWerkbalk.actieveFilters", "number", "Teller op de knop."],
      ["TabelWerkbalk.afdrukken", "boolean", "Toont de afdrukknop."],
      ["TabelWerkbalk.acties", "ReactNode", "Extra knoppen rechts."],
    ],
    staten: [
      staat("Sorteerkop geen", `<table class="table"><thead><tr><th class="th-sort" scope="col" aria-sort="none">Klant <span aria-hidden="true">↕</span><span class="sr-only">, niet gesorteerd</span></th></tr></thead><tbody><tr><td>Zon</td></tr></tbody></table>`),
      staat("Sorteerkop oplopend", `<table class="table"><thead><tr><th class="th-sort sorted" scope="col" aria-sort="ascending">Klant <span aria-hidden="true">▲</span><span class="sr-only">, oplopend gesorteerd</span></th></tr></thead><tbody><tr><td>Appel</td></tr></tbody></table>`),
      staat("Sorteerkop aflopend", `<table class="table"><thead><tr><th class="th-sort sorted" scope="col" aria-sort="descending">Klant <span aria-hidden="true">▼</span><span class="sr-only">, aflopend gesorteerd</span></th></tr></thead><tbody><tr><td>Zon</td></tr></tbody></table>`),
      staat("Werkbalk dicht", `<div class="toolbar"><button class="btn btn-secondary">Filters (2)</button><button class="btn btn-text">Afdrukken</button></div>`),
      staat("Werkbalk open", `<div class="toolbar"><button class="btn btn-secondary">Filters (2)</button><button class="btn btn-text">Afdrukken</button></div><div class="filter-panel"><label>Status <input class="input"></label><label>Vanaf <input class="input" type="date"></label></div>`),
    ],
    verbeterpunten: ["Een `TabelGeenResultaat`-variant die de actieve filters toont.", "Een `export`-actie in de werkbalk.", "Een `kolomkeuze`-knop die dezelfde stijl als Filters gebruikt."],
  }),
);

// 16. Paginering
secties.push(
  sectie({
    id: "paginering",
    titel: "Paginering",
    doel: "Eén pagineringsbalk voor lijsten en tabellen: Vorige, de teller, Volgende en optioneel de keuze voor het aantal rijen per pagina. De teller is een live-regio.",
    props: [
      ["pagina", "number", "Huidige pagina, 1-gebaseerd."],
      ["aantalPaginas", "number", "Minimaal 1."],
      ["onPagina", "(pagina: number) => void", "Wordt aangeroepen door Vorige/Volgende."],
      ["tekst", "ReactNode", "Eigen teller in plaats van Pagina x van y."],
      ["samenvatting", "ReactNode", "Bijvoorbeeld 1–25 van 240."],
      ["toonAantal", "boolean", "Verberg de standaardteller."],
      ["verbergBijEenPagina", "boolean", "Verberg de hele balk bij één pagina."],
      ["grootte / groottes / onGrootte", "number / readonly number[] / (n) => void", "Rijen per pagina."],
    ],
    staten: [
      staat("Eén pagina", paginering(1, 1)),
      staat("Midden", paginering(2, 3)),
      staat("Eerste", paginering(1, 3)),
      staat("Laatste", paginering(3, 3)),
      staat("Met paginagrootte", paginering(2, 4, `<label class="pager-size">Rijen per pagina <select class="input"><option>10</option><option selected>25</option><option>50</option></select></label>`)),
    ],
    verbeterpunten: ["Een compacte variant voor telefoons (alleen pijlen en teller).", "Een `gaNaar`-invoer voor grote aantallen.", "Een `oneindig`-variant voor meer-laden-lijsten."],
  }),
);

// 17. Sorteerbaar
secties.push(
  sectie({
    id: "sorteerbaar",
    titel: "Sorteerbaar",
    doel: "Hangt sortering en een optioneel zoekfilter aan één tabel. Het zoekveld zit achter de filterknop; zonder `zoek` verschijnt er geen werkbalk. Heeft het filter alles weggehaald, dan komt de lege toestand in de plaats van de tabel.",
    props: [
      ["rijen", "readonly T[]", "De ongefilterde rijen."],
      ["kolommen", "Readonly<Record<string, KolomDefinitie<T>>>", "Per kolom een waarde en een type."],
      ["begin", "SorteerStaat | null", "Beginsortering."],
      ["zoek", "(rij: T) => (string | number | null | undefined)[]", "Teksten waarin het zoekveld zoekt."],
      ["zoekLabel", "string", "Toegankelijke naam van het zoekveld."],
      ["filters / actieveFilters", "ReactNode / number", "Eigen filtervelden in hetzelfde paneel en hun teller."],
      ["afdrukken", "boolean", "Toon de afdrukknop."],
      ["children", "(weergave: SorteerbaarWeergave<T>) => ReactNode", "De tabel, met `rijen` en `kop`."],
    ],
    staten: [
      staat("Zonder zoekveld", `<table class="table"><thead><tr><th scope="col">Klant</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody><tr><td>Zon</td><td class="amount">€ 100,00</td></tr></tbody></table>`),
      staat("Filter dicht", `<div class="toolbar"><button class="btn btn-secondary" aria-expanded="false">Filters</button><button class="btn btn-text">Afdrukken</button></div><table class="table"><thead><tr><th scope="col">Klant</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody><tr><td>Zon</td><td class="amount">€ 100,00</td></tr></tbody></table>`),
      staat("Filter open", `<div class="toolbar"><button class="btn btn-secondary" aria-expanded="true">Filters</button></div><div class="filter-panel"><div class="field"><label class="label" for="zoek-1">Zoeken in de tabel</label><input class="input" id="zoek-1" type="search" placeholder="Bijv. Zon"></div></div>`),
      staat("Geen resultaat", `<div class="toolbar"><button class="btn btn-secondary">Filters (1)</button></div><div class="empty"><p class="muted">Geen rijen die aan het filter voldoen.</p><button class="btn btn-secondary">Filter wissen</button></div>`),
      staat("Met afdrukken", `<div class="toolbar"><button class="btn btn-secondary">Filters</button><button class="btn btn-text">Afdrukken</button></div><table class="table zebra"><thead><tr><th scope="col">Klant</th><th scope="col" class="amount">Bedrag</th></tr></thead><tbody><tr><td>Zon</td><td class="amount">€ 100,00</td></tr><tr><td>Appel</td><td class="amount">€ 200,00</td></tr></tbody></table>`),
    ],
    verbeterpunten: ["Een `begin`-waarde die in de URL wordt bewaard.", "Een `leeg`-slot dat de actieve filters toont.", "Een `kolomkeuze`-knop naast Filters."],
  }),
);

// 18. DataTabel
secties.push(
  sectie({
    id: "datatabel",
    titel: "DataTabel",
    doel: "De volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters per kolom, paginering en zebra. Bedoeld voor rapporten; voor handgebouwde schermen is de compound Tabel de standaard.",
    props: [
      ["titel", "string", "Caption en toegankelijke naam."],
      ["kolommen", "TabelKolom[]", "id, label en type (tekst, bedrag, aantal, datum)."],
      ["rijen", "TabelGegevens[]", "Rijen als objecten."],
      ["instellingen", "TabelInstellingen", "zebra, kolommen, sortering, filters, paginagrootte."],
      ["onWijzig", "(instellingen) => void", "Houdt de instellingen bij de aanroeper."],
    ],
    staten: [
      staat("Standaard", `<div class="datatabel"><div class="toolbar"><button class="btn btn-secondary">Tabelinstellingen</button><span class="muted">2 van 2 rijen</span></div><table class="table zebra"><thead><tr><th>Plaats <span aria-hidden="true">↕</span></th><th class="amount">Omzet</th></tr></thead><tbody><tr><td>Utrecht</td><td class="amount">€ 1.000,00</td></tr><tr><td>Almere</td><td class="amount">€ 500,00</td></tr></tbody></table>${paginering(1, 1)}</div>`),
      staat("Filterpaneel open", `<div class="datatabel"><div class="toolbar"><button class="btn btn-secondary">Tabelinstellingen (1 filter)</button></div><div class="filter-panel"><label>Plaats bevat <input class="input"></label><label class="check"><input type="checkbox" checked> Zebrastrepen</label></div><table class="table zebra"><thead><tr><th>Plaats</th><th class="amount">Omzet</th></tr></thead><tbody><tr><td>Utrecht</td><td class="amount">€ 1.000,00</td></tr></tbody></table></div>`),
      staat("Leeg", `<div class="datatabel"><div class="toolbar"><span class="muted">0 van 0 rijen</span></div><table class="table"><tbody><tr><td class="empty-cell">Nog geen gegevens.</td></tr></tbody></table></div>`),
      staat("Veel kolommen", `<div class="table-scroll"><table class="table"><thead><tr><th>Plaats</th><th>Kanaal</th><th>Periode</th><th class="amount">Omzet</th><th class="amount">Kosten</th><th class="amount">Resultaat</th></tr></thead><tbody><tr><td>Utrecht</td><td>Webshop</td><td>2026</td><td class="amount">€ 1.000</td><td class="amount">€ 400</td><td class="amount">€ 600</td></tr></tbody></table></div>`),
      staat("Pagina 2", `<div class="datatabel"><table class="table zebra"><thead><tr><th>Plaats</th><th class="amount">Omzet</th></tr></thead><tbody><tr><td>Utrecht</td><td class="amount">€ 1.000,00</td></tr></tbody></table>${paginering(2, 3, `<label class="pager-size">Rijen per pagina <select class="input"><option>10</option><option selected>25</option></select></label>`)}</div>`),
    ],
    verbeterpunten: ["Eigen celweergave (ReactNode) toestaan, zodat een rijactie of statuslabel kan.", "Rijacties en subtotalen ondersteunen.", "Een mobiele kaartvariant."],
  }),
);

// 18. Takenlijst
secties.push(
  sectie({
    id: "takenlijst",
    titel: "Takenlijst en Taak",
    doel: "Een to-do of checklist: per taak een selectievakje, titel, status, beschrijving en extra uitleg. Zonder onWissel is de lijst alleen-lezen; de lijst bewaart zelf niets.",
    props: [
      ["taken", "TaakItem[]", "id, titel, beschrijving, extra, status, afgevinkt, onWissel, actie."],
      ["label", "string", "Toegankelijke naam van de lijst."],
      ["leegTekst", "ReactNode", "Tekst als er geen taken zijn."],
      ["voet", "ReactNode", "Regel onder de lijst."],
    ],
    staten: [
      staat("Open", takenlijst(taken.map((t) => [t[0], t[1], t[2], t[3], false]))),
      staat("Deels afgevinkt", takenlijst([[...taken[0], true], taken[1], taken[2]])),
      staat("Alles klaar", takenlijst(taken.map((t) => [t[0], t[1], "succes", "Klaar", true]))),
      staat("Alleen-lezen", takenlijst(taken, true)),
      staat("Leeg", `<div class="empty"><div class="empty-icon">✓</div><h4>Alles is klaar</h4><p class="muted">Er staan geen taken open.</p></div>`),
    ],
    verbeterpunten: ["Een `groep`-veld met kopjes (vandaag, deze week, later).", "Een `prioriteit`-variant met expliciete volgorde.", "Een `verschuifbaar`-optie voor sorteren."],
  }),
);

// 19. Revisiehistorie
secties.push(
  sectie({
    id: "revisiehistorie",
    titel: "Revisiehistorie",
    doel: "Bewaarde versies van één entiteit: wie, wanneer, de gewijzigde velden en een herstelknop. Herstellen schrijft een nieuwe versie; er wordt niets verwijderd. Sinds 02-12-2026 (REVISIE-UNDO) is de weergave de immersieve standaard *Tijdlijn met uitklapbare versies*: een stip per versie op een dunne lijn; *Gewijzigde velden tonen* is een knop met `aria-expanded` die het verschil in één beweging openklapt, en de stip kleurt mee. De toestanden hieronder tonen de inhoud; de tijdlijnvorm staat bij de varianten.",
    props: [
      ["revisies", "Revisie[] | null", "null betekent laden."],
      ["veldLabels", "Record<string,string>", "Leesbare veldnamen voor de diff."],
      ["magHerstellen", "boolean", "Zonder dit recht geen herstelknop."],
      ["onHerstel", "(revisie, reden) => Promise<string|null>|string|null", "Herstelt en levert de melding."],
      ["onOpnieuw", "() => void", "Opnieuw laden na een fout."],
      ["fout / titel / uitleg / leegTekst", "string", "Weergaveteksten."],
    ],
    staten: [
      staat("Laden", `<div class="rev"><div class="skeleton title"></div><div class="skeleton"></div><div class="skeleton short"></div></div>`),
      staat("Leeg", `<p class="muted">Nog geen bewaarde versies.</p>`),
      staat("Twee versies", `<ol class="revs">${revisie(2, "17-10-2026 09:00", "Anne Jansen (eigenaar)", "1 gewijzigd veld", "Naam gecorrigeerd")}${revisie(1, "16-10-2026 14:00", "Anne Jansen (eigenaar)", "2 gewijzigde velden")}</ol>`),
      staat("Diff open", `<ol class="revs">${revisie(2, "17-10-2026 09:00", "Anne Jansen (eigenaar)", "1 gewijzigd veld", "", true)}</ol>`, "De details staan open in deze snapshot."),
      staat("Herstelformulier", `<div class="rev-form"><p id="herstelvraag">Weet u zeker dat u naar versie 1 wilt teruggaan?</p><label class="label" for="herstelreden">Reden van het herstel</label><input class="input" id="herstelreden" aria-describedby="herstelvraag" placeholder="Bijvoorbeeld: typefout in de naam hersteld"><div class="form-footer"><button class="btn btn-secondary">Annuleren</button><button class="btn btn-primary">Herstellen</button></div></div>`),
    ],
    verbeterpunten: ["Gebouwd: `vergelijk=\"naast\"`, filter op gebruiker en datum, `onTerugdraaien` en (02-12-2026) de tijdlijn met uitklapbare versies.", "Het filter gebruikt nog eigen `select`- en datumvelden in plaats van `Keuzelijst` en `Datumveld`."],
  }),
);

// 20. Wizard
secties.push(
  sectie({
    id: "wizard",
    titel: "Wizard, WizardVenster en FormulierVoet",
    doel: "Het omhulsel van een meerstapsformulier. Sinds 25-11-2026 opent elke wizard in een `WizardVenster`: een modaal venster van 880 px boven een licht vervaagde pagina, met vaste kop (icoonvlak, titel, Stap X van N, sluitknop), accentlijn, stapperband, scrollende inhoud en vaste voet; op een telefoon vult het venster het scherm. De aanroeper houdt de stapstand en de validatie.",
    props: [
      ["stappen", "readonly string[]", "Namen van de stappen."],
      ["huidig", "number", "Huidige stap, 1-gebaseerd."],
      ["onKies / vrijKiesbaar / afgerond", "zoals Stapper", "Stapnavigatie."],
      ["variatie", '"compact" | "cards" | "chips"', "Stappervorm."],
      ["voortgang", "{label, percentage, waardetekst}" , "Optionele balk."],
      ["onVoltooien / onVolgende / onVorige", "() => void", "Bouwt de voet; de laatste stap heet Voltooien."],
      ["stapValidatie", "Record<number, boolean | string>", "Houdt Volgende uit en toont de fouttekst."],
      ["conceptBewaren", "{ onBewaar, label?, bewaardLabel? }", "Concept bewaren in de voet."],
      ["weergave", '"venster" | "ingebed"', "Standaard `venster`; `ingebed` alleen voor een gedocumenteerde uitzondering."],
      ["titel / ondertitel / icoon", "string / ReactNode", "Kop van het venster; standaard ondertitel Stap X van N."],
      ["onSluiten", "() => void", "Sluitknop en Escape (annuleren); zonder deze en zonder `onAnnuleren` blijft de wizard ingebed."],
      ["breedte", '"normaal" | "breed" | "vol"', "880, 1120 of 1440 px."],
      ["WizardVenster.stapper / voet", "ReactNode", "Vaste stapperband en vaste voet, voor schermen met een eigen stapper."],
      ["alsKaart / stickyVoet", "boolean", "Alleen bij `ingebed`: paneel en een blijvende voet; standaard aan."],
      ["children / voet", "ReactNode", "Inhoud en actiebalk."],
      ["FormulierVoet.links / rechts", "ReactNode", "Secundaire en primaire acties."],
    ],
    staten: [
      staat(
        "Venster (standaard)",
        `<div class="wv-pagina"><div class="wv-deklaag" aria-hidden="true"></div><div class="wv-venster" role="dialog" aria-modal="true" aria-label="Nieuw vast actief"><div class="wv-kop"><span class="wv-icoon" aria-hidden="true">▣</span><div class="wv-titels"><h4>Nieuw vast actief</h4><p class="muted">Stap 2 van 4</p></div><button class="btn btn-text" aria-label="Sluiten">✕</button></div><div class="wv-band">${stapper(["Basis", "Afschrijving", "Btw", "Controle"], 2, "cards")}</div><div class="wv-inhoud"><p class="muted">Kies de afschrijvingsmethode.</p></div><div class="wv-voet"><span><button class="btn btn-text">Annuleren</button></span><span><button class="btn btn-secondary">Vorige</button> <button class="btn btn-primary">Volgende</button></span></div></div></div>`,
        "De pagina erachter is vervaagd (6 px) en verdonkerd; klikken op de achtergrond sluit niet, Escape en de sluitknop wel.",
      ),
      staat(
        "Venster op een telefoon",
        `<div class="wv-venster wv-telefoon" role="dialog" aria-modal="true" aria-label="Nieuw vast actief"><div class="wv-kop wv-kop-smal"><button class="btn btn-text" aria-label="Sluiten">✕</button><h4>Nieuw vast actief</h4><span class="muted" aria-hidden="true">2/4</span></div><div class="wv-band">${stapper(["Basis", "Afschrijving", "Controle"], 2, "chips")}</div><div class="wv-inhoud"><p class="muted">Het venster vult het scherm; de voet blijft staan.</p></div><div class="wv-voet"><span><button class="btn btn-text">Annuleren</button></span><span><button class="btn btn-primary">Volgende</button></span></div></div>`,
      ),
      staat("Ingebed: stap 1", `<div class="wizard">${stapper(["Basis", "Afschrijving", "Btw", "Controle"], 1, "cards")}<p class="muted">Vul de basisgegevens in.</p><div class="form-footer"><button class="btn btn-text">Annuleren</button><button class="btn btn-primary">Volgende: Afschrijving</button></div></div>`),
      staat("Ingebed: stap 2", `<div class="wizard">${stapper(["Basis", "Afschrijving", "Btw", "Controle"], 2, "cards")}<p class="muted">Kies de afschrijvingsmethode.</p><div class="form-footer"><button class="btn btn-secondary">Vorige</button><button class="btn btn-primary">Volgende: Btw</button></div></div>`),
      staat("Ingebed met voortgang", `<div class="wizard">${stapper(["Basis", "Afschrijving", "Controle"], 2, "compact")}${voortgang(66, "Voortgang van de wizard", "", ' aria-valuetext="stap 2 van 3"')}<p class="muted">Stap 2 van 3</p><div class="form-footer"><button class="btn btn-secondary">Vorige</button><button class="btn btn-primary">Volgende: Controle</button></div></div>`),
    ],
    verbeterpunten: ["Een `onVoltooien`-callback die de laatste stap als submit behandelt.", "Een `validatie`-slot per stap zodat de voet weet wanneer Volgende uit moet.", "Een `concept bewaren`-actie in de voet.", "25-11-2026: `WizardVenster` en `weergave` (venster standaard), met focusval, Escape, `aria-modal`, vervaagde deklaag en schermvullend op een telefoon."],
  }),
);

// 21. Stapper
secties.push(
  sectie({
    id: "stapper",
    titel: "Stapper",
    doel: "Eén stapper voor alle meerstapsformulieren. De actieve stap draagt aria-current, een afgeronde stap toont een vinkje én tekst voor de schermlezer; kleur is nooit de enige drager.",
    props: [
      ["stappen", "readonly string[]", "Namen."],
      ["huidig", "number", "1-gebaseerd."],
      ["label", "string", "Toegankelijke naam."],
      ["onKies", "(n) => void", "Alleen dan zijn stappen knoppen."],
      ["vrijKiesbaar", "boolean", "Ook nog niet bezochte stappen."],
      ["afgerond", "readonly number[]", "Echt afgeronde stappen."],
      ["variatie", '"compact" | "cards" | "chips"', "Vorm."],
      ["horizontaalScrollend", "boolean", "Laat de stapper op elk formaat horizontaal scrollen."],
      ["fouten", "readonly number[]", "Stappen met een fout; pictogram én tekst."],
      ["compacteTeller", "boolean", "Toont op een smal scherm 2/4 in plaats van de naam."],
    ],
    staten: [
      staat("Compact", stapper(["Een", "Twee", "Drie"], 2, "compact")),
      staat("Cards", stapper(["Een", "Twee", "Drie"], 2, "cards")),
      staat("Chips", stapper(["Een", "Twee", "Drie"], 2, "chips")),
      staat("Afgerond", stapper(["Een", "Twee", "Drie"], 3, "compact")),
      staat("Zonder kiezen", stapper(["Een", "Twee", "Drie"], 2, "readonly"), "Informatief: geen knoppen."),
    ],
    verbeterpunten: ["Een `horizontaalScrollend`-optie die ook op desktop werkt.", "Een `fout`-markering per stap.", "Een `compacteTeller` voor smalle schermen."],
  }),
);

// 22. Voortgangsbalk
secties.push(
  sectie({
    id: "voortgangsbalk",
    titel: "Voortgangsbalk",
    doel: "Voortgang met role=progressbar en aria-valuenow/min/max. Zonder bekend totaal ontbreekt aria-valuenow, zoals WAI-ARIA voorschrijft.",
    props: [
      ["label", "string", "Toegankelijke naam."],
      ["percentage", "number | null", "0–100 of null voor onbepaald."],
      ["waardetekst", "string", "Voorgelezen waarde."],
      ["grootte", '"normaal" | "groot"', "24 px of 10 px."],
      ["streepjes", "boolean", "Bewegende strepen; respecteert de animatievoorkeur."],
      ["toon", '"primair" | "aandacht"', "Kleur."],
    ],
    staten: [
      staat("0%", voortgang(0, "Voortgang")),
      staat("34%", voortgang(34, "Voortgang")),
      staat("100%", voortgang(100, "Voortgang")),
      staat("Onbepaald", voortgang(null, "Voortgang"), "Zonder bekend totaal ontbreekt `aria-valuenow`."),
      staat("Aandacht", voortgang(60, "Voortgang met aandacht", "attention")),
    ],
    verbeterpunten: ["Een `stappen`-variant met markers.", "Een `schatting`-regel (nog 2 minuten).", "Een `annuleer`-knop in de balk."],
  }),
);

// 22a2. Lijstregel met pictogramvlak en Onderbalk (PodiumNext, PODIUMNEXT-WERKLIJST-1 en PODIUMNEXT-ONDERBALK-1, 12-12-2026)
const pvlak = (toon, teken) => {
  const stijl = {
    ai: "border:1px dashed var(--pn-ai-rand,#7c3aed);background:var(--pn-ai-vlak,#f5f3ff);color:var(--pn-ai,#6d28d9)",
    kritiek: "background:var(--status-kritiek-vlak,#fef2f2);color:var(--status-kritiek-tekst,#991b1b)",
    aandacht: "background:var(--status-aandacht-vlak,#fffbeb);color:var(--status-aandacht-tekst,#92400e)",
    gewoon: "background:color-mix(in srgb,var(--primary) 10%,transparent);color:var(--primary)",
  }[toon];
  return `<span aria-hidden="true" style="display:inline-flex;width:36px;height:36px;align-items:center;justify-content:center;border-radius:8px;flex-shrink:0;${stijl}">${teken}</span>`;
};
const werkregel = (toon, teken, label, sub, badge) =>
  `<li style="border-bottom:1px solid var(--outline-variant);padding:8px 0;list-style:none"><div style="display:flex;gap:8px;align-items:center">${pvlak(toon, teken)}<div style="flex:1;min-width:0"><div>${label}</div><div style="font-size:.8rem;color:var(--on-surface-variant)">${sub}</div></div>${badge}<span aria-hidden="true" style="color:var(--on-surface-variant)">›</span></div></li>`;
// 22a. Lijstregel (ONTWERP-CIJFERVELD-B, 02-12-2026)
const lijstregel = (label, rechts, sub = "", balk = null) =>
  `<li style="border-bottom:1px solid var(--outline-variant);padding:8px 0;list-style:none"><div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline"><div><div>${label}</div>${sub ? `<div style="font-size:.8rem;color:var(--on-surface-variant)">${sub}</div>` : ""}</div>${rechts}</div>${balk === null ? "" : `<div style="display:flex;gap:8px;align-items:center;margin-top:4px"><div style="flex:1">${voortgang(balk, `${balk}% gereed`)}</div><span style="font-size:.8rem;color:var(--on-surface-variant)">${balk}% gereed</span></div>`}</li>`;
const lijst = (inhoud) => `<ul class="card compact" style="max-width:360px;margin:0;padding:4px 16px">${inhoud}</ul>`;
const getal = (n) => `<span style="font-weight:600;font-variant-numeric:tabular-nums">${n}</span>`;
secties.push(
  sectie({
    id: "lijstregel",
    titel: "Lijstregel",
    doel: "Eén regel in een kaartlijst: links een label (met optionele subtekst), rechts een statuslabel of een getal, een scheidingslijn tussen de regels en optioneel een voortgangsbalk. Voor werkvoorraad, signalen, termijnen en dossiers op de werkomgevingsdashboards (ONTWERP-CIJFERVELD-B). Rekent niets; het getal komt van de aanroeper.",
    props: [
      ["label", "ReactNode", "De tekst links."],
      ["subtekst", "ReactNode", "Kleinere regel onder het label."],
      ["getal", "ReactNode", "Getal rechts in tabelcijfers; niet getoond met `badge`."],
      ["badge", "{ toon, tekst }", "Statuslabel rechts (pictogram, tekst en kleur)."],
      ["voortgang / voortgangLabel", "number / string", "Voortgangsbalk onder de regel, met naam en tekst ernaast."],
      ["element", '"li" | "div"', "`li` binnen een lijst."],
      ["pictogram / pictogramToon", 'ReactNode / "gewoon" | "ai" | "kritiek" | "aandacht"', "Pictogramvlak links (werklijst)."],
    ],
    staten: [
      staat("Met getal", lijst(lijstregel("Ongeboekte bankmutaties", getal(47)) + lijstregel("Scans in de inbox", getal(12)))),
      staat("Met statuslabel", lijst(lijstregel("Btw-controle blokkeert", `<span class="badge badge-kritiek">✕ 2 klanten</span>`) + lijstregel("Ongeboekte bankmutaties &gt; 30 dagen", `<span class="badge badge-aandacht">⚠ 3 klanten</span>`))),
      staat("Met voortgang", lijst(lijstregel("Bakkerij De Zon B.V.", `<span class="badge badge-info">i bij u</span>`, "2025 · Beoordeling", 72))),
      staat("Met pictogramvlak (werklijst)", lijst(werkregel("ai", "✦", "3 voorstellen wachten op uw akkoord", "Voorstel beoordelen", `<span class="badge badge-info">i Info</span>`) + werkregel("kritiek", "◷", "Btw-aangifte 4e kwartaal", "Termijn", `<span class="badge badge-kritiek">✕ Blokkerend</span>`) + werkregel("gewoon", "⌂", "12 bankregels wachten", "Bankregels koppelen", `<span class="badge badge-aandacht">⚠ Aandacht</span>`)), "PodiumNext-werklijst: AI paars gestippeld, te laat rood, hulp nodig amber, gewoon licht primair. Het vlak is versiering; de tekst draagt de betekenis. Met `pijl` een pijl rechts als teken dat de regel doorklikt; op een smal scherm staat het statuslabel onder de titel."),
      staat("Leeg getal", lijst(lijstregel("Afgewezen deze week", getal(0))), "Een nul is een echte waarde; ontbreekt de bron, dan toont het scherm een melding in plaats van de regel."),
    ],
    verbeterpunten: ["Gebouwd 02-12-2026; ontworpen door Claude, akkoord operator 02-12-2026 (design/REVIEW.md)."],
  }),
);

const onderbalkDoel = (label, teken, { actief = false, nadruk = false } = {}) =>
  `<li style="flex:1;display:flex;justify-content:center;list-style:none"><a href="#onderbalk" ${actief ? 'aria-current="page"' : ""} style="display:flex;flex-direction:column;align-items:center;gap:2px;min-width:44px;min-height:44px;padding:4px;text-decoration:none;color:var(--on-surface-variant)"><span aria-hidden="true" style="display:flex;width:56px;height:32px;align-items:center;justify-content:center;border-radius:999px;${actief ? "background:var(--secondary-container);color:var(--on-secondary-container);" : ""}${nadruk ? "box-shadow:0 0 0 2px var(--primary);" : ""}">${teken}</span><span style="font-size:.75rem;${actief ? "font-weight:600;color:var(--on-surface)" : ""}">${label}</span></a></li>`;
const onderbalk = (actief) =>
  `<nav aria-label="Snelle navigatie" style="max-width:400px;border-top:1px solid var(--outline-variant);background:var(--surface-container-lowest)"><ul style="display:flex;margin:0;padding:4px 8px">${onderbalkDoel("Overzicht", "▦", { actief: actief === 0 })}${onderbalkDoel("Scannen", "⇩", { actief: actief === 1 })}${onderbalkDoel("Code", "✦", { actief: actief === 2, nadruk: true })}${onderbalkDoel("Hub", "✉", { actief: actief === 3 })}${onderbalkDoel("Meer", "≡")}</ul></nav>`;
secties.push(
  sectie({
    id: "onderbalk",
    titel: "Onderbalk",
    doel: "Navigatie onderaan op smalle schermen (tot 1024 px; PodiumNext, PODIUMNEXT-ONDERBALK-1): hoogstens vijf bestemmingen met pictogram en label. Code staat in het midden met een rand en opent de assistentpagina; Meer opent het hoofdmenu. Het huidige scherm heeft een gevuld vlak en `aria-current`; elk doel is minstens 44 px; de balk houdt ruimte vrij voor de veilige zone onderaan.",
    props: [
      ["label", "string", "Naam van het navigatiegebied."],
      ["bestemmingen", "OnderbalkBestemming[]", "Hoogstens vijf; meer geeft een fout."],
      ["bestemming.href / onKies", "string / () => void", "Link, of een knop (Meer) met `uitgeklapt` en `bestuurt`."],
      ["bestemming.actief", "boolean", "Huidig scherm (`aria-current=\"page\"`)."],
      ["bestemming.nadruk", "boolean", "De middelste bestemming (Code), met rand."],
    ],
    staten: [
      staat("Overzicht actief", onderbalk(0)),
      staat("Code actief", onderbalk(2), "Code heeft altijd een rand; actief krijgt het gevulde vlak erbij."),
      staat("Scannen actief", onderbalk(1)),
      staat("Hub actief", onderbalk(3)),
      staat("Zonder actief scherm", onderbalk(-1), "Bijvoorbeeld op een scherm dat via Meer is geopend."),
    ],
    verbeterpunten: ["Een teller per bestemming (bijvoorbeeld wachtende scans), met de teller ook als tekst."],
  }),
);
// 22b. Kerncijfer
secties.push(
  sectie({
    id: "kerncijfer",
    titel: "Kerncijfer",
    doel: "Eén getal dat telt, met label, verandering en een korte lijn: voor het dashboard en de bovenkant van lijstschermen. Het getal komt van de rekenkern; dit onderdeel rekent niets uit.",
    props: [
      ["label", "string", "Wat het getal is."],
      ["waarde", "ReactNode", "Meestal een `Bedrag` met variant `kerncijfer`."],
      ["context", "ReactNode", "Regel eronder: periode of toelichting."],
      ["trend", "{ tekst, richting, beoordeling }", "Statuslabel met pijl; `beoordeling` goed, slecht of neutraal."],
      ["reeks", "number[]", "Korte lijn rechtsboven; alleen versiering, `aria-hidden`."],
      ["href", "string", "Maakt het hele vlak een link (alleen bij `tegel`)."],
      ["formaat", '"tegel" | "hero"', "`hero`: het ene getal bovenaan een scherm, groter, met de gloed van het thema en een kop."],
      ["onder", "ReactNode", "Inhoud onder het getal bij `hero`, bijvoorbeeld een `Trendlijn` en een link."],
    ],
    staten: [
      staat("Alleen getal", `<div class="card compact" style="max-width:260px;position:relative"><div style="font-size:.8rem;color:var(--on-surface-variant);font-weight:500">Liquide middelen</div><div style="font-size:1.6rem;font-weight:600;letter-spacing:-.025em;font-variant-numeric:tabular-nums;margin:4px 0">€ 71.023</div><div style="font-size:.8rem;color:var(--on-surface-variant)">bijgewerkt 08:14</div></div>`),
      staat("Met trend", `<div class="card compact" style="max-width:260px;position:relative"><div style="font-size:.8rem;color:var(--on-surface-variant);font-weight:500">Resultaat november</div><div style="font-size:1.6rem;font-weight:600;letter-spacing:-.025em;font-variant-numeric:tabular-nums;margin:4px 0">€ 18.420</div><div style="font-size:.8rem;color:var(--on-surface-variant)"><span class="badge badge-succes">▲ 12,4%</span> t.o.v. oktober</div></div>`),
      staat("Met lijn", `<div class="card compact" style="max-width:260px;position:relative"><div style="font-size:.8rem;color:var(--on-surface-variant);font-weight:500">Omzet dit jaar</div><div style="font-size:1.6rem;font-weight:600;letter-spacing:-.025em;font-variant-numeric:tabular-nums;margin:4px 0">€ 412.860</div><div style="font-size:.8rem;color:var(--on-surface-variant)">t.o.v. 2025</div><svg aria-hidden="true" viewBox="0 0 92 34" style="position:absolute;right:16px;top:16px;width:92px;height:34px" fill="none"><path d="M0 24 L15 21 L30 23 L46 14 L61 16 L76 8 L92 4" stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`),
      staat("Als link", `<div class="card compact" style="max-width:260px;position:relative"><div style="font-size:.8rem;color:var(--on-surface-variant);font-weight:500">Openstaand bij klanten</div><div style="font-size:1.6rem;font-weight:600;letter-spacing:-.025em;font-variant-numeric:tabular-nums;margin:4px 0">€ 36.915</div><div style="font-size:.8rem;color:var(--on-surface-variant)">11 facturen →</div></div>`, "Het hele vlak is klikbaar; de naam van de link is het label."),
      staat("Slechte verandering", `<div class="card compact" style="max-width:260px;position:relative"><div style="font-size:.8rem;color:var(--on-surface-variant);font-weight:500">Kosten</div><div style="font-size:1.6rem;font-weight:600;letter-spacing:-.025em;font-variant-numeric:tabular-nums;margin:4px 0">€ 28.780</div><div style="font-size:.8rem;color:var(--on-surface-variant)"><span class="badge badge-kritiek">▲ 4%</span> hoger dan vorig jaar</div></div>`, "Een stijgende kostenpost is rood; pijl en tekst blijven, dus de status is niet alleen kleur."),
    ],
    verbeterpunten: ["Een meterbalkje voor opbouw (bijvoorbeeld de ouderdom van openstaande posten)."],
  }),
);

// 22d. Vingerafdruk
secties.push(
  sectie({
    id: "vingerafdruk",
    titel: "Vingerafdruk",
    doel: "De vingerafdruk van een publieke sleutel om op twee schermen te vergelijken: 64 hextekens in 16 groepen van vier (MP-B1, VINGERAFDRUK-1a). Breed twee regels van acht, op een smal scherm vier regels van vier. Het onderdeel toont alleen; de waarde komt van de aanroeper.",
    props: [
      ["waarde", "string", "De vingerafdruk als hex; spaties en streepjes tellen niet mee. Gebruik `base64urlNaarHex` voor een base64url-waarde."],
      ["label", "string", "Toegankelijke naam van de groep, bijvoorbeeld *Code van deze computer*."],
      ["className", "string", "Extra afstand, bijvoorbeeld `mt-1`."],
    ],
    staten: [
      staat("Breed", `<div role="group" aria-label="Code van deze computer" style="border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:12px;font-family:var(--mono);font-variant-numeric:tabular-nums"><p style="margin:0">3f9a 71c2 08de b4e5 9a10 c7f3 552b e81d</p><p style="margin:0">a0c4 6e9f 13b7 d2a8 f05e 7c91 4b36 e2d0</p></div>`),
      staat("Smal scherm", `<div role="group" aria-label="Code van deze computer" style="border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:12px;font-family:var(--mono);font-variant-numeric:tabular-nums"><p style="margin:0">3f9a 71c2 08de b4e5</p><p style="margin:0">9a10 c7f3 552b e81d</p><p style="margin:0">a0c4 6e9f 13b7 d2a8</p><p style="margin:0">f05e 7c91 4b36 e2d0</p></div>`, "Onder 640 px komt elke helft van vier groepen op een eigen regel."),
      staat("Twee codes onder elkaar", `<p class="label">Code van deze computer</p><div role="group" aria-label="Code van deze computer" style="border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:12px;font-family:var(--mono);font-variant-numeric:tabular-nums"><p style="margin:0">3f9a 71c2 08de b4e5 9a10 c7f3 552b e81d</p><p style="margin:0">a0c4 6e9f 13b7 d2a8 f05e 7c91 4b36 e2d0</p></div><p class="label" style="margin-top:12px">Code van de werkomgeving</p><div role="group" aria-label="Code van de werkomgeving" style="border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:12px;font-family:var(--mono);font-variant-numeric:tabular-nums"><p style="margin:0">c81e 4d07 92fa 3b6c e5a1 0f48 d7b2 693e</p><p style="margin:0">15ac f2d9 8e30 b74f 06c5 a9e2 3d18 7f61</p></div>`, "Zoals in het venster *Apparaat vergelijken* (VINGERAFDRUK-1b)."),
      staat("Selecteren", `<div role="group" aria-label="Code van deze computer" style="border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:12px;font-family:var(--mono);font-variant-numeric:tabular-nums"><p style="margin:0">3f9a 71c2 08de b4e5 9a10 c7f3 552b e81d</p><p style="margin:0">a0c4 6e9f 13b7 d2a8 f05e 7c91 4b36 e2d0</p></div>`, "Elke regel is in één keer te selecteren (`select-all`)."),
      staat("Kortere waarde", `<div role="group" aria-label="Korte code" style="border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:12px;font-family:var(--mono)"><p style="margin:0">abcd ef12</p></div>`, "Een kortere waarde wordt getoond zoals zij is; het component vult niets aan."),
    ],
    verbeterpunten: ["Een kopieerknop naast het blok (de `Knop` met `kopieerWaarde` bestaat al).", "De Hub-variant `gemeenschap/e2ee/Vingerafdruk` op dit component laten aansluiten."],
  }),
);

// 22e. Herstelsleutel
secties.push(
  sectie({
    id: "herstelsleutel",
    titel: "Herstelsleutel",
    doel: "De herstelsleutel van een werkomgeving op het herstelblad (VINGERAFDRUK-1j): acht genummerde groepen van vier tekens en een controlegroep, drie per regel. De controlegroep is gemarkeerd met een gestippelde scheiding, een gedempte kleur en het woord *controle*. Het onderdeel toont alleen; de waarde komt van de aanroeper.",
    props: [
      ["waarde", "string", "De sleutel, bijvoorbeeld `7K3M-Q9XT-…-4TQ9`; streepjes en spaties tellen niet mee. De laatste groep is de controlegroep."],
      ["label", "string", "Toegankelijke naam van de groep, bijvoorbeeld *Herstelsleutel, acht groepen en een controlegroep*."],
      ["groepWoord", "string", "Het woord voor een genummerde groep; standaard *groep*."],
      ["controleWoord", "string", "Het woord voor de controlegroep; standaard *controle*."],
      ["className", "string", "Extra afstand, bijvoorbeeld `mt-1`."],
    ],
    staten: [
      staat("Standaard", `<div role="group" aria-label="Herstelsleutel" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px 8px;max-width:320px;border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:14px 12px"><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 1</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">7K3M</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 2</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">Q9XT</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 3</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">2BR4</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 4</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">HW8P</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 5</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">C6ZD</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 6</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">1NF5</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 7</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">V0GE</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 8</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">J7SA</span></p><p style="margin:0;text-align:center;border-left:1px dashed var(--outline)"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">controle</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em;color:var(--on-surface-variant)">4TQ9</span></p></div>`),
      staat("In het venster", `<p class="label">Herstelblad bewaren</p><div role="group" aria-label="Herstelsleutel" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px 8px;max-width:320px;border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:14px 12px"><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 1</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">7K3M</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 2</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">Q9XT</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 3</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">2BR4</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 4</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">HW8P</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 5</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">C6ZD</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 6</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">1NF5</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 7</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">V0GE</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 8</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">J7SA</span></p><p style="margin:0;text-align:center;border-left:1px dashed var(--outline)"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">controle</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em;color:var(--on-surface-variant)">4TQ9</span></p></div><p class="muted" style="font-size:.8rem;margin-top:8px">De sleutel bevat nooit de letters I, L, O of U.</p>`, "Zoals in het venster *Herstelblad bewaren* van *Apparaten en versleuteling*."),
      staat("Smal scherm", `<div style="max-width:300px"><div role="group" aria-label="Herstelsleutel" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px 8px;max-width:320px;border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:14px 12px"><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 1</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">7K3M</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 2</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">Q9XT</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 3</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">2BR4</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 4</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">HW8P</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 5</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">C6ZD</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 6</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">1NF5</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 7</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">V0GE</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 8</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">J7SA</span></p><p style="margin:0;text-align:center;border-left:1px dashed var(--outline)"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">controle</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em;color:var(--on-surface-variant)">4TQ9</span></p></div></div>`, "Ook op 400 px blijven het drie groepen per regel."),
      staat("Selecteren", `<div role="group" aria-label="Herstelsleutel" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px 8px;max-width:320px;border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:14px 12px"><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 1</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">7K3M</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 2</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">Q9XT</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 3</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">2BR4</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 4</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">HW8P</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 5</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">C6ZD</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 6</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">1NF5</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 7</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">V0GE</span></p><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 8</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">J7SA</span></p><p style="margin:0;text-align:center;border-left:1px dashed var(--outline)"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">controle</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em;color:var(--on-surface-variant)">4TQ9</span></p></div>`, "Elke groep is in één keer te selecteren (`select-all`)."),
      staat("Kortere waarde", `<div role="group" aria-label="Korte sleutel" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px 8px;max-width:320px;border:1px solid var(--outline-variant);border-radius:6px;background:var(--surface-lowest);padding:14px 12px"><p style="margin:0;text-align:center"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">groep 1</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em">AAAA</span></p><p style="margin:0;text-align:center;border-left:1px dashed var(--outline)"><span style="display:block;font-size:.72rem;color:var(--on-surface-variant)">controle</span><span style="display:block;font-family:var(--mono);font-size:1.1rem;font-weight:600;letter-spacing:.06em;color:var(--on-surface-variant)">BBBB</span></p></div>`, "Een kortere waarde wordt getoond zoals zij is; de laatste groep heet dan controle."),
    ],
    verbeterpunten: ["Een afdrukopmaak met de naam van de werkomgeving (die levert de sleuteldrager nog niet)."],
  }),
);

// 22c. Trendlijn
secties.push(
  sectie({
    id: "trendlijn",
    titel: "Trendlijn",
    doel: "Het verloop van één cijfer over de tijd als zachte lijn met verloop, vlak en lichtend eindpunt, zonder assen; bij een onvolledige slotmaand (`onvolledig`) gestippeld met een open ring en een Nederlands bijschrift. De waarden staan in een tabel voor schermlezers. Het onderdeel rekent niets uit; de getallen bepalen alleen de hoogte van de lijn.",
    props: [
      ["punten", "{ label, waarde, tekst, onvolledig?, onvolledigLabel? }[]", "`waarde` is de exacte decimale tekst, `tekst` de opgemaakte waarde voor de tabel; `onvolledig` en `onvolledigLabel` markeren een nog lopende slotmaand."],
      ["titel", "string", "Toegankelijke titel en bijschrift van de tabel."],
      ["hoogte", "number", "Hoogte van de tekening in pixels; standaard 140."],
    ],
    staten: [
      staat("Verloop", `<svg viewBox="0 0 800 100" preserveAspectRatio="none" style="width:100%;height:120px;overflow:visible" aria-hidden="true"><defs><linearGradient id="tl-lijn" gradientUnits="userSpaceOnUse" x1="10" x2="790" y1="0" y2="0"><stop offset="0" stop-color="var(--primary)"/><stop offset="1" stop-color="var(--secondary)"/></linearGradient></defs><path d="M10 80 C120 70 200 30 300 50 S480 90 560 40 S700 10 790 30" fill="none" stroke="url(#tl-lijn)" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`),
      staat("Vlakke reeks", `<svg viewBox="0 0 800 100" preserveAspectRatio="none" style="width:100%;height:120px;overflow:visible" aria-hidden="true"><path d="M10 50 L790 50" fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`, "Een gelijk resultaat geeft een rechte lijn in het midden; de gradiënt gebruikt gebruikerscoördinaten zodat de lijn zonder hoogte toch rendert."),
      staat("Minder dan twee punten", `<p class="muted">Er wordt niets getekend: een lijn door één punt zou een verloop suggereren dat er niet is.</p>`),
      staat("Met labels en tabel voor schermlezers", `<figure style="margin:0" aria-label="Omzet per maand 2026 (fictief)"><svg viewBox="0 0 800 100" preserveAspectRatio="none" style="width:100%;height:120px;overflow:visible" aria-hidden="true"><path d="M10 66 C88 62 100 54 166 54 S250 78 322 74 S410 36 478 34 S560 44 634 40 S720 20 790 18" fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><div aria-hidden="true" style="display:flex;justify-content:space-between;font-size:.78rem;color:var(--on-surface-variant)"><span>jan</span><span>feb</span><span>mrt</span><span>apr</span><span>mei</span><span style="font-weight:600;color:var(--on-surface)">jun</span></div><table class="sr-only"><caption>Omzet per maand 2026 (fictief)</caption><thead><tr><th scope="col">Periode</th><th scope="col">Waarde</th></tr></thead><tbody><tr><th scope="row">jan</th><td>€ 12.400</td></tr><tr><th scope="row">jun</th><td>€ 16.300</td></tr></tbody></table></figure>`, "De labels staan onder de lijn en de laatste is vet. De tabel is alleen voor een schermlezer en bevat elke periode met de opgemaakte waarde (hier ingekort)."),
      staat("Lage tekening", `<svg viewBox="0 0 800 100" preserveAspectRatio="none" style="width:100%;height:64px;overflow:visible" aria-hidden="true"><path d="M10 80 C120 70 200 30 300 50 S480 90 560 40 S700 10 790 30" fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`, "Met `hoogte` 64 past de lijn in een tegel naast een kerncijfer; de lijn schaalt mee en blijft even dik."),
    ],
    verbeterpunten: ["Een optionele nulllijn als de reeks door nul loopt.", "Meerdere reeksen, bijvoorbeeld omzet en kosten."],
  }),
);

// 23. FormulierVoet
secties.push(
  sectie({
    id: "formuliervoet",
    titel: "FormulierVoet",
    doel: "De vaste actiebalk onder een formulier of wizard: links secundair (annuleren, vorige), rechts primair (volgende, opslaan).",
    props: [
      ["links", "ReactNode", "Secundaire acties."],
      ["rechts", "ReactNode", "Primaire actie."],
      ["className", "string", "Extra stijl."],
    ],
    staten: [
      staat("Annuleren en opslaan", `<div class="form-footer"><div>${knop("text", "Annuleren")}</div><div>${knop("primary", "Opslaan")}</div></div>`),
      staat("Vorige en volgende", `<div class="form-footer"><div>${knop("secondary", "Vorige")}</div><div>${knop("primary", "Volgende")}</div></div>`),
      staat("Bezig", `<div class="form-footer"><div>${knop("text", "Annuleren")}</div><div><button class="btn btn-primary" disabled><span class="spinner" aria-hidden="true"></span> Opslaan…</button></div></div>`),
      staat("Gevaar", `<div class="form-footer"><div>${knop("secondary", "Annuleren")}</div><div>${knop("danger", "Verwijderen")}</div></div>`),
      staat("Alleen links", `<div class="form-footer"><div>${knop("text", "Terug")}</div><div></div></div>`),
    ],
    verbeterpunten: ["Een `bezig`-prop die alle knoppen in één keer uitschakelt.", "Een `uitleg`-regel links boven de knoppen.", "Een `sticky`-variant op lange formulieren."],
  }),
);

// 23b. Formulierwerkvlak
const werkvlakSectie = (titel, uitleg, velden, extra = "") =>
  `<div class="werkvlak-sectie${extra}" role="group" aria-label="${esc(titel)}"><div><h5>${esc(titel)}</h5><p class="muted">${esc(uitleg)}</p></div><div class="velden">${velden}</div></div>`;
const werkvlakVeld = (label, waarde = "", extra = "") => `<div class="field"><label class="label">${esc(label)}</label><input class="input" value="${esc(waarde)}"${extra}></div>`;
const werkvlak = (inhoud, { omschrijving = "Velden met * zijn verplicht", voet = true, kopActie = "" } = {}) =>
  `<section class="werkvlak" aria-label="Gegevens van de relatie"><div class="werkvlak-kop"><span class="tegel" aria-hidden="true">+</span><div style="flex:1"><h4>Gegevens van de relatie</h4>${omschrijving ? `<p>${esc(omschrijving)}</p>` : ""}</div>${kopActie}</div>${inhoud}${voet ? `<div class="werkvlak-voet"><div class="form-footer" style="border:0;margin:0;padding:0"><div>${knop("text", "Annuleren")}</div><div>${knop("primary", "Opslaan")}</div></div></div>` : ""}</section>`;
secties.push(
  sectie({
    id: "formulierwerkvlak",
    titel: "Formulierwerkvlak en FormulierSectie",
    doel: "Het werkvlak van een gewoon invoerformulier (geen wizard): wit vlak met rand, accentbalk links, getinte kopband en een vaste actiebalk. De secties staan op brede schermen in twee kolommen (titel en uitleg links, velden rechts); de sectie met focus krijgt een lichte tint. Geen modaal venster.",
    props: [
      ["Formulierwerkvlak.titel", "ReactNode", "Naam van het gebied (kop, `aria-labelledby`)."],
      ["omschrijving", "ReactNode | null", 'Standaard "Velden met * zijn verplicht"; `null` laat de regel weg.'],
      ["icoon / kopActies", "ReactNode", "Icoontegel en bediening in de kopband."],
      ["onSubmit / noValidate", "handler / boolean", "Met `onSubmit` is het gebied een `form`; `noValidate` staat standaard aan."],
      ["links / rechts / uitleg / bezig", "ReactNode / boolean", "Inhoud van de vaste actiebalk (`FormulierVoet`); zonder deze props geen balk."],
      ["FormulierSectie.titel / uitleg", "ReactNode", "Groep met als naam de titel; de uitleg staat gedempt eronder."],
      ["FormulierSectie.kolommen", "1 | 2 | 3", "Veldenraster rechts vanaf `sm`; standaard 2."],
    ],
    staten: [
      staat("Standaard", werkvlak(werkvlakSectie("Algemeen", "Basisgegevens en soort relatie.", werkvlakVeld("Naam *", "Bakkerij De Eenvoud BV") + werkvlakVeld("KvK-nummer")) + werkvlakSectie("Adres", "Vestigingsadres voor offertes en facturen.", werkvlakVeld("Straat en huisnummer *", "Keizersgracht 421") + werkvlakVeld("Plaats *", "Amsterdam")))),
      staat("Sectie met focus", werkvlak(werkvlakSectie("Algemeen", "Basisgegevens en soort relatie.", werkvlakVeld("Naam *", "Bakkerij De Eenvoud BV", " style=\"border:2px solid var(--secondary);box-shadow:0 0 0 4px color-mix(in srgb, var(--secondary) 20%, transparent)\"") + werkvlakVeld("KvK-nummer"), " focus") + werkvlakSectie("Adres", "Vestigingsadres voor offertes en facturen.", werkvlakVeld("Straat en huisnummer *")))),
      staat("Veld met fout", werkvlak(werkvlakSectie("Adres", "Vestigingsadres voor offertes en facturen.", `<div class="field"><label class="label">Postcode *</label><input class="input" value="1016EK" aria-invalid="true" style="border:2px solid var(--error)"><p class="error">Vul een geldige postcode in, bijvoorbeeld 1234 AB.</p></div>` + werkvlakVeld("Plaats *", "Amsterdam")))),
      staat("Zonder omschrijving en balk", werkvlak(werkvlakSectie("Algemeen", "Basisgegevens.", werkvlakVeld("Naam *")), { omschrijving: "", voet: false })),
      staat("Met kopactie", werkvlak(werkvlakSectie("Algemeen", "Basisgegevens.", werkvlakVeld("Naam *", "Bakkerij De Eenvoud BV")), { kopActie: knop("secondary", "Hulp") })),
    ],
  }),
);

// 24. Dialoog
secties.push(
  sectie({
    id: "dialoog",
    titel: "Dialoog",
    doel: "Modaal venster op Radix: focusval, Esc, focusherstel, role=dialog en aria-modal. Alleen gebruiken waar de UI-spec een venster toestaat.",
    props: [
      ["open / onOpenChange", "boolean / (open) => void", "Besturing."],
      ["titel", "string", "Verplichte toegankelijke naam."],
      ["ondertitel", "ReactNode", "Korte uitleg."],
      ["children / voet", "ReactNode", "Inhoud en acties."],
      ["formaat", '"normaal" | "groot"', "56 rem of bijna het hele scherm."],
      ["focusOpTitel / focusNaSluiten", "boolean / () => HTMLElement | null", "Focusgedrag."],
      ["icoon / label", "ReactNode / string", "Icoonvlak en klein label in de kop."],
      ["accent", "boolean", "De 2px accentlijn onder de kop; standaard aan."],
      ["sluitOpEscape", "boolean", "Zet Escape uit bij een lang, niet-bewaard formulier."],
      ["variant", '"venster" | "zijpaneel" | "lade"', "Modaal venster, niet-modaal zijpaneel of een lade die van onderen omhoog schuift."],
    ],
    staten: [
      staat("Standaard open", dialoog("Factuur verwijderen", "<p>Weet u zeker dat u deze factuur wilt verwijderen?</p>", `${knop("secondary", "Annuleren")}${knop("danger", "Verwijderen")}`)),
      staat("Met ondertitel", `<div class="dialog" role="dialog" aria-modal="true" aria-label="AI instellen"><div class="dialog-head"><div><h4>AI instellen</h4><p class="muted">Stap 1 van 2</p></div><button class="icon-btn" aria-label="Sluiten">×</button></div><div class="dialog-body"><p>Kies een aanbieder.</p></div></div>`),
      staat("Groot", dialoog("Meldingen", `<div class="skeletons"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton short"></div></div>`, "", true)),
      staat("Met voet", dialoog("Rol wijzigen", `<label class="label" for="dialoog-rol">Rol</label><select class="input" id="dialoog-rol"><option>Boekhouder</option><option>Lezer</option></select>`, `${knop("secondary", "Annuleren")}${knop("primary", "Opslaan")}`)),
      staat("Als lade", `<div class="dialog" role="dialog" aria-modal="true" aria-label="Bewaargeschiedenis"><div class="dialog-head"><div><h4>Bewaargeschiedenis</h4><p class="muted">Wat in deze sessie automatisch is bewaard en wanneer.</p></div><button class="icon-btn" aria-label="Sluiten">×</button></div><div class="dialog-body"><ul class="list"><li>Offerte O-2026-1 — vandaag 14:32</li><li>Relatie Jansen B.V. — vandaag 14:31</li></ul><p class="muted">Deze lijst toont alleen het moment van bewaren.</p></div></div>`),
      staat("Gesloten (trigger)", `<div class="empty"><p class="muted">Het venster is dicht.</p>${knop("secondary", "Venster openen")}</div>`),
    ],
    verbeterpunten: ["Een `bevestig`-variant die een promise teruggeeft (bevestigVraag bestaat al in de app).", "Een `lade`-voorbeeld met de greep en de animatie in de catalogus zelf.", "Een `sluitOpEscape`-optie voor lange formulieren."],
  }),
);

// 24b. Deklaag (besluit COMPONENT-BEVEILIGING-1, akkoord operator 07-12-2026)
const deklaagVb = (sterkte, venster, extra = "") => `<div class="deklaag-vb${extra}"><div class="deklaag-laag deklaag-${sterkte}" data-deklaag="${sterkte}" aria-hidden="true"></div>${venster}</div>`;
secties.push(
  sectie({
    id: "deklaag",
    titel: "Deklaag",
    doel: "De laag achter een modaal venster, blad of paneel: overlaykleur uit de tokens, frostglas (GLAS-1) en een korte inloop die bij minder beweging uit staat. Niet focusbaar, zonder tekst; sluiten bij een klik regelt het venster. Onderdeel van `Dialoog` (COMPONENT-DIALOOG-DEKLAAG-1): elk modaal venster krijgt hem vanzelf, vast over het hele scherm; een scherm maakt nooit een eigen deklaagklasse. Zelf alleen binnen een Radix-`Dialog.Portal` (bijv. `HulpPaneel`).",
    props: [
      ["sterkte", '"venster" | "blad"', "Venster: `bg-overlay/30`; blad, lade of paneel: `bg-overlay/45`. Standaard venster."],
      ["className", "string", "Extra klassen, bijvoorbeeld `print:hidden`."],
      ["deklaagKlassen(sterkte)", "string", "Dezelfde klassen als losse functie, voor een eigen Radix-overlay."],
      ["…rest", "Dialog.Overlay-props", "Bijvoorbeeld een `data-`attribuut of `ref`."],
    ],
    staten: [
      staat("Venster", deklaagVb("venster", dialoog("Meldingsadres wissen?", "<p>U krijgt dan geen beveiligingsmail meer.</p>", `${knop("secondary", "Annuleren")}${knop("danger", "Wissen")}`))),
      staat("Blad (telefoon)", deklaagVb("blad", dialoog("Verse code nodig", `<div class="field"><label class="label" for="dk-code">Code</label><input class="input" id="dk-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></div>`, `${knop("secondary", "Annuleren")}${knop("primary", "Bevestigen")}`), " deklaag-onder")),
      staat("Minder beweging", deklaagVb("venster", dialoog("Proef", "<p>Bij <code>prefers-reduced-motion</code> verschijnt de laag zonder inloop.</p>", knop("secondary", "Sluiten"))), "Dezelfde laag; alleen de animatie valt weg."),
      staat("Zonder venster (niet-modaal)", `<div class="empty"><p class="muted">Een niet-modaal zijpaneel of zwevend venster heeft geen deklaag.</p></div>`),
      staat("Op het podium", `<div data-weergave="pagina" style="background:var(--podium-pagina, var(--surface));border-radius:var(--podium-venster-radius, 12px);padding:0">${deklaagVb("venster", dialoog("Verse code nodig", "<p>Vul de code van zes cijfers in.</p>", knop("primary", "Bevestigen")))}</div>`),
    ],
    verbeterpunten: ["Gebouwd 07-12-2026 (COMPONENT-BEVEILIGING-1); was de ingebouwde klasse `glas-deklaag` van Dialoog en HulpPaneel."],
  }),
);

// 25. Zoekkeuze
secties.push(
  sectie({
    id: "zoekkeuze",
    titel: "Zoekkeuze",
    doel: "Keuzelijst met zoeken volgens WAI-ARIA combobox: typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit. Alleen een optie uit de lijst kan worden gekozen.",
    props: [
      ["label", "string", "Toegankelijke naam."],
      ["opties", "{waarde,label,zoektekst?}[]", "Kandidaten."],
      ["waarde / onChange", "string / (waarde) => void", "Gekozen waarde."],
      ["placeholder", "string", "Tekst in het lege veld."],
      ["fout", "string | null", "Foutmelding."],
      ["geenResultaat", "string", "Tekst bij nul treffers."],
      ["labelVerborgen", "boolean", "Voor gebruik in een tabelregel."],
      ["max", "number", "Maximaal getoonde opties."],
    ],
    staten: [
      staat("Gesloten", `<div class="field"><label class="label" for="zoek-relatie-1">Relatie</label><input class="input" id="zoek-relatie-1" value="Bakkerij De Korf B.V."></div>`),
      staat("Open", `<div class="combo"><input class="input" role="combobox" aria-label="Relatie" aria-expanded="true" aria-controls="zoek-lijst-1" value=""><div class="combo-list" id="zoek-lijst-1" role="listbox"><div class="combo-option" role="option">Bakkerij De Korf B.V.</div><div class="combo-option" role="option">Zon B.V.</div><div class="combo-option" role="option">Appel B.V.</div></div></div>`),
      staat("Met zoekterm", `<div class="combo"><input class="input" role="combobox" aria-label="Relatie" aria-expanded="true" aria-controls="zoek-lijst-2" value="kor"><div class="combo-list" id="zoek-lijst-2" role="listbox"><div class="combo-option active" role="option" aria-selected="true">Bakkerij De Korf B.V.</div></div></div>`),
      staat("Geen resultaat", `<div class="combo"><input class="input" role="combobox" aria-label="Relatie" aria-expanded="true" aria-controls="zoek-lijst-3" value="xyz"><div class="combo-list" id="zoek-lijst-3" role="listbox"><div class="combo-option muted" role="option" aria-disabled="true">Geen resultaten</div></div></div>`),
      staat("Gekozen", `<div class="field"><label class="label" for="zoek-relatie-2">Relatie</label><input class="input" id="zoek-relatie-2" value="Bakkerij De Korf B.V."><p class="hint">Gekozen uit de lijst.</p></div>`),
    ],
    verbeterpunten: ["Een `meervoudig`-variant met chips.", "Een `maakNieuw`-optie voor een ontbrekende relatie.", "Een `recent`-groep bovenaan."],
  }),
);

// 26. Keuzekaarten
secties.push(
  sectie({
    id: "keuzekaarten",
    titel: "Keuzekaarten",
    doel: "Keuzekaarten als echte radiogroep: fieldset en legend, native radio's, pijltoetsen en een selectie die niet alleen met kleur zichtbaar is.",
    props: [
      ["legenda / naam", "string", "Groepslabel en radiogroepnaam."],
      ["keuzes", "Keuze<T>[]", "waarde, titel, inhoud, label, ondertitel, pillen, uitgeschakeld."],
      ["waarde / onChange", "T / (waarde) => void", "Selectie."],
      ["kolommen", "1 | 3", "Lay-out."],
    ],
    staten: [
      staat("Drie opties", `<fieldset class="choices"><legend>Boekingsmethode</legend><div class="choice-grid"><label class="choice"><input type="radio" name="a"> <strong>Vier stappen</strong><p class="muted">Eerst bruto op 2310.</p></label><label class="choice"><input type="radio" name="a"> <strong>Netto op 2310</strong><p class="muted">Direct netto.</p></label><label class="choice"><input type="radio" name="a"> <strong>Zelf boeken</strong><p class="muted">Handmatig.</p></label></div></fieldset>`),
      staat("Gekozen", `<label class="choice selected"><input type="radio" checked> <strong>Vier stappen</strong><span class="pill">Gekozen</span><p class="muted">Eerst bruto op 2310.</p></label>`),
      staat("Uitgeschakeld", `<label class="choice disabled"><input type="radio" disabled> <strong>Zelf boeken</strong><p class="muted">Niet beschikbaar voor deze administratie.</p></label>`),
      staat("Met fout", `<fieldset class="choices"><legend>Boekingsmethode</legend><label class="choice"><input type="radio"> <strong>Vier stappen</strong></label><p class="error">Kies een methode.</p></fieldset>`),
      staat("Eén kolom", `<fieldset class="choices"><legend>Boekingsmethode</legend><div class="choice-grid one"><label class="choice"><input type="radio"> <strong>Vier stappen</strong></label><label class="choice"><input type="radio"> <strong>Netto op 2310</strong></label></div></fieldset>`),
    ],
    verbeterpunten: ["Een `aanbevolen`-markering met uitleg.", "Een `vergelijking`-regel per kaart.", "Een `compact`-variant voor instellingen."],
  }),
);

// 27. AI-knoppen
secties.push(
  sectie({
    id: "ai-knoppen",
    titel: "AiToverknop",
    doel: "De AI-knop naast een veld of blok. De router bepaalt de toestand en de uitleg; de knop rekent niets en boekt niets. De uitgeschakelde knop blijft focusbaar met aria-disabled.",
    props: [
      ["AiToverknop.functie", "AiFunctieCode", "Welke AI-functie."],
      ["AiToverknop.label / watAiDoet", "string", "Zichtbaar label en uitleg."],
      ["AiToverknop.toestand", "AiKnopweergave", "ingeschakeld, bezig, voorstel_klaar, hulp_nodig, offline enz."],
      ["AiToverknop.bestemming", "AiBestemmingLabel", "Waar de gegevens heen gaan."],
      ["AiToverknop.onStart", "() => void", "Start de taak."],
    ],
    staten: [
      staat("Beschikbaar", `<button class="ai-btn">✨ Voorstel maken</button>`),
      staat("Bezig", `<button class="ai-btn busy" aria-busy="true"><span class="spinner" aria-hidden="true"></span> Bezig…</button>`),
      staat("Uit met reden", `<button class="ai-btn off" aria-disabled="true">✨ Voorstel maken</button><p class="note">AI is nog niet ingesteld. <a href="#">AI instellen</a></p>`),
      staat("Voorstel klaar", `<button class="ai-btn klaar">✨ Voorstel bekijken</button>`),
      staat("Alleen desktop", `<button class="ai-btn off" aria-disabled="true">✨ Voorstel maken</button><p class="note">Deze functie werkt alleen in de desktop-app.</p>`),
    ],
    verbeterpunten: ["Een `compact`-variant voor in een tabelregel.", "Een `voortgang`-regel tijdens lange taken.", "Een `waarom`-popover die de bestemming en de gebruikte gegevens toont."],
  }),
);

// 28. TipPromptKaart
secties.push(
  sectie({
    id: "tipprompt",
    titel: "TipPromptKaart",
    doel: "Onopvallende tip- of partnerkaart met een label, titel, beschrijving, optionele actie en een uitklapbare uitleg. Sluiten en partner uitzetten zijn expliciete acties.",
    props: [
      ["id / label / titel / beschrijving", "string", "Inhoud."],
      ["actieTekst / actieUrl / actieHostTekst", "string", "Doorklik en bestemming."],
      ["onActieClick / actieExtern", "() => void / boolean", "Openen in de systeembrowser."],
      ["uitleg", "TipPromptUitleg", "Waarom zie ik dit?"],
      ["onDismiss / sluitLabel", "(id) => void / string", "Sluiten."],
      ["onPartnerUitzetten / onAllesUitzetten / onRapporteren", "() => void", "Extra acties."],
    ],
    staten: [
      staat("Standaard", `<aside class="tip"><p class="kicker">Partneraanbod</p><h4>Boekhoudsoftware voor uw branche</h4><p class="muted">Een aanbieding van een partner.</p><button class="btn btn-secondary">Bekijken</button></aside>`),
      staat("Met actiehost", `<aside class="tip"><p class="kicker">Partneraanbod</p><h4>Boekhoudsoftware voor uw branche</h4><p class="muted">Opent partner.nl in uw browser.</p><button class="btn btn-secondary">Bekijken ↗</button></aside>`),
      staat("Uitleg open", `<aside class="tip"><p class="kicker">Partneraanbod</p><h4>Boekhoudsoftware voor uw branche</h4><details open><summary>Waarom zie ik dit?</summary><p class="muted">Deze tip past bij uw branche en regio.</p></details></aside>`),
      staat("Met partner uitzetten", `<aside class="tip"><p class="kicker">Partneraanbod</p><h4>Boekhoudsoftware voor uw branche</h4><div class="tip-actions"><button class="btn btn-secondary">Bekijken</button><button class="btn btn-text">Deze partner niet meer tonen</button></div></aside>`),
      staat("Gesloten", `<div class="empty"><p class="muted">De tip is gesloten.</p></div>`),
    ],
    verbeterpunten: ["Een `compact`-variant voor in een zijbalk.", "Een `gelezen`-status die niet opnieuw opduikt.", "Een `rapporteer`-formulier in de kaart."],
  }),
);

// 29. BannerKaart
secties.push(
  sectie({
    id: "bannerkaart",
    titel: "BannerKaart",
    doel: "Advertentiekaart met een plaatshouderbeeld, label Advertentie, titel, actie en uitleg. Een vertoning wordt hoogstens één keer per mount gemeten.",
    props: [
      ["id / label / titel", "string", "Inhoud."],
      ["afbeelding", "BannerAfbeelding", "Plaatshouder 1–3."],
      ["afbeeldingAlt", "string", "Alternatieve tekst."],
      ["actieTekst / actieHostTekst / onActieClick", "string / () => void", "Doorklik."],
      ["uitleg", "TipPromptUitleg", "Waarom zie ik dit?"],
      ["onDismiss", "(id) => void", "Sluiten."],
    ],
    staten: [
      staat("Standaard", `<aside class="banner"><div class="banner-img">1200 × 300</div><p class="kicker">Advertentie</p><h4>Boekhoudsoftware voor uw branche</h4><button class="btn btn-secondary">Bekijken</button></aside>`),
      staat("Met bestemming", `<aside class="banner"><div class="banner-img">1200 × 300</div><p class="kicker">Advertentie</p><h4>Boekhoudsoftware voor uw branche</h4><p class="muted">Opent de website van de adverteerder in uw browser.</p><button class="btn btn-secondary">Bekijken ↗</button></aside>`),
      staat("Uitleg open", `<aside class="banner"><div class="banner-img">1200 × 300</div><details open><summary>Waarom zie ik dit?</summary><p class="muted">Deze advertentie past bij uw doelgroep.</p></details></aside>`),
      staat("Telefoon", `<aside class="banner phone"><div class="banner-img">400 × 200</div><p class="kicker">Advertentie</p><h4>Boekhoudsoftware</h4><button class="btn btn-secondary">Bekijken</button></aside>`),
      staat("Gesloten", `<div class="empty"><p class="muted">De banner is gesloten.</p></div>`),
    ],
    verbeterpunten: ["Een `video`-variant met een poster.", "Een `carrousel` voor meerdere banners.", "Een `vertoningslimiet` die zichtbaar is voor de gebruiker."],
  }),
);

// 30. HulpPaneel en Schermhulp
secties.push(
  sectie({
    id: "hulp",
    titel: "HulpPaneel en Schermhulp",
    doel: "Het hulppaneel is een niet-modaal zijpaneel met korte uitleg en een uitklapbare lange uitleg. Schermhulp is de vaste hulp bij een scherm: velden, regels en let-op-punten.",
    props: [
      ["HulpPaneel.open / onOpenChange", "boolean / (open) => void", "Besturing."],
      ["HulpPaneel.titel / kort / uitgebreid", "string / string / string[]", "Inhoud als alinea's."],
      ["HulpPaneel.inhoud", "Schermhulpinhoud | SchermhulpLader", "Dezelfde inhoud als Schermhulp (velden, regels, let op) of luie lader; heeft voorrang op kort en uitgebreid."],
      ["HulpPaneel.weergave", '"zwevend" | "ingebed" | "modaal"', "Ingebed vanaf 80rem, zwevend blad (min(24rem, 100vw)) tussen 48rem en 80rem, modaal onder 48rem (useSchaalMedia)."],
      ["HulpPaneel.terugNaar", "RefObject<HTMLElement>", "Focus terug."],
      ["HulpPaneel.meta", "{ tekst, status? }", "Versie, datum en status van de tekst (HULP-8), bijvoorbeeld `Versie 1 · bijgewerkt 30-11-2026` met `Nog niet gecontroleerd`."],
      ["HulpPaneel.gerelateerd / gerelateerdLabel", "{ id, titel, onOpen }[] / string", "Hoogstens drie verwante hulppagina's (HULP-8)."],
      ["HulpPaneel.terugkoppeling", "HulpTerugkoppeling", "`Was deze uitleg nuttig?` met Ja/Nee, bij Nee een reden, daarna een bedankje; de aanroeper bewaart lokaal (HULP-8)."],
      ["Schermhulp.inhoud", "{kort, velden, regels, letOp?}", "Inhoud."],
      ["Schermhulp.onthoudSleutel", "string", "Onthoudt open/dicht per scherm."],
      ["Schermhulp.niveau", "2 | 3", "Kopniveau."],
    ],
    staten: [
      staat("Paneel open", `<aside class="side-panel"><div class="side-head"><h4>Uitleg</h4><button class="icon-btn" aria-label="Sluiten">×</button></div><p>Wat doet dit scherm?</p><details><summary>Meer uitleg</summary><p class="muted">De uitgebreide uitleg.</p></details></aside>`),
      staat("Paneel dicht", `<div class="empty"><p class="muted">Het hulppaneel is dicht.</p><button class="btn btn-secondary">Uitleg openen</button></div>`),
      staat("Versie, gerelateerd en terugkoppeling", `<aside class="side-panel"><div class="side-head"><h4>Boeken</h4><button class="icon-btn" aria-label="Uitleg sluiten">×</button></div><p>Hier boekt u een memoriaalpost.</p><p class="muted">Versie 1 · bijgewerkt 30-11-2026 <span class="badge badge-aandacht">Nog niet gecontroleerd</span></p><nav aria-label="Gerelateerd"><h5>Gerelateerd</h5><ul><li><button class="btn btn-ghost">Rekeningschema</button></li><li><button class="btn btn-ghost">Perioden</button></li></ul></nav><div role="group" aria-label="Was deze uitleg nuttig?"><p>Was deze uitleg nuttig?</p><button class="btn btn-secondary">Ja</button> <button class="btn btn-secondary">Nee</button></div></aside>`, "HULP-8: het antwoord blijft op deze computer."),
      staat("Reden na Nee", `<aside class="side-panel"><div role="group" aria-label="Wat ontbrak er?"><p>Wat ontbrak er?</p><button class="btn btn-secondary">Te kort</button> <button class="btn btn-secondary">Te lang</button> <button class="btn btn-secondary">Klopt niet</button> <button class="btn btn-secondary">Ik zoek iets anders</button></div></aside>`),
      staat("Schermhulp open", `<section class="help"><h4>Hulp bij dit scherm</h4><p>Vul de gegevens in en controleer de totalen.</p><h5>Velden</h5><dl><dt>Bedrag</dt><dd>Het bedrag exclusief btw.</dd></dl></section>`),
      staat("Schermhulp let-op", `<section class="help"><h4>Let op</h4><div class="alert alert-aandacht">De periode is afgesloten.</div></section>`),
      staat("Schermhulp dicht", `<details class="help-closed"><summary>Hulp bij dit scherm</summary><p class="muted">Korte uitleg.</p></details>`),
    ],
    verbeterpunten: ["Een `zoek`-veld in het hulppaneel.", "Een `context`-koppeling die het paneel op de juiste alinea opent."],
  }),
);

// 31. HulpKnop
secties.push(
  sectie({
    id: "hulpknop",
    titel: "HulpKnop",
    doel: "Het standaard help-icoon met label. Het opent het niet-modaal hulppaneel van dit scherm; `Meer uitleg` ontsluit de lange tekst. De knop is minstens 44 px en geeft de focus bij sluiten terug. De inhoud komt van de aanroeper, want `packages/ui` kent geen routes.",
    props: [
      ["titel", "string", "Titel van het paneel en basis voor de toegankelijke naam."],
      ["kort", "string", "De korte uitleg: wat doet dit scherm?"],
      ["uitgebreid", "readonly string[]", "De lange uitleg, alinea voor alinea."],
      ["label", "string", "Zichtbaar label; standaard `Uitleg`."],
      ["ariaLabel", "string", "Toegankelijke naam; standaard `Uitleg over {titel}`."],
      ["ondertitel / sluitLabel / meerLabel / minderLabel", "string", "Teksten van het paneel."],
      ["inhoud", "{kort, velden, regels, letOp?}", "Dezelfde inhoud als Schermhulp; heeft voorrang op kort en uitgebreid."],
      ["compact", "boolean", "Alleen het pictogram, met een doel van 44 × 44 px."],
      ["aanraakdoel", "standaard | mobiel", "`mobiel` maakt de knop 48 px (mobiele app, besluit AUD-ONTWERP-2); web en desktop blijven 44 px."],
      ["icoon / className", "ReactNode / string", "Eigen pictogram en extra stijl."],
    ],
    staten: [
      staat("Standaard", `<button class="btn btn-secondary" aria-haspopup="dialog" aria-label="Uitleg over Bankmutaties"><span aria-hidden="true">?</span> Uitleg</button>`),
      staat("Compact", `<button class="btn btn-secondary" style="width:44px;padding:0" aria-haspopup="dialog" aria-label="Uitleg over Bankmutaties"><span aria-hidden="true">?</span></button>`, "Alleen het pictogram, maar nog steeds 44 × 44 px."),
      staat("In de paginakop", `<div class="page-head"><div><h3 class="page-title">Bankmutaties</h3></div><div class="page-actions"><button class="btn btn-secondary" aria-haspopup="dialog" aria-label="Uitleg over Bankmutaties"><span aria-hidden="true">?</span> Uitleg</button></div></div>`),
      staat("Mobiel (48 px)", `<button class="btn btn-secondary" style="width:48px;height:48px;padding:0" aria-haspopup="dialog" aria-label="Uitleg over Scannen"><span aria-hidden="true">?</span></button>`, "Met aanraakdoel=\"mobiel\": 48 × 48 px rechts in de bovenbalk van de mobiele app."),
      staat("Paneel open", `<aside class="side-panel" role="dialog" aria-label="Bankmutaties"><div class="side-head"><h4>Bankmutaties</h4><button class="icon-btn" aria-label="Uitleg sluiten">×</button></div><p>Hier ziet u de mutaties van één bankrekening en koppelt u ze aan een factuur of memoriaal.</p><button class="btn btn-secondary">Meer uitleg</button></aside>`),
      staat("Meer uitleg", `<aside class="side-panel" role="dialog" aria-label="Bankmutaties"><div class="side-head"><h4>Bankmutaties</h4><button class="icon-btn" aria-label="Uitleg sluiten">×</button></div><p>Hier ziet u de mutaties van één bankrekening.</p><p class="muted">Kies de rekening en periode. Een gekoppelde factuur houdt bedrag en tegenpartij bij elkaar.</p><button class="btn btn-secondary">Minder uitleg</button></aside>`),
    ],
    verbeterpunten: ["Een `compact`-variant in de paginakop naast de acties.", "Een `hulpId`-register in de app dat de dekking test (bestaat al).", "Een `onzichtbaar`-variant voor een pagina zonder hulp."],
  }),
);

// 31b. VeldUitleg (HULP-3, 30-11-2026): het i-icoon naast een veldlabel, volgens het Begrip-patroon.
secties.push(
  sectie({
    id: "velduitleg",
    titel: "VeldUitleg",
    doel: "Een klein i-icoon naast het label van een veld of element. Klikken of Enter toont de korte uitleg in een niet-modale popover; `Meer uitleg` opent het hulppaneel van het scherm bij de alinea van dit veld. Escape of buiten klikken sluit en zet de focus terug. Elk standaardveld (`Invoerveld`, `Tekstvak`, `Datumveld`, `Bedragveld`, `Keuzelijst`, `Zoekkeuze`, `MeervoudigeKeuzelijst`, `Selectievakje`, `Keuzerondjegroep`) krijgt het met de prop `uitleg`.",
    props: [
      ["label", "string", "Het label van het veld; de toegankelijke naam wordt `Uitleg over {label}`."],
      ["uitleg.kort", "string", "De korte uitleg: één tot drie zinnen."],
      ["uitleg.onMeer", "() => void", "Opent de uitgebreide uitleg; zonder deze callback geen doorklikknop."],
      ["uitleg.anker", "string", "Stabiel hulpanker, in `data-hulpanker` voor de dekkingstest."],
      ["uitleg.titel / meerLabel", "string", "Naam bij een label dat geen tekst is; tekst van de doorklikknop."],
    ],
    staten: [
      staat("Keuzegroep", `<fieldset><legend class="sr-only">Richting</legend><div><span class="label" aria-hidden="true">Richting</span> <button class="icon-btn" aria-label="Uitleg over Richting" aria-expanded="false"><span aria-hidden="true">i</span></button></div><label><input type="radio" name="r"> Bij</label> <label><input type="radio" name="r"> Af</label></fieldset>`, "De legend bevat alleen de groepsnaam; het icoon staat ernaast."),
      staat("Dicht", `<div><label class="label">Betalingstermijn in dagen</label> <button class="icon-btn" aria-label="Uitleg over Betalingstermijn in dagen" aria-expanded="false"><span aria-hidden="true">i</span></button><input class="input" value="30"></div>`),
      staat("Open", `<div><label class="label">Betalingstermijn in dagen</label> <button class="icon-btn" aria-label="Uitleg over Betalingstermijn in dagen" aria-expanded="true"><span aria-hidden="true">i</span></button><div class="card" style="max-width:18rem"><p><strong>Betalingstermijn in dagen</strong></p><p>Het aantal dagen dat de klant heeft om te betalen.</p><button class="btn btn-ghost">Meer uitleg →</button></div></div>`),
      staat("Zonder doorklik", `<div><label class="label">Aantal</label> <button class="icon-btn" aria-label="Uitleg over Aantal" aria-expanded="true"><span aria-hidden="true">i</span></button><div class="card" style="max-width:18rem"><p><strong>Aantal</strong></p><p>Het aantal eenheden.</p></div></div>`),
      staat("Focus", `<div><label class="label">Factuurdatum</label> <button class="icon-btn" style="outline:2px solid currentColor" aria-label="Uitleg over Factuurdatum"><span aria-hidden="true">i</span></button></div>`, "Zichtbare focusring; het aanraakdoel is 44 × 44 px."),
      staat("Telefoon", `<div style="max-width:360px"><label class="label">Btw-code</label> <button class="icon-btn" aria-label="Uitleg over Btw-code" aria-expanded="true"><span aria-hidden="true">i</span></button><div class="card"><p><strong>Btw-code</strong></p><p>Het tarief van deze regel.</p><button class="btn btn-ghost">Meer uitleg →</button></div></div>`, "De popover schuift binnen het scherm."),
    ],
    verbeterpunten: ["Ontwerp ZES-B9 (zonder Stitch, operator-opdracht): `design/verkenning-premium/hulp-herkomst.html` — pictogram 16 px in een rond vlak van 28 px, indigo bij aanwijzen en open, popover met dunne rand en zachte schaduw, kop met i-pictogram.", "In een `Keuzerondjegroep` staat het icoon buiten de legend, zodat de groepsnaam schoon blijft; de uitleg blijft bruikbaar als de groep is uitgeschakeld."],
  }),
);

// 32. RapportContainer
secties.push(
  sectie({
    id: "rapportcontainer",
    titel: "RapportContainer",
    doel: "Een A4-achtige container voor rapporten en afdrukbare overzichten, met vaste marges en een duidelijke scheiding tussen scherm en papier.",
    props: [
      ["children", "ReactNode", "De inhoud."],
      ["titel / ondertitel", "ReactNode", "Kop en toelichting."],
      ["voet", "ReactNode", "Paginanummer of bron."],
      ["breed", "boolean", "Volledige breedte in plaats van A4."],
    ],
    staten: [
      staat("A4", `<article class="page-a4"><h4>Proefbalans 2026</h4><p class="muted">Per 31-12-2026</p><table class="table"><tbody><tr><td>0100</td><td class="amount">€ 10.000</td></tr></tbody></table></article>`),
      staat("Met voet", `<article class="page-a4"><h4>Winst-en-verliesrekening</h4><p class="muted">2026</p><footer class="page-foot">Pagina 1 van 2</footer></article>`),
      staat("Breed", `<article class="page-a4 breed"><h4>Grootboek</h4><p class="muted">Alle rekeningen</p></article>`),
      staat("Leeg", `<article class="page-a4"><p class="muted">Nog geen rapport gegenereerd.</p></article>`),
      staat("Afdruk", `<article class="page-a4 print"><h4>Factuur F-2026-001</h4><p class="muted">Afdrukweergave zonder acties</p></article>`),
    ],
    verbeterpunten: ["Een `paginanummer`-prop die automatisch aftelt.", "Een `kopHerhalen`-optie bij meerdere pagina's.", "Een `watermerk`-slot."],
  }),
);

// 32. Watermerk
secties.push(
  sectie({
    id: "watermerk",
    titel: "Watermerk",
    doel: "Een diagonale tekst over een document of scherm, bijvoorbeeld Concept of Vertrouwelijk. Alleen visueel; de inhoud blijft leesbaar.",
    props: [
      ["tekst", "string", "De watermerktekst."],
      ["toon", "string", "Kleurvariant."],
      ["grootte", '"klein" | "normaal" | "groot"', "Formaat."],
      ["dekking", "number", "Transparantie."],
    ],
    staten: [
      staat("Concept", `<div class="watermark-box"><span class="watermark">CONCEPT</span><p>Factuur F-2026-001</p></div>`),
      staat("Voorbeeld", `<div class="watermark-box"><span class="watermark">VOORBEELD</span><p>Rapport</p></div>`),
      staat("Vertrouwelijk", `<div class="watermark-box"><span class="watermark">VERTROUWELIJK</span><p>Dossier</p></div>`),
      staat("Klein", `<div class="watermark-box"><span class="watermark klein">CONCEPT</span><p>Document</p></div>`),
      staat("Groot", `<div class="watermark-box"><span class="watermark groot">CONCEPT</span><p>Document</p></div>`),
    ],
    verbeterpunten: ["Een `herhaal`-optie over de hele pagina.", "Een `alleenAfdruk`-optie.", "Een `aria-hidden`-garantie (nu al decoratief)."],
  }),
);

// 33. BriefDocument
secties.push(
  sectie({
    id: "briefdocument",
    titel: "BriefDocument",
    doel: "Een brief of memo met afzender, geadresseerde, datum, onderwerp en body. Eén opmaakbron voor scherm en papier.",
    props: [
      ["afzender / geadresseerde", "ReactNode", "Adresblokken."],
      ["datum / onderwerp", "ReactNode", "Kopgegevens."],
      ["children", "ReactNode", "Body."],
      ["logo", "ReactNode", "Optioneel logo."],
      ["voet", "ReactNode", "Kenmerk of paginanummer."],
    ],
    staten: [
      staat("Brief", `<article class="brief"><div class="brief-head"><strong>Bakkerij De Korf B.V.</strong><p class="muted">Utrecht, 23-11-2026</p></div><p><strong>Betreft: betalingsherinnering</strong></p><p>Geachte heer Jansen,</p><p>Wij verzoeken u het openstaande bedrag te voldoen.</p></article>`),
      staat("Memo", `<article class="brief"><p class="kicker">Memo</p><p><strong>Aan:</strong> directie</p><p><strong>Van:</strong> administratie</p><p><strong>Onderwerp:</strong> jaarafsluiting</p><p>De jaarafsluiting is klaar voor controle.</p></article>`),
      staat("Met logo", `<article class="brief"><div class="brief-logo">LOGO</div><p>Geachte heer Jansen,</p></article>`),
      staat("Zonder adres", `<article class="brief"><p><strong>Betreft: algemene mededeling</strong></p><p>Geachte heer, mevrouw,</p></article>`),
      staat("Pagina 2", `<article class="brief"><p>…vervolg van de brief.</p><footer class="page-foot">Pagina 2 van 2</footer></article>`),
    ],
    verbeterpunten: ["Een `adresblok`-component met vaste regels.", "Een `ondertekening`-slot.", "Een `bijlagen`-lijst."],
  }),
);

// 34. Grafiek
secties.push(
  sectie({
    id: "grafiek",
    titel: "Grafiek",
    doel: "Grafiek met een toegankelijke tekstversie en een tabel als alternatief. Ondersteunt staaf, lijn en taart; de data komt altijd uit de kern.",
    props: [
      ["soort", "GrafiekSoort", "Staaf, lijn, taart, meter of een 3D-variant."],
      ["gegevens", "GrafiekGegevens", "Categorieën en reeksen uit de rekenkern."],
      ["titel", "string", "Toegankelijke naam en zichtbare kop."],
      ["eenheid", "GrafiekEenheid", "Bedrag, aantal of percentage."],
      ["kleuren", "Readonly<Record<string, string>>", "Kleur per reeks- of categoriesleutel."],
      ["beweging", '"statisch" | "bewegend"', "Animatie bij laden; de app-schakelaar wint."],
      ["hoogte / meterMaximum", "number / string", "Canvas-hoogte en maximum van de meter."],
      ["onKies", "(categorie: string) => void", "Klik op een punt."],
      ["band", "{ van, tot, naam }", "Lijn, vlak of combinatie: een zacht gevuld vlak tussen twee bestaande reeksen (onzekerheidsband). Beide reeksen blijven als lijn en in de tabel."],
      ["exporteren", "boolean", "Toont ‘Bewaar als PNG’ en ‘Bewaar cijfers als CSV’. De CSV is UTF-8 met BOM, scheidingsteken ‘;’, regeleinde CRLF, decimale komma (1234,56; zonder duizendtalscheiding) en een beveiliging tegen formules."],
      ["afdruk", "boolean", "Statische 2D-SVG-afdrukweergave zonder knoppen, schakelaars, zoom, export of animaties (3D-soorten worden automatisch omgezet naar 2D)."],
    ],
    staten: [
      staat("Staaf", grafiekBalken([40, 65, 50, 80, 60, 90])),
      staat("Lijn", lijn),
      staat("Lijn met band", `<svg class="chart" viewBox="0 0 300 120" role="img" aria-label="Prognose met bandbreedte tussen Verwacht en Voorzichtig"><polygon points="10,40 70,45 130,38 190,50 250,44 290,48 290,92 250,84 190,80 130,66 70,58 10,40" fill="#2a78d6" fill-opacity="0.18"/><polyline points="10,40 70,45 130,38 190,50 250,44 290,48" fill="none" stroke="#2a78d6" stroke-width="2"/><polyline points="10,40 70,58 130,66 190,80 250,84 290,92" fill="none" stroke="#7a5af5" stroke-width="2" stroke-dasharray="5 3"/></svg>`, "Het vlak tussen Verwacht en Voorzichtig laat de onzekerheid zien; de cijfers van beide lijnen staan in ‘Cijfers als tabel’."),
      staat("Taart", taart),
      staat("Afdruk (statisch)", grafiekBalken([40, 65, 50, 80, 60, 90]), "Met `afdruk`: statische 2D-SVG zonder 3D/2D-schakelaar, tabelknop, exportknoppen of hover-overlays (geen `<button>`- of `<a>`-elementen in `RapportContainer`)."),
      staat("Leeg", `<div class="chart empty-chart"><p class="muted">Nog geen gegevens voor deze periode.</p></div>`),
      staat("Fout", `<div class="chart empty-chart"><p class="error">De grafiek kon niet worden geladen.</p>${knop("secondary", "Opnieuw")}</div>`),
    ],
    verbeterpunten: ["Een `zoom`-optie voor lange reeksen.", "Een `vergelijking`-reeks met duidelijke legenda.", "Export naar PNG/CSV staat er (`exporteren`); de CSV gebruikt sinds 08-12-2026 de decimale komma, net als de rapport-CSV's."],
  }),
);

// 35. KleurKiezer
secties.push(
  sectie({
    id: "kleurkiezer",
    titel: "KleurKiezer",
    doel: "Kleur per lijn, staaf of segment. Standaard het toegankelijke palet; een eigen kleur met minder dan 3:1 contrast tegen het grafiekvlak krijgt een waarschuwing, maar mag wel.",
    props: [
      ["items", "KleurItem[]", "Per item een `sleutel` en een leesbare `naam`."],
      ["kleuren", "Readonly<Record<string, string>>", "Eigen kleur per sleutel; ontbreekt een sleutel, dan geldt het palet."],
      ["onWijzig", "(kleuren: Record<string, string>) => void", "Nieuwe kleurenset."],
    ],
    staten: [
      staat("Standaard", `<fieldset class="kleuren"><legend>Kleuren</legend><label class="kleurrij"><input type="color" value="#00288e" aria-label="Kleur van Omzet"><span>Omzet</span></label><label class="kleurrij"><input type="color" value="#0051d5" aria-label="Kleur van Kosten"><span>Kosten</span></label></fieldset>`),
      staat("Eigen kleur", `<fieldset class="kleuren"><legend>Kleuren</legend><label class="kleurrij"><input type="color" value="#0f766e" aria-label="Kleur van Omzet"><span>Omzet</span><button class="btn btn-text">Standaard</button></label></fieldset>`),
      staat("Contrastwaarschuwing", `<fieldset class="kleuren"><legend>Kleuren</legend><label class="kleurrij"><input type="color" value="#ffe08a" aria-label="Kleur van Omzet"><span>Omzet</span><span role="note" class="error">Weinig contrast</span></label></fieldset>`),
      staat("Meerdere reeksen", `<fieldset class="kleuren"><legend>Kleuren</legend><label class="kleurrij"><input type="color" value="#00288e" aria-label="Kleur van Omzet"><span>Omzet</span></label><label class="kleurrij"><input type="color" value="#0051d5" aria-label="Kleur van Kosten"><span>Kosten</span></label><label class="kleurrij"><input type="color" value="#273548" aria-label="Kleur van Resultaat"><span>Resultaat</span></label></fieldset>`),
      staat("Terug naar standaard", `<fieldset class="kleuren"><legend>Kleuren</legend><label class="kleurrij"><input type="color" value="#0051d5" aria-label="Kleur van Omzet"><span>Omzet</span></label><p class="hint">De kleur is teruggezet naar het palet.</p></fieldset>`),
    ],
    verbeterpunten: ["Een `contrastadvies` dat een donkerdere variant voorstelt.", "Een `thema`-koppeling die de swatches uit het actieve thema haalt.", "Een `hex`-invoer met validatie."],
  }),
);

// 36. SleepZones
secties.push(
  sectie({
    id: "sleepzones",
    titel: "SleepZones",
    doel: "Twee gebieden met een beperkt aantal plekken en een voorraad; slepen met muis, aanraking en toetsenbord. De knoppen zijn het altijd beschikbare alternatief.",
    props: [
      ["items", "T[]", "Beschikbare items."],
      ["geplaatst", "T[]", "Items in het bovenste gebied."],
      ["max", "number", "Aantal plekken."],
      ["onWijzig", "(geplaatst) => void", "Nieuwe indeling."],
      ["renderItem", "(item, bediening) => ReactNode", "Weergave en knoppen."],
    ],
    staten: [
      staat("Leeg", `<div class="dropzone"><p class="muted">Sleep hier een item naartoe.</p></div>`),
      staat("Gevuld", `<div class="dropzone"><div class="drop-item">Omzet</div><div class="drop-item">Kosten</div></div>`),
      staat("Actief slepen", `<div class="dropzone active"><div class="drop-item dragging">Omzet</div><p class="muted">Neerzetten om te plaatsen.</p></div>`),
      staat("Vol", `<div class="dropzone"><div class="drop-item">Omzet</div><div class="drop-item">Kosten</div><div class="drop-item">Resultaat</div><p class="error">Alle plekken zijn bezet.</p></div>`),
      staat("Toetsenbord", `<div class="dropzone"><div class="drop-item focus">Omzet</div><p class="muted">Spatie pakt op, pijltjes verplaatsen, spatie zet neer.</p></div>`),
    ],
    verbeterpunten: ["Een `max`-teller met bewoording.", "Een `ongedaan`-knop na het slepen.", "Een `lijst`-variant voor kleine schermen."],
  }),
);

// 37. Knop: link, alleen-icoon, gedrukt en rij (ronde 2, 25-11-2026)
secties.push(
  sectie({
    id: "knop-varianten",
    titel: "Knop: link, alleen-icoon, gedrukt en rij",
    doel: "Vier uitbreidingen van Knop, uitsluitend additief: de bestaande vier varianten houden exact hun klassen en standaarden.",
    props: [
      ['variant="link"', "KnopVariant", "Inline in lopende tekst: onderstreept bij hover, mag afbreken; op een telefoon of aanraakscherm minstens 44 px hoog, zonder padding of `nowrap`. Voor meer/minder-schakelaars (met `aria-expanded`/`aria-controls`) en tekstlinks."],
      ["alleenIcoon + icoon + aria-label", "true / ReactNode / string", "Vierkant 44 px zonder tekst. `aria-label` is verplicht: zonder geeft TypeScript een fout en gooit de component een fout."],
      ["gedrukt", "boolean", "Zet `aria-pressed` en een actief-stijl (primaire vulling) voor aan/uit-knoppen, chips en segmentkeuze. Zonder prop geen `aria-pressed`."],
      ['variant="rij"', "KnopVariant", "Volle breedte, links uitgelijnd, meerregelige vrije inhoud, geen `whitespace-nowrap`; voor klikbare lijstrijen en kaarten."],
      ["badge + badgeToon", "number | string | null / primair | aandacht | kritiek", "Telstip rechtsboven op de knop (AI-PILOOT-1), decoratief (`aria-hidden`): het aantal hoort in de `aria-label`. Boven 99 staat `99+`; `0`, `null` en `undefined` tonen niets."],
    ],
    staten: [
      staat("Link in een zin", `<p>Dit is een korte uitleg. <button class="btn-link" aria-expanded="false" aria-controls="knop-varianten-meer-1">meer…</button><span id="knop-varianten-meer-1" hidden> De rest van de uitleg staat hier.</span></p>`),
      staat("Alleen-icoon", `<button class="btn btn-secondary btn-icoon" aria-label="Instellingen"><span aria-hidden="true">⚙</span></button>`, "De toegankelijke naam staat in `aria-label`."),
      staat("Gedrukt en niet gedrukt", `<div class="rij-knoppen"><button class="btn btn-gedrukt" aria-pressed="true">Open</button><button class="btn btn-secondary" aria-pressed="false">Betaald</button></div>`),
      staat("Alleen-icoon met telstip", `<button class="btn btn-secondary btn-icoon" aria-label="Autopilot: 3 concepten wachten" style="position:relative"><span aria-hidden="true">✈</span><span aria-hidden="true" class="badge-stip">3</span></button>`, "Het aantal staat ook in de `aria-label`."),
      staat("Rij", `<button class="btn-rij"><strong>Factuur F-2026-014</strong><span class="muted">Vervalt over 3 dagen · € 1.210,00</span></button>`),
      staat("Uitgeschakeld (link)", `<p>Tekst met <button class="btn-link" disabled>een uitgeschakelde link</button>.</p>`),
    ],
    verbeterpunten: ["Gebouwd in ronde 2 (25-11-2026); tests in `ronde2-componenten.test.tsx`."],
  }),
);

// 38. Uitklapkop
secties.push(
  sectie({
    id: "uitklapkop",
    titel: "Uitklapkop",
    doel: "Accordeon-trigger met de titel links en een chevron achteraan die meedraait. Zet `aria-expanded` en `aria-controls`; de draaiing staat uit bij minder beweging.",
    props: [
      ["open", "boolean", "Stand van het paneel (`aria-expanded`)."],
      ["paneelId", "string", "Id van het paneel (`aria-controls`)."],
      ["meta", "ReactNode", "Korte uitleg of telling naast de titel."],
      ["kopNiveau", "2 | 3 | 4", "Zet de knop in een kop; standaard geen kop."],
      ["immersief", "boolean", "Standaard `true`: zet `data-immersief=\"uitklappen\"`. Met `false` ontbreekt de markering (zoals bij `Uitklapper immersief={false}`)."],
      ["…rest", "ButtonHTMLAttributes", "onClick, disabled enz."],
    ],
    staten: [
      staat("Dicht", `<button class="uitklapkop" aria-expanded="false"><span>Waarom zie ik dit?</span><span aria-hidden="true">⌄</span></button>`),
      staat("Open", `<button class="uitklapkop" aria-expanded="true" aria-controls="uitklap-b"><span>Waarom zie ik dit?</span><span aria-hidden="true" class="draai">⌄</span></button><div id="uitklap-b" class="muted">De uitleg staat hier.</div>`),
      staat("Met meta", `<button class="uitklapkop" aria-expanded="false"><span>Signaleringen <span class="muted">3 open</span></span><span aria-hidden="true">⌄</span></button>`),
      staat("In een kop", `<h4 style="margin:0"><button class="uitklapkop" aria-expanded="false"><span>Details</span><span aria-hidden="true">⌄</span></button></h4>`),
      staat("Uitgeschakeld", `<button class="uitklapkop" aria-expanded="false" disabled><span>Niet beschikbaar</span><span aria-hidden="true">⌄</span></button>`),
    ],
    verbeterpunten: ["Gebouwd in ronde 2 (25-11-2026)."],
  }),
);

// 39. Selectievakje, Keuzerondjegroep en Schakelaar
secties.push(
  sectie({
    id: "keuzevelden",
    titel: "Selectievakje, Keuzerondje en Schakelaar",
    doel: 'Native checkbox, radio en switch (`role="switch"`) met label, hulptekst en fout (VeldFout). Het hele label is het 44px-aanraakdoel.',
    props: [
      ["label", "ReactNode", "Zichtbaar label; klikken op het label wisselt de waarde."],
      ["hulptekst / fout", "ReactNode / string", "Gekoppeld via `aria-describedby`; een fout zet `aria-invalid`."],
      ["id", "string", "Eigen id; standaard gegenereerd."],
      ["Keuzerondje: variant", '"standaard" | "kaart"', 'Bij `"kaart"` is de hele tegel (inclusief `kinderen`, niet-afbrekende titel en `hulptekst`) één aanklikbaar `<label>`.'],
      ["Keuzerondjegroep: label, opties, waarde, onWijzig", "…", "Fieldset met legend; pijltjestoetsen werken native."],
      ["…rest", "InputHTMLAttributes", "checked, onChange, disabled, name enz."],
    ],
    staten: [
      staat("Selectievakje", `<label class="keuze"><input type="checkbox" checked> Herinnering sturen</label>`),
      staat("Met fout", `<label class="keuze"><input type="checkbox" aria-invalid="true"> Akkoord met de voorwaarden</label><p class="error" role="alert">Vink dit aan om door te gaan.</p>`),
      staat("Keuzerondjegroep", `<fieldset class="keuzegroep"><legend>Tijdvak</legend><label class="keuze"><input type="radio" name="tv" checked> Maand</label><label class="keuze"><input type="radio" name="tv"> Kwartaal</label></fieldset>`),
      staat("Keuzerondje variant kaart", `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px"><label class="keuze-kaart gekozen" style="flex-direction:column;align-items:center;text-align:center"><span aria-hidden="true" style="font-size:16px;font-weight:600">Aa</span><span style="display:inline-flex;align-items:center;gap:8px"><input type="radio" name="tg" checked> <strong style="white-space:nowrap">Standaard</strong></span><span class="muted">100%</span></label><label class="keuze-kaart" style="flex-direction:column;align-items:center;text-align:center"><span aria-hidden="true" style="font-size:22px;font-weight:600">Aa</span><span style="display:inline-flex;align-items:center;gap:8px"><input type="radio" name="tg"> <strong style="white-space:nowrap">Grootst</strong></span><span class="muted">150%</span></label></div>`),
      staat("Schakelaar aan", `<label class="keuze"><input type="checkbox" role="switch" checked> Automatisch indelen</label>`),
      staat("Uitgeschakeld", `<label class="keuze"><input type="checkbox" role="switch" disabled> Niet beschikbaar</label>`),
      staat("Los op het podium (MK-2)", `<div style="background:var(--podium-kaart, var(--surface-lowest));border:1px solid var(--podium-rand, var(--outline-variant));border-radius:var(--podium-venster-radius, 12px);padding:12px"><label class="keuze"><input type="checkbox"> Deze keuze onthouden op dit apparaat</label></div>`),
    ],
    verbeterpunten: ["Gebouwd in ronde 2 (25-11-2026)."],
  }),
);

// 39b. Werkomgevingwisselaar (besluit MK-2, akkoord operator 07-12-2026)
const woKnop = (inhoud, extra = "") => `<button type="button" class="btn btn-secondary" style="min-height:44px;display:inline-flex;align-items:center;gap:8px${extra}">${inhoud}</button>`;
secties.push(
  sectie({
    id: "werkomgevingwisselaar",
    titel: "Werkomgevingwisselaar",
    doel: "Knop in de bovenbalk met de gekozen werkomgeving en de rol van het account (MK-2). Opent het wisselscherm; kiest zelf niets. Onder 640 px blijven alleen pictogram en naam zichtbaar.",
    props: [
      ["naam", "string | null", "Naam van de gekozen werkomgeving; `null` toont de laadtoestand (`aria-busy`)."],
      ["rol / rolToon", "string / \"succes\" | \"info\" | \"neutraal\"", "Rollabel naast de naam (Statuslabel); beschrijving van de knop."],
      ["kanWisselen / onWissel", "boolean / () => void", "Zonder wisselmogelijkheid alleen tekst, geen knop."],
      ["uitgeschakeld", "boolean", "Knop zichtbaar maar uit."],
    ],
    staten: [
      staat("Wisselbaar", woKnop(`<span class="muted">Werkomgeving:</span> <strong>Kantoor De Vries</strong> <span class="badge badge-info">Eigenaar</span> ▾`)),
      staat("Eén werkomgeving", `<span style="display:inline-flex;align-items:center;gap:8px;min-height:44px"><span class="muted">Werkomgeving:</span> <strong>Kantoor De Vries</strong> <span class="badge badge-info">Eigenaar</span></span>`),
      staat("Laden", `<span role="status" aria-busy="true" class="muted">Werkomgeving laden…</span>`),
      staat("Uitgeschakeld", woKnop(`<span class="muted">Werkomgeving:</span> <strong>Kantoor De Vries</strong> ▾`, ";opacity:.6").replace("<button ", "<button disabled ")),
      staat("Op het podium", `<div style="background:var(--podium-balk, var(--surface-lowest));box-shadow:var(--podium-balk-schaduw, none);border-radius:var(--podium-venster-radius, 12px);padding:8px 12px">${woKnop(`<span class="muted">Werkomgeving:</span> <strong>Bakkerij Jansen B.V.</strong> <span class="badge badge-info">Accountant</span> ▾`)}</div>`),
    ],
    verbeterpunten: ["Gebouwd 07-12-2026 (MK-2)."],
  }),
);

// 39c. Flyout (besluit operator FLYOUT-1, 12-12-2026)
// Kop zoals GroepFlyout: titel label-sm (.6875rem / .875rem) vet in hoofdletters met tracking-wider (.05em) en de
// telling als pil zonder rand (rounded-full, surface-container-low, px-2 py-0.5, label-sm semibold, .02em); px-4 py-3.
const flyoutKop = (titel, telling) =>
  `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 16px;border-bottom:1px solid var(--outline-variant)"><p id="flyout-kop-${telling}" style="margin:0;font-size:.6875rem;line-height:.875rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--on-surface-variant)">${titel}</p><span aria-hidden="true" style="flex:none;border-radius:9999px;background:var(--surface-low);padding:2px 8px;font-size:.6875rem;line-height:.875rem;letter-spacing:.02em;font-weight:600;color:var(--on-surface-variant)">${telling}</span></div>`;
// Het venster zoals GroepFlyout: vaste kop met telling, een schuiflijst en (lang) de schuifhint onderaan; schaduw van
// niveau 3 zoals `Flyout` (`--pn-schaduw-3`, met terugval).
const flyoutVenster = (inhoud, telling, { hoogte = "", schuifhint = false, id = "", titel = "Boekhouding", breedte = "min(100%,240px)", voet = "" } = {}) =>
  `<div${id ? ` id="${id}"` : ""} role="group" aria-labelledby="flyout-kop-${telling}" style="position:relative;display:flex;flex-direction:column;width:${breedte};max-width:100%;overflow:hidden;border:1px solid var(--outline-variant);border-radius:16px;background:var(--surface-lowest);box-shadow:var(--pn-schaduw-3, 0 12px 28px var(--immersie-schaduw))${hoogte ? `;max-height:${hoogte}` : ""}">${flyoutKop(titel, telling)}<div style="position:relative;display:flex;min-height:0;flex:1;flex-direction:column"><div${schuifhint ? " data-flyout-schuiflijst" : ""} style="min-height:0;flex:1;overflow-y:auto"><ul style="display:grid;gap:2px;margin:0;padding:8px;list-style:none">${inhoud}</ul></div>${schuifhint ? `<div aria-hidden="true" class="flyout-schuifhint"></div>` : ""}</div>${voet ? `<div style="flex:none;padding:8px;border-top:1px solid var(--outline-variant);background:var(--surface-lowest)">${voet}</div>` : ""}</div>`;
const flyoutItem = (naam, actief = false) =>
  `<li><a href="#flyout" class="flyout-item" style="display:flex;align-items:center;min-height:44px;padding:0 12px;border-radius:8px;text-decoration:none;color:${actief ? "var(--primary);font-weight:600;background:var(--surface-container);box-shadow:inset 3px 0 0 var(--primary)" : "var(--on-surface)"}"${actief ? ' aria-current="page"' : ""}>${naam}</a></li>`;
// De opener zoals de groepsknop in de ingeklapte zijbalk (groepOpenerKlasse): lucide BookOpen, primaire tint voor de
// groep met het actieve scherm, open sterker met een binnenrand.
const flyoutOpener = (open) =>
  `<button type="button" class="btn btn-icoon flyout-opener" aria-label="Boekhouding" aria-expanded="${open}"${open ? ' aria-controls="flyout-voorbeeld"' : ""}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg></button>`;
secties.push(
  sectie({
    id: "flyout",
    titel: "Flyout",
    doel: "Niet-modaal, aan zijn opener verankerd uitklapvenster (FLYOUT-1), bijvoorbeeld de groepen van de ingeklapte hoofdnavigatie. Een benoemde groep (`role=\"group\"`), geen dialoog en geen menu: de focus wordt niet gevangen en de rest van de pagina blijft bedienbaar. Plaatsing met Floating UI via een portaal.",
    props: [
      ["open / onSluit", "boolean / (reden: \"escape\" | \"buiten\" | \"focus-weg\" | \"tab\") => void", "Een gesloten flyout staat niet in de boom. Escape zet de focus terug op de opener; Tab op het laatste item gaat naar het element na de opener."],
      ["ankerRef / id", "RefObject<HTMLElement> / string", "De opener en de id van de flyout; geef de opener `flyoutOpenerProps(open, id)` (`aria-expanded`, `aria-controls`, geen `aria-haspopup`)."],
      ["label / labelledBy", "string / string", "Toegankelijke naam van de groep."],
      ["plaatsing / afstand", "Placement / number", "Standaard `right-start` en 8 px."],
      ["bovenmarge / ondermarge / minHoogte", "number", "Ruimte die vrij blijft (bovenbalk, statusbalk); de hoogte wordt eerst begrensd, pas onder `minHoogte` (200 px) schuift de flyout omhoog."],
      ["focusBijOpenen", "\"actief\" | \"eerste\" | false", "Standaard het actieve item (`aria-current`), anders het eerste."],
      ["sluitBijFocusWeg / onKeyDown", "boolean / (e) => void", "Sluiten als de focus flyout en opener verlaat (standaard aan); eigen toetsen zoals pijlnavigatie."],
      ["immersief", "boolean | string", "Standaard `flyout·1` *Ontvouwen vanuit de knop*; `\"flyout·3\"` is het accent *Rand aan de kant van de opener* (een primaire rand ter hoogte van de opener; `Flyout` zet de plek als `--flyout-anker-start` en `--flyout-anker-maat`); `false` is statisch."],
    ],
    staten: [
      staat("Gesloten", flyoutOpener(false), "Geen flyout in de boom; de opener draagt `aria-expanded=\"false\"` en geen `aria-controls`."),
      staat("Open", `<div style="display:flex;gap:8px;align-items:flex-start">${flyoutOpener(true)}${flyoutVenster(["Journaal", "Memoriaal", "Bank"].map((n, i) => flyoutItem(n, i === 0)).join(""), 3, { id: "flyout-voorbeeld" })}</div>`, "De focus staat op het actieve item."),
      staat("Lang, met schuifhint", flyoutVenster(["Journaal", "Memoriaal", "Bank", "Kas", "Grootboek", "Activa", "Btw"].map((n) => flyoutItem(n)).join(""), 7, { hoogte: "260px", schuifhint: true }), "De hoogte wordt begrensd op de ruimte vanaf de opener; de kop blijft staan, de lijst scrolt en een verloop onderaan laat zien dat er meer items zijn. Het verloop verdwijnt onderaan de lijst."),
      staat(
        "Met voet",
        flyoutVenster(flyoutItem("Abonnementen") + flyoutItem("Voorraad"), 2, {
          titel: "Meer",
          breedte: "256px",
          // Zoals de voet van GroepFlyout bij de groep Meer: Knop variant rij, 12 px tekst (text-body-sm), onderstreept.
          voet: `<button type="button" class="btn-rij" style="flex-direction:row;align-items:center;gap:8px;min-height:44px;padding:0 12px;font-size:.75rem;line-height:1rem;color:var(--on-surface-variant);text-decoration:underline"><svg viewBox="0 0 24 24" width="16" height="16" style="flex:none" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/></svg>Altijd het volledige menu tonen</button>`,
        }),
        "Zoals de groep Meer in de eenvoudige weergave: vaste kop met telling, de lijst en een vaste voet eronder (`voet` van GroepFlyout).",
      ),
      staat("Toetsenbord", `<p class="muted">Tab op de opener gaat de flyout in, Shift+Tab op het eerste item terug naar de opener, Tab op het laatste item sluit en gaat verder na de opener (WCAG 2.4.3). Escape sluit en zet de focus terug op de opener.</p>`),
    ],
    verbeterpunten: ["Gebouwd 12-12-2026 (FLYOUT-1); tests in `standaardcomponenten-2.test.tsx`. Immersieve varianten: FLYOUT-CATALOGUS-1."],
  }),
);

// 40. Tabs
secties.push(
  sectie({
    id: "tabs",
    titel: "Tabs",
    doel: "Tablist/tab/tabpanel volgens WAI-ARIA, met roving tabindex en automatische activering met pijl links/rechts, Home en End. Varianten: onderstreept (standaard) en pil. Op smalle breedte scrollt de lijst zijwaarts, scrollt de actieve tab in beeld met de buurtab deels zichtbaar en vervaagt de rand aan de kant waar nog tabs staan (TABS-SMAL-1).",
    props: [
      ["label", "string", "Toegankelijke naam van de tablijst."],
      ["tabs", "{ id, label, inhoud, icoon?, uitgeschakeld? }[]", "Uitgeschakelde tabs worden overgeslagen."],
      ["actief / onWijzig", "string / (id) => void", "Gecontroleerde stand."],
      ["variant", '"onderstreept" | "pil"', "Onderstreping of segmentkeuze."],
      ["paneelClassName", "string", "Extra klassen voor het paneel."],
    ],
    staten: [
      staat("Onderstreept", `<div role="tablist" aria-label="Voorbeeld" class="tabs"><button role="tab" aria-selected="true" class="tab actief">Overzicht</button><button role="tab" aria-selected="false" tabindex="-1" class="tab">Historie</button></div>`),
      staat("Pil", `<div role="tablist" aria-label="Voorbeeld pil" class="tabs-pil"><button role="tab" aria-selected="true" class="tab actief">Maand</button><button role="tab" aria-selected="false" tabindex="-1" class="tab">Jaar</button></div>`),
      staat("Uitgeschakelde tab", `<div role="tablist" aria-label="Voorbeeld uit" class="tabs"><button role="tab" aria-selected="true" class="tab actief">A</button><button role="tab" aria-selected="false" tabindex="-1" class="tab" disabled>B</button></div>`),
      staat("Toetsenbord", `<p class="muted">Pijl rechts/links wisselt en loopt rond, Home en End springen naar de eerste en laatste tab, Tab gaat naar het paneel.</p>`),
      staat("Paneel", `<div role="tabpanel" tabindex="0" aria-label="Voorbeeldpaneel" class="muted">Inhoud van de actieve tab.</div>`),
    ],
    verbeterpunten: ["Gebouwd in ronde 2 (25-11-2026)."],
  }),
);

// 40b. Kbd (besluit operator 30-11-2026, KBD-1)
const kbd = (tekst, extra = "") => `<kbd style="display:inline-block;border:1px solid var(--outline-variant);border-radius:4px;background:var(--surface-container-low);padding:2px 6px;font-family:monospace;font-size:12px;color:var(--on-surface)${extra}">${tekst}</kbd>`;
secties.push(
  sectie({
    id: "kbd",
    titel: "Kbd",
    doel: "Weergave van een toets of sneltoets als semantisch `<kbd>`: in het commandopalet, het overzicht van sneltoetsen, de zoekknop in de bovenbalk en het menu Bestand.",
    props: [
      ["children", "ReactNode", "De toets of combinatie, bijvoorbeeld Ctrl K."],
      ["grootte", '"sm" | "md"', "sm (standaard) in een regel of knop; md in een overzicht van sneltoetsen."],
      ["variant", '"toets" | "tekst"', "toets (standaard) met rand en vlak; tekst zonder rand, voor een menuregel."],
      ["aria-hidden / className", "boolean / string", "Voor een decoratieve herhaling van een sneltoets die al in aria-keyshortcuts staat."],
    ],
    staten: [
      staat("Toets (sm)", kbd("Esc")),
      staat("Combinatie", `${kbd("Ctrl")} + ${kbd("K")}`),
      staat("Groot (md)", kbd("Ctrl K", ";font-size:14px;padding:4px 8px")),
      staat("Tekst in menuregel", `<span style="display:flex;gap:8px;justify-content:space-between;min-width:200px"><span>Bewaren</span><kbd style="font-family:monospace;font-size:14px;color:var(--on-surface-variant)">Ctrl S</kbd></span>`),
      staat("Decoratief verborgen", `<span>Zoeken… ${kbd("Ctrl K").replace("<kbd", '<kbd aria-hidden="true"')}</span>`),
    ],
    verbeterpunten: ["Gebouwd op 30-11-2026 (KBD-1); vervangt losse `<kbd>`-opmaak in apps/web."],
  }),
);

// 41. Kleinere uitbreidingen van ronde 2
secties.push(
  sectie({
    id: "uitbreidingen-ronde2",
    titel: "Kleinere uitbreidingen (ronde 2)",
    doel: "Additieve props op Melding, TabelKop, TabelScroller, Tabel en de invoervelden.",
    props: [
      ["Melding compact / id / tabIndex / ref", "boolean / string / number / Ref", "Compacte inline-span voor rijen en cellen; id voor `aria-describedby`; focusbaar."],
      ["TabelKop rijkop", "boolean", '`scope="row"` in de opmaak van een gewone cel.'],
      ["TabelScroller maxHoogte", "string", "Verticaal scrollen met een sticky kopregel."],
      ["Tabel caption", "ReactNode?", "Mag weg als `aria-label` of `aria-labelledby` is gegeven; zonder naam een fout."],
      ["Invoerveld / Tekstvak / Keuzelijst: id, mono", "string / boolean", "Eigen id (hulp en fout volgen) en vaste-breedteletter."],
      ["Invoerveld zoek / onWissen / wisLabel", "boolean / () => void / string", 'Zoekpictogram links, wisknop rechts zodra er tekst staat; standaard "Zoekveld wissen".'],
    ],
    staten: [
      staat("Compacte melding", `<span class="error" role="alert">⚠ Bedrag ontbreekt.</span>`),
      staat("Rijkop in celstijl", `<table class="table"><caption class="sr-only">Voorbeeld rijkop</caption><tbody><tr><th scope="row" style="text-transform:none;font-weight:400;color:var(--on-surface)">Debiteuren</th><td class="amount">€ 4.200,00</td></tr></tbody></table>`),
      staat("Sleutel in mono", veld("API-sleutel", `<input class="input mono" value="pk_voorbeeld_51H">`)),
      staat("Zoekveld met wisknop", `<div class="zoekveld"><span aria-hidden="true">⌕</span><input class="input" type="search" value="huur" aria-label="Zoeken"><button class="icon-btn" aria-label="Zoekveld wissen">×</button></div>`),
      staat("Scroller met maximale hoogte", `<div class="table-scroll" style="max-height:120px;overflow-y:auto" role="region" tabindex="0" aria-label="Rechten"><table class="table"><caption class="sr-only">Rechten per rol</caption><thead><tr><th>Rol</th><th>Lezen</th></tr></thead><tbody>${["Eigenaar", "Boekhouder", "Lezer", "Medewerker"].map((r) => `<tr><td>${r}</td><td>Ja</td></tr>`).join("")}</tbody></table></div>`),
    ],
    verbeterpunten: ["Gebouwd in ronde 2 (25-11-2026)."],
  }),
);

// 42. Kleurveld (ronde 4, 01-12-2026)
secties.push(
  sectie({
    id: "kleurveld",
    titel: "Kleurveld",
    doel: "Een kleurcode als tekst (`#rrggbb`, typen en plakken) met vóór het veld de kleurkiezer van het systeem; beide bedienen dezelfde waarde. De aanroeper krijgt alleen een geldige kleur; het veld rekent geen contrast uit.",
    props: [
      ["label", "string", "Zichtbaar label; de kiezer heet ‘‹label›: kleur kiezen’."],
      ["waarde / onWijzig", "string / (hex: string | null) => void", "`#rrggbb` in kleine letters; `null` bij leeg; nooit een ongeldige code."],
      ["hulptekst / fout / uitleg", "ReactNode / string / VeldUitlegInhoud", "Zoals Invoerveld; een fout van buiten (bijvoorbeeld contrast) gaat vóór de eigen controle."],
      ["disabled / required", "boolean", "Uitgeschakeld of verplicht (leeg geeft ‘Kies een kleur.’)."],
    ],
    staten: [
      staat("Standaard", veld("Accentkleur", `<div class="kleurveld"><input type="color" value="#1a6b3c" aria-label="Accentkleur: kleur kiezen"><input class="input mono" value="#1a6b3c" maxlength="7"></div>`)),
      staat("Leeg", veld("Accentkleur", `<div class="kleurveld"><input type="color" value="#000000" aria-label="Accentkleur: kleur kiezen"><input class="input mono" value="" placeholder="#rrggbb" maxlength="7"></div>`, "Kies de kleur van knoppen en koppen.")),
      staat("Ongeldige code", veld("Accentkleur", `<div class="kleurveld"><input type="color" value="#000000" aria-label="Accentkleur: kleur kiezen"><input class="input mono" value="#12zz" aria-invalid="true" maxlength="7"></div>`, "", "Gebruik een kleurcode als #1a6b3c (een # en zes tekens 0–9 of a–f).")),
      staat("Fout van buiten", veld("Accentkleur", `<div class="kleurveld"><input type="color" value="#ffe08a" aria-label="Accentkleur: kleur kiezen"><input class="input mono" value="#ffe08a" aria-invalid="true" maxlength="7"></div>`, "", "Te weinig contrast met witte tekst.")),
      staat("Uitgeschakeld", veld("Accentkleur", `<div class="kleurveld"><input type="color" value="#1a6b3c" aria-label="Accentkleur: kleur kiezen" disabled><input class="input mono" value="#1a6b3c" disabled maxlength="7"></div>`)),
    ],
    verbeterpunten: ["Gebouwd in ronde 4 (01-12-2026); ontworpen door Claude, akkoord operator op het voorstel tot uitbreiding."],
  }),
);

// 43. Uitbreidingen van ronde 4 (01-12-2026)
secties.push(
  sectie({
    id: "uitbreidingen-ronde4",
    titel: "Uitbreidingen (ronde 4)",
    doel: "Additieve props op Datumveld, Tabs, MeerUitleg, Uitklapper, Keuzerondjegroep, SelectievakjeGroep, Schakelaar, Gegevenslijst, Wachtwoordveld, Paginakop en Documentviewer, en de nieuwe KnopLink. Bestaande aanroepers veranderen niet.",
    props: [
      ["Datumveld iso / onIso", "string / (iso: string | null) => void", "ISO-modus zonder eigen tekststate; nooit een ongeldige waarde."],
      ["Tabs alleenLijst + Tabpaneel", "boolean; TabItem.tabId, paneelId", "Alleen de tablijst; het paneel staat elders."],
      ["MeerUitleg / Uitklapper dichtInDom", "boolean", "Dicht paneel blijft met `hidden` in de DOM."],
      ["Keuzerondjegroep richting / compact / aria-describedby", "'verticaal' | 'horizontaal' / boolean / string", "Naast elkaar; compact voor een tabelrij."],
      ["SelectievakjeGroep richting / fout / aria-describedby", "… / string / string", "Fout gekoppeld aan de groep."],
      ["Schakelaar labelVerborgen", "boolean", "Label alleen voor schermlezers."],
      ["Gegevenslijst uitlijning='kolommen'; item testId / className", "'kolommen' / string", "Twee kolommen, waarde links."],
      ["Wachtwoordveld uitleg", "VeldUitlegInhoud", "i-icoon naast het label."],
      ["Paginakop introMeer", "ReactNode", "Intro met ‘meer…’; nooit een geneste <p>."],
      ["Paginakop plakkend", "\"altijd\" | \"vanaf-sm\"", "`vanaf-sm`: de kop plakt pas vanaf 640px; op een telefoon schuift hij mee (§4.14)."],
      ["KnopLink href / extern", "string / boolean", "Link in knopstijl."],
      ["Documentviewer bron.soort='html'", "{ srcDoc, sandbox? }", "HTML in een iframe met lege zandbak."],
    ],
    staten: [
      staat("Keuzerondjes horizontaal met fout", `<fieldset aria-describedby="r4-fout"><legend>Btw-plichtig</legend><div style="display:flex;flex-wrap:wrap;gap:0 24px"><label class="check"><input type="radio" name="r4a"> Ja</label><label class="check"><input type="radio" name="r4a"> Nee</label></div><p class="error" id="r4-fout">Maak een keuze.</p></fieldset>`),
      staat("Compacte keuze in een tabelrij", `<table class="table"><caption class="sr-only">Regels</caption><thead><tr><th>Omschrijving</th><th>Btw-plichtig</th><th>Actief</th></tr></thead><tbody><tr><td>Advies</td><td><fieldset style="border:0;margin:0;padding:0"><legend class="sr-only">Btw-plichtig: Advies</legend><label class="check"><input type="radio" name="r4b" checked> Ja</label> <label class="check"><input type="radio" name="r4b"> Nee</label></fieldset></td><td><button class="btn btn-text" role="switch" aria-checked="true"><span class="sr-only">Actief: Advies</span>Aan</button></td></tr></tbody></table>`),
      staat("Gegevenslijst in twee kolommen", `<dl style="display:grid;grid-template-columns:minmax(8rem,14rem) 1fr;gap:6px 16px;margin:0"><dt>Naam</dt><dd style="margin:0">Jansen BV</dd><dt>KvK-nummer</dt><dd style="margin:0">12345678</dd><dt>Saldo</dt><dd class="mono" style="margin:0">€ 1.250,00</dd></dl>`),
      staat("Paginakop met meer…", `<header class="page-head"><div><h2 class="page-title">Btw-aangifte</h2><p class="page-intro">Je aangifte per tijdvak. <button class="btn btn-text" aria-expanded="false" aria-controls="r4-meer">meer…</button></p><p id="r4-meer" hidden>De rest van de uitleg.</p></div></header>`),
      staat("Alfanumerieke code en KnopLink", `${veld("Herstelcode", `<input class="input mono" value="AB12CD34" maxlength="10" style="letter-spacing:.3em">`, "Letters en cijfers; kleine letters worden hoofdletters.")}<p style="margin-top:12px"><a class="btn btn-secondary" href="#uitbreidingen-ronde4">Naar de aangifte</a></p>`),
    ],
    verbeterpunten: ["Gebouwd in ronde 4 (01-12-2026); ontworpen door Claude, akkoord operator op het voorstel tot uitbreiding (design/REVIEW.md)."],
  }),
);

// 44. Uitbreidingen van ronde 5 (01-12-2026)
const keuzekaart = (naam, titel, uitleg, gekozen, icoon = "", voorbeeld = "") =>
  `<label class="keuze-kaart${gekozen ? " gekozen" : ""}"><input type="radio" name="${naam}" ${gekozen ? "checked" : ""} aria-labelledby="${naam}-${titel.length}-t"> ${icoon ? `<span aria-hidden="true" class="icoon-vak">${icoon}</span>` : ""}<span><strong id="${naam}-${titel.length}-t">${titel}</strong><span class="muted">${uitleg}</span>${voorbeeld ? `<span class="voorbeeld" aria-hidden="true">${voorbeeld}</span>` : ""}</span></label>`;
secties.push(
  sectie({
    id: "uitbreidingen-ronde5",
    titel: "Uitbreidingen (ronde 5)",
    doel: "Additieve props op Keuzerondjegroep, Keuzekaarten, Tabs, Gegevenslijst, Datumveld, Afbeelding, Veldgroep, Bestandskiezer, Zoekveld, Knop, Kleurveld en Dialoog. Bestaande aanroepers veranderen niet.",
    props: [
      ["Keuzerondjegroep variant='kaarten' / kolommen / ref", "'lijst' | 'kaarten' / 1|2|3 / Ref<HTMLInputElement>", "Kaarten met titel (naam) en uitleg (beschrijving), optie `icoon` en `voorbeeld`; de ref wijst naar het gekozen of eerste bruikbare rondje."],
      ["Keuzekaarten", "—", "De naam van een rondje is alleen de titel."],
      ["Tabs variant='kaarten'; TabItem.status / href", "ReactNode / string", "Grote tabs met pictogram en status; een link-tab (`<a href>`) wordt met pijltjes alleen gefocust."],
      ["Gegevenslijst id / testId / kolommen=4 / leegTeken; item mono / waardeKlasse", "string / 4 / ReactNode | false / boolean / string", "Opmaak per waarde; streepje uitschakelbaar."],
      ["Datumveld readOnly / min / max", "boolean / ISO", "Alleen lezen zonder kalenderknop; min en max ook als attribuut."],
      ["Afbeelding verhouding='vrij'", "'vrij'", "Geen kader of vaste verhouding (QR-code, schermafbeelding)."],
      ["Veldgroep ref / tabIndex / aria-describedby", "Ref<HTMLFieldSetElement> / number / string", "Met een ref een focusdoel (tabIndex -1)."],
      ["Bestandskiezer sleepgebied", "boolean | { tekst, loslaatTekst }", "Sleepgebied om de knop; de knop blijft de toetsenbordbediening."],
      ["Bestandskiezer label / hulptekst", "string / ReactNode", "Zichtbaar label dat de groep rond de kiezer benoemt en hulptekst via aria-describedby (BESTANDSKIEZER-LABEL-1)."],
      ["Zoekveld autoFocus / onKlaar", "boolean / (waarde) => void", "Klaar bij Enter en bij verlaten."],
      ["Knop variant='tegel' / gestippeld", "'tegel' / boolean", "Pictogram boven de tekst; gestippeld voor uploaden."],
      ["Kleurveld standaard / waarde null", "string / string | null", "Markering ‘Standaard’ of een herstelknop."],
      ["Dialoog variant='blad'; titel optioneel", "'blad' / aria-labelledby | aria-label", "Onderblad over de volle breedte met greep; zonder titel geen kop."],
    ],
    staten: [
      staat("Keuzerondjes als kaarten", `<fieldset style="border:0;margin:0;padding:0"><legend class="label">Afronding van de btw</legend><div class="kaart-raster">${keuzekaart("r5a", "Per regel", "Elke regel wordt apart afgerond.", true, "≡")}${keuzekaart("r5a", "Op het totaal", "Eén afronding per tarief.", false, "Σ", "€ 21,00")}</div></fieldset>`),
      staat("Tabs als kaarten en link-tabs", `<div role="tablist" aria-label="Taken" class="tab-kaarten"><button role="tab" aria-selected="true" class="tab-kaart actief"><span aria-hidden="true">⚑</span><span><strong>Open</strong><span class="muted">3 open</span></span></button><a role="tab" aria-selected="false" tabindex="-1" href="#uitbreidingen-ronde5" class="tab-kaart"><span aria-hidden="true">✓</span><span><strong>Klaar</strong><span class="muted">12</span></span></a></div>`),
      staat("Tegels en sleepgebied", `<div class="tegel-rij"><button class="tegel"><span aria-hidden="true" class="icoon-vak">+</span>Nieuwe factuur</button><button class="tegel gestippeld"><span aria-hidden="true" class="icoon-vak">⇪</span>Bon uploaden</button></div><div class="sleepgebied"><p aria-hidden="true">Sleep een bestand hierheen of</p><button class="btn btn-secondary">Bestand kiezen</button></div>`),
      staat("Gegevenslijst met opmaak en zonder streepje", `<dl class="gl-vier"><div><dt>IBAN</dt><dd class="mono">NL91 ABNA 0417 1643 00</dd></div><div><dt>Status</dt><dd style="color:var(--primary);font-weight:600">Actief</dd></div><div><dt>Telefoon</dt><dd><span class="sr-only">niet ingevuld</span></dd></div><div><dt>Saldo</dt><dd class="mono">€ 1.250,00</dd></div></dl>`),
      staat("Kleurveld met standaard en datum alleen lezen", `${veld("Accentkleur", `<div class="kleurveld"><input type="color" value="#c0392b" aria-label="Accentkleur: kleur kiezen"><input class="input mono" value="#c0392b" maxlength="7"><button class="icon-btn" aria-label="Accentkleur: standaardkleur herstellen">↺</button></div>`)}${veld("Factuurdatum", `<input class="input" value="23-11-2026" readonly>`, "Alleen lezen: geen kalenderknop.")}`),
      staat("Onderblad (Dialoog variant blad)", `<div class="blad-voorbeeld" role="dialog" aria-modal="true" aria-labelledby="r5-blad"><span class="greep" aria-hidden="true"></span><h4 id="r5-blad">Administratie kiezen</h4><p class="muted">Kies de administratie voor deze scan.</p><button class="btn btn-primary" style="width:100%">Jansen BV</button><button class="btn btn-secondary" style="width:100%">Annuleren</button></div>`),
    ],
    verbeterpunten: ["Gebouwd in ronde 5 (01-12-2026); ontworpen door Claude, akkoord operator 01-12-2026 (design/REVIEW.md)."],
  }),
);

for (const nieuweSectie of nieuweSecties) secties.push(sectie({ kandidaat: true, ...nieuweSectie }));
const sectieIds = new Set(secties.map((s) => /<section class="component" id="([^"]+)"/.exec(s)?.[1]));
const zonderSectie = [...Object.keys(immersief), ...Object.keys(diepteVarianten)].filter((id) => !sectieIds.has(id));
if (zonderSectie.length > 0) {
  console.error(`Varianten zonder catalogussectie (tikfout in de bestandsnaam?): ${zonderSectie.join(", ")}`);
  process.exit(1);
}
if (alleen && !sectieIds.has(alleen)) {
  console.error(`Onbekende component-id: ${alleen}`);
  process.exit(2);
}
if (alleen) secties.splice(0, secties.length, ...secties.filter((s) => s.includes(`<section class="component" id="${alleen}"`)));

const navLink = (s) => {
  const m = /id="([^"]+)"[\s\S]*?<h2>([^<]+)<\/h2>/.exec(s);
  return m ? `<a href="#${m[1]}">${m[2]}</a>` : "";
};
const isKandidaat = (s) => s.includes('<p class="kicker">Kandidaat-component');
const navKandidaten = secties.filter(isKandidaat).map(navLink).join("");
const keuzehulp = alleen ? "" : keuzeBlok(keuze);
const nav =
  (keuzehulp ? `<a href="#keuzehulp">Keuzehulp: welke variant waar</a>` : "") +
  secties.filter((s) => !isKandidaat(s)).map(navLink).join("") +
  (navKandidaten ? `<p class="nav-kop">Kandidaten (nog niet in packages/ui)</p>${navKandidaten}` : "");

const html = `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Componentcatalogus — Boekhouder v3</title>
<style>
${themaCss(tokensCss)}
${lichtOntwerpCss(kleurvertaling.ontwerp)}
:root {
  --font: "Inter", system-ui, "Segoe UI", sans-serif;
  --mono: "JetBrains Mono", ui-monospace, "Cascadia Mono", monospace;
}
* { box-sizing: border-box; }
:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.skip { position: absolute; left: 12px; top: -60px; z-index: 10; padding: 10px 14px; border-radius: 6px; background: var(--primary); color: var(--on-primary); }
.skip:focus { top: 12px; }
body { margin: 0; background: var(--surface); color: var(--on-surface); font-family: var(--font); font-size: 15px; line-height: 1.45; }
a { color: var(--primary); }
code { font-family: var(--mono); font-size: .92em; }
.shell { display: grid; grid-template-columns: 280px minmax(0, 1fr); min-height: 100vh; }
.sidebar { position: sticky; top: 0; height: 100vh; overflow: auto; padding: 24px 18px; border-right: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.sidebar .merk { font-size: 1.25rem; font-weight: 700; margin: 0 0 4px; }
.sidebar p { margin: 0 0 18px; color: var(--on-surface-variant); font-size: .82rem; }
.sidebar nav { display: flex; flex-direction: column; gap: 2px; }
.sidebar a { display: block; padding: 6px 8px; border-radius: 6px; color: var(--on-surface); text-decoration: none; font-size: .86rem; }
.sidebar .nav-kop { margin: 14px 8px 4px; font-size: .7rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--primary); }
.sidebar a:hover { background: var(--surface-low); color: var(--primary); }
.main { padding: 32px 40px 80px; max-width: 1280px; }
.intro { max-width: 780px; margin-bottom: 32px; }
.intro h1 { font-size: 2rem; margin: 0 0 8px; }
.intro p { color: var(--on-surface-variant); }
.component { padding: 36px 0 28px; border-top: 1px solid var(--outline-variant); }
.component-head { max-width: 820px; }
.component-head p, .improve li, .state .note, .state figcaption { overflow-wrap: anywhere; }
.state { min-width: 0; }
.states { grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)) !important; }
.kicker { margin: 0 0 4px; color: var(--primary); font-size: .72rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.component h2 { margin: 0 0 8px; font-size: 1.45rem; }
.component h3 { margin: 22px 0 10px; font-size: 1rem; }
.component > header p { color: var(--on-surface-variant); }
.states { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 14px; }
.state { margin: 0; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); }
.state figcaption { margin-bottom: 10px; font-size: .74rem; font-weight: 700; color: var(--on-surface-variant); text-transform: uppercase; letter-spacing: .05em; }
.note { margin: 8px 0 0; color: var(--on-surface-variant); font-size: .8rem; }
.muted { color: var(--on-surface-variant); }
.props { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: .85rem; background: var(--surface-lowest); }
.props td, .props th { overflow-wrap: anywhere; }
.props th, .props td { border: 1px solid var(--outline-variant); padding: 7px 9px; text-align: left; vertical-align: top; }
.props th { background: var(--surface-low); }
.improve { margin-top: 18px; padding: 12px 14px; border-left: 4px solid var(--secondary); background: var(--surface-low); border-radius: 6px; }
.improve ul { margin: 6px 0 0; padding-left: 20px; }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 16px; border-radius: 6px; border: 1px solid transparent; font: inherit; font-weight: 600; cursor: pointer; }
.btn:disabled { cursor: not-allowed; background: var(--disabled); color: var(--on-disabled); border-color: transparent; }
.btn-primary { background: var(--primary); color: var(--on-primary); }
.btn-primary:hover:not(:disabled) { background: var(--primary-container); }
.btn-secondary { background: var(--surface-lowest); color: var(--primary); border-color: var(--outline); }
.btn-secondary:hover:not(:disabled) { background: var(--surface-low); }
.btn-text { background: transparent; color: var(--primary); padding: 0 8px; }
.btn-text:hover:not(:disabled) { background: var(--surface-low); }
.btn-danger { background: var(--surface-lowest); color: var(--error); border-color: var(--error); }
.btn-danger:hover:not(:disabled) { background: var(--kritiek-vlak); }
.icon-btn { width: 44px; height: 44px; border: 0; background: transparent; font-size: 1.4rem; cursor: pointer; border-radius: 6px; }
.icon-btn:hover { background: var(--surface-low); }
.card { position: relative; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); padding: 20px; }
.card::before { content: ""; position: absolute; inset: 0 0 auto; height: 2px; border-radius: 10px 10px 0 0; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
.card.compact { padding: 16px; }
.card.flush { padding: 0; overflow: hidden; }
.card.flush .card-head { padding: 16px 16px 0; }
.card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
.card-head h4 { margin: 0; font-size: 1rem; display: flex; align-items: center; gap: 8px; }
.big-amount { margin: 0; font-size: 1.5rem; font-weight: 600; font-variant-numeric: tabular-nums; }
.icoon { color: var(--primary); }
.field { display: flex; flex-direction: column; gap: 4px; }
.label { font-size: .8rem; font-weight: 600; }
.input { width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; }
.input:focus-visible { outline: 2px solid var(--secondary); outline-offset: 0; box-shadow: 0 0 0 4px color-mix(in srgb, var(--secondary) 20%, transparent); }
.input:disabled { color: var(--on-disabled); background: var(--disabled); border-style: dashed; cursor: not-allowed; }
.hint { margin: 0; color: var(--on-surface-variant); font-size: .78rem; }
.error { margin: 0; color: var(--kritiek-tekst); font-size: .78rem; }
.group { display: flex; overflow: hidden; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); }
.group .input { border: 0; border-radius: 0; background: transparent; }
.group .input:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; }
.group.error-border { border-color: var(--error); }
.addon { display: inline-flex; align-items: center; padding: 0 12px; background: var(--surface-container); color: var(--on-surface-variant); border-right: 1px solid var(--outline); font-weight: 600; }
.addon.right { border-right: 0; border-left: 1px solid var(--outline); }
.badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 6px; border: 1px solid; font-size: .72rem; font-weight: 600; white-space: nowrap; }
.badge-succes { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.badge-aandacht { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.badge-kritiek { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.badge-info { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.badge-neutraal { color: var(--on-surface-variant); background: var(--surface-low); border-color: var(--outline-variant); }
.alert { border: 1px solid; border-radius: 8px; padding: 12px 14px; }
.alert p { margin: 4px 0 0; }
.alert-succes { color: var(--succes-tekst); background: var(--succes-vlak); border-color: var(--succes-rand); }
.alert-aandacht { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.alert-kritiek { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.alert-info { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.empty { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; padding: 18px 8px; }
.empty-icon { display: grid; place-items: center; width: 44px; height: 44px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.empty h4 { margin: 0; }
.skeleton { height: 38px; border-radius: 6px; background: var(--surface-high); animation: pulse 1.4s ease-in-out infinite; }
.skeleton.short { width: 65%; }
.skeleton.title { height: 22px; width: 45%; }
.skeletons { display: flex; flex-direction: column; gap: 8px; }
.loading { display: flex; align-items: center; gap: 10px; color: var(--on-surface-variant); }
.spinner { width: 16px; height: 16px; border: 2px solid var(--outline-variant); border-top-color: var(--primary); border-radius: 50%; display: inline-block; animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes pulse { 50% { opacity: .55; } }
.page-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px; border-bottom: 1px solid var(--outline-variant); padding-bottom: 14px; }
.page-title { margin: 0; font-size: 1.5rem; }
.page-intro { margin: 4px 0 0; color: var(--on-surface-variant); max-width: 640px; }
.page-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.help-dot { display: inline-grid; place-items: center; width: 20px; height: 20px; border: 1px solid var(--outline); border-radius: 50%; font-size: .7rem; color: var(--primary); }
.table { width: 100%; border-collapse: collapse; background: var(--surface-lowest); font-size: .86rem; }
.table th, .table td { padding: 8px 10px; border-bottom: 1px solid var(--outline-variant); text-align: left; vertical-align: top; }
.table th { color: var(--on-surface-variant); font-size: .76rem; text-transform: uppercase; letter-spacing: .04em; }
.table .amount { text-align: right; font-variant-numeric: tabular-nums; }
.table .mono, .mono { font-family: var(--mono); }
.table.zebra tbody tr:nth-child(even) { background: var(--zebra); }
.table tr.marked { box-shadow: inset 4px 0 0 var(--primary); }
.table.gestapeld { max-width: 400px; background: transparent; }
.table.gestapeld thead { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
.table.gestapeld, .table.gestapeld tbody, .table.gestapeld tr, .table.gestapeld td { display: block; width: 100%; box-sizing: border-box; }
.table.gestapeld tbody > tr { margin-bottom: 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); padding: 6px 12px; }
.table.gestapeld tbody > tr > td { display: flex; justify-content: space-between; gap: 8px; border-bottom: 0; padding: 6px 0; text-align: right; }
.table.gestapeld tbody > tr > td::before { content: attr(data-label); content: attr(data-label) / ""; color: var(--on-surface-variant); font-size: .8rem; text-align: left; }
.empty-cell { text-align: center; color: var(--on-surface-variant); padding: 20px; }
.table-scroll { overflow-x: auto; }
.th-sort { cursor: pointer; }
.th-sort.sorted { background: var(--surface-low); border-bottom: 2px solid var(--primary); }
.toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px; }
.filter-panel { display: flex; flex-wrap: wrap; gap: 10px; padding: 12px; margin-bottom: 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); }
.check { display: inline-flex; align-items: center; gap: 6px; }
.kleurveld { display: flex; align-items: center; gap: 8px; }
.kaart-raster { display: grid; gap: 12px; }
.keuze-kaart { display: flex; gap: 12px; align-items: flex-start; padding: 12px; border: 2px solid var(--outline-variant); border-radius: 10px; cursor: pointer; }
.keuze-kaart > span:last-child { display: grid; gap: 4px; }
.keuze-kaart.gekozen { border-color: var(--primary); background: var(--surface-low); }
.icoon-vak { display: inline-grid; place-items: center; min-width: 24px; color: var(--primary); font-weight: 700; }
.voorbeeld { display: block; margin-top: 4px; font-family: ui-monospace, monospace; }
.tab-kaarten { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.tab-kaart { display: flex; gap: 8px; align-items: flex-start; min-height: 44px; padding: 8px 12px; border: 2px solid var(--outline-variant); border-radius: 10px; background: transparent; color: inherit; text-align: left; text-decoration: none; font: inherit; }
.tab-kaart > span:last-child { display: grid; gap: 2px; }
.tab-kaart.actief { border-color: var(--primary); color: var(--primary); }
.tegel-rij { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
.tegel { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; min-height: 96px; border: 2px solid var(--outline-variant); border-radius: 10px; background: transparent; color: inherit; font: inherit; font-weight: 600; }
.tegel.gestippeld { border-style: dashed; }
.sleepgebied { display: grid; justify-items: center; gap: 12px; padding: 20px; border: 2px dashed var(--outline); border-radius: 10px; text-align: center; }
.sleepgebied p { margin: 0; }
.gl-vier { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 16px; margin: 0; }
.gl-vier dd { margin: 0; min-height: 1.2em; }
.blad-voorbeeld { display: grid; gap: 10px; padding: 12px 16px 16px; border: 1px solid var(--outline-variant); border-radius: 16px 16px 0 0; box-shadow: 0 -8px 24px rgb(0 0 0 / .12); }
.blad-voorbeeld h4 { margin: 0; }
.greep { justify-self: center; width: 40px; height: 4px; border-radius: 999px; background: var(--outline-variant); }
.kleurveld input[type="color"] { inline-size: 44px; block-size: 44px; padding: 2px; border: 1px solid var(--outline-variant); border-radius: 6px; background: transparent; }
.pager { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 10px; }
.pager-size { margin-left: auto; display: flex; align-items: center; gap: 8px; font-size: .8rem; }
.pager-size .input { width: auto; min-height: 44px; }
.tasks { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--outline-variant); }
.task { display: flex; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--outline-variant); }
.task-check { display: flex; min-height: 44px; align-items: center; gap: 10px; cursor: pointer; }
.task-check input { width: 18px; height: 18px; }
.task-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.task-title { font-weight: 600; }
.task-desc { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .82rem; }
.revs { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.rev { border: 1px solid var(--outline-variant); border-radius: 8px; padding: 12px; }
.rev-head { display: flex; flex-wrap: wrap; gap: 10px; align-items: baseline; color: var(--on-surface-variant); font-size: .8rem; }
.rev-head strong { color: var(--on-surface); }
.rev-count { margin-left: auto; }
.rev details { margin-top: 6px; }
.diff { display: grid; gap: 4px; font-size: .8rem; }
.diff div { display: flex; flex-wrap: wrap; gap: 6px; }
.old { color: var(--kritiek-tekst); }
.new { color: var(--succes-tekst); }
.rev-form { border: 1px solid var(--aandacht-rand); background: var(--aandacht-vlak); border-radius: 8px; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
.stepper { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0; padding: 0; }
.step { position: relative; z-index: 1; display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface-variant); font-size: .84rem; }
.step .num { display: grid; place-items: center; width: 26px; height: 26px; border: 1px solid var(--outline); border-radius: 50%; font-size: .75rem; }
.step.active { background: var(--surface-low); color: var(--on-surface); border-color: var(--primary); box-shadow: inset 0 0 0 1px var(--primary); }
.step.active .num { border-color: var(--primary); }
.step.done { color: var(--on-surface); border-color: var(--succes-rand); background: var(--succes-vlak); }
.step.done .num { background: var(--succes-vlak); border-color: var(--succes-rand); color: var(--succes-tekst); }
.step-knop { display: flex; min-height: 44px; align-items: center; gap: 8px; border: 0; background: transparent; color: inherit; font: inherit; padding: 0 8px; border-radius: 6px; }
.step-knop:hover { background: var(--surface-low); }
.stepper.cards { position: relative; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
.stepper.cards::before { content: ""; position: absolute; left: 8%; right: 8%; top: 22px; height: 1px; background: var(--outline-variant); }
.stepper.chips { flex-wrap: nowrap; overflow-x: auto; }
.stepper.readonly .step { background: var(--surface-low); }
.progress { height: 10px; border-radius: 999px; background: var(--surface-high); overflow: hidden; }
.progress > span { display: block; height: 100%; background: var(--primary); border-radius: 999px; }
.progress.attention > span { background: var(--aandacht-tekst); }
.progress.indeterminate > span { width: 33%; animation: slide 1.2s ease-in-out infinite; }
@keyframes slide { 50% { transform: translateX(200%); } }
.werkvlak { position: relative; overflow: hidden; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); box-shadow: 0 1px 2px rgb(11 28 48 / .06), 0 8px 24px -12px rgb(11 28 48 / .18); }
.werkvlak::before { content: ""; position: absolute; inset: 0 auto 0 0; width: 4px; background: var(--secondary); }
.werkvlak-kop { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 14px 20px 14px 28px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-low); }
.werkvlak-kop .tegel { display: inline-flex; width: 40px; height: 40px; align-items: center; justify-content: center; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--secondary); }
.werkvlak-kop h4 { margin: 0; font-size: 1.1rem; }
.werkvlak-kop p { margin: 0; color: var(--on-surface-variant); font-size: .8rem; }
.werkvlak-sectie { display: grid; gap: 12px 32px; padding: 18px 20px 18px 28px; border-top: 1px solid var(--outline-variant); }
.werkvlak-kop + .werkvlak-sectie { border-top: 0; }
.werkvlak-sectie.focus { background: color-mix(in srgb, var(--surface-low) 60%, transparent); }
.werkvlak-sectie h5 { margin: 0; font-size: 1rem; }
.werkvlak-sectie .velden { display: grid; gap: 14px; }
@media (min-width: 720px) { .werkvlak-sectie { grid-template-columns: 15rem minmax(0, 1fr); } .werkvlak-sectie .velden { grid-template-columns: 1fr 1fr; } }
.werkvlak-voet { padding: 12px 20px 12px 28px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.form-footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; border-top: 1px solid var(--outline-variant); padding-top: 14px; margin-top: 14px; }
.wizard { border: 1px solid var(--outline-variant); border-radius: 10px; padding: 16px; background: var(--surface-lowest); }
.wizard.phone { max-width: 340px; }
.wv-pagina { position: relative; padding: 18px; border-radius: 10px; background: repeating-linear-gradient(0deg, var(--surface-low), var(--surface-low) 14px, var(--surface-lowest) 14px, var(--surface-lowest) 28px); overflow: hidden; }
.deklaag-vb { position: relative; display: grid; place-items: center; min-height: 220px; padding: 16px; border-radius: 10px; overflow: hidden; background: repeating-linear-gradient(45deg, var(--surface-lowest) 0 12px, var(--outline-variant) 12px 13px); }
.deklaag-vb.deklaag-onder { place-items: end stretch; padding: 0; }
.deklaag-vb > .dialog { position: relative; width: min(28rem, 100%); }
.deklaag-laag { position: absolute; inset: 0; backdrop-filter: blur(6px); }
.deklaag-venster { background: color-mix(in srgb, var(--overlay, #0d1030) 30%, transparent); }
.deklaag-blad { background: color-mix(in srgb, var(--overlay, #0d1030) 45%, transparent); }
.wv-deklaag { position: absolute; inset: 0; background: rgba(11, 28, 48, .32); backdrop-filter: blur(6px); }
.wv-venster { position: relative; display: flex; flex-direction: column; max-height: 90vh; border: 1px solid var(--outline-variant); border-radius: 12px; background: #ffffff; box-shadow: 0 24px 60px rgba(11, 28, 48, .28); overflow: hidden; }
.wv-telefoon { max-width: 340px; border-radius: 0; }
.wv-kop { position: relative; display: flex; align-items: flex-start; gap: 12px; padding: 14px 16px; border-bottom: 1px solid var(--outline-variant); }
.wv-kop::after { content: ""; position: absolute; inset: auto 0 -1px; height: 2px; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
.wv-kop h4 { margin: 0; }
.wv-kop-smal { align-items: center; gap: 6px; padding: 6px 8px; }
.wv-kop-smal h4 { flex: 1; font-size: 14px; }
.wv-icoon { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 8px; background: var(--surface-high, #dce9ff); color: var(--primary); }
.wv-titels { flex: 1; }
.wv-titels p { margin: 2px 0 0; }
.wv-band { padding: 12px 16px; border-bottom: 1px solid var(--outline-variant); }
.wv-inhoud { padding: 16px; }
.wv-voet { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--outline-variant); }
.dialog { border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 18px 40px rgba(12, 25, 56, .18); overflow: hidden; }
.dialog-head { position: relative; display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; padding: 14px 16px; border-bottom: 1px solid var(--outline-variant); }
.dialog-head::after { content: ""; position: absolute; inset: auto 0 -1px; height: 2px; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
.dialog-head h4 { margin: 0; }
.dialog-body { padding: 16px; }
.dialog-foot { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--outline-variant); }
.dialog-groot { min-height: 240px; }
.combo { position: relative; }
.combo-list { margin-top: 4px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); overflow: hidden; }
.combo-option { padding: 10px 12px; }
.combo-option.active { background: var(--surface-low); color: var(--primary); }
.choices { border: 0; padding: 0; margin: 0; }
.choices legend { font-weight: 700; margin-bottom: 8px; }
.choice-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; }
.choice-grid.one { grid-template-columns: 1fr; }
.choice { display: block; border: 2px solid var(--outline); border-radius: 8px; padding: 12px; background: var(--surface-lowest); }
.choice.selected { border-color: var(--primary); background: var(--surface-low); }
.choice.disabled { opacity: .8; border-color: var(--outline-variant); }
.pill { display: inline-block; margin-left: 6px; padding: 1px 6px; border-radius: 4px; background: var(--surface-container); font-size: .7rem; }
.ai-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--primary); background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; }
.ai-btn.busy { opacity: .8; }
.ai-btn.off { color: var(--on-surface-variant); border-color: var(--outline); border-style: dashed; cursor: not-allowed; }
.ai-btn.klaar { background: var(--primary); color: var(--on-primary); }
.tip { border: 1px solid var(--outline-variant); border-left: 4px solid var(--secondary); border-radius: 8px; padding: 12px 14px; background: var(--surface-lowest); }
.tip h4 { margin: 2px 0 4px; }
.tip-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.banner { border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface-lowest); }
.banner-img { display: grid; place-items: center; min-height: 90px; background: var(--surface-container); color: var(--on-surface-variant); font-size: .8rem; }
.banner > :not(.banner-img) { margin-left: 14px; margin-right: 14px; }
.banner h4 { margin: 4px 0 8px; }
.banner .btn { margin-bottom: 14px; }
.banner.phone { max-width: 340px; }
.side-panel { border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); box-shadow: 0 18px 40px rgba(12, 25, 56, .12); padding: 14px; }
.side-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.side-head h4 { margin: 0; }
.help { border: 1px solid var(--outline-variant); border-radius: 8px; padding: 14px; background: var(--surface-lowest); }
.help h4, .help h5 { margin: 0 0 6px; }
.help dl { margin: 0; }
.help dt { font-weight: 600; }
.help dd { margin: 0 0 6px; color: var(--on-surface-variant); }
.help-closed { border: 1px solid var(--outline-variant); border-radius: 8px; padding: 10px 12px; }
.page-a4 { width: min(100%, 520px); min-height: 340px; padding: 24px; border: 1px solid var(--outline-variant); background: #fff; box-shadow: 0 4px 14px rgba(12, 25, 56, .08); }
.page-a4.breed { width: 100%; }
.page-a4 h4 { margin: 0 0 4px; }
.page-foot { margin-top: 24px; padding-top: 8px; border-top: 1px solid var(--outline-variant); color: var(--on-surface-variant); font-size: .78rem; }
.watermark-box { position: relative; min-height: 120px; border: 1px solid var(--outline-variant); background: #fff; padding: 16px; overflow: hidden; }
.watermark { position: absolute; inset: 0; display: grid; place-items: center; font-size: 2rem; font-weight: 800; letter-spacing: .12em; color: rgba(0, 40, 142, .12); transform: rotate(-24deg); pointer-events: none; }
.watermark.klein { font-size: 1.1rem; }
.watermark.groot { font-size: 3.2rem; }
.brief { width: min(100%, 520px); min-height: 300px; padding: 24px; border: 1px solid var(--outline-variant); background: #fff; }
.brief-head { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 18px; }
.brief-logo { font-weight: 800; letter-spacing: .1em; color: var(--primary); margin-bottom: 18px; }
.chart { min-height: 140px; }
.chart.bars { display: flex; align-items: flex-end; gap: 8px; height: 140px; padding: 8px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.bar { flex: 1; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 4px; height: 100%; }
.bar span { width: 100%; max-width: 26px; background: var(--primary); border-radius: 3px 3px 0 0; }
.bar small { color: var(--on-surface-variant); font-size: .68rem; }
.chart.line { width: 100%; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.pie { width: 150px; height: 150px; border-radius: 50%; margin: 0 auto; background: conic-gradient(var(--primary) 0 60%, var(--secondary) 60% 85%, var(--surface-high) 85% 100%); }
.empty-chart { display: grid; place-items: center; border: 1px dashed var(--outline); border-radius: 8px; padding: 18px; }
.swatches { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.swatch { width: 36px; height: 36px; border: 2px solid transparent; border-radius: 8px; cursor: pointer; }
.swatch.selected { border-color: var(--on-surface); }
.swatch:disabled { opacity: .4; cursor: not-allowed; }
.kleuren { border: 0; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.kleuren legend { font-weight: 700; margin-bottom: 4px; }
.kleurrij { display: flex; min-height: 44px; align-items: center; gap: 8px; }
.kleurrij input { width: 44px; height: 44px; }
.dropzone { display: flex; flex-direction: column; gap: 8px; min-height: 100px; padding: 12px; border: 2px dashed var(--outline); border-radius: 8px; background: var(--surface-lowest); }
.dropzone.active { border-color: var(--primary); background: var(--surface-low); }
.drop-item { padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-lowest); }
.drop-item.dragging { opacity: .6; }
.drop-item.focus { outline: 2px solid var(--secondary); }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
@media (max-width: 900px) {
  .shell { grid-template-columns: minmax(0, 1fr); }
  .sidebar { position: static; height: auto; max-height: 34vh; border-right: 0; border-bottom: 1px solid var(--outline-variant); }
  .sidebar nav { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
  .sidebar .nav-kop { grid-column: 1 / -1; }
  .main { min-width: 0; padding: 20px 16px 60px; }
  .props { font-size: .78rem; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
@media print {
  .sidebar, .improve { display: none; }
  .shell { display: block; }
  .component { break-inside: auto; }
  .state, .props tr { break-inside: avoid; }
  details > *:not(summary) { display: block !important; }
  details > summary { display: none; }
}
.btn-link { border: 0; background: none; padding: 0; color: var(--primary); font: inherit; cursor: pointer; text-underline-offset: 2px; }
.btn-link:hover:not(:disabled) { text-decoration: underline; }
.btn-link:disabled { color: var(--on-disabled); cursor: not-allowed; }
.btn-icoon { width: 44px; padding: 0; }
.flyout-opener { border: 0; color: var(--primary); background: color-mix(in srgb, var(--primary) 10%, var(--surface-lowest)); }
.flyout-opener[aria-expanded="true"] { background: color-mix(in srgb, var(--primary) 16%, var(--surface-lowest)); outline: 1px solid var(--primary); outline-offset: -1px; }
.flyout-item:hover { background: var(--surface-low); }
.flyout-item:focus-visible { outline: 2px solid var(--primary); outline-offset: -2px; }
.flyout-schuifhint[hidden] { display: none; }
.flyout-schuifhint { pointer-events: none; position: absolute; left: 0; right: 0; bottom: 0; height: 28px; background: linear-gradient(to top, var(--surface-lowest), color-mix(in srgb, var(--surface-lowest) 85%, transparent), transparent); }
.badge-stip { position: absolute; right: 4px; top: 4px; min-width: 20px; border-radius: 999px; padding: 0 4px; background: var(--status-aandacht-tekst); color: var(--on-primary); font-size: 12px; line-height: 20px; }
.btn-gedrukt { background: var(--primary); color: #fff; border-color: var(--primary); }
.rij-knoppen { display: flex; gap: 8px; flex-wrap: wrap; }
.btn-rij { display: flex; flex-direction: column; align-items: flex-start; width: 100%; min-height: 44px; padding: 8px 12px; border: 0; border-radius: 6px; background: transparent; font: inherit; text-align: left; cursor: pointer; }
.btn-rij:hover { background: var(--surface-low); }
.uitklapkop { display: flex; width: 100%; min-height: 44px; align-items: center; justify-content: space-between; gap: 8px; border: 0; border-radius: 6px; background: transparent; font: inherit; font-weight: 600; text-align: left; cursor: pointer; }
.uitklapkop:hover:not(:disabled) { background: var(--surface-low); }
.uitklapkop:disabled { color: var(--on-disabled); cursor: not-allowed; }
.uitklapkop .draai { display: inline-block; transform: rotate(180deg); }
.keuze { display: flex; min-height: 44px; align-items: center; gap: 12px; }
.keuze input { width: 20px; height: 20px; accent-color: var(--primary); }
.keuzegroep { border: 0; padding: 0; margin: 0; }
.tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--outline-variant); }
.tabs-pil { display: inline-flex; gap: 4px; padding: 4px; border-radius: 6px; background: var(--surface-container); }
.tab { min-height: 44px; padding: 0 12px; border: 0; border-bottom: 2px solid transparent; background: transparent; font: inherit; color: var(--on-surface-variant); cursor: pointer; }
.tab.actief { border-bottom-color: var(--primary); color: var(--primary); }
.tabs-pil .tab { border-bottom: 0; border-radius: 4px; }
.tabs-pil .tab.actief { background: var(--surface-lowest); font-weight: 600; }
.tab:disabled { color: var(--on-disabled); cursor: not-allowed; }
.zoekveld { display: flex; align-items: center; gap: 4px; }
${kiezer.css}
${schakelaar.css}
${immersiefCss}
</style>
</head>
<body>
<a class="skip" href="#inhoud">Naar de inhoud</a>
<div class="shell">
  <aside class="sidebar">
    <p class="merk">Componentcatalogus</p>
    <p>Boekhouder v3 · opent in het lichte thema · ${secties.length} componenten</p>
    ${kiezer.html}
    ${schakelaar.html}
    <nav aria-label="Componenten">${nav}</nav>
  </aside>
  <main class="main" id="inhoud">
    <header class="intro">
      <p class="kicker">Ontwerpsysteem</p>
      <h1>Alle componenten, hun toestanden en hun grenzen</h1>
      <p>Deze catalogus is de visuele referentie naast <code>packages/ui</code>. Elke sectie noemt de props en toont vijf of meer toestanden in het standaard lichte thema; bij de bestaande componenten staat welke uitbreiding op 23-11-2026 is gebouwd. De HTML is statisch: hij toont de bedoelde vorm, niet de live React-state. De bron van waarheid blijft de code en de tests.</p>
      <p>Onder elk component staat een blok <strong>Immersieve varianten</strong>: acht ontwerpverkenningen per component, met een knop om de beweging opnieuw af te spelen. Met <em>Thema</em> in de zijbalk bekijkt u alles in een ander thema, met glas of animaties uit; de catalogus opent altijd licht en bewaart die keuze niet. Secties met de kop <em>Kandidaat-component</em> zijn elementen die nu los in de schermen zijn gebouwd, of als eenmalig bouwsel in de app staan, en een gedeeld component in <code>packages/ui</code> zouden moeten worden. Hoe een variant in het product komt, staat in <a href="IMMERSIEF-HANDLEIDING.md">docs/IMMERSIEF-HANDLEIDING.md</a>; de inventaris van de kandidaten in <a href="COMPONENTEN-STANDAARDISATIE.md">docs/COMPONENTEN-STANDAARDISATIE.md</a>.</p>
      <p class="note">Alle namen, bedragen, rekeningen en datums hieronder zijn verzonnen voorbeelden. Gegenereerd met <code>node tools/componenten/genereer-catalogus.mjs</code>; wijzig de generator, niet dit bestand.</p>
    </header>${keuzehulp}
    ${secties.join("")}
  </main>
</div>
${immersiefScripts}
</body>
</html>`;

const aantallen = Object.entries(immersief).map(([id, lijst]) => [id, lijst.length]);
if (uitPad) {
  mkdirSync(dirname(resolve(uitPad)), { recursive: true });
  writeFileSync(resolve(uitPad), html, "utf8");
  console.log(
    alleen
      ? `Voorbeeld geschreven: ${resolve(uitPad)} (${alleen}: ${immersief[alleen]?.length ?? 0} varianten, ${diepteVarianten[alleen]?.length ?? 0} met diepte)`
      : `Volledige catalogus geschreven: ${resolve(uitPad)} (${secties.length} componenten; ${kleurvertaling.vertaald.length} kleuren vertaald, ${kleurvertaling.rest.length} blijven staan)`,
  );
} else if (process.argv.includes("--tel")) {
  for (const [id, n] of aantallen) {
    const d = diepteVarianten[id]?.length ?? 0;
    console.log(`${n === 8 && (d === 0 || d === 2) ? "ok " : "!! "}${String(n).padStart(2)} ${id}${d ? ` (+${d} met diepte)` : ""}`);
  }
} else if (process.argv.includes("--controleer")) {
  const bestaand = readFileSync(doel, "utf8");
  if (bestaand !== html) {
    console.error("docs/componenten.html is verouderd; draai node tools/componenten/genereer-catalogus.mjs.");
    process.exit(1);
  }
  console.log(`Catalogus is actueel (${secties.length} componenten, ${(html.match(/<figure class="state[ "]/g) ?? []).length} toestanden, ${aantallen.reduce((a, [, n]) => a + n, 0)} immersieve varianten, ${Object.values(diepteVarianten).reduce((a, l) => a + l.length, 0)} met diepte).`);
} else {
  mkdirSync(dirname(doel), { recursive: true });
  writeFileSync(doel, html, "utf8");
  console.log(`Geschreven: ${doel} (${(html.length / 1024).toFixed(1)} kB, ${secties.length} componenten, ${aantallen.reduce((a, [, n]) => a + n, 0)} immersieve varianten, ${Object.values(diepteVarianten).reduce((a, l) => a + l.length, 0)} met diepte)`);
}
