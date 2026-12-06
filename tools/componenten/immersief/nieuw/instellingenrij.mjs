// Kandidaat-component Instellingenrij (label, uitleg en bediening met bewaard-terugkoppeling): zeven toestanden en acht
// immersieve varianten. Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1). Beweging gebruikt alleen
// transform, opacity of een stroke-dashoffset; de rij is een container (`@container`), zodat zij van 320 px tot
// desktop vanzelf van opbouw wisselt.
import { variant, staat } from "../runtime.mjs";

const n = "nw-instellingenrij";
const x = "im-x-instellingenrij";

const VINK = `<svg class="${n}-vink" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>`;
const KNOPVINK = `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>`;
const SLOT = `<svg class="${n}-slot" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
const PIJL = `<svg class="${n}-pijl" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>`;
const VONK = `<svg class="${n}-vonk" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></svg>`;

/**
 * Eén instellingenrij. soort: schakel | keuze | knop. `stand` is de weergavestand: rust, bezig, bewaard of fout.
 * `aan` is de bewaarde waarde; bij `bezig` en `fout` is `gewenst` de waarde die men probeerde te bewaren.
 */
const rij = (o) => {
  const { id, label, uitleg, soort = "schakel", aan = false, stand = "rust", uit = false, reden = "", faal = false, klasse = "", opties = [], knop = "", ok = "", gewenst, kop = "", standHtml, foutTekst = "", meer = "", kind = false, hoofd = false } = o;
  const uitgeschakeld = uit;
  const db0 = `${id}-u`;
  const db1 = reden ? `${id}-u ${id}-r` : db0;
  const redenZichtbaar = reden && uitgeschakeld;
  const beschrijving = redenZichtbaar ? db1 : db0;
  const toon = soort === "schakel" && stand === "bezig" ? (gewenst ?? !aan) : aan;
  const extra = `${uitgeschakeld ? ' aria-disabled="true"' : ""}${stand === "bezig" ? ' aria-busy="true"' : ""}${kind ? ` data-ir-db0="${db0}" data-ir-db1="${db1}"` : ""}`;
  const stHtml = standHtml ?? `<span class="${n}-stand" data-ir-tekst>${toon ? "Aan" : "Uit"}</span>`;
  let bed = "";
  if (soort === "schakel")
    bed = `<button type="button" role="switch" class="${n}-sw" id="${id}" aria-checked="${toon}" aria-labelledby="${id}-l" aria-describedby="${beschrijving}" data-ir-bed${extra}>${stHtml}<span class="${n}-spoor" aria-hidden="true"><span class="${n}-knop">${KNOPVINK}</span></span></button>`;
  else if (soort === "keuze")
    bed = `<select class="input ${n}-sel" id="${id}" aria-labelledby="${id}-l" aria-describedby="${beschrijving}" data-ir-bed${extra}>${opties.map(([w, t, s]) => `<option value="${w}"${s ? " selected" : ""}>${t}</option>`).join("")}</select>`;
  else bed = `<button type="button" class="btn btn-secondary ${n}-actie" id="${id}" aria-describedby="${beschrijving}" data-ir-bed data-ir-knop${extra}>${knop}</button>`;
  const kopHtml = kop ? `<div class="${n}-kop"><p class="${n}-label" id="${id}-l">${label}</p>${kop}</div>` : `<p class="${n}-label" id="${id}-l">${label}</p>`;
  const stTekst = stand === "bezig" ? "Bewaren…" : stand === "bewaard" ? ok || "Bewaard" : "";
  const gew = gewenst === undefined ? "" : ` data-ir-gewenst="${gewenst ? "aan" : "uit"}"`;
  return `<div class="${n} ${klasse}" data-ir data-stand="${stand}" data-vast="${aan ? "aan" : "uit"}"${gew}${faal ? " data-ir-faal" : ""}${ok ? ` data-ir-ok="${ok}"` : ""}${kind ? " data-ir-kind" : ""}${hoofd ? " data-ir-hoofd" : ""}>
<div class="${n}-in"><div class="${n}-tekst">${kopHtml}<p class="${n}-uitleg" id="${id}-u">${uitleg}</p>${reden ? `<p class="${n}-reden" id="${id}-r" data-ir-reden${redenZichtbaar ? "" : " hidden"}>${SLOT}<span>${reden}</span></p>` : ""}${meer}</div>
<div class="${n}-bed"><span class="${n}-status" id="${id}-s" role="status" data-ir-status><span class="${n}-ring" aria-hidden="true"></span>${VINK}<span data-ir-st>${stTekst}</span></span>${bed}</div>
<div class="${n}-fout" role="alert" data-ir-fout${stand === "fout" ? "" : " hidden"}><p data-ir-fouttekst><b>Niet bewaard.</b> <span data-ir-fouttekst-t>${foutTekst}</span></p><button type="button" class="btn btn-secondary" data-ir-opnieuw>Opnieuw proberen</button></div></div></div>`;
};

const lijst = (inhoud, klasse = "") => `<div class="${n}-lijst ${klasse}">${inhoud}</div>`;
const kader = (inhoud, klasse = "", attr = "") => `<div class="${n}-lijst ${x}-kader ${klasse}"${attr}>${inhoud}</div>`;

const BANKMAP = { label: "Bankmap bewaken", uitleg: "Nieuwe afschriften in je downloadmap worden zelf ingelezen en klaargezet als concept." };
const TELLING = { label: "Anonieme telling", uitleg: "Deel alleen aantallen van gebruikte functies, nooit boekhoudinhoud." };
const GEHEUGEN = { label: "AI-geheugen", uitleg: "Laat de assistent voorkeuren onthouden. Hij stelt alleen voor en boekt nooit zelf." };
const ANIMATIES = { label: "Animaties en effecten", uitleg: "Beweging in de app. Staat vanzelf uit als je systeem minder beweging vraagt." };
const GRENS = [["1", "1 minuut"], ["5", "5 minuten"], ["15", "15 minuten", true], ["30", "30 minuten"], ["60", "60 minuten"]];
const VERGRENDEL = { label: "Venster vergrendelen na", uitleg: "Zonder activiteit vraagt de app opnieuw om je code.", soort: "keuze", opties: GRENS };

export const css = `
.${n}-lijst { flex: 1 1 100%; min-width: 0; max-width: 100%; text-align: left; }
.${n}-lijst [hidden] { display: none !important; }
.${n} { container-type: inline-size; min-width: 0; }
.${n} + .${n} { border-top: 1px solid var(--outline-variant); }
.${n}-in { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px 16px; align-items: center; padding: 10px 0; }
.${n}-tekst { min-width: 0; }
.${n}-kop { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; }
.${n}-label { margin: 0; font-weight: 600; overflow-wrap: anywhere; }
.${n}-uitleg { margin: 2px 0 0; color: var(--on-surface-variant); font-size: .85rem; overflow-wrap: anywhere; }
.${n}-reden { display: flex; align-items: flex-start; gap: 6px; margin: 6px 0 0; color: var(--aandacht-tekst); font-size: .82rem; overflow-wrap: anywhere; }
.${n}-slot, .${n}-pijl, .${n}-vonk { flex: none; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${n}-slot { margin-top: 2px; }
.${n}-bed { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 4px 10px; min-width: 0; }
.${n}-status { display: inline-flex; align-items: center; justify-content: flex-end; gap: 6px; min-width: 6.4rem; font-size: .8rem; color: var(--on-surface-variant); }
.${n}[data-stand="bewaard"] .${n}-status { color: var(--succes-tekst); }
.${n}-ring { display: none; flex: none; width: 14px; height: 14px; border: 2px solid var(--outline-variant); border-top-color: var(--primary); border-radius: 50%; }
.${n}[data-stand="bezig"] .${n}-ring { display: inline-block; animation: ${n}-draai .8s linear infinite; }
.${n}-vink { display: none; flex: none; width: 16px; height: 16px; fill: none; stroke: var(--succes-tekst); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.${n}[data-stand="bewaard"] .${n}-vink { display: inline-block; }
.${n}-sw { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; min-width: 44px; padding: 0 4px; border: 0; border-radius: 999px; background: transparent; color: var(--on-surface); font: inherit; cursor: pointer; transition: opacity .25s; }
.${n}-stand { min-width: 2rem; text-align: right; font-size: .85rem; }
.${n}-spoor { position: relative; flex: none; width: 44px; height: 24px; border: 1px solid var(--outline); border-radius: 999px; background: var(--surface-low); transition: background-color .18s, border-color .18s; }
.${n}-knop { position: absolute; left: 2px; top: 2px; width: 18px; height: 18px; border-radius: 50%; background: var(--on-surface-variant); transition: transform .18s cubic-bezier(.2, .8, .2, 1), background-color .18s; }
.${n}-knop svg { display: none; }
.${n}-sw[aria-checked="true"] .${n}-spoor { background: var(--primary); border-color: var(--primary); }
.${n}-sw[aria-checked="true"] .${n}-knop { transform: translateX(20px); background: var(--on-primary); }
.${n}-sw[aria-disabled="true"], .${n}-actie[aria-disabled="true"] { opacity: .55; cursor: not-allowed; }
.${n}-sel { width: auto; min-width: 9rem; max-width: 100%; }
.${n}-fout { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 8px 12px; border: 1px solid var(--kritiek-rand); border-radius: 8px; background: var(--kritiek-vlak); color: var(--kritiek-tekst); font-size: .88rem; }
.${n}-fout p { flex: 1 1 12rem; margin: 0; overflow-wrap: anywhere; }
@container (max-width: 24rem) {
  .${n}-in { grid-template-columns: minmax(0, 1fr); }
  .${n}-bed { justify-content: space-between; }
}
.${n}-smal { max-width: 19rem; }
.states > .state:has(.${n}-breed), .im-grid > .im-state:has(.${n}-breed) { grid-column: 1 / -1; }
.${x}-kader { padding: 2px 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
@keyframes ${n}-draai { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .${n}-lijst *, .${n}-lijst *::before, .${n}-lijst *::after { animation: none !important; transition: none !important; }
  .${n}-lijst .${n}-vink path, .${n}-lijst .${n}-sw[aria-checked="true"] .${n}-knop svg path { stroke-dashoffset: 0 !important; }
}

/* 1. Vinkje op de plek van de handeling */
.${x}-vink [data-stand="bewaard"] .${n}-status { animation: ${x}-in .22s cubic-bezier(.2, .8, .2, 1) both; }
.${x}-vink [data-stand="bewaard"] .${n}-vink path { stroke-dasharray: 22; stroke-dashoffset: 22; animation: ${x}-teken .26s .06s ease-out forwards; }
@keyframes ${x}-in { from { opacity: 0; transform: translateX(6px); } to { opacity: 1; transform: none; } }
@keyframes ${x}-teken { to { stroke-dashoffset: 0; } }

/* 2. Knop die het vinkje tekent */
.${x}-glij .${n}-knop svg { display: block; width: 12px; height: 12px; margin: 3px; fill: none; stroke: var(--primary); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.${x}-glij .${n}-knop svg path { stroke-dasharray: 16; stroke-dashoffset: 16; transition: stroke-dashoffset .18s ease-out; }
.${x}-glij .${n}-sw[aria-checked="true"] .${n}-knop svg path { stroke-dashoffset: 0; transition-delay: .06s; }
.${x}-glij .${n}-spoor { transition: background-color .18s, border-color .18s, transform .12s; }
.${x}-glij .${n}-sw:active .${n}-spoor { transform: scale(.96); }

/* 3. Ring in de schakelaar */
.${x}-ring .${n}-knop::after { content: ""; position: absolute; inset: 3px; box-sizing: border-box; border: 2px solid var(--outline-variant); border-top-color: var(--primary); border-radius: 50%; opacity: 0; transition: opacity .15s; }
.${x}-ring [data-stand="bezig"] .${n}-knop::after { opacity: 1; animation: ${n}-draai .8s linear infinite; }
.${x}-ring [data-ir]:has(.${n}-sw) .${n}-ring { display: none !important; }

/* 4. Terugglijden bij een fout */
.${x}-terug .${n}-knop { transition-duration: .28s; }
.${x}-terug .${n}-in::before { content: ""; position: absolute; left: -14px; top: 10px; bottom: 10px; width: 3px; border-radius: 2px; background: var(--kritiek-tekst); opacity: 0; transition: opacity .25s; }
.${x}-terug [data-stand="fout"] .${n}-in::before { opacity: 1; }
.${x}-terug [data-stand="fout"] .${n}-fout { animation: ${x}-val .22s cubic-bezier(.2, .8, .2, 1) both; }
.${x}-terug [data-stand="bewaard"] .${n}-vink path { stroke-dasharray: 22; stroke-dashoffset: 22; animation: ${x}-teken .26s .06s ease-out forwards; }
@keyframes ${x}-val { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }

/* 5. Stand die overvloeit */
.${x}-vloei .${x}-stand { display: inline-grid; min-width: 4.2rem; text-align: right; font-size: .85rem; }
.${x}-vloei .${x}-stand > span { grid-area: 1 / 1; transition: opacity .18s, transform .18s; }
.${x}-vloei .${n}-sw[aria-checked="true"] .${x}-uit { opacity: 0; transform: translateY(-5px); }
.${x}-vloei .${n}-sw[aria-checked="false"] .${x}-aan { opacity: 0; transform: translateY(5px); }
.${x}-vloei .${x}-chip { display: inline-grid; padding: 1px 8px; border: 1px solid var(--outline-variant); border-radius: 6px; background: var(--surface-low); color: var(--on-surface-variant); font-size: .72rem; font-weight: 600; transition: background-color .25s, border-color .25s, color .25s; }
.${x}-vloei .${x}-chip > span { grid-area: 1 / 1; text-align: center; transition: opacity .2s; }
.${x}-vloei [data-vast="aan"] .${x}-chip { background: var(--succes-vlak); border-color: var(--succes-rand); color: var(--succes-tekst); }
.${x}-vloei [data-vast="aan"] .${x}-chip-uit, .${x}-vloei [data-vast="uit"] .${x}-chip-aan { opacity: 0; }

/* 6. Uitleg die uitklapt */
.${x}-meer-knop { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; margin: 0 0 0 -8px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: var(--primary); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; }
.${x}-meer-knop .${n}-pijl { transition: transform .22s cubic-bezier(.2, .8, .2, 1); }
.${x}-meer-knop[aria-expanded="true"] .${n}-pijl { transform: rotate(180deg); }
.${x}-meer { display: grid; grid-template-rows: 0fr; opacity: 0; visibility: hidden; transition: grid-template-rows .26s cubic-bezier(.2, .8, .2, 1), opacity .22s, visibility 0s .26s; }
.${x}-meer[data-open="1"] { grid-template-rows: 1fr; opacity: 1; visibility: visible; transition-delay: 0s; }
.${x}-meer > div { min-height: 0; overflow: hidden; }
.${x}-meer p { margin: 0 0 8px; padding: 8px 10px; border-left: 3px solid var(--secondary); border-radius: 0 6px 6px 0; background: var(--surface-low); font-size: .84rem; overflow-wrap: anywhere; }

/* 7. Hoofdschakelaar met afhankelijke rijen */
.${x}-groep { position: relative; overflow: hidden; }
.${x}-groep::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0; transform: translateX(-100%); background: linear-gradient(100deg, transparent 30%, color-mix(in srgb, var(--primary) 12%, transparent) 50%, transparent 70%); }
.${x}-groep[data-hoofd="aan"]::after { animation: ${x}-veeg .8s cubic-bezier(.2, .8, .2, 1) both; }
.${x}-groep [data-ir-kind] { padding-left: 14px; border-left: 2px solid var(--outline-variant); margin-left: 4px; transition: border-color .25s; }
.${x}-groep[data-hoofd="aan"] [data-ir-kind] { border-left-color: var(--primary); }
@keyframes ${x}-veeg { 0% { opacity: 0; transform: translateX(-100%); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateX(100%); } }

/* 8. AI-voorstel voor een instelling */
.${x}-voorstel { position: relative; margin: 8px 0; font-size: .85rem; padding: 10px 12px; border: 1px dashed #7c3aed; border-radius: 8px; background: var(--surface-lowest); animation: ${x}-in .25s cubic-bezier(.2, .8, .2, 1) both; }
.${x}-voorstel-kop { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin: 0 0 4px; font-size: .8rem; font-weight: 700; color: #6d28d9; }
.${x}-voorstel-kop .${n}-vonk { color: #7c3aed; }
.${x}-voorstel p { margin: 0; overflow-wrap: anywhere; }
.${x}-voorstel-knoppen { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.${x}-voorstel-status:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
.${x}-voorstel-status { min-height: 1.2em; margin-top: 4px !important; font-size: .82rem; color: var(--on-surface-variant); }
`;

export const js = `(() => {
  const isSw = (b) => b.getAttribute("role") === "switch";
  const lees = (b) => (isSw(b) ? b.getAttribute("aria-checked") === "true" : b.matches("select") ? b.value : true);
  const tekstVan = (b, w) => (isSw(b) ? (w ? "Aan" : "Uit") : b.matches("select") ? (Array.from(b.options).find((o) => o.value === w) || {}).text : "");
  const zet = (b, w) => {
    if (isSw(b)) {
      b.setAttribute("aria-checked", String(w));
      const t = b.querySelector("[data-ir-tekst]");
      if (t) t.textContent = w ? "Aan" : "Uit";
    } else if (b.matches("select")) b.value = w;
  };
  const klaar = (r) => {
    if (r._vast !== undefined) return r;
    const b = bedVan(r);
    if (!b) return r;
    r._vast = isSw(b) ? r.dataset.vast === "aan" : lees(b);
    const g = r.getAttribute("data-ir-gewenst") || (r.dataset.stand === "bezig" ? (r._vast ? "uit" : "aan") : null);
    if (g) r._gewenst = g === "aan";
    return r;
  };
  const rijVan = (el) => {
    const r = el.closest("[data-ir]");
    return r ? klaar(r) : null;
  };
  const bedVan = (r) => r.querySelector("[data-ir-bed]");
  const stand = (r, s) => {
    r.dataset.stand = s;
    const b = bedVan(r);
    if (s === "bezig") b.setAttribute("aria-busy", "true");
    else b.removeAttribute("aria-busy");
    const st = r.querySelector("[data-ir-st]");
    if (st) st.textContent = s === "bezig" ? "Bewaren\\u2026" : s === "bewaard" ? r.getAttribute("data-ir-ok") || "Bewaard" : "";
    const f = r.querySelector("[data-ir-fout]");
    if (f) f.hidden = s !== "fout";
  };
  const afh = (g, aan) => {
    g.dataset.hoofd = aan ? "aan" : "uit";
    g.querySelectorAll("[data-ir-kind]").forEach((k) => {
      const b = bedVan(k);
      if (aan) b.removeAttribute("aria-disabled");
      else b.setAttribute("aria-disabled", "true");
      const re = k.querySelector("[data-ir-reden]");
      if (re) re.hidden = aan;
      b.setAttribute("aria-describedby", aan ? b.dataset.irDb0 : b.dataset.irDb1);
    });
  };
  const vast = (r, w) => {
    const b = bedVan(r);
    r._vast = w;
    if (isSw(b)) r.dataset.vast = w ? "aan" : "uit";
    const g = r.closest("[data-ir-groep]");
    if (g && r.hasAttribute("data-ir-hoofd")) afh(g, w);
  };
  const bewaar = (r, gew) => {
    const b = bedVan(r);
    clearTimeout(r._t);
    r._gewenst = gew;
    zet(b, gew);
    stand(r, "bezig");
    r._t = setTimeout(() => {
      if (!r.isConnected) return;
      if (r.hasAttribute("data-ir-faal")) {
        r.removeAttribute("data-ir-faal");
        zet(b, r._vast);
        const t = r.querySelector("[data-ir-fouttekst-t]");
        if (t) t.textContent = isSw(b) ? "De instelling staat weer op " + tekstVan(b, r._vast) + ". Controleer je verbinding en probeer het opnieuw." : b.matches("select") ? "De keuze staat weer op " + tekstVan(b, r._vast) + "." : "Probeer het opnieuw.";
        stand(r, "fout");
      } else {
        vast(r, gew);
        stand(r, "bewaard");
        r._t = setTimeout(() => { if (r.isConnected && r.dataset.stand === "bewaard") stand(r, "rust"); }, 3200);
      }
    }, 800);
  };
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (!t.closest("[data-ir], [data-ir-meer], [data-ir-voorstel]")) return;
    const opn = t.closest("[data-ir-opnieuw]");
    if (opn) {
      const r = rijVan(opn);
      if (!r) return;
      const b = bedVan(r);
      if (r.dataset.stand === "fout") {
        b.focus({ preventScroll: true });
        bewaar(r, r._gewenst !== undefined ? r._gewenst : isSw(b) ? !r._vast : lees(b));
      }
      return;
    }
    const meer = t.closest("[data-ir-meer]");
    if (meer) {
      const open = meer.getAttribute("aria-expanded") !== "true";
      meer.setAttribute("aria-expanded", String(open));
      const g = document.getElementById(meer.getAttribute("aria-controls"));
      if (g) g.dataset.open = open ? "1" : "0";
      return;
    }
    const vs = t.closest("[data-ir-voorstel]");
    if (vs && t.closest("button")) {
      const knop = t.closest("button");
      const st = vs.querySelector("[data-ir-vstatus]");
      let tekst = "Voorstel genegeerd. Er is niets gewijzigd.";
      if (knop.hasAttribute("data-ir-pas")) {
        const d = document.getElementById(knop.dataset.irDoel);
        if (d && d.getAttribute("aria-checked") !== "true") {
          d.click();
          d.focus({ preventScroll: true });
          tekst = "Toegepast door jou. Je ziet hieronder dat het wordt bewaard.";
        } else tekst = "Deze instelling stond al aan.";
      }
      vs.querySelectorAll(".${x}-voorstel-knoppen button").forEach((k) => (k.hidden = true));
      if (st) {
        st.textContent = tekst;
        if (!knop.hasAttribute("data-ir-pas")) st.focus({ preventScroll: true });
      }
      return;
    }
    const b = t.closest("[data-ir-bed]");
    if (!b || b.matches("select")) return;
    const r = rijVan(b);
    if (!r || b.getAttribute("aria-disabled") === "true" || r.dataset.stand === "bezig") return;
    bewaar(r, isSw(b) ? !lees(b) : true);
  });
  document.addEventListener("change", (e) => {
    const b = e.target;
    if (!(b instanceof Element) || !b.matches("select[data-ir-bed]")) return;
    const r = rijVan(b);
    if (!r) return;
    if (r.dataset.stand === "bezig") zet(b, r._gewenst);
    else bewaar(r, b.value);
  });
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target;
    if (!(f instanceof Element)) return;
    f.querySelectorAll("[data-ir-voorstel]").forEach((v) => {
      v.querySelectorAll("button").forEach((k) => (k.hidden = false));
      const st = v.querySelector("[data-ir-vstatus]");
      if (st) st.textContent = "";
    });
  }, true);
})();`;

export const sectie = {
  titel: "Instellingenrij (label, uitleg en bediening)",
  doel: "Eén regel op een instellingenscherm: label, korte uitleg en rechts de bediening (schakelaar, keuzelijst of knop), met terugkoppeling over het bewaren (bezig, bewaard, mislukt en teruggezet). Nog geen component in packages/ui; nu bouwen 8 bestanden elk een eigen hulpfunctie Schakelaar met vergelijkbare markup voor label, uitleg en schakelaar met onderlinge verschillen (met of zonder uitleg, bezig-stand, bevestiging bij uitzetten) (eigen telling 25-11: AiGeheugenPagina.tsx, GeplandeAiTakenPagina.tsx met AchtergrondSchakelaar, AnimatiesKaart.tsx, BankmapKaart.tsx, PrivacyTellingen.tsx, PraktijkControlePagina.tsx, AnoniemeTellingKaart.tsx en dossier/DossierActies.tsx). Gangbaar elders als Action panels (Tailwind Plus) en Lists (Material).",
  props: [
    ["id", "string", "Voorvoegsel voor de koppelingen: `{id}-l` (label), `{id}-u` (uitleg), `{id}-r` (reden) en `{id}-s` (bewaarstatus). De uitleg is de `aria-describedby` van de bediening."],
    ["label", "string", "Naam van de instelling; ook de toegankelijke naam van de bediening (`aria-labelledby`)."],
    ["uitleg", "string", "Korte uitleg in gewone taal, onder het label."],
    ["soort", "'schakelaar' | 'keuze' | 'knop'", "Welke bediening rechts staat. Standaard schakelaar (`role=switch`, met de stand ook als tekst Aan of Uit)."],
    ["waarde", "boolean | string", "De bewaarde waarde. Bij een mislukte opslag keert de rij hiernaar terug."],
    ["opties", "{ waarde; tekst }[]", "Alleen bij `soort='keuze'`."],
    ["onWijzig", "(nieuw) => Promise<void>", "Slaat op. Zolang de belofte loopt toont de rij Bewaren; pas bij een gelukte belofte volgt Bewaard. Een afwijzing zet de waarde terug."],
    ["uitgeschakeld", "boolean", "Maakt de bediening niet bruikbaar met `aria-disabled` (blijft focusbaar, zodat de reden voorleesbaar is)."],
    ["reden", "string", "Verplicht bij `uitgeschakeld`: zegt waarom het niet kan en bij wie het wel kan."],
    ["foutTekst", "(fout) => string", "Nederlandse melding bij een mislukte opslag; noemt de teruggezette waarde en biedt Opnieuw proberen."],
    ["bewaardTekst", "string", "Tekst bij een gelukte opslag; standaard Bewaard. Verdwijnt na enkele seconden."],
  ],
  staten: [
    staat("Aan", lijst(rij({ id: `${n}-s1`, ...BANKMAP, aan: true })), "Label, uitleg en rechts de stand als tekst en schakelaar. Klik: de rij toont Bewaren en pas daarna Bewaard (de demo slaagt na 0,8 seconde)."),
    staat("Uit", lijst(rij({ id: `${n}-s2`, ...TELLING })), "De stand blijft ook zonder kleur leesbaar door het woord Uit."),
    staat("Uitgeschakeld met reden", lijst(rij({ id: `${n}-s3`, label: "Cloudsync", uitleg: "Houdt je administratie op meerdere apparaten gelijk.", uit: true, reden: "Alleen de eigenaar van de werkomgeving mag dit wijzigen." })), "`aria-disabled` in plaats van `disabled`: de bediening blijft bereikbaar en leest de reden voor via `aria-describedby`."),
    staat("Bezig met bewaren", lijst(rij({ id: `${n}-s4`, ...GEHEUGEN, aan: false, gewenst: true, stand: "bezig" })), "De schakelaar toont de gewenste stand, maar de rij meldt alleen Bewaren (`aria-busy`). Er staat geen bevestiging voordat de opslag slaagde. Hier blijft de rij bezig ter illustratie."),
    staat("Fout bij bewaren, waarde teruggezet", lijst(rij({ id: `${n}-s5`, label: "Achtergrond laten doorlopen", uitleg: "Geplande taken lopen ook als het venster dicht is (alleen in de desktop-app).", aan: false, gewenst: true, stand: "fout", foutTekst: "De instelling staat weer op Uit. Controleer je verbinding en probeer het opnieuw." })), "De waarde springt terug naar wat bewaard is, de melding (`role=alert`) zegt dat het niet is gelukt en Opnieuw proberen herhaalt de poging."),
    staat("Keuzelijst en knop", lijst(rij({ id: `${n}-s6a`, ...ANIMATIES, aan: true }) + rij({ id: `${n}-s6b`, ...VERGRENDEL }) + rij({ id: `${n}-s6c`, label: "Back-up maken", uitleg: "Volledige export naar een map op deze computer.", soort: "knop", knop: "Back-up maken", ok: "Back-up gemaakt" }), `${n}-breed`), "Dezelfde rij met andere bedieningen; op breed scherm staat de bediening rechts uitgelijnd, de bewaarstatus ernaast zonder dat de rij verspringt."),
    staat("Smal scherm (320 px)", lijst(rij({ id: `${n}-s7a`, ...BANKMAP, aan: true }) + rij({ id: `${n}-s7b`, ...VERGRENDEL }), `${n}-smal`), "Is de rij smaller dan 24 rem (`@container`), dan staan label en uitleg boven en de bediening eronder, met de status links en de bediening rechts. Aanraakdoelen zijn 44 px hoog."),
  ],
  verbeterpunten: [
    "Voorstel: één component vervangt de 8 lokale hulpfuncties Schakelaar; elk bestand bouwt nu zelf label, uitleg, `role=switch` en `aria-describedby`, en geen enkele toont een bevestiging dat het bewaren lukte; de weergave van een fout verschilt per bestand. Voorstel: een prop voor bevestiging bij uitzetten, zoals DossierActies die nu heeft.",
    "Voorstel: de bewaard-terugkoppeling hoort in de rij zelf (Bewaren, Bewaard, Niet bewaard met teruggezette waarde), zodat er geen aparte toast of paginabrede melding nodig is.",
    "Voorstel: onderscheid van de losse Schakelaar (alleen de bediening), de Veldgroep (formulierinvoer met een Opslaan-knop) en de Gegevenslijst (rijen met gegevens); de Instellingenrij is de rij met een directe, direct bewaarde bediening.",
  ],
};

export const varianten = [
  variant(
    "Vinkje op de plek van de handeling",
    kader(rij({ id: `${x}-v1a`, ...BANKMAP, aan: true }) + rij({ id: `${x}-v1b`, ...VERGRENDEL }), `${x}-vink`),
    "Na een gelukte opslag tekent zich een vinkje naast de bediening, met de tekst Bewaard; na enkele seconden keert de rij terug naar rust. Eén vorm voor schakelaar, keuzelijst en knop. Klik of kies om het te zien."
  ),
  variant(
    "Knop die het vinkje tekent",
    kader(rij({ id: `${x}-v2a`, ...ANIMATIES, aan: true }) + rij({ id: `${x}-v2b`, ...TELLING }), `${x}-glij`),
    "De schakelaar toont de keuze in het element zelf: de knop glijdt in 180 ms en tekent een vinkje; indrukken geeft een korte indruk. Er is geen effect buiten de schakelaar."
  ),
  variant(
    "Ring in de schakelaar",
    kader(rij({ id: `${x}-v3a`, ...GEHEUGEN }) + rij({ id: `${x}-v3b`, ...VERGRENDEL }), `${x}-ring`),
    "Het wachten staat op de plek van de bediening: de knop van de schakelaar toont een ring zolang de opslag loopt, de keuzelijst toont de ring naast de tekst Bewaren. De ring beweegt alleen zolang het duurt."
  ),
  variant(
    "Terugglijden bij een fout",
    kader(rij({ id: `${x}-v4a`, ...BANKMAP, faal: true }) + rij({ id: `${x}-v4b`, ...TELLING, aan: true }), `${x}-terug`),
    "De eerste poging op de eerste rij mislukt: de schakelaar glijdt terug naar de bewaarde stand, een rode streep verschijnt links en de melding valt zacht in; Opnieuw proberen slaagt en tekent het vinkje. Niets schudt."
  ),
  variant(
    "Stand die overvloeit",
    kader(
      rij({
        id: `${x}-v5a`,
        ...GEHEUGEN,
        aan: true,
        kop: `<span class="${x}-chip"><span class="${x}-chip-aan">Actief</span><span class="${x}-chip-uit">Niet actief</span></span>`,
        standHtml: `<span class="${x}-stand"><span class="${x}-aan">Aan</span><span class="${x}-uit">Uit</span></span>`,
      }) +
        rij({
          id: `${x}-v5b`,
          ...ANIMATIES,
          kop: `<span class="${x}-chip"><span class="${x}-chip-aan">Actief</span><span class="${x}-chip-uit">Niet actief</span></span>`,
          standHtml: `<span class="${x}-stand"><span class="${x}-aan">Aan</span><span class="${x}-uit">Uit</span></span>`,
        }),
      `${x}-vloei`
    ),
    "De stand Aan of Uit vloeit op dezelfde plek over, en het label naast de titel volgt pas de bewaarde stand (niet de gewenste): het wordt dus pas Actief nadat de opslag slaagde."
  ),
  variant(
    "Uitleg die uitklapt",
    kader(
      rij({
        id: `${x}-v6a`,
        ...BANKMAP,
        aan: true,
        meer: `<button type="button" class="${x}-meer-knop" id="${x}-v6a-mk" aria-expanded="true" aria-controls="${x}-v6a-m" data-ir-meer><span>Wat verandert er?</span>${PIJL}</button><div class="${x}-meer" id="${x}-v6a-m" data-open="1"><div><p>Aan: nieuwe afschriften worden ingelezen en als concept klaargezet. Er wordt niets geboekt zonder jouw akkoord.</p></div></div>`,
      }) +
        rij({
          id: `${x}-v6b`,
          ...TELLING,
          meer: `<button type="button" class="${x}-meer-knop" id="${x}-v6b-mk" aria-expanded="false" aria-controls="${x}-v6b-m" data-ir-meer><span>Wat verandert er?</span>${PIJL}</button><div class="${x}-meer" id="${x}-v6b-m" data-open="0"><div><p>Aan: alleen aantallen, zoals hoe vaak een scherm is geopend. Geen bedragen, relaties of bestanden.</p></div></div>`,
        }),
      `${x}-uitklap`
    ),
    "De uitleg over de gevolgen klapt in één beweging open (hoogte en doorzichtigheid samen) en het pijltje draait mee; ingeklapte inhoud is voor hulpmiddelen niet bereikbaar."
  ),
  variant(
    "Hoofdschakelaar met afhankelijke rijen",
    kader(
      rij({ id: `${x}-v7a`, label: "AI-assistent", uitleg: "Zet de assistent aan. Hij stelt alleen voor en boekt nooit zelf.", aan: true, hoofd: true }) +
        rij({ id: `${x}-v7b`, ...GEHEUGEN, aan: true, kind: true, reden: "Zet eerst de AI-assistent aan." }) +
        rij({ id: `${x}-v7c`, label: "Voorstellen in de inbox", uitleg: "Toon voorstellen bij binnenkomende scans.", kind: true, reden: "Zet eerst de AI-assistent aan." }),
      `${x}-groep`,
      ' data-ir-groep data-hoofd="aan"'
    ),
    "Een hoofdschakelaar zet de rijen eronder aan of uit; uit betekent aria-disabled met de reden erbij. Bij aan veegt eenmalig een zachte lichtband over het kader. Decoratief; alleen voor een hoofdinstelling."
  ),
  variant(
    "AI-voorstel voor een instelling",
    kader(
      `<div class="${x}-voorstel" data-ir-voorstel><p class="${x}-voorstel-kop">${VONK}<span>Voorstel van de assistent</span></p><p>Zet ‘Bankmap bewaken’ aan: er stonden de afgelopen maand 3 afschriften in je downloadmap.</p><div class="${x}-voorstel-knoppen"><button type="button" class="btn btn-primary" data-ir-pas data-ir-doel="${x}-v8a">Toepassen</button><button type="button" class="btn btn-secondary" data-ir-neg>Negeren</button></div><p class="${x}-voorstel-status" role="status" tabindex="-1" data-ir-vstatus></p></div>` +
        rij({ id: `${x}-v8a`, ...BANKMAP }),
      `${x}-ai`
    ),
    "De assistent stelt een wijziging voor met pictogram, herkomstlabel en een gestippelde paarse rand; de instelling verandert pas als jij Toepassen kiest, en daarna loopt zij door dezelfde Bewaren-stappen. Het voorstel komt eenmalig zacht binnen."
  ),
];
