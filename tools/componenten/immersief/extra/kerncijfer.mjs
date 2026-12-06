// Kerncijfer-tegel: acht immersieve varianten (ontwerpverkenning, status ONTWERP). Het component zelf staat in
// packages/ui/src/componenten/Kerncijfer.tsx (DESIGN-PODIUM-1) en heeft zijn eigen sectie in genereer-catalogus.mjs;
// deze module levert alleen de varianten, zodat het component niet tweemaal in de catalogus staat.
// Alleen transform, opacity, filter en een @property-waarde worden geanimeerd.
import { variant, staat } from "../runtime.mjs";

export const css = `
@property --im-x-kerncijfer-p { syntax: "<number>"; inherits: true; initial-value: 0; }
.nw-kerncijfer-rij { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 10px; width: 100%; min-width: 0; margin: 0; }
.nw-kerncijfer-tegel { container-type: inline-size; position: relative; display: flex; flex-direction: column; gap: 4px; min-width: 0; margin: 0; padding: 14px 16px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); color: var(--on-surface); text-align: left; }
.nw-kerncijfer-tegel dd { margin: 0; }
.nw-kerncijfer-label { margin: 0; font-size: .74rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.nw-kerncijfer-waarde { margin: 0; font-size: clamp(.95rem, 9.5cqi, 1.6rem); font-weight: 600; line-height: 1.2; font-variant-numeric: tabular-nums; white-space: nowrap; }
.nw-kerncijfer-uitleg { margin: 0; font-size: .78rem; color: var(--on-surface-variant); overflow-wrap: anywhere; }
.nw-kerncijfer-verschil { display: inline-flex; flex-wrap: wrap; align-items: baseline; gap: 4px; margin: 0; font-size: .8rem; font-weight: 600; overflow-wrap: anywhere; }
.nw-kerncijfer-gunstig { color: var(--succes-tekst); }
.nw-kerncijfer-ongunstig { color: var(--kritiek-tekst); }
.nw-kerncijfer-neutraal { color: var(--on-surface-variant); }
.nw-kerncijfer-nadruk { border-color: #b9cbf3; background: var(--surface-low); }
.nw-kerncijfer-nadruk .nw-kerncijfer-label { color: var(--primary); }
.nw-kerncijfer-nadruk .nw-kerncijfer-waarde { color: var(--primary); }
.nw-kerncijfer-skelet { width: 72%; height: 1.5rem; border-radius: 6px; background: var(--surface-high); animation: pulse 1.4s ease-in-out infinite; }
.nw-kerncijfer-skelet.kort { width: 48%; height: .8rem; }
.nw-kerncijfer-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
a.nw-kerncijfer-tegel { min-height: 44px; text-decoration: none; padding-right: 36px; }
a.nw-kerncijfer-tegel:hover { background: var(--surface-low); border-color: #b9cbf3; }
a.nw-kerncijfer-tegel:focus-visible, a.nw-kerncijfer-tegel.nw-kerncijfer-focus { outline: 3px solid var(--secondary); outline-offset: 2px; }
.nw-kerncijfer-pijl { position: absolute; right: 14px; top: 50%; translate: 0 -50%; color: var(--primary); font-size: 1.2rem; }
.nw-kerncijfer-tel { width: 100%; max-width: 320px; margin: 0 auto; padding: 12px 10px 14px; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); }
.nw-kerncijfer-tel-kop { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin: 0 4px 10px; font-size: .78rem; color: var(--on-surface-variant); }
.nw-kerncijfer-tel-kop strong { color: var(--on-surface); font-size: .95rem; }
.nw-kerncijfer-tel .nw-kerncijfer-rij { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.nw-kerncijfer-tel .nw-kerncijfer-tegel { padding: 12px 10px; }
.nw-kerncijfer-tel .nw-kerncijfer-waarde { font-size: clamp(.7rem, 14.5cqi, 1.6rem); }
.nw-kerncijfer-tel .nw-kerncijfer-label { font-size: .7rem; letter-spacing: .02em; }
/* varianten: gemeenschappelijk */
.im-x-kerncijfer-vak { width: 100%; max-width: 360px; }
.im-x-kerncijfer-vak :focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-x-kerncijfer-knoppen { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px; padding: 3px; border-radius: 999px; background: var(--surface-low); border: 1px solid #e1e8f8; width: fit-content; max-width: 100%; }
.im-x-kerncijfer-knoppen button { min-height: 36px; padding: 0 12px; border: 0; border-radius: 999px; background: transparent; color: var(--on-surface-variant); font: inherit; font-size: .8rem; font-weight: 600; cursor: pointer; position: relative; transition: background-color .3s, color .3s; }
.im-x-kerncijfer-knoppen button::after { content: ""; position: absolute; inset: -4px 0; }
.im-x-kerncijfer-knoppen button[aria-pressed="true"] { background: var(--surface-lowest); color: var(--primary); box-shadow: 0 0 0 1px #c9d6f5; }
/* 1 peilstreep */
.im-x-kerncijfer-spoor { position: relative; height: 6px; margin-top: 6px; border-radius: 999px; background: var(--surface-container); overflow: hidden; }
.im-x-kerncijfer-vul { position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(90deg, #00288e, #316bf3); transform-origin: left; transform: scaleX(.684); }
.im-state.im-actief .im-x-kerncijfer-vul { animation: im-x-kerncijfer-vul 1.1s .15s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-kerncijfer-vul { from { transform: scaleX(0); } }
.im-x-kerncijfer-streepje { position: absolute; top: -3px; bottom: -3px; left: 80%; width: 2px; border-radius: 1px; background: var(--outline); }
.im-x-kerncijfer-schaal { display: flex; justify-content: space-between; gap: 8px; margin: 4px 0 0; font-size: .74rem; color: var(--on-surface-variant); flex-wrap: wrap; }
/* 2 sparkline */
.im-x-kerncijfer-lijnknop { position: relative; display: block; width: 100%; min-height: 56px; margin-top: 6px; padding: 4px 0; border: 0; border-radius: 8px; background: transparent; cursor: pointer; }
.im-x-kerncijfer-lijnknop:hover { background: var(--surface-low); }
.im-x-kerncijfer-lijnknop svg { display: block; width: 100%; height: 44px; overflow: visible; }
.im-x-kerncijfer-dek { transform-box: fill-box; transform-origin: right; transform: scaleX(0); }
.im-state.im-actief .im-x-kerncijfer-dek { animation: im-x-kerncijfer-dek 1.2s .1s cubic-bezier(.45,.05,.25,1) both; }
@keyframes im-x-kerncijfer-dek { from { transform: scaleX(1); } }
.im-x-kerncijfer-stip { position: absolute; left: 0; top: 4px; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: var(--surface-lowest); border: 2px solid #0051d5; transition: transform .45s cubic-bezier(.2,.8,.2,1); pointer-events: none; }
.im-x-kerncijfer-hint { margin: 2px 0 0; font-size: .74rem; color: var(--on-surface-variant); }
/* 3 vergelijking */
.im-x-kerncijfer-delta { display: inline-flex; align-items: center; gap: 6px; transition: opacity .2s, transform .3s cubic-bezier(.2,.8,.2,1); }
.im-x-kerncijfer-delta.im-x-kerncijfer-wissel { opacity: 0; transform: translateY(4px); }
.im-x-kerncijfer-driehoek { display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; background: var(--succes-vlak); border: 1px solid var(--succes-rand); font-size: .6rem; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.nw-kerncijfer-ongunstig .im-x-kerncijfer-driehoek { background: var(--kritiek-vlak); border-color: var(--kritiek-rand); transform: rotate(180deg); }
/* 4 berekenen */
.im-x-kerncijfer-reken .nw-kerncijfer-waarde, .im-x-kerncijfer-reken .nw-kerncijfer-verschil { transition: opacity .5s calc(var(--i, 0) * 90ms) cubic-bezier(.2,.8,.2,1), filter .5s calc(var(--i, 0) * 90ms) cubic-bezier(.2,.8,.2,1); }
.im-x-kerncijfer-cijfer { position: relative; }
.im-x-kerncijfer-glans { position: absolute; inset: 2px 30% 2px 0; border-radius: 6px; background: var(--surface-high); overflow: hidden; opacity: 0; transition: opacity .35s calc(var(--i, 0) * 90ms); pointer-events: none; }
.im-x-kerncijfer-glans::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,.75), transparent); transform: translateX(-100%); }
.im-x-kerncijfer-bezig .nw-kerncijfer-waarde, .im-x-kerncijfer-bezig .nw-kerncijfer-verschil { opacity: 0; filter: blur(6px); }
.im-x-kerncijfer-bezig .im-x-kerncijfer-glans { opacity: 1; }
.im-x-kerncijfer-bezig .im-x-kerncijfer-glans::after { animation: im-x-kerncijfer-glans 1.1s ease-in-out infinite; }
@keyframes im-x-kerncijfer-glans { to { transform: translateX(100%); } }
.im-x-kerncijfer-rekenvoet { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px; font-size: .76rem; color: var(--on-surface-variant); }
.im-x-kerncijfer-rekenvoet .btn { min-height: 44px; padding: 0 12px; font-size: .82rem; }
/* 5 strook */
.im-x-kerncijfer-strook { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 2px 11% 6px; margin: 0 -10px; scrollbar-width: none; overscroll-behavior-x: contain; }
.im-x-kerncijfer-strook::-webkit-scrollbar { display: none; }
.im-x-kerncijfer-strook:focus-visible { outline: 3px solid var(--secondary); outline-offset: -3px; border-radius: 12px; }
.im-x-kerncijfer-strook > .nw-kerncijfer-tegel { flex: 0 0 78%; scroll-snap-align: center; }
@supports (animation-timeline: view()) {
  .im-x-kerncijfer-strook > .nw-kerncijfer-tegel { animation: im-x-kerncijfer-strook linear both; animation-timeline: view(inline); animation-range: cover; }
  @keyframes im-x-kerncijfer-strook { 0%, 100% { transform: scale(.9); } 50% { transform: none; } }
}
.im-x-kerncijfer-strookvoet { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 6px; font-size: .78rem; color: var(--on-surface-variant); }
.im-x-kerncijfer-strookvoet button { width: 44px; height: 44px; border: 1px solid var(--outline-variant); border-radius: 50%; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: 1.1rem; cursor: pointer; }
.im-x-kerncijfer-strookvoet button:hover { background: var(--surface-low); }
/* 6 rollende cijfers */
.im-x-kerncijfer-teller { display: inline-flex; align-items: flex-start; }
.im-x-kerncijfer-kolom { display: inline-block; height: 1.2em; overflow: hidden; }
.im-x-kerncijfer-rol { display: flex; flex-direction: column; transition: transform .7s calc(var(--k, 0) * 45ms) cubic-bezier(.2,.8,.2,1); }
.im-x-kerncijfer-rol > span { display: block; height: 1.2em; line-height: 1.2em; }
.im-x-kerncijfer-vast { display: inline-block; line-height: 1.2em; }
/* 7 doelring */
.im-x-kerncijfer-ringrij { display: flex; align-items: center; gap: 14px; min-width: 0; }
.im-x-kerncijfer-ringrij > div:last-child { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 4px; }
.im-x-kerncijfer-ring { --im-x-kerncijfer-p: 82; flex: none; position: relative; display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: conic-gradient(#316bf3 calc(var(--im-x-kerncijfer-p) * 1%), #e5eeff 0); transition: --im-x-kerncijfer-p .9s cubic-bezier(.2,.8,.2,1); }
.im-x-kerncijfer-ring::before { content: ""; position: absolute; inset: 7px; border-radius: 50%; background: var(--surface-lowest); }
.im-x-kerncijfer-ring span { position: relative; font-size: .8rem; font-weight: 700; color: var(--primary); font-variant-numeric: tabular-nums; }
.im-state.im-actief .im-x-kerncijfer-ring { animation: im-x-kerncijfer-ring 1.2s .1s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-x-kerncijfer-ring { from { --im-x-kerncijfer-p: 0; } }
/* 8 herkomst omdraaien */
.im-x-kerncijfer-flip { perspective: 900px; }
.im-x-kerncijfer-kaart { display: grid; transform-style: preserve-3d; transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.im-x-kerncijfer-kaart > .nw-kerncijfer-tegel { grid-area: 1 / 1; backface-visibility: hidden; transition: visibility 0s; }
.im-x-kerncijfer-achter { transform: rotateY(180deg); visibility: hidden; background: linear-gradient(180deg, #f6f8ff, #ffffff) !important; }
.im-x-kerncijfer-om { transform: rotateY(180deg); }
.im-x-kerncijfer-om .im-x-kerncijfer-achter { visibility: visible; }
.im-x-kerncijfer-om .im-x-kerncijfer-voor { visibility: hidden; transition: visibility 0s .3s; }
.im-x-kerncijfer-kaart:not(.im-x-kerncijfer-om) .im-x-kerncijfer-achter { transition: visibility 0s .3s; }
.im-x-kerncijfer-draai { align-self: flex-start; min-height: 44px; margin-top: 4px; padding: 0 10px 0 6px; border: 0; border-radius: 8px; background: transparent; color: var(--secondary); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; }
.im-x-kerncijfer-draai:hover { background: var(--surface-low); }
.im-x-kerncijfer-pad { margin: 0; padding-left: 18px; font-size: .8rem; color: var(--on-surface); }
.im-x-kerncijfer-pad li { margin: 2px 0; overflow-wrap: anywhere; }
@media (prefers-reduced-motion: reduce) { .im-x-kerncijfer-strook > .nw-kerncijfer-tegel { animation: none !important; } .im-x-kerncijfer-kaart, .im-x-kerncijfer-kaart > .nw-kerncijfer-tegel, .im-x-kerncijfer-kaart:not(.im-x-kerncijfer-om) .im-x-kerncijfer-achter, .im-x-kerncijfer-om .im-x-kerncijfer-voor { transition: none !important; } .im-x-kerncijfer-bezig .im-x-kerncijfer-glans::after { animation: none; } }
`;

export const js = `(() => {
  const groep = new Intl.NumberFormat("nl-NL");
  const eur = (c) => "\\u20ac\\u00a0" + groep.format(Math.floor(c / 100)) + "," + String(c % 100).padStart(2, "0");
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 2. Sparkline: klik of pijltoetsen kiezen een maand; de stip schuift naar het punt.
  const punten = [[0, 34], [24, 28.2], [48, 31.2], [72, 20.6], [96, 16], [120, 6]];
  const maanden = ["juni", "juli", "augustus", "september", "oktober", "november"];
  const bedragen = [988010, 1120475, 1051240, 1296602, 1402055, 1631118]; // gehele centen (I1)
  function meetPunt(tegel) {
    const knop = tegel.querySelector(".im-x-kerncijfer-lijnknop");
    return { r: knop.querySelector("svg").getBoundingClientRect(), k: knop.getBoundingClientRect() };
  }
  function zetPunt(tegel, i, maat) {
    const knop = tegel.querySelector(".im-x-kerncijfer-lijnknop"), stip = knop.querySelector(".im-x-kerncijfer-stip");
    tegel.dataset.i = i;
    const { r, k } = maat || meetPunt(tegel);
    stip.style.transform = "translate(" + ((r.left - k.left) + punten[i][0] / 120 * r.width).toFixed(1) + "px," + ((r.top - k.top - 4) + punten[i][1] / 40 * r.height).toFixed(1) + "px)";
    tegel.querySelector(".im-x-kerncijfer-maand").textContent = "Resultaat " + maanden[i];
    tegel.querySelector(".im-x-kerncijfer-lijnwaarde").textContent = eur(bedragen[i]);
    knop.setAttribute("aria-label", "Maand kiezen. Getoond: " + maanden[i] + ". Pijltoetsen of klikken voor een andere maand.");
  }
  const lijnen = document.querySelectorAll(".im-x-kerncijfer-lijn");
  const ro = new ResizeObserver((items) => {
    const maten = items.map((it) => meetPunt(it.target));
    items.forEach((it, n) => zetPunt(it.target, Number(it.target.dataset.i ?? 5), maten[n]));
  });
  lijnen.forEach((t) => ro.observe(t));
  function draai(kaart, om) {
    kaart.classList.toggle("im-x-kerncijfer-om", om);
    kaart.querySelector(".im-x-kerncijfer-voor .im-x-kerncijfer-draai").setAttribute("aria-expanded", String(om));
    kaart.querySelector(om ? ".im-x-kerncijfer-achter .im-x-kerncijfer-draai" : ".im-x-kerncijfer-voor .im-x-kerncijfer-draai").focus({ preventScroll: true });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const open = e.target.closest && e.target.closest(".im-x-kerncijfer-om");
      if (open) { e.preventDefault(); draai(open, false); }
      return;
    }
    const knop = e.target.closest && e.target.closest(".im-x-kerncijfer-lijnknop");
    if (!knop || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault();
    const t = knop.closest(".im-x-kerncijfer-lijn"), i = Number(t.dataset.i ?? 5);
    zetPunt(t, Math.max(0, Math.min(5, i + (e.key === "ArrowRight" ? 1 : -1))));
  });
  // 6. Rollende cijfers zetten.
  function rol(teller, tekst) {
    const kolommen = teller.querySelectorAll(".im-x-kerncijfer-rol"), cijfers = tekst.replace(/[^0-9]/g, "");
    kolommen.forEach((k, j) => { k.style.transform = "translateY(" + (-Number(cijfers[j] ?? 0) * 10) + "%)"; });
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("button");
    if (!t) return;
    // 2
    if (t.matches(".im-x-kerncijfer-lijnknop")) {
      const tegel = t.closest(".im-x-kerncijfer-lijn");
      zetPunt(tegel, (Number(tegel.dataset.i ?? 5) + 1) % 6);
      return;
    }
    const groep = t.closest(".im-x-kerncijfer-knoppen");
    if (groep && t.hasAttribute("aria-pressed")) {
      groep.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
      const vak = t.closest(".im-x-kerncijfer-vak");
      // 3 vergelijking
      const delta = vak.querySelector(".im-x-kerncijfer-delta");
      if (delta) {
        delta.classList.add("im-x-kerncijfer-wissel");
        setTimeout(() => {
          const regel = delta.parentElement;
          regel.classList.toggle("nw-kerncijfer-gunstig", t.dataset.toon === "gunstig");
          regel.classList.toggle("nw-kerncijfer-ongunstig", t.dataset.toon !== "gunstig");
          delta.querySelector(".im-x-kerncijfer-deltatekst").textContent = t.dataset.tekst;
          delta.classList.remove("im-x-kerncijfer-wissel");
        }, rustig ? 0 : 180);
      }
      // 6 rollende cijfers
      const teller = vak.querySelector(".im-x-kerncijfer-teller");
      if (teller) {
        rol(teller, t.dataset.waarde);
        vak.querySelector(".im-x-kerncijfer-tellertekst").textContent = "\\u20ac\\u00a0" + t.dataset.waarde;
        vak.querySelector(".im-x-kerncijfer-tellerlabel").textContent = t.dataset.label;
      }
      // 7 doelring
      const ring = vak.querySelector(".im-x-kerncijfer-ring");
      if (ring) {
        ring.style.setProperty("--im-x-kerncijfer-p", t.dataset.p);
        ring.setAttribute("aria-valuenow", t.dataset.p);
        ring.setAttribute("aria-valuetext", t.dataset.p + "% gereserveerd");
        ring.querySelector("span").textContent = t.dataset.p + "%";
        vak.querySelector(".im-x-kerncijfer-ringwaarde").textContent = t.dataset.bedrag;
        vak.querySelector(".im-x-kerncijfer-ringuitleg").textContent = t.dataset.tekst;
      }
      return;
    }
    // 4 berekenen
    if (t.matches(".im-x-kerncijfer-herbereken")) { bereken(t.closest(".im-x-kerncijfer-reken")); return; }
    // 5 strook
    if (t.matches("[data-im-x-kerncijfer-stap]")) {
      const strook = t.closest(".im-x-kerncijfer-strookvak").querySelector(".im-x-kerncijfer-strook");
      const breed = strook.firstElementChild.getBoundingClientRect().width + 10;
      strook.scrollBy({ left: Number(t.dataset.imXKerncijferStap) * breed, behavior: rustig ? "auto" : "smooth" });
      return;
    }
    // 8 omdraaien
    if (t.matches(".im-x-kerncijfer-draai")) {
      const kaart = t.closest(".im-x-kerncijfer-kaart");
      draai(kaart, !kaart.classList.contains("im-x-kerncijfer-om"));
    }
  });
  function bereken(vak) {
    if (!vak || vak.classList.contains("im-x-kerncijfer-bezig")) return;
    const status = vak.querySelector(".im-x-kerncijfer-rekenstatus");
    vak.classList.add("im-x-kerncijfer-bezig");
    vak.setAttribute("aria-busy", "true");
    status.textContent = "Wordt berekend\\u2026";
    setTimeout(() => {
      vak.classList.remove("im-x-kerncijfer-bezig");
      vak.setAttribute("aria-busy", "false");
      status.textContent = "Berekend door de rekenkern om " + new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
    }, rustig ? 300 : 1500);
  }
  // 5. Positie in de strook.
  document.querySelectorAll(".im-x-kerncijfer-strook").forEach((strook) => {
    let gepland = false;
    strook.addEventListener("scroll", () => {
      if (gepland) return; gepland = true;
      requestAnimationFrame(() => {
        gepland = false;
        const breed = strook.firstElementChild.getBoundingClientRect().width + 10;
        const i = Math.round(strook.scrollLeft / breed) + 1, n = strook.children.length;
        strook.closest(".im-x-kerncijfer-strookvak").querySelector(".im-x-kerncijfer-positie").textContent = Math.min(n, i) + " van " + n;
      });
    }, { passive: true });
  });
  // Opnieuw afspelen: stip terug, cijfers vanaf nul laten rollen, opnieuw berekenen.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    fig.querySelectorAll(".im-x-kerncijfer-lijn").forEach((t) => { zetPunt(t, 0); setTimeout(() => zetPunt(t, 5), 500); });
    fig.querySelectorAll(".im-x-kerncijfer-teller").forEach((teller) => {
      const nu = teller.closest(".im-x-kerncijfer-vak").querySelector("[aria-pressed=true]").dataset.waarde;
      rol(teller, "0000000"); requestAnimationFrame(() => requestAnimationFrame(() => rol(teller, nu)));
    });
    fig.querySelectorAll(".im-x-kerncijfer-reken").forEach(bereken);
  });
})();`;

// Hulpjes voor de opmaak.
const tegel = (label, waarde, { klasse = "", extra = "", nadruk = false, el = "div" } = {}) =>
  `<${el} class="nw-kerncijfer-tegel${nadruk ? " nw-kerncijfer-nadruk" : ""}${klasse ? " " + klasse : ""}"><dt class="nw-kerncijfer-label">${label}</dt><dd class="nw-kerncijfer-waarde">${waarde}</dd>${extra}</${el}>`;
const verschil = (toon, pijl, tekst) =>
  `<dd class="nw-kerncijfer-verschil nw-kerncijfer-${toon}"><span aria-hidden="true">${pijl}</span> ${tekst}</dd>`;
const uitleg = (tekst) => `<dd class="nw-kerncijfer-uitleg">${tekst}</dd>`;
const rij = (inhoud, label = "Kerncijfers") => `<dl class="nw-kerncijfer-rij" aria-label="${label}">${inhoud}</dl>`;

// Rollende cijfers: elke cijferpositie een kolom 0-9; de stand staat in een inline transform.
const teller = (tekst) =>
  `<span class="im-x-kerncijfer-teller" aria-hidden="true"><span class="im-x-kerncijfer-vast">€&nbsp;</span>${[...tekst]
    .map((c, j) =>
      /[0-9]/.test(c)
        ? `<span class="im-x-kerncijfer-kolom"><span class="im-x-kerncijfer-rol" style="--k:${j};transform:translateY(-${Number(c) * 10}%)">${[..."0123456789"].map((d) => `<span>${d}</span>`).join("")}</span></span>`
        : `<span class="im-x-kerncijfer-vast">${c}</span>`,
    )
    .join("")}</span>`;

const knoppen = (label, lijst) =>
  `<div class="im-x-kerncijfer-knoppen" role="group" aria-label="${label}">${lijst
    .map(([tekst, data, aan]) => `<button type="button" aria-pressed="${aan ? "true" : "false"}" ${data}>${tekst}</button>`)
    .join("")}</div>`;

const rekenTegel = (i, label, waarde, extra = "") =>
  `<div class="nw-kerncijfer-tegel" style="--i:${i}"><dt class="nw-kerncijfer-label">${label}</dt><dd class="nw-kerncijfer-waarde im-x-kerncijfer-cijfer">${waarde}<span class="im-x-kerncijfer-glans" aria-hidden="true"></span></dd>${extra}</div>`;

export const varianten = [
  variant(
    "Peilstreep",
    `<div class="im-x-kerncijfer-vak">${rij(
      tegel("Budget marketing besteed", `<span data-im-tel="6840.00">€&nbsp;6.840,00</span>`, {
        extra: `<dd><div class="im-x-kerncijfer-spoor" role="meter" aria-label="Deel van het budget besteed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68" aria-valuetext="68% van het budget besteed"><div class="im-x-kerncijfer-vul"></div><span class="im-x-kerncijfer-streepje" aria-hidden="true"></span></div><p class="im-x-kerncijfer-schaal"><span>68% van €&nbsp;10.000,00</span><span>grens 80%</span></p></dd>`,
      }),
    )}</div>`,
    "Het bedrag telt op en een dunne streep vult zich tot het besteedde deel; het streepje markeert de waarschuwingsgrens. Het percentage staat ook als tekst en als meter voor schermlezers.",
  ),
  variant(
    "Lijn die zich tekent",
    `<div class="im-x-kerncijfer-vak">${rij(
      `<div class="nw-kerncijfer-tegel im-x-kerncijfer-lijn" data-i="5"><dt class="nw-kerncijfer-label im-x-kerncijfer-maand">Resultaat november</dt><dd class="nw-kerncijfer-waarde im-x-kerncijfer-lijnwaarde" aria-live="polite">€&nbsp;16.311,18</dd><dd><button type="button" class="im-x-kerncijfer-lijnknop" aria-label="Maand kiezen. Getoond: november. Pijltoetsen of klikken voor een andere maand."><svg viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="im-x-kerncijfer-vlak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#316bf3" stop-opacity=".22"/><stop offset="1" stop-color="#316bf3" stop-opacity="0"/></linearGradient></defs><polygon points="0,40 0,34 24,28.2 48,31.2 72,20.6 96,16 120,6 120,40" fill="url(#im-x-kerncijfer-vlak)"/><polyline points="0,34 24,28.2 48,31.2 72,20.6 96,16 120,6" fill="none" stroke="#0051d5" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><rect class="im-x-kerncijfer-dek" x="-2" y="-2" width="124" height="44" fill="#ffffff"/></svg><span class="im-x-kerncijfer-stip"></span></button><p class="im-x-kerncijfer-hint">Juni tot en met november. Tik of gebruik de pijltoetsen.</p></dd></div>`,
    )}</div>`,
    "Een kleine lijn tekent zich van links naar rechts (een witte afdekking schuift weg, alleen transform). Tikken of de pijltoetsen kiezen een maand: de stip glijdt naar het punt en het cijfer erboven wisselt.",
  ),
  variant(
    "Vergelijking wisselt",
    `<div class="im-x-kerncijfer-vak">${rij(
      tegel("Omzet november", "€&nbsp;48.215,30", {
        extra: `<dd class="nw-kerncijfer-verschil nw-kerncijfer-gunstig" aria-live="polite"><span class="im-x-kerncijfer-delta"><span class="im-x-kerncijfer-driehoek" aria-hidden="true">▲</span><span class="im-x-kerncijfer-deltatekst">8,4% hoger dan oktober</span></span></dd><dd>${knoppen("Vergelijk met", [
          ["Vorige maand", `data-toon="gunstig" data-tekst="8,4% hoger dan oktober"`, true],
          ["Vorig jaar", `data-toon="ongunstig" data-tekst="3,1% lager dan november 2025"`, false],
        ])}</dd>`,
      }),
    )}</div>`,
    "Een kleine keuze bepaalt waarmee wordt vergeleken. De pijl draait rustig om, de kleur volgt of het gunstig is en de tekst glijdt in; de richting staat altijd ook in woorden.",
  ),
  variant(
    "Telefoon: van skelet naar scherp",
    `<div class="im-x-kerncijfer-vak"><div class="nw-kerncijfer-tel im-x-kerncijfer-reken" aria-busy="false"><p class="nw-kerncijfer-tel-kop"><strong>Overzicht</strong><span>Peildatum <span style="white-space:nowrap">25-11-2026</span></span></p>${rij(
      rekenTegel(0, "Omzet", "€&nbsp;48.215,30") + rekenTegel(1, "Kosten", "€&nbsp;31.904,12") + rekenTegel(2, "Resultaat", "€&nbsp;16.311,18") + rekenTegel(3, "Btw te betalen", "€&nbsp;9.812,40"),
    )}<div class="im-x-kerncijfer-rekenvoet"><span class="im-x-kerncijfer-rekenstatus" role="status">Berekend door de rekenkern om 09:14</span><button type="button" class="btn btn-secondary im-x-kerncijfer-herbereken">Opnieuw berekenen</button></div></div></div>`,
    "Bij berekenen verschijnt per tegel een skelet met een zachte glans; daarna worden de cijfers één voor één scherp (vervaging en doorzichtigheid). De status zegt wanneer de rekenkern klaar is.",
  ),
  variant(
    "Telefoon: veegbare strook",
    `<div class="im-x-kerncijfer-vak"><div class="nw-kerncijfer-tel im-x-kerncijfer-strookvak"><p class="nw-kerncijfer-tel-kop"><strong>Kerncijfers</strong><span>Veeg opzij</span></p><div class="im-x-kerncijfer-strook" tabindex="0" role="region" aria-label="Kerncijfers, horizontaal te scrollen">${
      tegel("Omzet", "€&nbsp;48.215,30", { el: "dl", extra: verschil("gunstig", "▲", "8,4% hoger dan oktober") }) +
      tegel("Kosten", "€&nbsp;31.904,12", { el: "dl", extra: verschil("ongunstig", "▲", "12,1% hoger dan oktober") }) +
      tegel("Resultaat", "€&nbsp;16.311,18", { nadruk: true, el: "dl", extra: verschil("gunstig", "▲", "16,3% hoger dan oktober") }) +
      tegel("Btw te betalen", "€&nbsp;9.812,40", { el: "dl", extra: uitleg("Aangifte vóór 31 januari 2027") })
    }</div><div class="im-x-kerncijfer-strookvoet"><button type="button" data-im-x-kerncijfer-stap="-1" aria-label="Vorig kerncijfer">‹</button><span class="im-x-kerncijfer-positie" aria-live="polite">1 van 4</span><button type="button" data-im-x-kerncijfer-stap="1" aria-label="Volgend kerncijfer">›</button></div></div></div>`,
    "Op een smal scherm één tegel tegelijk met een vleug van de volgende. De tegel in het midden is op volle grootte, de buren wijken iets terug (scrollgestuurde animatie, alleen transform; de tekst blijft volledig leesbaar). Knoppen en pijltoetsen werken ook.",
  ),
  variant(
    "Rollende cijfers",
    `<div class="im-x-kerncijfer-vak">${rij(
      `<div class="nw-kerncijfer-tegel"><dt class="nw-kerncijfer-label im-x-kerncijfer-tellerlabel">Openstaande debiteuren deze week</dt><dd class="nw-kerncijfer-waarde">${teller("12.450,00")}<span class="nw-kerncijfer-sr im-x-kerncijfer-tellertekst" aria-live="polite">€&nbsp;12.450,00</span></dd><dd>${knoppen("Periode", [
        ["Deze week", `data-waarde="12.450,00" data-label="Openstaande debiteuren deze week"`, true],
        ["Vorige week", `data-waarde="10.318,75" data-label="Openstaande debiteuren vorige week"`, false],
      ])}</dd></div>`,
    )}</div>`,
    "Elk cijfer rolt als een teller naar zijn nieuwe stand, kolom voor kolom iets later. Schermlezers krijgen het hele bedrag in één keer; de rollende cijfers zijn decoratie.",
  ),
  variant(
    "Doelring",
    `<div class="im-x-kerncijfer-vak">${rij(
      `<div class="nw-kerncijfer-tegel"><dt class="nw-kerncijfer-label">Btw-reservering</dt><dd class="im-x-kerncijfer-ringrij"><div class="im-x-kerncijfer-ring" role="meter" aria-label="Deel van de btw gereserveerd" aria-valuemin="0" aria-valuemax="100" aria-valuenow="82" aria-valuetext="82% gereserveerd"><span>82%</span></div><div><span class="nw-kerncijfer-waarde im-x-kerncijfer-ringwaarde" aria-live="polite">€&nbsp;8.046,17</span><span class="nw-kerncijfer-uitleg im-x-kerncijfer-ringuitleg">gereserveerd van €&nbsp;9.812,40 te betalen over het 4e kwartaal</span></div></dd><dd>${knoppen("Kwartaal", [
        ["3e kwartaal", `data-p="100" data-bedrag="€&nbsp;7.204,88" data-tekst="gereserveerd van €&nbsp;7.204,88, volledig gedekt"`, false],
        ["4e kwartaal", `data-p="82" data-bedrag="€&nbsp;8.046,17" data-tekst="gereserveerd van €&nbsp;9.812,40 te betalen over het 4e kwartaal"`, true],
      ])}</dd></div>`,
    )}</div>`,
    "Een ring vult zich tot het gereserveerde deel (een geregistreerde CSS-waarde, geen herberekening van de lay-out). Wisselen van kwartaal laat de ring vloeiend meebewegen; het percentage staat in de ring en in de meter.",
  ),
  variant(
    "Herkomst omdraaien",
    `<div class="im-x-kerncijfer-vak im-x-kerncijfer-flip"><dl class="im-x-kerncijfer-kaart" aria-label="Kerncijfer met herkomst"><div class="nw-kerncijfer-tegel im-x-kerncijfer-voor"><dt class="nw-kerncijfer-label">Kosten november</dt><dd class="nw-kerncijfer-waarde">€&nbsp;31.904,12</dd>${verschil("ongunstig", "▲", "12,1% hoger dan oktober")}<dd><button type="button" class="im-x-kerncijfer-draai" aria-expanded="false" aria-controls="im-x-kerncijfer-herkomst"><span aria-hidden="true">ⓘ</span> Hoe berekend?</button></dd></div><div class="nw-kerncijfer-tegel im-x-kerncijfer-achter" id="im-x-kerncijfer-herkomst"><dt class="nw-kerncijfer-label">Herkomst van €&nbsp;31.904,12</dt><dd><ol class="im-x-kerncijfer-pad"><li>Som van 1.284 boekingen op rekeningen 4000 tot en met 4999</li><li>Periode 1 tot en met 30 november 2026</li><li>Berekend door de rekenkern, <span style="white-space:nowrap">25-11-2026 09:14</span></li></ol></dd><dd><button type="button" class="im-x-kerncijfer-draai">‹ Terug naar het cijfer</button></dd></div></dl></div>`,
    "De tegel draait om en toont waar het cijfer vandaan komt: welke boekingen, welke periode en wanneer de rekenkern het berekende. De focus gaat mee naar de knop op de andere kant en Escape draait terug; bij minder beweging wisselt de inhoud zonder draai.",
  ),
];
