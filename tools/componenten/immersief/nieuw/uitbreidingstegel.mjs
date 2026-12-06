// Sectie Uitbreidingstegel (winkel). Bestaande, lokale functie `UitbreidingKaart` in
// apps/web/src/paginas/winkel/WinkelOverzicht.tsx (geen export, nog geen component in packages/ui).
// Ontwerpverkenning (CLAUDE.md §2.1): de toestanden tonen de teksten en regels van de code (nl-winkel.ts, winkelHulp.ts);
// de varianten zijn een laag erop. Alle voorbeeldgegevens zijn verzonnen. Een waardering zegt iets over nut en nooit
// over veiligheid (winkel.recensiesTekst): veiligheid blijkt alleen uit het niveau en de gevarenklasse.
import { variant, staat } from "../runtime.mjs";

const N = "nw-uitbreidingstegel-";
const X = "im-x-uitbreidingstegel-";
let teller = 0;
const uid = () => `${X}i${++teller}`;

const IC = { succes: "✓", aandacht: "▲", kritiek: "✕", info: "i", neutraal: "•" };
const pil = (toon, tekst, attr = "") => `<span class="badge badge-${toon}"${attr ? " " + attr : ""}><span aria-hidden="true">${IC[toon]}</span>${tekst}</span>`;

const NIVEAU = { gecontroleerd: "Gecontroleerd", gecertificeerd: "Gecertificeerd", eerste: "Eerste partij", onbekend: "Nog niet beoordeeld" };
const UITG = "Voorbeeld Software B.V.";

const A = {
  naam: "Bankimport Plus", uitgever: UITG, niveau: "gecontroleerd", web: true, kenmerk: "Gegevens blijven in Boekhouder",
  besch: "Leest bankafschriften in en stelt koppelingen met facturen voor. U keurt elke koppeling zelf goed.",
  waardering: "4,6 uit 5", gebruik: "1.240 installaties", beoordeeld: "14-11-2026",
};
const B = {
  naam: "Urenregistratie", uitgever: "Tijdwerk Nederland", niveau: "gecertificeerd", web: true, installatie: true, update: true,
  kenmerk: "Gegevens blijven in Boekhouder", besch: "Houdt uren per project en per klant bij en maakt er een conceptfactuur van.",
  waardering: "4,2 uit 5", gebruik: "860 installaties", beoordeeld: "02-11-2026",
};
const C = {
  naam: "Voorbeeldbetaling", uitgever: UITG, niveau: "gecertificeerd", klasse: "hoog", web: false,
  kenmerk: "Stuurt gegevens naar buiten: api.voorbeeld.test",
  besch: "Laat klanten een factuur online betalen en meldt de betaling terug in de boekhouding.",
  waardering: "3,9 uit 5", gebruik: "410 installaties", beoordeeld: "20-10-2026",
};
const D = {
  naam: "Oude exportmodule", uitgever: "Archief Software", niveau: "gecontroleerd", ingetrokken: true, installatie: true, geblokkeerd: true,
  kenmerk: "Gegevens blijven in Boekhouder", besch: "Exporteert de boekhouding naar een bestand. Deze versie is ingetrokken.",
  waardering: "3,1 uit 5", gebruik: "95 installaties", beoordeeld: "30-09-2026",
};
const E = { naam: null, id: "voorbeeld.nieuw", uitgever: UITG, niveau: "onbekend", opgehaald: false, kenmerk: null, besch: null };
const F = { ...A, naam: "Rapportagehulp", uitgever: "Cijfers & Co", niveau: "gecertificeerd", geblokkeerd: true, web: false, besch: "Maakt een overzicht van uw kosten per maand voor de bespreking met uw boekhouder.", waardering: null, gebruik: null, beoordeeld: "08-11-2026" };

const pillenKop = (o) => [
  o.ingetrokken ? pil("kritiek", "Ingetrokken") : "",
  o.installatie ? pil("succes", "Geïnstalleerd") : "",
  o.update ? pil("info", "Update beschikbaar") : "",
].join("");

const pillenRij = (o) => [
  pil("neutraal", `Niveau: ${NIVEAU[o.niveau]}`),
  o.klasse === "hoog" ? pil("aandacht", "Let op: Gevarenklasse Hoog") : "",
  o.web ? pil("neutraal", "Ook in de webclient") : "",
].join("");

/** Eén tegel zoals `UitbreidingKaart` hem rendert: kop, pillen, kenmerk, beschrijving, voet met cijfers en Bekijken. */
const tegel = (o, opt = {}) => {
  const opgehaald = o.opgehaald !== false;
  const naam = o.naam ?? o.id;
  const kop = o.naam ?? "Naam nog niet bekend";
  const knopAttr = opt.sheet
    ? `data-ut-sheet data-niveau="${NIVEAU[o.niveau]}"${o.klasse === "hoog" ? ' data-klasse="Gevarenklasse Hoog"' : ""}${o.kenmerk ? ` data-kenmerk="${o.kenmerk}"` : ""}${o.beoordeeld ? ` data-beoordeeld="${o.beoordeeld}"` : ""}`
    : "data-ut-open";
  const cijfers = [
    o.waardering ? `<p>Waardering: ${o.waardering}</p>` : "",
    o.gebruik ? `<p>Gebruik: ${o.gebruik}</p>` : "",
    o.beoordeeld ? `<p>Laatste beoordeling: ${o.beoordeeld}</p>` : "",
    o.geblokkeerd && !o.ingetrokken ? `<p class="${N}blok">Installeren geblokkeerd: catalogus verlopen</p>` : "",
  ].join("");
  const kl = [opt.kl || "", o.update ? `${N}metupdate` : ""].filter(Boolean).join(" ");
  return `<article class="card ${N}tegel ${kl}" aria-label="${naam}"${opt.attr ? " " + opt.attr : ""}><div class="${N}body"><div class="${N}kop"><div class="${N}titels"><h4 class="${N}naam">${kop}</h4><p class="${N}uitg">Uitgever: ${o.uitgever}</p></div><div class="${N}pillen">${opt.pillenKop ?? pillenKop(o)}</div></div><div class="${N}pillen ${N}rij2">${pillenRij(o)}</div>${o.kenmerk ? `<p class="${N}tekst">${o.kenmerk}</p>` : ""}${o.besch && !opt.compact ? `<p class="${N}tekst">${o.besch}</p>` : ""}${opgehaald ? "" : `<p class="${N}noot">Het pakket is nog niet opgehaald; open de uitbreiding om de gegevens te zien.</p>`}</div><div class="${N}voet"><div class="${N}cijfers">${cijfers}</div><button type="button" class="btn btn-primary ${N}knop" ${knopAttr} data-naam="${naam}" aria-label="${naam} bekijken">Bekijken</button></div></article>`;
};

const li = (o, opt = {}) => `<li class="${N}li"${opt.liAttr ? " " + opt.liAttr : ""}>${tegel(o, opt)}</li>`;
const raster = (items, extra = "") => `<div class="${N}rh"><ul class="${N}raster" aria-label="Uitbreidingen"${extra}>${items.join("")}</ul></div>`;
const melding = `<p class="${N}melding" role="status" data-ut-melding></p>`;
const wortel = (inhoud, kl = "") => `<div class="${N}wortel ${kl}" data-ut-wortel>${inhoud}</div>`;
const enkel = (o, opt) => wortel(`<div class="${N}pad">${tegel(o, opt)}</div>${melding}`);
const telefoon = (inhoud, titel = "Winkel") => `<div class="${N}tel"><div class="${N}telkop"><strong>${titel}</strong><span class="note">2 uitbreidingen</span></div><div class="${N}telbody">${inhoud}</div></div>`;

export const css = `
.${N}wortel { min-width: 0; max-width: 100%; width: 100%; }
.${N}wortel [hidden] { display: none !important; }
.${N}pad { max-width: 520px; }
.${N}rh { container-type: inline-size; min-width: 0; }
.${N}raster { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.${N}li { display: block; min-width: 0; }
@container (min-width: 620px) { .${N}raster { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.${N}tegel { display: flex; flex-direction: column; height: 100%; min-width: 0; padding: 16px; container-type: inline-size; }
.${N}body { flex: 1 0 auto; min-width: 0; padding-bottom: 12px; }
.${N}kop { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 8px; }
.${N}titels { min-width: 0; flex: 1 1 140px; }
.${N}naam { margin: 0; font-size: 1.05rem; font-weight: 600; line-height: 1.3; overflow-wrap: break-word; }
.${N}uitg { margin: 2px 0 0; font-size: .88rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}pillen { display: flex; flex-wrap: wrap; gap: 4px; min-width: 0; }
.${N}pillen:empty { display: none; }
.${N}pillen .badge { max-width: 100%; white-space: normal; }
.${N}rij2 { margin-top: 8px; }
.${N}tekst { margin: 8px 0 0; font-size: .9rem; overflow-wrap: break-word; }
.${N}noot { margin: 8px 0 0; font-size: .8rem; color: var(--on-surface-variant); }
.${N}voet { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px; padding-top: 12px; border-top: 1px solid var(--outline-variant); }
.${N}cijfers { display: grid; gap: 2px; flex: 1 1 140px; min-width: 0; font-size: .8rem; color: var(--on-surface-variant); }
.${N}cijfers p { margin: 0; overflow-wrap: break-word; }
.${N}cijfers .${N}blok { color: var(--aandacht-tekst); }
.${N}knop { flex: none; max-width: 100%; }
@container (max-width: 330px) { .${N}knop { width: 100%; } .${N}cijfers { flex: 0 0 auto; } .${N}voet { flex-direction: column; align-items: stretch; } }
.${N}melding { min-height: 1.3em; margin: 8px 0 0; font-size: .82rem; color: var(--on-surface-variant); overflow-wrap: break-word; }
.${N}tel { width: 100%; max-width: 320px; margin-inline: auto; border: 1px solid var(--outline-variant); border-radius: 20px; background: var(--surface); overflow: hidden; }
.${N}telkop { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 14px 16px 10px; border-bottom: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.${N}telkop .note { white-space: nowrap; margin: 0; }
.${N}telbody { display: grid; gap: 10px; padding: 10px; min-width: 0; }
.${N}telbody .${N}tegel { padding: 12px; }
.states > .state:has(.${N}breed), .im-grid > .im-state:has(.${N}breed) { grid-column: 1 / -1; }
@media (max-width: 380px) { .${N}tegel { padding: 12px; } }

/* ---- Varianten ---- */
@keyframes ${X}halo { 0% { opacity: .9; transform: scale(.94); } 100% { opacity: 0; transform: scale(1.18); } }
@keyframes ${X}glans { from { transform: translateX(-130%); } to { transform: translateX(130%); } }
@keyframes ${X}glans2 { from { transform: translateX(-130%); } to { transform: translateX(130%); } }
@keyframes ${X}skel { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
@keyframes ${X}in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

/* 1 optillen bij aanwijzen en focus (standaard) */
.${X}lift .${N}tegel { position: relative; transition: transform .2s cubic-bezier(.2,.8,.2,1), border-color .2s; }
.${X}lift .${N}tegel::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0; box-shadow: 0 1px 2px rgba(15,42,92,.08), 0 8px 18px rgba(15,42,92,.12); transition: opacity .2s; }
.${X}lift .${N}tegel:hover, .${X}lift .${N}tegel:focus-within, .${X}lift .${N}tegel:active, .${X}lift .${N}tegel.ut-aan { transform: translateY(-2px); border-color: #9db8fa; }
.${X}lift .${N}tegel:hover::after, .${X}lift .${N}tegel:focus-within::after, .${X}lift .${N}tegel:active::after, .${X}lift .${N}tegel.ut-aan::after { opacity: 1; }
.${X}lift .${N}tegel:active { transform: translateY(0); transition-duration: .1s; }

/* 2 pillen vloeien over */
.${X}wissel { display: grid; gap: 10px; }
.${X}keuze { margin: 0; padding: 0; border: 0; min-width: 0; }
.${X}keuze legend { padding: 0; margin-bottom: 6px; font-size: .8rem; color: var(--on-surface-variant); }
.${X}opties { display: flex; flex-wrap: wrap; gap: 6px; }
.${X}opt { position: relative; display: inline-flex; align-items: center; min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font-size: .88rem; font-weight: 600; cursor: pointer; transition: background-color .2s, border-color .2s; }
.${X}opt input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.${X}opt:hover { background: var(--surface-low); }
.${X}opt:has(input:checked) { background: var(--info-vlak); border-color: var(--info-rand); color: var(--info-tekst); }
.${X}opt:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 2px; }
.${X}stapel { display: grid; justify-items: end; min-width: 0; }
.${X}laag { grid-area: 1 / 1; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px; opacity: 0; visibility: hidden; transform: translateY(3px); transition: opacity .2s ease, transform .2s ease, visibility 0s .2s; }
.${X}wissel:has(.${X}r1:checked) .${X}l1, .${X}wissel:has(.${X}r2:checked) .${X}l2, .${X}wissel:has(.${X}r3:checked) .${X}l3 { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.${X}wissel .${N}kop { min-height: 30px; }
.${X}wissel .${N}tegel { transition: border-color .25s; }
.${X}wissel:has(.${X}r2:checked) .${N}tegel, .${X}wissel:has(.${X}r3:checked) .${N}tegel { border-color: var(--succes-rand); }

/* 3 halo bij Let op */
.${X}aand .badge-aandacht { position: relative; }
.${X}aand .badge-aandacht::after { content: ""; position: absolute; inset: -3px; border: 2px solid var(--aandacht-rand); border-radius: 9px; opacity: 0; pointer-events: none; animation: ${X}halo 1.3s ease-out 2 both; }

/* 4 details klappen open (telefoon) */
[data-ut-meerwortel] > .${N}tegel { height: auto; }
.${X}det { display: grid; grid-template-rows: 0fr; margin-top: 0; transition: grid-template-rows .26s cubic-bezier(.2,.8,.2,1), margin-top .26s; }
.${X}det > div { overflow: hidden; min-height: 0; opacity: 0; visibility: hidden; transition: opacity .2s, visibility 0s .26s; }
[data-ut-meerwortel][data-open="1"] .${X}det { grid-template-rows: 1fr; margin-top: 10px; }
[data-ut-meerwortel][data-open="1"] .${X}det > div { opacity: 1; visibility: visible; transition-delay: 0s; }
.${X}det dl { margin: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; font-size: .82rem; padding-top: 10px; border-top: 1px dashed var(--outline-variant); }
.${X}det dt { color: var(--on-surface-variant); }
.${X}det dd { margin: 0 0 6px; overflow-wrap: break-word; }
.${X}meerknop { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; min-height: 44px; margin-top: 8px; padding: 0 4px; border: 0; background: transparent; color: var(--primary); font: inherit; font-size: .88rem; font-weight: 600; text-align: left; cursor: pointer; }
.${X}meerknop:hover { background: var(--surface-low); }
.${X}meerknop svg { flex: none; transition: transform .26s cubic-bezier(.2,.8,.2,1); }
.${X}meerknop[aria-expanded="true"] svg { transform: rotate(180deg); }

/* 5 raster filtert en schuift */
.${X}filter { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
.${X}filter button { min-height: 44px; padding: 0 14px; border: 1px solid var(--outline); border-radius: 6px; background: var(--surface-lowest); color: var(--primary); font: inherit; font-size: .88rem; font-weight: 600; cursor: pointer; transition: background-color .2s, border-color .2s; }
.${X}filter button:hover { background: var(--surface-low); }
.${X}filter button[aria-pressed="true"] { background: var(--info-vlak); border-color: var(--info-rand); color: var(--info-tekst); }
.${X}aantal { margin: 0 0 10px; font-size: .88rem; color: var(--on-surface-variant); }

/* 6 onderlade (telefoon) */
.${X}frame { position: relative; overflow: hidden; min-height: 440px; background: var(--surface); }
.${X}inh { display: grid; gap: 10px; padding: 10px; min-height: 440px; align-content: start; }
.${X}sluier { position: absolute; inset: 0; background: rgba(15,42,92,.28); opacity: 0; visibility: hidden; transition: opacity .25s, visibility 0s .25s; }
.${X}sheet { position: absolute; left: 0; right: 0; bottom: 0; max-height: 92%; overflow: auto; padding: 16px 16px 18px; border-top: 1px solid var(--outline-variant); border-radius: 18px 18px 0 0; background: var(--surface-lowest); box-shadow: 0 -8px 24px rgba(15,42,92,.14); transform: translateY(104%); visibility: hidden; transition: transform .26s cubic-bezier(.2,.8,.2,1), visibility 0s .26s; }
.${X}frame[data-open="1"] .${X}sluier { opacity: 1; visibility: visible; transition-delay: 0s; }
.${X}frame[data-open="1"] .${X}sheet { transform: none; visibility: visible; transition-delay: 0s; }
.${X}sheet h5 { margin: 0; font-size: 1.05rem; line-height: 1.3; overflow-wrap: break-word; }
.${X}sheet dl { margin: 10px 0 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; font-size: .86rem; }
.${X}sheet dd { margin-bottom: 8px; }
.${X}sheet dt { color: var(--on-surface-variant); }
.${X}sheet dd { margin-top: 0; margin-left: 0; margin-right: 0; overflow-wrap: break-word; }
.${X}sheet .${N}noot { margin-top: 12px; }
.${X}sheetacties { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.${X}sheetacties .btn { flex: 1 1 130px; }

/* 7 gegevens ophalen met skelet */
.${X}op .${X}bezig, .${X}op .${X}klaar { display: none; }
[data-st="bezig"] .${X}op .${X}rust, [data-st="klaar"] .${X}op .${X}rust { display: none; }
[data-st="bezig"] .${X}op .${X}bezig { display: block; }
[data-st="klaar"] .${X}op .${X}klaar { display: block; animation: ${X}in .3s cubic-bezier(.2,.8,.2,1) both; }
.${X}sk { position: relative; display: block; height: 14px; margin-top: 8px; border-radius: 6px; background: var(--surface-container); overflow: hidden; }
.${X}sk:first-child { height: 20px; width: 55%; margin-top: 0; }
.${X}sk::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent); animation: ${X}skel 1.3s linear infinite; }
.${X}bezigtekst { margin: 10px 0 0; font-size: .82rem; color: var(--on-surface-variant); }
.${X}op .${N}voet { margin-top: 0; }

/* 8 glanslijn bij een update */
.${X}glans .${N}tegel { position: relative; overflow: hidden; }
.${X}glans .${N}metupdate::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(105deg, transparent 36%, rgba(255,255,255,.75) 50%, transparent 64%); transform: translateX(-130%); animation: ${X}glans 1.5s .5s 1 both; }
.${X}glans .${N}metupdate:hover::after, .${X}glans .${N}metupdate:focus-within::after, .${X}glans .${N}metupdate:active::after { animation: ${X}glans2 1.1s ease-out 1 both; }
`;

export const js = `(() => {
  const meld = (w, t) => { const m = w.querySelector("[data-ut-melding]"); if (m) m.textContent = t; };
  const rustig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sluit = (fr, terug) => {
    if (fr.dataset.open !== "1") return;
    fr.dataset.open = "0";
    const sh = fr.querySelector("[data-ut-lade]"), inh = fr.querySelector("[data-ut-inh]");
    if (sh) sh.setAttribute("inert", "");
    if (inh) inh.removeAttribute("inert");
    if (terug && fr._opener) fr._opener.focus({ preventScroll: true });
    fr._opener = null;
  };
  const zetOphalen = (w, st) => {
    w.dataset.st = st;
    const k = w.querySelector("[data-ut-ophaalknop]"), a = w.querySelector("article");
    if (!k || !a) return;
    const klaar = st === "klaar";
    const naam = klaar ? w.dataset.naam : w.dataset.id;
    k.setAttribute("aria-label", naam + " bekijken");
    a.setAttribute("aria-label", naam);
    k.dataset.naam = naam;
    if (st === "bezig") { k.setAttribute("aria-disabled", "true"); a.setAttribute("aria-busy", "true"); } else { k.removeAttribute("aria-disabled"); a.removeAttribute("aria-busy"); }
    if (klaar) { k.removeAttribute("data-ut-ophalen"); k.setAttribute("data-ut-open", ""); } else { k.removeAttribute("data-ut-open"); k.setAttribute("data-ut-ophalen", ""); }
  };
  const filter = (w, soort) => {
    const lijst = w.querySelector("[data-ut-lijst]");
    if (!lijst) return;
    const items = Array.from(lijst.children);
    const eerste = new Map(items.map((l) => [l, l.hidden ? null : l.getBoundingClientRect()]));
    let n = 0;
    for (const l of items) {
      const toon = soort === "alles" || (soort === "geinstalleerd" ? l.dataset.inst === "1" : l.dataset.upd === "1");
      l.hidden = !toon;
      if (toon) n++;
    }
    const aantal = w.querySelector("[data-ut-aantal]");
    if (aantal) aantal.textContent = n + " van " + items.length + " uitbreidingen";
    w.querySelectorAll("[data-ut-filter]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.utFilter === soort ? "true" : "false"));
    if (rustig()) return;
    const tonen = items.filter((l) => !l.hidden);
    const laatste = tonen.map((l) => l.getBoundingClientRect());
    tonen.forEach((l, i) => {
      const f = eerste.get(l), r = laatste[i];
      l.animate(f
        ? [{ transform: "translate(" + (f.left - r.left) + "px," + (f.top - r.top) + "px)" }, { transform: "none" }]
        : [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
        { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
  };
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const open = t.closest("[data-ut-open]");
    if (open) {
      const w = open.closest("[data-ut-wortel]");
      if (w) meld(w, "In het product opent dit de detailpagina van " + open.dataset.naam + ".");
      return;
    }
    const meer = t.closest("[data-ut-meer]");
    if (meer) {
      const k = meer.closest("[data-ut-meerwortel]");
      const aan = meer.getAttribute("aria-expanded") !== "true";
      meer.setAttribute("aria-expanded", aan ? "true" : "false");
      if (k) k.dataset.open = aan ? "1" : "0";
      return;
    }
    const f = t.closest("[data-ut-filter]");
    if (f) { const w = f.closest("[data-ut-wortel]"); if (w) filter(w, f.dataset.utFilter); return; }
    const sh = t.closest("[data-ut-sheet]");
    if (sh) {
      const fr = sh.closest("[data-ut-frame]");
      if (!fr) return;
      const lade = fr.querySelector("[data-ut-lade]"), inh = fr.querySelector("[data-ut-inh]");
      const naam = fr.querySelector("[data-ut-titel]");
      if (naam) naam.textContent = sh.dataset.naam;
      const dl = fr.querySelector("[data-ut-dl]");
      if (dl) {
        dl.textContent = "";
        [["Niveau", sh.dataset.niveau], ["Hoogste klasse", sh.dataset.klasse], ["Kenmerk", sh.dataset.kenmerk], ["Laatste beoordeling", sh.dataset.beoordeeld]].forEach(([k, v]) => {
          if (!v) return;
          const dt = document.createElement("dt"); dt.textContent = k;
          const dd = document.createElement("dd"); dd.textContent = v;
          dl.append(dt, dd);
        });
      }
      const det = fr.querySelector("[data-ut-detail]");
      if (det) det.dataset.naam = sh.dataset.naam;
      fr._opener = sh;
      fr.dataset.open = "1";
      if (inh) inh.setAttribute("inert", "");
      if (lade) { lade.removeAttribute("inert"); const c = lade.querySelector("[data-ut-sluit]"); if (c) c.focus({ preventScroll: true }); }
      return;
    }
    const dicht = t.closest("[data-ut-sluit]");
    if (dicht) { const fr = dicht.closest("[data-ut-frame]"); if (fr) sluit(fr, true); return; }
    const sluier = t.closest("[data-ut-sluier]");
    if (sluier) { const fr = sluier.closest("[data-ut-frame]"); if (fr) sluit(fr, true); return; }
    const ophalen = t.closest("[data-ut-ophalen]");
    if (ophalen) {
      const w = ophalen.closest("[data-ut-ophaalwortel]");
      if (!w || w.dataset.st === "bezig") return;
      zetOphalen(w, "bezig");
      clearTimeout(w._t);
      const m0 = w.closest("[data-ut-wortel]"); if (m0) meld(m0, "Gegevens worden opgehaald…");
      w._t = setTimeout(() => { zetOphalen(w, "klaar"); const m = w.closest("[data-ut-wortel]"); if (m) meld(m, "De gegevens zijn opgehaald. In het product opent nu de detailpagina van " + w.dataset.naam + "."); }, 1400);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.target instanceof Element)) return;
    const fr = e.target.closest('[data-ut-frame][data-open="1"]');
    if (!fr) return;
    if (e.key === "Escape") { e.preventDefault(); sluit(fr, true); return; }
    if (e.key !== "Tab") return;
    const lade = fr.querySelector("[data-ut-lade]");
    const lijst = lade ? Array.from(lade.querySelectorAll("button:not([disabled])")) : [];
    if (!lijst.length) return;
    const eerste = lijst[0], laatste = lijst[lijst.length - 1];
    if (!lade.contains(document.activeElement)) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
    else if (e.shiftKey && document.activeElement === eerste) { e.preventDefault(); laatste.focus({ preventScroll: true }); }
    else if (!e.shiftKey && document.activeElement === laatste) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
  });
  document.addEventListener("focusin", (e) => {
    if (!(e.target instanceof Element)) return;
    document.querySelectorAll('[data-ut-frame][data-open="1"]').forEach((fr) => {
      const lade = fr.querySelector("[data-ut-lade]");
      const w = fr.closest("[data-ut-wortel]");
      if (lade && w && !lade.contains(e.target) && w.contains(e.target)) { const c = lade.querySelector("[data-ut-sluit]"); if (c) c.focus({ preventScroll: true }); }
    });
  });
  document.addEventListener("im-herspeel", (e) => {
    const fig = e.target;
    if (!(fig instanceof Element)) return;
    fig.querySelectorAll("[data-ut-demo]").forEach((el) => { el.classList.add("ut-aan"); setTimeout(() => el.classList.remove("ut-aan"), 1400); });
    fig.querySelectorAll("[data-ut-radios]").forEach((g) => {
      const r = Array.from(g.querySelectorAll('input[type="radio"]'));
      const nu = r.findIndex((x) => x.checked);
      if (r.length) r[(nu + 1) % r.length].checked = true;
    });
    fig.querySelectorAll("[data-ut-meerwortel]").forEach((k) => { k.dataset.open = "0"; const b = k.querySelector("[data-ut-meer]"); if (b) b.setAttribute("aria-expanded", "false"); });
    fig.querySelectorAll("[data-ut-frame]").forEach((fr) => sluit(fr, false));
    fig.querySelectorAll("[data-ut-ophaalwortel]").forEach((w) => { clearTimeout(w._t); zetOphalen(w, "rust"); });
    fig.querySelectorAll("[data-ut-wortel]").forEach((w) => { if (w.querySelector("[data-ut-filter]")) filter(w, "alles"); meld(w, ""); });
  });
})();`;

const chevron = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>`;

// V2: drie standen van dezelfde tegel; de pillen vloeien op dezelfde plek over.
const wisselTegel = () => {
  const g = uid();
  const lagen = `<div class="${X}stapel"><div class="${X}laag ${X}l1"></div><div class="${X}laag ${X}l2">${pil("succes", "Geïnstalleerd")}</div><div class="${X}laag ${X}l3">${pil("succes", "Geïnstalleerd")}${pil("info", "Update beschikbaar")}</div></div>`;
  const opt = (n, tekst, aan) => `<label class="${X}opt" for="${g}-${n}"><input type="radio" class="${X}r${n}" name="${g}" id="${g}-${n}"${aan ? " checked" : ""}>${tekst}</label>`;
  return wortel(`<div class="${X}wissel" data-ut-radios><fieldset class="${X}keuze"><legend>Stand van deze uitbreiding (voorbeeld)</legend><div class="${X}opties">${opt(1, "Niet geïnstalleerd")}${opt(2, "Geïnstalleerd")}${opt(3, "Met update", true)}</div></fieldset><div class="${N}pad">${tegel({ ...B, installatie: false, update: false }, { pillenKop: lagen })}</div></div>${melding}`);
};

// V4: details onder de tegel (telefoonvorm).
const meerTegel = (o, rijen) => {
  const id = uid();
  return `<div data-ut-meerwortel data-open="0">${tegel(o, { compact: true })}<button type="button" class="${X}meerknop" data-ut-meer aria-expanded="false" aria-controls="${id}"><span>Meer over ${o.naam}</span>${chevron}</button><div class="${X}det" id="${id}"><div><dl>${rijen.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div></div></div>`;
};

// V5: vier tegels met een filter en het aantal.
const filterRaster = () => {
  const items = [
    li({ ...A, besch: null }, { compact: true, liAttr: 'data-inst="0" data-upd="0"' }),
    li({ ...B, besch: null }, { compact: true, liAttr: 'data-inst="1" data-upd="1"' }),
    li({ ...F, besch: null }, { compact: true, liAttr: 'data-inst="1" data-upd="0"' }),
    li({ ...C, besch: null }, { compact: true, liAttr: 'data-inst="0" data-upd="0"' }),
  ];
  const kn = (s, t, p) => `<button type="button" data-ut-filter="${s}" aria-pressed="${p ? "true" : "false"}">${t}</button>`;
  return wortel(`<div class="${N}breed"><div class="${X}filter" role="group" aria-label="Filter">${kn("alles", "Alle", true)}${kn("geinstalleerd", "Geïnstalleerd")}${kn("update", "Update beschikbaar")}</div><p class="${X}aantal" role="status" data-ut-aantal>4 van 4 uitbreidingen</p>${raster(items, " data-ut-lijst")}</div>`);
};

// V6: onderlade met kerngegevens, binnen een telefoonkader.
const sheetKader = () => {
  const id = uid();
  return wortel(`<div class="${N}tel"><div class="${N}telkop"><strong>Winkel</strong><span class="note">2 uitbreidingen</span></div><div class="${X}frame" data-ut-frame data-open="0"><div class="${X}inh" data-ut-inh>${tegel(A, { compact: true, sheet: true })}${tegel(C, { compact: true, sheet: true })}</div><div class="${X}sluier" data-ut-sluier aria-hidden="true"></div><div class="${X}sheet" role="dialog" aria-modal="true" aria-labelledby="${id}-t" data-ut-lade inert><h5 id="${id}-t" data-ut-titel>Bankimport Plus</h5><dl data-ut-dl><dt>Niveau</dt><dd>${NIVEAU[A.niveau]}</dd><dt>Kenmerk</dt><dd>${A.kenmerk}</dd><dt>Laatste beoordeling</dt><dd>${A.beoordeeld}</dd></dl><p class="${N}noot">Een waardering zegt iets over nut en nooit iets over veiligheid: kijk daarvoor naar het niveau en de gevarenklasse.</p><div class="${X}sheetacties"><button type="button" class="btn btn-primary" data-ut-open data-ut-detail data-naam="Bankimport Plus">Naar de detailpagina</button><button type="button" class="btn btn-secondary" data-ut-sluit>Sluiten</button></div></div></div></div>${melding}`);
};

// V7: een tegel zonder opgehaalde gegevens; ophalen toont een skelet en daarna de tegel.
const ophaalTegel = () => {
  const id = "voorbeeld.rapporten", naam = "Voorbeeld Rapporten";
  const klaar = { ...A, naam, kenmerk: "Gegevens blijven in Boekhouder", besch: "Maakt periodieke overzichten voor de bespreking met uw boekhouder.", waardering: null, gebruik: null, beoordeeld: "10-11-2026" };
  return wortel(`<div class="${N}pad" data-ut-ophaalwortel data-st="rust" data-id="${id}" data-naam="${naam}"><article class="card ${N}tegel ${X}op" aria-label="${id}"><div class="${N}body"><div class="${X}rust"><div class="${N}kop"><div class="${N}titels"><h4 class="${N}naam">Naam nog niet bekend</h4><p class="${N}uitg">Uitgever: ${UITG}</p></div></div><div class="${N}pillen ${N}rij2">${pil("neutraal", "Niveau: Nog niet beoordeeld")}</div><p class="${N}noot">Het pakket is nog niet opgehaald; open de uitbreiding om de gegevens te zien.</p></div><div class="${X}bezig" aria-hidden="true"><span class="${X}sk"></span><span class="${X}sk" style="width:40%"></span><span class="${X}sk" style="width:90%"></span><span class="${X}sk" style="width:70%"></span><p class="${X}bezigtekst">Gegevens worden opgehaald…</p></div><div class="${X}klaar"><div class="${N}kop"><div class="${N}titels"><h4 class="${N}naam">${naam}</h4><p class="${N}uitg">Uitgever: ${UITG}</p></div></div><div class="${N}pillen ${N}rij2">${pillenRij(klaar)}</div><p class="${N}tekst">${klaar.kenmerk}</p><p class="${N}tekst">${klaar.besch}</p></div></div><div class="${N}voet"><div class="${N}cijfers"></div><button type="button" class="btn btn-primary ${N}knop" data-ut-ophalen data-ut-ophaalknop data-naam="${id}" aria-label="${id} bekijken">Bekijken</button></div></article></div>${melding}`);
};

export const sectie = {
  titel: "Uitbreidingstegel (winkel)",
  doel: "De tegel van één uitbreiding in het winkeloverzicht: naam en uitgever, pillen (ingetrokken, geïnstalleerd, update), niveau, *Let op: Gevarenklasse Hoog* als de hoogste gegevensklasse hoog is, *Ook in de webclient*, kenmerk, korte beschrijving en in de voet waardering, gebruik, laatste beoordeling en de knop *Bekijken* met de naam van de uitbreiding erin. Bestaand, maar nog geen component in `packages/ui`: het is de lokale functie `UitbreidingKaart` (een `Kaart as=\"article\"`) in `apps/web/src/paginas/winkel/WinkelOverzicht.tsx`; 1 bestand bouwt de tegel (`grep -rl UitbreidingKaart apps/web/src packages`), geen ander scherm gebruikt hem. De tegels staan in `ul.grid gap-3 lg:grid-cols-2`: één kolom tot de lg-breedte, daarna twee. De waardering is platte tekst (*Waardering: …*), geen sterren; zij en het gebruik zijn volgens het contract nog niet gebouwd (`null`). Een waardering zegt iets over nut en nooit over veiligheid (`winkel.recensiesTekst`): veiligheid blijkt alleen uit het niveau en de gevarenklasse. Onderscheid: de Kaart is de container, de Keuzekaarten laten kiezen, de gidsvermelding hoort bij Experthulp; deze tegel toont één uitbreiding met een vaste voet en één actie. Alle voorbeeldgegevens zijn verzonnen.",
  kandidaat: false,
  bronbestand: "apps/web/src/paginas/winkel/WinkelOverzicht.tsx",
  exports: [],
  props: [
    ["kaart", "UitbreidingWinkelkaart", "De gegevens van één uitbreiding uit `packages/contracts/src/uitbreidingen-winkel.ts`: `uitbreidingId`, `versie`, `uitgever`, `naam | null`, `korteBeschrijving | null`, `niveau | null`, `hoogsteKlasse | null`, `kenmerk | null`, `web | null`, `beoordeeldOp | null`, `ingetrokken | null`, `installatie | null`, `updateBeschikbaar`, `gegevensOpgehaald`, `waardering | null`, `gebruik | null`."],
    ["geblokkeerd", "boolean", "Installeren is geblokkeerd (catalogus verlopen). De tegel toont dan *Installeren geblokkeerd: catalogus verlopen* in de voet, behalve bij een ingetrokken uitbreiding."],
    ["onOpen", "() => void", "Klik op *Bekijken*; opent de detailpagina van deze uitbreiding. De knop heeft de toegankelijke naam *{naam} bekijken*."],
    ["naam (afgeleid)", "string", "`kaart.naam`, anders `kaart.uitbreidingId`; dit is de naam in `aria-label` van de tegel en van de knop. Staat `naam` op `null`, dan toont de kop *Naam nog niet bekend*."],
  ],
  staten: [
    staat("Gewoon", enkel(A), "Kop met naam en uitgever, de pillen *Niveau: …* en *Ook in de webclient*, kenmerk, beschrijving en een voet met waardering, gebruik en laatste beoordeling. *Bekijken* meldt hier in een statusregel wat het product zou doen; de tegel zelf boekt of installeert niets."),
    staat("Geïnstalleerd met update", enkel(B), "De pillen *Geïnstalleerd* (succes) en *Update beschikbaar* (info) staan rechtsboven naast de naam. Hun betekenis staat in tekst en pictogram, niet alleen in kleur."),
    staat("Let op: hoogste klasse hoog", enkel(C), "Is de hoogste gegevensklasse hoog, dan komt er een pil *Let op: Gevarenklasse Hoog*. Het kenmerk noemt waar de gegevens heen gaan. De waardering van 3,9 uit 5 zegt hier niets over de veiligheid."),
    staat("Ingetrokken (kritiek)", enkel(D), "De pil *Ingetrokken* staat in de kritieke toon. Ook bij een geblokkeerde installatie toont de tegel dan géén aandachtregel: de code toont die alleen als de uitbreiding niet is ingetrokken."),
    staat("Gegevens nog niet opgehaald", enkel(E), "Zonder opgehaald pakket is de naam onbekend (*Naam nog niet bekend*) en staat er *Het pakket is nog niet opgehaald; open de uitbreiding om de gegevens te zien.* De knop heet dan naar de `uitbreidingId`."),
    staat("Installeren geblokkeerd", enkel(F), "Bij een verlopen catalogus toont de voet in de aandachtstoon *Installeren geblokkeerd: catalogus verlopen*. *Bekijken* blijft werken: kijken mag, installeren niet."),
    staat("Raster van drie tegels", wortel(`<div class="${N}breed">${raster([li(A), li(C), li(B)])}</div>${melding}`), "De tegels staan in een raster: één kolom op een smalle breedte, twee kolommen op een bredere (in het product vanaf lg). Tegels in één rij zijn even hoog; de voet staat hier onderaan de tegel (voorstel; de code zet alleen `h-full` op de kaart)."),
    staat("Telefoonvorm (320 px)", wortel(telefoon(`${tegel(C)}${tegel(B, { compact: true })}`) + melding), "Op 320 px staat alles in één kolom: pillen onder elkaar, de voet onder elkaar en de knop op volle breedte (voorstel voor de knop; nu wrapt hij alleen). Aanraakdoel 44 px, niets loopt de tegel uit."),
  ],
  verbeterpunten: [
    "Voorstel: de tegel als eigen component in `packages/ui` (met de pillen, de voet en de knoppen als vaste onderdelen), zodat winkel, installatielijst en gids dezelfde opbouw delen in plaats van elk een eigen kaart te bouwen.",
    "Voorstel: de voet onderaan de tegel vastzetten (nu volgt zij de inhoud), de knop op een smalle breedte op volle breedte zetten en de aandachtregel *Installeren geblokkeerd* een pictogram geven, zodat het ook zonder kleur te herkennen is.",
    "Voorstel: waardering en gebruik pas tonen als ze gebouwd zijn, nooit als sterren verzinnen waar de kaart tekst geeft, en nooit naast het niveau zetten alsof ze iets over veiligheid zeggen.",
  ],
};

export const varianten = [
  variant("Optillen bij aanwijzen en focus", wortel(`<div class="${X}lift">${raster([li(A, { attr: "data-ut-demo" }), li(B, { attr: "data-ut-demo" })])}</div>${melding}`), "De tegel ligt in rust stil. Bij aanwijzen, focus (ook op *Bekijken*) of tik tilt hij één stap op, met een zachte schaduw en een iets blauwere rand in 200 ms; indrukken zet hem terug. Niets volgt de aanwijzer. *Opnieuw afspelen* toont het effect ook zonder muis."),
  variant("Pillen vloeien over bij een andere stand", wisselTegel(), "Een stand kiezen laat de pillen rechtsboven op dezelfde plek overvloeien (*Geïnstalleerd*, *Update beschikbaar*) en de rand van de tegel kleurt mee, in 200 ms. De stand staat altijd in tekst; *Opnieuw afspelen* gaat naar de volgende stand."),
  variant("Let op: halo bij verschijnen", wortel(`<div class="${X}aand">${raster([li(C), li(A)])}</div>${melding}`), "Bij een hoge gevarenklasse geeft de pil *Let op* twee rustige halo's als de tegel in beeld komt en staat daarna stil. Geen eindeloze puls, en de betekenis staat in de tekst *Let op: Gevarenklasse Hoog*."),
  variant("Telefoon: details klappen open", wortel(telefoon(`${meerTegel(A, [["Versie", "2.4.1"], ["Categorie", "Bank"], ["Laatste beoordeling", "14-11-2026"]])}${meerTegel(B, [["Versie", "1.8.0"], ["Categorie", "Uren"], ["Laatste beoordeling", "02-11-2026"]])}`) + melding), "Op een telefoon blijft de tegel kort; *Meer over …* klapt een paneel met versie, categorie en beoordeling open, met een pijl die meedraait (`aria-expanded` en `aria-controls`), in 260 ms. Het paneel staat gesloten niet in de leesvolgorde."),
  variant("Raster filtert en schuift", filterRaster(), "Een filter (*Alle*, *Geïnstalleerd*, *Update beschikbaar*) laat de tegels naar hun nieuwe plek glijden; de statusregel meldt *x van y uitbreidingen*, zoals het winkeloverzicht. Op een smalle breedte één kolom, daarboven twee. Verdwijnende tegels verdwijnen direct; blijvende glijden in 260 ms."),
  variant("Telefoon: onderlade met kerngegevens", sheetKader(), "Voorstel voor een telefoon: *Bekijken* opent hier een lade onderin met de kerngegevens van precies die tegel (niveau, kenmerk, laatste beoordeling, en de gevarenklasse alleen als zij hoog is, zoals de tegel zelf) vóór de volledige detailpagina. Escape, *Sluiten* of tikken op de sluier sluit haar; de lade is modaal (`aria-modal`), Tab blijft binnen de lade en de focus gaat terug naar de knop. De tegels erachter zijn dan niet bedienbaar (`inert`)."),
  variant("Gegevens ophalen met skelet", ophaalTegel(), "Voorstel: *Bekijken* op een tegel zonder opgehaald pakket haalt eerst de gegevens op; er komt geen aparte knop bij. Tijdens het ophalen staat er een skelet in de maat van de tegel met de tekst *Gegevens worden opgehaald…* (`aria-busy`; de knop blijft in beeld met `aria-disabled` en houdt de focus); daarna vloeit de echte tegel erin en meldt de statusregel het resultaat. Het skelet beweegt alleen zolang het ophalen duurt."),
  variant("Glanslijn bij een update", wortel(`<div class="${X}glans">${raster([li(B), li(A)])}</div>${melding}`), "Heeft een uitbreiding een update, dan veegt eenmaal een lichte glanslijn over de tegel als hij in beeld komt, en opnieuw bij aanwijzen, focus of tik. Het is puur sfeer; de update blijkt uit de pil *Update beschikbaar*."),
];
