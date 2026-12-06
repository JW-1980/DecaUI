// Kerncijfer-tegel met diepte: twee varianten op .nw-kerncijfer-tegel (label, groot cijfer, uitleg) met dezelfde maat.
import { diepte } from "../runtime.mjs";

export const css = `
.im-d-kerncijfer-pod { width: 100%; max-width: 360px; min-width: 0; padding: 8px 8px 22px; }
.im-d-kerncijfer-pod :focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
.im-d-kerncijfer-rij { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr)); gap: 12px; margin: 0; padding: 0; list-style: none; min-width: 0; }
.im-d-kerncijfer-rij > li { min-width: 0; display: flex; }
/* gedeeld: een tegel is een volledige knop of link met dezelfde opbouw als de standaardtegel */
.im-d-kerncijfer-tegel { position: relative; isolation: isolate; display: flex; flex-direction: column; gap: 4px; width: 100%; min-width: 0; min-height: 44px; box-sizing: border-box; text-align: left; font: inherit; color: var(--on-surface); text-decoration: none; cursor: pointer; overflow-wrap: normal; hyphens: manual; }
.im-d-kerncijfer-tegel > span { display: block; min-width: 0; }
.im-d-kerncijfer-tegel .nw-kerncijfer-label { overflow-wrap: normal; }
.im-d-kerncijfer-tegel::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s cubic-bezier(.2,.8,.2,1); }
.im-d-kerncijfer-uitleg { font-size: .78rem; color: var(--on-surface-variant); }
/* 1. Tegels die optillen: rust niveau 1, aanwijzen of focus niveau 2, indrukken terug op niveau 1 */
.im-d-kerncijfer-til { padding-right: 32px; box-shadow: 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10); transition: transform .3s cubic-bezier(.2,.8,.2,1), border-color .3s; }
.im-d-kerncijfer-til::after { box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.16); }
.im-d-kerncijfer-til .im-d-kerncijfer-pijl { position: absolute; right: 12px; top: 14px; color: var(--primary); font-size: 1.2rem; line-height: 1; transition: transform .3s cubic-bezier(.2,.8,.2,1); }
.im-d-kerncijfer-til:hover, .im-d-kerncijfer-til:focus-visible { transform: translateY(-3px); border-color: var(--secondary); }
.im-d-kerncijfer-til:hover::after, .im-d-kerncijfer-til:focus-visible::after { opacity: 1; }
.im-d-kerncijfer-til:hover .im-d-kerncijfer-pijl, .im-d-kerncijfer-til:focus-visible .im-d-kerncijfer-pijl { transform: translateX(3px); }
.im-d-kerncijfer-til:active { transform: translateY(1px); border-color: var(--primary); }
.im-d-kerncijfer-til:active::after { opacity: 0; transition: none; }
.im-d-kerncijfer-til[aria-current="true"] { border-color: var(--primary); background: var(--surface-low); }
.im-d-kerncijfer-status { margin: 12px 0 0; min-height: 1.3em; font-size: .8rem; color: var(--on-surface-variant); }
.im-d-kerncijfer-demo.im-d-kerncijfer-til { animation: im-d-kerncijfer-til 2.6s cubic-bezier(.2,.8,.2,1) .5s 1 both; }
.im-d-kerncijfer-demo.im-d-kerncijfer-til::after { animation: im-d-kerncijfer-schaduw 2.6s cubic-bezier(.2,.8,.2,1) .5s 1 both; }
@keyframes im-d-kerncijfer-til { 0%, 100% { transform: none; } 25%, 60% { transform: translateY(-3px); } }
@keyframes im-d-kerncijfer-schaduw { 0%, 100% { opacity: 0; } 25%, 60% { opacity: 1; } }
/* 2. Uitgelichte tegel op een hoger niveau, de rest in een verdiepte goot: goot < tegel < uitgelicht, in beide thema's */
.im-d-kerncijfer-goot { --kc-goot: var(--surface-container); --kc-tegel: var(--surface-low); --kc-gekozen: var(--surface-lowest); padding: 14px 12px 12px; border-radius: 14px; border: 1px solid var(--outline-variant); background: var(--kc-goot); box-shadow: inset 0 2px 4px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.08); }
.im-d-kerncijfer-keuze { padding: 12px 14px; background: var(--kc-tegel); transition: transform .35s cubic-bezier(.2,.8,.2,1), border-color .3s; }
.im-d-kerncijfer-keuze::after { box-shadow: 0 4px 8px rgba(15,42,92,.12), 0 12px 28px rgba(15,42,92,.16); }
.im-d-kerncijfer-keuze:hover:not([aria-checked="true"]), .im-d-kerncijfer-keuze:focus-visible { border-color: var(--secondary); }
.im-d-kerncijfer-keuze[aria-checked="true"] { z-index: 1; transform: translateY(-5px) scale(1.03); border-color: var(--primary); background: var(--kc-gekozen); }
.im-d-kerncijfer-keuze[aria-checked="true"]::after { opacity: 1; }
.im-d-kerncijfer-keuze[aria-checked="true"] .nw-kerncijfer-label, .im-d-kerncijfer-keuze[aria-checked="true"] .nw-kerncijfer-waarde { color: var(--primary); }
.im-d-kerncijfer-keuze > .im-d-kerncijfer-markering { visibility: hidden; position: absolute; top: -10px; right: 8px; display: inline-flex; }
.im-d-kerncijfer-keuze[aria-checked="true"] > .im-d-kerncijfer-markering { visibility: visible; }
.im-d-kerncijfer-keuze:active { transform: translateY(-1px) scale(1.01); }
.im-d-kerncijfer-keuze[aria-checked="true"]:active { transform: translateY(-2px) scale(1.02); }
.im-d-kerncijfer-pod .nw-kerncijfer-waarde { white-space: nowrap; }
/* Donker thema: de schaduw valt weg, dus de hoogte wordt tonaal gelezen: goot donkerst, tegel lichter, uitgelicht het lichtst */
:root[data-theme="dark"] .im-d-kerncijfer-til { background: var(--surface-low); border-color: var(--outline); }
:root[data-theme="dark"] .im-d-kerncijfer-til:hover, :root[data-theme="dark"] .im-d-kerncijfer-til:focus-visible { background: var(--surface-container); border-color: var(--secondary); }
:root[data-theme="dark"] .im-d-kerncijfer-til[aria-current="true"] { background: var(--surface-high); border-color: var(--primary); }
:root[data-theme="dark"] .im-d-kerncijfer-goot { --kc-goot: var(--surface-lowest); --kc-tegel: var(--surface-low); --kc-gekozen: var(--surface-high); }
:root[data-theme="dark"] .im-d-kerncijfer-keuze { border-color: var(--outline); }
:root[data-theme="dark"] .im-d-kerncijfer-keuze[aria-checked="true"] { border-color: var(--primary); }
@media (prefers-reduced-motion: reduce) { .im-d-kerncijfer-tegel, .im-d-kerncijfer-tegel::after, .im-d-kerncijfer-pijl { transition: none !important; } .im-d-kerncijfer-demo, .im-d-kerncijfer-demo::after { animation: none !important; } }
`;

export const js = `
(() => {
  // 1. Tegel als link: het gekozen cijfer krijgt aria-current en de statusregel noemt de keuze.
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("a.im-d-kerncijfer-til");
    if (t) {
      e.preventDefault();
      const pod = t.closest(".im-d-kerncijfer-pod");
      pod.querySelectorAll("a.im-d-kerncijfer-til").forEach((x) => x.removeAttribute("aria-current"));
      t.setAttribute("aria-current", "true");
      pod.querySelector(".im-d-kerncijfer-status").textContent = "Lijst geopend: " + t.dataset.naam + ".";
      return;
    }
    // 2. Tegel als keuze: precies één tegel is uitgelicht (radiogroep met roving tabindex).
    const k = e.target.closest && e.target.closest("button.im-d-kerncijfer-keuze");
    if (k) kies(k);
  });
  const kies = (k) => {
    const pod = k.closest(".im-d-kerncijfer-pod");
    pod.querySelectorAll("button.im-d-kerncijfer-keuze").forEach((x) => { x.setAttribute("aria-checked", String(x === k)); x.tabIndex = x === k ? 0 : -1; });
    pod.querySelector(".im-d-kerncijfer-status").textContent = "Uitgelicht: " + k.dataset.naam + ".";
  };
  document.addEventListener("keydown", (e) => {
    const k = e.target.closest && e.target.closest("button.im-d-kerncijfer-keuze");
    const stap = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!k || !stap) return;
    e.preventDefault();
    const alle = [...k.closest(".im-d-kerncijfer-pod").querySelectorAll("button.im-d-kerncijfer-keuze")];
    const n = alle[(alle.indexOf(k) + stap + alle.length) % alle.length];
    n.focus();
    kies(n);
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll(".im-d-kerncijfer-demo").forEach((el) => { el.classList.remove("im-d-kerncijfer-demo"); void el.offsetWidth; el.classList.add("im-d-kerncijfer-demo"); });
    fig.querySelectorAll("a.im-d-kerncijfer-til").forEach((x) => x.removeAttribute("aria-current"));
    fig.querySelectorAll("button.im-d-kerncijfer-keuze").forEach((x) => { x.setAttribute("aria-checked", String(x.dataset.start === "1")); x.tabIndex = x.dataset.start === "1" ? 0 : -1; });
    fig.querySelectorAll(".im-d-kerncijfer-status").forEach((s) => { s.textContent = s.closest(".im-d-kerncijfer-pod").querySelector(".im-d-kerncijfer-goot") ? "Uitgelicht: Resultaat." : ""; });
  });
})();
`;

const til = (naam, bedrag, uitleg, demo = false) =>
  `<li><a class="nw-kerncijfer-tegel im-d-kerncijfer-tegel im-d-kerncijfer-til${demo ? " im-d-kerncijfer-demo" : ""}" href="#im-d-kerncijfer-lijst" data-naam="${naam}"><span class="nw-kerncijfer-label">${naam}</span><span class="nw-kerncijfer-waarde">${bedrag}</span><span class="im-d-kerncijfer-uitleg">${uitleg}</span><span class="im-d-kerncijfer-pijl" aria-hidden="true">›</span></a></li>`;

const keuze = (naam, bedrag, uitleg, aan = false) =>
  `<li role="none"><button type="button" role="radio" class="nw-kerncijfer-tegel im-d-kerncijfer-tegel im-d-kerncijfer-keuze" aria-checked="${aan}" tabindex="${aan ? 0 : -1}" data-naam="${naam}"${aan ? ' data-start="1"' : ""}><span class="im-d-kerncijfer-markering badge badge-info" aria-hidden="true">Uitgelicht</span><span class="nw-kerncijfer-label">${naam}</span><span class="nw-kerncijfer-waarde">${bedrag}</span><span class="im-d-kerncijfer-uitleg">${uitleg}</span></button></li>`;

export const varianten = [
  diepte(
    "Tegels die optillen",
    `<div class="im-d-kerncijfer-pod"><ul class="im-d-kerncijfer-rij" aria-label="Kerncijfers, elke tegel opent een lijst">${
      til("Omzet", "€&nbsp;48.215,30", "November 2026", true) +
      til("Kosten", "€&nbsp;31.904,12", "November 2026") +
      til("Resultaat", "€&nbsp;16.311,18", "November 2026") +
      til("Debiteuren", "€&nbsp;12.450,00", "7 open facturen")
    }</ul><p class="im-d-kerncijfer-status" id="im-d-kerncijfer-lijst" role="status"></p></div>`,
    "Elke tegel ligt in rust op niveau 1 met een korte contactschaduw en een zachte omgevingsschaduw. Bij aanwijzen of focus komt hij 3 px omhoog en verschijnt de brede schaduw van niveau 2; bij indrukken zakt hij terug. De hogere schaduw staat vooraf op een pseudo-element, alleen transform en opacity bewegen. Aanwijzen blijkt ook uit de verschuivende pijl en de gekleurde rand, de gekozen tegel uit de rand, een ander vlak en de statusregel, dus diepte is nooit het enige teken. De niveaus: rust 1, aanwijzen 2. Gebruik dit voor kerncijfers die een lijst openen.",
  ),
  diepte(
    "Uitgelichte tegel",
    `<div class="im-d-kerncijfer-pod"><div class="im-d-kerncijfer-goot"><ul class="im-d-kerncijfer-rij" role="radiogroup" aria-label="Uitgelicht kerncijfer kiezen">${
      keuze("Omzet", "€&nbsp;48.215,30", "November 2026") +
      keuze("Kosten", "€&nbsp;31.904,12", "November 2026") +
      keuze("Resultaat", "€&nbsp;16.311,18", "November 2026", true) +
      keuze("Btw te betalen", "€&nbsp;9.812,40", "4e kwartaal")
    }</ul></div><p class="im-d-kerncijfer-status" role="status">Uitgelicht: Resultaat.</p></div>`,
    "De tegels liggen in een verdiepte goot met een fijne binnenschaduw bovenaan. De goot is het donkerste vlak, de tegels liggen iets hoger en de uitgelichte tegel komt eruit omhoog op niveau 3: iets groter, het lichtste vlak, met de brede schaduw en het label Uitgelicht. In licht en donker geldt dus goot onder tegel onder uitgelicht. Bedien met de pijltjestoetsen. Een andere tegel kiezen verplaatst het hoogteverschil rustig; alleen transform en opacity bewegen en de statusregel noemt de keuze. Gebruik dit voor het ene hoofdcijfer van een rij dat de gebruiker zelf mag kiezen.",
  ),
];
