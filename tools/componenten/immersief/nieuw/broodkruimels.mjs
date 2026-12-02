import { variant, staat } from "../runtime.mjs";

// Kandidaat-component Broodkruimels. Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
const sep = `<span class="nw-bk-sep" aria-hidden="true">&rsaquo;</span>`;
const terugIco = `<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false" style="flex:none"><path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/** pad: [[label, href]...]; het laatste item is de huidige pagina. Rendert nav met lijst en telefoon-terugkoppeling. */
const nav = (pad, { label = "Kruimelpad", klasse = "", ink = false, focus = -1, naamTerug } = {}) => {
  const n = pad.length;
  const li = pad.map(([t], i) => {
    const huidig = i === n - 1;
    const el = huidig
      ? `<span class="nw-bk-huidig" aria-current="page">${t}</span>`
      : `<a class="nw-bk-a${focus === i ? " nw-focus" : ""}" href="#nw-bk-demo" data-nw-demo>${t}</a>`;
    const midden = ink && i > 0 && i < n - 2;
    return `<li class="nw-bk-li"${midden ? " data-midden hidden" : ""}>${i ? sep : ""}${el}</li>`;
  });
  if (ink) li.splice(1, 0, `<li class="nw-bk-li nw-bk-ink-li"><span class="nw-bk-sep" aria-hidden="true">&rsaquo;</span><button type="button" class="nw-bk-meer" aria-expanded="false" aria-label="Toon ${n - 3} verborgen niveaus">&hellip;</button></li>`);
  const ouder = pad[n - 2] ?? pad[0];
  return `<div class="nw-bk-wrap ${klasse}"><nav class="nw-bk" aria-label="${label}"><ol class="nw-bk-lijst">${li.join("")}</ol><a class="nw-bk-terug" href="#nw-bk-demo" data-nw-demo>${terugIco}<span>Terug naar ${naamTerug ?? ouder[0]}</span></a></nav></div>`;
};
const pad4 = [["Start"], ["Administratie"], ["Verkoop"], ["Factuur 2026-0142"]];
const pad7 = [["Start"], ["Administraties"], ["Bakkerij De Hoek"], ["Verkoop"], ["Facturen"], ["Concepten"], ["Factuur 2026-0142"]];

export const css = `
.nw-bk-wrap { container-type: inline-size; min-width: 0; max-width: 100%; width: 100%; }
.nw-bk { min-width: 0; }
.nw-bk-lijst { display: flex; flex-wrap: wrap; align-items: center; gap: 0; margin: 0; padding: 0; list-style: none; }
.nw-bk-li { display: inline-flex; align-items: center; min-width: 0; }
.nw-bk-li[hidden] { display: none; }
.nw-bk-sep { padding: 0 6px; color: var(--on-surface-variant); }
.nw-bk-a { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 44px; padding: 0 4px; color: var(--primary); text-decoration: none; border-radius: 4px; overflow-wrap: anywhere; }
.nw-bk-a:hover { text-decoration: underline; }
.nw-bk-a:focus-visible, .nw-bk-a.nw-focus, .nw-bk-meer:focus-visible, .nw-bk-terug:focus-visible { outline: 3px solid var(--secondary); outline-offset: 1px; }
.nw-bk-huidig { padding: 0 4px; font-weight: 600; color: var(--on-surface); overflow-wrap: anywhere; }
.nw-bk-meer { min-width: 44px; min-height: 44px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-weight: 700; cursor: pointer; }
.nw-bk-meer:hover { background: var(--surface-low); }
.nw-bk-terug { display: none; align-items: center; gap: 8px; min-height: 44px; padding: 0 6px; color: var(--primary); font-weight: 600; text-decoration: none; border-radius: 6px; max-width: 100%; }
.nw-bk-terug:hover { text-decoration: underline; }
.nw-bk-terug span { overflow-wrap: anywhere; }
@container (max-width: 440px) {
  .nw-bk-lijst { display: none; }
  .nw-bk-terug { display: inline-flex; }
}
.nw-bk-vast .nw-bk-lijst { display: flex; }
.nw-bk-vast .nw-bk-terug { display: none; }
.nw-bk-smalkader { max-width: 320px; padding: 6px 8px; border: 1px dashed var(--outline-variant); border-radius: 8px; }

/* Varianten */
.im-x-broodkruimels-lijn .nw-bk-a { position: relative; }
.im-x-broodkruimels-lijn .nw-bk-a::after { content: ""; position: absolute; left: 4px; right: 4px; bottom: 8px; height: 2px; background: linear-gradient(90deg, #00288e, #316bf3); transform: scaleX(0); transform-origin: left; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.im-x-broodkruimels-lijn .nw-bk-a:hover::after, .im-x-broodkruimels-lijn .nw-bk-a:focus-visible::after { transform: scaleX(1); }
.im-x-broodkruimels-lijn .nw-bk-a:hover { text-decoration: none; }
.im-x-broodkruimels-lijn .nw-bk-huidig { padding: 4px 10px; border-radius: 999px; background: #eef2ff; }

.im-x-broodkruimels-teken .nw-bk-li { animation: im-x-broodkruimels-in .7s cubic-bezier(.2,.8,.2,1) both; }
.im-x-broodkruimels-teken .nw-bk-li:nth-child(2) { animation-delay: .25s; }
.im-x-broodkruimels-teken .nw-bk-li:nth-child(3) { animation-delay: .5s; }
.im-x-broodkruimels-teken .nw-bk-li:nth-child(4) { animation-delay: .75s; }
@keyframes im-x-broodkruimels-in { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }

.im-x-broodkruimels-chips .nw-bk-lijst { gap: 2px; }
.im-x-broodkruimels-chips .nw-bk-sep { display: none; }
.im-x-broodkruimels-chips .nw-bk-li { position: relative; margin-right: -4px; }
.im-x-broodkruimels-chips .nw-bk-a, .im-x-broodkruimels-chips .nw-bk-huidig { display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px 0 22px; background: #eef2ff; clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 12px 50%); }
.im-x-broodkruimels-chips .nw-bk-li:first-child .nw-bk-a { padding-left: 14px; clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%); }
.im-x-broodkruimels-chips .nw-bk-a:hover { background: #dbe6ff; text-decoration: none; }
.im-x-broodkruimels-chips .nw-bk-huidig { background: linear-gradient(135deg, #1e40af, #316bf3); color: #fff; }
.im-x-broodkruimels-chips .nw-bk-a:focus-visible { outline: none; background: #c7d7ff; box-shadow: inset 0 0 0 3px var(--secondary); }

.im-x-broodkruimels-stip { position: relative; width: 100%; padding-bottom: 8px; }
.im-x-broodkruimels-stip::before { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; border-radius: 2px; background: #dbe6ff; }
.im-x-broodkruimels-stip::after { content: ""; position: absolute; left: 0; bottom: -2px; width: 6px; height: 6px; border-radius: 50%; background: #316bf3; animation: im-x-broodkruimels-reis 6s cubic-bezier(.45,0,.55,1) 2 alternate both; }
@keyframes im-x-broodkruimels-reis { from { transform: translateX(0); } to { transform: translateX(calc(var(--bk-b, 280px) - 6px)); } }

.im-x-broodkruimels-ink .nw-bk-li:not(.nw-bk-ink-li)[data-midden]:not([hidden]) { animation: im-x-broodkruimels-uit .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-broodkruimels-uit { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }

.im-x-broodkruimels-tel { width: 100%; max-width: 320px; margin: 0 auto; padding: 8px; border: 1px solid var(--outline-variant); border-radius: 22px; background: #fff; }
.im-x-broodkruimels-tel .nw-bk-terug { width: 100%; padding: 0 14px; border-radius: 12px; background: #eef2ff; position: relative; overflow: hidden; }
.im-x-broodkruimels-tel .nw-bk-terug svg { transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.im-x-broodkruimels-tel .nw-bk-terug:hover svg, .im-x-broodkruimels-tel .nw-bk-terug:focus-visible svg { transform: translateX(-4px); }
.im-x-broodkruimels-tel p { margin: 10px 6px 4px; font-size: .85rem; color: var(--on-surface-variant); }

.im-x-broodkruimels-tip { position: relative; }
.im-x-broodkruimels-tip .nw-bk-a { position: relative; }
.im-x-broodkruimels-tip .nw-bk-tip { position: absolute; left: 0; bottom: 0; z-index: 2; width: max-content; max-width: 220px; padding: 6px 10px; border-radius: 8px; border: 1px solid var(--outline-variant); background: #fff; font-size: .8rem; color: var(--on-surface); opacity: 0; transform: translateY(-4px); pointer-events: none; transition: opacity .2s, transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-broodkruimels-tip .nw-bk-li:hover .nw-bk-tip, .im-x-broodkruimels-tip .nw-bk-li:focus-within .nw-bk-tip, .im-x-broodkruimels-tip .nw-bk-li.im-aan .nw-bk-tip { opacity: 1; transform: none; }
.im-x-broodkruimels-tip .nw-bk-lijst { padding-bottom: 52px; }

.im-x-broodkruimels-licht { position: relative; isolation: isolate; padding: 4px 12px; border: 1px solid var(--outline-variant); border-radius: 12px; background: #fff; transform-style: flat; width: 100%; }
.im-x-broodkruimels-licht::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; background: radial-gradient(circle 140px at var(--mx, 50%) var(--my, 50%), rgba(49,107,243,.14), transparent 70%); opacity: 0; transition: opacity .3s cubic-bezier(.2,.8,.2,1); }
.im-x-broodkruimels-licht:hover::before, .im-x-broodkruimels-licht:focus-within::before { opacity: 1; }
.im-x-broodkruimels-licht .nw-bk-a:hover { background: rgba(255,255,255,.7); }
@media (prefers-reduced-motion: reduce) { .im-x-broodkruimels-stip::after, .im-x-broodkruimels-teken .nw-bk-li, .im-x-broodkruimels-ink .nw-bk-li { animation: none !important; } .im-x-broodkruimels-licht::before, .im-x-broodkruimels-tel .nw-bk-terug svg, .im-x-broodkruimels-tip .nw-bk-tip, .im-x-broodkruimels-lijn .nw-bk-a::after { transition: none; } }
`;

export const js = `(() => {
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-nw-demo]");
    if (a) {
      e.preventDefault();
      const li = a.closest(".im-x-broodkruimels-tip .nw-bk-li");
      if (li) li.classList.toggle("im-aan");
    }
    const m = e.target.closest && e.target.closest(".nw-bk-meer");
    if (!m) return;
    const nav = m.closest("nav");
    nav.querySelectorAll("[data-midden]").forEach((l) => { l.hidden = false; });
    m.closest("li").remove();
    const eerste = nav.querySelector("[data-midden] a");
    if (eerste) eerste.focus({ preventScroll: true });
  });
  if (typeof ResizeObserver === "function") {
    const ro = new ResizeObserver((items) => {
      const breedtes = items.map((it) => [it.target, Math.round(it.contentRect.width)]);
      breedtes.forEach(([el, b]) => el.style.setProperty("--bk-b", b + "px"));
    });
    document.querySelectorAll(".im-x-broodkruimels-stip").forEach((el) => ro.observe(el));
  }
})();`;

export const sectie = {
  titel: "Broodkruimels",
  doel: "Toont waar de gebruiker zich in de hiërarchie bevindt en laat hem in één stap naar een bovenliggend niveau gaan; op een telefoon wordt het pad een enkele regel *Terug naar …*. Nog geen component in packages/ui; nu los gebouwd in 1 bestand (apps/web/src/paginas/CryptoBoekingPagina.tsx); `Paginakop` heeft alleen een prop `terug`.",
  props: [
    ["items", "{ label: string; href: string }[]", "Het pad van boven naar onder; het laatste item is de huidige pagina en krijgt geen `href`."],
    ["label", "string", "Toegankelijke naam van de `nav` (standaard *Kruimelpad*)."],
    ["inkorten", "number", "Bij meer dan dit aantal items verbergt het component de middelste achter een knop `…` met `aria-expanded`."],
    ["telefoon", "'terug' | 'pad'", "Onder 440px containerbreedte: *terug* toont alleen *Terug naar <bovenliggende>* (standaard); *pad* laat het pad terugbreken."],
    ["Semantiek", "nav, ol, aria-current", "`<nav aria-label>` met een geordende lijst; de huidige pagina is een `span` met `aria-current=\"page\"`; scheidingstekens zijn decoratief (`aria-hidden`)."],
    ["Toetsenbord", "Tab, Enter", "Elk niveau is een link met 44px raakzone; de knop `…` klapt de verborgen niveaus uit en zet de focus op het eerste."],
  ],
  staten: [
    staat("Standaard", nav(pad4, { klasse: "nw-bk-vast" }), "Links in de primaire kleur, huidige pagina vet en zonder link; scheidingstekens decoratief."),
    staat("Huidige pagina (aria-current)", nav(pad4.slice(0, 3), { klasse: "nw-bk-vast", label: "Pad naar Verkoop" }), "Het laatste item is geen link maar `aria-current=\"page\"`: de gebruiker kan niet naar zichzelf navigeren."),
    staat("Ingekort pad", nav(pad7, { klasse: "nw-bk-vast", ink: true }), "Bij een diep pad blijven eerste en laatste twee niveaus staan; `…` klapt de rest uit (probeer het)."),
    staat("Focus (toetsenbord)", nav(pad4, { klasse: "nw-bk-vast", focus: 1 }), "Focusring van 3px op het niveau; Tab loopt van boven naar onder door het pad."),
    staat("Telefoon (320px)", `<div class="nw-bk-smalkader">${nav(pad4, { label: "Kruimelpad (telefoon)" })}</div>`, "Onder 440px containerbreedte vervangt een enkele regel *Terug naar Verkoop* het pad; de `nav` blijft dezelfde, de lijst is dan verborgen."),
    staat("Eén niveau diep", nav([["Start"], ["Relaties"]], { klasse: "nw-bk-vast" }), "Minimaal pad: alleen de bovenliggende pagina en de huidige; in de telefoonvorm *Terug naar Start*."),
  ],
  verbeterpunten: [
    "Eén component geeft overal dezelfde semantiek (`nav aria-label`, geordende lijst, `aria-current=\"page\"`), terwijl nu 1 scherm een eigen pad bouwt en de rest alleen een terugknop heeft.",
    "Het inkorten op een telefoon staat in het component (containerbreedte), niet in elk scherm opnieuw.",
    "Lange paden blijven bruikbaar: de knop `…` is toetsenbordbedienbaar en meldt zijn stand met `aria-expanded`.",
  ],
};

export const varianten = [
  variant("Groeiende lijn", nav(pad4, { klasse: "nw-bk-vast im-x-broodkruimels-lijn" }), "Onder elk niveau groeit een blauwe lijn bij hover of focus; de huidige pagina staat in een zachte pil."),
  variant("Pad tekent zich", nav(pad4, { klasse: "nw-bk-vast im-x-broodkruimels-teken" }), "De niveaus schuiven één voor één in, van boven naar onder; geeft houvast na het openen van een pagina. Opnieuw afspelen toont het weer."),
  variant("Pijlvormige stappen", nav(pad4, { klasse: "nw-bk-vast im-x-broodkruimels-chips" }), "Elk niveau is een zacht blauwe pijlvorm; de huidige pagina is gevuld. Geen beweging nodig, alleen vorm en kleur."),
  variant("Reizende stip", `<div class="im-x-broodkruimels-stip">${nav(pad4, { klasse: "nw-bk-vast" })}</div>`, "Onder het pad glijdt rustig een stip één keer heen en weer, als aanduiding van diepte; opnieuw afspelen toont het weer. Staat stil buiten beeld en bij verminderde beweging."),
  variant("Uitklappend pad", nav(pad7, { klasse: "nw-bk-vast im-x-broodkruimels-ink", ink: true }), "De knop `…` klapt de verborgen niveaus met een zachte inschuif uit en zet de focus op het eerste niveau; herlaad de pagina voor de ingekorte stand."),
  variant("Terugbalk telefoon", `<div class="im-x-broodkruimels-tel" data-im-rimpel>${nav(pad4, { label: "Kruimelpad telefoon" })}<p>Op deze breedte staat alleen de stap omhoog; de pijl schuift bij focus of tik naar links.</p></div>`, "Telefoonvorm met volle breedte, 44px raakzone en een rimpel bij tikken; het volledige pad blijft in de `nav` aanwezig."),
  variant("Voorbeeld van bovenliggende", nav(pad4, { klasse: "nw-bk-vast im-x-broodkruimels-tip" }).replace(/(<a class="nw-bk-a[^>]*>)(Administratie)(<\/a>)/, `$1$2$3<span class="nw-bk-tip" role="note">Alle zaken van Bakkerij De Hoek B.V.</span>`), "Een kaartje met de titel van het niveau verschijnt bij hover, focus of tik; het is alleen een toelichting, geen aparte link."),
  variant("Lichtkaart", `<div class="im-x-broodkruimels-licht" data-im-spot>${nav(pad4, { klasse: "nw-bk-vast", label: "Kruimelpad in kaart" })}</div>`, "Het pad staat in een kaart waarover een zacht lichtveld de aanwijzer volgt; zonder aanwijzer ziet u alleen het gewone pad."),
];
