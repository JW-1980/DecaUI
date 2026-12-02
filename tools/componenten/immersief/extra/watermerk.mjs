// Aanvullende immersieve varianten van Watermerk. Klassen: .im-x-watermerk-
import { variant } from "../runtime.mjs";

const p = "im-x-watermerk-";
const zacht = "cubic-bezier(.2,.8,.2,1)";
const patroon = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="150" height="90"><text x="10" y="55" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="2" fill="rgba(0,40,142,0.10)" transform="rotate(-24 75 45)">VERTROUWELIJK</text></svg>`);

export const css = `
.${p}doos { position: relative; width: 100%; max-width: 320px; min-width: 0; min-height: 140px; padding: 16px; border: 1px solid var(--outline-variant); background: #fff; overflow: hidden; text-align: left; font-size: .86rem; overflow-wrap: anywhere; }
.${p}doos p { position: relative; z-index: 1; margin: 0 0 6px; }
.${p}doos .muted { font-size: .8rem; }
.${p}merk { position: absolute; inset: 0; display: grid; place-items: center; font-size: 2rem; font-weight: 800; letter-spacing: .12em; color: rgba(0,40,142,.12); transform: rotate(-24deg); pointer-events: none; white-space: nowrap; }
/* 1. Patroon */
.${p}patroon::before { content: ""; position: absolute; inset: -20px; background: url("data:image/svg+xml,${patroon}") 0 0 / 150px 90px repeat; animation: ${p}vlak 1.2s ${zacht} .2s backwards; pointer-events: none; }
@keyframes ${p}vlak { from { opacity: 0; transform: scale(1.04); } }
/* 2. Wijkt bij lezen */
.${p}wijk .${p}merk { transition: opacity .6s ease, transform .7s ${zacht}; }
.${p}wijk:hover .${p}merk, .${p}wijk:focus-within .${p}merk, .${p}wijk:focus .${p}merk { opacity: .35; transform: rotate(-24deg) scale(1.08); }
.${p}wijk:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* 3. Hoeklint */
.${p}lint { position: absolute; top: 14px; right: -34px; width: 140px; padding: 4px 0; text-align: center; transform: rotate(35deg); background: var(--aandacht-vlak); border-top: 1px solid var(--aandacht-rand); border-bottom: 1px solid var(--aandacht-rand); color: var(--aandacht-tekst); font-size: .72rem; font-weight: 800; letter-spacing: .12em; pointer-events: none; }
.${p}lint::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.85) 50%, transparent 70%); transform: translateX(-110%); transition: transform 0s; }
.${p}hoek:hover .${p}lint::after, .${p}hoek:focus-within .${p}lint::after { transform: translateX(110%); transition: transform 1s ${zacht}; }
.${p}hoek p:first-of-type { padding-right: 48px; }
/* 4. Concept naar vastgesteld */
.${p}vast .${p}merk { color: rgba(186,26,26,.14); transition: opacity .7s ease, filter .7s ease, transform .8s ${zacht}; }
.${p}vast.${p}klaar .${p}merk { opacity: 0; filter: blur(6px); transform: rotate(-24deg) scale(1.15); }
.${p}stempel { position: absolute; right: 12px; bottom: 12px; z-index: 1; padding: 3px 9px; border: 2px solid var(--succes-rand); border-radius: 6px; color: var(--succes-tekst); background: var(--succes-vlak); font-size: .72rem; font-weight: 800; letter-spacing: .08em; opacity: 0; transform: scale(1.4) rotate(-6deg); transition: opacity .4s ease .35s, transform .55s ${zacht} .35s; }
.${p}vast.${p}klaar .${p}stempel { opacity: 1; transform: rotate(-6deg); }
.${p}vast .btn { position: relative; z-index: 1; margin-top: 6px; }
.${p}vast { padding-bottom: 52px; }
/* 5. Glans */
@property --${p}x { syntax: "<percentage>"; inherits: false; initial-value: -60%; }
.${p}glans .${p}merk { font-size: clamp(1.8rem, 9vw, 2.4rem); color: transparent; background: linear-gradient(100deg, rgba(0,40,142,.12) calc(var(--${p}x) - 18%), rgba(124,58,237,.32) var(--${p}x), rgba(0,40,142,.12) calc(var(--${p}x) + 18%)); -webkit-background-clip: text; background-clip: text; place-self: center; inset: auto; position: absolute; top: 50%; left: 50%; translate: -50% -50%; }
.im-actief .${p}glans .${p}merk { animation: ${p}veeg0 1.6s ${zacht} .4s both; }
.im-actief .${p}glans:hover .${p}merk, .im-actief .${p}glans:focus .${p}merk { animation: ${p}veeg 1.6s ${zacht} both; }
@keyframes ${p}veeg { from { --${p}x: -60%; } to { --${p}x: 160%; } }
@keyframes ${p}veeg0 { from { --${p}x: -60%; } to { --${p}x: 160%; } }
.${p}glans:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
`;

export const js = `
(() => {
  const P = "${p}";
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-" + P + "vast]");
    if (!k) return;
    const d = k.closest("." + P + "vast"), klaar = !d.classList.contains(P + "klaar");
    d.classList.toggle(P + "klaar", klaar);
    k.textContent = klaar ? "Terug naar concept" : "Vaststellen";
    d.querySelector("[role=status]").textContent = klaar ? "Vastgesteld door J. de Vries op 25-11-2026." : "Status: concept.";
  });
  document.addEventListener("im-herspeel", (e) => e.target.querySelectorAll("." + P + "vast." + P + "klaar [data-" + P + "vast]").forEach((k) => k.click()));
})();
`;

export const varianten = [
  variant(
    "Vertrouwelijk als patroon",
    `<div class="${p}doos ${p}patroon" role="group" aria-label="Dossier, vertrouwelijk"><p><strong>Dossier Bakkerij De Korf B.V.</strong></p><p class="muted">Loonstroken november 2026</p><p class="muted">Alleen voor de eigenaar en de professional.</p></div>`,
    "Het woord VERTROUWELIJK herhaalt zich klein en schuin over het hele vel en vloeit zacht in; moeilijker weg te knippen dan één groot merk. De status staat ook in de toegankelijke naam."
  ),
  variant(
    "Watermerk dat wijkt bij lezen",
    `<div class="${p}doos ${p}wijk" tabindex="0" role="group" aria-label="Factuur F-2026-001, concept"><span class="${p}merk" aria-hidden="true">CONCEPT</span><p><strong>Factuur F-2026-001</strong></p><p class="muted">Bakkerij De Korf B.V.</p><p>Totaal € 1.234,56</p></div>`,
    "Bij aanwijzen of focus wordt het watermerk lichter en schuift het een fractie naar achteren, zodat de tekst beter leest; daarna komt het terug. Het blijft altijd zichtbaar."
  ),
  variant(
    "Klein hoeklint",
    `<div class="${p}doos ${p}hoek" tabindex="0" role="group" aria-label="Document, concept"><span class="${p}lint" aria-hidden="true">CONCEPT</span><p><strong>Offerte 2026-031</strong></p><p class="muted">Totaal € 4.840,00</p><p class="muted">Nog niet verstuurd.</p></div>`,
    "Een klein lint in de hoek in plaats van een groot merk, voor lijsten en miniaturen; bij aanwijzen of focus glijdt er één lichtstreep over. Voor de toestand Klein."
  ),
  variant(
    "Van concept naar vastgesteld",
    `<div class="${p}doos ${p}vast" role="group" aria-label="Jaarrekening 2026"><span class="${p}merk" aria-hidden="true">CONCEPT</span><p><strong>Jaarrekening 2026</strong></p><p class="muted" role="status" aria-live="polite">Status: concept.</p><button type="button" class="btn btn-secondary" data-${p}vast>Vaststellen</button><span class="${p}stempel" aria-hidden="true">VASTGESTELD</span></div>`,
    "Alleen na de klik van een mens lost het conceptmerk zacht op en verschijnt een groen stempel; de status staat ook als tekst. Terug naar concept zet het merk weer terug."
  ),
  variant(
    "Groot merk met lichtstreep",
    `<div class="${p}doos ${p}glans" tabindex="0" role="group" aria-label="Rapport, voorbeeld"><span class="${p}merk" aria-hidden="true">VOORBEELD</span><p><strong>Rapport</strong></p><p class="muted">Sjabloon winst-en-verliesrekening</p></div>`,
    "Groot watermerk waarover één keer een zachte blauw-paarse glans veegt als het in beeld komt, en opnieuw bij aanwijzen of focus. Voor voorbeelddocumenten in een sjabloonkiezer."
  ),
];
