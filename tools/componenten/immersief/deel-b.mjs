// Immersieve varianten, deel B: paginakop, tabellen, lijsten, stappen, voortgang, formuliervoet en dialoog.
// Alleen transform, opacity en filter worden geanimeerd; blur alleen op kleine vlakken. Alle data is verzonnen.
import { variant } from "./runtime.mjs";

export const css = `
.im-b-w { width: 100%; font-size: .86rem; color: var(--on-surface); }
.im-b-knop { min-height: 44px; min-width: 44px; padding: 0 16px; border-radius: 10px; border: 1px solid var(--outline); background: var(--surface-lowest); color: var(--on-surface); font: inherit; font-weight: 600; cursor: pointer; position: relative; overflow: hidden; }
.im-b-knop.im-b-pri { background: var(--primary); border-color: var(--primary); color: #fff; }
.im-b-knop:focus-visible, .im-b-w button:focus-visible, .im-b-w [tabindex]:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
.im-b-num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.im-b-t { width: 100%; border-collapse: collapse; }
.im-b-t th, .im-b-t td { padding: 9px 6px; text-align: left; border-bottom: 1px solid var(--outline-variant); overflow-wrap: break-word; }
.im-b-t .im-b-num { text-align: right; }
.im-b-t th { font-size: .74rem; text-transform: uppercase; letter-spacing: .04em; color: var(--on-surface-variant); }
.im-b-scroll { width: 100%; max-width: 100%; min-width: 0; overflow-x: auto; border-radius: 8px; background: linear-gradient(90deg, var(--surface-lowest) 30%, transparent) left / 24px 100% no-repeat local, linear-gradient(270deg, var(--surface-lowest) 30%, transparent) right / 24px 100% no-repeat local, radial-gradient(farthest-side at 0 50%, #0f2a5c26, transparent) left / 10px 100% no-repeat scroll, radial-gradient(farthest-side at 100% 50%, #0f2a5c26, transparent) right / 10px 100% no-repeat scroll; }
.im-b-scroll:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
/* Smal kader: het factuurnummer schuift onder de klant, zodat het bedrag nooit buiten beeld valt. */
.im-b-scroll, .im-b-sticky { container-type: inline-size; }
.im-b-fsub { display: none; font-size: .76rem; color: var(--on-surface-variant); }
@container (max-width: 300px) { .im-b-t .im-b-fnr { display: none; } .im-b-t .im-b-fsub { display: block; } }
/* paginakop */
.im-b-in.page-head { row-gap: 6px; }
.im-b-in.page-head .im-b-kruim { flex-basis: 100%; margin: 0; }
.im-b-kruim { display: flex; gap: 6px; font-size: .78rem; color: var(--on-surface-variant); margin-bottom: 6px; }
.im-b-in > * { opacity: 0; transform: translateY(8px); animation: im-b-op .5s ease-out forwards; }
.im-b-in > *:nth-child(2) { animation-delay: .12s; } .im-b-in > *:nth-child(3) { animation-delay: .24s; } .im-b-in > *:nth-child(4) { animation-delay: .36s; }
@keyframes im-b-op { to { opacity: 1; transform: none; } }
/* tabel */
.im-b-cas tbody tr { opacity: 0; transform: translateY(6px); animation: im-b-op .45s ease-out forwards; }
.im-b-cas tbody tr:nth-child(2) { animation-delay: .08s; } .im-b-cas tbody tr:nth-child(3) { animation-delay: .16s; } .im-b-cas tbody tr:nth-child(4) { animation-delay: .24s; } .im-b-cas tbody tr:nth-child(5) { animation-delay: .32s; }
/* Lichtvlek alleen bij aanwijzen of focus, niet in rust midden in het vlak. */
.im-b-spot { border-radius: 10px; }
.im-b-spot:hover, .im-b-scroll:focus-visible .im-b-spot { background: radial-gradient(240px circle at var(--mx) var(--my), #2f5bd214, transparent 60%); }
.im-b-kaartspot { padding: 12px; border-radius: 12px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); }
.im-b-kaartspot:hover, .im-b-kaartspot:focus-within { background: radial-gradient(160px circle at var(--mx) var(--my), #2f5bd214, transparent 70%), var(--surface-lowest); }
.im-b-spot tbody tr { transition: background-color .15s; }
.im-b-spot tbody tr:hover { background: #2f5bd20d; }
.im-b-sticky .im-b-t { font-size: .8rem; }
.im-b-sticky .im-b-t th, .im-b-sticky .im-b-t td { padding: 8px 5px; }
.im-b-sticky { max-height: 170px; overflow: auto; border: 1px solid var(--outline-variant); border-radius: 10px; }
.im-b-sticky thead th { position: sticky; top: 0; background: #ffffffd0; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); z-index: 1; color: var(--on-surface); }
.im-b-totaal td { font-weight: 700; border-bottom: 0; border-top: 2px solid var(--on-surface); }
/* tabelhulp */
.im-b-balk { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
@keyframes im-b-schuif { from { opacity: 0; transform: translateY(10px) scale(.98); } }
/* paginering */
.im-b-pag { display: flex; gap: 2px; position: relative; list-style: none; margin: 0; padding: 0; }
.im-b-pag button { min-width: 44px; min-height: 44px; border: 0; background: transparent; border-radius: 10px; font: inherit; cursor: pointer; position: relative; z-index: 1; color: var(--on-surface); }
.im-b-pag button[aria-current="page"] { color: #fff; font-weight: 700; }
.im-b-pil { position: absolute; top: 0; left: 0; width: 44px; height: 44px; border-radius: 10px; background: var(--primary); transform: translateX(var(--im-b-x, 0px)); transition: transform .35s cubic-bezier(.3,1.4,.5,1); }
.im-b-pagw { container-type: inline-size; }
@container (max-width: 227px) { .im-b-pag { gap: 0; justify-content: space-between; } .im-b-pag button { min-width: 42px; width: 42px; } .im-b-pag button::after { content: ""; position: absolute; inset: 0 -1px; } .im-b-pil { width: 42px; } }
.im-b-voort { width: 100%; height: 4px; border-radius: 2px; background: var(--surface-high); overflow: hidden; margin-top: 8px; }
.im-b-voort i { display: block; height: 100%; width: 100%; background: var(--primary); transform-origin: left; transform: scaleX(var(--im-b-p, .2)); transition: transform .4s ease-out; }
/* sorteerbaar */
.im-b-sortk { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 6px; border: 0; background: transparent; font: inherit; font-weight: 700; text-transform: inherit; letter-spacing: inherit; color: inherit; cursor: pointer; border-radius: 8px; }
.im-b-pijl { display: inline-block; transition: transform .3s ease, opacity .2s; opacity: .35; }
[aria-sort="ascending"] .im-b-pijl { opacity: 1; } [aria-sort="descending"] .im-b-pijl { opacity: 1; transform: rotate(180deg); }
.im-b-gloed { animation: im-b-gloed 1s ease-out; }
@keyframes im-b-gloed { from { background-color: #2f5bd21f; } }
/* datatabel */
.im-b-dt tbody tr { transition: background-color .2s; }
.im-b-dt tbody tr:hover { background: var(--surface-low); }
.im-b-dt tbody tr[aria-selected="true"] { background: linear-gradient(90deg, #dbe6ff, #e9f0ff 55%, #f4f7ff); box-shadow: inset 3px 0 0 #316bf3; }
.im-b-dt tbody tr[aria-selected="true"] td { color: #0b2a6b; }
.im-b-som { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: linear-gradient(90deg, #e6eeff, #f1f5ff); color: #0b2a6b; font-variant-numeric: tabular-nums; transition: opacity .3s; }
.im-b-dt input { width: 20px; height: 20px; accent-color: var(--primary); }
.im-b-dt .im-b-cel44 { width: 44px; }
.im-b-dt td, .im-b-dt th { padding-left: 6px; padding-right: 6px; }
.im-b-dt td:first-child, .im-b-dt th:first-child { padding: 0; }
.im-b-dt label { display: inline-flex; width: 44px; height: 44px; align-items: center; justify-content: center; cursor: pointer; }
.im-b-schimmer td span { display: block; position: relative; overflow: hidden; height: 12px; border-radius: 6px; background: var(--surface-high); }
.im-b-schimmer td span::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent 20%, var(--surface-lowest) 50%, transparent 80%); transform: translateX(-100%); animation: im-b-schim 1.4s linear infinite; }
@keyframes im-b-schim { to { transform: translateX(100%); } }
.im-b-uitklap { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
.im-b-uitklap > div { overflow: hidden; }
tr.im-b-open + tr .im-b-uitklap { grid-template-rows: 1fr; }
.im-b-draai { transition: transform .25s; display: inline-block; }
tr.im-b-open .im-b-draai { transform: rotate(90deg); }
/* takenlijst */
.im-b-taken { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.im-b-taak { box-sizing: border-box; min-width: 0; display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 10px; border-radius: 10px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); cursor: pointer; width: 100%; font: inherit; text-align: left; color: var(--on-surface); position: relative; overflow: hidden; }
.im-b-vink { flex: none; width: 22px; height: 22px; }
.im-b-vink circle { fill: none; stroke: var(--outline); stroke-width: 2; }
.im-b-vink path { fill: none; stroke: #fff; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 20; stroke-dashoffset: 20; transition: stroke-dashoffset .35s .1s ease-out; }
.im-b-vink .im-b-vul { fill: var(--succes-tekst); stroke: none; transform-origin: center; transform: scale(0); transition: transform .3s cubic-bezier(.3,1.5,.5,1); }
.im-b-taak[aria-checked="true"] .im-b-vul { transform: scale(1); }
.im-b-taak[aria-checked="true"] .im-b-vink path { stroke-dashoffset: 0; }
.im-b-taken > li { min-width: 0; }
.im-b-taak .im-b-tekst { position: relative; min-width: 0; text-decoration: line-through 1.5px transparent; transition: color .3s .15s, text-decoration-color .3s .15s; }
.im-b-taak[aria-checked="true"] .im-b-tekst { color: var(--on-surface-variant); text-decoration-color: var(--on-surface-variant); }
.im-b-taak .im-b-deadline { white-space: nowrap; margin-left: auto; font-size: .76rem; color: var(--on-surface-variant); }
.im-b-ring { width: 64px; height: 64px; transform: rotate(-90deg); }
.im-b-ring circle { fill: none; stroke-width: 6; }
.im-b-ring .im-b-bg { stroke: var(--surface-high); }
.im-b-ring .im-b-vg { stroke: var(--succes-tekst); stroke-linecap: round; stroke-dasharray: 163; stroke-dashoffset: 163; animation: im-b-ring 1.2s ease-out forwards; }
@keyframes im-b-ring { to { stroke-dashoffset: 61; } }
.im-b-taak.im-b-hoog { border-color: #f87171; flex-wrap: wrap; row-gap: 2px; padding-top: 6px; padding-bottom: 6px; }
.im-b-hoog .im-b-tekst { flex: 1 1 8em; }
.im-b-hoog .im-b-vink circle:first-child { stroke: #dc2626; stroke-width: 2.4; }
.im-b-hoog .im-b-deadline { color: var(--kritiek-tekst); font-weight: 600; }
.im-b-prio { position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: #dc2626; transform-origin: top; animation: im-b-groei .6s ease-out both; }
@keyframes im-b-groei { from { transform: scaleY(0); } }
/* revisiehistorie */
.im-b-tijd { list-style: none; margin: 0; padding: 0 0 0 22px; position: relative; }
.im-b-tijd::before { content: ""; position: absolute; left: 7px; top: 4px; bottom: 4px; width: 2px; background: var(--primary); transform-origin: top; transform: scaleY(0); animation: im-b-teken 1.2s ease-out forwards; }
@keyframes im-b-teken { to { transform: scaleY(1); } }
.im-b-tijd li { position: relative; padding: 0 0 12px; opacity: 0; animation: im-b-op .4s ease-out forwards; }
.im-b-tijd li:nth-child(1) { animation-delay: .2s; } .im-b-tijd li:nth-child(2) { animation-delay: .55s; } .im-b-tijd li:nth-child(3) { animation-delay: .9s; }
.im-b-tijd li::before { content: ""; position: absolute; left: -20px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: var(--surface-lowest); border: 2px solid var(--primary); }
.im-b-tijd time { font-size: .76rem; color: var(--on-surface-variant); }
.im-b-revrij { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; width: 100%; min-height: 44px; padding: 8px 10px; border: 1px solid var(--outline-variant); border-radius: 8px 8px 0 0; background: var(--surface-low); font: inherit; font-size: .8rem; color: var(--on-surface-variant); text-align: left; cursor: pointer; }
.im-b-revrij strong { color: var(--on-surface); }
.im-b-revrij .im-b-revtel { margin-left: auto; }
.im-b-revrij[aria-expanded="false"] { border-radius: 8px; }
.im-b-diff { font-family: var(--mono); font-size: .8rem; border: 1px solid var(--outline-variant); border-top: 0; border-radius: 0 0 8px 8px; overflow: hidden; }
.im-b-diff[hidden] { display: none; }
.im-b-diff div { padding: 7px 10px; position: relative; overflow-wrap: anywhere; }
.im-b-diff .im-b-weg { background: var(--kritiek-vlak); color: var(--kritiek-tekst); }
.im-b-diff .im-b-weg s { text-decoration: none; position: relative; }
.im-b-diff .im-b-weg s::after { content: ""; position: absolute; left: 0; right: 0; top: 52%; height: 1.5px; background: currentColor; transform-origin: left; transform: scaleX(1); }
.im-b-diff .im-b-bij { background: var(--succes-vlak); color: var(--succes-tekst); }
.im-b-diff .im-b-bij::after { content: ""; position: absolute; inset: 0; background: var(--succes-vlak); transform-origin: right; transform: scaleX(0); }
.im-b-veeg .im-b-weg s::after { animation: im-b-streep .5s .15s cubic-bezier(.2,.8,.2,1) both; }
.im-b-veeg .im-b-bij::after { animation: im-b-dek .7s .55s cubic-bezier(.2,.8,.2,1) both; }
.im-b-veeg .im-b-bij span { animation: im-b-op .5s .7s ease-out both; }
@keyframes im-b-streep { from { transform: scaleX(0); } }
@keyframes im-b-dek { from { transform: scaleX(1); } to { transform: scaleX(0); } }
.im-b-schuifr input { width: 100%; min-height: 44px; accent-color: var(--primary); margin: 0; }
.im-b-schuifr label { font-weight: 600; font-size: .8rem; }
.im-b-ticks { display: flex; justify-content: space-between; font-size: .72rem; color: var(--on-surface-variant); padding: 0 4px; margin: -6px 0 8px; }
.im-b-versie { display: grid; gap: 4px; padding: 10px 12px; border: 1px solid var(--outline-variant); border-radius: 10px; background: var(--surface-lowest); min-width: 0; }
.im-b-versie > * { min-width: 0; overflow-wrap: anywhere; }
.im-b-versie .im-b-vkop { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; align-items: center; }
.im-b-versie .im-b-nieuw { background: linear-gradient(90deg, #e6eeff, transparent); border-radius: 4px; padding: 0 4px; margin: 0 -4px; }
/* wizard en stapper */
.im-b-stap { display: flex; list-style: none; margin: 0; padding: 0; position: relative; justify-content: space-between; }
.im-b-stap::before, .im-b-stap::after { content: ""; position: absolute; left: 22px; right: 22px; top: 21px; height: 3px; border-radius: 2px; background: var(--surface-high); }
.im-b-stap::after { background: linear-gradient(90deg, var(--primary), #7c3aed); transform-origin: left; transform: scaleX(var(--im-b-s, 0)); transition: transform .5s cubic-bezier(.4,0,.2,1); }
.im-b-stap li { position: relative; z-index: 1; display: grid; justify-items: center; gap: 4px; font-size: .74rem; color: var(--on-surface-variant); }
.im-b-stap .im-b-bol { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--surface-lowest); border: 2px solid var(--outline); font-weight: 700; transition: transform .3s, background-color .3s; }
.im-b-stap .im-b-klaar .im-b-bol { background: var(--primary); border-color: var(--primary); color: #fff; }
.im-b-stap [aria-current="step"] .im-b-bol { border-color: var(--primary); color: var(--primary); transform: scale(1.08); }
.im-b-stap [aria-current="step"] { color: var(--on-surface); font-weight: 700; }
.im-b-lichtw { position: relative; }
.im-b-straal { position: absolute; left: 22px; right: 22px; top: 21px; height: 3px; border-radius: 2px; overflow: hidden; pointer-events: none; clip-path: inset(0 calc((1 - var(--im-b-s, 0)) * 100%) 0 0); transition: clip-path .5s cubic-bezier(.4,0,.2,1); }
.im-b-straal::after { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 40%; background: linear-gradient(90deg, transparent, #c7d2fe, transparent); transform: translateX(-100%); opacity: 0; }
.im-b-straal.im-b-straalt::after { animation: im-b-reis 1.6s .3s cubic-bezier(.4,0,.2,1) 2; }
@keyframes im-b-reis { 0% { transform: translateX(-100%); opacity: 0; } 15%, 85% { opacity: 1; } 100% { transform: translateX(250%); opacity: 0; } }
.im-b-paneel { display: grid; margin-top: 14px; padding: 12px; border-radius: 10px; background: var(--surface-low); animation: im-b-paneel .4s ease-out; }
.im-b-paneel > span { grid-area: 1 / 1; }
.im-b-paneel > .im-b-schaduw { visibility: hidden; }
@keyframes im-b-paneel { from { opacity: 0; transform: translateX(16px); } }
.im-b-knoppen { display: flex; justify-content: space-between; gap: 8px; margin-top: 12px; }
.im-b-vert { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
.im-b-vert li { display: grid; grid-template-columns: 30px 1fr; gap: 10px; min-height: 48px; position: relative; }
.im-b-vert li::before { content: ""; position: absolute; left: 14px; top: 30px; bottom: -2px; width: 2px; background: var(--surface-high); }
.im-b-vert li:last-child::before { display: none; }
.im-b-vert li.im-b-klaar::before { background: var(--primary); }
.im-b-vert .im-b-bol { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; border: 2px solid var(--outline); background: var(--surface-lowest); font-size: .78rem; font-weight: 700; }
.im-b-vert .im-b-klaar .im-b-bol { background: var(--primary); color: #fff; border-color: var(--primary); }
.im-b-vert [aria-current="step"] .im-b-bol { border-color: var(--primary); color: var(--primary); box-shadow: 0 0 0 4px var(--primary-container); }
.im-b-vert small { display: block; color: var(--on-surface-variant); }
/* voortgangsbalk */
.im-b-bk { height: 12px; border-radius: 6px; background: var(--surface-high); overflow: hidden; position: relative; }
.im-b-bk > i { position: absolute; inset: 0; background: linear-gradient(90deg, var(--primary), #6d5ae6); transform-origin: left; transform: scaleX(0); animation: im-b-vul 1.4s cubic-bezier(.2,.8,.2,1) forwards; }
.im-b-bk > i::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, #ffffff66 50%, transparent 70%); transform: translateX(-100%); animation: im-b-glans 2.2s 1.4s ease-in-out 2; }
@keyframes im-b-vul { to { transform: scaleX(var(--im-b-w)); } }
@keyframes im-b-glans { to { transform: translateX(100%); } }
.im-b-vloei { width: 96px; height: 96px; border-radius: 50%; border: 3px solid var(--primary); position: relative; overflow: hidden; background: var(--surface-lowest); display: grid; place-items: center; }
.im-b-vloei::before { content: ""; position: absolute; left: -50%; width: 200%; height: 200%; top: 38%; border-radius: 42%; background: #2f5bd2cc; animation: im-b-golf 6s ease-in-out 2; }
.im-b-vloei span { position: relative; font-weight: 800; color: var(--on-surface); background: #ffffffd9; padding: 2px 6px; border-radius: 6px; }
@keyframes im-b-golf { to { transform: rotate(360deg); } }
.im-b-segm { display: grid; grid-template-columns: repeat(10, 1fr); gap: 3px; }
.im-b-segm i { height: 12px; border-radius: 3px; background: var(--surface-high); }
.im-b-segm i.im-b-aan { background: var(--succes-tekst); animation: im-b-pop .35s ease-out both; }
.im-b-segm i:nth-child(2) { animation-delay: .06s; } .im-b-segm i:nth-child(3) { animation-delay: .12s; } .im-b-segm i:nth-child(4) { animation-delay: .18s; } .im-b-segm i:nth-child(5) { animation-delay: .24s; } .im-b-segm i:nth-child(6) { animation-delay: .3s; } .im-b-segm i:nth-child(7) { animation-delay: .36s; }
@keyframes im-b-pop { from { transform: scaleY(.2); opacity: 0; } }
.im-b-onb > i { width: 35%; animation: im-b-onb 1.6s ease-in-out infinite; transform: none; }
.im-b-onb > i::after { display: none; }
@keyframes im-b-onb { from { transform: translateX(-100%); } to { transform: translateX(290%); } }
/* formuliervoet */
.im-b-voet { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 12px; background: #ffffffc4; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border: 1px solid var(--outline-variant); box-shadow: 0 -6px 18px #0f2a5c14; animation: im-b-schuif .45s ease-out both; }
.im-b-voet .im-b-status { flex: 1 1 150px; margin-right: auto; font-size: .8rem; line-height: 1.25; color: var(--on-surface-variant); display: inline-flex; align-items: center; gap: 8px; min-width: 0; }
.im-b-stip { flex: none; position: relative; width: 10px; height: 10px; border-radius: 50%; background: #b45309; box-shadow: 0 0 0 3px #fde68a; }
.im-b-stip::after { content: ""; position: absolute; inset: -3px; border-radius: 50%; border: 2px solid #d97706; opacity: 0; animation: im-b-puls 2.4s ease-out 2 both; }
@keyframes im-b-puls { 0% { transform: scale(.8); opacity: .6; } 70%, 100% { transform: scale(2); opacity: 0; } }
.im-b-opslaan .im-b-lbl, .im-b-opslaan .im-b-ok { transition: opacity .25s, transform .25s; display: inline-block; }
.im-b-opslaan .im-b-ok { position: absolute; inset: 0; display: grid; place-items: center; opacity: 0; transform: translateY(8px); }
.im-b-opslaan.im-aan .im-b-lbl { opacity: 0; transform: translateY(-8px); }
.im-b-opslaan.im-aan .im-b-ok { opacity: 1; transform: none; }
.im-b-opslaan.im-aan { background: var(--succes-tekst); border-color: var(--succes-tekst); }
.im-b-fout { color: var(--kritiek-tekst); font-size: .8rem; margin-right: auto; }
.im-b-schud { animation: im-b-schud .45s ease-in-out; }
@keyframes im-b-schud { 20%, 60% { transform: translateX(-4px); } 40%, 80% { transform: translateX(4px); } }
/* dialoog */
.im-b-raam { position: relative; width: 100%; min-height: 220px; border-radius: 12px; overflow: hidden; border: 1px solid var(--outline-variant); background: repeating-linear-gradient(0deg, var(--surface-low) 0 22px, var(--surface-lowest) 22px 44px); padding: 12px; box-sizing: border-box; }
/* Het venster staat in dezelfde rastercel als de inhoud: het kader groeit mee als het venster op een smal scherm hoger is, zodat niets wordt afgeknipt en niets verspringt bij openen. */
.im-b-raam:has(.im-b-dlg) { display: grid; grid-template-rows: auto auto 1fr; align-content: start; }
.im-b-raam:has(.im-b-dlg) > p { grid-area: 1 / 1; }
.im-b-raam:has(.im-b-dlg) > .im-b-knop { grid-area: 2 / 1; justify-self: start; }
.im-b-sluier { position: absolute; inset: 0; background: #0f2a5c33; backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); opacity: 0; pointer-events: none; transition: opacity .45s ease; }
.im-b-raam.im-b-opn .im-b-sluier { opacity: 1; pointer-events: auto; }
.im-b-dlg { position: relative; grid-area: 1 / 1 / -1 / -1; place-self: center; box-sizing: border-box; width: min(260px, 100%); background: var(--surface-lowest); border-radius: 14px; padding: 14px; box-shadow: 0 18px 40px #0f2a5c33; opacity: 0; transform: scale(.6); transform-origin: var(--im-b-ox, 50%) var(--im-b-oy, 50%); transition: transform .35s cubic-bezier(.2,1.2,.4,1), opacity .25s, visibility 0s .35s; pointer-events: none; visibility: hidden; }
.im-b-raam.im-b-opn .im-b-dlg { opacity: 1; transform: none; pointer-events: auto; visibility: visible; transition: transform .35s cubic-bezier(.2,1.2,.4,1), opacity .25s, visibility 0s; }
.im-b-dlg h4 { margin: 0 0 6px; }
.im-b-dlg p { margin: 0 0 12px; color: var(--on-surface-variant); }
.im-b-dlg .im-b-knoppen { justify-content: flex-end; flex-wrap: wrap; }
.im-b-dlg .im-b-knop { flex: 1 1 auto; padding: 0 12px; }
.im-b-blad { position: absolute; left: 0; right: 0; bottom: 0; background: var(--surface-lowest); border-radius: 16px 16px 0 0; padding: 10px 14px 14px; box-shadow: 0 -10px 30px #0f2a5c26; transform: translateY(100%); transition: transform .55s cubic-bezier(.33,1,.68,1), visibility 0s .55s; visibility: hidden; }
.im-b-raam.im-b-opn .im-b-blad { transform: none; visibility: visible; transition: transform .55s cubic-bezier(.33,1,.68,1), visibility 0s; }
.im-b-greep { width: 40px; height: 4px; border-radius: 2px; background: var(--outline); margin: 0 auto 10px; }
.im-b-gevaar { border-top: 4px solid var(--kritiek-rand); }
.im-b-gevaar .im-b-pri { background: var(--kritiek-tekst); border-color: var(--kritiek-tekst); }
@media (prefers-reduced-motion: reduce) {
  .im-b-cas tbody tr, .im-b-in > *, .im-b-tijd li { opacity: 1; transform: none; }
  .im-b-tijd::before { transform: none; }
  .im-b-straal::after, .im-b-vloei::before { animation: none; }
  .im-b-bk > i { transform: scaleX(var(--im-b-w)); } .im-b-ring .im-b-vg { stroke-dashoffset: 61; }
}
`;

export const js = `
(() => {
  const rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Bedragen in hele centen (geen floating point); formatteren vanuit centen.
  const heel = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 0 });
  const euro = (c) => heel.format(Math.trunc(c / 100)) + "," + String(c % 100).padStart(2, "0");
  // Paginering: verschuivende pil.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-b-pag] button");
    if (!k) return;
    const lijst = k.closest("[data-im-b-pag]"), houder = lijst.parentNode;
    const knoppen = [...lijst.querySelectorAll("button")];
    knoppen.forEach((b) => b.removeAttribute("aria-current"));
    k.setAttribute("aria-current", "page");
    houder.style.setProperty("--im-b-x", (k.getBoundingClientRect().left - houder.getBoundingClientRect().left) + "px");
    const blok = lijst.closest(".im-b-w");
    const v = blok && blok.querySelector(".im-b-voort");
    if (v) v.style.setProperty("--im-b-p", (knoppen.indexOf(k) + 1) / knoppen.length);
  });
  // Sorteerbaar: FLIP-animatie.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-b-sort]");
    if (!k) return;
    const th = k.closest("th"), tabel = th.closest("table"), tb = tabel.tBodies[0];
    const kol = [...th.parentNode.children].indexOf(th);
    const nieuw = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
    tabel.querySelectorAll("thead th").forEach((h) => h.removeAttribute("aria-sort"));
    th.setAttribute("aria-sort", nieuw);
    const rijen = [...tb.rows], voor = new Map(rijen.map((r) => [r, r.getBoundingClientRect().top]));
    const waarde = (r) => r.cells[kol].dataset.w ?? r.cells[kol].textContent;
    rijen.sort((a, b) => { const x = waarde(a), y = waarde(b); const c = isNaN(x) ? x.localeCompare(y, "nl") : x - y; return nieuw === "ascending" ? c : -c; });
    rijen.forEach((r) => tb.appendChild(r));
    const s = tabel.closest(".im-b-w").querySelector("[role=status]");
    if (s) s.textContent = "Gesorteerd op " + k.firstChild.textContent.trim() + ", " + (nieuw === "ascending" ? "oplopend" : "aflopend") + ".";
    if (rustig) return;
    rijen.forEach((r) => {
      const d = voor.get(r) - r.getBoundingClientRect().top;
      if (!d) return;
      r.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
    th.classList.remove("im-b-gloed"); void th.offsetWidth; th.classList.add("im-b-gloed");
  });
  // Datatabel: selectie en uitklappen.
  document.addEventListener("change", (e) => {
    const c = e.target.closest && e.target.closest("[data-im-b-rij]");
    if (!c) return;
    c.closest("tr").setAttribute("aria-selected", String(c.checked));
    const t = c.closest("table"), n = t.querySelectorAll("[data-im-b-rij]:checked");
    let som = 0; n.forEach((x) => { som += parseInt(x.dataset.imBRij, 10); });
    const uit = t.closest(".im-b-w").querySelector("[data-im-b-som]");
    if (uit) uit.textContent = n.length + " geselecteerd, samen €\u00a0" + euro(som);
  });
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-b-klap]");
    if (!k) return;
    const tr = k.closest("tr"), open = tr.classList.toggle("im-b-open");
    k.setAttribute("aria-expanded", String(open));
  });
  // Takenlijst en stapper: wizard-navigatie.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-b-stap]");
    if (!k) return;
    const w = k.closest("[data-im-b-wizard]"), lis = [...w.querySelectorAll(".im-b-stap li, .im-b-vert li")];
    let i = lis.findIndex((l) => l.hasAttribute("aria-current"));
    i = Math.max(0, Math.min(lis.length - 1, i + Number(k.dataset.imBStap)));
    lis.forEach((l, j) => { l.classList.toggle("im-b-klaar", j < i); if (j === i) l.setAttribute("aria-current", "step"); else l.removeAttribute("aria-current"); });
    const balk = w.querySelector(".im-b-stap");
    if (balk) balk.style.setProperty("--im-b-s", i / (lis.length - 1));
    const straal = w.querySelector(".im-b-straal");
    if (straal) straal.style.setProperty("--im-b-s", i / (lis.length - 1));
    const p = w.querySelector(".im-b-paneel"), pt = p && (p.querySelector(".im-b-ptekst") || p);
    if (p) { pt.textContent = w.dataset.imBWizard.split("|")[i]; p.style.animation = "none"; void p.offsetWidth; p.style.animation = ""; }
    if (straal && !rustig) { straal.classList.remove("im-b-straalt"); void straal.offsetWidth; straal.classList.add("im-b-straalt"); }
  });
  // Dialoog: openen vanuit de knop als oorsprong, sluiten met Escape of knop.
  const sluit = (raam) => { raam.classList.remove("im-b-opn"); const o = raam.querySelector("[data-im-b-dopen]"); o && o.setAttribute("aria-expanded", "false"); o && o.focus({ preventScroll: true }); raam.scrollTop = 0; };
  document.addEventListener("click", (e) => {
    const o = e.target.closest && e.target.closest("[data-im-b-dopen]");
    if (o) {
      const raam = o.closest(".im-b-raam"), d = raam.querySelector("[role=dialog],[role=alertdialog]");
      const r = raam.getBoundingClientRect(), b = o.getBoundingClientRect(), dr = d.getBoundingClientRect();
      d.style.setProperty("--im-b-ox", (b.left + b.width / 2 - r.left - (r.width - d.offsetWidth) / 2) + "px");
      d.style.setProperty("--im-b-oy", (b.top + b.height / 2 - r.top - (r.height - d.offsetHeight) / 2) + "px");
      raam.classList.add("im-b-opn"); o.setAttribute("aria-expanded", "true");
      // Focus zonder scrollen: het blad staat nog buiten het afgeknipte kader; anders springt het in één keer omhoog.
      const f = d.querySelector("button"); f && setTimeout(() => { f.focus({ preventScroll: true }); raam.scrollTop = 0; }, 30);
      return;
    }
    const s = e.target.closest && (e.target.closest("[data-im-b-dsluit]") || (e.target.classList && e.target.classList.contains("im-b-sluier") && e.target));
    if (s) sluit(s.closest(".im-b-raam"));
  });
  document.addEventListener("keydown", (e) => {
    const raam = e.target.closest && e.target.closest(".im-b-raam.im-b-opn");
    if (!raam) return;
    if (e.key === "Escape") { sluit(raam); return; }
    if (e.key !== "Tab") return;
    // Focusval: Tab blijft binnen het open venster.
    const d = raam.querySelector("[role=dialog],[role=alertdialog]");
    const f = [...d.querySelectorAll("button, input, select, textarea, [tabindex]:not([tabindex='-1'])")].filter((x) => !x.disabled);
    if (!f.length) return;
    const eerste = f[0], laatste = f[f.length - 1];
    if (!d.contains(document.activeElement)) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
    else if (e.shiftKey && document.activeElement === eerste) { e.preventDefault(); laatste.focus({ preventScroll: true }); }
    else if (!e.shiftKey && document.activeElement === laatste) { e.preventDefault(); eerste.focus({ preventScroll: true }); }
  });
  // Revisiehistorie: verschil opnieuw laten vegen bij klik.
  const veeg = (w) => { const d = w.querySelector(".im-b-diff"); d.classList.remove("im-b-veeg"); void d.offsetWidth; d.classList.add("im-b-veeg"); };
  document.addEventListener("click", (e) => {
    const rij = e.target.closest && e.target.closest("[data-im-b-diffrij]");
    if (rij) { const open = rij.getAttribute("aria-expanded") !== "true"; rij.setAttribute("aria-expanded", String(open));
      const w = rij.closest("[data-im-b-diffw]"); w.querySelector(".im-b-diff").hidden = !open; if (open) veeg(w); return; }
    const k = e.target.closest && e.target.closest("[data-im-b-veegknop]");
    if (k) { const w = k.closest("[data-im-b-diffw]"), rij2 = w.querySelector("[data-im-b-diffrij]"); rij2.setAttribute("aria-expanded", "true"); w.querySelector(".im-b-diff").hidden = false; veeg(w); }
  });
  // Revisiehistorie: versieschuif wisselt echt van versie.
  const versies = [
    { kop: "Versie 1 · 20-11-2026", status: "Concept", toon: "neutraal", wie: "Anna · 10:12 · aangemaakt", bedrag: "Bedrag: €\u00a08.370,00", nieuw: "kop" },
    { kop: "Versie 2 · 21-11-2026", status: "Concept", toon: "neutraal", wie: "Anna · 09:40 · klantgegevens aangevuld", bedrag: "Bedrag: €\u00a08.370,00", nieuw: "wie" },
    { kop: "Versie 3 · 21-11-2026", status: "Concept", toon: "neutraal", wie: "Pieter · 14:03 · bedrag gewijzigd", bedrag: "Bedrag: €\u00a08.730,00", nieuw: "bedrag" },
    { kop: "Versie 4 · 22-11-2026", status: "Verzonden", toon: "succes", wie: "Pieter · 09:30 · verzonden na bevestiging", bedrag: "Bedrag: €\u00a08.730,00", nieuw: "status" },
  ];
  const toonVersie = (w, n, vorige) => {
    const v = versies[n - 1], kaart = w.querySelector(".im-b-versie"), r = w.querySelector("input[type=range]");
    r.setAttribute("aria-valuetext", "Versie " + n + " van 4");
    for (const veld of ["kop", "status", "wie", "bedrag"]) { const el = kaart.querySelector('[data-v="' + veld + '"]'); el.textContent = v[veld]; el.classList.toggle("im-b-nieuw", v.nieuw === veld && veld !== "status"); }
    kaart.querySelector('[data-v="status"]').className = "badge badge-" + v.toon;
    if (rustig || vorige === n) return;
    const dx = n > vorige ? 18 : -18;
    kaart.animate([{ opacity: 0, transform: "translateX(" + dx + "px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
  };
  document.addEventListener("input", (e) => {
    const r = e.target.closest && e.target.closest("[data-im-b-versies] input[type=range]");
    if (!r) return;
    const vorige = Number(r.dataset.vorige || 4), n = Number(r.value);
    r.dataset.vorige = n; toonVersie(r.closest("[data-im-b-versies]"), n, vorige);
  });
  document.addEventListener("im-herspeel", (e) => {
    const w = e.target.querySelector && e.target.querySelector("[data-im-b-versies]");
    if (w) { const r = w.querySelector("input"); let n = 1; r.value = 1; r.dataset.vorige = 1; toonVersie(w, 1, 1);
      const stap = () => { if (n >= 4) return; const v = n; n++; r.value = n; r.dataset.vorige = n; toonVersie(w, n, v); setTimeout(stap, 700); }; setTimeout(stap, 500); }
    const d = e.target.querySelector && e.target.querySelector("[data-im-b-diffw]");
    if (d) { d.querySelector("[data-im-b-diffrij]").setAttribute("aria-expanded", "true"); d.querySelector(".im-b-diff").hidden = false; veeg(d); }
  });
  // Takenlijst: een taakknop (role=checkbox) wisselt aria-checked binnen de figuur.
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest(".im-b-taak[role=checkbox]");
    if (!t) return;
    t.setAttribute("aria-checked", String(t.getAttribute("aria-checked") !== "true"));
  });
  // Formuliervoet: foutschud.
  document.addEventListener("click", (e) => {
    const k = e.target.closest && e.target.closest("[data-im-b-schud]");
    if (!k) return;
    const v = k.closest(".im-b-voet"), f = v.querySelector(".im-b-fout");
    f.textContent = "Vul eerst het factuurnummer in.";
    if (!rustig) { v.classList.remove("im-b-schud"); void v.offsetWidth; v.classList.add("im-b-schud"); }
  });
})();
`;

const rijen = [
  ["2026-0141", "Bakkerij De Vries", "1.245,50", 124550, "12-11-2026", "Bakkerij De Vries"],
  ["2026-0142", "Installatiebedrijf Smit", "8.730,00", 873000, "14-11-2026", "Installatie&shy;bedrijf Smit"],
  ["2026-0143", "Studio Jansen", "312,25", 31225, "15-11-2026", "Studio Jansen"],
  ["2026-0144", "Fietsenmaker Bos", "2.064,80", 206480, "18-11-2026", "Fietsen&shy;maker Bos"],
];
const kop = (extra = "") => `<thead><tr><th scope="col" class="im-b-fnr">Factuur</th><th scope="col">Klant</th><th scope="col" class="im-b-num">Bedrag</th>${extra}</tr></thead>`;
const body = () => `<tbody>${rijen.map((r) => `<tr><td class="im-b-fnr">${r[0]}</td><td>${r[5]}<small class="im-b-fsub">${r[0]}</small></td><td class="im-b-num">€&nbsp;${r[2]}</td></tr>`).join("")}</tbody>`;
const taak = (t, d, aan = false) => `<li><button type="button" role="checkbox" aria-checked="${aan}" class="im-b-taak" data-im-rimpel><svg class="im-b-vink" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10"/><circle class="im-b-vul" cx="11" cy="11" r="11"/><path d="M6.5 11.5l3 3 6-6.5"/></svg><span class="im-b-tekst">${t}</span><span class="im-b-deadline">${d}</span></button></li>`;
const stappen = (namen, huidig) => namen.map((n, i) => `<li class="${i < huidig ? "im-b-klaar" : ""}"${i === huidig ? ' aria-current="step"' : ""}><span class="im-b-bol" aria-hidden="true">${i < huidig ? "✓" : i + 1}</span>${n}</li>`).join("");
const paneel = (teksten, i) => `<div class="im-b-paneel" aria-live="polite">${teksten.split("|").map((t) => `<span class="im-b-schaduw" aria-hidden="true">${t}</span>`).join("")}<span class="im-b-ptekst">${teksten.split("|")[i]}</span></div>`;
const wizStappen = ["Gegevens", "Btw", "Controle", "Indienen"];
const wizTekst = "Stap 1: vul de bedrijfsgegevens in.|Stap 2: kies het btw-tijdvak en de rubrieken.|Stap 3: de 21-puntencontrole loopt over de aangifte.|Stap 4: bevestig zelf het verzenden; de app verstuurt niets zonder jou.";
const raam = (id, inhoud, knop, rol = "dialog", label = "") => `<div class="im-b-w im-b-raam"><p>Boekingen november 2026</p><button type="button" class="im-b-knop im-b-pri" data-im-b-dopen aria-expanded="false" aria-controls="${id}">${knop}</button><div class="im-b-sluier" aria-hidden="true"></div>${inhoud.replace("@@", `id="${id}" role="${rol}" aria-label="${label}" aria-modal="true"`)}</div>`;

export const varianten = {
  paginakop: [
    variant("Gestaffeld binnenkomen", `<header class="im-b-w page-head im-b-in"><div class="im-b-kruim">Btw › Aangiften</div><div><h2 class="page-title">Aangifte Q3 2026</h2><p class="page-intro">Te betalen: <strong data-im-tel="4218.40" style="white-space:nowrap">€ 0,00</strong></p></div><div class="page-actions"><button type="button" class="im-b-knop im-b-pri" data-im-rimpel>Controle starten</button></div></header>`, "Kruimelpad, titel, kerncijfer en actie komen na elkaar binnen; het bedrag telt op. Voor een pagina met één hoofdgetal."),
  ],
  tabel: [
    variant("Cascade van rijen", `<div class="im-b-w im-b-scroll" tabindex="0" role="region" aria-label="Openstaande facturen, scrollbaar"><table class="im-b-t im-b-cas"><caption class="note" style="text-align:left">Openstaande facturen</caption>${kop()}${body()}</table></div>`, "Rijen schuiven gestaffeld binnen bij het eerste tonen. Alleen bij laden, nooit bij elke filterwissel."),
    variant("Spotlight volgt cursor", `<div class="im-b-w im-b-scroll" tabindex="0" role="region" aria-label="Facturen, scrollbaar"><table class="im-b-t im-b-spot" data-im-spot>${kop()}${body()}</table></div>`, "Een zachte lichtvlek volgt de muis en de rij krijgt een tint; helpt het oog in brede tabellen."),
    variant("Glazen vaste kop", `<div class="im-b-w im-b-sticky" tabindex="0" role="region" aria-label="Grootboekmutaties, scrollbaar"><table class="im-b-t">${kop()}<tbody>${[...rijen, ...rijen].map((r, i) => `<tr><td class="im-b-fnr">${String(141 + i).padStart(4, "0")}</td><td>${r[5]}<small class="im-b-fsub">Factuur ${String(141 + i).padStart(4, "0")}</small></td><td class="im-b-num">€&nbsp;${r[2]}</td></tr>`).join("")}<tr class="im-b-totaal"><td class="im-b-fnr"></td><td>Totaal</td><td class="im-b-num">€&nbsp;24.705,10</td></tr></tbody></table></div>`, "De kop blijft staan met een smalle glaslaag; blur alleen op de kopregel. Voor lange lijsten in een vast kader."),
  ],
  paginering: [
    variant("Verschuivende pil", `<nav class="im-b-w" aria-label="Paginering facturen"><div class="im-b-pagw" style="position:relative"><span class="im-b-pil" aria-hidden="true"></span><ul class="im-b-pag" data-im-b-pag>${[1, 2, 3, 4, 5].map((n) => `<li><button type="button"${n === 1 ? ' aria-current="page"' : ""} aria-label="Pagina ${n}">${n}</button></li>`).join("")}</ul></div><div class="im-b-voort" aria-hidden="true"><i></i></div></nav>`, "De markering glijdt naar de gekozen pagina en een dunne balk toont de positie in de lijst."),
  ],
  sorteerbaar: [
    variant("FLIP-sortering", `<div class="im-b-w"><table class="im-b-t im-b-flip"><thead><tr><th scope="col" aria-sort="ascending"><button type="button" class="im-b-sortk" data-im-b-sort>Klant <span class="im-b-pijl" aria-hidden="true">▲</span></button></th><th scope="col" class="im-b-num"><button type="button" class="im-b-sortk" data-im-b-sort>Bedrag <span class="im-b-pijl" aria-hidden="true">▲</span></button></th></tr></thead><tbody>${rijen.map((r) => `<tr><td>${r[1]}</td><td class="im-b-num" data-w="${r[3]}">€&nbsp;${r[2]}</td></tr>`).join("")}</tbody></table><p role="status" class="note"></p></div>`, "Rijen glijden naar hun nieuwe plek in plaats van te springen, zodat je ziet wat er verschoof. Klik een kolomkop."),
  ],
  datatabel: [
    variant("Selectie met lopende som", `<div class="im-b-w"><table class="im-b-t im-b-dt"><thead><tr><th scope="col" class="im-b-cel44"><span class="sr-only">Selecteer</span></th><th scope="col">Klant</th><th scope="col" class="im-b-num">Bedrag</th></tr></thead><tbody>${rijen.map((r) => `<tr aria-selected="false"><td><label><input type="checkbox" data-im-b-rij="${r[3]}" aria-label="Selecteer factuur ${r[0]}"></label></td><td>${r[5]}<br><small class="muted">${r[0]}</small></td><td class="im-b-num">€&nbsp;${r[2]}</td></tr>`).join("")}</tbody></table><p class="note" style="margin:8px 0 0"><span class="im-b-som" role="status" data-im-b-som>0 geselecteerd</span></p></div>`, "Geselecteerde rijen krijgen een zachte blauwe verloopkleur met een smalle accentlijn, en de som rekent direct mee. Vink een paar rijen aan."),
    variant("Uitklaprij", `<table class="im-b-w im-b-t"><thead><tr><th scope="col" class="im-b-cel44"><span style="position:absolute;clip:rect(0 0 0 0)">Details</span></th><th scope="col">Boeking</th><th scope="col" class="im-b-num">Bedrag</th></tr></thead><tbody><tr><td><button type="button" class="im-b-knop" style="padding:0" data-im-b-klap aria-expanded="false" aria-controls="im-b-klap1" aria-label="Details memoriaal 88"><span class="im-b-draai" aria-hidden="true">›</span></button></td><td>Memoriaal 88</td><td class="im-b-num">€&nbsp;640,00</td></tr><tr><td colspan="3" style="padding:0;border:0"><div class="im-b-uitklap" id="im-b-klap1"><div><p class="note" style="margin:8px 10px">6100 Huur bedrijfspand €&nbsp;640,00 debet · 1100 Bank €&nbsp;640,00 credit</p></div></div></td></tr></tbody></table>`, "Details vouwen soepel open via grid-rijen; de journaalregels blijven in de context van de lijst."),
    variant("Laadtoestand met glans", `<table class="im-b-w im-b-t im-b-schimmer" aria-busy="true"><caption class="note" style="text-align:left">Mutaties laden…</caption>${kop()}<tbody>${[1, 2, 3].map(() => `<tr><td><span></span></td><td><span></span></td><td><span></span></td></tr>`).join("")}</tbody></table>`, "Skelet met lopende glans (alleen een verschuiving, geen herschildering) in plaats van een spinner; de lay-out springt niet als de data komt."),
  ],
  takenlijst: [
    variant("Afvinken met getekend vinkje", `<ul class="im-b-w im-b-taken">${taak("Bankmutaties oktober koppelen", "vandaag")}${taak("Btw-aangifte Q3 controleren", "31-10", true)}${taak("Inkoopfactuur Smit goedkeuren", "28-11")}</ul>`, "Het vinkje tekent zich, de cirkel vult zich en de tekst wordt doorgestreept. Voor een takenlijst met afrondend gevoel."),
    variant("Voortgangsring", `<div class="im-b-w im-b-balk" style="flex-wrap:nowrap"><svg class="im-b-ring" viewBox="0 0 60 60" role="img" aria-label="5 van 8 taken klaar"><circle class="im-b-bg" cx="30" cy="30" r="26"/><circle class="im-b-vg" cx="30" cy="30" r="26"/></svg><div><strong>Jaarafsluiting 2025</strong><p class="note" style="margin:2px 0">5 van 8 taken klaar</p></div></div>`, "Een ring tekent de voortgang van de takengroep; voor de kop van een checklist."),
    variant("Prioriteitsrand", `<ul class="im-b-w im-b-taken"><li><button type="button" role="checkbox" aria-checked="false" class="im-b-taak im-b-hoog"><span class="im-b-prio" aria-hidden="true"></span><svg class="im-b-vink" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10"/><circle class="im-b-vul" cx="11" cy="11" r="11"/><path d="M6.5 11.5l3 3 6-6.5"/></svg><span class="im-b-tekst">Deadline aangifte loonheffingen</span><span class="im-b-deadline">Hoog · morgen</span></button></li></ul>`, "Een rode rand groeit in en het vakje heeft een duidelijke rode ring bij urgente taken; de prioriteit staat ook als tekst, niet alleen in kleur."),
  ],
  revisiehistorie: [
    variant("Tijdlijn die zich tekent", `<ol class="im-b-w im-b-tijd"><li><time datetime="2026-11-20T10:12">20-11-2026 10:12</time><br>Factuur 2026-0142 aangemaakt door Anna</li><li><time datetime="2026-11-21T14:03">21-11-2026 14:03</time><br>Bedrag gewijzigd door Pieter</li><li><time datetime="2026-11-22T09:30">22-11-2026 09:30</time><br>Verzonden na bevestiging</li></ol>`, "De lijn groeit en de gebeurtenissen verschijnen één voor één. Voor het auditspoor van een document."),
    variant("Onthullend verschil", `<div class="im-b-w" data-im-b-diffw><button type="button" class="im-b-revrij" aria-expanded="true" aria-controls="im-b-diff2" data-im-b-diffrij><span><strong>Versie 3</strong> · 21-11-2026 14:03 · Pieter</span><span class="im-b-revtel">1 gewijzigd veld</span></button><div class="im-b-diff im-b-veeg" id="im-b-diff2" role="group" aria-label="Wijziging bedrag"><div class="im-b-weg"><span class="sr-only">Oude waarde: </span>− Bedrag: <s>€&nbsp;8.370,00</s></div><div class="im-b-bij"><span><span class="sr-only">Nieuwe waarde: </span>+ Bedrag: €&nbsp;8.730,00</span></div></div><div style="margin-top:6px"><button type="button" class="btn btn-text" data-im-b-veegknop>Opnieuw vergelijken</button></div></div>`, "De oude waarde wordt doorgestreept en de nieuwe veegt eronder in. Klik op de versieregel (in- en uitklappen) of op Opnieuw vergelijken om het te zien."),
    variant("Versieschuif", `<div class="im-b-w im-b-schuifr" data-im-b-versies><label for="im-b-versie">Versie bekijken</label><input id="im-b-versie" type="range" min="1" max="4" step="1" value="4" aria-valuetext="Versie 4 van 4"><div class="im-b-ticks" aria-hidden="true"><span>v1</span><span>v2</span><span>v3</span><span>v4</span></div><div class="im-b-versie" aria-live="polite"><div class="im-b-vkop"><strong data-v="kop">Versie 4 · 22-11-2026</strong><span class="badge badge-succes" data-v="status">Verzonden</span></div><span class="note" data-v="wie">Pieter · 09:30 · verzonden na bevestiging</span><span data-v="bedrag">Bedrag: €&nbsp;8.730,00</span></div></div>`, "Sleep de schuif of gebruik de pijltjestoetsen: de kaart wisselt echt van versie en schuift in de richting waarin je bladert; het veld dat in die versie veranderde, licht op."),
  ],
  wizard: [
    variant("Wizard met reizend licht", `<div class="im-b-w" data-im-b-wizard="${wizTekst}"><div class="im-b-lichtw"><ol class="im-b-stap" style="--im-b-s:.333" aria-label="Stappen btw-aangifte">${stappen(wizStappen, 1)}</ol><span class="im-b-straal im-b-straalt" style="--im-b-s:.333" aria-hidden="true"></span></div>${paneel(wizTekst, 1)}<div class="im-b-knoppen"><button type="button" class="im-b-knop" data-im-b-stap="-1">Vorige</button><button type="button" class="im-b-knop im-b-pri" data-im-b-stap="1" data-im-rimpel>Volgende</button></div></div>`, "Een lichtstreep loopt twee keer over het afgelegde deel en het paneel schuift in bij elke stap; de hoogte blijft gelijk. Probeer Volgende."),
    variant("Verticale wizard", `<div class="im-b-w" data-im-b-wizard="${wizTekst}"><ol class="im-b-vert" aria-label="Stappen btw-aangifte">${wizStappen.map((n, i) => `<li class="${i < 2 ? "im-b-klaar" : ""}"${i === 2 ? ' aria-current="step"' : ""}><span class="im-b-bol" aria-hidden="true">${i + 1}</span><span>${n}<small>${["Bedrijf en periode", "Tijdvak en rubrieken", "21 controlepunten", "Zelf bevestigen"][i]}</small></span></li>`).join("")}</ol><div class="im-b-knoppen"><button type="button" class="im-b-knop" data-im-b-stap="-1">Vorige</button><button type="button" class="im-b-knop im-b-pri" data-im-b-stap="1">Volgende</button></div></div>`, "Verticaal met omschrijving per stap; de huidige stap krijgt een zachte halo. Voor smalle schermen."),
  ],
  stapper: [
    variant("Vloeiende verbindingslijn", `<div class="im-b-w" data-im-b-wizard="a|b|c"><ol class="im-b-stap" style="--im-b-s:.5" aria-label="Import bankafschrift">${stappen(["Bestand", "Koppelen", "Klaar"], 1)}</ol><div class="im-b-knoppen"><button type="button" class="im-b-knop" data-im-b-stap="-1">Terug</button><button type="button" class="im-b-knop im-b-pri" data-im-b-stap="1">Verder</button></div></div>`, "De lijn tussen de stappen vult zich vloeiend en de actieve bol groeit licht."),
    variant("Kantelende stapkaart", `<div class="im-b-w im-b-kaartspot" data-im-tilt="5" data-im-spot><div class="im-b-lichtw"><ol class="im-b-stap" style="--im-b-s:1" aria-label="Jaarafsluiting">${stappen(["Controle", "Afsluiten", "Klaar"], 2)}</ol><span class="im-b-straal im-b-straalt" style="--im-b-s:1" aria-hidden="true"></span></div></div>`, "Een afgeronde stapper op een kaart met tilt en licht; voor een felicitatiemoment aan het eind."),
  ],
  voortgangsbalk: [
    variant("Vullen met glans", `<div class="im-b-w"><div class="im-b-balk" style="justify-content:space-between"><span>Afschrift importeren</span><strong>68%</strong></div><div class="im-b-bk" role="progressbar" aria-label="Afschrift importeren" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100" style="--im-b-w:.68"><i></i></div></div>`, "De balk vult zich met een veer en daarna loopt er een zachte glans overheen, alleen in beeld."),
    variant("Vloeibaar", `<div class="im-b-vloei" role="progressbar" aria-label="Opslag gebruikt" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100"><span>62%</span></div>`, "Een golf draait twee keer bij binnenkomst en komt dan tot rust op het niveau; geschikt als enkel blikvanger op het dashboard, niet in lijsten."),
    variant("Segmenten", `<div class="im-b-w"><p class="note" style="margin:0 0 6px">7 van 10 controlepunten gehaald</p><div class="im-b-segm" role="progressbar" aria-label="Controlepunten" aria-valuenow="7" aria-valuemin="0" aria-valuemax="10">${Array.from({ length: 10 }, (_, i) => `<i class="${i < 7 ? "im-b-aan" : ""}"></i>`).join("")}</div></div>`, "Aftelbare stappen springen een voor een aan; voor een telbare reeks zoals controlepunten."),
    variant("Onbepaald", `<div class="im-b-w"><p class="note" style="margin:0 0 6px">Verbinding met de bank maken…</p><div class="im-b-bk im-b-onb" role="progressbar" aria-label="Verbinding maken"><i></i></div></div>`, "Een lopend segment zonder waarde, voor een duur die je niet kent."),
  ],
  formuliervoet: [
    variant("Glazen voet met status", `<div class="im-b-w im-b-voet"><span class="im-b-status"><span class="im-b-stip" aria-hidden="true"></span>Niet-opgeslagen wijzigingen</span><button type="button" class="im-b-knop">Annuleren</button><button type="button" class="im-b-knop im-b-pri" data-im-rimpel>Opslaan</button></div>`, "Een smalle glaslaag die over de inhoud blijft staan; een amberkleurige stip met ring meldt open wijzigingen, met een rustige golf eromheen die twee keer loopt (een open wijziging is een toestand, geen voortgang). De tekst zegt het ook."),
    variant("Opslaan wordt bevestiging", `<div class="im-b-w im-b-voet"><button type="button" class="im-b-knop">Annuleren</button><button type="button" class="im-b-knop im-b-pri im-b-opslaan" data-im-wissel aria-pressed="false"><span class="im-b-lbl">Concept opslaan</span><span class="im-b-ok" aria-hidden="true">✓ Opgeslagen</span></button></div>`, "Het label schuift weg en een bevestiging schuift in; geen aparte toast nodig. Klik om te proberen."),
    variant("Foutschud", `<div class="im-b-w im-b-voet"><span class="im-b-fout" role="alert"></span><button type="button" class="im-b-knop im-b-pri" data-im-b-schud>Factuur opslaan</button></div>`, "Bij een blokkerende fout schudt de voet kort en verschijnt de reden; de melding staat ook als tekst."),
  ],
  dialoog: [
    variant("Schalen vanuit de knop", raam("im-b-dlg1", `<div class="im-b-dlg" @@><h4>Factuur definitief maken?</h4><p>Na bevestigen krijgt factuur 2026-0145 een vast nummer.</p><div class="im-b-knoppen"><button type="button" class="im-b-knop" data-im-b-dsluit>Annuleren</button><button type="button" class="im-b-knop im-b-pri" data-im-b-dsluit>Definitief maken</button></div></div>`, "Definitief maken", "dialog", "Factuur definitief maken"), "De dialoog groeit uit de knop die hem opende, met een vervaagde achtergrond binnen het kader. Esc of klik buiten sluit."),
    variant("Onderblad", raam("im-b-dlg2", `<div class="im-b-blad" @@><div class="im-b-greep" aria-hidden="true"></div><h4 style="margin:0 0 6px">Snel boeken</h4><p class="note">Kassa 21% · €&nbsp;48,40</p><div class="im-b-knoppen" style="justify-content:flex-end"><button type="button" class="im-b-knop" data-im-b-dsluit>Sluiten</button><button type="button" class="im-b-knop im-b-pri" data-im-b-dsluit>Als concept</button></div></div>`, "Snel boeken", "dialog", "Snel boeken"), "Schuift rustig en vloeiend van onder in (ongeveer een halve seconde), zoals op tablet en telefoon gebruikelijk. De focus blijft in het blad; Esc sluit."),
    variant("Waarschuwing", raam("im-b-dlg3", `<div class="im-b-dlg im-b-gevaar" @@><h4>Periode oktober 2026 sluiten?</h4><p>Boekingen in deze periode worden onwijzigbaar; correcties lopen daarna via een wijzigingsboeking.</p><div class="im-b-knoppen"><button type="button" class="im-b-knop" data-im-b-dsluit>Annuleren</button><button type="button" class="im-b-knop im-b-pri" data-im-b-dsluit>Periode sluiten</button></div></div>`, "Periode sluiten", "alertdialog", "Periode oktober 2026 sluiten"), "Onomkeerbare actie met rode rand en alertdialog-rol; dezelfde beweging, maar zwaarder kader."),
  ],
};
