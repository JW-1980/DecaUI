// Kandidaat-component Chip (filterlabel). Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Selecteerbaar = knop met aria-pressed; verwijderbaar = label met een eigen verwijderknop met toegankelijke naam.
import { variant, staat } from "../runtime.mjs";

const N = "nw-chip-";
const X = "im-x-chip-";

const kruis = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
const spark = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z"/></svg>`;
const ico = (p) => `<svg class="${N}ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const I = {
  euro: ico('<path d="M18 7a7 7 0 100 10M4 10h10M4 14h10"/>'),
  klok: ico('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  doc: ico('<path d="M14 3H6v18h12V7zM14 3v4h4"/>'),
};

// Selecteerbare chip. o: aan, uit, n (teller), ic, cls, wis (data-im-wissel), extra (attributen)
const chip = (l, o = {}) => {
  const { aan = false, uit = false, n = null, ic = "", cls = "", wis = true, extra = "", telAttr = "" } = o;
  return `<button type="button" class="${N}c ${cls}" aria-pressed="${aan}"${uit ? " disabled" : ""}${wis && !uit ? " data-im-wissel" : ""}${extra ? " " + extra : ""}>${ic}<span class="${N}l">${l}</span>${n !== null ? `<span class="${N}n"${telAttr}>${n}</span>` : ""}</button>`;
};

// Verwijderbare chip met eigen kruisknop.
const vw = (l, cls = "") => `<li class="${N}li"><span class="${N}c ${N}vw ${cls}"><span class="${N}l">${l}</span><button type="button" class="${N}x" aria-label="Verwijder filter: ${l}" data-nw-chip-x>${kruis}</button></span></li>`;

const rij = (items, o = {}) => {
  const { label, cls = "", attrs = "" } = o;
  return `<ul class="${N}rij ${cls}" aria-label="${label}"${attrs ? " " + attrs : ""}>${items.map((i) => (i.startsWith("<li") ? i : `<li class="${N}li">${i}</li>`)).join("")}</ul>`;
};

export const css = `
.${N}rij { display: flex; flex-wrap: wrap; gap: 10px 8px; min-width: 0; max-width: 100%; margin: 0; padding: 0; list-style: none; }
.${N}li { display: flex; min-width: 0; max-width: 100%; }
.${N}c { position: relative; display: inline-flex; align-items: center; gap: 6px; min-width: 0; max-width: 100%; min-height: 36px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-size: .88rem; font-weight: 500; line-height: 1.2; cursor: pointer; transition: background-color .18s, border-color .18s, color .18s; }
button.${N}c::after { content: ""; position: absolute; inset: -4px -2px; }
.${N}l { min-width: 0; overflow-wrap: anywhere; }
.${N}ico { flex: none; color: var(--on-surface-variant); }
.${N}n { flex: none; min-width: 20px; padding: 1px 6px; white-space: nowrap; border-radius: 999px; background: var(--surface-high); color: var(--on-surface-variant); font-size: .74rem; font-weight: 700; text-align: center; font-variant-numeric: tabular-nums; }
button.${N}c:hover:not(:disabled) { background: var(--surface-low); border-color: var(--primary); }
button.${N}c:focus-visible, .${N}x:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}focus { outline: 3px solid var(--secondary); outline-offset: 2px; }
button.${N}c[aria-pressed="true"] { background: var(--surface-container); border-color: #6f93ec; color: var(--primary); }
button.${N}c[aria-pressed="true"]::before { content: "\\2713"; font-weight: 700; }
button.${N}c[aria-pressed="true"] .${N}ico { color: var(--primary); }
button.${N}c[aria-pressed="true"] .${N}n { background: var(--primary); color: #fff; }
button.${N}c:disabled { background: var(--disabled); border-color: var(--outline-variant); color: var(--on-disabled); cursor: not-allowed; opacity: .8; }
.${N}vw { padding: 0 4px 0 12px; cursor: default; background: var(--surface-low); border-color: var(--outline-variant); }
.${N}x { position: relative; flex: none; display: inline-grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--on-surface-variant); cursor: pointer; transition: background-color .18s, color .18s; }
.${N}x::after { content: ""; position: absolute; inset: -8px; }
.${N}x:hover { background: var(--surface-high); color: var(--error); }
.${N}leeg { margin: 6px 0 0; font-size: .85rem; color: var(--on-surface-variant); }
.${N}leeg[hidden] { display: none; }
.${N}live { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); min-height: 1.2em; }
.${N}scroll { min-width: 0; max-width: 100%; overflow-x: auto; padding: 4px 4px 8px; margin: -4px; scroll-snap-type: x proximity; scrollbar-width: thin; }
.${N}scroll .${N}li { flex: none; }
.${N}scroll .${N}c { flex: none; white-space: nowrap; scroll-snap-align: start; }
.${N}scroll:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 8px; }
.${N}tel { max-width: 320px; padding: 8px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.${N}tel .${N}rij { width: 100%; }
.${N}scroll .${N}schuif { flex-wrap: nowrap; width: max-content; max-width: none; }
@media (prefers-reduced-motion: reduce) { .${N}c, .${N}x { transition: none; } }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
.${X}vol .${N}rij { width: 100%; }
/* 1 vinkje dat inspringt */
.${X}vink .${N}c { transition: background-color .25s, border-color .25s; }
.${X}vink .${N}c::before { content: "\\2713"; content: "\\2713" / ""; flex: none; width: 1em; margin-right: calc(-1em - 6px); opacity: 0; transform: scale(.4); transition: opacity .2s, transform .35s cubic-bezier(.3,1.6,.5,1), margin-right .3s cubic-bezier(.2,.8,.2,1); }
.${X}vink .${N}c[aria-pressed="true"]::before { opacity: 1; transform: none; margin-right: -2px; }
.${X}vink .${N}c[aria-pressed="true"] { background: linear-gradient(135deg, #dfe8ff, #eef3ff); }
/* 2 zacht verwijderen met herstel */
.${X}weg .${N}c { transition: transform .26s cubic-bezier(.2,.8,.2,1), opacity .22s, background-color .18s; }
.${X}uit .${N}c { transform: scale(.7); opacity: 0; }
.${X}herstel { margin-top: 10px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; }
.${X}herstel:hover { background: var(--surface-low); }
.${X}herstel:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
/* 3 teller met tik */
.${X}teller .${N}c[aria-pressed="true"] .${N}n { animation: ${X}tik .4s cubic-bezier(.3,1.6,.5,1); }
.${X}teller .${N}n { transition: background-color .2s, color .2s; }
@keyframes ${X}tik { from { transform: scale(1.5); } to { transform: none; } }
/* 4 lichtvlek */
.${X}glans .${N}c { overflow: hidden; isolation: isolate; border-color: #b4c8f6; background: linear-gradient(135deg, #fbfcff, #f1f5ff); }
.${X}glans .${N}c::before { position: relative; }
.${X}glans .${N}c > .${X}vlek { position: absolute; inset: 0; z-index: -1; background: radial-gradient(circle 46px at var(--mx) var(--my), rgba(49,107,243,.22), transparent); opacity: 0; transition: opacity .25s; pointer-events: none; }
.${X}glans .${N}c:hover > .${X}vlek, .${X}glans .${N}c:focus-visible > .${X}vlek, .${X}glans .${N}c[aria-pressed="true"] > .${X}vlek { opacity: 1; }
.${X}glans .${N}c[aria-pressed="true"] { background: linear-gradient(135deg, #dfe8ff, #eef3ff); border-color: #6f93ec; }
/* 5 filterbalk met teller */
.${X}bar { padding: 10px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-low); }
.${X}barkop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px; }
.${X}bartel { margin: 0; font-size: .85rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; }
.${X}bartel strong { display: inline-block; color: var(--primary); animation: ${X}tik .35s cubic-bezier(.3,1.6,.5,1); }
.${X}wis { min-height: 44px; padding: 0 10px; border: 0; background: transparent; color: var(--primary); font: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.${X}wis:disabled { color: var(--on-disabled); cursor: not-allowed; text-decoration: none; }
.${X}wis:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; border-radius: 6px; }
/* 6 horizontaal scrollen met vervaagde rand */
.${X}band { position: relative; }
.${X}band .${N}scroll { padding-right: 36px; -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 36px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 36px), transparent); }
.${X}hint { display: flex; align-items: center; gap: 6px; margin: 4px 0 0; font-size: .76rem; color: var(--on-surface-variant); }
.${X}hint::after { content: "\\2192"; display: inline-block; animation: ${X}wijs 1.8s ease-in-out 2; }
@keyframes ${X}wijs { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(5px); } }
/* 7 statusstippen */
.${X}punt { flex: none; position: relative; width: 10px; height: 10px; background: currentColor; }
.${X}p-ok { border-radius: 50%; color: var(--succes-tekst); }
.${X}p-wacht { transform: rotate(45deg); margin: 0 5px; color: var(--aandacht-tekst); }
.${X}p-fout { border-radius: 2px; color: var(--kritiek-tekst); }
.${X}p-wacht::after { content: ""; position: absolute; inset: -2px; border: 2px solid currentColor; opacity: 0; animation: ${X}puls 2.2s ease-out 3; }
@keyframes ${X}puls { 0% { transform: scale(.7); opacity: .6; } 100% { transform: scale(1.5); opacity: 0; } }
.${X}status .${N}c[aria-pressed="true"]::before { margin-right: 2px; }
.${X}status .${N}c[aria-pressed="true"] { background: var(--surface-lowest); box-shadow: inset 0 0 0 1px #6f93ec; }
/* 8 voorstel van de assistent */
.${X}ai { display: flex; flex-direction: column; gap: 8px; width: 100%; }
.${X}vs { position: relative; display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; max-width: 100%; padding: 4px 4px 4px 12px; border: 1px solid #b4c8f6; border-radius: 22px; background: #f4f7ff; color: var(--on-surface); overflow: hidden; isolation: isolate; font-size: .88rem; }
.${X}vs::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(100deg, transparent 35%, rgba(124,58,237,.1) 50%, transparent 65%); transform: translateX(-100%); animation: ${X}zweef 3.6s ease-in-out 2; }
@keyframes ${X}zweef { 60%, 100% { transform: translateX(100%); } }
.${X}vs svg { flex: none; color: #5b3fd1; }
.${X}vs b { font-weight: 700; }
.${X}vt { min-width: 0; flex: 1 1 140px; overflow-wrap: anywhere; }
.${X}ja, .${X}nee, .${X}terug { position: relative; min-height: 36px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; }
.${X}ja::after, .${X}nee::after, .${X}terug::after { content: ""; position: absolute; inset: -4px -2px; }
.${X}ja:hover, .${X}nee:hover, .${X}terug:hover { background: var(--surface-low); }
.${X}ja:focus-visible, .${X}nee:focus-visible, .${X}terug:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}terug { display: none; }
.${X}ok .${X}vs { border-color: var(--succes-rand); background: var(--succes-vlak); color: var(--succes-tekst); }
.${X}ok .${X}vs::before, .${X}ok .${X}vs svg { display: none; }
.${X}ok .${X}ja, .${X}ok .${X}nee { display: none; }
.${X}ok .${X}terug { display: inline-block; }
.${X}st { margin: 0; font-size: .8rem; color: var(--on-surface-variant); }
@media (prefers-reduced-motion: reduce) { .${X}weg .${N}c, .${X}vink .${N}c, .${X}vink .${N}c::before { transition: none; } .${X}vs::before, .${X}hint::after, .${X}p-wacht::after, .${X}teller .${N}n, .${X}bartel strong { animation: none !important; } }
`;

export const js = `(() => {
  const N = "${N}", X = "${X}";
  const live = (el, t) => { const p = el && el.closest("[data-nw-chip-wrap]"); const l = p && p.querySelector("[data-nw-chip-live]"); if (l) l.textContent = t; };
  const leegCheck = (ul) => {
    const p = ul.closest("[data-nw-chip-wrap]"); const m = p && p.querySelector("[data-nw-chip-leeg]");
    if (m) m.hidden = ul.children.length > 0;
  };
  document.addEventListener("click", (e) => {
    const x = e.target.closest && e.target.closest("[data-nw-chip-x]");
    if (x) {
      const li = x.closest("li"), ul = li.parentElement, naam = x.getAttribute("aria-label").replace("Verwijder filter: ", "");
      const buren = [li.nextElementSibling, li.previousElementSibling].filter(Boolean);
      const klaar = () => {
        li.remove(); leegCheck(ul);
        const rest = ul.children.length;
        live(ul, "Filter " + naam + " verwijderd. " + (rest ? rest + " filters actief." : "Geen filters actief."));
        const doel = buren.map((b) => b.isConnected && b.querySelector("[data-nw-chip-x]")).find(Boolean);
        if (doel) doel.focus({ preventScroll: true });
        else { const m = ul.closest("[data-nw-chip-wrap]").querySelector("[data-nw-chip-leeg]"); if (m) { m.tabIndex = -1; m.focus({ preventScroll: true }); } }
      };
      if (ul.closest("[data-nw-chip-zacht]") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        li.classList.add(X + "uit"); setTimeout(klaar, 270);
      } else klaar();
      return;
    }
    const h = e.target.closest && e.target.closest("[data-nw-chip-herstel]");
    if (h) {
      const w = h.closest("[data-nw-chip-wrap]"), ul = w.querySelector("ul");
      ul.innerHTML = w.dataset.nwChipBron || ul.innerHTML; leegCheck(ul);
      live(ul, "Alle filters hersteld: " + ul.children.length + " filters actief.");
      const f = ul.querySelector("[data-nw-chip-x]"); if (f) f.focus({ preventScroll: true });
      return;
    }
    // Filterbalk: eigen wissel en teller.
    const k = e.target.closest && e.target.closest("[data-nw-chip-bar] button[aria-pressed]");
    const bar = k && k.closest("[data-nw-chip-bar]");
    const tel = (b) => {
      const n = b.querySelectorAll("button[aria-pressed='true']").length;
      const t = b.querySelector("[data-nw-chip-bartel]"); if (t) t.innerHTML = n ? "<strong>" + n + "</strong> " + (n === 1 ? "filter" : "filters") + " actief" : "Geen filters actief";
      const w = b.querySelector("[data-nw-chip-wis]"); if (w) w.disabled = n === 0;
    };
    if (k && !k.disabled) { k.setAttribute("aria-pressed", String(k.getAttribute("aria-pressed") !== "true")); tel(bar); return; }
    const wis = e.target.closest && e.target.closest("[data-nw-chip-wis]");
    if (wis && !wis.disabled) {
      const b = wis.closest("[data-nw-chip-bar]");
      b.querySelectorAll("button[aria-pressed='true']").forEach((c) => c.setAttribute("aria-pressed", "false")); tel(b);
      const f = b.querySelector("button[aria-pressed]"); if (f) f.focus({ preventScroll: true });
      return;
    }
    // Voorstel van de assistent: alleen overnemen als concept of negeren; er wordt niets geboekt.
    const ai = e.target.closest && e.target.closest("[data-nw-chip-ai]");
    if (ai) {
      const t = ai.querySelector("[data-nw-chip-tekst]"), st = ai.querySelector("[data-nw-chip-st]");
      if (e.target.closest("[data-act='ja']")) {
        ai.classList.add(X + "ok"); t.innerHTML = "Overgenomen als concept: <b>6200 Kantoorbehoeften</b>";
        st.textContent = "Nog niets geboekt: u controleert het concept en bevestigt zelf.";
        ai.querySelector("[data-act='terug']").focus({ preventScroll: true });
      } else if (e.target.closest("[data-act='nee']")) {
        ai.classList.add(X + "ok"); t.innerHTML = "Voorstel genegeerd";
        st.textContent = "De rekening blijft leeg; u kiest zelf een rekening.";
        ai.querySelector("[data-act='terug']").focus({ preventScroll: true });
      } else if (e.target.closest("[data-act='terug']")) {
        ai.classList.remove(X + "ok"); t.innerHTML = "Voorstel: <b>6200 Kantoorbehoeften</b>";
        st.textContent = "Alleen een voorstel op basis van eerdere boekingen; u beslist.";
        ai.querySelector("[data-act='ja']").focus({ preventScroll: true });
      }
    }
  });
  // Bronhtml voor Herstel bewaren.
  document.querySelectorAll("[data-nw-chip-wrap]").forEach((w) => { const ul = w.querySelector("ul"); if (ul && w.querySelector("[data-nw-chip-herstel]")) w.dataset.nwChipBron = ul.innerHTML; });
})();`;

const spot = (h) => h.replace(/(<button[^>]*class="nw-chip-c[^>]*>)/g, "$1<span class=\"" + X + "vlek\" aria-hidden=\"true\"></span>").replace(/<button /g, "<button data-im-spot ");

const filters = rij([chip("Alle", { aan: true }), chip("Openstaand"), chip("Betaald"), chip("Te laat")], { label: "Filter op status" });
const verw = () => rij([vw("Openstaand"), vw("Periode: 4e kwartaal 2026"), vw("Klant: Bakkerij Jansen")], { label: "Actieve filters" });
const scrol = (items) => `<div class="${N}scroll" role="group" aria-label="Filter op status, scrol opzij voor meer" tabindex="0"><ul class="${N}rij ${N}schuif">${items.map((t, i) => `<li class="${N}li">${chip(t, { aan: i === (items.length > 8 ? 1 : 0) })}</li>`).join("")}</ul></div>`;
const wrap = (inner, extra = "") => `<div data-nw-chip-wrap ${extra}>${inner}<p class="${N}live" role="status" aria-live="polite" data-nw-chip-live></p><p class="${N}leeg" data-nw-chip-leeg hidden>Geen filters actief. Alle facturen worden getoond.</p></div>`;

export const sectie = {
  titel: "Chip en filterlabel",
  doel: "Een compact label dat je kunt kiezen (filter), verwijderen (actief filter) of alleen leest (tag). Nog geen component in packages/ui; nu verspreid in 31 bestanden met `Chip` in de naam (ruis meegerekend; o.a. apps/mobiel/src/rapportUi.tsx, apps/web/src/app/LokaleAi.tsx, gemeenschap/experthulp/TranscriptieMelding.tsx). `Statuslabel` dekt het verwijderbare label al; dit component is voor kiesbare filterchips.",
  props: [
    ["label", "ReactNode", "Tekst van de chip; bij een verwijderbare chip ook de naam in de toegankelijke naam van het kruisje."],
    ["gekozen", "boolean", "Alleen voor kiesbare chips: `aria-pressed`, met een vinkje zodat de stand niet alleen uit kleur blijkt."],
    ["onChange", "(gekozen: boolean) => void", "Bij klik of spatie."],
    ["onVerwijder", "() => void", "Toont een kruisje met `aria-label=\"Verwijder filter: …\"`; het kruisje is een eigen knop met een raakvlak van 44px."],
    ["teller", "number", "Optioneel aantal, bijvoorbeeld het aantal facturen; wordt mee voorgelezen."],
    ["icoon", "ReactNode", "Optioneel icoon voor de tekst, `aria-hidden`."],
    ["uitgeschakeld", "boolean", "Gedempt, niet kiesbaar en overgeslagen met Tab."],
    ["Rij", "ul met aria-label", "Een rij chips breekt af; op een telefoon kan zij ook horizontaal scrollen (focusbaar gebied met `aria-label`)."],
    ["Toetsenbord", "Tab, spatie, Enter", "Elke chip is één tabstop; na verwijderen gaat de focus naar de volgende chip of naar de melding *Geen filters actief*."],
  ],
  staten: [
    staat("Standaard (kiesbaar)", filters.replace(`aria-pressed="true"`, `aria-pressed="false"`), "Kiesbare chips met een rand van 1px; een chip is een echte knop met `aria-pressed`, geen div met klik."),
    staat("Gekozen, met teller", rij([chip("Alle", { n: 48 }), chip("Openstaand", { aan: true, n: 12 }), chip("Betaald", { n: 31 }), chip("Te laat", { aan: true, n: 5 })], { label: "Filter op status" }), "Gekozen chips krijgen een vinkje, een zachte vulling en een gevulde teller; de aantallen zijn voorbeeldgegevens."),
    staat("Verwijderbaar", wrap(verw()), "Het kruisje is een eigen knop met de naam *Verwijder filter: …*; na verwijderen meldt een statusregel wat er gebeurde en springt de focus naar de buurchip. Probeer het."),
    staat("Met icoon en teller", rij([chip("Te betalen", { ic: I.euro, n: "€ 3.210,40", aan: false }), chip("Verlopen", { ic: I.klok, n: 4, aan: true }), chip("Concepten", { ic: I.doc, n: 2 })], { label: "Snelfilters" }), "Het icoon is versiering (`aria-hidden`); het bedrag is een voorbeeld en wordt door de rekenkern geleverd."),
    staat("Uitgeschakeld", rij([chip("Openstaand", { aan: true }), chip("Betaald", { uit: true }), chip("Gecrediteerd (geen facturen)", { uit: true })], { label: "Filter op status" }), "Een uitgeschakelde chip is gedempt en wordt overgeslagen met Tab; zeg in de naam waarom hij niet kan."),
    staat("Rij die afbreekt", rij(["Alle", "Openstaand", "Betaald", "Te laat", "Concept", "Gecrediteerd", "Herinnerd", "Geblokkeerd"].map((t, i) => chip(t, { aan: i === 1 })), { label: "Filter op status" }), "Zonder vaste breedte breekt de rij af op een nieuwe regel; de ruimte tussen de regels houdt de raakvlakken van 44px gescheiden."),
    staat("Horizontaal scrollen op telefoon (320px)", `<div class="${N}tel">${scrol(["Alle", "Openstaand", "Betaald", "Te laat", "Concept", "Gecrediteerd", "Herinnerd"])}</div>`, "Op een smalle telefoon blijft de rij op één regel en scrolt binnen zijn eigen gebied (focusbaar met het toetsenbord); de pagina zelf scrolt nooit opzij."),
  ],
  verbeterpunten: [
    "Eén component vervangt losse chipbouwsels met eigen `aria-pressed`- en kruislogica; kiesbaar, verwijderbaar en teller volgen overal dezelfde regels.",
    "Het kruisje met toegankelijke naam, het raakvlak van 44px en de focusovergang na verwijderen zitten standaard in het component.",
    "Afbreken of scrollen op een telefoon is een afgesproken rijgedrag in plaats van een oplossing per scherm; `Statuslabel` blijft voor niet-kiesbare tags.",
  ],
};

export const varianten = [
  variant("Vinkje dat inspringt", `<div class="${X}vol ${X}vink">${rij(["Alle", "Openstaand", "Betaald", "Te laat", "Concept"].map((t, i) => chip(t, { aan: i === 1 })), { label: "Filter op status" })}</div>`, "Bij een keuze groeit een vinkje in de chip en de vulling kleurt zacht blauw; bij uitzetten krimpt het vinkje weer."),
  variant("Zacht verwijderen met herstel", `<div class="${X}vol ${X}weg" data-nw-chip-wrap data-nw-chip-zacht>${verw()}<p class="${N}live" role="status" aria-live="polite" data-nw-chip-live></p><p class="${N}leeg" data-nw-chip-leeg hidden>Geen filters actief. Alle facturen worden getoond.</p><button type="button" class="${X}herstel" data-nw-chip-herstel>Filters herstellen</button></div>`, "Een verwijderde chip krimpt en vervaagt voor hij verdwijnt; de knop *Filters herstellen* zet ze terug en de statusregel meldt elke stap."),
  variant("Teller met tik", `<div class="${X}vol ${X}teller">${rij([chip("Openstaand", { n: 12, telAttr: ` data-im-tel="12" data-im-prefix="" data-im-decimalen="0"` }), chip("Te laat", { n: 5, aan: true, telAttr: ` data-im-tel="5" data-im-prefix="" data-im-decimalen="0"` }), chip("Concepten", { n: 2, telAttr: ` data-im-tel="2" data-im-prefix="" data-im-decimalen="0"` })], { label: "Snelfilters" })}</div>`, "De aantallen tellen op wanneer de rij in beeld komt en de teller tikt kort mee bij het kiezen; het aantal staat ook als tekst in de chip."),
  variant("Lichtvlek", `<div class="${X}vol ${X}glans">${spot(rij(["Alle", "Openstaand", "Betaald", "Te laat"].map((t, i) => chip(t, { aan: i === 0 })), { label: "Filter op status" }))}</div>`, "Een zachte lichtvlek volgt de aanwijzer of de toetsenbordfocus over de chip; gekozen chips houden de vulling zonder muis."),
  variant("Filterbalk met teller", `<div class="${X}vol"><div class="${X}bar" data-nw-chip-bar>${rij(["Openstaand", "Betaald", "Te laat", "Concept"].map((t, i) => chip(t, { aan: i < 2, wis: false })), { label: "Filter op status" })}<div class="${X}barkop"><p class="${X}bartel" role="status" aria-live="polite" data-nw-chip-bartel><strong>2</strong> filters actief</p><button type="button" class="${X}wis" data-nw-chip-wis>Alles wissen</button></div></div></div>`, "Een balk met de chips, een teller van actieve filters en *Alles wissen*; die knop is uitgeschakeld zolang er niets actief is."),
  variant("Scrollen met vervaagde rand", `<div class="${X}vol ${X}band">${scrol(["Alle", "Openstaand", "Betaald", "Te laat", "Concept", "Gecrediteerd", "Herinnerd", "Geblokkeerd", "Gearchiveerd"])}<p class="${X}hint">Veeg opzij voor meer</p></div>`, "Een rij op één regel die binnen haar eigen gebied scrolt, met een vervaagde rechterrand en snapgedrag; de hint wijst de richting en de rij is met het toetsenbord te scrollen."),
  variant("Statusstippen", `<div class="${X}vol ${X}status">${rij([chip("Gematcht", { ic: `<span class="${X}punt ${X}p-ok" aria-hidden="true"></span>`, n: 38 }), chip("Te beoordelen", { ic: `<span class="${X}punt ${X}p-wacht" aria-hidden="true"></span>`, n: 7, aan: true }), chip("Fout", { ic: `<span class="${X}punt ${X}p-fout" aria-hidden="true"></span>`, n: 1 })], { label: "Filter op bankstatus" })}</div>`, "Elke status heeft een eigen vorm (cirkel, ruit, vierkant) en een tekst, dus niets hangt aan kleur; alleen de status die aandacht vraagt pulseert, een paar keer rustig."),
  variant("Voorstel van de assistent", `<div class="${X}ai" data-nw-chip-ai><span class="${X}vs" role="group" aria-label="Voorstel van de assistent">${spark}<span class="${X}vt" data-nw-chip-tekst>Voorstel: <b>6200 Kantoorbehoeften</b></span><button type="button" class="${X}ja" data-act="ja" aria-label="Voorstel overnemen als concept">Overnemen</button><button type="button" class="${X}nee" data-act="nee" aria-label="Voorstel negeren">Negeren</button><button type="button" class="${X}terug" data-act="terug">Ongedaan maken</button></span><p class="${X}st" role="status" aria-live="polite" data-nw-chip-st>Alleen een voorstel op basis van eerdere boekingen; u beslist.</p></div>`, "Een chip met een voorstel, een zachte lichtstreep en twee keuzes; overnemen vult alleen een concept in en boekt niets, negeren laat de rekening leeg."),
];
