// Sectie Statusregel (kandidaat-component, nog niet in packages/ui): de inline uitkomst van een handeling onder een
// knop of formulier ("Bewaard", "Gekopieerd", een foutregel) met role=status of role=alert.
// Ontwerpverkenning (CLAUDE.md §2.1, §4.12): de toestanden tonen het patroon dat de app nu per plek bouwt (pictogram +
// tekst in een statuskleur, geen kader), maar dan met de live-regio die er altijd staat, vóórdat de tekst komt.
// De varianten zijn een laag erop. Alle voorbeeldtekst is verzonnen en bevat geen fiscale waarden.
import { variant, staat } from "../runtime.mjs";

const N = "nw-statusregel-";
const X = "im-x-statusregel-";

// Pictogrammen met enkele aanhalingstekens, zodat ze veilig als JSON in het script kunnen.
const IC = {
  succes: `<svg viewBox='0 0 24 24' focusable='false'><circle cx='12' cy='12' r='9' pathLength='1'/><path d='m8 12.5 2.8 2.8L16 9.8' pathLength='1'/></svg>`,
  kritiek: `<svg viewBox='0 0 24 24' focusable='false'><circle cx='12' cy='12' r='9'/><path d='M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6'/></svg>`,
  aandacht: `<svg viewBox='0 0 24 24' focusable='false'><path d='M12 4 3 19h18L12 4Z'/><path d='M12 10v4M12 16.8v.1'/></svg>`,
  neutraal: `<svg viewBox='0 0 24 24' focusable='false'><circle cx='12' cy='12' r='9'/><path d='M12 11v5M12 8v.1'/></svg>`,
  bezig: `<svg viewBox='0 0 24 24' focusable='false'><circle class='${N}spor' cx='12' cy='12' r='9'/><path class='${N}spin' d='M12 3a9 9 0 0 1 9 9'/></svg>`,
};

/**
 * Eén statusregel zoals het component hem zou renderen: een regio (p) die altijd in de DOM staat, met pictogram en
 * tekst erin. Een lege tekst geeft alleen de regio (toon "leeg").
 */
const regel = (toon, tekst, o = {}) => {
  const { rol = toon === "kritiek" ? "alert" : "status", regio = "", klasse = "", extra = "", bezig = false } = o;
  const inhoud =
    tekst === ""
      ? ""
      : `<span class="${N}i" aria-hidden="true">${bezig ? IC.bezig : IC[toon]}</span><span class="${N}t">${tekst}</span>`;
  return `<p class="${N}r${klasse ? " " + klasse : ""}" role="${rol}" data-toon="${toon}"${bezig ? " data-bezig" : ""}${regio ? ` data-nw-sr-regio="${regio}"` : ""}${extra}>${inhoud}</p>`;
};

/** Knop die een reeks "toon:tekst|wachttijd|toon:tekst" in de regio van de figuur afspeelt. */
const knop = (tekst, reeks, regio, klasse = "btn btn-secondary", extra = "") =>
  `<button type="button" class="${klasse}" data-nw-sr="${reeks}" data-regio="${regio}"${extra}>${tekst}</button>`;

const herstel = (toon, tekst) => ` data-herstel="${toon}:${tekst}"`;

export const css = `
/* ===== Toestanden ===== */
.${N}r { position: relative; display: flex; align-items: flex-start; gap: 8px; min-width: 0; min-height: 1.4em; margin: 0; font-size: .875rem; line-height: 1.4; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}r[data-toon="succes"] { color: var(--succes-tekst); }
.${N}r[data-toon="aandacht"] { color: var(--aandacht-tekst); }
.${N}r[data-toon="kritiek"] { color: var(--kritiek-tekst); }
.${N}i { flex: none; display: inline-grid; width: 18px; height: 18px; margin-top: 1px; }
.${N}i svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.${N}t { min-width: 0; }
.${N}spor { opacity: .25; }
.${N}spin { transform-origin: 12px 12px; animation: ${N}draai 1s linear infinite; }
@keyframes ${N}draai { to { transform: rotate(360deg); } }
.${N}merk { outline: 1px dashed var(--outline); outline-offset: 3px; border-radius: 3px; }
.${N}vorm { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; min-width: 0; }
.${N}vorm > .${N}r { width: 100%; }
.${N}rij { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; min-width: 0; }
.${N}stapel { display: grid; gap: 14px; min-width: 0; }
.${N}smal { max-width: 280px; padding: 12px; border: 1px dashed var(--outline-variant); border-radius: 8px; }
.${N}smal .${N}vorm { gap: 8px; }
.${N}smal .btn { width: 100%; }
.${N}kopje { margin: 0 0 6px; font-size: .74rem; color: var(--on-surface-variant); }
.btn[data-nw-sr][aria-disabled="true"] { opacity: .6; cursor: progress; }

/* ===== Gedeeld door de varianten ===== */
.${X}wrap { display: grid; gap: 10px; justify-items: start; width: 100%; min-width: 0; }
.${X}wrap > .${N}r { width: 100%; }

/* ===== Variant 1: Vinkje tekent zich ===== */
.${X}vink [data-toon="succes"] .${N}i svg circle { animation: ${X}teken .5s cubic-bezier(.2,.8,.2,1) both; }
.${X}vink [data-toon="succes"] .${N}i svg path { animation: ${X}teken .4s .28s cubic-bezier(.2,.8,.2,1) both; }
.${X}vink [data-toon="succes"] .${N}i svg circle, .${X}vink [data-toon="succes"] .${N}i svg path { stroke-dasharray: 1; }
.${X}vink [data-toon="succes"] .${N}t { animation: ${X}in .35s .15s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}teken { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ${X}in { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: none; } }

/* ===== Variant 2: Verdwijnt zacht, ruimte blijft ===== */
.${X}regio { min-height: 2.4em; padding-block: 3px; outline: 1px dashed var(--outline-variant); outline-offset: 3px; border-radius: 3px; }
.${X}tijd .${N}t { padding-bottom: 5px; animation: ${X}weg .4s 3.6s linear forwards; }
.${X}tijd .${N}i { animation: ${X}weg .4s 3.6s linear forwards; }
.${X}tijd .${N}t::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; border-radius: 2px; background: currentColor; opacity: .4; transform-origin: left; animation: ${X}af 4s linear forwards; }
.${X}tijd .${N}t { position: relative; }
.${X}tijd:is(:hover, :focus-within) .${N}t, .${X}tijd:is(:hover, :focus-within) .${N}i { animation-play-state: paused; }
.${X}tijd:is(:hover, :focus-within) .${N}t::after { animation-play-state: paused; }
@keyframes ${X}af { from { transform: scaleX(1); } to { transform: scaleX(0); } }
@keyframes ${X}weg { to { opacity: 0; } }

/* ===== Variant 3: Foutregel met nadruk ===== */
.${X}fout [data-toon="kritiek"] { padding: 6px 10px 6px 12px; border-radius: 6px; background: var(--kritiek-vlak); }
.${X}fout [data-toon="kritiek"]::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; border-radius: 3px; background: currentColor; transform-origin: top; animation: ${X}balk .4s cubic-bezier(.2,.8,.2,1) both; }
.${X}fout [data-toon="kritiek"] .${N}i { animation: ${X}schud .5s .1s ease-in-out both; }
@keyframes ${X}balk { from { transform: scaleY(0); } to { transform: none; } }
@keyframes ${X}schud { 0%, 100% { transform: none; } 20% { transform: translateX(-3px); } 40% { transform: translateX(3px); } 60% { transform: translateX(-2px); } 80% { transform: translateX(2px); } }

/* ===== Variant 4: Bezig wordt klaar ===== */
.${X}morf { transition: color .3s; }
.${X}morf .${N}i svg { overflow: visible; }
.${X}spoor { opacity: .22; }
.${X}draai { transform-origin: 12px 12px; }
.${X}ring { stroke-dasharray: 1 1; transition: stroke-dasharray .4s ease-out; }
.${X}vinkje { stroke-dasharray: 1; stroke-dashoffset: 0; transition: stroke-dashoffset .4s .05s cubic-bezier(.2,.8,.2,1); }
.${X}morf:is([data-fase="bezig"], [data-fase="rond"]) .${X}vinkje { stroke-dashoffset: 1; transition: none; }
.${X}morf[data-fase="bezig"] .${X}ring { stroke-dasharray: .28 1; }
.${X}morf:is([data-fase="bezig"], [data-fase="rond"]) .${X}draai { animation: ${N}draai .9s linear infinite; }
.${X}morf .${X}nieuw { animation: ${X}in .3s cubic-bezier(.2,.8,.2,1) both; }

/* ===== Variant 5: Laatste uitkomsten ===== */
.${X}log { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; width: 100%; }
.${X}li { display: flex; align-items: flex-start; gap: 8px; min-width: 0; font-size: .8125rem; line-height: 1.4; color: var(--on-surface-variant); animation: ${X}in .3s cubic-bezier(.2,.8,.2,1) both; }
.${X}li .${N}i { width: 16px; height: 16px; }
.${X}li .${N}i svg { width: 16px; height: 16px; }
.${X}li[data-toon="succes"] .${N}i { color: var(--succes-tekst); }
.${X}li[data-toon="kritiek"] .${N}i { color: var(--kritiek-tekst); }
.${X}li[data-toon="aandacht"] .${N}i { color: var(--aandacht-tekst); }
.${X}geschiedenis { width: 100%; margin-top: 2px; padding-top: 8px; border-top: 1px solid var(--outline-variant); }

/* ===== Variant 6: Toon wisselt zacht ===== */
.${X}toon { margin: 0; padding: 0; border: 0; min-width: 0; }
.${X}toon legend { padding: 0; margin-bottom: 6px; font-size: .74rem; color: var(--on-surface-variant); }
.${X}pillen { display: flex; flex-wrap: wrap; gap: 8px; }
.${X}pil { position: relative; display: inline-flex; min-width: 0; }
.${X}pil input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.${X}pil span { display: inline-flex; align-items: center; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 999px; background: var(--surface-lowest); font-size: .875rem; color: var(--on-surface); transition: background-color .2s, border-color .2s, color .2s; }
.${X}pil input:checked + span { border-color: var(--primary); background: var(--surface-low); color: var(--primary); font-weight: 600; }
.${X}pil input:focus-visible + span { outline: 2px solid var(--primary); outline-offset: 2px; }
.${X}wissel { transition: color .3s; }
.${X}wissel .${N}spin { animation-play-state: paused; }
.${X}wissel[data-bezig] .${N}spin { animation-play-state: running; }
.${X}stapeling { display: grid; }
.${X}stapeling > span { grid-area: 1 / 1; opacity: 0; transform: scale(.7); transition: opacity .25s, transform .35s cubic-bezier(.2,.8,.2,1); }
.${X}wissel[data-toon="succes"] .${X}s, .${X}wissel[data-toon="aandacht"] .${X}a, .${X}wissel[data-toon="kritiek"] .${X}k, .${X}wissel[data-bezig] .${X}b { opacity: 1; transform: none; }
.${X}wissel[data-bezig] .${X}s { opacity: 0; transform: scale(.7); }
.${X}wissel .${X}nieuw { animation: ${X}in .3s cubic-bezier(.2,.8,.2,1) both; }

/* ===== Variant 7: Automatisch bewaren bij het veld ===== */
.${X}veld { display: grid; gap: 6px; width: 100%; min-width: 0; }
.${X}veld label { font-size: .8125rem; font-weight: 600; color: var(--on-surface); }
.${X}veld .input { min-height: 44px; }
.${X}lijn { height: 2px; margin-top: -4px; overflow: hidden; border-radius: 2px; }
.${X}lijn span { display: block; width: 40%; height: 100%; background: var(--info-tekst); opacity: 0; transition: opacity .2s; }
.${X}auto:has([data-bezig]) .${X}lijn span { opacity: 1; animation: ${X}loop 1.1s ease-in-out infinite; }
@keyframes ${X}loop { from { transform: translateX(-100%); } to { transform: translateX(250%); } }

/* ===== Variant 8: Onder de knop in een telefoonbalk ===== */
.${X}tel { flex: 1 1 260px; width: 100%; max-width: 340px; min-width: 0; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 22px; background: var(--surface); overflow: hidden; }
.${X}tel-in { padding: 14px 16px 12px; display: grid; gap: 4px; }
.${X}tel-in h4 { margin: 0; font-size: .95rem; }
.${X}tel-in p { margin: 0; font-size: .8125rem; color: var(--on-surface-variant); }
.${X}bal { display: grid; gap: 8px; padding: 10px 16px 14px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${X}bal .${N}r { min-height: 2.8em; }
.${X}bal .${N}r[data-toon] .${N}i, .${X}bal .${N}r[data-toon] .${N}t { animation: ${X}schuif .35s cubic-bezier(.2,.8,.2,1) both; }
.${X}bal .btn { width: 100%; min-height: 48px; }
.${X}streep { justify-self: center; width: 90px; height: 4px; margin-top: 2px; border-radius: 4px; background: var(--outline-variant); }
@keyframes ${X}schuif { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .${X}tijd .${N}t::after { display: none; }
  .${X}morf .${X}draai { animation: none; }
}
`;

export const js = `(() => {
  const N = "${N}", X = "${X}";
  const IC = ${JSON.stringify(IC)};
  const tijd = () => new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
  const regioIn = (fig, naam) => fig.querySelector('[data-nw-sr-regio="' + naam + '"]');
  // Vult de regio opnieuw (nieuwe knooppunten: de live-regio zelf blijft staan en kondigt de nieuwe tekst aan).
  const zet = (regio, toon, tekst) => {
    if (!regio) return;
    regio.removeAttribute("data-bezig");
    regio.textContent = "";
    if (!tekst || toon === "leeg") { regio.dataset.toon = "leeg"; return; }
    const bezig = toon === "bezig", t = bezig ? "neutraal" : toon;
    regio.dataset.toon = t;
    if (bezig) regio.setAttribute("data-bezig", "");
    const i = document.createElement("span");
    i.className = N + "i"; i.setAttribute("aria-hidden", "true"); i.innerHTML = bezig ? IC.bezig : IC[t];
    const s = document.createElement("span");
    s.className = N + "t"; s.textContent = tekst;
    regio.append(i, s);
  };
  const nieuweTekst = (regio, tekst) => {
    const oud = regio.querySelector("." + N + "t"), s = document.createElement("span");
    s.className = N + "t " + X + "nieuw"; s.textContent = tekst;
    if (oud) oud.replaceWith(s); else regio.append(s);
  };
  const vrij = (fig) => fig.querySelectorAll('[data-nw-sr][aria-disabled="true"]').forEach((k) => k.removeAttribute("aria-disabled"));

  // Reeks "toon:tekst|wachttijd|toon:tekst"; de knop is geblokkeerd tot de reeks klaar is.
  const reeks = (fig, knop) => {
    if (knop.getAttribute("aria-disabled") === "true") return;
    const regio = regioIn(fig, knop.dataset.regio), stappen = knop.dataset.nwSr.split("|");
    clearTimeout(fig._srt); vrij(fig);
    const stap = (n) => {
      const delen = stappen[n].split(":");
      zet(regio, delen[0], delen.slice(1).join(":"));
      if (stappen.length > n + 2) { knop.setAttribute("aria-disabled", "true"); fig._srt = setTimeout(() => stap(n + 2), Number(stappen[n + 1])); }
      else knop.removeAttribute("aria-disabled");
    };
    stap(0);
  };

  // Variant 4: ring draait, sluit zich en wordt een vinkje.
  const morf = (fig, knop) => {
    if (knop.getAttribute("aria-disabled") === "true") return;
    const regio = regioIn(fig, knop.dataset.regio);
    clearTimeout(fig._srt); vrij(fig);
    knop.setAttribute("aria-disabled", "true");
    regio.dataset.fase = "bezig"; regio.dataset.toon = "neutraal"; nieuweTekst(regio, "Bezig met bewaren\\u2026");
    fig._srt = setTimeout(() => {
      regio.dataset.fase = "rond";
      fig._srt = setTimeout(() => {
        regio.dataset.fase = "klaar"; regio.dataset.toon = "succes"; nieuweTekst(regio, "Bewaard.");
        knop.removeAttribute("aria-disabled");
      }, 450);
    }, 1100);
  };

  // Variant 5: de vorige uitkomst gaat naar de lijst eronder (hoogstens drie).
  const logboek = (fig, knop) => {
    const regio = regioIn(fig, knop.dataset.regio), lijst = fig.querySelector("[data-nw-sr-log]");
    const huidig = regio.querySelector("." + N + "t");
    if (huidig && lijst) {
      const li = document.createElement("li"), toon = regio.dataset.toon;
      li.className = X + "li"; li.dataset.toon = toon;
      li.innerHTML = '<span class="' + N + 'i" aria-hidden="true">' + IC[toon] + "</span><span></span>";
      li.lastChild.textContent = huidig.textContent;
      lijst.prepend(li);
      while (lijst.children.length > 3) lijst.lastChild.remove();
    }
    zet(regio, "succes", "Bewaard om " + tijd() + ".");
  };

  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-nw-sr]");
    const fig = k && k.closest("figure");
    if (!fig) return;
    const a = k.dataset.nwSr;
    if (a === "morf") morf(fig, k); else if (a === "log") logboek(fig, k); else reeks(fig, k);
  });

  // Variant 6: de gekozen toon bepaalt kleur en pictogram; de regio zelf blijft staan.
  const TOON = { succes: "Bewaard.", aandacht: "Bewaard, maar twee regels hebben nog geen btw-code.", kritiek: "Bewaren mislukt: geen verbinding.", bezig: "Bezig met bewaren\\u2026" };
  document.addEventListener("change", (e) => {
    const r = e.target;
    if (!r.matches || !r.matches("[data-nw-sr-toonkeuze] input")) return;
    const fig = r.closest("figure"), regio = regioIn(fig, "v6"), v = r.value;
    if (v === "bezig") { regio.dataset.toon = "neutraal"; regio.setAttribute("data-bezig", ""); }
    else { regio.dataset.toon = v; regio.removeAttribute("data-bezig"); }
    nieuweTekst(regio, TOON[v]);
  });

  // Variant 7: tijdens het typen "bezig", een moment na de laatste toets "bewaard".
  document.addEventListener("input", (e) => {
    const v = e.target.closest && e.target.closest("[data-nw-sr-veld]");
    const fig = v && v.closest("figure");
    if (!fig) return;
    const regio = regioIn(fig, "v7");
    if (!regio.hasAttribute("data-bezig")) zet(regio, "bezig", "Wijzigingen worden bewaard\\u2026");
    clearTimeout(fig._srt);
    fig._srt = setTimeout(() => zet(regio, "succes", "Alle wijzigingen bewaard."), 900);
  });

  // Variant 2: na de terugtelling is de regel weg en blijft de lege regio staan.
  document.addEventListener("animationend", (e) => {
    if (e.animationName !== X + "weg" || !e.target.matches("." + N + "t")) return;
    const regio = e.target.closest("[data-nw-sr-regio]");
    if (regio && regio.closest("." + X + "tijd")) zet(regio, "leeg", "");
  });

  // Opnieuw afspelen (runtime): regio's met een beginstand krijgen die terug.
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    clearTimeout(fig._srt); vrij(fig);
    fig.querySelectorAll("[data-herstel]").forEach((regio) => {
      const delen = regio.dataset.herstel.split(":");
      zet(regio, delen[0], delen.slice(1).join(":"));
    });
    fig.querySelectorAll("[data-fase]").forEach((regio) => { regio.dataset.fase = "klaar"; regio.dataset.toon = "succes"; nieuweTekst(regio, "Bewaard."); });
  });
})();`;

export const sectie = {
  titel: "Statusregel (inline uitkomst van een handeling)",
  doel:
    "Eén regel tekst onder een knop of formulier die meldt hoe een handeling is afgelopen (\"Bewaard\", \"Gekopieerd\", een foutregel), met een pictogram en een statuskleur en met role=status of role=alert. Gebruik hem voor de uitkomst van één handeling op de plek waar die handeling plaatsvond; een melding met kader, een fout bij één veld en een zwevende toast zijn andere onderdelen. Nog geen component in packages/ui; nu bouwen ongeveer 90 bestanden hem los (eigen telling met grep: een `<p>` of `<span>` met `role=\"status\"` of `role=\"alert\"` en een `text-status-…-tekst`-klasse; zonder de kleureis ruim 180; het exacte aantal hangt af van de telmethode, bijvoorbeeld bij JSX over meerdere regels), onder meer apps/web/src/gemeenschap/ActieKaart.tsx, apps/web/src/paginas/dossier/DossierActies.tsx en apps/web/src/paginas/medewerkerportaal/Beveiliging.tsx; ook packages/ui bouwt hem in ongeveer 6 bestanden zelf, onder meer packages/ui/src/componenten/Paginering.tsx (een deel van die treffers, zoals VeldFout, Voortgangsbalk en KleurKiezer, is geen statusregel na een handeling). Rol, kleur en marge verschillen per plek, en ActieKaart en DossierActies renderen het element pas als er een uitkomst of fout is: een schermlezer kan de aankondiging dan missen omdat de regio nog niet bestond (uit de code gelezen, niet in een browser waargenomen).",
  props: [
    ["toon", "'succes' | 'kritiek' | 'aandacht' | 'neutraal'", "Bepaalt kleur en pictogram. Standaard 'neutraal'."],
    ["children", "ReactNode", "De tekst. Leeg of weggelaten: de regio blijft in de DOM staan, zodat een schermlezer de volgende tekst aankondigt."],
    ["icoon", "ReactNode | false", "Eigen pictogram; standaard dat van de toon. Bij false blijft kleur niet de enige drager als de tekst met een woord begint (\"Fout: …\")."],
    ["dringend", "boolean", "true geeft role=\"alert\" in plaats van role=\"status\". Standaard true bij toon 'kritiek'."],
    ["bezig", "boolean", "Toont een draaiend pictogram bij toon 'neutraal'; staat stil bij prefers-reduced-motion."],
    ["id", "string", "Zodat de knop of het veld ernaar kan verwijzen met aria-describedby."],
  ],
  staten: [
    staat(
      "Leeg: de regio staat er al",
      `<div class="${N}vorm">${knop("Bewaar wijzigingen", "bezig:Bezig met bewaren…|1000|succes:Wijzigingen bewaard.", "a", "btn btn-primary")}${regel("leeg", "", { regio: "a", klasse: N + "merk" })}</div>`,
      "De gestippelde rand laat alleen in de catalogus zien waar de regio staat; in het product is hij onzichtbaar. De ruimte is gereserveerd, dus er springt niets als de tekst komt. Klik op de knop: de regio blijft dezelfde `p` met `role=\"status\"`.",
    ),
    staat(
      "Succes met vinkje",
      `<div class="${N}stapel"><div class="${N}vorm"><button type="button" class="btn btn-secondary">Kopieer betaallink</button>${regel("succes", "Gekopieerd.")}</div><div class="${N}vorm"><button type="button" class="btn btn-primary">Bewaar als concept</button>${regel("succes", "Concept van factuur 2026-0142 bewaard.")}</div></div>`,
      "Pictogram en tekst dragen de uitkomst; de groene kleur is een extra. Geen kader en geen sluitknop: de regel verandert pas bij de volgende handeling.",
    ),
    staat(
      "Fout met role=alert",
      `<div class="${N}vorm">${knop("Bewaar opnieuw", "kritiek:Bewaren mislukt: geen verbinding. Er is niets gewijzigd; probeer het opnieuw.", "f", "btn btn-primary")}${regel("kritiek", "Bewaren mislukt: geen verbinding. Er is niets gewijzigd; probeer het opnieuw.", { regio: "f" })}</div>`,
      "Een foutregel is assertief (`role=\"alert\"`): de schermlezer onderbreekt zijn zin. De tekst zegt wat er mis ging en wat de gebruiker kan doen. Een fout bij één invoerveld hoort bij dat veld, niet hier.",
    ),
    staat(
      "Aandacht",
      `<div class="${N}stapel">${regel("aandacht", "Bewaard, maar 2 regels hebben nog geen btw-code.")}${regel("aandacht", "Je bent offline: wijzigingen worden bewaard zodra er weer verbinding is.")}</div>`,
      "Voor een uitkomst die gelukt is met een kanttekening, of een toestand die om een blik vraagt zonder dat er iets is misgegaan. Beleefd (`role=\"status\"`).",
    ),
    staat(
      "Neutraal en bezig",
      `<div class="${N}vorm">${knop("Controleer", "bezig:Bezig met controleren…|1400|succes:Controle klaar: geen afwijkingen gevonden.", "n")}${regel("bezig", "Bezig met controleren…", { regio: "n", bezig: true, rol: "status" }).replace('data-toon="bezig"', 'data-toon="neutraal"')}${regel("neutraal", "Laatst bewaard vandaag om 09:14.")}</div>`,
      "Neutraal is een mededeling zonder oordeel; met `bezig` draait het pictogram (en staat stil bij verminderde beweging). Klik op *Controleer*: bezig, daarna succes in dezelfde regio.",
    ),
    staat(
      "Op telefoonbreedte (280 px)",
      `<div class="${N}smal"><div class="${N}vorm"><button type="button" class="btn btn-primary">Bewaar als concept</button>${regel("aandacht", "Bewaard, maar het btw-nummer van de klant ontbreekt nog; vul het aan voordat je het factuurconcept zelf verstuurt.")}</div></div>`,
      "Een lange regel breekt af over meerdere regels; het pictogram blijft bovenaan uitgelijnd en de tekst loopt nooit buiten het kader. Geen vaste breedte.",
    ),
  ],
  verbeterpunten: [
    "De live-regio hoort er altijd te staan, vóór de tekst komt: nu renderen ActieKaart en DossierActies het element pas als er tekst is, zodat een schermlezer de eerste aankondiging kan missen. Eén component dat de regio vasthoudt lost dat overal tegelijk op.",
    "Eén vocabulaire in plaats van een tekstkleur-klasse en marge per plek: vier tonen met vast pictogram, kleur en ritme, waarbij kleur nooit de enige drager is.",
    "Eén plek die kiest tussen role=status en role=alert (prop `dringend`), in plaats van per bouwsel te raden; nu gebruikt ActieKaart role=status ook voor een mislukte actie.",
  ],
};

export const varianten = [
  variant(
    "Vinkje tekent zich",
    `<div class="${X}wrap ${X}vink">${knop("Bewaar wijzigingen", "bezig:Bezig met bewaren…|800|succes:Wijzigingen bewaard.", "v1", "btn btn-primary")}${regel("succes", "Wijzigingen bewaard.", { regio: "v1", extra: herstel("succes", "Wijzigingen bewaard.") })}</div>`,
    "De ring en het vinkje worden na elkaar getekend, daarna schuift de tekst erbij. Klik op *Bewaar* (of ↻): de regio blijft staan, de inhoud wordt nieuw. Bij verminderde beweging staat het vinkje er meteen.",
  ),
  variant(
    "Verdwijnt zacht, ruimte blijft",
    `<div class="${X}wrap ${X}tijd">${knop("Bewaar", "succes:Bewaard.", "v2")}${regel("succes", "Bewaard.", { regio: "v2", klasse: X + "regio", extra: herstel("succes", "Bewaard.") })}</div>`,
    "Een lijntje onder de tekst telt vier seconden af, waarna de regel vervaagt en de lege regio blijft staan: de layout springt niet. Het timerlijntje en het vervagen stoppen zolang de aanwijzer of de focus bij de regel is. Vanzelf verdwijnen is alleen geschikt voor niet-essentiële bevestigingen en nooit voor een fout of een tekst die iemand nog moet kunnen lezen. Klik op *Bewaar* of ↻ voor een nieuwe ronde.",
  ),
  variant(
    "Foutregel met nadruk",
    `<div class="${X}wrap ${X}fout">${knop("Opnieuw proberen", "kritiek:Nog steeds geen verbinding. Je wijzigingen staan nog in het formulier.", "v3")}${regel("kritiek", "Bewaren mislukt: geen verbinding. Je wijzigingen staan nog in het formulier.", { regio: "v3", extra: herstel("kritiek", "Bewaren mislukt: geen verbinding. Je wijzigingen staan nog in het formulier.") })}</div>`,
    "Een lichte rode ondergrond, een accentstreep die inschuift en een pictogram dat één keer schudt. `role=\"alert\"`, alleen voor echte foutteksten: een voortgangstekst als \"Opnieuw verbinden…\" hoort in een `role=\"status\"`-regio en niet hier. In deze demo mislukt *Opnieuw proberen* telkens; in het product wist een geslaagde poging de regel.",
  ),
  variant(
    "Bezig wordt klaar",
    `<div class="${X}wrap">${knop("Bewaar", "morf", "v4")}<p class="${N}r ${X}morf" role="status" data-toon="succes" data-fase="klaar" data-nw-sr-regio="v4"><span class="${N}i" aria-hidden="true"><svg viewBox='0 0 24 24' focusable='false'><circle class="${X}spoor" cx='12' cy='12' r='9'/><g class="${X}draai"><circle class="${X}ring" cx='12' cy='12' r='9' pathLength='1'/></g><path class="${X}vinkje" d='m8 12.5 2.8 2.8L16 9.8' pathLength='1'/></svg></span><span class="${N}t">Bewaard.</span></p></div>`,
    "Eén pictogram voor de hele handeling: de ring draait, sluit zich en wordt een vinkje, terwijl de tekst van grijs naar groen gaat. Zo ziet de gebruiker dat het dezelfde handeling is. Klik op *Bewaar*.",
  ),
  variant(
    "Laatste uitkomsten",
    `<div class="${X}wrap">${knop("Bewaar", "log", "v5")}${regel("succes", "Bewaard om 14:32.", { regio: "v5" })}<div class="${X}geschiedenis"><p class="${N}kopje" id="${X}kop5">Eerder vandaag</p><ol class="${X}log" aria-labelledby="${X}kop5" data-nw-sr-log><li class="${X}li" data-toon="succes"><span class="${N}i" aria-hidden="true">${IC.succes}</span><span>Bewaard om 14:30.</span></li><li class="${X}li" data-toon="kritiek"><span class="${N}i" aria-hidden="true">${IC.kritiek}</span><span>Bewaren mislukt om 14:28: geen verbinding.</span></li></ol></div></div>`,
    "De nieuwste uitkomst staat in de regio; de vorige schuift naar een rustige lijst (hoogstens drie), zodat een gemiste melding terug te lezen is. De lijst is niet live. Klik op *Bewaar*.",
  ),
  variant(
    "Toon wisselt zacht",
    `<div class="${X}wrap"><fieldset class="${X}toon" data-nw-sr-toonkeuze><legend>Toon van de regel (voorbeeld)</legend><div class="${X}pillen"><label class="${X}pil"><input type="radio" name="${X}toon" value="succes" checked><span>Succes</span></label><label class="${X}pil"><input type="radio" name="${X}toon" value="aandacht"><span>Aandacht</span></label><label class="${X}pil"><input type="radio" name="${X}toon" value="kritiek"><span>Fout</span></label><label class="${X}pil"><input type="radio" name="${X}toon" value="bezig"><span>Bezig</span></label></div></fieldset><p class="${N}r ${X}wissel" role="status" data-toon="succes" data-nw-sr-regio="v6"><span class="${N}i ${X}stapeling" aria-hidden="true"><span class="${X}s">${IC.succes}</span><span class="${X}a">${IC.aandacht}</span><span class="${X}k">${IC.kritiek}</span><span class="${X}b">${IC.bezig}</span></span><span class="${N}t">Bewaard.</span></p></div>`,
    "Dezelfde regio verandert van kleur en pictogram in plaats van te verdwijnen en terug te komen; de rol blijft `status`, zodat de wissel niet midden in een zin schreeuwt. Een echte foutregel gebruikt `dringend`.",
  ),
  variant(
    "Automatisch bewaren bij het veld",
    `<div class="${X}wrap ${X}auto"><div class="${X}veld" data-nw-sr-veld><label for="${X}notitie">Notitie bij factuur</label><input class="input" id="${X}notitie" type="text" value="Betaald via bankoverschrijving" autocomplete="off" aria-describedby="${X}status"><div class="${X}lijn" aria-hidden="true"><span></span></div><p class="${N}r" id="${X}status" role="status" data-toon="succes" data-nw-sr-regio="v7"${herstel("succes", "Alle wijzigingen bewaard.")}><span class="${N}i" aria-hidden="true">${IC.succes}</span><span class="${N}t">Alle wijzigingen bewaard.</span></p></div></div>`,
    "Typ in het veld: de regel meldt *bezig* terwijl je typt (met een rustig lopend lijntje) en een moment na de laatste toets *bewaard*. De regel is met `aria-describedby` aan het veld gekoppeld.",
  ),
  variant(
    "Onder de knop in een telefoonbalk",
    `<div class="${X}tel"><div class="${X}tel-in"><h4>Factuur 2026-0142</h4><p>Concept · Bakkerij De Korenaar</p></div><div class="${X}bal">${regel("succes", "Concept bewaard. Verzenden doe je zelf, wanneer je klaar bent.", { regio: "v8", extra: herstel("succes", "Concept bewaard. Verzenden doe je zelf, wanneer je klaar bent.") })}${knop("Bewaar als concept", "bezig:Bezig met bewaren…|900|succes:Concept bewaard. Verzenden doe je zelf, wanneer je klaar bent.", "v8", "btn btn-primary")}<span class="${X}streep" aria-hidden="true"></span></div></div>`,
    "De vaste actiebalk van een telefoonscherm: de regel staat boven de volle-breedte-knop en schuift omhoog bij elke nieuwe uitkomst. Twee regels ruimte zijn gereserveerd, dus de knop verspringt niet. Klik op de knop.",
  ),
];
