// Sectie AI-voorstel ter beoordeling (bestaand component in packages/ui/src/componenten/AiToverknop.tsx, export AiVoorstel).
// Ontwerpverkenning (CLAUDE.md §2.1): de toestanden tonen het echte gedrag van de code, de varianten zijn een laag erop.
// AI stelt alleen voor (I5, I6): het vlak noemt geen bedrag, boekt niets en elke knop is een menselijke handeling.
// Alle voorbeeldgegevens (Papierhuis De Vries, de categorieën) zijn verzonnen en alleen bedoeld voor deze catalogus.
import { variant, staat } from "../runtime.mjs";

const N = "nw-ai-voorstel-";
const X = "im-x-ai-voorstel-";
let teller = 0;

const wand = `<svg class="${N}ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/></svg>`;
const drie = `<svg class="${N}ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`;
const vink = `<svg class="${N}ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

const HERKOMST = "Lokaal model · gemma4:e4b";

// Eén AiVoorstel zoals de component het opbouwt: kop, reden, inhoud, herkomst, knoppen.
// `acties` bepaalt of de knoppen een logregel schrijven (alleen voor deze catalogus).
const av = (o = {}) => {
  const {
    hulp = false, titel = "Voorstel van AI", reden = "", kind = "", herkomst = HERKOMST, overnemen = "Overnemen",
    afwijzen = "Afwijzen", aanpassen = true, sluiten = true, cls = "", attrs = "", log = true, focus = "", knoppenCls = "",
  } = o;
  const id = `${N}${++teller}`;
  const knoppen = hulp
    ? sluiten ? `<div class="${N}rij"><button type="button" class="btn btn-secondary ${N}knop" data-av-actie="sluiten">Sluiten</button></div>` : ""
    : `<div class="${N}rij ${knoppenCls}"><button type="button" class="btn btn-primary ${N}knop ${focus}" data-av-actie="overnemen">${overnemen}</button>${aanpassen ? `<button type="button" class="btn btn-secondary ${N}knop" data-av-actie="aanpassen">Aanpassen</button>` : ""}<button type="button" class="btn btn-text ${N}knop ${N}tekstknop" data-av-actie="afwijzen">${afwijzen}</button></div>`;
  return `<div class="${N}root ${hulp ? N + "hulp" : N + "info"} ${cls}" data-av ${attrs}><p class="${N}kop">${hulp ? drie : wand}<span>${hulp ? "Hulp nodig" : titel}</span></p>${reden ? `<p class="${N}reden">${reden}</p>` : ""}<div class="${N}kind">${kind}</div>${herkomst ? `<p class="${N}herkomst">${herkomst}</p>` : ""}${knoppen}${log ? `<p class="${N}log" id="${id}-log" data-av-log data-av-log0="Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik." aria-live="polite">Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik.</p>` : ""}</div>`;
};

const catVoorstel = `<p class="${N}vet">Categorie: Kantoorkosten</p><p>Tegenpartij: Papierhuis De Vries</p>`;
const lang = "AI herkent de tegenpartij uit uw eerdere boekingen, maar de omschrijving op het bankafschrift is afgekort en noemt zowel papier als een abonnement op een tijdschrift. Daarom is dit voorstel minder zeker dan gewoonlijk. Controleer de categorie voordat u het overneemt; kies zelf een andere categorie als de aankoop niet bij kantoorkosten hoort.";

export const css = `
.${N}root { box-sizing: border-box; width: 100%; max-width: 34rem; min-width: 0; border: 1px solid; border-radius: 8px; padding: 12px; font-size: .92rem; overflow-wrap: break-word; }
.${N}info { color: var(--info-tekst); background: var(--info-vlak); border-color: var(--info-rand); }
.${N}hulp { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${N}kop { display: flex; align-items: center; gap: 8px; margin: 0; font-weight: 600; }
.${N}kop span { min-width: 0; }
.${N}ic { flex: none; width: 16px; height: 16px; }
.${N}reden { margin: 4px 0 0; }
.${N}kind { margin-top: 8px; color: var(--on-surface); }
.${N}kind p { margin: 0 0 2px; }
.${N}kind p:last-child { margin-bottom: 0; }
.${N}vet { font-weight: 600; }
.${N}kind .${N}klein { font-size: .875rem; color: var(--on-surface-variant); }
.${N}herkomst { margin: 8px 0 0; font-size: .78rem; color: var(--on-surface-variant); }
.${N}rij { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.${N}knop { min-width: 44px; padding: 0 12px; font-size: .86rem; }
.${N}tekstknop { text-decoration: underline; text-underline-offset: 2px; }
.${N}root .btn:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}focus { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${N}log { margin: 10px 0 0; padding-top: 8px; border-top: 1px dashed var(--outline-variant); font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}raster { display: grid; gap: 12px; min-width: 0; }
.${N}smal { max-width: 288px; border: 1px dashed var(--outline-variant); border-radius: 8px; padding: 8px; }

/* ===== Varianten ===== */
.${X}vol { width: 100%; max-width: 34rem; min-width: 0; }
.${X}vol .${N}root { max-width: none; }
.${X}vol [hidden] { display: none !important; }
.${X}vol .btn { transition: background-color .2s, transform .2s cubic-bezier(.2, .8, .2, 1); }
.${X}vol .btn:active { transform: scale(.98); }
.${X}zacht { background: linear-gradient(180deg, #f5f8ff, var(--info-vlak)); }

/* 1. Zekerheidsstrook */
.${X}zek { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; margin-top: 10px; }
.${X}zekt { font-size: .8rem; font-weight: 600; color: var(--on-surface); }
.${X}segs { display: flex; flex: 1 1 8rem; gap: 4px; min-width: 6rem; max-width: 12rem; }
.${X}segs i { flex: 1; height: 6px; border-radius: 3px; background: var(--info-rand); overflow: hidden; position: relative; }
.${X}segs i::after { content: ""; position: absolute; inset: 0; border-radius: 3px; background: linear-gradient(90deg, #316bf3, #0051d5); transform-origin: left; animation: im-x-ai-voorstel-vul .7s cubic-bezier(.2, .8, .2, 1) both; animation-delay: calc(var(--i, 0) * 160ms); }
.${X}segs i.${X}leeg::after { display: none; }
@keyframes im-x-ai-voorstel-vul { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* 2. Herleiding in de brontekst */
.${X}waarom { margin-top: 10px; border-top: 1px solid var(--info-rand); padding-top: 8px; }
.${X}waarom .btn-text { min-height: 44px; padding: 0 4px; font-size: .86rem; gap: 6px; }
.${X}chev { width: 14px; height: 14px; transition: transform .25s cubic-bezier(.2, .8, .2, 1); }
.${X}waarom [aria-expanded="true"] .${X}chev { transform: rotate(180deg); }
.${X}paneel { margin-top: 4px; }
.${X}bron { margin: 0 0 6px; padding: 8px 10px; border: 1px solid var(--info-rand); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font-family: var(--mono); font-size: .8rem; line-height: 1.9; overflow-wrap: break-word; }
.${X}bron mark { position: relative; padding: 0 2px; background: transparent; color: var(--primary); font-weight: 700; }
.${X}bron mark::after { content: ""; position: absolute; left: 0; right: 0; bottom: 1px; height: 6px; z-index: -1; border-radius: 2px; background: rgba(49, 107, 243, .22); transform-origin: left; animation: im-x-ai-voorstel-streep .6s cubic-bezier(.2, .8, .2, 1) both; animation-delay: calc(var(--i, 0) * 250ms + .2s); }
.${X}bron { isolation: isolate; }
.${X}regels { margin: 0; padding-left: 18px; font-size: .82rem; color: var(--on-surface); }
.${X}regels li { margin: 2px 0; }
@keyframes im-x-ai-voorstel-streep { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes im-x-ai-voorstel-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }

/* Ingang bij een wisseling: alleen nadat de gebruiker iets deed, nooit in rust */
.${X}anim [data-pane]:not([hidden]), .${X}anim > .${X}toon, .${X}anim > .${X}bewerk, .${X}anim .${X}paneel { animation: im-x-ai-voorstel-in .4s cubic-bezier(.2, .8, .2, 1) both; }

/* 3. Overnemen met ongedaan maken */
.${X}stand [data-pane] { display: none; }
.${X}stand[data-stand="voorstel"] [data-pane="voorstel"], .${X}stand[data-stand="overgenomen"] [data-pane="overgenomen"], .${X}stand[data-stand="afgewezen"] [data-pane="afgewezen"] { display: block; }
.${X}klaar { display: flex; align-items: flex-start; gap: 10px; }
.${X}vinkje { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; background: var(--succes-vlak); color: var(--succes-tekst); border: 1px solid var(--succes-rand); }
.${X}vinkje.${X}neutraal { background: var(--surface-low); color: var(--on-surface-variant); border-color: var(--outline-variant); }
.${X}klaar p { margin: 0; }
.${X}klaar [tabindex="-1"]:focus { outline: none; }
.${X}klaar .${X}sub { margin-top: 2px; font-size: .82rem; color: var(--on-surface-variant); }
.${X}stand[data-stand="overgenomen"], .${X}stand[data-stand="afgewezen"] { transition: background-color .4s, border-color .4s; }
.${X}stand[data-stand="overgenomen"] { background: var(--succes-vlak); border-color: var(--succes-rand); }
.${X}stand[data-stand="afgewezen"] { background: var(--surface-low); border-color: var(--outline-variant); }
.${X}stand[data-stand="overgenomen"] .${N}kop, .${X}stand[data-stand="afgewezen"] .${N}kop { color: var(--on-surface); }

/* 4. Verschil: nu en voorstel */
.${X}verschil { margin: 10px 0 0; display: grid; gap: 8px; }
.${X}veld { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(8.5rem, 100%), 1fr)); gap: 4px 12px; align-items: center; padding: 8px 10px; border: 1px solid var(--info-rand); border-radius: 6px; background: var(--surface-lowest); }
.${X}vnaam { grid-column: 1 / -1; font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--on-surface-variant); }
.${X}veld del { color: var(--on-surface-variant); text-decoration-thickness: 1px; overflow-wrap: break-word; }
.${X}veld ins { position: relative; display: inline-block; padding: 1px 6px; border-radius: 4px; text-decoration: none; font-weight: 600; color: var(--primary); background: rgba(49, 107, 243, .12); overflow-wrap: break-word; max-width: 100%; }
.${X}veld ins::before { content: "\\2192"; margin-right: 6px; color: var(--secondary); font-weight: 700; display: inline-block; animation: im-x-ai-voorstel-schuif .6s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes im-x-ai-voorstel-schuif { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: none; } }
.${X}telling { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); }

/* 5. Onderlade op een telefoon */
.${X}toestel { position: relative; width: 100%; max-width: 300px; height: 420px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface-low); overflow: hidden; }
.${X}pagina { padding: 16px 16px 0; }
.${X}pagina b { display: block; font-size: .9rem; color: var(--on-surface); }
.${X}skel { display: block; height: 10px; margin-top: 10px; border-radius: 5px; background: var(--outline-variant); opacity: .55; }
.${X}lade { position: absolute; left: 0; right: 0; bottom: 0; border-top: 1px solid var(--info-rand); border-radius: 18px 18px 0 0; background: var(--info-vlak); color: var(--info-tekst); padding: 0 14px 14px; transform: translateY(0); transition: transform .45s cubic-bezier(.2, .8, .2, 1); will-change: transform; }
.${X}lade[data-stand="dicht"] { transform: translateY(calc(100% - 52px)); }
.${X}greep { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: calc(100% + 28px); min-height: 52px; margin: 0 -14px; padding: 0; border: 0; background: transparent; color: inherit; font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; }
.${X}greep::before { content: ""; width: 36px; height: 4px; border-radius: 2px; background: var(--info-rand); }
.${X}greep:focus-visible { outline: 2px solid var(--secondary); outline-offset: -2px; border-radius: 18px 18px 0 0; }
.${X}lade[data-stand="dicht"] .${X}inhoud { visibility: hidden; }
.${X}lade .${N}root { border: 0; background: transparent; padding: 0; font-size: .88rem; }
.${X}lade .${N}kop { display: none; }
.${X}lade .${N}rij { flex-direction: column; }
.${X}lade .${N}rij .btn { width: 100%; }
.${X}lade .${N}log { font-size: .74rem; }

/* 6. Inline aanpassen */
.${X}bewerk, .${X}toon { display: none; }
.${X}bewerken[data-stand="voorstel"] .${X}toon, .${X}bewerken[data-stand="bewerken"] .${X}bewerk { display: block; }
.${X}bewerken[data-stand="bewerken"] .${N}rij.${X}acties { display: none; }
.${X}form label { display: block; margin-bottom: 4px; font-size: .78rem; font-weight: 600; color: var(--on-surface); }
.${X}form select { display: block; width: 100%; max-width: 100%; min-height: 44px; padding: 0 10px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--on-surface); font: inherit; }
.${X}form select:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${X}form .${N}rij { margin-top: 10px; }
.${X}waarde { display: inline-block; padding: 0 6px; border-radius: 4px; transition: background-color .6s; }
.${X}waarde.${X}nieuw { animation: im-x-ai-voorstel-flits 1.2s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes im-x-ai-voorstel-flits { from { background: rgba(49, 107, 243, .28); } to { background: transparent; } }

/* 7. Alternatieven */
.${X}alt { margin: 10px 0 0; padding: 0; border: 0; min-width: 0; }
.${X}alt legend { padding: 0; margin-bottom: 6px; font-size: .8rem; font-weight: 600; color: var(--on-surface); }
.${X}optie { display: flex; align-items: center; gap: 8px; min-height: 44px; margin-top: 6px; padding: 6px 8px; font-size: .86rem; border: 1px solid var(--info-rand); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); cursor: pointer; transition: border-color .25s, background-color .25s, transform .25s cubic-bezier(.2, .8, .2, 1); }
.${X}optie:hover { border-color: var(--secondary); }
.${X}optie:has(input:checked) { border-color: var(--secondary); background: #f5f8ff; transform: translateX(3px); box-shadow: inset 3px 0 0 var(--secondary); }
.${X}optie:has(input:focus-visible) { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}optie input { flex: none; width: 18px; height: 18px; margin: 0; accent-color: var(--secondary); }
.${X}optie > span { min-width: 0; flex: 1; overflow-wrap: break-word; }
.${X}optie .badge { margin-left: 4px; vertical-align: 1px; }
.${X}uitleg { margin: 10px 0 0; min-height: 2.6em; }

/* 8. Hulp nodig: kies zelf */
.${X}twijfel { margin: 10px 0 0; display: grid; gap: 8px; }
.${X}keus { display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px; padding: 10px; border: 1px solid var(--aandacht-rand); border-radius: 8px; background: var(--surface-lowest); }
.${X}keus .${X}maat { height: 6px; border-radius: 3px; background: var(--aandacht-rand); overflow: hidden; position: relative; }
.${X}keus .${X}maat::after { content: ""; position: absolute; inset: 0; border-radius: 3px; background: #d97706; opacity: .55; transform-origin: left; transform: scaleX(var(--p, .5)); animation: im-x-ai-voorstel-maat .8s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes im-x-ai-voorstel-maat { from { transform: scaleX(0); } to { transform: scaleX(var(--p, .5)); } }
.${X}keus strong { color: var(--on-surface); overflow-wrap: break-word; }
.${X}keus .btn { justify-self: start; max-width: 100%; text-align: left; white-space: normal; }
.${X}gelijk { margin: 0; font-size: .78rem; color: var(--aandacht-tekst); }
.${X}gekozen[data-stand="twijfel"] [data-pane="gekozen"], .${X}gekozen[data-stand="gekozen"] [data-pane="twijfel"] { display: none; }
.${X}gekozen[data-stand="gekozen"] [data-pane="gekozen"], .${X}gekozen[data-stand="twijfel"] [data-pane="twijfel"] { display: block; }
.${X}gekozen[data-stand="gekozen"] { background: var(--succes-vlak); border-color: var(--succes-rand); color: var(--succes-tekst); }

@media (max-width: 420px) {
  .${X}vol .${N}rij .btn { flex: 1 1 100%; }
  .${X}toestel .${N}rij .btn { flex: 1 1 100%; }
}
`;

export const js = `(() => {
  const LOG = {
    overnemen: "onOvernemen aangeroepen; de ouder beslist wat er daarna gebeurt.",
    aanpassen: "onAanpassen aangeroepen; de ouder zet het voorstel in het veld.",
    afwijzen: "onAfwijzen aangeroepen; er is niets gewijzigd.",
    sluiten: "onSluiten aangeroepen; de uitkomst geldt als hulp nodig.",
  };
  const zet = (root, stand) => { root.dataset.stand = stand; root.classList.remove("${X}anim"); void root.offsetWidth; root.classList.add("${X}anim"); };
  const focus = (el) => { if (el) { el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); } };
  const schrijf = (root, tekst) => root.querySelectorAll("[data-av-log]").forEach((e) => { e.textContent = tekst; });

  document.addEventListener("click", (e) => {
    const knop = e.target.closest("[data-av-actie], [data-av-toon], [data-av-lade]");
    if (!knop) return;
    const fig = knop.closest("figure");
    if (!fig || !fig.querySelector("[data-av]")) return;
    const v = knop.closest("[data-av-v]");
    const soort = v ? v.dataset.avV : "";
    const a = knop.dataset.avActie;

    if (knop.hasAttribute("data-av-toon")) { // 2. paneel met herleiding
      const paneel = document.getElementById(knop.getAttribute("aria-controls"));
      const open = knop.getAttribute("aria-expanded") !== "true";
      knop.setAttribute("aria-expanded", String(open));
      if (paneel) paneel.hidden = !open;
      const dl = knop.closest(".${X}waarom"); if (dl && open) { dl.classList.remove("${X}anim"); void dl.offsetWidth; dl.classList.add("${X}anim"); }
      return;
    }
    if (knop.hasAttribute("data-av-lade")) { // 5. onderlade
      const lade = knop.closest("[data-av-v]");
      const dicht = lade.dataset.stand !== "dicht";
      zet(lade, dicht ? "dicht" : "open");
      knop.setAttribute("aria-expanded", String(!dicht));
      return;
    }
    if (soort === "ongedaan" && v) { // 3. overnemen en ongedaan maken
      if (a === "overnemen" || a === "afwijzen") { zet(v, a === "overnemen" ? "overgenomen" : "afgewezen"); focus(v.querySelector('[data-pane="' + (a === "overnemen" ? "overgenomen" : "afgewezen") + '"] [data-av-focus]')); return; }
      if (a === "ongedaan") { zet(v, "voorstel"); focus(v.querySelector('[data-pane="voorstel"] .' + "${N}kop")); return; }
    }
    if (soort === "bewerken" && v) { // 6. inline aanpassen
      if (a === "aanpassen") { zet(v, "bewerken"); const s = v.querySelector("select"); if (s) s.focus(); return; }
      if (a === "annuleer") { zet(v, "voorstel"); const k = v.querySelector('[data-av-actie="aanpassen"]'); if (k) k.focus(); return; }
      if (a === "overnemen") { const w = v.querySelector("[data-av-waarde]"); schrijf(v, 'onOvernemen("' + (w ? w.textContent : "") + '") aangeroepen; de ouder beslist wat er daarna gebeurt.'); return; }
    }
    if (soort === "twijfel" && v) { // 8. hulp nodig: zelf kiezen
      if (a === "kies") { v.querySelector("[data-av-gekozen]").textContent = knop.dataset.avKeus; zet(v, "gekozen"); focus(v.querySelector('[data-pane="gekozen"] [data-av-focus]')); return; }
      if (a === "wijzig") { zet(v, "twijfel"); const k = v.querySelector('[data-av-actie="kies"]'); if (k) k.focus(); return; }
      if (a === "sluiten") { schrijf(v, LOG.sluiten); return; }
    }
    if (a && LOG[a]) { const root = knop.closest("[data-av]"); schrijf(root, LOG[a]); }
  });

  document.addEventListener("submit", (e) => { // 6. opslaan van de gekozen categorie
    const form = e.target.closest("[data-av-form]");
    if (!form) return;
    e.preventDefault();
    const v = form.closest("[data-av-v]");
    const sel = form.querySelector("select");
    const w = v.querySelector("[data-av-waarde]");
    w.textContent = sel.options[sel.selectedIndex].text;
    w.classList.remove("${X}nieuw"); void w.offsetWidth; w.classList.add("${X}nieuw");
    zet(v, "voorstel");
    const k = v.querySelector('[data-av-actie="aanpassen"]'); if (k) k.focus();
  });

  document.addEventListener("change", (e) => { // 7. alternatief kiezen
    const r = e.target.closest('input[type="radio"][data-av-naam]');
    if (!r) return;
    const v = r.closest("[data-av-v]");
    v.querySelector("[data-av-ovn]").textContent = r.dataset.avNaam + " overnemen";
    v.querySelector("p[data-av-uitleg]").textContent = r.dataset.avUitleg;
  });

  document.addEventListener("im-herspeel", (e) => { // opnieuw afspelen zet de demo's terug
    const fig = e.target;
    fig.querySelectorAll("[data-av-v]").forEach((v) => {
      if (v.dataset.stand0) { v.dataset.stand = v.dataset.stand0; v.classList.remove("${X}anim"); }
      const g = v.querySelector("[data-av-lade]"); if (g) g.setAttribute("aria-expanded", "true");
      const s = v.querySelector("select"); if (s) s.selectedIndex = 0;
      const w = v.querySelector("[data-av-waarde]"); if (w && w.dataset.av0) w.textContent = w.dataset.av0;
      const r = v.querySelector('input[type="radio"][data-av-naam]'); if (r) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
    });
    fig.querySelectorAll("[data-av-log]").forEach((l) => { l.textContent = l.dataset.avLog0; });
    fig.querySelectorAll("[data-av-toon]").forEach((k) => { k.setAttribute("aria-expanded", "true"); const p = document.getElementById(k.getAttribute("aria-controls")); if (p) p.hidden = false; });
  });
})();`;

const vol = (html) => `<div class="${X}vol">${html}</div>`;

// Eén herbruikbare reeks knoppen voor varianten waarin de standaardrij wordt hergebruikt.
const rij = (extra = "") => `<div class="${N}rij ${extra}"><button type="button" class="btn btn-primary ${N}knop" data-av-actie="overnemen">Overnemen</button><button type="button" class="btn btn-secondary ${N}knop" data-av-actie="aanpassen">Aanpassen</button><button type="button" class="btn btn-text ${N}knop ${N}tekstknop" data-av-actie="afwijzen">Afwijzen</button></div>`;

const kop = (hulp = false, titel = "Voorstel van AI") => `<p class="${N}kop">${hulp ? drie : wand}<span>${hulp ? "Hulp nodig" : titel}</span></p>`;

const chev = `<svg class="${X}chev" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;

const v2id = `${X}paneel-2`;
const v5id = `${X}lade-5`;
const v7a = `${X}alt-7`;

export const sectie = {
  titel: "AI-voorstel ter beoordeling",
  doel: "Het vlak waarin AI een voorstel laat zien dat een mens overneemt, aanpast of afwijst, of de toestand *Hulp nodig* waarin AI geen voorstel kan geven. Gebruik het bij elke AI-uitkomst die in een veld of boeking kan komen; het vlak boekt niets zelf en noemt geen bedrag dat de rekenkern niet heeft berekend (I5, I6). Bestaand component in packages/ui (packages/ui/src/componenten/AiToverknop.tsx, export AiVoorstel), tot nu zonder catalogussectie. 2 bestanden bouwen het vlak met dit component (apps/web/src/paginas/AiTaakKnop.tsx en apps/web/src/paginas/HuishoudCategorieAi.tsx); het derde genoemde bestand, apps/web/src/paginas/useAiTaak.tsx, gebruikt alleen het contracttype `AiVoorstel` met dezelfde naam. De knop die AI start (*Toverknop*) en de markering van een overgenomen waarde zijn andere onderdelen.",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/AiToverknop.tsx",
  exports: ["AiVoorstel"],
  props: [
    ["toestand", "\"voorstel_klaar\" | \"hulp_nodig\"", "Verplicht. `voorstel_klaar` toont de kop (standaard *Voorstel van AI*) met de knoppen; `hulp_nodig` toont de vaste kop *Hulp nodig* in aandachtskleur, zonder Overnemen, Aanpassen en Afwijzen."],
    ["children", "ReactNode", "Verplicht. De inhoud van het voorstel (of bij hulp nodig de uitleg), in de gewone tekstkleur onder de reden."],
    ["reden", "string", "Korte reden onder de kop, in de kleur van het vlak (blauw bij een voorstel, aandacht bij hulp nodig)."],
    ["onOvernemen", "() => void", "Klik op de hoofdknop. Een voorstel komt nooit stilzwijgend in de boeking (I6): de ouder beslist wat er daarna gebeurt. De knop staat er ook zonder deze functie."],
    ["onAanpassen", "() => void", "Zonder deze functie ontbreekt de knop *Aanpassen*."],
    ["onAfwijzen", "() => void", "Klik op de tekstknop onderaan. Staat altijd bij `voorstel_klaar`."],
    ["onSluiten", "() => void", "Alleen bij `hulp_nodig`: toont de knop *Sluiten*. Zonder deze functie heeft het vlak dan geen knop."],
    ["herkomst", "string", "Regel in kleine tekst onder de inhoud, bijvoorbeeld *Lokaal model · gemma4:e4b*."],
    ["titel", "string (\"Voorstel van AI\")", "De kop bij `voorstel_klaar`; een uitleg heet *Uitleg van AI*. Bij `hulp_nodig` genegeerd."],
    ["overnemenLabel", "string (\"Overnemen\")", "Tekst van de hoofdknop, bijvoorbeeld *Begrepen* bij een uitleg of *Categorie Kantoorkosten goedkeuren*."],
    ["afwijzenLabel", "string (\"Afwijzen\")", "Tekst van de tekstknop, bijvoorbeeld *Niet bruikbaar*."],
  ],
  staten: [
    staat(
      "Voorstel klaar met reden en herkomst",
      `<div class="${N}raster">${av({ reden: "AI herkent de tegenpartij uit uw eerdere boekingen.", kind: catVoorstel })}</div>`,
      "`toestand=\"voorstel_klaar\"`. Kop met toverstaf, reden in blauw, het voorstel in de gewone tekstkleur, de herkomst klein eronder en de knoppen *Overnemen* (primair), *Aanpassen* (secundair) en *Afwijzen* (tekstknop), elk minstens 44 px hoog. De logregel onderaan hoort alleen bij deze catalogus: ze toont welke functie de ouder zou krijgen. Het vlak boekt niets zelf."
    ),
    staat(
      "Hulp nodig met Sluiten",
      `<div class="${N}raster">${av({ hulp: true, reden: "De omschrijving is te kort om een categorie te kiezen.", kind: "<p>Het antwoord van AI is niet gebruikt. Er is niets gewijzigd.</p>" })}</div>`,
      "`toestand=\"hulp_nodig\"`. Vaste kop *Hulp nodig* met waarschuwingsdriehoek, aandachtskleuren (amber) in plaats van blauw, en alleen de knop *Sluiten* (`onSluiten`). Er is geen Overnemen: wat AI niet kon beslissen gaat naar de mens. Sluiten legt de uitkomst vast als *hulp nodig*."
    ),
    staat(
      "Zonder Aanpassen",
      `<div class="${N}raster">${av({ reden: "Deze categorie is eerder voor dezelfde tegenpartij gebruikt.", kind: catVoorstel, aanpassen: false })}</div>`,
      "Zonder `onAanpassen` verdwijnt de knop *Aanpassen*; *Overnemen* en *Afwijzen* blijven. Zo gebruikt HuishoudCategorieAi het vlak; AiTaakKnop ook, als het scherm geen `onAanpassen` meegeeft."
    ),
    staat(
      "Uitleg in plaats van voorstel",
      `<div class="${N}raster">${av({ titel: "Uitleg van AI", reden: "", kind: "<p>Deze boeking staat op Kantoorkosten omdat eerdere betalingen aan dezelfde leverancier daar ook zijn geboekt.</p>", overnemen: "Begrepen", afwijzen: "Niet bruikbaar", aanpassen: false })}</div>`,
      "Met `titel=\"Uitleg van AI\"`, `overnemenLabel=\"Begrepen\"` en `afwijzenLabel=\"Niet bruikbaar\"` toont hetzelfde vlak een uitleg. AiTaakKnop kiest dit voor taken die uitleggen in plaats van voorstellen; er komt niets in een veld."
    ),
    staat(
      "Lange reden",
      `<div class="${N}raster">${av({ reden: lang, kind: catVoorstel })}</div>`,
      "Een lange reden loopt door over meerdere regels binnen het vlak; het vlak groeit mee en de knoppen blijven onder de inhoud, zonder tekst buiten de kaart. Woorden breken alleen af als één woord niet in de breedte past."
    ),
    staat(
      "Eigen knopteksten (huishoudboekje)",
      `<div class="${N}raster">${av({ titel: "Voorstel van AI", reden: "", kind: `<p class="${N}vet">Kantoorkosten</p><p class="${N}klein">AI had eerder voor Papierhuis De Vries deze categorie gekozen.</p><p class="${N}klein">Zekerheid: hoog</p>`, overnemen: "Categorie Kantoorkosten goedkeuren", afwijzen: "Voorstel weggooien", aanpassen: false })}</div>`,
      "`overnemenLabel` en `afwijzenLabel` laten een scherm de knopteksten naar de taak vertalen, zoals HuishoudCategorieAi doet. Een lange hoofdknop loopt over twee regels en blijft binnen het vlak; de volgende stap (*Ja, goedkeuren*) is in dat scherm een apart bevestigingsvlak."
    ),
    staat(
      "Focus op een knop",
      `<div class="${N}raster">${av({ reden: "AI herkent de tegenpartij uit uw eerdere boekingen.", kind: catVoorstel, focus: N + "focus", log: false })}</div>`,
      "Zichtbare focusring van 2 px in de secundaire kleur op de hoofdknop; Tab loopt van *Overnemen* via *Aanpassen* naar *Afwijzen*. Alle knoppen zijn echte `button`-elementen."
    ),
    staat(
      "Smal scherm (320 px)",
      `<div class="${N}smal">${av({ reden: "AI herkent de tegenpartij uit uw eerdere boekingen.", kind: catVoorstel, log: false })}</div>`,
      "De knoppen staan in één rij met `flex-wrap`: op een smal scherm lopen ze door naar de volgende regel, elk minstens 44 px hoog, zodat niets buiten het vlak valt. Dit is het echte gedrag van de component; een volledig gestapelde indeling vanaf `sm` bestaat nu niet en staat onder de verbeterpunten."
    ),
  ],
  verbeterpunten: [
    "Voorstel: geef het vlak `role=\"region\"` met `aria-labelledby` op de kop en zet de kop in een echt kopelement of een `id`'d `p`. Nu is het vlak een `div` met een `p`; een schermlezer meldt het verschijnen alleen via de verborgen tekst in AiToverknop, en een toetsenbordgebruiker weet niet waar het vlak staat.",
    "Voorstel: neem de tweede stap van HuishoudCategorieAi (een eigen bevestigingsvlak *Categorie goedkeuren* met *Ja, goedkeuren* en *Annuleren*) en de regel *Zekerheid* op in het component, bijvoorbeeld met props `zekerheid` en `bevestiging`. Nu bouwt dat scherm die onderdelen zelf naast het vlak, met eigen klassen.",
    "Voorstel: knoppen op een telefoon (tot `sm`) gestapeld over de volle breedte met de hoofdknop bovenaan, zoals de opdracht van deze sectie vraagt; nu lopen ze met `flex-wrap` door. Meld daarbij ook de afwijzing met een bewaarde reden, zodat AI-geschiedenis weet waarom een voorstel is afgewezen.",
  ],
};

export const varianten = [
  // 1. Zekerheidsstrook
  variant(
    "Zekerheidsstrook",
    vol(`<div class="${N}root ${N}info ${X}zacht" data-av>${kop()}<p class="${N}reden">AI herkent de tegenpartij uit uw eerdere boekingen.</p><div class="${N}kind">${catVoorstel}</div><div class="${X}zek"><span class="${X}zekt">Zekerheid: hoog</span><span class="${X}segs" aria-hidden="true"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i></span></div><p class="${N}herkomst">${HERKOMST}</p>${rij()}<p class="${N}log" data-av-log data-av-log0="Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik." aria-live="polite">Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik.</p></div>`),
    "Drie zachte segmenten naast het woord *Zekerheid: hoog* vullen zich na elkaar. De betekenis staat in de tekst; de strook is aanvulling en voor een schermlezer verborgen. Voorstel voor het product: bij *midden* vullen twee segmenten, bij *laag* één en wisselt het vlak naar *Hulp nodig*; deze demo toont alleen *hoog*. Er staat geen percentage en geen bedrag: AI schat de zekerheid van een categorie, de rekenkern rekent."
  ),
  // 2. Herleiding in de brontekst
  variant(
    "Herleiding in de brontekst",
    vol(`<div class="${N}root ${N}info" data-av>${kop()}<p class="${N}reden">AI herkent de tegenpartij uit uw eerdere boekingen.</p><div class="${N}kind">${catVoorstel}</div><div class="${X}waarom"><button type="button" class="btn btn-text" data-av-toon aria-expanded="true" aria-controls="${v2id}"><span>Waarom dit voorstel?</span>${chev}</button><div id="${v2id}" class="${X}paneel"><p class="${X}bron" aria-label="Omschrijving op het bankafschrift">AFSCHRIFT: <mark style="--i:0">PAPIERHUIS</mark> DE VRIES AMSTERDAM <mark style="--i:1">KANTOORPAPIER</mark> FACT 2026-118</p><ul class="${X}regels"><li>Tegenpartij herkend uit 3 eerdere boekingen.</li><li>De woorden in de omschrijving horen bij kantoorkosten.</li></ul></div></div><p class="${N}herkomst">${HERKOMST}</p>${rij()}<p class="${N}log" data-av-log data-av-log0="Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik." aria-live="polite">Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik.</p></div>`),
    "De knop *Waarom dit voorstel?* (`aria-expanded`, `aria-controls`) toont de afschrifttekst waarop AI zich baseerde, met de gebruikte woorden onderstreept in zacht blauw. Standaard open, zodat het voorstel controleerbaar is voordat u het overneemt; één tik klapt het in. De woorden komen letterlijk uit het afschrift (letterlijkheidsregel)."
  ),
  // 3. Overnemen en ongedaan maken
  variant(
    "Overnemen met ongedaan maken",
    vol(`<div class="${N}root ${N}info ${X}stand" data-av data-av-v="ongedaan" data-stand="voorstel" data-stand0="voorstel"><div data-pane="voorstel">${kop()}<p class="${N}reden">AI herkent de tegenpartij uit uw eerdere boekingen.</p><div class="${N}kind">${catVoorstel}</div><p class="${N}herkomst">${HERKOMST}</p>${rij()}</div><div data-pane="overgenomen"><div class="${X}klaar"><span class="${X}vinkje">${vink}</span><div><p class="${N}vet" data-av-focus>Overgenomen: Kantoorkosten</p><p class="${X}sub">Controleer het voordat u verdergaat. Het voorstel staat in het veld; er is nog niets geboekt.</p><div class="${N}rij"><button type="button" class="btn btn-secondary ${N}knop" data-av-actie="ongedaan">Ongedaan maken</button></div></div></div></div><div data-pane="afgewezen"><div class="${X}klaar"><span class="${X}vinkje ${X}neutraal">${vink}</span><div><p class="${N}vet" data-av-focus>Voorstel afgewezen</p><p class="${X}sub">Er is niets gewijzigd.</p><div class="${N}rij"><button type="button" class="btn btn-secondary ${N}knop" data-av-actie="ongedaan">Voorstel terughalen</button></div></div></div></div></div>`),
    "Na *Overnemen* of *Afwijzen* wordt het vlak rustig een korte bevestiging (groen respectievelijk neutraal) met de knop *Ongedaan maken*; de focus gaat naar de bevestiging, zodat een toetsenbordgebruiker niet kwijtraakt. De bevestiging noemt dat er nog niets is geboekt. Het is de menselijke handeling die het voorstel overneemt, nooit AI zelf."
  ),
  // 4. Verschil: nu en voorstel
  variant(
    "Verschil: nu en voorstel",
    vol(`<div class="${N}root ${N}info" data-av>${kop()}<p class="${N}reden">AI wijzigt twee velden van deze boeking.</p><div class="${X}verschil" role="group" aria-label="Wat verandert er"><div class="${X}veld"><span class="${X}vnaam">Categorie</span><del>Overig</del><ins><span class="sr-only">wordt </span>Kantoorkosten</ins></div><div class="${X}veld"><span class="${X}vnaam">Omschrijving</span><del>Papier</del><ins><span class="sr-only">wordt </span>Kantoorpapier</ins></div></div><p class="${X}telling">2 velden veranderen. Alleen deze velden; het bedrag blijft zoals het is.</p><p class="${N}herkomst">${HERKOMST}</p>${rij()}<p class="${N}log" data-av-log data-av-log0="Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik." aria-live="polite">Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik.</p></div>`),
    "Per veld staat de huidige waarde doorgestreept (`del`) naast de voorgestelde (`ins`) met een pijltje dat zacht binnenschuift. De mens ziet in één oogopslag wat er verandert voordat hij overneemt. Op een smal scherm komen de twee waarden onder elkaar. Het bedrag staat er bewust niet in: AI stelt het niet voor."
  ),
  // 5. Onderlade op een telefoon
  variant(
    "Onderlade op een telefoon",
    `<div class="${X}toestel" data-av><div class="${X}pagina" aria-hidden="true"><b>Bankmutatie</b><span class="${X}skel" style="width:70%"></span><span class="${X}skel" style="width:90%"></span><span class="${X}skel" style="width:55%"></span><span class="${X}skel" style="width:80%"></span></div><div class="${X}lade" data-av-v="lade" data-stand="open" data-stand0="open"><button type="button" class="${X}greep" data-av-lade aria-expanded="true" aria-controls="${v5id}"><span>Voorstel van AI</span></button><div class="${X}inhoud" id="${v5id}"><div class="${N}root ${N}info" data-av><p class="${N}reden">AI herkent de tegenpartij uit uw eerdere boekingen.</p><div class="${N}kind">${catVoorstel}</div><p class="${N}herkomst">${HERKOMST}</p>${rij()}<p class="${N}log" data-av-log data-av-log0="Nog geen knop gebruikt." aria-live="polite">Nog geen knop gebruikt.</p></div></div></div></div>`,
    "De telefoonvorm: het voorstel komt als onderlade met een greepknop (`aria-expanded`, `aria-controls`) en volledig brede knoppen onder elkaar, de hoofdknop bovenaan. Een tik op de greep schuift de lade naar een smalle rand en terug; de pagina erachter blijft zichtbaar. Alleen `transform` beweegt. Voor een mobiele app die niets boekt: de knoppen geven alleen een voorstel door."
  ),
  // 6. Inline aanpassen
  variant(
    "Inline aanpassen",
    vol(`<div class="${N}root ${N}info ${X}bewerken" data-av data-av-v="bewerken" data-stand="voorstel" data-stand0="voorstel">${kop()}<p class="${N}reden">AI herkent de tegenpartij uit uw eerdere boekingen.</p><div class="${X}toon"><div class="${N}kind"><p class="${N}vet">Categorie: <span class="${X}waarde" data-av-waarde data-av0="Kantoorkosten">Kantoorkosten</span></p><p>Tegenpartij: Papierhuis De Vries</p></div><p class="${N}herkomst">${HERKOMST}</p>${rij(X + "acties").replace(`data-av-actie="aanpassen"`, `data-av-actie="aanpassen" aria-controls="${X}form-6"`)}<p class="${N}log" data-av-log data-av-log0="Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik." aria-live="polite">Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik.</p></div><form class="${X}bewerk ${X}form" id="${X}form-6" data-av-form><label for="${X}sel-6">Categorie</label><select id="${X}sel-6" name="categorie"><option>Kantoorkosten</option><option>Representatiekosten</option><option>Abonnementen</option><option>Overige kosten</option></select><div class="${N}rij"><button type="submit" class="btn btn-primary ${N}knop">Opslaan</button><button type="button" class="btn btn-secondary ${N}knop" data-av-actie="annuleer">Annuleren</button></div></form></div>`),
    "*Aanpassen* verandert het voorstel ter plekke in een keuzelijst (`label` met `for`) met *Opslaan* en *Annuleren*; de focus volgt de handeling. Na *Opslaan* staat de gekozen categorie met een zachte markering in het voorstel en gaat *Overnemen* met de gekozen waarde door. De mens past aan, AI beslist niet."
  ),
  // 7. Alternatieven
  variant(
    "Alternatieven naast het voorstel",
    vol(`<div class="${N}root ${N}info" data-av data-av-v="alternatief">${kop()}<p class="${N}reden">AI ziet drie mogelijke categorieën; de eerste past het best.</p><fieldset class="${X}alt"><legend>Kies wat u wilt overnemen</legend><label class="${X}optie"><input type="radio" name="${v7a}" value="1" checked data-av-naam="Kantoorkosten" data-av-uitleg="Dezelfde tegenpartij is eerder op Kantoorkosten geboekt."><span>Kantoorkosten <span class="badge badge-info">Voorstel</span></span></label><label class="${X}optie"><input type="radio" name="${v7a}" value="2" data-av-naam="Representatiekosten" data-av-uitleg="De tegenpartij verkoopt ook aan zakelijke relaties; dan kan het een relatiegeschenk zijn."><span>Representatiekosten <span class="badge badge-neutraal">Alternatief</span></span></label><label class="${X}optie"><input type="radio" name="${v7a}" value="3" data-av-naam="Abonnementen" data-av-uitleg="Het afschrift noemt een tijdschrift; dan hoort het bij Abonnementen."><span>Abonnementen <span class="badge badge-neutraal">Alternatief</span></span></label></fieldset><p class="${X}uitleg" data-av-uitleg aria-live="polite">Dezelfde tegenpartij is eerder op Kantoorkosten geboekt.</p><p class="${N}herkomst">${HERKOMST}</p><div class="${N}rij"><button type="button" class="btn btn-primary ${N}knop" data-av-actie="overnemen"><span data-av-ovn>Kantoorkosten overnemen</span></button><button type="button" class="btn btn-text ${N}knop ${N}tekstknop" data-av-actie="afwijzen">Afwijzen</button></div><p class="${N}log" data-av-log data-av-log0="Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik." aria-live="polite">Nog geen knop gebruikt; de ouder krijgt pas een aanroep na een klik.</p></div>`),
    "AI toont naast het voorstel twee alternatieven als echte keuzerondjes in een `fieldset` met `legend`; pijltjestoetsen werken zoals bij elke groep. De gekozen optie schuift een klein stukje op, krijgt een blauwe rand en de knop zegt wat u overneemt. De uitleg eronder wisselt mee. De mens kiest; AI doet alleen de voorzet."
  ),
  // 8. Hulp nodig: kies zelf
  variant(
    "Hulp nodig: twijfel zichtbaar",
    vol(`<div class="${N}root ${N}hulp ${X}gekozen" data-av data-av-v="twijfel" data-stand="twijfel" data-stand0="twijfel"><div data-pane="twijfel">${kop(true)}<p class="${N}reden">AI twijfelt tussen twee categorieën en kiest er geen.</p><div class="${X}twijfel"><div class="${X}keus"><strong>Kantoorkosten</strong><span class="${X}maat" style="--p:.52" aria-hidden="true"></span><button type="button" class="btn btn-secondary ${N}knop" data-av-actie="kies" data-av-keus="Kantoorkosten">Zelf kiezen: Kantoorkosten</button></div><div class="${X}keus"><strong>Representatiekosten</strong><span class="${X}maat" style="--p:.48" aria-hidden="true"></span><button type="button" class="btn btn-secondary ${N}knop" data-av-actie="kies" data-av-keus="Representatiekosten">Zelf kiezen: Representatiekosten</button></div></div><p class="${X}gelijk">De twee liggen dicht bij elkaar; daarom beslist u.</p><p class="${N}herkomst">${HERKOMST}</p><div class="${N}rij"><button type="button" class="btn btn-secondary ${N}knop" data-av-actie="sluiten">Sluiten</button></div><p class="${N}log" data-av-log data-av-log0="Nog geen knop gebruikt." aria-live="polite">Nog geen knop gebruikt.</p></div><div data-pane="gekozen"><div class="${X}klaar"><span class="${X}vinkje">${vink}</span><div><p class="${N}vet" data-av-focus>U koos zelf: <span data-av-gekozen>Kantoorkosten</span></p><p class="${X}sub">AI heeft niets overgenomen en niets geboekt.</p><div class="${N}rij"><button type="button" class="btn btn-secondary ${N}knop" data-av-actie="wijzig">Keuze wijzigen</button></div></div></div></div></div>`),
    "De toestand *Hulp nodig* maakt de twijfel zichtbaar: twee categorieën met een zachte maat die bijna even lang is, zonder percentage, en geen voorstel. Elke knop is een keuze van de mens; daarna staat er dat AI niets heeft overgenomen. *Sluiten* blijft beschikbaar. De rekenkern en de mens beslissen, AI niet."
  ),
];
