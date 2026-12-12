// Lijstregel: acht immersieve varianten voor packages/ui/src/componenten/Lijstregel.tsx (ONTWERP-CIJFERVELD-B).
import { variant } from "../runtime.mjs";

const X = "im-x-lijstregel-";

const regel = (label, rechts, sub = "", extra = "") =>
  `<li class="${X}item ${extra}"><div class="${X}kop"><div><div class="${X}titel">${label}</div>${sub ? `<div class="${X}sub">${sub}</div>` : ""}</div>${rechts}</div></li>`;

const kaart = (inhoud, cls = "") => `<ul class="${X}lijst ${cls}">${inhoud}</ul>`;
const getal = (n, cls = "") => `<span class="${X}getal ${cls}">${n}</span>`;

export const css = `
.${X}lijst { width: 100%; max-width: 360px; margin: 0; padding: 4px 14px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); list-style: none; }
.${X}item { position: relative; padding: 8px 6px; border-bottom: 1px solid var(--outline-variant); border-radius: 6px; transition: transform .16s cubic-bezier(.2,0,0,1), opacity .16s; }
.${X}item:last-child { border-bottom: 0; }
.${X}kop { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.${X}titel { font-size: .9rem; color: var(--on-surface); }
.${X}sub { font-size: .78rem; color: var(--on-surface-variant); }
.${X}getal { font-weight: 600; font-variant-numeric: tabular-nums; color: var(--on-surface); }
.${X}aanwijzen .${X}item:hover { background: var(--surface-low); }
.${X}aanwijzen .${X}item::before { content: ""; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2px; border-radius: 2px; background: var(--primary); transform: scaleY(0); transition: transform .16s cubic-bezier(.2,0,0,1); }
.${X}aanwijzen .${X}item:hover::before { transform: scaleY(1); }
.${X}spoor { height: 6px; margin-top: 6px; border-radius: 999px; background: var(--surface-low); overflow: hidden; }
.${X}spoor > i { display: block; height: 100%; border-radius: inherit; background: var(--primary); transform-origin: left; transform: scaleX(var(--v, .72)); transition: transform .2s cubic-bezier(.2,0,0,1); }
.${X}rol { display: inline-block; animation: ${X}tik .2s cubic-bezier(.2,0,0,1) both; }
@keyframes ${X}tik { from { transform: translateY(-4px); opacity: 0; } }
.${X}in .${X}item { animation: ${X}in .2s cubic-bezier(.2,0,0,1) both; }
.${X}in .${X}item:nth-child(2) { animation-delay: .05s; }
@keyframes ${X}in { from { opacity: 0; transform: translateY(4px); } }
.${X}link { display: flex; justify-content: space-between; align-items: center; gap: 8px; min-height: 44px; text-decoration: none; color: inherit; }
.${X}pijl { color: var(--primary); transition: transform .16s cubic-bezier(.2,0,0,1); }
.${X}link:hover .${X}pijl { transform: translateX(3px); }
.${X}uitklap { margin-top: 6px; padding-top: 6px; border-top: 1px dashed var(--outline-variant); font-size: .8rem; color: var(--on-surface-variant); }
@media (prefers-reduced-motion: reduce) { .${X}item, .${X}item::before, .${X}spoor > i, .${X}pijl { transition: none; } .${X}rol, .${X}in .${X}item { animation: none; } }
`;

export const varianten = [
  variant(
    "Zijstreep bij aanwijzen",
    kaart(regel("Ongeboekte bankmutaties", getal(47)) + regel("Scans in de inbox", getal(12)), `${X}aanwijzen`),
    "Bij aanwijzen licht de regel subtiel op en groeit links een smalle accentstreep met scaleY, zodat oog en getal op één lijn blijven.",
  ),
  variant(
    "Voortgang met scaleX",
    kaart(`<li class="${X}item"><div class="${X}kop"><div><div class="${X}titel">Bakkerij De Zon B.V.</div><div class="${X}sub">2025 · Beoordeling</div></div><span class="badge badge-info">i bij u</span></div><div class="${X}spoor" role="progressbar" aria-label="Voortgang dossier" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72"><i style="--v:.72"></i></div></li>`),
    "De voortgangsbalk onder de regel vult met scaleX vanuit links zonder herberekening van de breedte.",
  ),
  variant(
    "Getal tikt bij wijziging",
    kaart(regel("Goedgekeurde voorstellen", getal(19, `${X}rol`)) + regel("Open vragen", getal(3))),
    "Verandert de teller, dan schuift het nieuwe getal kort op zijn plek met tabular-nums.",
  ),
  variant(
    "Statuswissel op de regel",
    kaart(regel("Btw-controle 4e kwartaal", `<span class="badge badge-succes">✓ sluitend</span>`, " gecontroleerd om 14:12")),
    "Het statuslabel wisselt op dezelfde plek van aandacht naar sluitend met behoud van tekst én icoon.",
  ),
  variant(
    "Getrapt verschijnen",
    kaart(regel(" Bankafschrift ING", getal(8)) + regel("Verkoopfacturen concept", getal(4)), `${X}in`),
    "Nieuwe werkvoorraadregels schuiven kort na elkaar binnen bij de eerste weergave.",
  ),
  variant(
    "Doorklikregel met pijl",
    kaart(`<li class="${X}item"><a class="${X}link" href="#lijstregel"><span><span class="${X}titel">Onbetaalde inkoopfacturen</span><span class="${X}sub" style="display:block">3 vervallen deze week</span></span><span style="display:inline-flex;align-items:center;gap:6px">${getal(5)}<span class="${X}pijl" aria-hidden="true">›</span></span></a></li>`),
    "Is de hele regel een koppeling naar een werklijst, dan schuift de pijl 3 px mee bij aanwijzen.",
  ),
  variant(
    "Toelichting klapt open",
    kaart(`<li class="${X}item"><div class="${X}kop"><span class="${X}titel">Memoriaalcorrecties</span>${getal(2)}</div><div class="${X}uitklap">Voorlopige afschrijving Q4 en herwaardering voorraad.</div></li>`),
    "Een korte toelichting onder de regel toont de onderliggende posten zonder het scherm te verlaten.",
  ),
  variant(
    "Compacte dichtheid",
    kaart(regel("Btw 1e kwartaal", getal("30-04-2026")) + regel("Loonheffing maart", getal("31-03-2026")) + regel("ICP-opgaaf", getal("30-04-2026"))),
    "Stille, rustige rijen zonder versiering voor lange termijnkalenders in compacte modus.",
  ),
];
