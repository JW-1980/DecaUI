// Sectie Codeveld (bestaand component in packages/ui/src/componenten/Codeveld.tsx, export Codeveld).
// Ontwerpverkenning (CLAUDE.md §2.1): de toestanden tonen het echte gedrag van de code, de varianten zijn een laag erop.
// Eén echt invoerveld (geen zes losse vakjes): label met for/id, aria-describedby naar hulp, fout en status, aria-invalid bij een fout.
// De voorbeeldcode 482915 is verzonnen en alleen bedoeld voor deze catalogus.
import { variant, staat } from "../runtime.mjs";

const N = "nw-codeveld-";
const X = "im-x-codeveld-";
let teller = 0;

const infoIcoon = `<svg class="${N}ic" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="currentColor"><path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm0 3a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1Zm0 11a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`;

// Eén codeveld zoals de component het opbouwt: labelregel (label, badge), input, hulp, fout.
// `onder` staat direct onder het veld, `na` aan het eind; `omhul` plaatst het veld in een eigen laag.
const cv = (label, o = {}) => {
  const { pre = N, waarde = "", hulp = "", fout = "", uit = false, lengte = 6, cls = "", wrap = "", attrs = "", im = "numeric", beschr = [], onder = "", na = null, omhul = null } = o;
  const id = `${pre}${++teller}`;
  const d = [hulp ? `${id}-hulp` : "", fout ? `${id}-fout` : "", ...beschr.map((s) => `${id}-${s}`)].filter(Boolean).join(" ");
  const inp = `<input id="${id}" name="code" type="text" inputmode="${im}" pattern="[0-9]*" autocomplete="one-time-code" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="${lengte}" data-cv data-cv-len="${lengte}" class="${N}vak ${cls}" value="${waarde}"${uit ? " disabled" : ""}${fout ? ' aria-invalid="true"' : ""}${d ? ` aria-describedby="${d}"` : ""}${attrs ? " " + attrs : ""}>`;
  return `<div class="${N}root ${wrap}"><div class="${N}kop"><label for="${id}" class="${N}label">${label}</label>${fout ? `<span class="${N}badge">Ongeldige invoer</span>` : ""}</div>${omhul ? omhul(inp, id) : inp}${onder}${hulp ? `<p id="${id}-hulp" class="${N}hulp">${hulp}</p>` : ""}${fout ? `<p id="${id}-fout" class="${N}fout" role="alert">${infoIcoon}<span>${fout}</span></p>` : ""}${na ? na(id) : ""}</div>`;
};

// Codeveld met groepen (`groepen`): een rooster van vakjes, één per groep, de controlegroep als laatste. Statisch voorbeeld:
// alleen de bouw en de toestanden; het gedrag (plakken, verspringen, Backspace) staat in de tests van het onderdeel.
// De voorbeeldsleutel is verzonnen, zonder I, L, O en U.
const SLEUTEL = ["7K3M", "Q9XA", "4TRD", "H2WZ", "6BNP", "C8EV", "J5FG", "1YSQ", "R3K9"];
const groepenHtml = (label, { waarden = SLEUTEL, ongeldig = [], hulp = "", uit = false, controle = true, patroon = "[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]*" } = {}) => {
  const id = `${N}g${++teller}`;
  const vakken = waarden.map((_, i) => {
    const ctl = controle && i === waarden.length - 1;
    const naam = ctl ? "Controlegroep" : `Groep ${i + 1}`;
    return `<div class="${N}gvak"><label for="${id}-${i}" class="${N}glabel">${naam}</label><input id="${id}-${i}" name="code-${i + 1}" type="text" inputmode="text" pattern="${patroon}" autocomplete="${i === 0 ? "one-time-code" : "off"}" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="4" size="4" class="${N}vak ${N}gin"${uit ? " disabled" : ""}${ongeldig.includes(i) ? ' aria-invalid="true"' : ""} value="${waarden[i] ?? ""}"></div>`;
  }).join("");
  return `<div class="${N}groepen" role="group" aria-labelledby="${id}-l"${hulp ? ` aria-describedby="${id}-h"` : ""}><p id="${id}-l" class="${N}gkop">${label}</p><div class="${N}graster">${vakken}</div></div>${hulp ? `<p id="${id}-h" class="${N}hulp">${hulp}</p>` : ""}`;
};

const HEX = ["3F9A", "71C2", "08DE", "B4E5", "9A10", "C7F3", "552B", "E81D", "A0C4", "6E9F", "13B7", "D2A8", "F05E", "7C91", "4B36", "E2D0"];
const hexHtml = (label) => {
  const id = `${N}g${++teller}`;
  const vakken = HEX.map((w, i) => `<div class="${N}gvak"><label for="${id}-${i}" class="${N}glabel">Groep ${i + 1}</label><input id="${id}-${i}" name="werkomgevingscode-${i + 1}" type="text" inputmode="text" pattern="[0-9A-Fa-f]*" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="4" size="4" required aria-required="true" class="${N}vak ${N}gin" value="${w}"></div>`).join("");
  return `<div class="${N}groepen" role="group" aria-labelledby="${id}-l"><p id="${id}-l" class="${N}gkop">${label} <span class="${N}hulp">Verplicht</span></p><div class="${N}graster" style="grid-template-columns:repeat(4,minmax(0,1fr))">${vakken}</div></div>`;
};

export const css = `
.${N}root { min-width: 0; max-width: 20rem; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 8px; margin-bottom: 4px; }
.${N}label { font-size: .78rem; font-weight: 600; color: var(--on-surface); overflow-wrap: break-word; min-width: 0; }
.${N}badge { white-space: nowrap; border-radius: 999px; padding: 1px 8px; font-size: .72rem; font-weight: 600; color: var(--kritiek-tekst); background: var(--kritiek-vlak); }
.${N}vak { display: block; box-sizing: border-box; width: 100%; max-width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-low); color: var(--on-surface); font-family: var(--mono); font-size: 1.125rem; line-height: 1.5rem; font-weight: 600; letter-spacing: .4em; font-variant-numeric: tabular-nums; }
.${N}vak:focus-visible, .${N}focus { outline: 2px solid var(--secondary); outline-offset: 1px; background: var(--surface-lowest); }
.${N}vak[aria-invalid="true"] { border: 2px solid var(--error); background: var(--kritiek-vlak); padding: 0 11px; }
.${N}vak:disabled { cursor: not-allowed; background: var(--disabled); color: var(--on-disabled); }
.${N}hulp { margin: 4px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}fout { display: flex; align-items: flex-start; gap: 6px; margin: 4px 0 0; font-size: .78rem; color: var(--kritiek-tekst); overflow-wrap: break-word; }
.${N}fout span { min-width: 0; }
.${N}ic { flex: none; width: 16px; height: 16px; margin-top: 1px; }
.${N}raster { display: grid; gap: 12px; min-width: 0; }
.${N}smal { max-width: 300px; border: 1px dashed var(--outline-variant); border-radius: 8px; padding: 8px; }
.${N}log, .${N}status { margin: 8px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${N}log code { font-size: .78rem; }
.${N}status { display: flex; align-items: center; gap: 8px; }
.${N}acties { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.${N}acties [hidden] { display: none; }
.${N}acties .btn { min-width: 44px; padding: 0 12px; font-size: .82rem; }
.${N}spin { flex: none; width: 14px; height: 14px; border: 2px solid var(--outline-variant); border-top-color: var(--secondary); border-radius: 50%; animation: nw-codeveld-draai .8s linear infinite; }
@keyframes nw-codeveld-draai { to { transform: rotate(360deg); } }

/* Groepen */
.${N}groepen { min-width: 0; max-width: 46rem; }
.${N}gkop { margin: 0 0 8px; font-size: .78rem; font-weight: 600; color: var(--on-surface); }
.${N}graster { display: grid; grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr)); gap: 8px 12px; }
.${N}gvak { min-width: 0; }
.${N}glabel { display: block; margin-bottom: 4px; font-size: .72rem; font-weight: 600; color: var(--on-surface-variant); }
.${N}gin { letter-spacing: .15em; }
.${N}gin[aria-invalid="true"] { padding: 0 11px; }

/* ===== Varianten ===== */
.${X}vol { width: 100%; min-width: 0; max-width: 100%; display: flex; justify-content: center; }
.${X}vol > * { width: 100%; }
.${X}vol .${N}vak { transition: background-color .25s, border-color .25s, box-shadow .25s; }
.${X}vol .btn[hidden], .${X}hidden[hidden] { display: none; }
.${X}txt { margin: 6px 0 0; font-size: .78rem; color: var(--on-surface-variant); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }

/* 1. Voortgangslijn */
.${X}spoor { height: 3px; border-radius: 2px; margin-top: 6px; background: var(--outline-variant); overflow: hidden; }
.${X}vul { display: block; height: 100%; background: linear-gradient(90deg, #316bf3, #0051d5); transform-origin: left; transform: scaleX(var(--cv-p, 0)); transition: transform .4s cubic-bezier(.2, .8, .2, 1); }
figure[data-cv-vol] .${X}vul { background: var(--succes-tekst); }
figure[data-cv-vol] .${X}tel::after { content: " \\2713"; color: var(--succes-tekst); font-weight: 700; }

/* 2. Cijfers zetten zich */
.${X}wrap { position: relative; }
.${X}aan .${N}vak { color: transparent; caret-color: var(--primary); }
.${X}aan .${N}vak::selection { background: rgba(49, 107, 243, .22); }
.${X}spiegel { position: absolute; inset: 0; display: flex; align-items: center; padding: 0 13px; overflow: hidden; pointer-events: none; font-family: var(--mono); font-size: 1.125rem; line-height: 1.5rem; font-weight: 600; letter-spacing: .4em; font-variant-numeric: tabular-nums; }
.${X}c { color: var(--primary); display: inline-block; }
.${X}r { color: var(--outline); }
.${X}nw { animation: im-x-codeveld-pop .34s cubic-bezier(.2, .8, .2, 1) both; animation-delay: calc(var(--i, 0) * 45ms); }
@keyframes im-x-codeveld-pop { from { opacity: 0; transform: translateY(8px) scale(.85); } to { opacity: 1; transform: none; } }

/* 3. Verlopende code */
.${X}tijd { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
.${X}balk { flex: 1; min-width: 0; height: 4px; border-radius: 2px; background: var(--outline-variant); overflow: hidden; }
.${X}rest { display: block; height: 100%; background: linear-gradient(90deg, #316bf3, #0051d5); transform-origin: left; transform: scaleX(var(--cv-rest, 1)); transition: transform 1s linear; }
figure[data-cv-voorbij] .${X}rest { opacity: .3; }
.${X}tijdtekst { flex: none; font-size: .78rem; font-variant-numeric: tabular-nums; color: var(--on-surface-variant); }
.${X}verl { display: flex; align-items: flex-start; gap: 6px; margin: 6px 0 0; font-size: .78rem; color: var(--aandacht-tekst); overflow-wrap: anywhere; }
.${X}nieuw { margin-top: 4px; font-size: .82rem; }

/* 4 en 8. Telefoonvorm */
.${X}toestel { width: 100%; max-width: 300px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 22px; padding: 16px 14px 0; background: var(--surface-lowest); overflow: hidden; }
.${X}toestel .${N}root { max-width: none; padding-bottom: 14px; }
.${X}meld { display: flex; align-items: flex-start; gap: 6px; margin: -6px 0 12px; font-size: .78rem; color: var(--succes-tekst); overflow-wrap: anywhere; }
.${X}meld[hidden] { display: none; }
.${X}balkje { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin: 0 -14px; padding: 8px 12px; border-top: 1px solid var(--outline-variant); background: var(--surface-low); }
.${X}chip { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .82rem; cursor: pointer; transition: transform .2s, background-color .2s; }
.${X}chip:hover { background: var(--surface-container); }
.${X}chip:active { transform: scale(.97); }
.${X}chip b { font-family: var(--mono); letter-spacing: .12em; }
.${X}chip svg { flex: none; width: 16px; height: 16px; }
.${X}chip[hidden], .${X}balkje .btn[hidden] { display: none; }
.${X}toetsen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin: 0 -14px; padding: 10px 12px 12px; border-top: 1px solid var(--outline-variant); background: var(--surface-low); }
.${X}toets { min-height: 46px; padding: 0; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--on-surface); font-family: var(--mono); font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: transform .15s, background-color .15s; }
.${X}toets:hover { background: var(--surface-container); }
.${X}toets:active { transform: scale(.95); background: var(--surface-high); }
.${X}toets:focus-visible { outline: 2px solid var(--secondary); outline-offset: 1px; }
.${X}toets svg { width: 22px; height: 22px; }

/* 5. Controle met status */
.${X}ico { position: absolute; right: 10px; top: 50%; width: 22px; height: 22px; margin-top: -11px; pointer-events: none; }
.${X}ico > * { display: none; width: 22px; height: 22px; }
figure[data-cv-status="bezig"] .${X}ico .${X}i-bezig, figure[data-cv-status="ok"] .${X}ico .${X}i-ok, figure[data-cv-status="fout"] .${X}ico .${X}i-fout { display: block; }
.${X}i-bezig { border: 2px solid var(--outline-variant); border-top-color: var(--secondary); border-radius: 50%; box-sizing: border-box; animation: im-x-codeveld-draai .8s linear infinite; }
@keyframes im-x-codeveld-draai { to { transform: rotate(360deg); } }
.${X}i-ok { color: var(--succes-tekst); }
.${X}i-fout { color: var(--kritiek-tekst); }
.${X}controle .${N}vak { padding-right: 40px; }
figure[data-cv-status="fout"] .${X}controle { animation: im-x-codeveld-schud .38s cubic-bezier(.2, .8, .2, 1); }
@keyframes im-x-codeveld-schud { 0%, 100% { transform: none; } 20% { transform: translateX(-6px); } 40% { transform: translateX(5px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(2px); } }
figure[data-cv-status="ok"] .${N}vak { border-color: var(--succes-tekst); background: var(--succes-vlak); }
.${X}stat { display: block; margin: 6px 0 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
figure[data-cv-status="fout"] .${X}stat { color: var(--kritiek-tekst); }
figure[data-cv-status="ok"] .${X}stat { color: var(--succes-tekst); }

/* 6. Slot opent */
.${X}kaart { max-width: 20rem; border: 1px solid var(--outline-variant); border-radius: 12px; padding: 14px; background: var(--surface-lowest); }
.${X}kaart .${N}root { max-width: none; }
.${X}kopje { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.${X}slot { flex: none; width: 40px; height: 40px; padding: 8px; border-radius: 50%; background: var(--surface-container); color: var(--primary); }
.${X}slot * { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.${X}slot rect { fill: var(--surface-lowest); }
.${X}hang { transform-box: fill-box; transform-origin: 0 100%; transition: transform .5s cubic-bezier(.2, .8, .2, 1); }
figure[data-cv-vol] .${X}hang { transform: translateY(-3px) rotate(-30deg); }
figure[data-cv-vol] .${X}slot { background: var(--succes-vlak); color: var(--succes-tekst); }
.${X}titel { display: block; font-size: .86rem; font-weight: 700; color: var(--on-surface); }
.${X}sub { display: block; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.${X}kaart .${X}meld { margin: 8px 0 0; }

/* 7. Lichtrand */
.${X}rand { --mx: 50%; --my: 50%; padding: 2px; border-radius: 9px; background: var(--outline-variant); transition: box-shadow .3s, background-color .3s; }
.${X}rand:hover { background: radial-gradient(120px circle at var(--mx) var(--my), #316bf3, var(--outline-variant) 75%); }
.${X}rand .${N}vak { border: 0; border-radius: 7px; outline: none; }
.${X}rand:focus-within { background: linear-gradient(135deg, #316bf3, #7c3aed); box-shadow: 0 0 0 4px rgba(49, 107, 243, .14); outline: 2px solid var(--secondary); outline-offset: 2px; }
figure[data-cv-vol] .${X}rand, figure[data-cv-vol] .${X}rand:focus-within { background: linear-gradient(135deg, #34d399, #059669); box-shadow: 0 0 0 4px rgba(5, 150, 105, .14); }
`;

export const js = `(() => {
  const X = "${X}";
  const schoon = (t, n) => String(t).replace(/[^0-9]/g, "").slice(0, n);
  const lengteVan = (i) => Number(i.dataset.cvLen) || 6;
  const keren = (fig) => Number(fig.dataset.cvKeer || 0);

  function logSchrijf(fig, v, len) {
    const n = v.length;
    fig.querySelectorAll("[data-cv-log]").forEach((e) => {
      e.textContent = n === len
        ? 'onVolledig("' + v + '") aangeroepen (' + keren(fig) + '\\u00d7)'
        : n === 0 ? "Nog niets ingevuld; onVolledig niet aangeroepen."
        : "Nog " + (len - n) + (len - n === 1 ? " cijfer" : " cijfers") + "; onVolledig niet aangeroepen.";
    });
  }

  function spiegel(m, v, len) {
    const eerder = Number(m.dataset.n || 0);
    m.dataset.n = String(v.length);
    const f = document.createDocumentFragment();
    for (let i = 0; i < len; i++) {
      const s = document.createElement("span");
      if (i < v.length) {
        s.className = X + "c" + (i >= eerder ? " " + X + "nw" : "");
        if (i >= eerder) s.style.setProperty("--i", String(i - eerder));
        s.textContent = v[i];
      } else {
        s.className = X + "r";
        s.textContent = "\\u00b7";
      }
      f.appendChild(s);
    }
    m.replaceChildren(f);
  }

  const TEKST = {
    idle: "Voer de code uit uw authenticator-app in.",
    bezig: "Code wordt gecontroleerd\\u2026",
    ok: "Code geaccepteerd. De handeling gaat pas door na uw eigen bevestiging.",
    fout: "Deze code klopt niet. Wacht op de volgende code en probeer het opnieuw."
  };
  function stel(fig, s) {
    fig.dataset.cvStatus = s;
    const inp = fig.querySelector("input[data-cv]");
    fig.querySelectorAll("[data-cv-status-tekst]").forEach((e) => { e.textContent = TEKST[s]; });
    if (inp) { if (s === "fout") inp.setAttribute("aria-invalid", "true"); else inp.removeAttribute("aria-invalid"); }
  }

  function zet(inp, w, stil) {
    const len = lengteVan(inp);
    const v = schoon(w, len);
    if (inp.value !== v) inp.value = v;
    const fig = inp.closest("figure");
    if (!fig) return;
    const n = v.length, vol = n === len;
    if (fig.querySelector("[data-cv-controle]") && fig.dataset.cvStatus === "fout") stel(fig, "idle");
    fig.style.setProperty("--cv-p", String(n / len));
    fig.toggleAttribute("data-cv-vol", vol);
    fig.querySelectorAll("[data-cv-aftel]").forEach((e) => { e.textContent = n + " van " + len + " cijfers"; });
    fig.querySelectorAll("[data-cv-spiegel]").forEach((m) => spiegel(m, v, len));
    fig.querySelectorAll('[data-cv-actie="sug"]').forEach((e) => { e.hidden = vol; });
    fig.querySelectorAll('[data-cv-actie="wis"]').forEach((e) => { e.hidden = n === 0; });
    fig.querySelectorAll("[data-cv-meld]").forEach((e) => { e.hidden = !vol; });
    if (!vol) {
      inp.dataset.gemeld = "";
    } else if (inp.dataset.gemeld !== v && !inp.disabled) {
      inp.dataset.gemeld = v;
      fig.dataset.cvKeer = String(stil ? 1 : keren(fig) + 1);
      if (!stil) fig.dispatchEvent(new CustomEvent("cv-volledig", { bubbles: true, detail: { code: v } }));
    }
    logSchrijf(fig, v, len);
  }

  document.addEventListener("input", (e) => {
    const i = e.target;
    if (i.matches && i.matches("input[data-cv]")) zet(i, i.value);
  });
  document.addEventListener("paste", (e) => {
    const i = e.target;
    if (!(i.matches && i.matches("input[data-cv]"))) return;
    const t = e.clipboardData && e.clipboardData.getData("text");
    if (!t) return;
    e.preventDefault();
    zet(i, t);
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-cv-actie]");
    if (!b) return;
    const fig = b.closest("figure");
    const inp = fig && fig.querySelector("input[data-cv]");
    if (!inp || inp.disabled || inp.readOnly) return;
    const a = b.dataset.cvActie, t = b.dataset.cvTekst || "";
    if (a === "plak" || a === "sug") {
      fig.querySelectorAll("[data-cv-geplakt]").forEach((g) => {
        g.textContent = "Geplakt: \\u00ab" + t + "\\u00bb wordt " + schoon(t, lengteVan(inp)) + ".";
      });
      zet(inp, t);
      if (b.hidden) inp.focus({ preventScroll: true });
    } else if (a === "toets") zet(inp, inp.value + t);
    else if (a === "terug") zet(inp, inp.value.slice(0, -1));
    else if (a === "wis") { zet(inp, ""); inp.focus({ preventScroll: true }); }
    else if (a === "nieuw") { zet(inp, ""); herstelTijd(fig); }
  });

  // Variant 5: gesimuleerde controle van de code (alleen in deze catalogus; er wordt niets verstuurd).
  document.addEventListener("cv-volledig", (e) => {
    const fig = e.target;
    if (!fig.querySelector("[data-cv-controle]")) return;
    const inp = fig.querySelector("input[data-cv]");
    stel(fig, "bezig");
    inp.readOnly = true;
    clearTimeout(fig._cvT);
    fig._cvT = setTimeout(() => {
      const goed = e.detail.code === "482915";
      inp.readOnly = goed;
      stel(fig, goed ? "ok" : "fout");
      if (!goed) inp.focus({ preventScroll: true });
    }, 900);
  });

  // Variant 3: een code is kort geldig; de teller loopt alleen als de figuur in beeld is.
  const TIJD = 30;
  function tekenTijd(fig) {
    const el = fig.querySelector("[data-cv-timer]");
    if (!el) return;
    const rest = fig._cvRest;
    fig.style.setProperty("--cv-rest", String(rest / TIJD));
    fig.toggleAttribute("data-cv-voorbij", rest === 0);
    const t = fig.querySelector("[data-cv-tijdtekst]");
    if (t) t.textContent = rest > 0 ? "nog " + rest + " s" : "verlopen";
    fig.querySelectorAll("[data-cv-verl]").forEach((v) => { v.hidden = rest > 0; });
  }
  let tik = null;
  function herstelTijd(fig) { fig._cvRest = TIJD; tekenTijd(fig); tikSync(); }
  const tijdFigs = [...new Set([...document.querySelectorAll("[data-cv-timer]")].map((e) => e.closest("figure")))];
  tijdFigs.forEach(herstelTijd);
  function tikSync() {
    const nodig = tijdFigs.some((f) => f.classList.contains("im-actief") && f._cvRest > 0);
    if (nodig && !tik) {
      tik = setInterval(() => {
        tijdFigs.forEach((fig) => {
          if (!fig.classList.contains("im-actief") || fig._cvRest === 0) return;
          fig._cvRest -= 1;
          tekenTijd(fig);
        });
        tikSync();
      }, 1000);
    } else if (!nodig && tik) { clearInterval(tik); tik = null; }
  }
  tijdFigs.forEach((fig) => new MutationObserver(tikSync).observe(fig, { attributes: true, attributeFilter: ["class"] }));
  tikSync();

  // Knop Opnieuw afspelen: terug naar de beginwaarde van de figuur.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    const inp = fig.querySelector && fig.querySelector("input[data-cv]");
    if (!inp || inp.disabled) return;
    clearTimeout(fig._cvT);
    inp.readOnly = false;
    if (fig.querySelector("[data-cv-controle]")) stel(fig, "idle");
    delete fig.dataset.cvKeer;
    fig.querySelectorAll("[data-cv-spiegel]").forEach((m) => { m.dataset.n = String(inp.defaultValue.length); });
    inp.dataset.gemeld = "";
    zet(inp, inp.defaultValue, true);
    if (fig.querySelector("[data-cv-timer]")) herstelTijd(fig);
  });

  document.querySelectorAll("input[data-cv]").forEach((inp) => {
    const fig = inp.closest("figure");
    if (!fig) return;
    fig.querySelectorAll("[data-cv-spiegel]").forEach((m) => {
      m.dataset.n = String(inp.value.length);
      if (m.parentNode) m.parentNode.classList.add(X + "aan");
    });
    if (fig.querySelector("[data-cv-controle]")) stel(fig, "idle");
    zet(inp, inp.value, true);
  });
})();`;

const vinkIcoon = `<svg class="${N}ic" viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8"/><path d="m6.5 10.2 2.4 2.4 4.6-5"/></svg>`;
const msgIcoon = `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9A2.5 2.5 0 0 1 17 5.5v6a2.5 2.5 0 0 1-2.5 2.5H9l-4 3v-3h-.5A1.5 1.5 0 0 1 3 12.5Z"/></svg>`;
const hulp6 = "Zes cijfers uit uw authenticator-app.";

export const sectie = {
  titel: "Codeveld",
  doel: "Eén invoerveld voor een code (tweede factor, verse code, inlogcode, herstelsleutel). Sinds het sleutelscherm (ONTWERP-REGIE-1, 30-11-2026) met twee uitbreidingen op hetzelfde component: een `tekenset` (cijfers, Crockford-base32 zonder I, L, O en U, of sinds ONTWERP-CIJFERVELD-B `koppelcode`: A–Z zonder I en O en 2–9; de letters hoofdletterongevoelig) en `groepen` (een rooster van vakjes per groep, bijvoorbeeld acht groepen van vier en een controlegroep; een hele code plakken verdeelt hem over de groepen). Zonder `groepen` en met de standaard `cijfers` is het gedrag onveranderd. De foutstand van de groepen is alleen een rode rand en `aria-invalid` (`ongeldig`), zonder eigen tekst: de melding komt van de aanroeper. Zonder die opties is het onderdeel één invoerveld voor een cijfercode (tweede factor, verse code, inlogcode); bewust geen zes losse vakjes, zodat plakken, automatisch invullen, schermlezers en wachtwoordbeheerders zonder extra code werken. Bestaand component in packages/ui (packages/ui/src/componenten/Codeveld.tsx, export `Codeveld`) dat 7 bestanden gebruiken (apps/web/src/app/App.tsx, apps/web/src/app/VerseCodeVenster.tsx, apps/web/src/gemeenschap/TweeStapsVerificatie.tsx, Specificatie.tsx, OrganisatiePage.tsx, CloudApp.tsx en MedewerkerPortaal.tsx). Daar tegenover bouwen 19 bestanden nog een eigen code-invoer met `autoComplete=\"one-time-code\"` (16 uitsluitend los, bijvoorbeeld apps/web/src/paginas/BeveiligingPagina.tsx, apps/web/src/paginas/ToegangWizard.tsx en apps/mobiel/src/HubBeheer.tsx; 3 gebruiken daarnaast ook het component), en 32 Blade-views in server/backend hebben een veld `twee_factor_code`. Telling van deze sessie met grep.",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Codeveld.tsx",
  exports: ["Codeveld", "normaliseerCode", "groepenLengte", "alleenCijfers"],
  props: [
    ["label", "string", "Verplicht. Vormt de toegankelijke naam (`label for`)."],
    ["labelMeta", "string", "Korte meta rechts naast het label, bijvoorbeeld *Verplicht* (02-12-2026), zoals bij `Invoerveld`."],
    ["value", "string", "Verplicht. De ouder houdt de waarde bij (gecontroleerd veld)."],
    ["onWaarde", "(waarde: string) => void", "Verplicht. Krijgt na elke wijziging en na plakken alleen de cijfers, hoogstens `lengte` tekens."],
    ["tekenset", "\"cijfers\" | \"crockford\" | \"hex\" (cijfers)", "`hex` (02-12-2026): cijfers en A–F, kleine letters worden hoofdletters; zonder controlegroep en met een veelvoud van vier groepen staan er vier vakjes per regel (werkomgevingscode, 16 × 4). `crockford`: cijfers en de letters A–H, J, K, M, N, P–T, V–Z (geen I, L, O, U); kleine letters worden hoofdletters, andere tekens, ook spaties en streepjes, worden genegeerd. Tekstentoetsenbord in plaats van het cijfertoetsenbord."],
    ["groepen", "{ aantal; grootte; controle? }", "Eén vakje per groep in een rooster: `aantal` groepen van `grootte` tekens en eventueel een controlegroep van `controle` tekens als laatste. `lengte` volgt dan uit de groepen. De waarde blijft één tekst zonder scheidingstekens. Een hele code plakken (langer dan het vakje) verdeelt hem vanaf het eerste vakje; een kort stuk gaat in het vakje zelf. Een vol vakje geeft de focus aan het volgende; Backspace in een leeg vakje gaat naar het vorige. De ref is het eerste vakje."],
    ["groepLabel / controleLabel", "(n) => string / string", "Label van groep n (standaard *Groep n*) en van de controlegroep (standaard *Controlegroep*)."],
    ["ongeldig", "boolean | number[]", "Alleen de foutstand: rode rand en `aria-invalid`, geen eigen tekst en geen badge. Bij `groepen` een lijst groepnummers (vanaf 0; de controlegroep is de laatste) of `true` voor alle vakjes. Bij `groepen` toont `fout` geen tekst maar markeert ook alle vakjes; de melding komt van de aanroeper."],
    ["lengte", "number (6)", "Het aantal cijfers; ook de `maxLength` van het veld."],
    ["onVolledig", "(code: string) => void", "Eén keer zodra alle cijfers er zijn (getypt, geplakt of automatisch ingevuld). Niet opnieuw voor dezelfde volledige code; wel weer nadat de code is gewijzigd. Niet zolang het veld `disabled` is."],
    ["hulptekst", "string", "Uitleg onder het veld; gekoppeld met `aria-describedby`."],
    ["fout", "string | null", "Nederlandse foutmelding; zet `aria-invalid`, toont de badge *Ongeldige invoer* en de melding met uitlegknop (`VeldFout`) en koppelt die met `aria-describedby`."],
    ["name", "string (\"code\")", "Veldnaam voor formulieren en wachtwoordbeheerders."],
    ["disabled", "boolean", "Schakelt het veld uit (gedempte vulling, niet focusbaar)."],
    ["className", "string", "Klassen op de omhullende `div`; het veld zelf is altijd `w-full`, de breedte bepaalt het scherm."],
    ["ref", "Ref<HTMLInputElement>", "Doorgegeven via `forwardRef`."],
    ["…input-props", "InputHTMLAttributes (zonder id, type, value, onChange, inputMode, maxLength)", "Alle overige eigenschappen (`autoFocus`, `readOnly`, `onBlur` …). Alleen `type` en `inputMode=\"numeric\"` liggen vast (en via de uitsluiting ook `id`, `value`, `onChange` en `maxLength`). `pattern`, `autoComplete`, `autoCapitalize`, `aria-describedby` en `aria-invalid` zijn standaardwaarden die de input-props kunnen overschrijven."],
  ],
  staten: [
    staat("Leeg met hulptekst", `<div class="${N}raster">${cv("Verificatiecode", { hulp: hulp6 })}</div>`, "Eén veld met `inputmode=numeric` (cijfertoetsenbord op een telefoon), `autocomplete=one-time-code` en cijfers in een vaste breedte met ruime letterafstand. Minimaal 44 px hoog. De breedte is hier beperkt door het scherm; het component zelf is `w-full`."),
    staat("Deels ingevuld", `<div class="${N}raster">${cv("Verificatiecode", { waarde: "4829", hulp: hulp6 })}</div>`, "Alleen cijfers: letters en tekens worden bij het typen weggelaten. `onVolledig` is nog niet aangeroepen; typ zelf verder."),
    staat("Volledig (onVolledig afgevuurd)", `<div class="${N}raster">${cv("Verificatiecode", { waarde: "482915", hulp: hulp6 })}</div><p class="${N}log" data-cv-log aria-live="polite">onVolledig("482915") aangeroepen (1×)</p>`, "Bij zes cijfers gaat de ouder direct door zonder extra klik, één keer per volledige code. Wis een cijfer en vul het opnieuw aan: dan volgt een tweede aanroep. De regel eronder hoort bij deze catalogus."),
    staat("Fout: code onjuist", `<div class="${N}raster">${cv("Verificatiecode", { waarde: "482916", fout: "Deze code is onjuist of verlopen. Vul de nieuwe code uit uw authenticator-app in.", hulp: hulp6 })}</div>`, "Rode rand van 2 px en lichte rode vulling, de badge *Ongeldige invoer* naast het label en de melding met icoon (`role=alert`). Het echte component voegt een uitlegknop toe die een popover opent; die is hier weggelaten."),
    staat("Uitgeschakeld tijdens controle", `<div class="${N}raster">${cv("Verificatiecode", { waarde: "482915", uit: true, hulp: hulp6 })}</div><p class="${N}status" role="status"><span class="${N}spin" aria-hidden="true"></span><span>Code wordt gecontroleerd…</span></p>`, "`disabled`: gedempte vulling, niet focusbaar, `onVolledig` blijft rustig. Wordt het veld weer actief terwijl de code nog compleet is, dan volgt alsnog één aanroep. Het verse-codevenster gebruikt tijdens de controle liever `readOnly`, zodat de focus blijft."),
    staat("Plakken en automatisch invullen", `<div class="${N}raster">${cv("Verificatiecode", { hulp: "Plak een code met spatie of streepje; alleen de cijfers blijven over." })}</div><div class="${N}acties"><button type="button" class="btn btn-secondary" data-cv-actie="plak" data-cv-tekst="482 915">Plak “482 915”</button><button type="button" class="btn btn-secondary" data-cv-actie="plak" data-cv-tekst="12-34 56 78">Plak “12-34 56 78”</button><button type="button" class="btn btn-text" data-cv-actie="wis">Wissen</button></div><p class="${N}log" data-cv-geplakt aria-live="polite">Nog niets geplakt.</p><p class="${N}log" data-cv-log aria-live="polite">Nog niets ingevuld; onVolledig niet aangeroepen.</p>`, "Een geplakte code vervangt de inhoud en wordt tot hoogstens `lengte` cijfers teruggebracht; dat geldt ook voor automatisch invullen door het toestel. U kunt ook zelf plakken met Ctrl+V."),
    staat("Eigen lengte (lengte=8)", `<div class="${N}raster">${cv("Code van 8 cijfers", { lengte: 8, waarde: "48291", hulp: "Voorbeeld met lengte = 8." })}</div>`, "`lengte` bepaalt ook `maxLength` en wanneer `onVolledig` afgaat. Het veld blijft binnen de kaart; de letterafstand past zich niet aan."),
    staat("Groepen: herstelsleutel", `<div class="${N}raster" style="max-width:46rem">${groepenHtml("Herstelsleutel", { hulp: "Acht groepen van vier tekens en een controlegroep. Letters en cijfers, hoofdletters of kleine letters maakt niet uit." })}</div>`, "`tekenset=\"crockford\"` en `groepen={{ aantal: 8, grootte: 4, controle: 4 }}`. De hele sleutel plakken in het eerste vakje verdeelt hem over de groepen; de voorbeeldsleutel is verzonnen en bevat geen I, L, O of U."),
    staat("Groepen: werkomgevingscode (hex, 16 × 4)", `<div class="${N}raster" style="max-width:46rem">${hexHtml("Werkomgevingscode")}</div>`, "`tekenset=\"hex\"` en `groepen={{ aantal: 16, grootte: 4 }}`, met `labelMeta=\"Verplicht\"`: vier vakjes per regel op elke breedte, geen controlegroep. De hele code plakken in het eerste vakje verdeelt haar; de voorbeeldcode is verzonnen."),
    staat("Groepen: controlegroep klopt niet", `<div class="${N}raster" style="max-width:46rem">${groepenHtml("Herstelsleutel", { ongeldig: [8] })}</div>`, "Alleen de rode rand en `aria-invalid` op de controlegroep, met `ongeldig={[8]}`; geen eigen fouttekst onder het veld. De melding (*De controlegroep klopt niet*) zet de aanroeper erboven, zoals in het sleutelscherm."),
    staat("Groepen: koppelcode", `<div class="${N}raster" style="max-width:30rem">${groepenHtml("Uitnodigingscode", { waarden: ["K7QM", "2XPA", "9TRD"], controle: false, patroon: "[A-HJ-NP-Za-hj-np-z2-9]*", hulp: "12 tekens in drie groepen van vier. Een hele code plakken verdeelt hem over de groepen; streepjes en spaties tellen niet." })}</div>`, "`tekenset=\"koppelcode\"` (A–Z zonder I en O, cijfers 2–9; het alfabet van `crates/boekhoud-sync/src/samenwerking.rs`) en `groepen={{ aantal: 3, grootte: 4 }}`, zonder controlegroep (ONTWERP-CIJFERVELD-B). De voorbeeldcode is verzonnen."),
    staat("Groepen: koppelcode onvolledig", `<div class="${N}raster" style="max-width:30rem">${groepenHtml("Uitnodigingscode", { waarden: ["K7QM", "2XPA", "9TR"], controle: false, patroon: "[A-HJ-NP-Za-hj-np-z2-9]*", ongeldig: [0, 1, 2] })}</div>`, "`ongeldig` op alle vakjes; de melding zet het scherm eronder."),
    staat("Groepen: uitgeschakeld", `<div class="${N}raster" style="max-width:46rem">${groepenHtml("Herstelsleutel", { uit: true })}</div>`, "Alle vakjes uit tijdens het controleren; `onVolledig` blijft rustig zolang het veld `disabled` is."),
    staat("Focus (toetsenbord)", `<div class="${N}raster">${cv("Verificatiecode", { cls: N + "focus", waarde: "48", hulp: hulp6 })}</div>`, "Zichtbare focusring van 2 px in de secundaire kleur en een lichtere vulling; contrast voldoet aan AA."),
    staat("Smal scherm (320 px)", `<div class="${N}smal">${cv("Verificatiecode van uw authenticator-app voor de beveiligde handeling", { waarde: "4829", hulp: "Lange labels en hulpteksten breken af binnen het vak van de ouder; het veld blijft de volle breedte en 44 px hoog." })}</div>`, "Altijd de volle breedte van de ouder, geen horizontaal scrollen. Het component zelf is `w-full`; de catalogus houdt het veld op 20rem, het product gebruikt de breedte die het scherm geeft. Voorstel: schermen laten het veld vanaf `sm` op ongeveer twaalf tekens breed houden."),
  ],
  verbeterpunten: [
    "Voorstel: de 16 bestanden met alleen een eigen code-invoer (onder meer BeveiligingPagina, ToegangWizard, VerseCodeKaart, DossierPortaal en mobiel/HubBeheer) en de 3 gemengde bestanden laten overstappen op het gedeelde `Codeveld`; elk scherm herhaalt nu `inputMode`, `pattern`, het weghalen van tekens en het plakgedrag zelf.",
    "Voorstel: een optionele prop voor *controle bezig* die het veld `readOnly` zet en `aria-busy` meegeeft. Nu moet elk scherm dat zelf doen (het verse-codevenster gebruikt `readOnly={bezig}`), terwijl `disabled` de focus kwijtraakt.",
    "Voorstel: een lintregel in `controleer-gebruik.mjs` die een nieuwe losse `autoComplete=\"one-time-code\"` buiten `packages/ui` meldt, en de 32 Blade-views dezelfde attributen laten dragen via één gedeeld onderdeel, zodat server- en appschermen gelijk blijven.",
  ],
};

const vol = (html) => `<div class="${X}vol">${html}</div>`;

export const varianten = [
  variant(
    "Voortgangslijn",
    vol(cv("Verificatiecode", { pre: X, waarde: "4829", hulp: "Een dunne lijn onder het veld vult zich per cijfer.", onder: `<div class="${X}spoor" aria-hidden="true"><span class="${X}vul"></span></div>`, na: () => `<p class="${X}txt ${X}tel" data-cv-aftel>4 van 6 cijfers</p>` })),
    "Een lijn van 3 px groeit mee met het aantal cijfers (alleen `transform`) en kleurt rustig groen bij zes cijfers. De tekst *4 van 6 cijfers* geeft dezelfde informatie, dus niets hangt alleen aan kleur of beweging.",
  ),
  variant(
    "Cijfers zetten zich",
    vol(cv("Verificatiecode", { pre: X, waarde: "48", hulp: "Elk nieuw cijfer glijdt zacht op zijn plek; de punten tonen wat nog komt.", omhul: (inp) => `<div class="${X}wrap">${inp}<div class="${X}spiegel" aria-hidden="true" data-cv-spiegel></div></div>` })),
    "Het echte veld blijft de bron (één `input`, plakken en automatisch invullen werken); een meelezende laag toont de cijfers met een korte opkomst. Een geplakte code zet zich cijfer na cijfer. Het zijn geen losse vakjes: één veld, één cursor.",
  ),
  variant(
    "Verlopende code",
    vol(cv("Verificatiecode", { pre: X, waarde: "4829", hulp: "Een authenticator-code is maar kort geldig (voorbeeld: 30 seconden).", na: () => `<div data-cv-timer><div class="${X}tijd"><div class="${X}balk" aria-hidden="true"><span class="${X}rest"></span></div><span class="${X}tijdtekst" role="timer" data-cv-tijdtekst>nog 30 s</span></div><p class="${X}verl ${X}hidden" data-cv-verl hidden>${infoIcoon}<span>Deze code is verlopen. Vraag een nieuwe code in uw authenticator-app.</span></p><button type="button" class="btn btn-text ${X}nieuw" data-cv-actie="nieuw">Nieuwe code</button></div>` })),
    "Een balk met een tijdsaanduiding telt per seconde af, alleen als de figuur in beeld is. Bij 0 verschijnt een melding en wordt de balk gedempt; *Nieuwe code* wist het veld en start opnieuw. De duur is een voorbeeld en geen instelling van het product.",
  ),
  variant(
    "Suggestie van het toestel",
    vol(`<div class="${X}toestel">${cv("Verificatiecode", { pre: X, hulp: "Het toestel stelt de code uit uw bericht voor.", na: () => `<p class="${X}meld" data-cv-meld hidden>${vinkIcoon}<span>Ingevuld uit het bericht; de controle start vanzelf.</span></p>` })}<div class="${X}balkje"><button type="button" class="${X}chip" data-cv-actie="sug" data-cv-tekst="482915">${msgIcoon}<span>Uit Berichten</span><b>482915</b></button><button type="button" class="btn btn-text" data-cv-actie="wis" hidden>Wissen</button></div></div>`),
    "Telefoonvorm: boven het toetsenbord staat een voorstel van het toestel, zoals `autocomplete=one-time-code` dat oplevert. Tikken vult het veld in één keer (zoals plakken); het voorstel verdwijnt bij een volledige code en *Wissen* haalt de code weg.",
  ),
  variant(
    "Controle met status",
    vol(cv("Verificatiecode", { pre: X, hulp: "Probeer 482915 (juist) of een andere code (onjuist); alleen een voorbeeld.", beschr: ["status"], omhul: (inp) => `<div class="${X}wrap ${X}controle">${inp}<span class="${X}ico" aria-hidden="true"><span class="${X}i-bezig"></span><svg class="${X}i-ok" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="9"/><path d="m7 11.5 3 3 5-6"/></svg><svg class="${X}i-fout" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="9"/><path d="m8 8 6 6m0-6-6 6"/></svg></span></div>`, na: (id) => `<span class="${X}stat" id="${id}-status" role="status" data-cv-status-tekst>Voer de code uit uw authenticator-app in.</span><span data-cv-controle hidden></span>` })),
    "Zodra het zesde cijfer er staat, controleert het voorbeeld de code (gesimuleerd, er wordt niets verstuurd): een draaiend icoon, daarna een vinkje of een korte schud met de foutmelding. Het veld is tijdens de controle `readOnly`, de status staat ook als tekst.",
  ),
  variant(
    "Slot opent",
    vol(`<div class="${X}kaart"><div class="${X}kopje"><svg class="${X}slot" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="${X}hang" d="M8 11V8a4 4 0 0 1 8 0v3"/><rect x="5" y="11" width="14" height="10" rx="2.5"/><circle cx="12" cy="16" r=".6"/></svg><div><strong class="${X}titel">Beveiligde handeling</strong><span class="${X}sub">IBAN van een leverancier wijzigen</span></div></div>${cv("Verificatiecode", { pre: X, waarde: "4829", hulp: "Voer de code in om door te gaan.", na: () => `<p class="${X}meld" data-cv-meld hidden>${vinkIcoon}<span>Code ingevuld. De wijziging gaat pas door nadat u haar zelf bevestigt.</span></p>` })}</div>`),
    "Bij een volledige code opent het slot (een draaiing van de beugel) en kleurt het icoon zacht groen. De melding zegt erbij dat het slot alleen toegang geeft: bevestigen blijft een menselijke handeling.",
  ),
  variant(
    "Lichtrand",
    vol(cv("Verificatiecode", { pre: X, waarde: "4829", hulp: "De rand licht op bij focus en volgt de aanwijzer.", omhul: (inp) => `<div class="${X}rand" data-im-spot>${inp}</div>` })),
    "De rand rond het veld krijgt bij focus een zachte blauwe gloed (ook zonder muis) en volgt bij hover de aanwijzer; bij zes cijfers wordt hij groen. Het veld zelf, de maat en de tekst blijven gelijk aan het origineel.",
  ),
  variant(
    "Cijfertoetsen in telefoonvorm",
    vol(`<div class="${X}toestel">${cv("Verificatiecode", { pre: X, waarde: "48", im: "none", hulp: "Voorbeeld van het toetsenbord op een telefoon." })}<div class="${X}toetsen" role="group" aria-label="Cijfertoetsen (voorbeeld van het toestelklavier)">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => `<button type="button" class="${X}toets" data-cv-actie="toets" data-cv-tekst="${c}">${c}</button>`).join("")}<span aria-hidden="true"></span><button type="button" class="${X}toets" data-cv-actie="toets" data-cv-tekst="0">0</button><button type="button" class="${X}toets" data-cv-actie="terug" aria-label="Laatste cijfer wissen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5-6Z"/><path d="m12 10 4 4m0-4-4 4"/></svg></button></div></div>`),
    "Telefoonvorm: het cijfertoetsenbord dat `inputmode=numeric` oproept, met grote toetsen van 46 px. In dit voorbeeld vult het toetsenpaneel het echte veld; de app toont op een toestel zijn eigen toetsen en het veld blijft ook met een fysiek toetsenbord bruikbaar.",
  ),
];
