// Kandidaat-component Scheidingslijn (horizontaal of verticaal, optioneel met label). Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Toestanden: .nw-scheidingslijn-… ; varianten: .im-x-scheidingslijn-… ; alle beweging gebruikt transform of opacity.
import { variant, staat } from "../runtime.mjs";

const N = "nw-scheidingslijn-";
const X = "im-x-scheidingslijn-";

const pijl = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>`;
const plus = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>`;
const schaar = `<svg class="${X}schaar" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/></svg>`;

const eur = (b) => `<span class="${N}bedrag">€&nbsp;${b}</span>`;
// Echte scheiding met label: role="separator" met aria-label; de zichtbare tekst is dan aria-hidden.
const labelLijn = (tekst) => `<div class="${N}l" role="separator" aria-label="${tekst}"><span aria-hidden="true">${tekst}</span></div>`;

export const css = `
/* ---- Toestanden ---- */
.${N}tekst { min-width: 0; max-width: 100%; font-size: .9rem; line-height: 1.5; color: var(--on-surface); overflow-wrap: anywhere; }
.${N}tekst p { margin: 0; }
.${N}hr { display: block; height: 0; margin: 12px 0; border: 0; border-top: 1px solid var(--outline-variant); }
.${N}l { display: flex; align-items: center; gap: 12px; min-width: 0; margin: 12px 0; color: var(--on-surface-variant); font-size: .85rem; }
.${N}l::before, .${N}l::after { content: ""; flex: 1 1 0; min-width: 16px; height: 1px; background: var(--outline-variant); }
.${N}l > span { flex: 0 1 auto; min-width: 0; overflow-wrap: anywhere; }
.${N}btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; transition: background-color .18s, border-color .18s; }
.${N}btn:hover { background: var(--surface-low); }
.${N}btn:focus-visible, .${N}item:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${N}vol { width: 100%; }
.${N}groep { width: 100%; min-width: 0; container-type: inline-size; }
.${N}rij { display: flex; align-items: center; gap: 12px; }
.${N}v { flex: none; align-self: stretch; width: 1px; min-height: 24px; background: var(--outline-variant); }
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${N}breed) { grid-column: 1 / -1; }
@container (max-width: 279px) {
  .${N}rij { flex-direction: column; align-items: stretch; gap: 8px; }
  .${N}rij > .${N}v { align-self: stretch; width: auto; height: 1px; min-height: 0; }
}
.${N}kaart { min-width: 0; max-width: 100%; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); overflow: hidden; }
.${N}sec { padding: 14px; }
.${N}sec h4 { margin: 0 0 4px; font-size: .95rem; line-height: 1.35; }
.${N}sec p { margin: 0; font-size: .88rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}kaart > .${N}hr { margin: 0; }
.${N}kaart .${N}hr.${N}in { margin: 10px 0; }
.${N}menu { max-width: 260px; padding: 6px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${N}item { display: flex; align-items: center; box-sizing: border-box; width: 100%; min-height: 44px; padding: 0 12px; border: 0; border-radius: 6px; background: transparent; color: var(--on-surface); font: inherit; font-size: .9rem; text-align: left; cursor: pointer; }
.${N}item:hover { background: var(--surface-low); }
.${N}item:focus-visible { outline-offset: -3px; }
.${N}menu > [role="separator"] { height: 1px; margin: 6px 4px; background: var(--outline-variant); }
.${N}gevaar { color: #9b1c1c; }
.${N}sier { display: flex; justify-content: center; gap: 10px; margin: 14px 0; }
.${N}sier::before, .${N}sier::after, .${N}sier > span { content: ""; width: 5px; height: 5px; border-radius: 50%; background: var(--outline); }
.${N}bedrag { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
.${N}tel { width: 100%; max-width: 250px; }

/* ---- Varianten ---- */
.${X}vol { width: 100%; min-width: 0; }
.${X}btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-weight: 600; cursor: pointer; transition: background-color .2s, border-color .2s; }
.${X}btn:hover { background: var(--surface-low); }
.${X}btn:focus-visible, .${X}seg button:focus-visible, .${X}kop button:focus-visible, .${X}plus:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}btn[aria-pressed="true"] { background: var(--surface-container); border-color: #6f93ec; }
.${X}status { margin: 8px 0 0; font-size: .85rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${X}lijst { display: grid; gap: 0; margin: 0; padding: 0; list-style: none; font-size: .9rem; }
.${X}lijst li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px; padding: 8px 0; min-width: 0; }

/* 1 lijn tekent zich vanuit het label */
.${X}teken { display: grid; gap: 0; }
.${X}teken .${N}l::before, .${X}teken .${N}l::after { background: none; }
.${X}teken .${N}l::before, .${X}teken .${N}l::after { height: 1px; }
.${X}teken .${N}l::before { background: linear-gradient(90deg, transparent, #9db8fa); transform-origin: 100% 50%; animation: im-x-scheidingslijn-groei .9s cubic-bezier(.2,.8,.2,1) both; }
.${X}teken .${N}l::after { background: linear-gradient(270deg, transparent, #9db8fa); transform-origin: 0 50%; animation: im-x-scheidingslijn-groei .9s cubic-bezier(.2,.8,.2,1) both; }
.${X}teken .${N}l > span { padding: 2px 12px; border: 1px solid #c9d6fb; border-radius: 999px; background: #f5f8ff; color: var(--primary); font-weight: 600; animation: im-x-scheidingslijn-in .5s cubic-bezier(.2,.8,.2,1) .15s both; }
.${X}herstart .${N}l::before, .${X}herstart .${N}l::after, .${X}herstart .${N}l > span { animation: none; }
@keyframes im-x-scheidingslijn-groei { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes im-x-scheidingslijn-in { from { opacity: 0; transform: scale(.88); } to { opacity: 1; transform: none; } }

/* 2 tijdscheiding met uitklap */
.${X}kop { display: flex; align-items: center; gap: 8px; margin: 6px 0; }
.${X}kop::before, .${X}kop::after { content: ""; flex: 1 1 0; min-width: 12px; height: 1px; }
.${X}kop::before { background: linear-gradient(90deg, transparent, var(--outline-variant)); }
.${X}kop::after { background: linear-gradient(270deg, transparent, var(--outline-variant)); }
.${X}kop button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: 0 1 auto; min-width: 0; min-height: 44px; padding: 0 12px; border: 1px solid transparent; border-radius: 999px; background: transparent; color: var(--primary); font: inherit; font-size: .88rem; font-weight: 600; cursor: pointer; transition: background-color .2s, border-color .2s; }
.${X}kop button:hover { background: var(--surface-low); border-color: var(--outline-variant); }
.${X}kop button svg { flex: none; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}kop button[aria-expanded="true"] svg { transform: rotate(180deg); }
.${X}oudlijst[hidden] { display: none; }
.${X}oudlijst:not([hidden]) { animation: im-x-scheidingslijn-in .35s cubic-bezier(.2,.8,.2,1) both; color: var(--on-surface-variant); }

/* 3 segmentknoppen met wijkende lijn */
.${X}seg { display: inline-flex; max-width: 100%; align-items: center; padding: 3px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); }
.${X}seg button { min-width: 44px; min-height: 44px; padding: 0 12px; border: 0; border-radius: 7px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .88rem; font-weight: 600; cursor: pointer; transition: background-color .25s, color .25s; }
.${X}seg button:hover { background: var(--surface-low); }
.${X}seg button[aria-pressed="true"] { background: var(--surface-container); color: var(--primary); font-weight: 700; }
.${X}sep { flex: none; width: 1px; height: 22px; background: var(--outline-variant); transition: opacity .25s; }
.${X}seg .${X}sep:has(+ [aria-pressed="true"]), .${X}seg [aria-pressed="true"] + .${X}sep { opacity: 0; }

/* 4 afscheurstrook */
.${X}bon { max-width: 420px; padding-bottom: 12px; }
.${X}boven { padding: 12px; border: 1px solid var(--outline-variant); border-bottom: 2px dashed transparent; border-radius: 8px 8px 0 0; background: var(--surface-lowest); font-size: .9rem; transition: border-color .3s; }
.${X}onder { position: relative; transform-origin: 0 0; transition: transform .55s cubic-bezier(.2,.8,.2,1); }
.${X}strook { margin: 0; padding: 14px 12px 12px; border: 1px solid var(--outline-variant); border-top: 2px dashed #9db8fa; border-radius: 0 0 8px 8px; background: var(--surface-low); font-size: .88rem; overflow-wrap: anywhere; }
.${X}strook p { margin: 2px 0 0; }
.${X}schaar { position: absolute; top: -10px; left: 10px; padding: 0 4px; background: var(--surface-lowest); color: var(--primary); }
.${X}afscheur:has(button[aria-pressed="true"]) .${X}onder { transform: translateY(8px) rotate(-1.2deg); }
.${X}afscheur:has(button[aria-pressed="true"]) .${X}boven { border-bottom-color: #9db8fa; }
.${X}afscheur .${X}uit-aan { display: none; }
.${X}afscheur:has(button[aria-pressed="true"]) .${X}uit-aan { display: inline; }
.${X}afscheur:has(button[aria-pressed="true"]) .${X}uit-uit { display: none; }

/* 5 markering voor ongelezen meldingen */
.${X}meld { display: grid; gap: 0; margin: 0; padding: 0; list-style: none; font-size: .9rem; }
.${X}meld > li { display: flex; align-items: flex-start; gap: 10px; padding: 9px 0; min-width: 0; overflow-wrap: anywhere; }
.${X}meld > li.${X}markering { align-items: center; padding: 4px 0; color: var(--secondary); font-size: .8rem; font-weight: 700; transition: color .4s; }
.${X}markering::before, .${X}markering::after { content: ""; flex: 1 1 0; min-width: 12px; height: 1px; background: currentColor; opacity: .55; }
.${X}markering > span { flex: 0 1 auto; min-width: 0; padding: 2px 10px; border-radius: 999px; background: var(--surface-container); }
.${X}punt { flex: none; width: 8px; height: 8px; margin-top: .5em; border-radius: 50%; background: var(--secondary); transition: opacity .4s, transform .4s; }
.${X}vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.${X}ong:has(button[aria-pressed="true"]) .${X}markering { color: var(--on-surface-variant); }
.${X}ong:has(button[aria-pressed="true"]) .${X}markering > span { background: var(--surface-low); }
.${X}ong:has(button[aria-pressed="true"]) .${X}punt { opacity: 0; transform: scale(.3); }
.${X}ong .${X}uit-aan { display: none; }
.${X}ong:has(button[aria-pressed="true"]) .${X}uit-aan { display: inline; }
.${X}ong:has(button[aria-pressed="true"]) .${X}vh { display: none; }
.${X}ong:has(button[aria-pressed="true"]) .${X}uit-uit { display: none; }

/* 6 tussenvoegen op de lijn */
.${X}regels { display: grid; gap: 0; margin: 0; padding: 0; list-style: none; font-size: .9rem; }
.${X}regels > li:not(.${X}tus) { min-width: 0; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); overflow-wrap: anywhere; }
.${X}regels > li.${X}nieuw { border-style: dashed; border-color: #9db8fa; background: #f7f9ff; animation: im-x-scheidingslijn-in .35s cubic-bezier(.2,.8,.2,1) both; }
.${X}tus { display: flex; align-items: center; gap: 8px; height: 30px; margin: 0; }
.${X}tus::before, .${X}tus::after { content: ""; flex: 1 1 0; height: 1px; background: var(--outline-variant); transition: background-color .25s; }
.${X}plus { position: relative; flex: none; display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: 1px solid var(--outline); border-radius: 50%; background: var(--surface-lowest); color: var(--primary); cursor: pointer; transition: transform .3s cubic-bezier(.2,.8,.2,1), background-color .2s; }
.${X}plus::after { content: ""; position: absolute; inset: -8px; }
.${X}plus:hover { background: var(--surface-container); transform: scale(1.12); }
.${X}plus[aria-disabled="true"] { opacity: .4; cursor: default; transform: none; }
.${X}tus:has(.${X}plus:hover:not([aria-disabled="true"])), .${X}tus:has(.${X}plus:focus-visible) { --lijn: #6f93ec; }
.${X}tus:has(.${X}plus:hover:not([aria-disabled="true"]))::before, .${X}tus:has(.${X}plus:hover:not([aria-disabled="true"]))::after, .${X}tus:has(.${X}plus:focus-visible)::before, .${X}tus:has(.${X}plus:focus-visible)::after { background: #6f93ec; }

/* 7 versleepbare scheiding */
.${X}splitwrap { container-type: inline-size; width: 100%; max-width: 640px; min-width: 0; }
.im-grid > .im-state:has(.${X}splitwrap) { grid-column: 1 / -1; }
.${X}split { --p: 40; --x-stapel: 0; display: grid; grid-template-columns: calc(var(--p) * 1%) 12px minmax(0, 1fr); height: 200px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); overflow: hidden; }
.${X}pane { min-width: 0; min-height: 0; padding: 10px 12px; overflow: auto; font-size: .85rem; overflow-wrap: break-word; }
.${X}pane h5 { margin: 0 0 6px; font-size: .78rem; font-weight: 700; color: var(--primary); text-transform: uppercase; letter-spacing: .05em; }
.${X}pane ul { margin: 0; padding: 0; list-style: none; }
.${X}pane li { padding: 4px 0; }
.${X}pane p { margin: 0; color: var(--on-surface-variant); }
.${X}grip { position: relative; z-index: 1; margin: 0 -16px; padding: 0 16px; touch-action: none; cursor: col-resize; background: linear-gradient(var(--outline-variant), var(--outline-variant)) center / 1px 100% no-repeat; transition: background-color .2s; outline: none; }
.${X}grip::after { content: ""; position: absolute; top: 50%; left: 50%; width: 4px; height: 28px; margin: -14px 0 0 -2px; border-radius: 2px; background: #9db8fa; transition: background-color .2s, transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}grip:hover::after, .${X}grip:focus-visible::after, .${X}grip[data-sleep]::after { background: var(--secondary); transform: scaleY(1.25); }
.${X}grip:focus-visible::before { content: ""; position: absolute; inset: 0 16px; border-radius: 4px; outline: 3px solid var(--secondary); outline-offset: 0; }
@container (max-width: 419px) {
  .${X}split { --x-stapel: 1; grid-template-columns: minmax(0, 1fr); grid-template-rows: calc(var(--p) * 1%) 12px minmax(0, 1fr); height: 280px; }
  .${X}grip { margin: -16px 0; padding: 16px 0; cursor: row-resize; background: linear-gradient(var(--outline-variant), var(--outline-variant)) center / 100% 1px no-repeat; }
  .${X}grip::after { width: 28px; height: 4px; margin: -2px 0 0 -14px; }
  .${X}grip:focus-visible::before { inset: 16px 0; }
  .${X}grip:hover::after, .${X}grip:focus-visible::after, .${X}grip[data-sleep]::after { transform: scaleX(1.25); }
}

/* 8 afsluitlijnen: enkel en dubbel */
.${X}tabel { width: 100%; border-collapse: collapse; font-size: .9rem; }
.${X}tabel caption { padding: 0 0 6px; text-align: left; font-size: .78rem; font-weight: 700; color: var(--primary); text-transform: uppercase; letter-spacing: .05em; }
.${X}tabel th, .${X}tabel td { padding: 8px 0; text-align: left; font-weight: 400; }
.${X}tabel td { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
.${X}tabel tr.${X}som th, .${X}tabel tr.${X}som td { position: relative; padding-top: 10px; font-weight: 700; }
.${X}tabel tr.${X}som th::before, .${X}tabel tr.${X}som td::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 1px; background: var(--on-surface-variant); }
.${X}tabel tr.${X}som td { padding-bottom: 12px; }
.${X}tabel tr.${X}som th { padding-bottom: 12px; }
.${X}tabel tr.${X}som th::after, .${X}tabel tr.${X}som td::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 0; border-top: 1.5px dashed #6f93ec; }
.${X}tabel tr.${X}som th::after { bottom: 0; }
.${X}tabel .${X}tweede { position: absolute; left: 0; right: 0; bottom: 4px; height: 0; border-top: 1.5px solid var(--on-surface-variant); transform: scaleX(0); transform-origin: 0 50%; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.${X}fin:has(button[aria-pressed="true"]) .${X}tabel tr.${X}som th::after, .${X}fin:has(button[aria-pressed="true"]) .${X}tabel tr.${X}som td::after { border-top: 1.5px solid var(--on-surface-variant); }
.${X}fin:has(button[aria-pressed="true"]) .${X}tweede { transform: none; }
.${X}fin .${X}uit-aan { display: none; }
.${X}fin:has(button[aria-pressed="true"]) .${X}uit-aan { display: inline; }
.${X}fin:has(button[aria-pressed="true"]) .${X}uit-uit { display: none; }
.${X}fin .${X}btn { margin-top: 10px; }

@media (prefers-reduced-motion: reduce) {
  .${X}kop button svg, .${X}seg button, .${X}sep, .${X}onder, .${X}boven, .${X}markering, .${X}punt, .${X}plus, .${X}tus::before, .${X}tus::after, .${X}grip, .${X}grip::after, .${X}tweede { transition: none; }
}
`;

export const js = `(() => {
  const X = "${X}", N = "${N}";
  const alle = (el, s) => Array.from(el.querySelectorAll(s));
  const herstart = (el) => { el.classList.add(X + "herstart"); void el.offsetWidth; el.classList.remove(X + "herstart"); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("button");
    if (!t) return;
    // 1 inlogmethode kiezen: de lijn tekent zich opnieuw
    const teken = t.closest("." + X + "teken");
    if (teken && t.hasAttribute("aria-pressed")) {
      alle(teken, "button[aria-pressed]").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      const st = teken.querySelector("." + X + "status");
      if (st) st.textContent = "Gekozen: " + t.dataset.naam + ". De demo logt niet in.";
      herstart(teken);
      return;
    }
    // 2 eerdere facturen tonen of verbergen
    const oud = t.closest("." + X + "oud");
    if (oud && t.hasAttribute("aria-controls")) {
      const open = t.getAttribute("aria-expanded") !== "true";
      t.setAttribute("aria-expanded", String(open));
      const doel = document.getElementById(t.getAttribute("aria-controls"));
      if (doel) doel.hidden = !open;
      const tekst = t.querySelector("span");
      if (tekst) tekst.textContent = open ? "Eerdere verbergen" : "Eerdere facturen (2)";
      return;
    }
    // 3 segmentknoppen
    const seg = t.closest("." + X + "seg");
    if (seg) {
      alle(seg, "button").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      const st = seg.parentNode.querySelector("." + X + "status");
      if (st) st.textContent = "Weergave: " + t.dataset.naam;
      return;
    }
    // 6 regel tussenvoegen
    if (t.classList.contains(X + "plus")) {
      const lijst = t.closest("." + X + "regels");
      if (!lijst || t.getAttribute("aria-disabled") === "true") return;
      const st = lijst.parentNode.querySelector("." + X + "status");
      const n = lijst.querySelectorAll("." + X + "nieuw").length;
      const li = document.createElement("li");
      li.className = X + "nieuw";
      li.textContent = "Nieuwe regel (concept, nog leeg)";
      t.closest("li").after(li);
      const nu = n + 1;
      if (nu >= 3) alle(lijst, "." + X + "plus").forEach((b) => b.setAttribute("aria-disabled", "true"));
      if (st) st.textContent = nu >= 3 ? "Drie conceptregels toegevoegd; meer kan in de demo niet. Er is niets geboekt." : "Conceptregel toegevoegd. Er is niets geboekt.";
    }
  });

  // Herstel van de demo van variant 6 bij Opnieuw afspelen.
  document.addEventListener("im-herspeel", (e) => {
    alle(e.target, "." + X + "regels").forEach((lijst) => {
      alle(lijst, "." + X + "nieuw").forEach((li) => li.remove());
      alle(lijst, "." + X + "plus").forEach((b) => b.removeAttribute("aria-disabled"));
      const st = lijst.parentNode.querySelector("." + X + "status");
      if (st) st.textContent = "";
    });
    const teken = e.target.querySelector("." + X + "teken");
    if (teken) herstart(teken);
  });

  // Menu in toestand 5: pijltoetsen, Home en End.
  document.addEventListener("keydown", (e) => {
    const m = e.target.closest && e.target.closest("." + N + "menu");
    if (!m) return;
    const items = alle(m, '[role="menuitem"]');
    const i = items.indexOf(e.target);
    if (i < 0) return;
    let j = -1;
    if (e.key === "ArrowDown") j = (i + 1) % items.length;
    else if (e.key === "ArrowUp") j = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = items.length - 1;
    if (j < 0) return;
    e.preventDefault();
    items.forEach((b) => { b.tabIndex = -1; });
    items[j].tabIndex = 0;
    items[j].focus();
  });

  // De verticale scheiding wordt horizontaal als de rij stapelt (toestand 3 en 6).
  const orientatie = new ResizeObserver((lijst) => {
    const meet = [];
    for (const r of lijst) {
      const rij = r.target.querySelector("." + N + "rij");
      if (rij) meet.push([rij, getComputedStyle(rij).flexDirection === "column"]);
    }
    meet.forEach(([rij, stapel]) => alle(rij, '[role="separator"]').forEach((s) => s.setAttribute("aria-orientation", stapel ? "horizontal" : "vertical")));
  });
  alle(document, "." + N + "groep").forEach((g) => orientatie.observe(g));

  // 7 versleepbare scheiding (windowsplitter): pointer en toetsenbord.
  alle(document, "." + X + "split").forEach((sp) => {
    const grip = sp.querySelector("." + X + "grip");
    if (!grip) return;
    const MIN = 30, MAX = 70;
    let p = Number(grip.getAttribute("aria-valuenow")) || 40, gepland = false, stapel = false;
    const zet = (v) => {
      p = Math.max(MIN, Math.min(MAX, Math.round(v)));
      sp.style.setProperty("--p", String(p));
      grip.setAttribute("aria-valuenow", String(p));
      grip.setAttribute("aria-valuetext", "Boekingen " + p + " procent");
    };
    const lees = () => {
      stapel = getComputedStyle(sp).getPropertyValue("--x-stapel").trim() === "1";
      grip.setAttribute("aria-orientation", stapel ? "horizontal" : "vertical");
    };
    new ResizeObserver(lees).observe(sp);
    lees(); zet(p);
    grip.addEventListener("keydown", (e) => {
      const min = stapel ? "ArrowUp" : "ArrowLeft", plus = stapel ? "ArrowDown" : "ArrowRight";
      let v = null;
      if (e.key === min) v = p - 5; else if (e.key === plus) v = p + 5;
      else if (e.key === "Home") v = MIN; else if (e.key === "End") v = MAX;
      if (v === null) return;
      e.preventDefault(); zet(v);
    });
    let ev = null;
    const schrijf = () => {
      gepland = false;
      if (!ev) return;
      const r = sp.getBoundingClientRect();
      zet((stapel ? (ev.clientY - r.top) / r.height : (ev.clientX - r.left) / r.width) * 100);
    };
    grip.addEventListener("pointerdown", (e) => {
      grip.setPointerCapture(e.pointerId);
      grip.setAttribute("data-sleep", "");
      grip.focus({ preventScroll: true });
      ev = e;
    });
    grip.addEventListener("pointermove", (e) => {
      if (!grip.hasAttribute("data-sleep")) return;
      ev = e;
      if (!gepland) { gepland = true; requestAnimationFrame(schrijf); }
    });
    const klaar = () => { grip.removeAttribute("data-sleep"); ev = null; };
    grip.addEventListener("pointerup", klaar);
    grip.addEventListener("pointercancel", klaar);
  });
})();`;

const tekst = (inhoud) => `<div class="${N}tekst">${inhoud}</div>`;

export const sectie = {
  titel: "Scheidingslijn",
  doel: "Een horizontale of verticale lijn die twee delen van een scherm scheidt, optioneel met een label in het midden (bijvoorbeeld \"of\"). Nog geen component in packages/ui; nu staat de scheiding in 2 bestanden als losse `<hr>` met eigen klassen (apps/web/src/paginas/BeveiligingPagina.tsx, apps/web/src/paginas/Emailinstellingen.tsx) en elders meestal als `border-t` op het volgende element. Een verticale scheiding komt wel voor, maar los gebouwd: als `w-px`-span met `aria-hidden` in de commandobalk (apps/web/src/app/Frame.tsx, onder het `sm`-breekpunt verborgen) en als `border-l` tussen segmentknoppen (apps/web/src/paginas/cloud/Demo.tsx). Een scheiding met label komt in onze code niet voor; die is opgenomen omdat ze in de gangbare ontwerpsystemen standaard is. Onderscheid van het binnenvak: dat is een omlijnd vlak, dit is alleen een lijn.",
  props: [
    ["richting", "'horizontaal' | 'verticaal'", "Standaard `horizontaal`. Verticaal is bedoeld tussen knoppen of velden op één regel en wordt horizontaal als de rij stapelt."],
    ["label", "string", "Optionele tekst in het midden, bijvoorbeeld `of`. De scheiding krijgt dan `role=\"separator\"` met `aria-label`; de zichtbare tekst is dan versiering voor de schermlezer."],
    ["decoratief", "boolean", "Standaard `false`. Bij `true` is de lijn alleen versiering (`aria-hidden`) en niet als scheiding aangekondigd."],
    ["inspringing", "'geen' | 'inspringen'", "Een lijn over de volle breedte van een kaart of een lijn binnen de opvulling. Standaard `inspringen`."],
    ["className", "string", "Extra klassen voor de ruimte eromheen (marge); de lijn zelf blijft 1px in de neutrale randkleur."],
  ],
  staten: [
    staat(
      "Horizontaal",
      tekst(`<p>Factuur 2026-0142 is verzonden op 3 november 2026.</p><hr class="${N}hr"><p>De betaling wordt binnen de afgesproken termijn verwacht.</p>`),
      "Een echte `hr`: de schermlezer meldt een scheiding en de lijn neemt de breedte van de ouder. Gebruik hem alleen als de inhoud boven en onder echt een eigen onderwerp heeft.",
    ),
    staat(
      "Met label \"of\"",
      tekst(`<button type="button" class="${N}btn ${N}vol">Doorgaan met wachtwoord</button>${labelLijn("of")}<button type="button" class="${N}btn ${N}vol">Doorgaan met toegangssleutel</button>`),
      "De lijn loopt links en rechts van het label door; `role=\"separator\"` met `aria-label=\"of\"`, de zichtbare tekst is `aria-hidden` zodat de naam niet dubbel wordt voorgelezen.",
    ),
    staat(
      "Verticaal tussen twee knoppen",
      `<div class="${N}groep ${N}breed"><div class="${N}rij"><button type="button" class="${N}btn">Concept bewaren</button><span class="${N}v" role="separator" aria-orientation="vertical"></span><button type="button" class="${N}btn">Controleren</button></div></div>`,
      "Een lijn van 1px tussen twee knoppen op één regel, met `aria-orientation=\"vertical\"`. Is de rij smaller dan 280px, dan stapelen de knoppen en wordt de lijn horizontaal (zie ook de telefoonvorm).",
    ),
    staat(
      "In een kaart",
      `<div class="${N}kaart"><section class="${N}sec"><h4>Bankkoppeling</h4><p>Laatste import: 12 november 2026.</p></section><hr class="${N}hr"><section class="${N}sec"><h4>Afschriften</h4><p>Open voorstellen: 7.</p><hr class="${N}hr ${N}in"><p>Laatste bedrag: ${eur("1.210,00")}</p></section></div>`,
      "Tussen kop en inhoud loopt de lijn over de volle breedte van de kaart; binnen een onderdeel springt hij in met de opvulling. De lijn voegt geen eigen marge toe aan de rand van de kaart.",
    ),
    staat(
      "In een menu",
      `<div class="${N}menu" role="menu" aria-label="Acties bij factuur 2026-0142"><button type="button" role="menuitem" tabindex="0" class="${N}item">Bekijken</button><button type="button" role="menuitem" tabindex="-1" class="${N}item">Dupliceren</button><div role="separator"></div><button type="button" role="menuitem" tabindex="-1" class="${N}item">Exporteren als pdf</button><div role="separator"></div><button type="button" role="menuitem" tabindex="-1" class="${N}item ${N}gevaar">Concept verwijderen</button></div>`,
      "Binnen `role=\"menu\"` groepeert de scheiding de acties: veilig, exporteren, verwijderen. Pijltoetsen, Home en End verplaatsen de focus en de scheiding wordt overgeslagen.",
    ),
    staat(
      "Telefoonvorm (320px)",
      `<div class="${N}tel"><div class="${N}groep"><div class="${N}rij"><button type="button" class="${N}btn">Concept bewaren</button><span class="${N}v" role="separator" aria-orientation="vertical"></span><button type="button" class="${N}btn">Controleren</button></div></div>${labelLijn("of")}<button type="button" class="${N}btn ${N}vol">Opnieuw beginnen</button></div>`,
      "Op een smalle rij stapelen de knoppen en wordt de verticale lijn een horizontale; het script zet dan ook `aria-orientation` op `horizontal`. Het label blijft in het midden en breekt niet af.",
    ),
    staat(
      "Alleen versiering",
      tekst(`<p>Het eerste deel van het verslag gaat over de bankkoppeling.</p><div class="${N}sier" aria-hidden="true"><span></span></div><p>Het tweede deel gaat over de btw-aangifte.</p>`),
      "Drie puntjes tussen alinea's zijn geen scheiding van de inhoud: `aria-hidden` en geen `role=\"separator\"`, zodat een schermlezer er niets over zegt.",
    ),
  ],
  verbeterpunten: [
    "Eén component vervangt de losse `<hr>`-varianten (elk met eigen marge en randkleur) en de `border-t`-scheidingen, zodat dikte, kleur en ruimte overal gelijk zijn.",
    "`label` en `richting` leggen vast wanneer een scheiding een echte `role=\"separator\"` is en wanneer zij versiering is, in plaats van dat elk scherm dat zelf bedenkt.",
    "De verticale lijn bestaat nu als losse `w-px`-span die op een smal scherm verdwijnt (Frame.tsx) en de lijn met label bestaat niet; het component geeft ze dezelfde opbouw en het stapelgedrag op een smalle telefoon (de lijn wordt horizontaal in plaats van te verdwijnen), zodat knoppen niet per scherm anders afbreken.",
  ],
};

const status = (t = "") => `<p class="${X}status" role="status">${t}</p>`;

export const varianten = [
  variant(
    "Lijn tekent zich vanuit het label",
    `<div class="${X}vol ${X}teken"><button type="button" class="${X}btn" aria-pressed="true" data-naam="wachtwoord">Doorgaan met wachtwoord</button>${labelLijn("of")}<button type="button" class="${X}btn" aria-pressed="false" data-naam="toegangssleutel">Doorgaan met toegangssleutel</button>${status("Gekozen: wachtwoord. De demo logt niet in.")}</div>`,
    "Het label verschijnt eerst en de zachtblauwe lijn groeit er links en rechts vanuit. Kiest u de andere methode, dan tekent de lijn zich opnieuw; ook *Opnieuw afspelen* doet dat. Zonder beweging staat de lijn direct vol.",
  ),
  variant(
    "Tijdscheiding met uitklap",
    `<div class="${X}vol ${X}oud"><ul class="${X}lijst" aria-label="Recente facturen"><li><span>2026-0142 · Voorbeeld Bouw B.V.</span>${eur("1.210,00")}</li><li><span>2026-0139 · Voorbeeld Groep</span>${eur("480,00")}</li></ul><div class="${X}kop"><button type="button" aria-expanded="false" aria-controls="im-x-scheidingslijn-oud"><span>Eerdere facturen (2)</span>${pijl}</button></div><ul class="${X}lijst ${X}oudlijst" id="im-x-scheidingslijn-oud" aria-label="Eerdere facturen" hidden><li><span>2025-0311 · Voorbeeld Groep</span>${eur("2.360,50")}</li><li><span>2025-0287 · Voorbeeld Bouw B.V.</span>${eur("99,95")}</li></ul></div>`,
    "De lijn vervaagt aan de uiteinden en draagt een knop met `aria-expanded` en `aria-controls`: onder de lijn staat het oudere deel van de lijst, verborgen tot u het opent. Het bedrag blijft bij het euroteken.",
  ),
  variant(
    "Segmentknoppen met wijkende lijn",
    `<div class="${X}vol"><div class="${X}seg" role="group" aria-label="Weergave van het overzicht"><button type="button" aria-pressed="false" data-naam="per dag">Dag</button><span class="${X}sep" aria-hidden="true"></span><button type="button" aria-pressed="false" data-naam="per week">Week</button><span class="${X}sep" aria-hidden="true"></span><button type="button" aria-pressed="true" data-naam="per maand">Maand</button><span class="${X}sep" aria-hidden="true"></span><button type="button" aria-pressed="false" data-naam="per jaar">Jaar</button></div>${status("Weergave: per maand")}</div>`,
    "Tussen de segmenten staat een verticale lijn; naast de gekozen knop verdwijnt zij zacht, zodat de gekozen knop als één vlak leest. De keuze staat ook in `aria-pressed` en in de tekst eronder.",
  ),
  variant(
    "Afscheurstrook",
    `<div class="${X}vol ${X}afscheur"><div class="${X}bon"><div class="${X}boven"><strong>Factuur 2026-0142</strong><br>Voorbeeld Bouw B.V. · totaal ${eur("1.210,00")}</div><div class="${X}onder">${schaar}<div class="${X}strook"><strong>Betaalstrook</strong><p>Rekening<br>NL00&nbsp;TEST&nbsp;0123&nbsp;4567&nbsp;89</p><p>Kenmerk 2026-0142</p></div></div></div><button type="button" class="${X}btn" aria-pressed="false" data-im-wissel><span class="${X}uit-uit">Strook losmaken</span><span class="${X}uit-aan">Strook weer vastzetten</span></button>${status("")}</div>`,
    "De stippellijn met schaar is de perforatie van een factuur; losmaken laat de strook zacht naar beneden kantelen. Een rustig beeld van wat de lijn betekent; er wordt niets verstuurd of geboekt.",
  ),
  variant(
    "Markering voor ongelezen meldingen",
    `<div class="${X}vol ${X}ong"><ul class="${X}meld" aria-label="Meldingen"><li>Afschrift november is ingelezen.</li><li>Btw-aangifte van het derde kwartaal staat klaar als concept.</li><li class="${X}markering"><span><span class="${X}uit-uit">Nieuw (2)</span><span class="${X}uit-aan">Alles gelezen</span></span></li><li><span class="${X}punt" aria-hidden="true"></span><span><span class="${X}vh">Nieuw: </span>Voorstel van de assistent: bankmutatie bij factuur 2026-0142.</span></li><li><span class="${X}punt" aria-hidden="true"></span><span><span class="${X}vh">Nieuw: </span>Herinnering: factuur 2026-0131 is 14 dagen verlopen.</span></li></ul><button type="button" class="${X}btn" aria-pressed="false" data-im-wissel>Markeer als gelezen</button></div>`,
    "De accentlijn met label scheidt gelezen van nieuwe meldingen; na *Markeer als gelezen* wordt de lijn neutraal en verdwijnen de punten. De assistent stelt alleen voor; de nieuwe meldingen zijn ook voor een schermlezer als nieuw herkenbaar.",
  ),
  variant(
    "Tussenvoegen op de lijn",
    `<div class="${X}vol"><ul class="${X}regels" aria-label="Factuurregels (concept)"><li>Advies en voorbereiding</li><li class="${X}tus"><button type="button" class="${X}plus" aria-label="Regel hier tussenvoegen">${plus}</button></li><li>Uitvoering werkzaamheden</li></ul>${status("")}</div>`,
    "Een ronde knop op de lijn voegt op die plek een conceptregel toe (hoogstens drie in de demo). De lijn kleurt blauw bij aanwijzen en bij focus; de knop heeft een aanraakvlak van 44px. De demo boekt niets.",
  ),
  variant(
    "Versleepbare scheiding",
    `<div class="${X}vol ${X}splitwrap"><div class="${X}split" style="--p:40"><div class="${X}pane" id="im-x-scheidingslijn-links"><h5>Boekingen</h5><ul><li>Verkoop</li><li>Inkoop</li><li>Bank</li></ul></div><div class="${X}grip" role="separator" tabindex="0" aria-orientation="vertical" aria-valuenow="40" aria-valuemin="30" aria-valuemax="70" aria-valuetext="Boekingen 40 procent" aria-label="Verdeling tussen boekingen en details" aria-controls="im-x-scheidingslijn-links"></div><div class="${X}pane"><h5>Details</h5><p>Kies links een soort boeking. Versleep de lijn of gebruik de pijltoetsen.</p></div></div></div>`,
    "Een echte windowsplitter: `role=\"separator\"` met `tabindex`, `aria-valuenow` en pijltoetsen (Home en End naar de uitersten). Op een smalle breedte staan de vlakken onder elkaar en verdeelt de lijn de hoogte.",
  ),
  variant(
    "Afsluitlijnen: enkel en dubbel",
    `<div class="${X}vol ${X}fin"><table class="${X}tabel"><caption>Resultaat november 2026</caption><tbody><tr><th scope="row">Omzet</th><td>${eur("12.450,00")}</td></tr><tr><th scope="row">Kosten</th><td>${eur("8.120,50")}</td></tr><tr class="${X}som"><th scope="row">Resultaat<span class="${X}tweede" aria-hidden="true"></span></th><td>${eur("4.329,50")}<span class="${X}tweede" aria-hidden="true"></span></td></tr></tbody></table><button type="button" class="${X}btn" aria-pressed="false" data-im-wissel>Toon als definitief</button>${status(`<span class="${X}uit-uit">Concept: stippellijn, er is niets vastgelegd.</span><span class="${X}uit-aan">Definitief getoond: dubbele lijn. De demo legt niets vast.</span>`)}</div>`,
    "Boekhouders trekken een enkele lijn boven een som en een dubbele eronder. Concept toont een stippellijn; *Toon als definitief* trekt de tweede lijn. De bedragen staan vast; de demo rekent en boekt niets.",
  ),
];
