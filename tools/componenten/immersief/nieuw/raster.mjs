// Kandidaat-component Raster, container en stapel (layouthulpen): zes toestanden en acht immersieve varianten.
// Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Een hulpstuk, geen nieuw ontwerp: de maten komen uit
// packages/ui/src/tokens.css (--spacing-gutter, --spacing-gutter-compact, --spacing-detailpaneel), uit Frame.tsx
// (kantlijn px-4, vanaf sm px-6) en uit UI-spec §3.1 (drie inhoudsbreedtes, ritme space-y-5). De breekpunten zijn die
// van Tailwind (sm 640, md 768, lg 1024, xl 1280 px); het raster volgt de meest gebruikte reeks sm:grid-cols-2
// lg:grid-cols-3. In de catalogus reageert het raster op de breedte van de figuur (container queries), in het product
// op die van het venster. Alle beweging gebruikt transform of opacity.
import { variant, staat } from "../runtime.mjs";

const P = "nw-raster-";
const X = "im-x-raster-";

// Zelfde inhoud in elke figuur: zes kerncijfers van een administratie (verzonnen).
const TEGELS = [
  ["Omzet dit kwartaal", "€ 48.210,00"],
  ["Openstaand debiteuren", "€ 12.845,50"],
  ["Te betalen crediteuren", "€ 7.302,15"],
  ["Banksaldo zakelijk", "€ 23.118,40"],
  ["Nog te boeken", "14 mutaties"],
  ["Kosten deze maand", "€ 3.964,72"],
];
const tegels = (k, extra = "") =>
  TEGELS.map(([l, b], i) => `<div class="${k}tegel"${extra ? ` ${extra}` : ""} style="--i:${i}"><span class="${k}label">${l}</span><span class="${k}bedrag">${b}</span></div>`).join("");

// Mutaties voor de plakkende kop en voet; bedragen in centen.
const MUT = [
  ["03-11", "Drukkerij Veldman", 41745],
  ["04-11", "Huur kantoor november", 125000],
  ["06-11", "Bakker & Zn. (factuur 2026-118)", 158025],
  ["07-11", "Kantoorhuis Oost", 8990],
  ["10-11", "Telecom zakelijk", 6495],
  ["12-11", "Studio Lindeboom", 72600],
  ["14-11", "Parkeren gemeente", 1850],
  ["17-11", "Koffie & Co", 3420],
  ["19-11", "Webhosting jaar", 23958],
];
const euro = (c) => {
  const n = Math.abs(c), e = Math.floor(n / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (c < 0 ? "−" : "") + "€ " + e + "," + String(n % 100).padStart(2, "0");
};
const somMut = MUT.reduce((s, r) => s + r[2], 0);

/* Schematische schermen (320, 768, 1280 px naast elkaar, op schaal). */
const scherm = (w, kant, zij, kol, n = 6) =>
  `<div class="${P}scherm" style="--w:${w}"><div class="${P}venster">${zij ? `<span class="${P}zij" aria-hidden="true"></span>` : ""}<div class="${P}main" style="--kant:${kant}"><div class="${P}cont"${kol ? ` style="--kol:${kol}"` : ""}>${kol ? `<span class="${P}blok"></span>`.repeat(n) : `<span class="${P}regel"></span><span class="${P}regel ${P}kort"></span><span class="${P}regel"></span>`}</div></div></div><p class="${P}maat"><strong>${w} px</strong></p></div>`;

const stapelRij = (r, px, tel, uitleg) =>
  `<div class="${P}ritme"><div class="${P}st" style="--gap:${px}px" aria-hidden="true"><span></span><span></span><span></span></div><p><strong>space-y-${r}</strong> · ${px} px<br><span class="${P}stil">${tel}${uitleg ? ` · ${uitleg}` : ""}</span></p></div>`;

const mutTabel = (pre, opties = {}) => {
  const rijen = MUT.map(([d, o, c], i) =>
    opties.kies
      ? `<tr><td class="${X}kies"><label for="${pre}-k${i}"><input type="checkbox" id="${pre}-k${i}" data-imr-c="${c}"${i === 2 || i === 5 ? " checked" : ""}><span class="${P}sr">Kies ${o}</span></label></td><td>${o}<span class="${P}sr">, ${d}</span></td><td class="amount">${euro(c)}</td></tr>`
      : `<tr><td>${d}</td><td>${o}</td><td class="amount">${euro(c)}</td></tr>`
  ).join("");
  const kop = `<thead><tr>${opties.kies ? `<th scope="col"><span class="${P}sr">Kiezen</span></th>` : `<th scope="col">Datum</th>`}<th scope="col">Omschrijving</th><th scope="col" class="amount">Bedrag</th></tr></thead>`;
  const voet = opties.kies
    ? `<tfoot><tr><th scope="row" colspan="2">Geselecteerd (<span data-imr-n>2</span>)</th><td class="amount"><span class="${X}som" data-imr-som aria-live="polite">${euro(158025 + 72600)}</span></td></tr></tfoot>`
    : `<tfoot><tr><th scope="row" colspan="2">Totaal november</th><td class="amount">${euro(somMut)}</td></tr></tfoot>`;
  return `<table class="table ${P}tabel">${kop}<tbody>${rijen}</tbody>${voet}</table>`;
};

const CHIPS = ["Alle rekeningen", "Open", "November", "Zonder bon", "Boven € 500,00", "Bank ING", "Met AI-voorstel", "Uitgaand", "Gemarkeerd"];

export const css =
  `
.${P}sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.${P}stil { color: var(--on-surface-variant); font-size: .8rem; }
.states > .state:has(.${P}breed), .im-grid > .im-state:has(.${X}breed) { grid-column: 1 / -1; }
.${P}schermen { display: flex; align-items: flex-end; gap: 10px; min-width: 0; }
.${P}scherm { flex: var(--w) 1 0; min-width: 0; }
.${P}venster { display: flex; height: 132px; border: 1px solid var(--outline); border-radius: 8px; background: var(--surface); overflow: hidden; }
.${P}zij { flex: 0 0 18.75%; background: var(--surface-container); border-right: 1px solid var(--outline-variant); }
.${P}main { flex: 1; min-width: 0; padding: 10px var(--kant); background: repeating-linear-gradient(135deg, transparent 0 4px, color-mix(in srgb, var(--secondary) 10%, transparent) 4px 5px); }
.${P}cont { max-width: var(--max, 100%); margin-inline: auto; height: 100%; display: grid; grid-template-columns: repeat(var(--kol, 1), 1fr); align-content: start; gap: 4px; padding: 6px; background: var(--surface-lowest); border: 1px dashed var(--secondary); border-radius: 4px; }
.${P}regel { height: 6px; border-radius: 3px; background: var(--surface-high); }
.${P}kort { width: 60%; }
.${P}blok { height: 22px; border: 1px solid var(--outline-variant); border-radius: 3px; background: linear-gradient(90deg, var(--surface-high) 0 40%, transparent 40%) 4px 5px / 70% 4px no-repeat, linear-gradient(90deg, transparent 0 55%, var(--primary) 55%) 0 14px / calc(100% - 4px) 4px no-repeat, var(--surface-lowest); }
.${P}maat { margin: 6px 0 0; font-size: .78rem; text-align: center; white-space: nowrap; }
.${P}legenda { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 12px 0 0; padding: 0; list-style: none; font-size: .8rem; color: var(--on-surface-variant); }
.${P}legenda b { color: var(--on-surface); }
.${P}rc { container: ${P}rc / inline-size; min-width: 0; }
.${P}raster, .${X}raster { margin: 0; padding: 0; list-style: none; }
.${P}raster { display: grid; grid-template-columns: 1fr; gap: var(--spacing-gutter, 1rem); }
@container ${P}rc (min-width: 40rem) { .${P}raster { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container ${P}rc (min-width: 64rem) { .${P}raster { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.${P}tegel, .${X}tegel { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 12px; min-width: 0; padding: 12px 14px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${P}label, .${X}label { min-width: 0; color: var(--on-surface-variant); font-size: .84rem; overflow-wrap: break-word; }
.${P}bedrag, .${X}bedrag { margin-left: auto; white-space: nowrap; text-align: right; font-weight: 600; font-variant-numeric: tabular-nums; }
.${P}live { margin: 14px 0 6px; font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); }
.${P}ritmes { display: grid; gap: 10px; }
.${P}ritme { display: flex; align-items: center; gap: 12px; }
.${P}ritme p { margin: 0; font-size: .84rem; min-width: 0; }
.${P}st { flex: 0 0 64px; display: flex; flex-direction: column; gap: var(--gap); padding: 4px; border: 1px solid var(--outline-variant); border-radius: 6px; background: repeating-linear-gradient(0deg, color-mix(in srgb, var(--secondary) 14%, transparent) 0 1px, transparent 1px 4px); }
.${P}st span { height: 8px; border-radius: 3px; background: var(--surface-lowest); border: 1px solid var(--outline); }
.${P}cluster { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.${P}cluster .btn { min-height: 44px; }
.${P}smal { max-width: 240px; margin-top: 12px; padding: 8px; border: 1px dashed var(--outline); border-radius: 8px; }
.${P}scroll { max-height: 220px; overflow: auto; border: 1px solid var(--outline-variant); border-radius: 8px; overscroll-behavior: contain; }
.${P}scroll:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${P}tabel { min-width: 0; }
.${P}tabel th, .${P}tabel td { padding: 6px 8px; }
.${P}tabel thead th { text-transform: none; letter-spacing: 0; font-size: .8rem; }
.${P}tabel td { overflow-wrap: break-word; }
.${P}tabel .amount { white-space: nowrap; }
.${P}tabel thead th { position: sticky; top: 0; z-index: 1; background: var(--surface-low); }
.${P}tabel tfoot th, .${P}tabel tfoot td { position: sticky; bottom: 0; z-index: 1; background: var(--surface-low); border-top: 1px solid var(--outline); border-bottom: 0; font-weight: 700; text-align: left; }
.${P}tabel tfoot td.amount { text-align: right; }
.${P}bp { width: 100%; }
.${P}bp td:first-child { white-space: nowrap; font-weight: 600; }
.${P}bp code { white-space: nowrap; }
.${P}bp td:nth-child(2) { white-space: nowrap; font-variant-numeric: tabular-nums; }
`
  /* ------------------------------------------------------------ varianten */ +
  `
.${X}rc { container: ${X}rc / inline-size; width: 100%; min-width: 0; }
.${X}raster { display: grid; grid-template-columns: 1fr; gap: var(--spacing-gutter, 1rem); }
@container ${X}rc (min-width: 40rem) { .${X}raster { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container ${X}rc (min-width: 64rem) { .${X}raster { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.${X}scroll { position: relative; width: 100%; max-height: 240px; overflow: auto; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface); overscroll-behavior: contain; }
.${X}scroll:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}kop { position: sticky; top: 0; z-index: 2; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; padding: 8px 12px; background: var(--surface-lowest); border-bottom: 1px solid transparent; transition: border-color .2s; }
.${X}kop::after { content: ""; position: absolute; left: 0; right: 0; top: 100%; height: 10px; background: linear-gradient(rgba(15,42,92,.14), transparent); opacity: 0; transition: opacity .2s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.${X}los .${X}kop { border-bottom-color: var(--outline-variant); }
.${X}los .${X}kop::after { opacity: 1; }
.${X}kop h4 { margin: 0; font-size: .95rem; min-width: 0; overflow-wrap: break-word; }
.${X}kop .btn { min-height: 44px; }
.${X}inh { display: grid; gap: 12px; padding: 12px; }
.${X}hint { margin: 6px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${X}kies { width: 36px; }
.${X}kies label { display: inline-grid; place-items: center; width: 44px; height: 44px; margin: -10px -12px; cursor: pointer; }
.${X}kies input { width: 18px; height: 18px; accent-color: var(--primary); }
.${X}scroll .table td, .${X}scroll .table th { vertical-align: middle; }
.${X}som { display: inline-block; padding: 0 4px; border-radius: 4px; }
.${X}som.${X}licht { animation: ${X}licht .2s cubic-bezier(.2,.8,.2,1) 2 alternate; }
@keyframes ${X}licht { to { background: var(--info-vlak); box-shadow: 0 0 0 1px var(--info-rand); } }
.${X}keuze { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 10px; padding: 0; border: 0; }
.${X}keuze legend { width: 100%; margin-bottom: 4px; font-size: .8rem; font-weight: 600; color: var(--on-surface-variant); }
.${X}keuze .btn[aria-pressed="true"] { background: var(--info-vlak); border-color: var(--secondary); color: var(--primary); box-shadow: inset 0 0 0 1px var(--secondary); }
.${X}frame { container: ${X}fr / inline-size; width: 100%; max-width: var(--fw, 320px); margin-inline: auto; outline: 1px solid var(--outline); outline-offset: -1px; border-radius: 10px; background: var(--surface); }
.${X}frame > .${X}raster { padding: 12px; }
@container ${X}fr (min-width: 40rem) { .${X}frame > .${X}raster { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container ${X}fr (min-width: 64rem) { .${X}frame > .${X}raster { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.${X}frame .${X}tegel { will-change: auto; }
.${X}meet { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); text-align: center; }
.${X}werk { container: ${X}wk / inline-size; width: 100%; min-width: 0; }
.${X}werkvlak { display: grid; grid-template-columns: minmax(0, 1fr); border: 1px solid var(--outline-variant); border-radius: 10px; overflow: hidden; background: var(--surface); }
.${X}werkkop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; padding: 8px 12px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); grid-column: 1 / -1; }
.${X}werkkop h4 { margin: 0; font-size: .95rem; }
.${X}werkinh { padding: 12px; min-width: 0; }
.${X}werkinh .${X}raster { grid-template-columns: 1fr; }
@container ${X}wk (min-width: 40rem) { .${X}werkinh .${X}raster { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.${X}paneel { min-width: 0; padding: 12px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${X}paneel[hidden] { display: none; }
.${X}paneel h5 { margin: 0 0 6px; font-size: .9rem; }
.${X}paneel dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; margin: 0; font-size: .84rem; }
.${X}paneel dt { color: var(--on-surface-variant); }
.${X}paneel dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.${X}paneel.${X}in { animation: ${X}lade .25s cubic-bezier(.2,.8,.2,1); }
@keyframes ${X}lade { from { opacity: 0; transform: translateY(10px); } }
@container ${X}wk (min-width: 48rem) {
  .${X}werkvlak:has(.${X}paneel:not([hidden])) { grid-template-columns: minmax(0, 1fr) var(--spacing-detailpaneel, 21.25rem); }
  .${X}paneel { border-top: 0; border-left: 1px solid var(--outline-variant); }
  .${X}paneel.${X}in { animation-name: ${X}lade-zij; }
}
@keyframes ${X}lade-zij { from { opacity: 0; transform: translateX(12px); } }
.${X}opbouw > * { animation: ${X}op .3s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i, 0) * 100ms); }
@keyframes ${X}op { from { opacity: 0; transform: translateY(8px); } }
.${X}stapel { display: flex; flex-direction: column; gap: 1.25rem; width: 100%; }
.${X}blok { padding: 12px 14px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); }
.${X}blok h4 { margin: 0 0 4px; font-size: .92rem; }
.${X}blok p { margin: 0; font-size: .84rem; color: var(--on-surface-variant); }
.${X}cl { display: flex; flex-wrap: wrap; gap: 8px; width: 100%; align-items: center; }
.${X}chip { display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 22px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .86rem; cursor: pointer; white-space: nowrap; }
.${X}chip[aria-pressed="true"] { background: var(--info-vlak); border-color: var(--secondary); color: var(--primary); }
.${X}chip:focus-visible, .${X}meer:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}meer { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 12px; border: 1px dashed var(--secondary); border-radius: 22px; background: transparent; color: var(--primary); font: inherit; font-size: .86rem; font-weight: 600; cursor: pointer; }
.${X}meer svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}meer[aria-expanded="true"] svg { transform: rotate(180deg); }
.${X}extra { display: contents; }
.${X}extra[hidden] { display: none; }
.${X}extra:not([hidden]) > * { animation: ${X}uit .25s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i, 0) * 30ms); }
@keyframes ${X}uit { from { opacity: 0; transform: translateY(-6px) scale(.96); } }
.${X}glas { background: radial-gradient(120% 80% at 0% 0%, color-mix(in srgb, var(--secondary) 8%, var(--surface)), var(--surface) 70%); }
.${X}glas .${X}kop { background: color-mix(in srgb, var(--surface-lowest) 72%, transparent); -webkit-backdrop-filter: blur(10px) saturate(1.3); backdrop-filter: blur(10px) saturate(1.3); border-bottom: 1px solid color-mix(in srgb, var(--secondary) 22%, transparent); }
.${X}glas .${X}kop::after { display: none; }
.${X}glas .${X}tegel { background: linear-gradient(160deg, var(--surface-lowest), color-mix(in srgb, var(--info-vlak) 55%, var(--surface-lowest))); }
.${X}hulp { position: relative; width: 100%; container: ${X}hl / inline-size; }
.${X}lijnen { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--spacing-gutter, 1rem); pointer-events: none; opacity: 0; transition: opacity .25s cubic-bezier(.2,.8,.2,1); }
.${X}lijnen span { background: color-mix(in srgb, var(--secondary) 9%, transparent); border-inline: 1px solid color-mix(in srgb, var(--secondary) 30%, transparent); }
.${X}lijnen span:nth-child(n+5) { display: none; }
.${X}hulp:focus-within .${X}lijnen, .${X}schakel.im-aan + .${X}hulp .${X}lijnen { opacity: 1; }
.${X}twaalf { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--spacing-gutter, 1rem); }
.${X}twaalf > * { grid-column: span 4; }
@container ${X}hl (min-width: 40rem) {
  .${X}lijnen, .${X}twaalf { grid-template-columns: repeat(12, minmax(0, 1fr)); }
  .${X}lijnen span:nth-child(n+5) { display: block; }
  .${X}twaalf .${X}sp12 { display: inline; } .${X}twaalf .${X}sp4 { display: none; }
  .${X}twaalf > .${X}s8 { grid-column: span 8; } .${X}twaalf > .${X}s4 { grid-column: span 4; } .${X}twaalf > .${X}s6 { grid-column: span 6; }
}
.${X}twaalf .${X}tegel { position: relative; background: color-mix(in srgb, var(--surface-lowest) 92%, transparent); }
.${X}twaalf .${X}tegel:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}span { font-size: .72rem; color: var(--on-surface-variant); width: 100%; }
.${X}sp12 { display: none; }
.${X}schakel { margin-bottom: 10px; }
.${X}schakel[aria-pressed="true"] { background: var(--info-vlak); border-color: var(--secondary); }
`;

export const js = `(() => {
  const rustig = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("animaties-uit");
  const euro = (c) => { const n = Math.abs(c), e = Math.floor(n / 100).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, "."); return "\\u20ac\\u00a0" + e + "," + String(n % 100).padStart(2, "0"); };
  // Plakkende kop: komt pas los (rand en schaduw) zodra het gebied gescrold is. scroll bubbelt niet: vangfase.
  document.addEventListener("scroll", (e) => {
    const g = e.target;
    if (!(g instanceof Element) || !g.matches("[data-imr-plak]")) return;
    const los = g.scrollTop > 2;
    if (g.classList.contains("${X}los") !== los) g.classList.toggle("${X}los", los);
  }, { capture: true, passive: true });
  // Voet met totaal: rekenen in gehele centen; het bedrag licht kort op.
  document.addEventListener("change", (e) => {
    const vak = e.target.closest && e.target.closest("[data-imr-c]");
    if (!vak) return;
    const fig = vak.closest(".im-state"); if (!fig) return;
    const aan = Array.from(fig.querySelectorAll("[data-imr-c]")).filter((v) => v.checked);
    const som = aan.reduce((s, v) => s + Number(v.dataset.imrC), 0);
    const doel = fig.querySelector("[data-imr-som]"), n = fig.querySelector("[data-imr-n]");
    if (n) n.textContent = String(aan.length);
    if (!doel) return;
    doel.textContent = euro(som);
    doel.classList.remove("${X}licht");
    if (!rustig()) { void doel.offsetWidth; doel.classList.add("${X}licht"); }
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-imr-breedte], [data-imr-details], [data-imr-meer]");
    if (!t) return;
    const fig = t.closest(".im-state"); if (!fig) return;
    if (t.hasAttribute("data-imr-breedte")) {
      // Andere beschikbare breedte: de tegels glijden van hun oude naar hun nieuwe plek (FLIP, 260 ms).
      const frame = fig.querySelector("[data-imr-frame]"); if (!frame) return;
      fig.querySelectorAll("[data-imr-breedte]").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      const items = Array.from(frame.querySelectorAll("[data-imr-tegel]"));
      const voor = items.map((el) => el.getBoundingClientRect());
      frame.style.setProperty("--fw", t.dataset.imrBreedte);
      const meet = fig.querySelector("[data-imr-meet]");
      if (meet) meet.textContent = "Beschikbare breedte: " + (t.dataset.imrBreedte === "100%" ? "volledig" : t.dataset.imrBreedte.replace("px", " px")) + " (" + Math.round(frame.getBoundingClientRect().width) + " px in beeld)";
      if (rustig()) return;
      items.forEach((el, i) => {
        const na = el.getBoundingClientRect(), dx = voor[i].left - na.left, dy = voor[i].top - na.top;
        if (Math.abs(dx) + Math.abs(dy) < 1) return;
        el.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
      });
    } else if (t.hasAttribute("data-imr-details")) {
      const p = fig.querySelector("#" + t.getAttribute("aria-controls")); if (!p) return;
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open));
      t.textContent = open ? "Details verbergen" : "Details tonen";
      p.hidden = !open;
      p.classList.toggle("${X}in", open && !rustig());
    } else {
      const lijst = fig.querySelector("#" + t.getAttribute("aria-controls")); if (!lijst) return;
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open));
      t.querySelector("[data-imr-meertekst]").textContent = open ? "Minder" : "4 meer";
      lijst.hidden = !open;
    }
  });
})();`;

const pijl = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>`;

export const sectie = {
  titel: "Raster, container en stapel (layouthulpen)",
  doel:
    "De layouthulpen die elk framework heeft: een container met maximale breedte en kantlijn, een raster met kolommen en tussenruimte, een stapel (verticaal) en een cluster (horizontaal, wikkelend), breekpunten en een vastgepind (plakkend) element. Een hulpstuk, geen nieuw ontwerp: het gebruikt de bestaande tokens en breekpunten. Nog geen component in packages/ui; nu kiest elk scherm losse Tailwind-klassen (eigen telling 25-11 over 1753 .ts- en .tsx-bestanden in apps/ en packages/ volgens git ls-files, packages/ui inbegrepen: grid-cols- in 313 bestanden (936 keer), space-y- of gap- in 547, max-w- in 236, sticky in 15), bijvoorbeeld apps/web/src/paginas/AbonnementenPagina.tsx (sm:grid-cols-2 lg:grid-cols-3), apps/web/src/gemeenschap/AdminPage.tsx en apps/web/src/app/Modusbalk.tsx (sticky). De vaste indeling (kantlijn px-4, vanaf sm px-6, en het detailpaneel vanaf xl) zit in apps/web/src/app/Frame.tsx. Anders dan de appschil (de hele schil met zijmenu en balken) en de rasterweergave (een verzameling tegels met telling en Meer laden).",
  props: [
    ["breedte", "'lezen' | 'werk' | 'breed'", "Container: 48 rem (max-w-3xl), 72 rem (max-w-6xl) of 88 rem, gecentreerd (UI-spec §3.1). Nu 125 keer `mx-auto max-w-6xl` los geschreven"],
    ["kantlijn", "automatisch", "16 px op de telefoon, 24 px vanaf sm (640 px), zoals `px-4 sm:px-6` in Frame.tsx; niet per scherm in te stellen"],
    ["kolommen", "{ basis?: 1–4; sm?: 1–4; md?: 1–4; lg?: 1–5; xl?: 1–5 }", "Raster: aantal kolommen per breekpunt; standaard { basis: 1, sm: 2, lg: 3 }, de reeks die de code het vaakst gebruikt"],
    ["tussenruimte", "'compact' | 'gutter'", "`--spacing-gutter-compact` (0,5 rem) of `--spacing-gutter` (1 rem, standaard)"],
    ["ritme", "1 | 2 | 3 | 4 | 5", "Stapel en cluster: de afstand uit de bestaande reeks (0,25–1,25 rem); 5 is het paginaritme `space-y-5`"],
    ["richting", "'stapel' | 'cluster'", "Verticaal of horizontaal; een cluster wikkelt altijd (`flex-wrap`) en kapt niets af"],
    ["uitlijning", "'start' | 'midden' | 'tussen' | 'eind'", "Uitlijning op de hoofdas; bedragen in een raster blijven rechts en breken niet af"],
    ["plak", "'boven' | 'onder' | undefined", "Plakkend element binnen het dichtstbijzijnde scrollgebied (kop of voet met totaal)"],
    ["laag", "number", "z-index van een plakkend element. Nu in gebruik: z-0 tot z-50, z-[60] en z-[70] zonder vaste betekenis; een vaste lagenindeling is een voorstel voor de ontwerpschaal"],
    ["as", "'div' | 'section' | 'ul' | 'ol'", "Het element; een lijst van tegels is een `ul` met `li`"],
  ],
  staten: [
    staat(
      "Container en kantlijn op 320, 768 en 1280 px",
      `<div class="${P}breed"><div class="${P}schermen" role="img" aria-label="Drie schermen op schaal: op 320 pixels een kantlijn van 16 pixels, op 768 pixels 24 pixels, op 1280 pixels 24 pixels naast de zijbalk met een gecentreerde container van 48 rem">${scherm(320, "5%", false, 0)}${scherm(768, "3.125%", false, 0)}<div class="${P}scherm" style="--w:1280"><div class="${P}venster"><span class="${P}zij" aria-hidden="true"></span><div class="${P}main" style="--kant:2.31%"><div class="${P}cont" style="--max:77.4%"><span class="${P}regel"></span><span class="${P}regel ${P}kort"></span><span class="${P}regel"></span></div></div></div><p class="${P}maat"><strong>1280 px</strong></p></div></div><ul class="${P}legenda"><li><b>Gearceerd</b>: kantlijn, 16 px tot 640 px, daarna 24 px</li><li><b>Gestippeld</b>: container</li><li><b>lezen</b> 48 rem · <b>werk</b> 72 rem · <b>breed</b> 88 rem</li></ul></div>`,
      "Op schaal: de kantlijn uit Frame.tsx (`px-4 sm:px-6`) en de drie inhoudsbreedtes uit UI-spec §3.1. Op 1280 px met zijbalk (15 rem) laat de container *lezen* links en rechts ruimte; *werk* vult daar de hele kolom."
    ),
    staat(
      "Raster 1 → 2 → 3 kolommen",
      `<div class="${P}breed"><div class="${P}schermen" aria-hidden="true">${scherm(320, "5%", false, 1)}${scherm(768, "3.125%", false, 2)}${scherm(1280, "1.875%", false, 3)}</div><p class="${P}live">Zelfde inhoud, live: past zich aan de breedte van deze figuur aan</p><div class="${P}rc"><ul class="${P}raster" role="list" aria-label="Kerncijfers">${TEGELS.map(([l, b]) => `<li class="${P}tegel"><span class="${P}label">${l}</span><span class="${P}bedrag">${b}</span></li>`).join("")}</ul></div></div>`,
      "Eén kolom, vanaf sm (640 px) twee, vanaf lg (1024 px) drie: de reeks `sm:grid-cols-2 lg:grid-cols-3`. Tussenruimte `--spacing-gutter` (1 rem). Het bedrag staat rechts, breekt niet af en zakt op een smalle tegel onder het label."
    ),
    staat(
      "Stapel met de vaste ritmes",
      `<div class="${P}ritmes">${stapelRij(2, 8, "456 keer", "")}${stapelRij(3, 12, "550 keer", "")}${stapelRij(4, 16, "386 keer", "")}${stapelRij(5, 20, "284 keer", "tussen blokken op een pagina")}</div>`,
      "De vier meest gebruikte afstanden in de code (eigen telling). Alleen `space-y-5` heeft een vastgelegde betekenis (UI-spec §3.1); de stapel maakt van de rest een keuze uit dezelfde reeks."
    ),
    staat(
      "Cluster dat wikkelt",
      `<div class="${P}cluster"><button type="button" class="btn btn-primary">Nieuwe factuur</button><button type="button" class="btn btn-secondary">Importeren</button><button type="button" class="btn btn-secondary">Exporteren</button><span class="badge badge-info">12 concept</span><span class="badge badge-aandacht">3 vervallen</span></div><div class="${P}smal"><div class="${P}cluster"><button type="button" class="btn btn-primary">Nieuwe factuur</button><button type="button" class="btn btn-secondary">Importeren</button><span class="badge badge-info">12 concept</span></div></div>`,
      "Knoppen en labels met `gap: 8px` en `flex-wrap`: in het smalle vak (240 px) zakt wat niet past naar de volgende regel. Niets wordt afgekapt of buiten de kaart geduwd."
    ),
    staat(
      "Plakkende kop en voet in een scrollgebied",
      `<div class="${P}scroll" tabindex="0" role="region" aria-label="Mutaties november, scrollbaar">${mutTabel("nw-raster-m")}</div>`,
      "De kop en de totaalregel blijven staan terwijl de rijen scrollen (`position: sticky` binnen het gebied, niet de pagina). Het gebied is met het toetsenbord te scrollen."
    ),
    staat(
      "Breekpunten",
      `<div class="${P}breed"><table class="table ${P}bp"><thead><tr><th scope="col">Naam</th><th scope="col">Vanaf</th><th scope="col">Wat verandert</th></tr></thead><tbody><tr><td>basis</td><td>0 px</td><td>Eén kolom, kantlijn 16 px</td></tr><tr><td>sm</td><td>640 px</td><td>Kantlijn 24 px; raster twee kolommen</td></tr><tr><td>md</td><td>768 px</td><td>Gebruikt door 111 rasters (<code>md:grid-cols-2</code>)</td></tr><tr><td>lg</td><td>1024 px</td><td>Zijbalk vast in plaats van uitschuifpaneel; raster drie kolommen</td></tr><tr><td>xl</td><td>1280 px</td><td>Detailpaneel naast de inhoud in plaats van eronder</td></tr></tbody></table></div>`,
      "De breekpunten van Tailwind; het component voegt er geen toe. Bronnen: Frame.tsx (kantlijn, detailpaneel) en UI-spec §3.1 (zijbalk onder 1024 px als uitschuifpaneel)."
    ),
  ],
  verbeterpunten: [
    "Eén plek voor de drie inhoudsbreedtes en de kantlijn: nu staat `mx-auto max-w-6xl` 125 keer in 106 bestanden los en kan de linkerkantlijn bij het wisselen van scherm verspringen (UI-spec §3.1).",
    "Het raster legt de bedragregel vast (rechts, tabulaire cijfers, niet afbreken) en de standaardreeks 1 → 2 → 3, zodat 313 bestanden met losse `grid-cols-` niet elk een eigen keuze maken.",
    "Plakkende koppen en voeten krijgen één laagwaarde en één gedrag (pas los bij scrollen), in plaats van z-10 tot z-[70] zonder vaste betekenis in 15 bestanden.",
  ],
};

export const varianten = [
  variant(
    "Plakkende kop die bij scrollen loskomt",
    `<div class="${X}scroll" tabindex="0" role="region" aria-label="Instellingen administratie, scrollbaar" data-imr-plak><div class="${X}kop"><h4>Administratie</h4><button type="button" class="btn btn-primary">Opslaan</button></div><div class="${X}inh">${["Bedrijfsgegevens", "Boekjaar en perioden", "Nummerreeksen", "Btw-instellingen", "Bankrekeningen"].map((t) => `<div class="${X}blok"><h4>${t}</h4><p>Ingevuld en gecontroleerd.</p></div>`).join("")}</div></div><p class="${X}hint">Scroll in het vak: de kop krijgt pas dan een rand en een zachte schaduw.</p>`,
    "In rust ligt de kop vlak op de inhoud; zodra het gebied scrolt, komt hij één stap los (rand en schaduw, 200 ms, alleen `opacity`). Terug bovenaan valt hij weer vlak. Zelfde regel als Paginakop en Bovenbalk."
  ),
  variant(
    "Voet met totaal dat oplicht",
    `<div class="${X}breed" style="width:100%"><div class="${X}scroll" tabindex="0" role="region" aria-label="Mutaties november, kies regels">${mutTabel("im-x-raster-v", { kies: true })}</div></div>`,
    "De plakkende voet toont het totaal van de gekozen regels, in gehele centen gerekend. Verandert het, dan licht het bedrag kort op (twee keer 200 ms) en rolt het niet; de eindwaarde staat direct in de tekst."
  ),
  variant(
    "Tegels glijden naar de nieuwe indeling",
    `<div class="${X}breed" style="width:100%"><fieldset class="${X}keuze"><legend>Beschikbare breedte</legend><button type="button" class="btn btn-secondary" data-imr-breedte="320px" aria-pressed="true">Telefoon 320 px</button><button type="button" class="btn btn-secondary" data-imr-breedte="768px" aria-pressed="false">768 px</button><button type="button" class="btn btn-secondary" data-imr-breedte="100%" aria-pressed="false">Volledig</button></fieldset><div class="${X}frame" data-imr-frame><ul class="${X}raster" role="list" aria-label="Kerncijfers">${TEGELS.map(([l, b]) => `<li class="${X}tegel" data-imr-tegel><span class="${X}label">${l}</span><span class="${X}bedrag">${b}</span></li>`).join("")}</ul></div><p class="${X}meet" data-imr-meet aria-live="polite">Beschikbare breedte: 320 px</p></div>`,
    "Krijgt het raster meer of minder ruimte (zijbalk inklappen, detailpaneel openen), dan glijden de tegels in 260 ms van hun oude naar hun nieuwe plek (FLIP, alleen `transform`). In rust de telefoonvorm; op een smal scherm is 768 px niet breder dan het beeld."
  ),
  variant(
    "Detailpaneel naast of als lade eronder",
    `<div class="${X}breed ${X}werk"><div class="${X}werkvlak"><div class="${X}werkkop"><h4>Facturen november</h4><button type="button" class="btn btn-secondary" data-imr-details aria-expanded="true" aria-controls="im-x-raster-paneel">Details verbergen</button></div><div class="${X}werkinh"><ul class="${X}raster" role="list" aria-label="Kerncijfers">${TEGELS.slice(0, 4).map(([l, b]) => `<li class="${X}tegel"><span class="${X}label">${l}</span><span class="${X}bedrag">${b}</span></li>`).join("")}</ul></div><aside class="${X}paneel" id="im-x-raster-paneel" aria-labelledby="im-x-raster-paneelkop"><h5 id="im-x-raster-paneelkop">Bakker &amp; Zn.</h5><dl><dt>Factuur</dt><dd>2026-118</dd><dt>Bedrag</dt><dd>€ 1.580,25</dd><dt>Vervalt</dt><dd>06-12-2026</dd></dl></aside></div></div>`,
    "In het product staat het detailpaneel (`--spacing-detailpaneel`) vanaf 1280 px venster (xl, `xl:flex-row` in Frame.tsx) naast de inhoud en bij een smaller venster als lade eronder (UI-spec §3.1): het verdwijnt nooit stil. In de catalogus is die drempel geschaald naar de breedte van de figuur (48 rem, md). Openen schuift het in 250 ms uit zijn rand, bij smal van onder."
  ),
  variant(
    "Stapel bouwt eenmaal op",
    `<div class="${X}stapel ${X}opbouw">${[["Bedrijfsgegevens", "Kantoorhuis Oost B.V., Utrecht"], ["Boekjaar", "2026, maandperioden"], ["Bankrekeningen", "2 gekoppeld"], ["Nummerreeksen", "Facturen 2026-001 en verder"]].map(([t, s], i) => `<section class="${X}blok" style="--i:${i}" aria-label="${t}"><h4>${t}</h4><p>${s}</p></section>`).join("")}</div>`,
    "Bij het eerste tonen van het scherm komen de blokken van de stapel één keer gestaffeld binnen (elk 300 ms, samen 600 ms), daarna nooit meer bij filteren of bladeren. Het ritme blijft `space-y-5`."
  ),
  variant(
    "Cluster dat inklapt tot de eerste regel",
    `<div class="${X}cl" role="group" aria-label="Filters">${CHIPS.slice(0, 5).map((c, i) => `<button type="button" class="${X}chip" data-im-wissel aria-pressed="${i === 1 ? "true" : "false"}">${c}</button>`).join("")}<span class="${X}extra" id="im-x-raster-extra" hidden>${CHIPS.slice(5).map((c, i) => `<button type="button" class="${X}chip" data-im-wissel aria-pressed="false" style="--i:${i}">${c}</button>`).join("")}</span><button type="button" class="${X}meer" data-imr-meer aria-expanded="false" aria-controls="im-x-raster-extra"><span data-imr-meertekst>4 meer</span>${pijl}</button></div>`,
    "Een lange rij filters toont eerst vijf keuzes; *4 meer* klapt de rest uit binnen hetzelfde wikkelende cluster (vervagen en een kleine verschuiving, 250 ms) en draait de pijl. Op de telefoon blijft zo de inhoud in beeld."
  ),
  variant(
    "Glazen kop boven de inhoud",
    `<div class="${X}scroll ${X}glas" tabindex="0" role="region" aria-label="Kerncijfers, scrollbaar" data-imr-plak><div class="${X}kop"><h4>Overzicht</h4><span class="badge badge-info">Bijgewerkt 09:42</span></div><div class="${X}inh ${X}rc"><div class="${X}raster">${tegels(X)}</div></div></div>`,
    "Decoratief: de plakkende kop is van matglas, zodat de tegels er bij scrollen zacht onderdoor schuiven. Vervaging alleen op de smalle kop; geen beweging. Hoogstens als accent op een dashboard, nooit op een boekscherm."
  ),
  variant(
    "Kolomhulplijnen bij focus",
    `<div class="${X}breed" style="width:100%"><button type="button" class="btn btn-secondary ${X}schakel" data-im-wissel aria-pressed="false" aria-controls="im-x-raster-hulp">Kolommen tonen</button><div class="${X}hulp" id="im-x-raster-hulp"><div class="${X}lijnen" aria-hidden="true">${"<span></span>".repeat(12)}</div><div class="${X}twaalf">${[["s8", "Omzet dit kwartaal", "€ 48.210,00", "8 van 12"], ["s4", "Banksaldo", "€ 23.118,40", "4 van 12"], ["s6", "Openstaand", "€ 12.845,50", "6 van 12"], ["s6", "Te betalen", "€ 7.302,15", "6 van 12"]].map(([s, l, b, sp]) => `<div class="${X}tegel ${X}${s}" tabindex="0"><span class="${X}label">${l}</span><span class="${X}bedrag">${b}</span><span class="${X}span"><span class="${X}sp12">${sp}</span><span class="${X}sp4">4 van 4</span> kolommen</span></div>`).join("")}</div></div></div>`,
    "Decoratief en uitleggend: zodra de focus in het raster staat (of met *Kolommen tonen*), vervagen de twaalf kolommen en de goot in 250 ms in beeld achter de tegels. Op een smal vlak (onder 40 rem) vier kolommen en elke tegel over de volle breedte; de tekst *van 12* geldt dan niet, daarom staat in die vorm *4 van 4*."
  ),
];
