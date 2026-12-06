// Immersieve varianten, deel C. Alle selectors beginnen met .im-c-, keyframes met im-c-.
// Alleen transform en opacity lopen eindeloos, en alleen waar zij een toestand tonen (bezig, aandacht, slepen);
// decoratieve beweging speelt een of twee keer bij binnenkomst of bij aanwijzen en focus.
import { variant } from "./runtime.mjs";

export const css = `
@property --im-c-hoek { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
@property --im-c-p { syntax: "<number>"; inherits: true; initial-value: 0; }
.im-c-knop { min-height: 44px; padding: 0 18px; border-radius: 10px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); color: var(--on-surface); font: 600 .9rem var(--font); cursor: pointer; position: relative; overflow: hidden; }
.im-c-knop:focus-visible, .im-c-focus:focus-visible { outline: 3px solid var(--secondary); outline-offset: 2px; }
.im-c-primair { background: var(--primary); color: #fff; border-color: var(--primary); }

/* Zoekkeuze */
.im-c-palet { width: 100%; max-width: 340px; border-radius: 14px; background: var(--surface-lowest); border: 1px solid var(--outline-variant); position: relative; }
.im-c-palet::before { content: ""; position: absolute; inset: -1px; border-radius: 15px; padding: 1px; background: conic-gradient(from var(--im-c-hoek), transparent 60%, var(--secondary), #7c3aed, transparent 90%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; opacity: 0; transition: opacity .3s; pointer-events: none; }
.im-c-palet:focus-within::before { opacity: 1; animation: im-c-draai 2.4s cubic-bezier(.2,.8,.2,1) 1; }
@keyframes im-c-draai { to { --im-c-hoek: 360deg; } }
.im-c-palet input { width: 100%; box-sizing: border-box; min-height: 48px; border: 0; border-bottom: 1px solid var(--outline-variant); background: transparent; padding: 0 14px; font: .95rem var(--font); color: var(--on-surface); border-radius: 14px 14px 0 0; }
.im-c-palet input:focus-visible { outline: 3px solid var(--secondary); outline-offset: -3px; }
.im-c-lijst { list-style: none; margin: 0; padding: 6px; }
.im-c-lijst li { min-height: 44px; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 10px; border-radius: 8px; font-size: .88rem; color: var(--on-surface); opacity: 0; transform: translateY(6px); animation: im-c-in .4s ease-out forwards; animation-delay: calc(var(--i, 0) * 60ms); }
.im-c-lijst li[aria-selected="true"] { background: var(--surface-container); box-shadow: inset 3px 0 0 var(--secondary); }
.im-c-lijst li[hidden] { display: none; }
.im-c-lijst kbd, .im-c-mono { font: .75rem var(--mono); color: var(--on-surface-variant); }
.im-c-lijst mark { background: #fde68a; color: inherit; border-radius: 3px; }
@keyframes im-c-in { to { opacity: 1; transform: none; } }
.im-c-chips { display: flex; flex-wrap: wrap; gap: 8px; max-width: 340px; }
.im-c-chip { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 14px 0 10px; border-radius: 22px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); font: 500 .85rem var(--font); color: var(--on-surface-variant); cursor: pointer; transition: background-color .55s cubic-bezier(.2,.8,.2,1), border-color .55s cubic-bezier(.2,.8,.2,1), color .55s cubic-bezier(.2,.8,.2,1), box-shadow .55s cubic-bezier(.2,.8,.2,1); }
.im-c-chip:hover { background: var(--surface-low); }
.im-c-chip-vink { position: relative; flex: none; width: 18px; height: 18px; border-radius: 50%; border: 1.5px solid var(--outline); transition: border-color .55s cubic-bezier(.2,.8,.2,1); }
.im-c-chip-vink::before { content: ""; position: absolute; inset: -1.5px; border-radius: 50%; background: var(--secondary); transform: scale(0); opacity: 0; transition: transform .55s cubic-bezier(.2,.8,.2,1), opacity .4s ease; }
.im-c-chip-vink::after { content: ""; position: absolute; left: 5px; top: 2.5px; width: 4px; height: 8px; border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg) scale(.4); opacity: 0; transition: transform .5s cubic-bezier(.2,.8,.2,1) .08s, opacity .35s ease .08s; }
.im-c-chip small { font: 600 .72rem var(--font); color: var(--on-surface-variant); font-variant-numeric: tabular-nums; transition: color .55s cubic-bezier(.2,.8,.2,1); }
.im-c-chip[aria-pressed="true"] { background: var(--surface-low); color: var(--primary); border-color: rgba(0,81,213,.45); box-shadow: 0 1px 3px rgba(0,40,142,.10); }
.im-c-chip[aria-pressed="true"] .im-c-chip-vink { border-color: var(--secondary); }
.im-c-chip[aria-pressed="true"] .im-c-chip-vink::before { transform: scale(1); opacity: 1; }
.im-c-chip[aria-pressed="true"] .im-c-chip-vink::after { transform: rotate(45deg) scale(1); opacity: 1; }
.im-c-chip[aria-pressed="true"] small { color: var(--secondary); }

/* Keuzekaarten */
.im-c-kaarten { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)); gap: 10px; width: 100%; border: 0; margin: 0; padding: 0; }
.im-c-kaarten legend { font: 600 .85rem var(--font); margin-bottom: 8px; color: var(--on-surface); }
.im-c-kaart { position: relative; display: block; min-width: 0; overflow-wrap: break-word; hyphens: auto; min-height: 96px; padding: 14px 40px 14px 14px; border-radius: 12px; border: 1px solid var(--outline-variant); background: var(--surface-lowest); cursor: pointer; overflow: hidden; isolation: isolate; }
.im-c-kaart::before { content: ""; position: absolute; inset: 0; z-index: -1; background: radial-gradient(160px circle at var(--mx) var(--my), rgba(0,81,213,.10), transparent 70%); opacity: 0; transition: opacity .3s ease; pointer-events: none; }
.im-c-kaart:hover::before, .im-c-kaart:focus-within::before { opacity: 1; }
.im-c-kaart input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.im-c-kaart strong { display: block; font-size: .92rem; color: var(--on-surface); }
.im-c-kaart span { font-size: .8rem; color: var(--on-surface-variant); }
.im-c-kaart:has(input:checked) { border-color: var(--secondary); box-shadow: 0 0 0 2px var(--secondary); }
.im-c-kaart:has(input:focus-visible) { outline: 3px solid var(--secondary); outline-offset: 3px; }
.im-c-kaart::after { content: "✓"; position: absolute; top: 10px; right: 10px; width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; background: var(--secondary); color: #fff; font-size: .75rem; transform: scale(0); transition: transform .3s cubic-bezier(.3,1.6,.5,1); }
.im-c-kaart:has(input:checked)::after { transform: scale(1); }
.im-c-kaart-glas:has(input:checked) { background: linear-gradient(135deg, #eff4ff, #f5f0ff); }

/* AI-knoppen */
.im-c-ai { position: relative; isolation: isolate; overflow: hidden; min-height: 48px; padding: 0 22px; border: 0; border-radius: 14px; font: 600 .9rem var(--font); color: #fff; background: linear-gradient(135deg, #1e40af, #5b21b6); cursor: pointer; }
.im-c-ai::before { content: ""; position: absolute; left: 50%; top: 50%; z-index: -1; width: max(220%, 200px); aspect-ratio: 1; background: conic-gradient(#60a5fa, #a78bfa, #f0abfc, #60a5fa); transform: translate(-50%, -50%) rotate(0deg); animation: im-c-aura 3.5s linear 1; pointer-events: none; }
.im-c-ai:hover::before, .im-c-ai:focus-visible::before, .im-c-ai[aria-busy="true"]::before { animation-iteration-count: infinite; }
@keyframes im-c-aura { to { transform: translate(-50%, -50%) rotate(360deg); } }
.im-c-ai::after { content: ""; position: absolute; inset: 2px; z-index: -1; border-radius: 12px; background: linear-gradient(135deg, #1e40af, #5b21b6); }
.im-c-ai:focus-visible { outline: 3px solid #0b1c30; outline-offset: 3px; }
.im-c-vonk { position: absolute; width: 12px; height: 12px; pointer-events: none; background: #fff; clip-path: polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%); filter: drop-shadow(0 0 2px rgba(255,255,255,.95)) drop-shadow(0 0 5px rgba(196,181,253,.85)); opacity: .5; animation: im-c-vonk 2s ease-in-out 2; }
.im-c-ai:hover .im-c-vonk, .im-c-ai:focus-visible .im-c-vonk { animation-iteration-count: infinite; }
.im-c-vonk:nth-of-type(1) { top: 2px; left: 7%; } .im-c-vonk:nth-of-type(2) { bottom: 3px; left: 66%; width: 10px; height: 10px; animation-delay: .33s; } .im-c-vonk:nth-of-type(3) { top: 5px; right: 6%; animation-delay: .66s; } .im-c-vonk:nth-of-type(4) { bottom: 4px; left: 17%; width: 7px; height: 7px; animation-delay: 1s; } .im-c-vonk:nth-of-type(5) { top: 3px; left: 45%; width: 6px; height: 6px; animation-delay: 1.3s; }
@keyframes im-c-vonk { 0%,100% { opacity: .5; transform: scale(.6) rotate(0); } 50% { opacity: 1; transform: scale(1.3) rotate(90deg); } }
.im-c-voorstel { max-width: 320px; padding: 14px; border-radius: 12px; border: 1px dashed #7c3aed; background: #faf5ff; font-size: .85rem; color: var(--on-surface); }
.im-c-voorstel p { margin: 0 0 10px; }
.im-c-label { display: inline-block; font: 700 .85rem var(--font); color: #5b21b6; margin-bottom: 6px; }
.im-c-rij { display: flex; gap: 8px; flex-wrap: wrap; }
.im-c-denk { display: inline-flex; gap: 4px; margin-left: 8px; }
.im-c-denk i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; animation: im-c-stip 1.2s ease-in-out infinite; }
.im-c-denk i:nth-child(2) { animation-delay: .15s; } .im-c-denk i:nth-child(3) { animation-delay: .3s; }
@keyframes im-c-stip { 0%,100% { opacity: .3; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-3px); } }

/* Tipprompt, bannerkaart */
.im-c-tip { position: relative; max-width: 300px; padding: 14px 14px 14px 46px; border-radius: 12px; background: var(--info-vlak); border: 1px solid var(--info-rand); color: var(--on-surface); font-size: .86rem; animation: im-c-zweef 2.5s ease-in-out 2; }
.im-c-tip:hover, .im-c-tip:focus-within { animation-iteration-count: infinite; }
.im-c-tip::before { content: "💡"; position: absolute; left: 14px; top: 12px; font-size: 1.1rem; text-shadow: 0 0 6px rgba(250,204,21,.55); animation: im-c-gloei 1.25s ease-in-out 2; }
@keyframes im-c-zweef { 50% { transform: translateY(-3px); } }
@keyframes im-c-gloei { 50% { transform: scale(1.12); } }
.im-c-tip-pijl::after { content: ""; position: absolute; bottom: -7px; left: 30px; width: 12px; height: 12px; background: var(--info-vlak); border-right: 1px solid var(--info-rand); border-bottom: 1px solid var(--info-rand); transform: rotate(45deg); }
.im-c-typvak { display: grid; min-width: 0; overflow-wrap: anywhere; }
.im-c-typvak > span { grid-area: 1 / 1; min-width: 0; }
.im-c-typ-spook { visibility: hidden; }
.im-c-typ.im-c-typt::after { content: ""; display: inline-block; width: 2px; height: 1em; margin-left: 2px; vertical-align: -2px; background: var(--secondary); animation: im-c-cursor 1s steps(1) infinite; }
@keyframes im-c-cursor { 50% { opacity: 0; } }
.im-c-banner { position: relative; overflow: hidden; width: 100%; max-width: 360px; padding: 18px; border-radius: 14px; color: #fff; background: linear-gradient(120deg, #00288e, #1e40af 50%, #4c1d95); }
.im-c-banner h4 { margin: 0 0 6px; font-size: 1rem; } .im-c-banner p { margin: 0 0 12px; font-size: .84rem; opacity: .92; }
.im-c-banner::after { content: ""; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 35%, rgba(255,255,255,.18) 50%, transparent 65%); transform: translateX(-100%); animation: im-c-glans 2.4s ease-in-out 2; pointer-events: none; }
@keyframes im-c-glans { 60%,100% { transform: translateX(100%); } }
.im-c-banner .im-c-knop { background: #fff; color: var(--primary); border: 0; }
.im-c-banner-licht { isolation: isolate; background: var(--surface-lowest); color: var(--on-surface); border: 1px solid var(--outline-variant); }
.im-c-banner-licht::after { z-index: -1; background: radial-gradient(240px circle at var(--mx) var(--my), #e3edfd, transparent 70%); transform: none; animation: none; opacity: 0; transition: opacity .3s ease; }
.im-c-banner-licht:hover::after, .im-c-banner-licht:focus-within::after { opacity: 1; }
.im-c-banner-licht .im-c-knop { background: var(--primary); color: #fff; }

/* Hulp, hulpknop */
.im-c-hulp { max-width: 320px; border: 1px solid var(--outline-variant); border-radius: 12px; background: var(--surface-lowest); }
.im-c-hulp summary { min-height: 44px; display: grid; grid-template-columns: minmax(0, 1fr) 24px; align-items: center; column-gap: 12px; padding: 10px 12px 10px 14px; cursor: pointer; font: 600 .88rem/1.35 var(--font); color: var(--on-surface); list-style: none; overflow-wrap: anywhere; }
.im-c-hulp summary::-webkit-details-marker { display: none; }
.im-c-hulp summary::after { content: ""; width: 24px; height: 24px; border-radius: 50%; background: linear-gradient(currentColor, currentColor) center / 11px 2px no-repeat, linear-gradient(currentColor, currentColor) center / 2px 11px no-repeat, var(--surface-low); color: var(--primary); transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.im-c-hulp[open] summary::after { transform: rotate(45deg); }
.im-c-hulp summary:focus-visible { outline: 3px solid var(--secondary); outline-offset: -3px; border-radius: 12px; }
.im-c-hulp div { padding: 0 14px 14px; font-size: .84rem; color: var(--on-surface-variant); animation: im-c-in .35s ease-out; }
.im-c-hulpknop { position: relative; width: 48px; height: 48px; border-radius: 50%; border: 0; background: var(--primary); color: #fff; font: 700 1.1rem var(--font); cursor: pointer; }
.im-c-hulpknop:focus-visible { outline: 3px solid var(--secondary); outline-offset: 4px; }
.im-c-baan { position: absolute; inset: -7px; border-radius: 50%; border: 1px dashed rgba(0,81,213,.45); animation: im-c-draai2 4.8s linear 1; pointer-events: none; }
.im-c-hulpknop:hover .im-c-baan, .im-c-hulpknop:focus-visible .im-c-baan { animation-iteration-count: infinite; }
.im-c-baan::before { content: ""; position: absolute; top: -4px; left: 50%; width: 7px; height: 7px; margin-left: -3.5px; border-radius: 50%; background: #7c3aed; }
@keyframes im-c-draai2 { to { transform: rotate(360deg); } }
.im-c-puls::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: var(--secondary); animation: im-c-puls 2.2s ease-out 2; z-index: -1; }
.im-c-puls:hover::before, .im-c-puls:focus-visible::before { animation-iteration-count: infinite; }
.im-c-puls::after { content: ""; position: absolute; top: 1px; right: 1px; width: 12px; height: 12px; border-radius: 50%; background: #7c3aed; box-shadow: 0 0 0 2px var(--surface-lowest); pointer-events: none; }
@keyframes im-c-puls { from { transform: scale(1); opacity: .45; } to { transform: scale(1.8); opacity: 0; } }
.im-c-zwevend { isolation: isolate; }

/* Rapportcontainer, watermerk, brief */
.im-c-vel { position: relative; width: 100%; max-width: 300px; padding: 20px; background: #fff; border-radius: 4px; color: var(--on-surface); box-shadow: 0 1px 2px rgba(11,28,48,.12), 0 6px 16px rgba(11,28,48,.08); transition: transform .35s cubic-bezier(.2,.8,.2,1); font-size: .8rem; }
.im-c-vel:hover, .im-c-vel:focus-within { transform: translateY(-4px) rotate(-.4deg); }
.im-c-vel h4 { margin: 0 0 2px; font-size: .95rem; } .im-c-vel .im-c-mono { display: block; margin-bottom: 10px; }
.im-c-vel table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.im-c-vel td { padding: 4px 0; border-bottom: 1px solid #eef1f6; } .im-c-vel td:last-child { text-align: right; white-space: nowrap; padding-left: 8px; }
.im-c-vel tr:last-child td { font-weight: 700; border-bottom: 0; border-top: 2px solid var(--on-surface); }
.im-c-stapel { position: relative; }
.im-c-stapel::before, .im-c-stapel::after { content: ""; position: absolute; inset: 0; background: #fff; border-radius: 4px; box-shadow: 0 1px 3px rgba(11,28,48,.12); z-index: -1; transition: transform .35s; }
.im-c-stapel::before { transform: rotate(2deg) translate(4px, 3px); } .im-c-stapel::after { transform: rotate(-2.5deg) translate(-3px, 5px); }
.im-c-stapel:hover::before { transform: rotate(5deg) translate(10px, 4px); } .im-c-stapel:hover::after { transform: rotate(-5deg) translate(-10px, 6px); }
.im-c-hoek::before { content: ""; position: absolute; top: 0; right: 0; width: 0; height: 0; border-style: solid; border-width: 0 18px 18px 0; border-color: transparent var(--surface-container) transparent transparent; transition: transform .3s; transform-origin: top right; }
.im-c-hoek:hover::before { transform: scale(1.6); }
.im-c-merk { position: relative; overflow: hidden; }
.im-c-merk::after { content: attr(data-merk); position: absolute; top: 50%; left: 50%; font: 800 2.2rem var(--font); letter-spacing: .1em; color: rgba(186,26,26,.14); transform: translate(-50%,-50%) rotate(-24deg); pointer-events: none; white-space: nowrap; }
.im-c-stempel::after { color: rgba(4,120,87,0); border: 3px solid rgba(4,120,87,.5); padding: 2px 10px; border-radius: 6px; font-size: 1.4rem; -webkit-text-stroke: 1px rgba(4,120,87,.6); animation: im-c-stempel .6s cubic-bezier(.3,1.5,.5,1) .3s both; }
@keyframes im-c-stempel { from { transform: translate(-50%,-50%) rotate(-24deg) scale(2.2); opacity: 0; } to { transform: translate(-50%,-50%) rotate(-24deg) scale(1); opacity: 1; } }
.im-c-golf::after { color: transparent; background: linear-gradient(90deg, rgba(0,40,142,.08), rgba(124,58,237,.2), rgba(0,40,142,.08)); -webkit-background-clip: text; background-clip: text; animation: im-c-golf 2.4s ease-in-out 2; }
@keyframes im-c-golf { 50% { transform: translate(-50%, calc(-50% - 3px)) rotate(-24deg); } }
.im-c-brief { perspective: 900px; width: 100%; max-width: 300px; }
.im-c-brief .im-c-vel { min-height: 170px; }
.im-c-brief .im-c-vel:hover, .im-c-brief .im-c-vel:focus-within { transform: none; }
.im-c-afz { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 10px; margin-bottom: 14px; font-size: .74rem; color: var(--on-surface-variant); }
.im-c-regel { margin: 0 0 6px; opacity: 0; transform: translateY(6px); transition: opacity .45s ease, transform .45s cubic-bezier(.2,.8,.2,1); transition-delay: calc(.25s + var(--i, 0) * 110ms); }
.im-c-brief.im-c-open .im-c-regel { opacity: 1; transform: none; }
.im-c-flap { position: absolute; left: 0; right: 0; top: 42px; bottom: 0; z-index: 1; display: grid; place-content: center; justify-items: center; gap: 8px; padding: 12px; border: 0; border-top: 1px dashed #b9c6e4; border-radius: 0 0 4px 4px; background: linear-gradient(180deg, #f3f6fd, #e8eefb); color: var(--primary); font: 600 .84rem var(--font); text-align: center; cursor: pointer; transform-origin: top center; transform: perspective(700px) rotateX(0deg); transition: transform .6s cubic-bezier(.2,.8,.2,1), opacity .45s ease, visibility 0s linear .6s; }
.im-c-flap:hover { background: linear-gradient(180deg, #eef3ff, #e1e9fb); }
.im-c-flap:focus-visible { outline: 3px solid var(--secondary); outline-offset: -3px; }
.im-c-flap-icoon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,40,142,.18); font-size: 1.1rem; transition: transform .4s cubic-bezier(.2,.8,.2,1); }
.im-c-flap:hover .im-c-flap-icoon, .im-c-flap:focus-visible .im-c-flap-icoon { transform: translateY(-3px); }
.im-c-flap small { font-weight: 500; color: var(--on-surface-variant); }
.im-c-brief.im-c-open .im-c-flap { transform: perspective(700px) rotateX(-88deg); opacity: 0; visibility: hidden; }
.im-c-brief-sluit { display: none; margin-top: 8px; }
.im-c-brief.im-c-open .im-c-brief-sluit { display: inline-flex; }
.im-c-envelopvak { display: grid; justify-items: center; gap: 10px; width: 100%; max-width: 260px; }
.im-c-envelop { position: relative; width: 220px; max-width: 100%; height: 176px; }
.im-c-envelop .im-c-vel { position: absolute; left: 12px; right: 12px; bottom: 10px; width: auto; max-width: none; padding: 12px; transform: translateY(0); transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.im-c-envelop::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 66px; background: linear-gradient(160deg, #dbe4f5, #c7d4ee); border-radius: 0 0 8px 8px; box-shadow: inset 0 1px 0 #fff; }
.im-c-envelop::before { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 66px; z-index: 1; background: linear-gradient(to top right, transparent 49.5%, rgba(0,40,142,.10) 50%, transparent 50.5%), linear-gradient(to top left, transparent 49.5%, rgba(0,40,142,.10) 50%, transparent 50.5%); pointer-events: none; }
.im-c-envelopvak:has(.im-c-envelopknop:hover) .im-c-vel { transform: translateY(-8px); }
.im-c-envelopvak.im-c-open .im-c-vel { transform: translateY(-62px); }
.im-c-envelopknop .im-c-pijlop { display: inline-block; transition: transform .45s cubic-bezier(.2,.8,.2,1); }
.im-c-envelopknop:hover .im-c-pijlop, .im-c-envelopknop:focus-visible .im-c-pijlop { transform: translateY(-3px); }
.im-c-envelopvak.im-c-open .im-c-pijlop { transform: rotate(180deg); }

/* Grafiek */
.im-c-staaf { width: 100%; max-width: 320px; }
.im-c-staaf svg { width: 100%; height: auto; display: block; overflow: visible; }
.im-c-balk { transform-box: fill-box; transform-origin: bottom; transform: scaleY(0); animation: im-c-groei .9s cubic-bezier(.2,.8,.2,1) forwards; animation-delay: calc(var(--i) * 90ms); transition: opacity .2s; }
@keyframes im-c-groei { to { transform: scaleY(1); } }
.im-c-staaf svg:hover .im-c-balk { opacity: .45; } .im-c-staaf svg .im-c-balk:hover { opacity: 1; }
.im-c-assen { position: relative; height: 18px; margin-top: 2px; font: 12px/18px var(--font); color: var(--on-surface-variant); }
.im-c-assen span { position: absolute; top: 0; transform: translateX(-50%); white-space: nowrap; }
.im-c-lijn { stroke-dasharray: 400; stroke-dashoffset: 400; animation: im-c-teken 1.6s ease-out forwards; }
@keyframes im-c-teken { to { stroke-dashoffset: 0; } }
.im-c-vlak { opacity: 0; animation: im-c-fade .8s ease-out 1.2s forwards; }
@keyframes im-c-fade { to { opacity: 1; } }
.im-c-kruis { position: relative; }
.im-c-kruis::after { content: ""; position: absolute; top: 0; bottom: 20px; left: var(--mx); width: 1px; background: var(--secondary); opacity: 0; transition: opacity .2s; pointer-events: none; }
.im-c-kruis:hover::after { opacity: .6; }
.im-c-donut { position: relative; width: 140px; height: 140px; }
.im-c-donut svg { transform: rotate(-90deg); }
.im-c-boog { stroke-dasharray: var(--d) 300; stroke-dashoffset: var(--d); animation: im-c-zwaai 1.2s cubic-bezier(.2,.8,.2,1) forwards; animation-delay: calc(var(--i) * 250ms); }
@keyframes im-c-zwaai { to { stroke-dashoffset: 0; } }
.im-c-donut-midden { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; font-size: .72rem; color: var(--on-surface-variant); }
.im-c-donut-midden strong { font-size: .95rem; color: var(--on-surface); font-variant-numeric: tabular-nums; }
.im-c-legenda { list-style: none; margin: 0; padding: 0; font-size: .78rem; color: var(--on-surface); }
.im-c-legenda li { display: flex; align-items: center; gap: 6px; margin: 4px 0; } .im-c-legenda i { width: 10px; height: 10px; border-radius: 2px; }
.im-c-kpi { text-align: left; } .im-c-kpi strong { display: block; font: 700 1.4rem var(--font); color: var(--on-surface); font-variant-numeric: tabular-nums; } .im-c-kpi span { font-size: .78rem; color: var(--succes-tekst); }

/* Kleurkiezer */
.im-c-kleur { width: 100%; max-width: 300px; }
.im-c-voorbeeld { height: 70px; border-radius: 12px; margin-bottom: 10px; background: linear-gradient(135deg, var(--k, #1e40af), color-mix(in srgb, var(--k, #1e40af) 40%, #fff)); display: flex; align-items: flex-end; padding: 10px; font: 600 .82rem var(--font); transition: filter .3s; }
.im-c-voorbeeld-label { background: var(--k); color: var(--k-tekst); padding: 3px 10px; border-radius: 999px; }
.im-c-stalen { display: flex; gap: 8px; flex-wrap: wrap; border: 0; padding: 0; margin: 0; }
.im-c-stalen legend { font-size: .8rem; margin-bottom: 6px; color: var(--on-surface); }
.im-c-staal { position: relative; width: 44px; height: 44px; cursor: pointer; }
.im-c-staal input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.im-c-staal span { position: absolute; inset: 4px; border-radius: 50%; background: var(--s); transition: transform .25s cubic-bezier(.3,1.6,.5,1); pointer-events: none; }
.im-c-staal input:checked + span { transform: scale(1.15); box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--s); }
.im-c-staal input:focus-visible + span { outline: 3px solid var(--on-surface); outline-offset: 4px; }
.im-c-kleur:has(input[value="blauw"]:checked) { --k: #1e40af; } .im-c-kleur:has(input[value="groen"]:checked) { --k: #047857; }
.im-c-kleur:has(input[value="paars"]:checked) { --k: #6d28d9; } .im-c-kleur:has(input[value="rood"]:checked) { --k: #b91c1c; } .im-c-kleur:has(input[value="grijs"]:checked) { --k: #374151; }
.im-c-kleur input[type="color"] { width: 44px; height: 44px; border: 1px solid var(--outline-variant); border-radius: 10px; padding: 2px; background: #fff; cursor: pointer; }
.im-c-wiel { width: 120px; height: 120px; border-radius: 50%; background: conic-gradient(red, #ff0, lime, cyan, blue, #f0f, red); -webkit-mask: radial-gradient(circle, transparent 34px, #000 35px); mask: radial-gradient(circle, transparent 34px, #000 35px); animation: im-c-draai2 4.8s cubic-bezier(.2,.8,.2,1) 1; }

/* Sleepzones */
.im-c-zone { position: relative; width: 100%; max-width: 320px; min-height: 120px; display: grid; place-items: center; text-align: center; padding: 16px; box-sizing: border-box; border-radius: 14px; border: 2px dashed var(--outline); background: var(--surface-low); color: var(--on-surface); font-size: .86rem; transition: transform .25s, border-color .25s, background .25s; }
.im-c-zone:focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
.im-c-zone.im-c-over, .im-c-zone:hover { border-color: var(--secondary); background: var(--info-vlak); transform: scale(1.02); }
.im-c-zone-puls::before { content: ""; position: absolute; inset: -2px; border-radius: 16px; border: 2px solid var(--secondary); animation: im-c-adem 2.4s ease-out 2; pointer-events: none; }
.im-c-zone-puls:hover::before, .im-c-zone-puls:focus-visible::before, .im-c-zone-puls.im-c-over::before { animation-iteration-count: infinite; }
@keyframes im-c-adem { from { transform: scale(1); opacity: .5; } to { transform: scale(1.06); opacity: 0; } }
.im-c-pijl { display: block; font-size: 1.4rem; margin-bottom: 4px; animation: im-c-zweef 2s ease-in-out 2; color: var(--secondary); }
.im-c-zone:hover .im-c-pijl, .im-c-zone:focus-visible .im-c-pijl, .im-c-zone.im-c-over .im-c-pijl { animation-iteration-count: infinite; }
.im-c-zone-spot { isolation: isolate; }
.im-c-gekozen { display: block; margin-top: 6px; color: var(--on-surface-variant); }
.im-c-gekozen:empty { display: none; }
.im-c-zone-spot::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 12px; background: radial-gradient(180px circle at var(--mx) var(--my), rgba(0,81,213,.12), transparent 70%); opacity: 0; transition: opacity .3s ease; pointer-events: none; }
.im-c-zone-spot:hover::after, .im-c-zone-spot:focus-visible::after, .im-c-zone-spot.im-c-over::after { opacity: 1; }
.im-c-voortgang { width: 100%; height: 6px; border-radius: 3px; background: var(--surface-container); overflow: hidden; margin-top: 10px; }
.im-c-voortgang i { display: block; height: 100%; background: linear-gradient(90deg, var(--secondary), #7c3aed); transform-origin: left; animation: im-c-laad 2.4s ease-out forwards; }
@keyframes im-c-laad { from { transform: scaleX(0); } to { transform: scaleX(.72); } }
.im-c-zone-ok { border-style: solid; border-color: var(--succes-rand); background: var(--succes-vlak); }
.im-c-vink { width: 40px; height: 40px; } .im-c-vink path { stroke-dasharray: 40; stroke-dashoffset: 40; animation: im-c-teken .6s ease-out .2s forwards; }
@media (prefers-reduced-motion: reduce) {
  .im-c-lijst li, .im-c-vlak, .im-c-stempel::after { opacity: 1; transform: none; }
  .im-c-stempel::after { transform: translate(-50%,-50%) rotate(-24deg); }
  .im-c-balk { transform: none; } .im-c-lijn, .im-c-boog, .im-c-vink path { stroke-dashoffset: 0; }
  .im-c-voortgang i { transform: scaleX(.72); }
}
`;

export const js = `
(() => {
  // Zoekkeuze: pijltoetsen en klik kiezen een optie; het veld houdt de focus (aria-activedescendant).
  function kiesOptie(veld, li) {
    veld.closest(".im-c-palet").querySelectorAll("[role=option]").forEach((o) => o.setAttribute("aria-selected", String(o === li)));
    if (li) veld.setAttribute("aria-activedescendant", li.id); else veld.removeAttribute("aria-activedescendant");
  }
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (t.matches && t.matches(".im-c-zone[data-im-c-kies]") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); const f = t.querySelector("input[type=file]"); if (f) f.click(); return; }
    if (!(t.matches && t.matches(".im-c-palet input[role=combobox]")) || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
    const opties = [...t.closest(".im-c-palet").querySelectorAll("[role=option]")].filter((li) => !li.hidden);
    if (!opties.length) return;
    e.preventDefault();
    const nu = opties.findIndex((li) => li.getAttribute("aria-selected") === "true");
    const n = e.key === "ArrowDown" ? (nu + 1) % opties.length : nu <= 0 ? opties.length - 1 : nu - 1;
    kiesOptie(t, opties[n]);
  });
  document.addEventListener("click", (e) => {
    const optie = e.target.closest && e.target.closest(".im-c-palet [role=option]");
    if (optie) { const veld = optie.closest(".im-c-palet").querySelector("input[role=combobox]"); if (veld) { kiesOptie(veld, optie); veld.focus({ preventScroll: true }); } }
    const zone = e.target.closest && e.target.closest(".im-c-zone[data-im-c-kies]");
    if (zone && e.target.type !== "file") { const f = zone.querySelector("input[type=file]"); if (f) f.click(); }
    const chip = e.target.closest && e.target.closest(".im-c-chip");
    if (chip) chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
    const flap = e.target.closest && e.target.closest("[data-im-c-brief]");
    if (flap) { flap.closest(".im-c-brief").classList.add("im-c-open"); flap.setAttribute("aria-expanded", "true"); const d = flap.closest(".im-c-brief").querySelector("[data-im-c-brief-dicht]"); if (d) setTimeout(() => d.focus({ preventScroll: true }), 50); }
    const dicht = e.target.closest && e.target.closest("[data-im-c-brief-dicht]");
    if (dicht) { const b = dicht.closest(".im-c-brief"); b.classList.remove("im-c-open"); const f = b.querySelector("[data-im-c-brief]"); f.setAttribute("aria-expanded", "false"); f.focus({ preventScroll: true }); }
    const env = e.target.closest && e.target.closest("[data-im-c-envelop]");
    if (env) { const open = env.getAttribute("aria-expanded") !== "true"; env.setAttribute("aria-expanded", String(open)); env.closest(".im-c-envelopvak").classList.toggle("im-c-open", open); env.querySelector(".im-c-envelop-tekst").textContent = open ? "Terug in de envelop" : "Brief uit de envelop halen"; }
  });
  // Typende tip: typt letter voor letter in een vak dat de hoogte al vasthoudt (geen tekst buiten de kaart).
  const rustigC = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function typ(el) {
    const zin = el.dataset.imCTypZin || (el.dataset.imCTypZin = el.textContent);
    if (rustigC) { el.textContent = zin; return; }
    const beurt = (el._imBeurt = (el._imBeurt || 0) + 1);
    let n = 0; el.textContent = ""; el.classList.add("im-c-typt");
    const stap = () => { if (el._imBeurt !== beurt) return; n++; el.textContent = zin.slice(0, n);
      if (n < zin.length) setTimeout(stap, 38); else setTimeout(() => { if (el._imBeurt === beurt) el.classList.remove("im-c-typt"); }, 1400); };
    setTimeout(stap, 250);
  }
  const typIo = new IntersectionObserver((items) => { for (const it of items) if (it.isIntersecting) { typIo.unobserve(it.target); typ(it.target); } }, { threshold: 0.5 });
  document.querySelectorAll("[data-im-c-typ]").forEach((el) => { el.setAttribute("aria-hidden", "true"); el.closest(".im-c-tip").setAttribute("aria-label", el.textContent); typIo.observe(el); });
  document.addEventListener("im-herspeel", (e) => {
    e.target.querySelectorAll("[data-im-c-typ]").forEach(typ);
    e.target.querySelectorAll(".im-c-brief.im-c-open").forEach((b) => { b.classList.remove("im-c-open"); b.querySelector("[data-im-c-brief]").setAttribute("aria-expanded", "false"); });
    e.target.querySelectorAll(".im-c-gekozen").forEach((m) => { m.textContent = ""; const f = m.closest(".im-c-zone").querySelector("input[type=file]"); if (f) f.value = ""; });
    e.target.querySelectorAll(".im-c-envelopvak.im-c-open").forEach((v) => { v.classList.remove("im-c-open"); const k = v.querySelector("[data-im-c-envelop]"); k.setAttribute("aria-expanded", "false"); k.querySelector(".im-c-envelop-tekst").textContent = "Brief uit de envelop halen"; });
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.matches && t.matches(".im-c-kleur input[type=color]")) {
      const k = t.closest(".im-c-kleur"); k.style.setProperty("--k", t.value);
      // WCAG 2.x: kies de tekstkleur (wit of zwart) met het hoogste contrast op de gekozen kleur; met dit paar haalt elke kleur minstens 4,58:1.
      const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
      if (/^#[0-9a-f]{6}$/i.test(t.value)) { const l = lum(t.value); k.style.setProperty("--k-tekst", 1.05 / (l + 0.05) >= (l + 0.05) / 0.05 ? "#fff" : "#000"); }
      const o = k.querySelector("output"); if (o) o.textContent = t.value.toUpperCase();
    }
    if (t.matches && t.matches(".im-c-palet input")) {
      const q = t.value.trim().toLowerCase();
      t.closest(".im-c-palet").querySelectorAll("li").forEach((li) => { li.hidden = Boolean(q) && !li.textContent.toLowerCase().includes(q); });
      const gekozen = t.closest(".im-c-palet").querySelector("[role=option][aria-selected=true]");
      if (gekozen && gekozen.hidden) kiesOptie(t, null);
    }
  });
  document.addEventListener("change", (e) => {
    const f = e.target; const zone = f.matches && f.matches(".im-c-zone input[type=file]") && f.closest(".im-c-zone"); if (!zone) return;
    let m = zone.querySelector(".im-c-gekozen");
    if (!m) { m = document.createElement("small"); m.className = "im-c-gekozen"; m.setAttribute("role", "status"); zone.firstElementChild.append(m); }
    const n = f.files ? f.files.length : 0;
    m.textContent = n ? (n === 1 ? "1 bestand gekozen" : n + " bestanden gekozen") + " (voorbeeld: er wordt niets geüpload)" : "";
  });
  for (const ev of ["dragenter", "dragover"]) document.addEventListener(ev, (e) => {
    const z = e.target.closest && e.target.closest(".im-c-zone"); if (z) { e.preventDefault(); z.classList.add("im-c-over"); }
  });
  for (const ev of ["dragleave", "drop"]) document.addEventListener(ev, (e) => {
    const z = e.target.closest && e.target.closest(".im-c-zone"); if (z) { e.preventDefault(); z.classList.remove("im-c-over"); }
  });
})();
`;

const kaart = (naam, id, titel, tekst, extra = "", checked = false) =>
  `<label class="im-c-kaart ${extra}" data-im-tilt="5" data-im-spot><input type="radio" name="${naam}" id="${id}"${checked ? " checked" : ""}><strong>${titel}</strong><span>${tekst}</span></label>`;

const vel = (extra = "", attr = "") =>
  `<article class="im-c-vel ${extra}" ${attr} tabindex="0" aria-label="Winst-en-verliesrekening 2026, Bakkerij De Korenaar (fictief)"><h4>Winst-en-verliesrekening</h4><span class="im-c-mono">Bakkerij De Korenaar · 2026</span><table><tr><td>Omzet</td><td>€ 184.250,00</td></tr><tr><td>Kostprijs</td><td>€ 72.310,40</td></tr><tr><td>Bedrijfskosten</td><td>€ 61.004,15</td></tr><tr><td>Resultaat</td><td>€ 50.935,45</td></tr></table></article>`;

const balken = [42, 58, 51, 74, 66, 88];
// Maandlabels als HTML onder de SVG: zo blijft de tekst 12 px, hoe breed de SVG ook wordt weergegeven.
const assen = (x) => `<div class="im-c-assen" aria-hidden="true">${maanden.map((m, i) => `<span style="left:${((x(i) / 300) * 100).toFixed(2)}%">${m}</span>`).join("")}</div>`;
const maanden = ["jan", "feb", "mrt", "apr", "mei", "jun"];
const staafSvg = (kleur) => `<svg viewBox="0 0 300 124" role="img" aria-label="Omzet per maand 2026 (fictief): ${balken.map((b, i) => `${maanden[i]} € ${b}.000`).join(", ")}">${balken
  .map((b, i) => `<rect class="im-c-balk" style="--i:${i}" x="${12 + i * 48}" y="${120 - b}" width="30" height="${b}" rx="4" fill="${kleur}"><title>${maanden[i]}: € ${b}.000,00</title></rect>`)
  .join("")}</svg>${assen((i) => 27 + i * 48)}`;
const punten = balken.map((b, i) => `${20 + i * 52},${120 - b}`).join(" ");

export const varianten = {
  zoekkeuze: [
    variant("Opdrachtpalet met gloed", `<div class="im-c-palet"><input id="im-c-zoek1" type="search" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="im-c-lijst1" aria-activedescendant="im-c-z1-0" aria-label="Zoek relatie of rekening" placeholder="Zoek relatie of rekening…"><ul class="im-c-lijst" id="im-c-lijst1" role="listbox" aria-label="Resultaten"><li id="im-c-z1-0" role="option" aria-selected="true" style="--i:0"><span><mark>Bak</mark>kerij De Korenaar</span><kbd>Enter</kbd></li><li id="im-c-z1-1" role="option" aria-selected="false" style="--i:1"><span>7600 <mark>Bank</mark>- en betaalkosten</span><span class="im-c-mono">rekening</span></li><li id="im-c-z1-2" role="option" aria-selected="false" style="--i:2"><span><mark>Bak</mark>ker &amp; Zn. BV</span><span class="im-c-mono">relatie</span></li></ul></div>`, "Bij focus draait een dunne conische rand om het veld; resultaten schuiven gestaffeld in. Voor de globale zoekfunctie (Ctrl+K)."),
    variant("Snelfilter-chips", `<div class="im-c-chips" role="group" aria-label="Filter op type"><button type="button" class="im-c-chip im-c-focus" aria-pressed="true"><span class="im-c-chip-vink" aria-hidden="true"></span>Relaties<small>12</small></button><button type="button" class="im-c-chip im-c-focus" aria-pressed="false"><span class="im-c-chip-vink" aria-hidden="true"></span>Rekeningen<small>48</small></button><button type="button" class="im-c-chip im-c-focus" aria-pressed="false"><span class="im-c-chip-vink" aria-hidden="true"></span>Facturen<small>7</small></button><button type="button" class="im-c-chip im-c-focus" aria-pressed="false"><span class="im-c-chip-vink" aria-hidden="true"></span>Boekingen<small>230</small></button></div>`, "Een rondje vult zich rustig en het vinkje verschijnt; achtergrond en rand vloeien in ruim een halve seconde over, zonder sprong in maat. Het getal toont hoeveel resultaten bij elk type horen. Voor het verfijnen van zoekresultaten zonder extra dialoog."),
    variant("Live filteren", `<div class="im-c-palet"><input id="im-c-zoek2" type="search" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="im-c-lijst2" aria-label="Filter btw-code" placeholder="Typ om te filteren, bijv. hoog"><ul class="im-c-lijst" id="im-c-lijst2" role="listbox" aria-label="Btw-codes"><li id="im-c-z2-0" role="option" aria-selected="false" style="--i:0">Btw hoog 21%<span class="im-c-mono">V21</span></li><li id="im-c-z2-1" role="option" aria-selected="false" style="--i:1">Btw laag 9%<span class="im-c-mono">V9</span></li><li id="im-c-z2-2" role="option" aria-selected="false" style="--i:2">Verlegd<span class="im-c-mono">VL</span></li></ul></div>`, "Typen filtert de lijst direct; pijl omlaag en omhoog kiezen een code uit wat overblijft. Voor korte keuzelijsten waarin de gebruiker de naam al kent."),
  ],
  keuzekaarten: [
    variant("Kantelende kaarten met spotlicht", `<fieldset class="im-c-kaarten"><legend>Btw-tijdvak</legend>${kaart("im-c-tv", "im-c-tv1", "Per kwartaal", "Meest gekozen", "", true)}${kaart("im-c-tv", "im-c-tv2", "Per maand", "Bij teruggave")}</fieldset>`, "Kaart kantelt subtiel mee met de muis en alleen bij aanwijzen of focus volgt een zachte lichtvlek de cursor; het vinkje veert in en heeft een eigen plek naast de titel. Voor een belangrijke instelling tijdens de inrichting."),
    variant("Glazen selectie", `<fieldset class="im-c-kaarten"><legend>Rechtsvorm</legend>${kaart("im-c-rv", "im-c-rv1", "Eenmanszaak", "IB-ondernemer", "im-c-kaart-glas")}${kaart("im-c-rv", "im-c-rv2", "BV", "Vennootschapsbelasting", "im-c-kaart-glas", true)}${kaart("im-c-rv", "im-c-rv3", "VOF", "Meerdere vennoten", "im-c-kaart-glas")}${kaart("im-c-rv", "im-c-rv4", "Stichting", "Zonder winstoogmerk", "im-c-kaart-glas")}</fieldset>`, "Gekozen kaart krijgt een zachte verloopkleur; op een smalle plek staan de kaarten onder elkaar, zodat woorden heel blijven. Voor onboarding met vier of meer opties."),
  ],
  "ai-knoppen": [
    variant("Aura met vonken", `<button type="button" class="im-c-ai">Stel boeking voor<span class="im-c-vonk" aria-hidden="true"></span><span class="im-c-vonk" aria-hidden="true"></span><span class="im-c-vonk" aria-hidden="true"></span><span class="im-c-vonk" aria-hidden="true"></span><span class="im-c-vonk" aria-hidden="true"></span></button>`, "Een conische aura draait één keer rond en vijf vonken (drie grote, twee kleine) flonkeren na elkaar twee keer bij binnenkomst; bij aanwijzen of focus blijven ze bewegen (de aura draait met transform, zonder verloop dat elk beeld opnieuw geschilderd wordt); de vonken zijn wit met een witte kern en een lichtpaarse gloed en groeien bij het flonkeren iets verder uit, zodat ze ook op het donkere vlak goed zichtbaar zijn. De tekst zegt voorstellen, niet boeken: AI boekt nooit zelf."),
    variant("Bezig met denken", `<button type="button" class="im-c-ai" aria-busy="true" disabled>AI analyseert bon<span class="im-c-denk" aria-hidden="true"><i></i><i></i><i></i></span></button>`, "Drie stippen deinen tijdens het wachten op het model. Voor de laadtoestand van een AI-actie."),
    variant("Voorstel ter beoordeling", `<div class="im-c-voorstel" role="group" aria-labelledby="im-c-vs1"><span class="im-c-label" id="im-c-vs1">AI-voorstel, nog niet geboekt</span><p>Bon Tankstation Noord: rekening 6700 Autokosten - brandstof/laden, btw hoog. Bedrag volgens rekenkern €&nbsp;68,42.</p><div class="im-c-rij"><button type="button" class="im-c-knop im-c-primair" data-im-rimpel>Akkoord en boeken</button><button type="button" class="im-c-knop">Aanpassen</button></div></div>`, "Gestreepte paarse rand markeert dat dit een voorstel is; de mens keurt. Voor de beoordelingsstap na een AI-suggestie."),
  ],
  tipprompt: [
    variant("Zwevende tip", `<p class="im-c-tip" role="note">Tip: koppel je bankrekening om afschriften automatisch in te lezen.</p>`, "Tip deint twee keer traag en het lampje licht zacht op zodra de tip in beeld komt; bij aanwijzen of focus deint hij door. Voor een eenmalige aanwijzing op een leeg scherm."),
    variant("Tip met pijl", `<p class="im-c-tip im-c-tip-pijl" role="note">Sneltoets: druk op N voor een nieuwe factuur.</p>`, "Wijst naar het element waar de tip over gaat. Voor contextuele hulp naast een knop."),
    variant("Typende tip", `<p class="im-c-tip" role="note"><span class="im-c-typvak"><span class="im-c-typ-spook" aria-hidden="true">Je btw-aangifte over het derde kwartaal staat klaar ter controle.</span><span class="im-c-typ" data-im-c-typ>Je btw-aangifte over het derde kwartaal staat klaar ter controle.</span></span></p>`, "De tekst verschijnt letter voor letter zodra de tip in beeld komt (en opnieuw met de knop) en breekt gewoon af binnen de kaart, ook op 320 px: een onzichtbare kopie houdt de hoogte vast. Schermlezers en verminderde beweging krijgen de volledige zin direct. Spaarzaam gebruiken."),
  ],
  bannerkaart: [
    variant("Glansbanner", `<section class="im-c-banner" aria-labelledby="im-c-bn1"><h4 id="im-c-bn1">Jaarafsluiting 2026</h4><p>Nog 4 stappen tot je jaarrekening klaar is.</p><button type="button" class="im-c-knop im-c-focus">Verder gaan</button></section>`, "Een lichtstreep glijdt twee keer over de kaart zodra zij in beeld komt. Voor een belangrijke, terugkerende taak op het dashboard."),
    variant("Lichte banner met spotlicht", `<section class="im-c-banner im-c-banner-licht" data-im-spot aria-labelledby="im-c-bn2"><h4 id="im-c-bn2">Nieuw: e-facturen ontvangen</h4><p>Lees UBL-facturen direct in als concept.</p><button type="button" class="im-c-knop im-c-focus">Bekijken</button></section>`, "Alleen bij aanwijzen of focus volgt een zachte lichtvlek de cursor; in rust is de banner effen. Voor aankondigingen die niet urgent zijn."),
    variant("Banner met teller", `<section class="im-c-banner" aria-labelledby="im-c-bn3"><h4 id="im-c-bn3">Te ontvangen</h4><p class="im-c-kpi" style="color:#fff"><strong style="color:#fff" data-im-tel="12450.00">€ 12.450,00</strong></p><button type="button" class="im-c-knop im-c-focus">Debiteuren bekijken</button></section>`, "Bedrag telt op wanneer de kaart in beeld komt. Voor een kerncijfer met actie."),
  ],
  hulp: [
    variant("Uitklaphulp", `<details class="im-c-hulp"><summary>Wat is de KOR?</summary><div>De kleineondernemersregeling stelt je vrij van btw bij een omzet onder de drempel. Kijk bij Instellingen, Btw.</div></details>`, "Het plusteken staat in een vaste kolom, verticaal gecentreerd op de titelregel (getekend met twee strepen, dus exact in het midden), en draait rustig naar een kruis; de tekst schuift zacht in. Voor korte uitleg bij een begrip."),
    variant("Gestapelde vragen", `<div style="display:grid;gap:8px;width:100%;max-width:320px"><details class="im-c-hulp"><summary>Hoe corrigeer ik een boeking?</summary><div>Met een wijzigingsboeking; de oorspronkelijke boeking blijft bewaard.</div></details><details class="im-c-hulp" open><summary>Waar vind ik mijn export?</summary><div>Onder Instellingen, Export kun je alles als XAF of XLSX downloaden.</div></details></div>`, "Meerdere vragen, elk eigen animatie. Voor een helpcentrum-paneel."),
  ],
  hulpknop: [
    variant("Draaiende baan", `<button type="button" class="im-c-hulpknop" aria-label="Hulp openen"><span class="im-c-baan" aria-hidden="true"></span>?</button>`, "Een stip draait één keer traag rond de knop, en blijft draaien zolang je de knop aanwijst of focust. Voor de vaste hulpknop rechtsonder."),
    variant("Pulserende hulp", `<button type="button" class="im-c-hulpknop im-c-puls im-c-zwevend" aria-label="Hulp openen, nieuwe tip beschikbaar">?</button>`, "Een zachte ring dijt twee keer uit zodra de knop in beeld komt (en blijft dat doen bij aanwijzen of focus); daarna toont een vaste paarse stip dat er een nieuwe tip is. Alleen gebruiken als er echt een nieuwe tip is."),
    variant("Magnetische hulp", `<button type="button" class="im-c-hulpknop" data-im-magneet="8" aria-label="Hulp openen">?</button>`, "Knop trekt licht naar de cursor toe. Voor een rustige, speelse hint."),
  ],
  rapportcontainer: [
    variant("Vel dat optilt", vel(), "Rapport ligt als papier en tilt licht op bij aanwijzen of focus. Voor rapportvoorbeelden vóór afdrukken."),
    variant("Stapel pagina's", `<div class="im-c-stapel" style="width:100%;max-width:300px">${vel()}</div>`, "Onderliggende vellen waaieren uit bij aanwijzen: toont dat het rapport meer pagina's heeft."),
    variant("Ezelsoor", vel("im-c-hoek"), "Omgevouwen hoek groeit bij aanwijzen. Voor een rapport dat als concept is opgeslagen."),
  ],
  watermerk: [
    variant("Conceptwatermerk", vel("im-c-merk", 'data-merk="CONCEPT"'), "Rustig rood watermerk over het vel. Voor elk document dat nog niet definitief is."),
    variant("Stempel definitief", vel("im-c-merk im-c-stempel", 'data-merk="DEFINITIEF"'), "Stempel valt met een kleine veer op het vel. Voor het moment dat een mens een rapport vaststelt."),
    variant("Zachte merkgolf", vel("im-c-merk im-c-golf", 'data-merk="VOORBEELD"'), "Verloopwatermerk deint twee keer traag. Voor voorbeelddocumenten in een sjabloonkiezer."),
  ],
  briefdocument: [
    variant("Brief vouwt open", `<div class="im-c-brief"><article class="im-c-vel" aria-label="Herinnering aan Bakker en Zn. BV (fictief)"><div class="im-c-afz"><span>Studio Lindeboom</span><span>25-11-2026</span></div><div id="im-c-brief1-inhoud"><p class="im-c-regel" style="--i:0">Geachte heer Bakker,</p><p class="im-c-regel" style="--i:1">Factuur 2026-0142 van €&nbsp;1.234,56 staat nog open.</p><p class="im-c-regel" style="--i:2">Met vriendelijke groet,</p></div><button type="button" class="im-c-flap" data-im-c-brief aria-expanded="false" aria-controls="im-c-brief1-inhoud"><span class="im-c-flap-icoon" aria-hidden="true">✉</span>Brief openen<small>Klik of druk op Enter om de brief open te vouwen</small></button></article><button type="button" class="btn btn-text im-c-brief-sluit" data-im-c-brief-dicht>Brief weer dichtvouwen</button></div>`, "De brief ligt dichtgevouwen met een duidelijke knop Brief openen; klik, tik of Enter vouwt de flap weg en de regels verschijnen een voor een. Werkt niet alleen met aanwijzen. Voor het voorbeeld vóór verzenden (verzenden blijft een menselijke klik)."),
    variant("Uit de envelop", `<div class="im-c-envelopvak"><div class="im-c-envelop"><article class="im-c-vel" id="im-c-env1" aria-label="Offerte 2026-031 (fictief)"><strong>Offerte 2026-031</strong><br>Totaal €&nbsp;4.840,00<br><span class="im-c-mono">Geldig tot 31-12-2026</span></article></div><button type="button" class="btn btn-secondary im-c-envelopknop" data-im-c-envelop aria-expanded="false" aria-controls="im-c-env1"><span class="im-c-pijlop" aria-hidden="true">↑</span><span class="im-c-envelop-tekst">Brief uit de envelop halen</span></button></div>`, "Een zichtbare knop onder de envelop zegt wat je moet doen; klik, tik of Enter schuift de brief eruit en de knop wordt Terug in de envelop. Aanwijzen laat de brief alleen even opveren als hint. Voor een lijst met verstuurde correspondentie."),
  ],
  grafiek: [
    variant("Groeiende staven", `<div class="im-c-staaf">${staafSvg("#1e40af")}</div>`, "Staven groeien gestaffeld op; aanwijzen licht één staaf uit. Voor omzet per maand op het dashboard."),
    variant("Lijn die zichzelf tekent", `<div class="im-c-staaf im-c-kruis" data-im-spot><svg viewBox="0 0 300 124" role="img" aria-label="Banksaldo jan tot jun 2026 (fictief), stijgend van € 42.000 naar € 88.000"><defs><linearGradient id="im-c-vl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0051d5" stop-opacity=".25"/><stop offset="1" stop-color="#0051d5" stop-opacity="0"/></linearGradient></defs><polygon class="im-c-vlak" points="20,120 ${punten} 280,120" fill="url(#im-c-vl)"/><polyline class="im-c-lijn" points="${punten}" fill="none" stroke="#0051d5" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${assen((i) => 20 + i * 52)}</div>`, "Lijn tekent zich via stroke-dashoffset, daarna vloeit het vlak in; een verticale draad volgt de cursor. Voor saldoverloop."),
    variant("Donut die inzwaait", `<div style="display:flex;gap:16px;align-items:center"><div class="im-c-donut" role="img" aria-label="Kosten 2026 (fictief): personeel 50 procent, huisvesting 30 procent, overig 20 procent"><svg viewBox="0 0 120 120" width="140" height="140" aria-hidden="true"><circle cx="60" cy="60" r="45" fill="none" stroke="#e5eeff" stroke-width="16"/><circle class="im-c-boog" style="--d:141;--i:0" cx="60" cy="60" r="45" fill="none" stroke="#1e40af" stroke-width="16" pathLength="283"/><circle class="im-c-boog" style="--d:85;--i:1" cx="60" cy="60" r="45" fill="none" stroke="#7c3aed" stroke-width="16" pathLength="283" transform="rotate(180 60 60)"/><circle class="im-c-boog" style="--d:57;--i:2" cx="60" cy="60" r="45" fill="none" stroke="#0d9488" stroke-width="16" pathLength="283" transform="rotate(288 60 60)"/></svg><div class="im-c-donut-midden" aria-hidden="true">Totaal<strong>€ 61.004</strong></div></div><ul class="im-c-legenda"><li><i style="background:#1e40af"></i>Personeel 50%</li><li><i style="background:#7c3aed"></i>Huisvesting 30%</li><li><i style="background:#0d9488"></i>Overig 20%</li></ul></div>`, "Segmenten zwaaien na elkaar in. Voor een kostenverdeling met hoogstens vijf delen."),
    variant("Kerncijfer met sparkline", `<div class="im-c-kpi"><span style="color:var(--on-surface-variant)">Resultaat 2026</span><strong data-im-tel="50935.45">€ 50.935,45</strong><span>+12,4% t.o.v. 2025</span><svg viewBox="0 0 300 140" width="160" height="50" role="img" aria-label="Trend resultaat, stijgend"><polyline class="im-c-lijn" points="${punten}" fill="none" stroke="#047857" stroke-width="5"/></svg></div>`, "Bedrag telt op en de minilijn tekent zich. Voor een tegel met één kerncijfer."),
  ],
  kleurkiezer: [
    variant("Stalen met live voorbeeld", `<div class="im-c-kleur" style="--k-tekst:#fff"><div class="im-c-voorbeeld" aria-hidden="true"><span class="im-c-voorbeeld-label">Factuurkop</span></div><fieldset class="im-c-stalen"><legend>Huiskleur factuur</legend>${[["blauw", "#1e40af", "Blauw"], ["groen", "#047857", "Groen"], ["paars", "#6d28d9", "Paars"], ["rood", "#b91c1c", "Rood"], ["grijs", "#374151", "Grijs"]].map(([v, k, n], i) => `<label class="im-c-staal" style="--s:${k}"><input type="radio" name="im-c-kl" value="${v}" aria-label="${n}"${i === 0 ? " checked" : ""}><span></span></label>`).join("")}</fieldset></div>`, "Het verloop bovenaan volgt direct de gekozen staal. Voor huisstijl van facturen."),
    variant("Eigen kleur", `<div class="im-c-kleur" style="--k:#1e40af;--k-tekst:#fff"><div class="im-c-voorbeeld"><span class="im-c-voorbeeld-label">Voorbeeld <output for="im-c-kk" style="margin-left:6px">#1E40AF</output></span></div><label style="display:flex;align-items:center;gap:10px;font-size:.84rem"><input type="color" id="im-c-kk" value="#1e40af" class="im-c-focus"> Kies eigen kleur</label></div>`, "Vrije kleur met live verloop en hexwaarde. De tekst staat op een effen vlak in de gekozen kleur en wordt donker als de kleur te licht is voor witte tekst."),
    variant("Kleurwiel", `<div class="im-c-wiel" role="img" aria-label="Decoratief kleurwiel"></div>`, "Wiel dat één keer rustig ronddraait als inleiding op de kleurinstellingen; puur decoratief, niet bedienbaar."),
  ],
  sleepzones: [
    variant("Ademende zone", `<div class="im-c-zone im-c-zone-puls" tabindex="0" role="button" data-im-c-kies aria-describedby="im-c-zone1-uitleg"><div><span class="im-c-pijl" aria-hidden="true">↓</span>Sleep bonnen hierheen<br><small>PDF, JPG of PNG</small><span class="sr-only" id="im-c-zone1-uitleg">Of druk op Enter om bestanden te kiezen.</span></div><input type="file" hidden multiple accept=".pdf,.jpg,.jpeg,.png" tabindex="-1" aria-hidden="true"></div>`, "Rand ademt twee keer zacht en de pijl wiebelt; bij aanwijzen, focus of slepen gaan ze door; bij slepen kleurt en groeit de zone. Klik, tik, Enter of Spatie opent de bestandskiezer. Voor de scaninbox."),
    variant("Aantrekkend spotlicht", `<div class="im-c-zone im-c-zone-spot" data-im-spot data-im-tilt="3" tabindex="0" role="button" data-im-c-kies aria-describedby="im-c-zone2-uitleg"><div>Sleep een CAMT- of MT940-bestand<span class="sr-only" id="im-c-zone2-uitleg">Bankafschrift importeren. Of druk op Enter om een bestand te kiezen.</span></div><input type="file" hidden accept=".xml,.sta,.940,.txt" tabindex="-1" aria-hidden="true"></div>`, "Een zachte lichtvlek (alleen bij aanwijzen, focus of slepen) en een lichte kanteling volgen de cursor, alsof de zone het bestand aantrekt; klik, tik, Enter of Spatie opent de bestandskiezer. Voor bankimport."),
    variant("Bezig met uploaden", `<div class="im-c-zone" role="status" aria-live="polite"><div style="width:100%">bon-tankstation.pdf wordt gelezen…<div class="im-c-voortgang" aria-hidden="true"><i></i></div></div></div>`, "Voortgangsbalk met verloop vult zich. Voor de toestand direct na loslaten."),
    variant("Klaar", `<div class="im-c-zone im-c-zone-ok" role="status"><div><svg class="im-c-vink" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 21l7 7 13-15" fill="none" stroke="#047857" stroke-width="3.5" stroke-linecap="round"/></svg><br>3 bonnen staan in de scaninbox, klaar om te beoordelen</div></div>`, "Vinkje tekent zich. Na upload; de bonnen worden niet automatisch geboekt."),
  ],
};
