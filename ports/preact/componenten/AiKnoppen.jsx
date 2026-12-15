/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/ai-knoppen.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "ai-knoppen",
  "naam": "AiKnop",
  "categorie": "AI en begeleiding",
  "wat": "Algemene AI-knop met popover, reden en lokale terugval.",
  "props": "label, uitleg, beschikbaar, redenUit, instellenHref, bezig, lokaal",
  "standaard": "Glinsterend pictogram",
  "accent": "Voorstel klaar met teller",
  "heeftGedrag": true
};

/**
 * AiKnop — AI en begeleiding.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function AiKnoppen({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("ai-knoppen", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="ai-knoppen"
      {...rest}
    >
      <div className="demo demo--vol">
      <div className="demo__rij">
      <button className="ai-knop" data-ai=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /></svg>Vraag AI</button>
      <button className="ai-knop ai-knop--tover" data-tover=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z" /></svg>Tover</button>
      </div>
      <div className="veld__hulp" data-uit="">De AI stelt voor, u beslist. Nooit andersom.</div>
      </div>
    </div>
  );
}

AiKnoppen.meta = meta;
