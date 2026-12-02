// Sectie Syncstatus (kandidaat-component, nog niet in packages/ui): één statusitem voor de stand van de sync
// (uit, wacht, verstuurd, geweigerd, conflict) met pictogram, getal en korte tekst, dat naar de synchronisatiepagina
// linkt. Nieuw patroon: in Statusbalk.tsx en App.tsx bestaat geen sync-item; de stand staat alleen op
// apps/web/src/paginas/SynchronisatiePagina.tsx. De velden volgen SyncStatus (packages/contracts/src/index.ts).
// Alle voorbeeldtekst is verzonnen en bevat geen fiscale waarden.
import { variant, staat } from "../runtime.mjs";

const N = "nw-syncstatus-";
const X = "im-x-syncstatus-";

// De vijf standen uit de opdracht plus "bezig" (alleen het moment van de actie Versturen; geen veld van SyncStatus).
const S = {
  uit: { toon: "neutraal", t: "Sync uit", tel: 0, n0: 0, u: "Synchronisatie staat uit; er wordt niets verstuurd.", link: "Opent Synchronisatie." },
  wacht: { toon: "info", t: "wachten", t1: "wacht", tel: 1, n0: 3, u: "Lokale wijzigingen wachten om te worden verstuurd.", link: "Opent Synchronisatie." },
  bezig: { toon: "info", t: "Bezig met versturen…", tel: 0, n0: 0, u: "Een ronde wijzigingen wordt verstuurd.", link: "Opent Synchronisatie." },
  verstuurd: { toon: "succes", t: "Alles verstuurd om {t}", tel: 0, n0: 0, u: "Er wachten geen wijzigingen meer.", link: "Opent Synchronisatie." },
  geweigerd: { toon: "aandacht", t: "geweigerd", tel: 1, n0: 2, u: "De server weigerde deze wijzigingen; ze worden niet automatisch herhaald.", link: "Opent Synchronisatie." },
  conflict: { toon: "kritiek", t: "conflict", tm: "conflicten", tel: 1, n0: 1, u: "Kies in de conflictinbox; er wordt niets automatisch overschreven.", link: "Opent de conflictinbox." },
};

const woordVan = (k, n) => {
  const s = S[k];
  if (k === "wacht" && n === 1) return s.t1;
  if (k === "conflict" && n !== 1) return s.tm;
  return s.t;
};

const IC = `<svg class="i-uit" viewBox="0 0 24 24" focusable="false"><path d="M17.5 19H9a7 7 0 0 1-3.6-13"/><path d="M10.5 5.2A7 7 0 0 1 15.7 10h1.8a4.5 4.5 0 0 1 3 7.9"/><path d="m3 3 18 18"/></svg>` +
  `<svg class="i-wacht" viewBox="0 0 24 24" focusable="false"><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/></svg>` +
  `<svg class="i-vink" viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="9" pathLength="1"/><path d="m8 12.5 2.8 2.8L16 9.8" pathLength="1"/></svg>` +
  `<svg class="i-let" viewBox="0 0 24 24" focusable="false"><path d="M12 4 3 19h18L12 4Z"/><path d="M12 10v4M12 16.8v.1"/></svg>` +
  `<svg class="i-conflict" viewBox="0 0 24 24" focusable="false"><path d="M7 20V8m0 0L4 11m3-3 3 3"/><path d="M17 4v12m0 0-3-3m3 3 3-3"/></svg>`;

/** Eén statusitem zoals het component het zou renderen: een link met pictogram, getal en korte tekst. */
const item = (k, o = {}) => {
  const s = S[k];
  const n = o.n ?? s.n0;
  const t = o.t ?? "14:32";
  const txt = (s.tel ? woordVan(k, n) : s.t).replace("{t}", t);
  const label = (s.tel ? n + " " : "") + txt + (o.ex ? ". Ook " + o.ex : "") + ". " + s.u + " " + s.link;
  const href = "#syncstatus"; // in de catalogus het anker van de sectie; in het product de pagina of de conflictinbox
  return `<a class="${N}item${o.klasse ? " " + o.klasse : ""}" href="${href}" data-stand="${k}" data-toon="${s.toon}" data-n="${n}" data-tijd="${t}" data-start="${k}" data-start-n="${n}" aria-label="${label}"><span class="${N}ic" aria-hidden="true">${IC}</span><span class="${N}n" aria-hidden="true"${s.tel ? "" : " hidden"}><span class="${N}nt">${n}</span></span><span class="${N}t">${txt}</span>${o.ex ? `<span class="${N}ex">${o.ex}</span>` : ""}</a>`;
};

/** Mini-appkader met een statusbalk onderaan; het statusitem staat rechts, de rest van de balk is vulling. */
const app = (inner, o = {}) =>
  `<div class="${N}app${o.klasse ? " " + o.klasse : ""}"><div class="${N}inh"><strong>Grootboek</strong><p class="${N}doel">Kies het statusitem om naar de synchronisatiepagina te gaan.</p>${o.inh || ""}</div>${o.voor || ""}<div class="${N}balk${o.balk ? " " + o.balk : ""}">${o.lijn || ""}<span class="${N}bm">Geldersche Bouw BV</span>${inner}<span class="${N}bm">Periode 2026</span></div></div>`;

const live = `<span class="${N}live" role="status"></span>`;
const pil = (naam, waarde, tekst, aan = false) =>
  `<label class="${X}pil"><input type="radio" name="${naam}" value="${waarde}"${aan ? " checked" : ""}><span>${tekst}</span></label>`;

export const css = `
/* ===== Toestanden ===== */
.${N}item { position: relative; display: inline-flex; align-items: center; gap: 8px; box-sizing: border-box; min-width: 44px; max-width: 100%; min-height: 44px; padding: 0 10px; border: 1px solid transparent; border-radius: 8px; color: var(--on-surface-variant); font-size: .8125rem; font-weight: 600; line-height: 1.2; text-decoration: none; }
.${N}item:hover { background: var(--surface-low); }
.${N}item:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
.${N}item[data-toon="info"] { color: var(--info-tekst); }
.${N}item[data-toon="succes"] { color: var(--succes-tekst); }
.${N}item[data-toon="aandacht"] { color: var(--aandacht-tekst); background: var(--aandacht-vlak); border-color: var(--aandacht-rand); }
.${N}item[data-toon="kritiek"] { color: var(--kritiek-tekst); background: var(--kritiek-vlak); border-color: var(--kritiek-rand); }
.${N}ic { display: grid; flex: none; width: 20px; height: 20px; }
.${N}ic svg { grid-area: 1 / 1; width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transform-origin: 50% 50%; }
.${N}item[data-stand="uit"] .i-uit, .${N}item:is([data-stand="wacht"], [data-stand="bezig"]) .i-wacht, .${N}item[data-stand="verstuurd"] .i-vink, .${N}item[data-stand="geweigerd"] .i-let, .${N}item[data-stand="conflict"] .i-conflict { opacity: 1; }
.${N}item[data-stand="bezig"] .i-wacht { animation: ${N}draai 1s linear infinite; }
@keyframes ${N}draai { to { transform: rotate(360deg); } }
.${N}n { position: relative; display: inline-grid; flex: none; min-width: 20px; height: 20px; padding: 0 6px; box-sizing: border-box; border-radius: 999px; background: color-mix(in srgb, currentColor 16%, transparent); font-size: .75rem; font-variant-numeric: tabular-nums; align-items: center; justify-items: center; overflow: hidden; }
.${N}n[hidden], .${N}ex[hidden] { display: none; }
.${N}nt { grid-area: 1 / 1; }
.${N}t { min-width: 0; white-space: nowrap; }
.${N}ex { flex: none; padding: 2px 8px; border: 1px solid var(--aandacht-rand); border-radius: 999px; background: var(--aandacht-vlak); color: var(--aandacht-tekst); font-size: .75rem; white-space: nowrap; }
.${N}app { position: relative; min-width: 0; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface); overflow: hidden; }
.${N}inh { display: grid; gap: 4px; min-height: 72px; padding: 12px 14px; align-content: start; }
.${N}inh strong { font-size: .875rem; }
.${N}doel { margin: 0; font-size: .8125rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}balk { position: relative; container-type: inline-size; display: flex; align-items: center; justify-content: flex-end; gap: 12px; min-height: 52px; padding: 4px 8px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${N}bm { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: .75rem; color: var(--on-surface-variant); }
.${N}balk > .${N}bm:first-of-type { margin-right: auto; }
@container (max-width: 440px) {
  .${N}t, .${N}ex, .${N}bm { display: none; }
}
.${N}smal { width: 320px; max-width: 100%; }
.${N}rij { display: grid; gap: 10px; min-width: 0; }
.${N}live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.states > .state:has(.${N}vol), .im-grid > .im-state:has(.${N}vol) { grid-column: 1 / -1; }

/* ===== Gedeeld door de varianten ===== */
.im-grid > .im-state:has(.${X}vloei), .im-grid > .im-state:has(.${X}maat), .im-grid > .im-state:has(.${X}lade-app), .im-grid > .im-state:has(.${X}roll), .im-grid > .im-state:has(.${X}teken), .im-grid > .im-state:has(.${X}run), .im-grid > .im-state:has(.${X}melden), .im-grid > .im-state:has(.${X}afr) { grid-column: 1 / -1; }
.${X}wrap { display: grid; gap: 10px; width: 100%; min-width: 0; }
.${X}ctl { display: flex; flex-wrap: wrap; gap: 8px; min-width: 0; }
.${X}ctl .btn { min-height: 44px; }
.${X}kies { margin: 0; padding: 0; border: 0; min-width: 0; }
.${X}kies legend { padding: 0; margin-bottom: 6px; font-size: .74rem; color: var(--on-surface-variant); }
.${X}pillen { display: flex; flex-wrap: wrap; gap: 8px; }
.${X}pil { position: relative; display: inline-flex; min-width: 0; }
.${X}pil input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.${X}pil span { display: inline-flex; align-items: center; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); font-size: .875rem; color: var(--on-surface); transition: background-color .2s, border-color .2s, color .2s; }
.${X}pil input:checked + span { border-color: var(--primary); background: var(--surface-low); color: var(--primary); font-weight: 600; }
.${X}pil input:focus-visible + span { outline: 2px solid var(--primary); outline-offset: 2px; }

/* ===== Variant 1: Stand vloeit over ===== */
.${X}vloei .${N}item { transition: color .25s, background-color .25s, border-color .25s; }
.${X}vloei .${N}ic svg { transition: opacity .25s, transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}vloei .${N}ic svg:not(.i-wacht) { transform: scale(.7); }
.${X}vloei .${N}item[data-stand="uit"] .i-uit, .${X}vloei .${N}item[data-stand="verstuurd"] .i-vink, .${X}vloei .${N}item[data-stand="geweigerd"] .i-let, .${X}vloei .${N}item[data-stand="conflict"] .i-conflict { transform: none; }
.${X}vloei .${N}n { transition: opacity .2s; }
.${X}vloei .${X}nieuw { animation: ${X}in .25s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}in { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: none; } }

/* ===== Variant 2: Getal rolt mee ===== */
.${X}roll .${X}op-in { animation: ${X}op-in .22s cubic-bezier(.2,.8,.2,1) both; }
.${X}roll .${X}op-uit { animation: ${X}op-uit .22s cubic-bezier(.2,.8,.2,1) both; }
.${X}roll .${X}neer-in { animation: ${X}neer-in .22s cubic-bezier(.2,.8,.2,1) both; }
.${X}roll .${X}neer-uit { animation: ${X}neer-uit .22s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}op-in { from { opacity: 0; transform: translateY(100%); } to { opacity: 1; transform: none; } }
@keyframes ${X}op-uit { from { opacity: 1; transform: none; } to { opacity: 0; transform: translateY(-100%); } }
@keyframes ${X}neer-in { from { opacity: 0; transform: translateY(-100%); } to { opacity: 1; transform: none; } }
@keyframes ${X}neer-uit { from { opacity: 1; transform: none; } to { opacity: 0; transform: translateY(100%); } }

/* ===== Variant 3: Vinkje tekent zich ===== */
.${X}teken .i-vink circle, .${X}teken .i-vink path { stroke-dasharray: 1; }
.${X}teken .${N}item[data-stand="verstuurd"] .i-vink circle, .${X}teken .${N}item[data-stand="verstuurd"] .i-vink path { stroke-dasharray: 1; stroke-dashoffset: 0; }
.${X}teken .${X}tekenaan .i-vink circle { animation: ${X}teken .5s cubic-bezier(.2,.8,.2,1) both; }
.${X}teken .${X}tekenaan .i-vink path { animation: ${X}teken .4s .25s cubic-bezier(.2,.8,.2,1) both; }
.${X}teken .${X}tekenaan .${N}t { animation: ${X}in .3s .2s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}teken { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* ===== Variant 4: Draait alleen tijdens versturen ===== */
.${X}lijn { position: absolute; top: 0; left: 0; right: 0; height: 2px; overflow: hidden; pointer-events: none; }
.${X}lijn span { display: block; width: 35%; height: 100%; background: var(--info-tekst); opacity: 0; transform: translateX(-100%); }
.${X}run:has([data-stand="bezig"]) .${X}lijn span { opacity: .8; animation: ${X}veeg 1.2s ease-in-out infinite; }
@keyframes ${X}veeg { from { transform: translateX(-100%); } to { transform: translateX(300%); } }
.${X}run .${N}item { transition: color .25s, background-color .25s, border-color .25s; }

/* ===== Variant 5: Aandacht, twee keer ===== */
.${X}aandacht::after { content: ""; position: absolute; inset: -1px; border: 2px solid currentColor; border-radius: 8px; opacity: 0; pointer-events: none; animation: ${X}ring 1.1s ease-out 2; }
@keyframes ${X}ring { from { opacity: .5; transform: scale(1); } to { opacity: 0; transform: scale(1.18); } }
.${X}melden .${N}item { transition: color .25s, background-color .25s, border-color .25s; }

/* ===== Variant 6: Lade met details ===== */
.${X}lade-app { min-height: 310px; }
.${X}lade-app .${N}inh { min-height: 240px; }
.${X}lade-knop { flex: none; display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--on-surface-variant); cursor: pointer; }
.${X}lade-knop:hover { background: var(--surface-low); }
.${X}lade-knop:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
.${X}lade-knop svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}lade-knop[aria-expanded="true"] svg { transform: rotate(180deg); }
.${X}lade { position: absolute; right: 8px; bottom: calc(100% + 8px); z-index: 2; box-sizing: border-box; width: min(320px, calc(100% - 16px)); padding: 12px 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); box-shadow: 0 8px 24px rgba(15, 42, 92, .14); transform-origin: bottom right; opacity: 0; transform: translateY(8px) scale(.96); visibility: hidden; transition: opacity .22s cubic-bezier(.2,.8,.2,1), transform .22s cubic-bezier(.2,.8,.2,1), visibility 0s .22s; }
.${X}lade[data-open] { opacity: 1; transform: none; visibility: visible; transition-delay: 0s; }
.${X}lade h4 { margin: 0 0 8px; font-size: .875rem; }
.${X}lade dl { display: grid; gap: 6px; margin: 0 0 10px; }
.${X}lade dl > div { display: flex; justify-content: space-between; gap: 12px; min-width: 0; font-size: .8125rem; }
.${X}lade dt { min-width: 0; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${X}lade dd { margin: 0; flex: none; font-weight: 600; font-variant-numeric: tabular-nums; text-align: right; }
.${X}lade a { display: inline-flex; align-items: center; min-height: 44px; font-size: .8125rem; font-weight: 600; color: var(--primary); }
.${X}lade a:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; border-radius: 4px; }
@container (max-width: 440px) { .${X}lade-knop { margin-left: -8px; } }
@media (max-width: 480px) { .${X}lade { left: 8px; right: 8px; width: auto; } }

/* ===== Variant 7: Meebewegen met de balkbreedte ===== */
.${X}meet { width: 100%; max-width: 100%; transition: max-width .25s cubic-bezier(.2,.8,.2,1); }
.${X}maat:has(input[value="tel"]:checked) .${X}meet { max-width: 320px; }
.${X}maat:has(input[value="tab"]:checked) .${X}meet { max-width: 480px; }
.${X}maat .${N}app { margin-inline: auto; }

/* ===== Variant 8: Glans bij afronding ===== */
.${X}glans { overflow: hidden; }
.${X}glans::before, .${X}glans::after { content: ""; position: absolute; inset: 0; border-radius: 8px; pointer-events: none; }
.${X}glans::before { background: linear-gradient(105deg, transparent 35%, color-mix(in srgb, var(--succes-tekst) 26%, transparent) 50%, transparent 65%); transform: translateX(-110%); animation: ${X}veeg1 .8s cubic-bezier(.2,.8,.2,1) both; }
.${X}glans::after { background: var(--succes-vlak); opacity: 0; animation: ${X}gloed 1.2s ease-out both; }
@keyframes ${X}veeg1 { to { transform: translateX(110%); } }
@keyframes ${X}gloed { 0% { opacity: 0; } 25% { opacity: .9; } 100% { opacity: 0; } }
.${X}afr .${N}item { transition: color .25s; }
`;

export const js = `(() => {
  const N = "${N}", X = "${X}";
  const S = ${JSON.stringify(S)};
  const klok = () => new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
  const woord = (k, n) => (k === "wacht" && n === 1 ? S[k].t1 : k === "conflict" && n !== 1 ? S[k].tm : S[k].t);
  const tekstVan = (k, n, t) => (S[k].tel ? woord(k, n) : S[k].t).replace("{t}", t);
  const opnieuw = (el, klasse, ms) => {
    el.classList.remove(klasse); void el.offsetWidth; el.classList.add(klasse);
    clearTimeout(el._syk); el._syk = setTimeout(() => el.classList.remove(klasse), ms);
  };
  // Zet het item op een stand: attributen, getal, tekst, naam en de live-regio.
  const zet = (it, k, n, o) => {
    o = o || {};
    const s = S[k];
    if (n == null) n = s.n0;
    if (k === "verstuurd") it.dataset.tijd = o.tijd || it.dataset.tijd || "14:32";
    it.dataset.stand = k; it.dataset.toon = s.toon; it.dataset.n = String(n);
    const txt = tekstVan(k, n, it.dataset.tijd || "14:32");
    const tel = it.querySelector("." + N + "n"), nt = it.querySelector("." + N + "nt");
    tel.hidden = !s.tel; if (nt && !o.zonderGetal) nt.textContent = String(n);
    const t = it.querySelector("." + N + "t");
    if (it.closest("[data-sy-vloei]")) {
      const nieuw = document.createElement("span");
      nieuw.className = N + "t " + X + "nieuw"; nieuw.textContent = txt; t.replaceWith(nieuw);
    } else t.textContent = txt;
    const naam = (s.tel ? n + " " : "") + txt + ". " + s.u + " " + s.link;
    it.setAttribute("aria-label", naam);
    it.setAttribute("href", "#syncstatus");
    const lr = it.closest("figure") && it.closest("figure").querySelector("." + N + "live");
    if (lr && !o.stil) lr.textContent = naam;
  };
  const fig = (el) => el.closest("figure");
  const ditItem = (f) => f.querySelector("." + N + "item");

  // Het item is een link naar de synchronisatiepagina; in de catalogus tonen we alleen waar hij heen gaat.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a." + N + "item");
    if (!a) return;
    e.preventDefault();
    const d = a.closest("." + N + "app") && a.closest("." + N + "app").querySelector("." + N + "doel");
    if (d) d.textContent = a.dataset.stand === "conflict" ? "Hier opent: Instellingen \\u2192 Synchronisatie \\u2192 Open conflicten." : "Hier opent: Instellingen \\u2192 Synchronisatie.";
  });

  // Variant 1: de gekozen stand vloeit over op dezelfde plek.
  document.addEventListener("change", (e) => {
    const g = e.target.closest && e.target.closest("[data-sy-kies]");
    if (!g) return;
    const f = fig(g), it = ditItem(f);
    zet(it, e.target.value, null, { tijd: klok() });
  });

  // Variant 2: het getal rolt in de richting van de wijziging.
  const rol = (it, nieuw, op) => {
    const tel = it.querySelector("." + N + "n"), alle = tel.querySelectorAll("." + N + "nt");
    // Bij snel klikken: alleen het nieuwste getal rolt weg; wat al aan het vertrekken was, verdwijnt direct.
    alle.forEach((x, i) => { if (i < alle.length - 1) x.remove(); });
    const oud = alle[alle.length - 1];
    oud.className = N + "nt";
    const s = document.createElement("span");
    s.className = N + "nt " + X + (op ? "op-in" : "neer-in"); s.textContent = String(nieuw);
    oud.classList.add(X + (op ? "op-uit" : "neer-uit")); tel.append(s);
    setTimeout(() => { if (oud.isConnected && oud !== tel.lastElementChild) oud.remove(); }, 260);
  };
  // Variant 4: een ronde loopt (bezig) en eindigt in verstuurd of geweigerd.
  const ronde = (f, it, knop) => {
    if (knop.getAttribute("aria-disabled") === "true") return;
    f.querySelectorAll("[data-sy-act]").forEach((b) => b.setAttribute("aria-disabled", "true"));
    clearTimeout(f._syt);
    zet(it, "bezig", 0);
    f._syt = setTimeout(() => {
      if (knop.dataset.syAct === "ronde-weiger") zet(it, "geweigerd", 1); else zet(it, "verstuurd", 0, { tijd: klok() });
      f.querySelectorAll("[data-sy-act]").forEach((b) => b.removeAttribute("aria-disabled"));
    }, 1400);
  };
  const lade = (f, aan) => {
    const k = f.querySelector("." + X + "lade-knop"), p = f.querySelector("." + X + "lade");
    k.setAttribute("aria-expanded", String(aan)); if (aan) p.setAttribute("data-open", ""); else p.removeAttribute("data-open");
    k.setAttribute("aria-label", aan ? "Details van de synchronisatie verbergen" : "Details van de synchronisatie tonen");
  };

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-sy-act], .${X}lade-knop");
    if (!b) return;
    const f = fig(b), it = ditItem(f);
    if (b.classList.contains("${X}lade-knop")) { lade(f, b.getAttribute("aria-expanded") !== "true"); return; }
    const a = b.dataset.syAct;
    if (a === "plus" || a === "min") {
      const n = Number(it.dataset.n), m = Math.max(1, Math.min(99, n + (a === "plus" ? 1 : -1)));
      if (m === n) return;
      rol(it, m, a === "plus"); zet(it, "wacht", m, { zonderGetal: true });
    } else if (a === "toggle") {
      const anim = b.dataset.anim;
      if (it.dataset.stand === "verstuurd") { zet(it, "wacht", 3); b.textContent = b.dataset.naarVerstuurd; }
      else { zet(it, "verstuurd", 0, { tijd: klok() }); opnieuw(it, X + anim, 1600); b.textContent = b.dataset.naarWacht; }
    } else if (a === "ronde-ok" || a === "ronde-weiger") ronde(f, it, b);
    else if (a === "geweigerd") { zet(it, "geweigerd", 2); opnieuw(it, X + "aandacht", 2400); }
    else if (a === "conflict") { zet(it, "conflict", 1); opnieuw(it, X + "aandacht", 2400); }
    else if (a === "opgelost") { zet(it, "verstuurd", 0, { tijd: klok() }); }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const f = e.target.closest && e.target.closest("figure");
    const p = f && f.querySelector("." + X + "lade[data-open]");
    if (!p) return;
    lade(f, false); f.querySelector("." + X + "lade-knop").focus();
  });

  // Opnieuw afspelen: elk item gaat terug naar zijn beginstand.
  document.addEventListener("im-herspeel", (e) => {
    const f = e.target; clearTimeout(f._syt);
    f.querySelectorAll("[data-sy-act]").forEach((b) => b.removeAttribute("aria-disabled"));
    f.querySelectorAll("a." + N + "item[data-start]").forEach((it) => {
      const nt = it.querySelector("." + N + "n");
      nt.querySelectorAll("." + N + "nt").forEach((x, i) => { if (i) x.remove(); });
      const eerste = nt.querySelector("." + N + "nt");
      if (eerste) eerste.className = N + "nt";
      zet(it, it.dataset.start, Number(it.dataset.startN), { stil: true });
    });
    f.querySelectorAll("[data-naar-wacht]").forEach((b) => { b.textContent = b.dataset.naarWacht; });
    f.querySelectorAll("[data-start-open]").forEach(() => lade(f, true));
    f.querySelectorAll("[data-sy-kies] input").forEach((r) => { r.checked = r.value === (ditItem(f) ? ditItem(f).dataset.start : ""); });
  });
})();`;

const btn = (akt, tekst, extra = "", klasse = "btn btn-secondary") =>
  `<button type="button" class="${klasse}" data-sy-act="${akt}"${extra}>${tekst}</button>`;

export const sectie = {
  titel: "Syncstatus",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Syncstatus.tsx",
  exports: ["Syncstatus", "syncstand"],
  doel:
    "Eén statusitem voor de stand van de sync: uit, wijzigingen wachten, alles verstuurd, geweigerd of conflict, met pictogram, getal en korte tekst, dat naar de synchronisatiepagina linkt. Nieuw patroon: het komt in onze software nog niet voor in de statusbalk (geen treffer in apps/web/src/app/Statusbalk.tsx of App.tsx); de stand staat alleen op apps/web/src/paginas/SynchronisatiePagina.tsx. De velden volgen SyncStatus in packages/contracts/src/index.ts (ingesteld, gekoppeld, wachtend, geweigerd, conflict, conflicten, ketenAaneengesloten). Sync en cloudmodus staan standaard uit (CLAUDE.md §0.4, rij Sync): de standaard van het item is dus *Sync uit*. De catalogus toont het item al als verkenning in de statusbalk (variant *Synclijn*); plaatsen in de balk vraagt eerst een besluit. Onderscheid: de verbindingsstatus (netwerk) en de bewaarstatus (lokaal concept) zijn andere items.",
  props: [
    ["status", "SyncStatus", "De lokale syncstand (ingesteld, gekoppeld, wachtend, geweigerd, conflict, conflicten, ketenAaneengesloten). Het component leidt de getoonde stand hieruit af; het verzint niets."],
    ["href", "string", "Doel van de link, standaard de synchronisatiepagina. Bij een open conflict wijst hij naar de conflictinbox."],
    ["laatstVerstuurdOp", "string | null", "Nieuw veld (voorstel), geen onderdeel van SyncStatus: tijdstip (ISO) van de laatste geslaagde ronde. Zonder tijdstip toont het item *Alles verstuurd* zonder klok."],
    ["compact", "boolean", "Alleen pictogram en getal. Standaard automatisch onder ongeveer 440 px balkbreedte (container query)."],
    ["metDetails", "boolean", "Toont naast het item een knop die de lade met de velden van SyncStatus opent. Standaard false."],
    ["id", "string", "Zodat de lade of een tooltip ernaar kan verwijzen met aria-describedby."],
  ],
  staten: [
    staat(
      "Sync staat uit (standaard)",
      `<div class="${N}rij ${N}vol">${app(item("uit"))}</div>`,
      "Neutraal en gedempt, met het pictogram *wolk uit*. Dit is de standaard (CLAUDE.md §0.4): er wordt niets verstuurd. Het item toont dit ook als `ingesteld` of `gekoppeld` onwaar is.",
    ),
    staat(
      "Wijzigingen wachten",
      `<div class="${N}rij ${N}vol">${app(item("wacht", { n: 3 }))}</div>`,
      "Het getal komt uit `wachtend`. Blauw (info): er is niets mis, de wijzigingen gaan mee met de volgende ronde. Het enkelvoud heet *wacht*.",
    ),
    staat(
      "Alles verstuurd, met tijd",
      `<div class="${N}rij ${N}vol">${app(item("verstuurd", { t: "14:32" }))}</div>`,
      "Alleen als `wachtend`, `geweigerd` en `conflicten` nul zijn. De tijd komt uit de voorgestelde prop `laatstVerstuurdOp`: dat is een nieuw veld (voorstel) en geen onderdeel van `SyncStatus`. De tekst zegt *verstuurd*, niet *gesynchroniseerd*: dat laatste bewijst `SyncStatus` niet.",
    ),
    staat(
      "Geweigerd door de server",
      `<div class="${N}rij ${N}vol">${app(item("geweigerd", { n: 2 }))}</div>`,
      "Het getal komt uit `geweigerd`. Aandachtskleur met driehoekspictogram en een vlak, dus de stand blijft herkenbaar zonder kleur. De uitleg zegt dat geweigerde wijzigingen niet automatisch worden herhaald.",
    ),
    staat(
      "Conflict, met link naar de conflictinbox",
      `<div class="${N}rij ${N}vol">${app(item("conflict", { n: 1 }))}</div>`,
      "Het getal komt uit `conflicten`. De link gaat naar de conflictinbox en de naam zegt dat. Geen last-write-wins: het item suggereert nooit dat er iets is overschreven (CS-3).",
    ),
    staat(
      "Meerdere tegelijk: het zwaarste wint",
      `<div class="${N}rij ${N}vol">${app(item("conflict", { n: 1, ex: "2 geweigerd" }), { klasse: N + "vol" })}</div>`,
      "Volgorde: conflict, geweigerd, wacht, verstuurd, uit. Een tweede stand staat als kleine chip erbij (alleen bij ruimte) en altijd in de toegankelijke naam: *1 conflict. Ook 2 geweigerd.* Op volle desktopbreedte; alle toestanden hierboven staan ook zo breed.",
    ),
    staat(
      "Op telefoonbreedte (320 px)",
      `<div class="${N}rij ${N}smal">${app(item("wacht", { n: 3 }))}${app(item("geweigerd", { n: 2 }))}${app(item("conflict", { n: 1 }))}</div>`,
      "Onder ongeveer 440 px balkbreedte blijven pictogram en getal; de korte tekst verdwijnt maar staat nog in de toegankelijke naam. Het aanraakdoel is 44 × 44 px.",
    ),
  ],
  verbeterpunten: [
    "Voorstel: één item dat de stand uit `SyncStatus` afleidt, in plaats van de stand alleen op Instellingen → Synchronisatie te laten staan. Nu moet de gebruiker die pagina openen om te zien dat er geweigerde wijzigingen of een conflict zijn.",
    "Voorstel: één afleidingsregel op één plek (conflict, geweigerd, wacht, verstuurd, uit), zodat de balk, de pagina en de mobiele app dezelfde stand tonen en nooit *gesynchroniseerd* tonen zonder bewijs uit `SyncStatus`.",
    "Voorstel: de stand `uit` als vaste, neutrale toestand tonen (sync staat standaard uit), met een link naar de pagina waar de gebruiker hem kan aanzetten, in plaats van het item te verbergen.",
  ],
};

export const varianten = [
  variant(
    "Stand vloeit over",
    `<div class="${X}wrap ${X}vloei" data-sy-vloei>${app(item("wacht", { n: 3, klasse: "" }))}<fieldset class="${X}kies" data-sy-kies><legend>Stand (demo)</legend><div class="${X}pillen">${pil(X + "v1", "uit", "Uit")}${pil(X + "v1", "wacht", "Wacht", true)}${pil(X + "v1", "verstuurd", "Verstuurd")}${pil(X + "v1", "geweigerd", "Geweigerd")}${pil(X + "v1", "conflict", "Conflict")}</div></fieldset>${live}</div>`,
    "Dezelfde plek, dezelfde maat: kleur, pictogram en tekst vloeien in 250 ms over in plaats van te verdwijnen en terug te komen. Niets beweegt zolang de stand gelijk blijft. De live-regio meldt de nieuwe stand.",
  ),
  variant(
    "Getal rolt mee",
    `<div class="${X}wrap ${X}roll">${app(item("wacht", { n: 3 }))}<div class="${X}ctl">${btn("min", "Eén wijziging minder", ' aria-label="Eén wachtende wijziging minder (demo)"')}${btn("plus", "Eén wijziging erbij", ' aria-label="Eén wachtende wijziging erbij (demo)"')}</div>${live}</div>`,
    "Het getal rolt kort omhoog bij meer en omlaag bij minder wachtende wijzigingen (220 ms). Alleen het getal beweegt; de tekst en het pictogram blijven staan.",
  ),
  variant(
    "Vinkje tekent zich",
    `<div class="${X}wrap ${X}teken">${app(item("verstuurd", { t: "14:32" }))}<div class="${X}ctl">${btn("toggle", "Zet 3 wijzigingen klaar", ` data-anim="tekenaan" data-naar-verstuurd="Alles versturen" data-naar-wacht="Zet 3 wijzigingen klaar"`)}</div>${live}</div>`,
    "Als alles is verstuurd tekent het vinkje zich op de plek van het item en schuift de tijd erbij (ongeveer 700 ms, één keer; onder ongeveer 440 px balkbreedte blijft alleen het vinkje). Daarna staat het stil. De knop is alleen een demo van de overgang; het item zelf verstuurt niets.",
  ),
  variant(
    "Draait alleen tijdens versturen",
    `<div class="${X}wrap ${X}run">${app(item("wacht", { n: 3 }), { lijn: `<span class="${X}lijn" aria-hidden="true"><span></span></span>` })}<div class="${X}ctl">${btn("ronde-ok", "Ronde versturen", "", "btn btn-primary")}${btn("ronde-weiger", "Ronde met weigering")}</div>${live}</div>`,
    "Het pictogram draait en een dunne lijn over de bovenrand loopt alleen zolang een ronde duurt; daarna staat alles stil op verstuurd of geweigerd. De stand *bezig* is geen veld van `SyncStatus` maar het moment van de actie Versturen.",
  ),
  variant(
    "Aandacht, twee keer",
    `<div class="${X}wrap ${X}melden">${app(item("geweigerd", { n: 2 }))}<div class="${X}ctl">${btn("geweigerd", "Wijziging geweigerd")}${btn("conflict", "Conflict ontstaat")}${btn("opgelost", "Opgelost")}</div>${live}</div>`,
    "Als er iets geweigerd wordt of een conflict ontstaat, geeft een ring twee rustige pulsen om het item en staat daarna stil. Het item schudt niet en pulseert niet eindeloos; het conflict blijft zichtbaar tot de gebruiker kiest.",
  ),
  variant(
    "Lade met details",
    `<div class="${X}wrap">${app(`${item("geweigerd", { n: 2 })}<button type="button" class="${X}lade-knop" aria-expanded="true" aria-controls="${X}lade-p" aria-label="Details van de synchronisatie verbergen" data-start-open><svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg></button><div class="${X}lade" id="${X}lade-p" role="group" aria-label="Details van de synchronisatiestand" data-open><h4>Synchronisatie</h4><dl><div><dt>Gekoppeld</dt><dd>Ja</dd></div><div><dt>Wachtende lokale wijzigingen</dt><dd>3</dd></div><div><dt>Geweigerde wijzigingen</dt><dd>2</dd></div><div><dt>Open conflicten</dt><dd>0</dd></div><div><dt>Keten aaneengesloten gecontroleerd</dt><dd>Ja</dd></div></dl><a href="#syncstatus">Naar Synchronisatie</a></div>`, { klasse: `${X}lade-app` })}${live}</div>`,
    "Een pijlknop naast het item opent een lade met de velden van `SyncStatus`. Zij groeit in 220 ms uit de balk; op telefoonbreedte vult zij de breedte. Escape sluit haar en zet de focus terug op de knop. Het item zelf blijft een gewone link. De lade staat in de tabvolgorde direct na de knop. De namen komen uit de Synchronisatiepagina; *Gekoppeld* is daar een zin en hier een korte regel.",
  ),
  variant(
    "Meebewegen met de balkbreedte",
    `<div class="${X}wrap ${X}maat"><fieldset class="${X}kies"><legend>Breedte van de balk (demo)</legend><div class="${X}pillen">${pil(X + "v7", "tel", "Telefoon")}${pil(X + "v7", "tab", "Tablet")}${pil(X + "v7", "bur", "Bureaublad", true)}</div></fieldset><div class="${X}meet">${app(item("conflict", { n: 1, ex: "2 geweigerd" }))}</div></div>`,
    "Dezelfde balk op drie breedtes. Op een telefoon blijven pictogram en getal, op een tablet komt de korte tekst erbij en op een bureaublad ook de tweede stand. De naam voor een schermlezer is overal dezelfde.",
  ),
  variant(
    "Glans bij afronding",
    `<div class="${X}wrap ${X}afr">${app(item("verstuurd", { t: "14:32" }))}<div class="${X}ctl">${btn("toggle", "Zet 3 wijzigingen klaar", ` data-anim="glans" data-naar-verstuurd="Alles versturen" data-naar-wacht="Zet 3 wijzigingen klaar"`)}</div>${live}</div>`,
    "Decoratief accent: bij het afronden van een ronde veegt één keer een zachte lichtband over het item en kleurt het kort groen op. Het draagt geen informatie; tekst en vinkje zeggen wat er is gebeurd. Gebruik hem hooguit op één plek per scherm.",
  ),
];
