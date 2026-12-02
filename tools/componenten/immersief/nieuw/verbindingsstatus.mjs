// Sectie Verbindingsstatus (bestaand patroon, nog geen component in packages/ui): het statusitem dat zegt of de
// software verbonden is. In de boekhouding: OnlineStatus (Wifi + Online / WifiOff + Offline, zonder live-regio); in de
// Hub: Verbindingsstatus (verbinden, verbonden, herverbinden, niet beschikbaar, met role="status").
// Ontwerpverkenning (CLAUDE.md §2.1, §4.12): de toestanden tonen de teksten en tonen uit de code, de varianten zijn een
// laag erop. Alle voorbeeldgegevens zijn verzonnen en bevatten geen fiscale waarden.
import { variant, staat } from "../runtime.mjs";

const N = "nw-verbindingsstatus-";
const X = "im-x-verbindingsstatus-";

// Pictogrammen met enkele aanhalingstekens, zodat ze veilig als JSON in het script kunnen.
const svg = (binnen) => `<svg viewBox='0 0 24 24' focusable='false'>${binnen}</svg>`;
const IC = {
  wifi: svg(`<path d='M5 12.5a10 10 0 0 1 14 0'/><path d='M2 9a15 15 0 0 1 20 0'/><path d='M8.5 16a5 5 0 0 1 7 0'/><path d='M12 20h.01'/>`),
  wifiUit: svg(`<path d='M8.5 16a5 5 0 0 1 7 0'/><path d='M5 12.5a10 10 0 0 1 4.2-2.4'/><path d='M2 9a15 15 0 0 1 4.4-2.8'/><path d='M12 20h.01'/><path d='m3 3 18 18'/>`),
  schild: svg(`<path d='M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z'/><path d='m9 12 2.2 2.2L15.2 10'/>`),
  laden: svg(`<path class='${N}draai' d='M21 12a9 9 0 1 1-6.219-8.56'/>`),
  let: svg(`<path d='M12 4 3 19h18L12 4Z'/><path d='M12 10v4M12 16.8v.1'/>`),
  vink: svg(`<circle class='${N}tek' cx='12' cy='12' r='9' pathLength='1'/><path class='${N}tek' d='m8 12.5 2.8 2.8L16 9.8' pathLength='1'/>`),
};
const PIJL = svg(`<path d='m6 9 6 6 6-6'/>`);

// De standen: de teksten staan zo in de code (apps/web/src/i18n/nl.ts en gemeenschap/teksten.ts). "weer" is een voorstel.
const STAND = {
  online: { toon: "succes", t: "Online", i: "wifi", titel: "" },
  offline: { toon: "aandacht", t: "Offline", i: "wifiUit", titel: "" },
  verbinden: { toon: "info", t: "Verbinden…", i: "laden", titel: "" },
  verbonden: { toon: "succes", t: "Verbonden", i: "schild", titel: "" },
  herverbinden: { toon: "aandacht", t: "Opnieuw verbinden…", i: "laden", titel: "" },
  niet: { toon: "aandacht", t: "Niet beschikbaar", i: "let", titel: "Realtime is niet beschikbaar; berichten blijven werken via de server." },
  weer: { toon: "succes", t: "Weer online", i: "vink", titel: "" },
};
const STAPEL = ["wifi", "wifiUit", "schild", "laden", "let", "vink"];

const attr = (o) => (o.doel ? ` data-doel="${o.doel}"` : "") + (o.live ? ` role="status"` : "");

/** Een statusitem met één pictogram dat bij een wisseling wordt vervangen (de toestanden). */
const plain = (stand, o = {}) => {
  const s = STAND[stand];
  return `<span class="${N}item${o.klasse ? " " + o.klasse : ""}" data-nw-vs-item data-stand="${stand}" data-toon="${s.toon}" data-icoon="${s.i}" data-start="${stand}"${attr(o)}${s.titel ? ` title="${s.titel}"` : ""}><span class="${N}i" aria-hidden="true">${IC[s.i]}</span><span class="${N}t">${s.t}</span></span>`;
};

/** Een statusitem met alle pictogrammen op elkaar: de stand kiest welk zichtbaar is, en wisselt zacht (de varianten). */
const stapel = (stand, o = {}) => {
  const s = STAND[stand];
  const iconen = STAPEL.map((k) => `<span data-i="${k}">${IC[k]}</span>`).join("");
  return `<span class="${N}item ${X}item${o.klasse ? " " + o.klasse : ""}" data-nw-vs-item data-vs-anim data-stand="${stand}" data-toon="${s.toon}" data-icoon="${s.i}" data-start="${stand}"${attr(o)}${s.titel ? ` title="${s.titel}"` : ""}><span class="${N}i ${X}stapel" aria-hidden="true" data-vs-stapel>${iconen}</span><span class="${N}t">${s.t}</span></span>`;
};

const KNOP = { online: "Online", offline: "Offline", verbinden: "Verbinden", verbonden: "Verbonden", herverbinden: "Herverbinden", niet: "Niet beschikbaar" };

/** Knoppen die een stand tonen; `doel` kiest welke items meebewegen. */
const keuze = (label, standen, start, doel = "") =>
  `<div class="${N}keuze" role="group" aria-label="${label}">${standen
    .map((k) => `<button type="button" class="btn btn-secondary ${N}kn" data-nw-vs-zet="${k}"${doel ? ` data-doel="${doel}"` : ""} aria-pressed="${k === start}">${KNOP[k]}</button>`)
    .join("")}</div>`;
const ALLE = ["online", "offline", "verbinden", "verbonden", "herverbinden", "niet"];

/** Mini-appkader met een statusbalk onderaan: links de Hub, rechts het netwerk en de versie (zoals Statusbalk.tsx). */
const kader = (hub, net, o = {}) =>
  `<div class="${N}app${o.tel ? " " + N + "tel" : ""} ${o.klasse || ""}"${o.tel ? ' aria-hidden="true"' : ""}><div class="${N}kop"><strong>Hub · Algemeen</strong><span>Teamoverleg</span></div><div class="${N}inh"><p>Marloes: Is de aangifte van het derde kwartaal al klaar?</p><p>Daan: Ik controleer nog twee facturen.</p></div><div class="${N}bar">${hub}<span class="${N}rek"></span>${net}<span class="${N}vers">Versie 3.8.2</span></div></div>`;

export const css = `
/* ===== Toestanden ===== */
.${N}item { display: inline-flex; align-items: center; gap: 6px; min-width: 0; max-width: 100%; font-size: .8125rem; line-height: 1.3; color: var(--on-surface-variant); white-space: nowrap; transition: color .2s; }
.${N}item[data-toon="succes"] { color: var(--succes-tekst); }
.${N}item[data-toon="aandacht"] { color: var(--aandacht-tekst); }
.${N}item[data-toon="info"] { color: var(--info-tekst); }
.${N}i { flex: none; display: inline-grid; width: 16px; height: 16px; }
.${N}i svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${N}t { min-width: 0; }
.${N}spor { opacity: .25; }
.${N}draai { transform-origin: 12px 12px; }
.${N}item[data-icoon="laden"] .${N}draai { animation: ${N}rond 1s linear infinite; }
@keyframes ${N}rond { to { transform: rotate(360deg); } }
.${N}tek { stroke-dasharray: 1; }
.${N}item[data-stand="weer"] .${N}tek { animation: ${N}teken .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${N}teken { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
.${N}vorm { display: grid; gap: 4px; min-width: 0; justify-items: start; }
.${N}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; min-width: 0; }
.${N}stapelrij { display: grid; gap: 14px; min-width: 0; }
.${N}keuze { display: flex; flex-wrap: wrap; gap: 8px; min-width: 0; margin-top: 12px; }
.${N}kn { min-height: 44px; padding: 0 12px; font-size: .8125rem; }
.${N}kn[aria-pressed="true"] { background: var(--surface-low); border-color: var(--primary); }
.${N}kn[aria-disabled="true"] { opacity: .6; cursor: progress; }
.${N}kn:disabled { opacity: .55; cursor: not-allowed; }
.${N}kopje { margin: 12px 0 0; font-size: .74rem; font-weight: 700; color: var(--on-surface-variant); }

/* Mini-appkader met statusbalk */
.${N}app { display: grid; grid-template-rows: auto 1fr auto; min-width: 0; width: 100%; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface); overflow: hidden; }
.${N}tel { max-width: 300px; border-radius: 20px; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; padding: 10px 14px; border-bottom: 1px solid var(--outline-variant); font-size: .875rem; }
.${N}kop span { color: var(--on-surface-variant); font-size: .8125rem; }
.${N}inh { display: grid; gap: 6px; align-content: start; min-height: 64px; padding: 12px 14px; font-size: .8125rem; color: var(--on-surface-variant); }
.${N}inh p { margin: 0; }
.${N}bar { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 16px; min-height: 32px; padding: 4px 12px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); font-size: .8125rem; transition: background-color .3s, border-color .3s; }
.${N}rek { flex: 1 1 0; min-width: 0; }
.${N}vers { display: inline-flex; align-items: center; gap: 6px; color: var(--on-surface-variant); font-size: .8125rem; }
.${N}tel .${N}rek { display: none; }
.${N}vol { grid-column: 1 / -1; }
.states > .state:has(.${N}vol), .im-grid > .im-state:has(.${N}vol) { grid-column: 1 / -1; }
.states:has(.${N}vol), .im-grid:has(.${N}vol) { grid-auto-flow: dense; }
.${N}paar { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 14px; align-items: start; min-width: 0; }

@media (prefers-reduced-motion: reduce) {
  .${X}golfitem .${N}i::before, .${X}golfitem .${N}i::after { animation: none !important; }
  .${N}draai { animation: none !important; }
  .${N}item[data-stand="weer"] .${N}tek { animation: none !important; }
}

/* ===== Gedeeld door de varianten ===== */
.${X}wrap { display: grid; gap: 4px; width: 100%; min-width: 0; justify-items: start; }
.${X}item { padding-block: 2px; }
.${X}stapel > span { grid-area: 1 / 1; opacity: 0; transform: scale(.7); transition: opacity .2s, transform .25s cubic-bezier(.2,.8,.2,1); }
${STAPEL.map((k) => `.${N}item[data-icoon="${k}"] .${X}stapel > [data-i="${k}"]`).join(",\n")} { opacity: 1; transform: none; }
.${X}nieuw { animation: ${X}in .2s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }

/* ===== Variant 2: Balk kleurt mee ===== */
.${X}tint:has([data-stand="offline"], [data-stand="niet"], [data-stand="herverbinden"]) .${N}bar { background: var(--aandacht-vlak); border-top-color: var(--aandacht-rand); }
.${X}tint:has([data-stand="verbinden"]) .${N}bar { background: var(--info-vlak); border-top-color: var(--info-rand); }

/* ===== Variant 3: Signaalbalkjes ===== */
.${X}balken { position: relative; display: inline-flex; align-items: flex-end; gap: 2px; width: 16px; height: 16px; }
.${X}balken i { display: block; width: 4px; border-radius: 1.5px; background: currentColor; transition: opacity .2s; }
.${X}balken i:nth-child(1) { height: 6px; }
.${X}balken i:nth-child(2) { height: 10px; }
.${X}balken i:nth-child(3) { height: 15px; }
.${X}balken::after { content: ""; position: absolute; left: -3px; right: -3px; top: 50%; height: 1.5px; border-radius: 1px; background: currentColor; transform: rotate(-40deg); opacity: 0; transition: opacity .2s; }
.${N}item[data-stand="offline"] .${X}balken i { opacity: .28; }
.${N}item[data-stand="offline"] .${X}balken::after { opacity: 1; }
.${N}item[data-stand="niet"] .${X}balken i:nth-child(n+2) { opacity: .28; }
.${N}item:is([data-stand="verbinden"], [data-stand="herverbinden"]) .${X}balken i { animation: ${X}golf 1.2s ease-in-out infinite; }
.${N}item:is([data-stand="verbinden"], [data-stand="herverbinden"]) .${X}balken i:nth-child(2) { animation-delay: .2s; }
.${N}item:is([data-stand="verbinden"], [data-stand="herverbinden"]) .${X}balken i:nth-child(3) { animation-delay: .4s; }
@keyframes ${X}golf { 0%, 100% { opacity: .28; } 40%, 60% { opacity: 1; } }

/* ===== Variant 4: Ring sluit zich ===== */
.${X}ring svg { overflow: visible; }
.${X}rnd { stroke-dasharray: 1 1; transition: stroke-dasharray .4s ease-out; }
.${X}vink { stroke-dasharray: 1; stroke-dashoffset: 0; transition: stroke-dashoffset .4s .05s cubic-bezier(.2,.8,.2,1); }
.${X}ring-item .${X}ringdraai { transform-origin: 12px 12px; }
.${N}item:is([data-stand="verbinden"], [data-stand="herverbinden"]) .${X}rnd { stroke-dasharray: .28 1; }
.${N}item:is([data-stand="verbinden"], [data-stand="herverbinden"]) .${X}vink { stroke-dashoffset: 1; transition: none; }
.${N}item:is([data-stand="verbinden"], [data-stand="herverbinden"]) .${X}ringdraai { animation: ${N}rond .9s linear infinite; }
.${X}ring-item { transition: color .3s; }

/* ===== Variant 5: Weer online bevestigd ===== (gebruikt de gedeelde stapel en de vink van de toestanden) */

/* ===== Variant 6: Uitleg schuift open ===== */
.${X}knop { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; max-width: 100%; padding: 0 12px; border: 1px solid var(--aandacht-rand); border-radius: 999px; background: var(--aandacht-vlak); color: var(--aandacht-tekst); font: inherit; font-size: .8125rem; cursor: pointer; text-align: left; white-space: nowrap; }
.${X}knop:hover { background: var(--surface-low); }
.${X}knop:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
.${X}knop .${X}pijl { flex: none; display: inline-grid; width: 16px; height: 16px; transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.${X}knop .${X}pijl svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${X}knop[aria-expanded="true"] .${X}pijl { transform: rotate(180deg); }
.${X}paneel { display: grid; grid-template-rows: 0fr; width: 100%; opacity: 0; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1), opacity .25s; }
.${X}paneel > div { min-height: 0; overflow: hidden; visibility: hidden; transition: visibility 0s .25s; }
.${X}open .${X}paneel { grid-template-rows: 1fr; opacity: 1; }
.${X}open .${X}paneel > div { visibility: visible; transition-delay: 0s; }
.${X}paneel p { margin: 8px 0 0; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-lowest); color: var(--on-surface); font-size: .8125rem; line-height: 1.4; }

/* ===== Variant 7: Golven bij verbinden ===== */
.${X}golfitem { padding: 6px 8px; }
.${X}golfitem .${N}i { position: relative; overflow: visible; }
.${X}golfitem .${N}i::before, .${X}golfitem .${N}i::after { content: ""; position: absolute; inset: -2px; border: 1.5px solid currentColor; border-radius: 50%; opacity: 0; pointer-events: none; }
.${X}golfitem.${X}spel:is([data-stand="verbinden"], [data-stand="herverbinden"]) .${N}i::before { animation: ${X}uit 1.8s ease-out 2; }
.${X}golfitem.${X}spel:is([data-stand="verbinden"], [data-stand="herverbinden"]) .${N}i::after { animation: ${X}uit 1.8s .9s ease-out 2; }
@keyframes ${X}uit { from { opacity: .4; transform: scale(.7); } to { opacity: 0; transform: scale(2.2); } }

/* ===== Variant 8: Netwerk en Hub in één pil ===== */
.${X}hub { display: grid; gap: 8px; padding: 10px 10px 12px; border-bottom: 1px solid var(--outline-variant); }
.${X}hub strong { font-size: .875rem; }
.${X}pil { display: inline-flex; flex-wrap: wrap; align-items: stretch; max-width: 100%; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); overflow: hidden; transition: border-color .3s, background-color .3s; }
.${X}pil .${N}item { padding: 5px 8px; gap: 5px; }
.${X}pil .${N}item + .${N}item { border-left: 1px solid var(--outline-variant); }
.${X}pil:has([data-stand="offline"], [data-stand="niet"], [data-stand="herverbinden"]) { border-color: var(--aandacht-rand); background: var(--aandacht-vlak); }
.${X}pil:has([data-stand="verbinden"]) { border-color: var(--info-rand); background: var(--info-vlak); }
.${X}zin { margin: 0; font-size: .8125rem; line-height: 1.4; color: var(--on-surface-variant); }
.${X}zin.${X}nieuw { animation: ${X}in .2s cubic-bezier(.2,.8,.2,1) both; }
.${X}tel8 { max-width: 320px; margin-inline: auto; }
`;

export const js = `(() => {
  const N = "${N}", X = "${X}";
  const C = ${JSON.stringify(STAND)};
  const IC = ${JSON.stringify(IC)};
  const ZIN = {
    offline: "Geen netwerk gemeld. De Hub kan nu niet verbinden.",
    verbonden: "Alles verbonden.",
    verbinden: "Netwerk online; de Hub maakt verbinding.",
    herverbinden: "Netwerk online; de Hub verbindt opnieuw.",
    niet: "Netwerk online, maar realtime is niet beschikbaar; berichten blijven werken via de server.",
  };

  const zetItem = (item, stand) => {
    const c = C[stand];
    if (!c) return;
    clearTimeout(item._vst);
    item.dataset.stand = stand; item.dataset.toon = c.toon; item.dataset.icoon = c.i;
    if (c.titel) item.title = c.titel; else item.removeAttribute("title");
    if (item.classList.contains(X + "golfitem")) {
      item.classList.remove(X + "spel"); void item.offsetWidth;
      if (stand === "verbinden" || stand === "herverbinden") item.classList.add(X + "spel");
    }
    const i = item.querySelector("." + N + "i");
    if (i && !i.hasAttribute("data-vs-stapel")) i.innerHTML = IC[c.i];
    const t = item.querySelector("." + N + "t");
    if (t && t.textContent !== c.t) {
      if (item.hasAttribute("data-vs-anim")) {
        const s = document.createElement("span");
        s.className = N + "t " + X + "nieuw"; s.textContent = c.t;
        t.replaceWith(s);
      } else t.textContent = c.t;
    }
  };

  const zin = (fig) => {
    const p = fig.querySelector("[data-nw-vs-zin]");
    if (!p) return;
    const net = fig.querySelector('[data-nw-vs-item][data-doel="net"]'), hub = fig.querySelector('[data-nw-vs-item][data-doel="hub"]');
    const tekst = net.dataset.stand === "offline" ? ZIN.offline : ZIN[hub.dataset.stand];
    if (p.textContent === tekst) return;
    p.textContent = tekst;
    p.classList.remove(X + "nieuw"); void p.offsetWidth; p.classList.add(X + "nieuw");
  };

  // Valt het netwerk weg, dan verbindt de Hub opnieuw (packages/chat-client: realtime.ts zet de Hub bij een verbroken
  // verbinding op reconnecting). De Hub-knoppen zijn dan niet te kiezen, zodat de catalogus dat niet tegenspreekt.
  const hubVolgt = (fig, stand) => {
    const hub = fig.querySelector('[data-nw-vs-item][data-doel="hub"]');
    if (!hub) return;
    const knoppen = fig.querySelectorAll('[data-nw-vs-zet][data-doel="hub"]');
    if (stand === "offline") {
      if (!fig._hubVoor) fig._hubVoor = hub.dataset.stand;
      zetItem(hub, "herverbinden");
      knoppen.forEach((k) => { k.disabled = true; });
    } else if (stand === "online" && fig._hubVoor) {
      zetItem(hub, fig._hubVoor);
      fig._hubVoor = null;
      knoppen.forEach((k) => { k.disabled = false; });
    } else return;
    knoppen.forEach((k) => k.setAttribute("aria-pressed", String(k.dataset.nwVsZet === hub.dataset.stand)));
  };

  const pas = (fig, doel, stand) => {
    fig.querySelectorAll("[data-nw-vs-item]").forEach((it) => {
      if ((it.dataset.doel || "") !== doel) return;
      const vorig = it.dataset.stand;
      zetItem(it, stand);
      // Variant 5: na een herstel van het netwerk eerst een korte bevestiging, daarna terug naar Online.
      if (it.hasAttribute("data-vs-herstel") && stand === "online" && vorig === "offline") {
        zetItem(it, "weer");
        it._vst = setTimeout(() => zetItem(it, "online"), 3200);
      }
    });
    if (doel === "net") hubVolgt(fig, stand);
    zin(fig);
  };

  const markeer = (groep, knop) => groep && groep.querySelectorAll("[data-nw-vs-zet]").forEach((k) => k.setAttribute("aria-pressed", String(k === knop)));

  let open = null;
  const sluit = (wrap, focus) => {
    if (open === wrap) open = null;
    const k = wrap.querySelector("[data-nw-vs-uitleg]");
    wrap.classList.remove(X + "open"); k.setAttribute("aria-expanded", "false");
    if (focus) k.focus();
  };

  document.addEventListener("click", (e) => {
    const doel = e.target.closest ? e.target : null;
    if (!doel) return;
    const zet = doel.closest("[data-nw-vs-zet]");
    if (zet) {
      const fig = zet.closest("figure");
      if (!fig) return;
      markeer(zet.closest('[role="group"]'), zet);
      pas(fig, zet.dataset.doel || "", zet.dataset.nwVsZet);
      return;
    }
    const reeks = doel.closest("[data-nw-vs-reeks]");
    if (reeks) {
      const fig = reeks.closest("figure");
      if (!fig || reeks.getAttribute("aria-disabled") === "true") return;
      const delen = reeks.dataset.nwVsReeks.split("|");
      clearTimeout(fig._vst);
      fig.querySelectorAll("[data-nw-vs-reeks]").forEach((k) => k.setAttribute("aria-disabled", "true"));
      const stap = (n) => {
        pas(fig, "", delen[n]);
        if (delen.length > n + 2) fig._vst = setTimeout(() => stap(n + 2), Number(delen[n + 1]));
        else fig.querySelectorAll("[data-nw-vs-reeks]").forEach((k) => k.removeAttribute("aria-disabled"));
      };
      stap(0);
      return;
    }
    const uitleg = doel.closest("[data-nw-vs-uitleg]");
    if (uitleg) {
      const wrap = uitleg.closest("." + X + "wrap");
      if (wrap.classList.contains(X + "open")) sluit(wrap, false);
      else {
        if (open && open !== wrap) sluit(open, false);
        wrap.classList.add(X + "open"); uitleg.setAttribute("aria-expanded", "true"); open = wrap;
      }
      return;
    }
    // Een klik buiten een geopende uitleg sluit hem.
    if (open && !open.contains(doel)) sluit(open, false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !e.target.closest) return;
    const wrap = e.target.closest("." + X + "open");
    if (wrap) sluit(wrap, true);
  });

  // Opnieuw afspelen (runtime): alles terug naar de beginstand.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    clearTimeout(fig._vst);
    fig.querySelectorAll("[data-nw-vs-reeks]").forEach((k) => k.removeAttribute("aria-disabled"));
    fig._hubVoor = null;
    fig.querySelectorAll('[data-nw-vs-zet][data-doel="hub"]').forEach((k) => { k.disabled = false; });
    fig.querySelectorAll("." + X + "open").forEach((w) => sluit(w, false));
    fig.querySelectorAll("[data-nw-vs-item]").forEach((it) => zetItem(it, it.dataset.start));
    fig.querySelectorAll("[data-nw-vs-zet]").forEach((k) => {
      const doel = k.dataset.doel || "";
      const it = [...fig.querySelectorAll("[data-nw-vs-item]")].find((x) => (x.dataset.doel || "") === doel);
      k.setAttribute("aria-pressed", String(!!it && it.dataset.start === k.dataset.nwVsZet));
    });
    zin(fig);
  });
})();`;

export const sectie = {
  titel: "Verbindingsstatus (online, offline, verbinden)",
  doel:
    "Het statusitem dat zegt of de software verbonden is: een pictogram en één kort woord in de kleur van de toestand. In de boekhouding meldt het of de browser netwerk meldt (Online of Offline); in de Hub meldt het de realtime-verbinding (Verbinden…, Verbonden, Opnieuw verbinden…, Niet beschikbaar). Online betekent alleen dat de browser netwerk meldt (`navigator.onLine`), niet dat de sync of de cloud werkt; daarvoor is er de syncstatus. Het component bestaat al als patroon, maar nog niet in packages/ui. Eigen telling met grep: 3 bestanden bouwen het element zelf (apps/web/src/app/frame/Statusitems.tsx met `OnlineStatus`, een kopie ervan in apps/web/src/app/App.tsx rond regel 568, en `Verbindingsstatus` in apps/web/src/gemeenschap/componenten.tsx) en 5 bestanden gebruiken het (Statusbalk.tsx, App.tsx, ChatShell.tsx, RoomPage.tsx, ThreadPage.tsx). De opdracht noemde 5 bestanden voor de Hub; mijn telling voor `Verbindingsstatus` is 4 (de definitie en ChatShell, RoomPage en ThreadPage). De Hub-versie heeft `role=\"status\"`; de boekhoudversie heeft geen live-regio, zodat een wisseling van online naar offline niet wordt aangekondigd (uit de code gelezen, niet in een browser waargenomen).",
  kandidaat: false,
  bronbestand: "packages/ui/src/componenten/Verbindingsstatus.tsx",
  exports: ["Verbindingsstatus"],
  props: [
    ["(geen props)", "OnlineStatus", "Leest zelf `useOnline()` (`navigator.onLine` met de gebeurtenissen online en offline) en toont Wifi met Online (toon succes) of WifiOff met Offline (toon aandacht)."],
    ["state", "'connecting' | 'connected' | 'reconnecting' | 'unavailable'", "Alleen van `Verbindingsstatus` (Hub, `ConnectionState` uit packages/chat-client). Verplicht. Bepaalt tekst, kleur en pictogram; altijd `role=\"status\"`."],
    ["icoon", "ReactNode", "Van `Statusitem`, waar `OnlineStatus` op bouwt. Verplicht; het pictogram staat achter `aria-hidden`."],
    ["children", "ReactNode", "Van `Statusitem`. De korte tekst naast het pictogram."],
    ["toon", "'succes' | 'aandacht' | 'info' | 'neutraal'", "Van `Statusitem`. Kleur van pictogram en tekst. Standaard 'neutraal'."],
    ["titel", "string", "Van `Statusitem`. Wordt het `title`-attribuut (alleen met de muis zichtbaar)."],
    ["live", "boolean", "Van `Statusitem`. true geeft `role=\"status\"` en `aria-live=\"polite\"`. Standaard false; `OnlineStatus` zet het nu niet."],
    ["onClick, uitgeklapt", "() => void, boolean", "Van `Statusitem`. Met `onClick` wordt het item een knop met `aria-haspopup=\"dialog\"` en `aria-expanded`."],
  ],
  staten: [
    staat(
      "Online",
      `<div class="${N}rij">${plain("online")}</div>`,
      "Wifi met *Online* in de succeskleur, zoals `OnlineStatus` het nu toont. Het woord zegt alleen dat de browser netwerk meldt; het zegt niets over de cloud of de sync, dus het staat hier nooit als *gesynchroniseerd*.",
    ),
    staat(
      "Offline (aandacht)",
      `<div class="${N}rij">${plain("offline")}</div>`,
      "WifiOff met *Offline* in de aandachtskleur. Geen foutkleur: offline is een toestand en geen fout. Pictogram, woord en kleur dragen samen de betekenis.",
    ),
    staat(
      "Verbinden (draaiend pictogram)",
      `<div class="${N}rij">${plain("verbinden")}</div>`,
      "De Hub bij het eerste verbinden: een draaiend pictogram met *Verbinden…* in de infokleur. Bij verminderde beweging staat het pictogram stil en blijft de tekst staan.",
    ),
    staat(
      "Herverbinden na een onderbreking",
      `<div class="${N}rij">${plain("herverbinden")}</div>`,
      "Dezelfde draaiing, maar in de aandachtskleur en met *Opnieuw verbinden…*: de verbinding was er en is weggevallen. Het verschil met *Verbinden…* zit in kleur en tekst, niet alleen in het pictogram.",
    ),
    staat(
      "Niet beschikbaar (voorstel: kort woord met uitleg)",
      `<div class="${N}rij">${plain("niet")}</div>`,
      "De dienst is weg. *Voorstel:* in de Hub is de hele zin nu het label (zonder `title`, `tg('app.nietBeschikbaar')`); hier staat een kort woord met de uitleg in de `title` (zweef erover). Een `title` is op een telefoon niet te zien; de variant *Uitleg schuift open* toont dezelfde uitleg ook met een tik.",
    ),
    staat(
      "Alle standen met live-regio",
      `<div class="${N}vorm">${plain("online", { live: true })}${keuze("Toon een stand (voorbeeld)", ALLE, "online")}</div>`,
      "Het item is een `role=\"status\"`-regio die er al staat voordat de tekst wisselt, zodat een schermlezer elke wisseling aankondigt. Kies een stand om dat te zien; de knoppen zijn alleen voor de catalogus.",
    ),
    staat(
      "In de statusbalk, desktop en telefoon",
      `<div class="${N}vol"><div class="${N}paar">${kader(plain("verbonden", { doel: "hub", live: true }), plain("online", { doel: "net", live: true }), {})}${kader(plain("verbonden", { doel: "hub" }), plain("online", { doel: "net" }), { tel: true })}</div><p class="${N}kopje">Hub</p>${keuze("Stand van de Hub (voorbeeld)", ["verbinden", "verbonden", "herverbinden", "niet"], "verbonden", "hub")}<p class="${N}kopje">Netwerk</p>${keuze("Stand van het netwerk (voorbeeld)", ["online", "offline"], "online", "net")}</div>`,
      "Links de Hub, rechts het netwerk en de versie, zoals `Statusbalk.tsx` ze rangschikt. Op 320 px wikkelt de balk door naar een tweede regel in plaats van een item af te kappen; rechts het telefoonkader (voor de schermlezer verborgen, alleen een tweede weergave).",
    ),
  ],
  verbeterpunten: [
    "Voorstel: één `Verbindingsstatus` in packages/ui in plaats van drie bouwsels (`OnlineStatus` in Statusitems.tsx, de kopie in App.tsx en de Hub-versie). De kopie in App.tsx verdwijnt dan en een wijziging van tekst of kleur geldt overal tegelijk.",
    "Voorstel: de live-regio er altijd laten staan (`live` standaard aan voor dit component). Nu meldt de Hub een wisseling wel en de boekhouding niet, terwijl een schermlezergebruiker offline juist wil horen.",
    "Voorstel: de uitleg van *Niet beschikbaar* ook zichtbaar maken op een aanraakscherm (uitklapbare regel) in plaats van alleen in het `title`-attribuut, en daarbij Online nooit als *gesynchroniseerd* tonen: de sync heeft een eigen statusitem.",
  ],
};

export const varianten = [
  variant(
    "Toestand vloeit over",
    `<div class="${X}wrap">${stapel("online", { live: true })}${keuze("Toon een stand (voorbeeld)", ALLE, "online")}</div>`,
    "Dezelfde plek verandert van kleur, pictogram en tekst in plaats van te verdwijnen en terug te komen: het pictogram wisselt in 200 ms, de tekst schuift er 3 px in. Kies een stand (of ↻); bij *Offline* verbindt de Hub opnieuw. Bij verminderde beweging wisselt alles direct.",
  ),
  variant(
    "Balk kleurt mee",
    `<div class="${X}tint ${X}wrap ${N}vol">${kader(stapel("verbonden", { doel: "hub", live: true }), stapel("online", { doel: "net", live: true }), {})}<div class="${N}paar" style="margin-top:10px">${kader(stapel("verbonden", { doel: "hub" }), stapel("online", { doel: "net" }), { tel: true })}<div>${keuze("Stand van de Hub (voorbeeld)", ["verbinden", "verbonden", "herverbinden", "niet"], "verbonden", "hub")}${keuze("Stand van het netwerk (voorbeeld)", ["online", "offline"], "online", "net")}</div></div></div>`,
    "De hele statusbalk krijgt een zachte aandachts- of infotint zodra iets niet in orde is en wordt weer neutraal als het herstelt, zodat het ook in de ooghoek opvalt. Zichtbaar op desktop en in het telefoonkader eronder; de tekst en het pictogram blijven de drager, de tint is een extra. Kies *Offline* of *Verbinden*. Bij *Offline* verbindt de Hub opnieuw, zoals `realtime.ts` doet; de Hub-knoppen zijn dan niet te kiezen.",
  ),
  variant(
    "Signaalbalkjes",
    `<div class="${X}wrap"><span class="${N}item ${X}item" data-nw-vs-item data-vs-anim role="status" data-stand="online" data-toon="succes" data-icoon="wifi" data-start="online"><span class="${N}i ${X}balken" aria-hidden="true" data-vs-stapel><i></i><i></i><i></i></span><span class="${N}t">Online</span></span>${keuze("Toon een stand (voorbeeld)", ALLE, "online")}</div>`,
    "Een eigen pictogram van drie balkjes: ze zijn vol bij online, vullen zich om beurten terwijl het (opnieuw) verbindt, staan leeg met een streep bij offline en laten er één over bij niet beschikbaar. De beweging loopt alleen zolang het verbinden duurt; het woord blijft de drager.",
  ),
  variant(
    "Ring sluit zich",
    `<div class="${X}wrap"><span class="${N}item ${X}item ${X}ring-item" data-nw-vs-item data-vs-anim role="status" data-stand="verbonden" data-toon="succes" data-icoon="schild" data-start="verbonden"><span class="${N}i ${X}ring" aria-hidden="true" data-vs-stapel><svg viewBox='0 0 24 24' focusable='false'><circle class='${N}spor' cx='12' cy='12' r='9'/><g class='${X}ringdraai'><circle class='${X}rnd' cx='12' cy='12' r='9' pathLength='1'/></g><path class='${X}vink' d='m8 12.5 2.8 2.8L16 9.8' pathLength='1'/></svg></span><span class="${N}t">Verbonden</span></span><div class="${N}keuze"><button type="button" class="btn btn-secondary ${N}kn" data-nw-vs-reeks="verbinden|1500|verbonden">Eerste keer verbinden</button><button type="button" class="btn btn-secondary ${N}kn" data-nw-vs-reeks="herverbinden|1700|verbonden">Verbinding valt weg en herstelt</button></div></div>`,
    "Eén pictogram voor de hele handeling: de ring draait zolang het (opnieuw) verbindt, sluit zich en wordt een vinkje, terwijl de kleur van blauw of oranje naar groen vloeit. Klik op een van de twee knoppen; de knoppen zijn alleen voor de catalogus.",
  ),
  variant(
    "Weer online bevestigd",
    `<div class="${X}wrap">${stapel("online", { live: true }).replace("data-nw-vs-item", "data-nw-vs-item data-vs-herstel")}${keuze("Netwerk wisselen (voorbeeld)", ["offline", "online"], "online")}</div>`,
    "Komt het netwerk terug na offline, dan tekent een vinkje zich met *Weer online*, en na ruim drie seconden staat er weer gewoon *Online*. Zo mist niemand dat het herstelde. Kies *Offline* en daarna *Online*. De bevestiging zegt niets over de sync.",
  ),
  variant(
    "Uitleg schuift open",
    `<div class="${X}wrap">${`<button type="button" class="${X}knop" data-nw-vs-uitleg aria-expanded="false" aria-controls="${X}uitleg"><span class="${N}i" aria-hidden="true">${IC.let}</span><span>Niet beschikbaar</span><span class="${X}pijl" aria-hidden="true">${PIJL}</span></button>`}<div class="${X}paneel"><div id="${X}uitleg"><p>Realtime is niet beschikbaar; berichten blijven werken via de server.</p></div></div></div>`,
    "Op een aanraakscherm is een `title` onzichtbaar. Hier is het item een knop (`aria-expanded`, `aria-controls`) en klapt de uitleg in 250 ms onder het item open; de pijl draait mee. Escape of een klik elders sluit weer. Past op 320 px, want de uitleg schuift naar beneden in plaats van opzij.",
  ),
  variant(
    "Golven bij verbinden",
    `<div class="${X}wrap">${stapel("verbinden", { live: true, klasse: X + "golfitem " + X + "spel" })}${keuze("Toon een stand (voorbeeld)", ALLE, "verbinden")}</div>`,
    "Alleen decoratie: twee zachte ringen lopen twee keer uit het pictogram bij een wissel naar (opnieuw) verbinden en houden dan op; het draaiende pictogram blijft de aanwijzer zolang het duurt. Ze gebruiken alleen `transform` en `opacity`, stoppen bij verminderde beweging en voegen niets toe dat de tekst niet al zegt.",
  ),
  variant(
    "Netwerk en Hub in één pil",
    `<div class="${X}tel8 ${N}app ${N}tel"><div class="${X}hub"><strong>Hub · Algemeen</strong><span class="${X}pil">${stapel("online", { doel: "net" })}${stapel("verbonden", { doel: "hub" })}</span><p class="${X}zin" role="status" data-nw-vs-zin>Alles verbonden.</p></div><div class="${N}inh"><p>Marloes: Is de aangifte van het derde kwartaal al klaar?</p><p>Daan: Ik controleer nog twee facturen.</p></div></div><div class="${X}wrap">${keuze("Stand van het netwerk (voorbeeld)", ["online", "offline"], "online", "net")}${keuze("Stand van de Hub (voorbeeld)", ["verbinden", "verbonden", "herverbinden", "niet"], "verbonden", "hub")}</div>`,
    "In de kop van een telefoonscherm staan netwerk en Hub als twee delen van één pil; de pil kleurt zacht mee met het slechtste deel. Eén gewone zin eronder (de enige live-regio) zegt in woorden wat dat betekent, bijvoorbeeld dat berichten via de server blijven werken. Kies *Offline* (de Hub verbindt dan opnieuw en de Hub-knoppen zijn niet te kiezen) of *Niet beschikbaar*.",
  ),
];
