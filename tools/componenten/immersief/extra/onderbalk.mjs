// Onderbalk: acht immersieve varianten voor packages/ui/src/componenten/Onderbalk.tsx (PODIUMNEXT-ONDERBALK-1).
import { variant } from "../runtime.mjs";

const X = "im-x-onderbalk-";
const DOELEN = [
  ["Overzicht", "▦"],
  ["Scannen", "⇩"],
  ["Code", "✦"],
  ["Hub", "✉"],
  ["Meer", "≡"],
];

const balk = (cls = "", actief = 0, extra = () => "") =>
  `<nav aria-label="Snelle navigatie" class="${X}balk ${cls}"><ul class="${X}rij">${DOELEN.map(
    ([label, teken], i) =>
      `<li><a href="#onderbalk" class="${X}doel${i === 2 ? ` ${X}code` : ""}" ${i === actief ? 'aria-current="page"' : ""}><span class="${X}vlak" aria-hidden="true">${teken}${extra(i)}</span><span class="${X}label">${label}</span></a></li>`,
  ).join("")}</ul></nav>`;

export const css = `
.${X}balk { width: 100%; max-width: 400px; border-top: 1px solid var(--outline-variant); background: var(--surface-lowest); padding-bottom: 6px; }
.${X}rij { display: flex; margin: 0; padding: 4px 8px; list-style: none; gap: 4px; }
.${X}rij > li { flex: 1; display: flex; justify-content: center; }
.${X}doel { position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 44px; min-height: 44px; padding: 4px; border-radius: 8px; text-decoration: none; color: var(--on-surface-variant); }
.${X}vlak { position: relative; display: flex; width: 56px; height: 32px; align-items: center; justify-content: center; border-radius: 999px; transition: background-color .2s cubic-bezier(.2,.8,.2,1), transform .2s cubic-bezier(.2,.8,.2,1); }
.${X}code .${X}vlak { box-shadow: 0 0 0 2px var(--primary); }
.${X}label { font-size: .75rem; }
.${X}doel[aria-current="page"] .${X}vlak { background: var(--secondary-container); color: var(--on-secondary-container); }
.${X}doel[aria-current="page"] .${X}label { font-weight: 600; color: var(--on-surface); }
.${X}doel:focus-visible { outline: 2px solid var(--secondary); outline-offset: 2px; }
.${X}til .${X}doel:hover .${X}vlak { transform: translateY(-2px); }
.${X}druk .${X}doel:active .${X}vlak { transform: translateY(1px); }
.${X}aanwijs .${X}doel:hover .${X}vlak { background: var(--surface-low); }
.${X}teller { position: absolute; top: -2px; right: 8px; min-width: 16px; height: 16px; padding: 0 4px; border-radius: 999px; background: var(--primary); color: var(--on-primary); font-size: .65rem; line-height: 16px; }
.${X}groei .${X}doel[aria-current="page"] .${X}vlak { animation: ${X}groei .2s cubic-bezier(.2,.8,.2,1) both; }
@keyframes ${X}groei { from { transform: scaleX(.6); opacity: .4; } }
.${X}gloed .${X}code .${X}vlak { animation: ${X}gloed .9s cubic-bezier(.2,.8,.2,1) 1 both; }
@keyframes ${X}gloed { 50% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary) 40%, transparent); } }
.${X}stil .${X}label { opacity: .85; }
.${X}veilig { padding-bottom: 24px; }
@media (prefers-reduced-motion: reduce) { .${X}vlak { transition: none; } .${X}groei .${X}doel[aria-current="page"] .${X}vlak, .${X}gloed .${X}code .${X}vlak { animation: none; } .${X}til .${X}doel:hover .${X}vlak, .${X}druk .${X}doel:active .${X}vlak { transform: none; } }
`;

export const varianten = [
  variant("Groeiend vlak", balk(`${X}groei`), "Het vlak van het huidige scherm groeit vanuit het midden open bij het wisselen; bij minder beweging staat het meteen goed."),
  variant("Optillen bij aanwijzen", balk(`${X}til`), "Het pictogram tilt 2 px op onder de aanwijzer; alleen op apparaten met een aanwijzer zichtbaar."),
  variant("Fysieke druk", balk(`${X}druk`), "Het vlak zakt 1 px bij indrukken, zoals de knop van PodiumNext."),
  variant("Zacht vlak bij aanwijzen", balk(`${X}aanwijs`, 1), "Een licht vlak achter het doel onder de aanwijzer; het huidige scherm houdt zijn gevulde vlak."),
  variant("Teller op Scannen", balk("", 0, (i) => (i === 1 ? `<span class="${X}teller">3</span>` : "")), "Een teller van wachtende scans; in het product ook als tekst voor schermlezers."),
  variant("Gloed op Code", balk(`${X}gloed`, 0), "De rand van Code licht één keer op bij het openen; geen blijvende animatie."),
  variant("Rustige labels", balk(`${X}stil`, 3), "Labels iets zachter, zodat het huidige scherm sterker opvalt; het contrast blijft boven 4,5:1."),
  variant("Veilige zone", balk(`${X}veilig`, 2), "Extra ruimte onderaan voor de veilige zone van een telefoon zonder thuisknop."),
];
