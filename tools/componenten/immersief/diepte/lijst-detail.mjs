// Lijst-detailweergave met diepte: twee varianten op de kandidaat nieuw/lijst-detail.mjs (lijst met bankmutaties en het
// detail van de gekozen mutatie). Ontwerp, geen implementatie in packages/ui (CLAUDE.md §2.1).
// Bedragen in gehele centen (CLAUDE.md §0.6 I1); de termen volgen nieuw/lijst-detail.mjs.
import { diepte } from "../runtime.mjs";

const MUT = [
  { id: "m1041", nr: 1041, naam: "Drukkerij Van Dalen", oms: "Factuur 2026-0412 drukwerk", datum: "24-11-2026", centen: 123456, richting: "debet", st: ["neutraal", "Open"], boeking: "Nog niet gekoppeld aan een boeking", voorstel: true },
  { id: "m1042", nr: 1042, naam: "Bakkerij De Korenaar", oms: "Betaling factuur F-2026-118", datum: "23-11-2026", centen: 245000, richting: "credit", st: ["succes", "Gekoppeld"], boeking: "Gekoppeld aan boeking 317" },
  { id: "m1043", nr: 1043, naam: "Energiebedrijf Noordlicht", oms: "Termijnbedrag november", datum: "22-11-2026", centen: 18740, richting: "debet", st: ["aandacht", "Ter controle"], boeking: "Nog niet gekoppeld aan een boeking", reden: "Zelfde bedrag en dag als mutatie 1039" },
  { id: "m1044", nr: 1044, naam: "Hofstede Vastgoed", oms: "Huur kantoorruimte december", datum: "21-11-2026", centen: 95000, richting: "debet", st: ["neutraal", "Open"], boeking: "Nog niet gekoppeld aan een boeking" },
];

const euro = (c) => `€&nbsp;${String(Math.floor(c / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${String(c % 100).padStart(2, "0")}`;
const som = (m) => `<span class="im-d-lijst-detail-som im-d-lijst-detail-${m.richting}">${m.richting === "debet" ? "&minus;" : "+"}&nbsp;${euro(m.centen)}</span>`;
const IC = { neutraal: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", aandacht: "M12 4l9 16H3zM12 10v4M12 17h.01", succes: "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM8.5 12.5l2.5 2.5 4.5-5" };
const badge = (m) => `<span class="badge badge-${m.st[0]}"><svg class="im-d-lijst-detail-bi" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${IC[m.st[0]]}"/></svg>${m.st[1]}</span>`;

const rij = (m, gekozen, extra = "") =>
  `<li><button type="button" class="im-d-lijst-detail-rij" data-ldd-kies="${m.id}"${extra}${gekozen === m.id ? ' aria-current="true"' : ""}><span class="im-d-lijst-detail-r1"><span class="im-d-lijst-detail-naam">${m.naam}</span>${som(m)}</span><span class="im-d-lijst-detail-r2"><span class="im-d-lijst-detail-oms">${m.datum} · ${m.oms}</span>${badge(m)}</span></button></li>`;

const inhoud = (pre, m, gekozen) => {
  const regels = [["Status", badge(m)], ...(m.reden ? [["Reden", m.reden]] : []), ["Koppeling met een boeking", m.boeking], ["Boekdatum", m.datum], ["Tegenpartij", m.naam], ["Omschrijving", m.oms]];
  return `<div class="im-d-lijst-detail-inh" data-ldd-inh="${m.id}"${gekozen === m.id ? "" : " hidden"}><h4 class="im-d-lijst-detail-titel" id="${pre}-t-${m.id}" tabindex="-1" data-ldd-titel>Bankmutatie ${m.nr}</h4><p class="im-d-lijst-detail-soort">${m.richting === "credit" ? "Bijschrijving" : "Afschrijving"}</p><p class="im-d-lijst-detail-groot">${som(m)}</p>${m.voorstel ? '<p class="im-d-lijst-detail-voorstel"><strong>Voorstel (rekenregel, geen AI).</strong> Mogelijk hoort deze mutatie bij inkoopfactuur 2026-0412. Er is nog niets geboekt; koppelen bevestigt u zelf.</p>' : ""}<dl class="im-d-lijst-detail-dl">${regels.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join("")}</dl></div>`;
};

const lijst = (pre, gekozen, extra) =>
  `<section class="im-d-lijst-detail-lijst" aria-labelledby="${pre}-k"><div class="im-d-lijst-detail-lkop"><h4 id="${pre}-k">Bankmutaties</h4><span>${MUT.length} mutaties</span></div><ul class="im-d-lijst-detail-items">${MUT.map((m) => rij(m, gekozen, extra)).join("")}</ul></section>`;

export const css = `
.im-d-lijst-detail-pod { container: ldd / inline-size; width: 100%; max-width: 100%; min-width: 0; padding: 14px 12px 34px; box-sizing: border-box; }
.im-d-lijst-detail-kader { --ldd-lijst: light-dark(var(--surface-lowest), var(--surface-low)); --ldd-goot: light-dark(var(--surface-low), var(--surface-lowest)); --ldd-rij: light-dark(var(--surface-lowest), var(--surface-low)); --ldd-rij-hoog: light-dark(var(--surface-lowest), var(--surface-container)); --ldd-hover: light-dark(var(--surface-low), var(--surface-container)); --ldd-aan: light-dark(var(--surface-container), var(--surface-high)); --ldd-paneel: light-dark(var(--surface-lowest), var(--surface-high)); --ldd-vel: light-dark(var(--surface-lowest), var(--surface-container)); --ldd-laag1: light-dark(var(--surface-low), var(--surface-low)); --ldd-laag2: light-dark(var(--surface), var(--surface-lowest)); --ldd-licht: light-dark(transparent, color-mix(in srgb, var(--on-surface) 9%, transparent)); position: relative; isolation: isolate; width: 100%; max-width: 640px; margin-inline: auto; text-align: left; font-size: .875rem; line-height: 1.35; color: var(--on-surface); overflow-wrap: break-word; }
.im-d-lijst-detail-lijst { min-width: 0; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--ldd-lijst); }
.im-d-lijst-detail-lkop { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 10px; padding: 12px 14px 10px; border-bottom: 1px solid var(--outline-variant); }
.im-d-lijst-detail-lkop h4 { margin: 0; font-size: .95rem; }
.im-d-lijst-detail-lkop > span { color: var(--on-surface-variant); font-size: .78rem; }
.im-d-lijst-detail-items { list-style: none; margin: 0; padding: 0; }
.im-d-lijst-detail-rij { position: relative; isolation: isolate; display: grid; gap: 4px; width: 100%; min-height: 64px; padding: 10px 14px; border: 0; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.im-d-lijst-detail-rij:focus-visible, .im-d-lijst-detail-sluit:focus-visible, .im-d-lijst-detail-titel:focus-visible { outline: 3px solid var(--secondary); outline-offset: -3px; }
.im-d-lijst-detail-r1, .im-d-lijst-detail-r2 { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 10px; min-width: 0; }
.im-d-lijst-detail-r2 { align-items: center; }
.im-d-lijst-detail-naam { min-width: 0; font-weight: 600; overflow-wrap: normal; hyphens: manual; }
.im-d-lijst-detail-oms { min-width: 0; color: var(--on-surface-variant); font-size: .8rem; }
.im-d-lijst-detail-som { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
.im-d-lijst-detail-credit { color: var(--succes-tekst); }
.im-d-lijst-detail-bi { flex: none; width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.im-d-lijst-detail-titel { margin: 0; font-size: 1.05rem; border-radius: 4px; overflow-wrap: normal; hyphens: manual; }
.im-d-lijst-detail-soort { margin: 2px 0 0; color: var(--on-surface-variant); }
.im-d-lijst-detail-groot { margin: 6px 0 12px; font-size: 1.4rem; }
.im-d-lijst-detail-groot .im-d-lijst-detail-som { font-weight: 700; }
.im-d-lijst-detail-voorstel { margin: 0 0 12px; padding: 8px 10px; border-left: 3px solid var(--secondary); border-radius: 4px; background: var(--surface-low); color: var(--on-surface-variant); font-size: .82rem; }
.im-d-lijst-detail-dl { display: grid; gap: 8px; margin: 0; padding-top: 10px; border-top: 1px solid var(--outline-variant); }
.im-d-lijst-detail-dl dt { color: var(--on-surface-variant); font-size: .78rem; }
.im-d-lijst-detail-dl dd { margin: 0; min-width: 0; }
.im-d-lijst-detail-inh[hidden] { display: none; }
.im-d-lijst-detail-sluit { position: relative; flex: none; min-width: 44px; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline-variant); border-radius: 8px; background: var(--surface-low); font: inherit; font-size: .84rem; font-weight: 600; color: var(--on-surface); cursor: pointer; }

/* 1. Detailpaneel dat over de lijst schuift (niveau 4 boven niveau 1, met sluier) */
.im-d-lijst-detail-over { height: 540px; }
.im-d-lijst-detail-over .im-d-lijst-detail-lijst { display: flex; flex-direction: column; height: 100%; box-sizing: border-box; overflow: hidden; box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 1px 3px rgba(15,42,92,.08); }
.im-d-lijst-detail-over .im-d-lijst-detail-items { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.im-d-lijst-detail-over .im-d-lijst-detail-items > li + li { border-top: 1px solid var(--surface-container); }
.im-d-lijst-detail-over .im-d-lijst-detail-rij:hover { background: var(--ldd-hover); }
.im-d-lijst-detail-over .im-d-lijst-detail-rij[aria-expanded="true"] { background: var(--ldd-aan); box-shadow: inset 3px 0 0 var(--primary); }
.im-d-lijst-detail-sluier { position: absolute; z-index: 1; inset: 0; border-radius: 12px; background: rgba(15,42,92,.16); }
.im-d-lijst-detail-paneel { position: absolute; z-index: 2; top: 10px; right: 8px; bottom: 10px; width: min(calc(100% - 44px), 330px); box-sizing: border-box; overflow-y: auto; overscroll-behavior: contain; padding: 14px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--ldd-paneel);
  box-shadow: inset 0 1px 0 var(--ldd-licht), 0 8px 16px rgba(15,42,92,.12), 0 24px 56px rgba(15,42,92,.16); }
.im-d-lijst-detail-pkop { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 6px 10px; margin-bottom: 4px; }
.im-d-lijst-detail-pkop > p { margin: 0; padding-top: 2px; font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--primary); }
.im-d-lijst-detail-sluier[hidden], .im-d-lijst-detail-paneel[hidden] { display: none; }
.im-d-lijst-detail-paneel:not([hidden]) { animation: im-d-lijst-detail-op .36s cubic-bezier(.2,.8,.2,1) both; }
.im-d-lijst-detail-sluier:not([hidden]) { animation: im-d-lijst-detail-in .36s ease-out both; }
@keyframes im-d-lijst-detail-op { from { opacity: 0; transform: translateX(28px); } }
@keyframes im-d-lijst-detail-in { from { opacity: 0; } }

/* 2. Verzonken lijst met opgetilde rij en een detailvel op een stapel lagen */
.im-d-lijst-detail-stapelkader { display: grid; gap: 18px; max-width: 640px; }
.im-d-lijst-detail-stapelkader .im-d-lijst-detail-lijst { padding: 0; border-radius: 12px; background: var(--ldd-goot); box-shadow: inset 0 2px 3px rgba(15,42,92,.10), inset 0 1px 1px rgba(15,42,92,.08); }
.im-d-lijst-detail-stapelkader .im-d-lijst-detail-items { display: grid; gap: 8px; padding: 8px; }
.im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij { border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--ldd-rij); box-shadow: inset 0 1px 0 var(--ldd-licht), 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10);
  transition: transform .3s cubic-bezier(.2,.8,.2,1), border-color .3s; }
.im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s cubic-bezier(.2,.8,.2,1);
  box-shadow: 0 2px 4px rgba(15,42,92,.12), 0 4px 12px rgba(15,42,92,.14); }
.im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij:hover, .im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij:focus-visible { transform: translateY(-1px); border-color: var(--secondary); }
.im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij:hover::after, .im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij:focus-visible::after { opacity: 1; }
.im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij[aria-current="true"] { border-color: var(--primary); background: var(--ldd-rij-hoog); box-shadow: inset 3px 0 0 var(--primary), 0 1px 2px rgba(15,42,92,.12), 0 1px 3px rgba(15,42,92,.10); }
.im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij[aria-current="true"]::after { opacity: 1; }
.im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij[aria-current="true"] { transform: translateY(-2px); }
.im-d-lijst-detail-stapelkader .im-d-lijst-detail-lkop { border-bottom: 0; padding-bottom: 4px; }
.im-d-lijst-detail-stapel { position: relative; min-width: 0; padding: 0 0 14px; }
.im-d-lijst-detail-stapel::before, .im-d-lijst-detail-stapel::after { content: ""; position: absolute; z-index: 0; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--ldd-laag1); pointer-events: none; }
.im-d-lijst-detail-stapel::before { left: 12px; right: 12px; top: 10px; bottom: 0; box-shadow: 0 1px 2px rgba(15,42,92,.10), 0 1px 3px rgba(15,42,92,.08); }
.im-d-lijst-detail-stapel::after { left: 6px; right: 6px; top: 5px; bottom: 7px; background: var(--ldd-laag2); box-shadow: 0 2px 4px rgba(15,42,92,.10), 0 4px 12px rgba(15,42,92,.10); }
.im-d-lijst-detail-vel { position: relative; z-index: 1; min-height: 200px; padding: 16px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--ldd-vel); transform-origin: 50% 100%;
  box-shadow: inset 0 1px 0 var(--ldd-licht), 0 4px 8px rgba(15,42,92,.12), 0 12px 28px rgba(15,42,92,.16); animation: im-d-lijst-detail-vel .42s cubic-bezier(.2,.8,.2,1) both; }
@keyframes im-d-lijst-detail-vel { from { opacity: 0; transform: perspective(900px) translateY(10px) rotateX(4deg); } to { opacity: 1; transform: perspective(900px); } }
.im-d-lijst-detail-gekozen { margin: 0 0 6px; font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--primary); }
.im-state:has(.im-d-lijst-detail-stapelkader) { grid-column: 1 / -1; }
@container ldd (min-width: 560px) {
  .im-d-lijst-detail-stapelkader { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); align-items: start; gap: 22px; }
}
/* Donker thema: hoger vlak is lichter (tonale hoogte via light-dark-tokens); schaduw blijft als extra, rand en bovenlicht houden de hoogte zichtbaar */
:root[data-theme="dark"] .im-d-lijst-detail-lijst, :root[data-theme="dark"] .im-d-lijst-detail-paneel, :root[data-theme="dark"] .im-d-lijst-detail-vel, :root[data-theme="dark"] .im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij { border-color: var(--outline); }
:root[data-theme="dark"] .im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij[aria-current="true"] { border-color: var(--primary); }
:root[data-theme="dark"] .im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij:hover, :root[data-theme="dark"] .im-d-lijst-detail-stapelkader .im-d-lijst-detail-rij:focus-visible { border-color: var(--secondary); }
:root[data-theme="dark"] .im-d-lijst-detail-stapel::before, :root[data-theme="dark"] .im-d-lijst-detail-stapel::after { border-color: var(--outline); }
:root[data-theme="dark"] .im-d-lijst-detail-sluier { background: rgba(0,0,0,.45); }
@media (prefers-reduced-motion: reduce) { .im-d-lijst-detail-rij, .im-d-lijst-detail-rij::after { transition: none; } .im-d-lijst-detail-paneel, .im-d-lijst-detail-sluier, .im-d-lijst-detail-vel { animation: none !important; } }
`;

export const js = `
(() => {
  const naarInh = (k, id) => {
    let tonen = null;
    k.querySelectorAll("[data-ldd-inh]").forEach((p) => { const aan = p.dataset.lddInh === id; p.hidden = !aan; if (aan) tonen = p; });
    return tonen;
  };
  const markeer = (k, id, expanded) => {
    k.querySelectorAll("[data-ldd-kies]").forEach((b) => {
      const aan = b.dataset.lddKies === id;
      if (expanded) b.setAttribute("aria-expanded", String(aan && !!id)); else if (aan) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
  };
  const open = (k, id, focus) => {
    const inh = naarInh(k, id);
    if (!inh) return;
    k.dataset.gekozen = id;
    if (k.dataset.ldd === "over") {
      const p = k.querySelector(".im-d-lijst-detail-paneel"), l = k.querySelector(".im-d-lijst-detail-lijst");
      markeer(k, id, true);
      p.hidden = false; p.scrollTop = 0; k.querySelector(".im-d-lijst-detail-sluier").hidden = false;
      p.setAttribute("aria-labelledby", inh.querySelector("h4").id);
      l.inert = true;
      if (focus) inh.querySelector("h4").focus({ preventScroll: true });
    } else {
      markeer(k, id, false);
      const vel = k.querySelector(".im-d-lijst-detail-vel");
      if (vel) { vel.style.animation = "none"; void vel.offsetWidth; vel.style.animation = ""; }
      if (focus) inh.querySelector("h4").focus({ preventScroll: true });
    }
  };
  const sluit = (k, focus) => {
    const p = k.querySelector(".im-d-lijst-detail-paneel");
    if (!p || p.hidden) return;
    const id = k.dataset.gekozen;
    p.hidden = true; k.querySelector(".im-d-lijst-detail-sluier").hidden = true;
    k.querySelector(".im-d-lijst-detail-lijst").inert = false;
    markeer(k, "", true);
    k.dataset.gekozen = "";
    if (focus) {
      const b = Array.from(k.querySelectorAll("[data-ldd-kies]")).find((x) => x.dataset.lddKies === id);
      if (b) b.focus({ preventScroll: true });
    }
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-ldd-kies], [data-ldd-sluit]");
    const k = t && t.closest("[data-ldd]");
    if (!k) return;
    if (t.hasAttribute("data-ldd-sluit")) return sluit(k, true);
    open(k, t.dataset.lddKies, true);
  });
  document.addEventListener("keydown", (e) => {
    const fig = e.target.closest && e.target.closest(".im-state");
    const k = fig && fig.querySelector("[data-ldd=over]");
    if (!k) return;
    const p = k.querySelector(".im-d-lijst-detail-paneel");
    if (p.hidden) return;
    if (e.key === "Escape") { e.stopPropagation(); sluit(k, true); }
    else if (e.key === "Tab" && k.contains(e.target)) { e.preventDefault(); p.querySelector(".im-d-lijst-detail-sluit").focus({ preventScroll: true }); }
  });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-ldd]").forEach((k) => {
      if (k.dataset.ldd === "over") { sluit(k, false); void k.offsetWidth; open(k, "m1041", false); }
      else { naarInh(k, ""); void k.offsetWidth; open(k, "m1041", false); }
    });
  });
})();
`;

const A = "im-d-lijst-detail-a";
const B = "im-d-lijst-detail-b";

export const varianten = [
  diepte(
    "Detailpaneel over de lijst",
    `<div class="im-d-lijst-detail-pod"><div class="im-d-lijst-detail-kader im-d-lijst-detail-over" data-ldd="over" data-gekozen="m1041" lang="nl">${lijst(A, "", ' aria-haspopup="dialog" aria-expanded="false"').replace('data-ldd-kies="m1041" aria-haspopup="dialog" aria-expanded="false"', 'data-ldd-kies="m1041" aria-haspopup="dialog" aria-expanded="true"').replace('<section class="im-d-lijst-detail-lijst"', '<section class="im-d-lijst-detail-lijst" inert')}<div class="im-d-lijst-detail-sluier" data-ldd-sluit aria-hidden="true"></div><section class="im-d-lijst-detail-paneel" role="dialog" aria-modal="true" aria-labelledby="${A}-t-m1041"><div class="im-d-lijst-detail-pkop"><p>Details van de mutatie</p><button type="button" class="im-d-lijst-detail-sluit" data-ldd-sluit>Sluiten<span class="sr-only"> en terug naar de lijst</span></button></div>${MUT.map((m) => inhoud(A, m, "m1041")).join("")}</section></div></div>`,
    "Het detail is geen ander scherm maar een paneel dat van rechts over de lijst schuift. Achter het paneel ligt een getinte sluier en de lijst eronder is niet meer bedienbaar, zodat duidelijk is wat boven wat ligt. Het paneel ligt op hoogteniveau 4 en heeft een tweelaagse schaduw van boven (contact en omgeving); alleen transform en opacity bewegen. Escape, de sluier of Sluiten sluit het paneel en geeft de focus terug aan de gekozen rij; kies een rij om het te heropenen. In het donkere thema is een hoger vlak ook lichter (paneel boven lijst boven achtergrond) en geeft een fijne lichte bovenrand de hoogte aan, omdat een schaduw op donker nauwelijks zichtbaar is. Gebruik dit op een telefoon of in een smal kader, waar lijst en detail niet naast elkaar passen.",
  ),
  diepte(
    "Opgetilde rij en detailvel op een stapel",
    `<div class="im-d-lijst-detail-pod"><div class="im-d-lijst-detail-kader im-d-lijst-detail-stapelkader" data-ldd="stapel" data-gekozen="m1041" lang="nl">${lijst(B, "m1041", "")}<section class="im-d-lijst-detail-stapel" aria-label="Geselecteerde mutatie"><div class="im-d-lijst-detail-vel"><p class="im-d-lijst-detail-gekozen">Gekozen uit de lijst</p>${MUT.map((m) => inhoud(B, m, "m1041")).join("")}</div></section></div></div>`,
    "De lijst ligt verzonken in een goot met een fijne binnenschaduw bovenaan; elke mutatie is een kaart op niveau 1. De gekozen mutatie is opgetild naar niveau 2 met een linkerbalk en het label Gekozen uit de lijst, dus de diepte is niet het enige teken. Het detail is een vel op niveau 3 dat op een papierstapel van twee lagen rust (alleen ondergrond, geen geschiedenis en niet bedienbaar). Bij een nieuwe keuze komt het vel zelf, met rand en schaduw, met een subtiele kanteling van 4 graden omhoog; aanwijzen of focus tilt een rij 1 px op via een vooraf geplaatste schaduw die alleen van dekking wisselt. Op een smal kader staat het vel onder de lijst; op een breed kader (vanaf 560 px, de figuur loopt dan over de volle breedte) ernaast. In het donkere thema ligt de goot lager dan de rijen en liggen de rijen lager dan het vel.",
  ),
];
