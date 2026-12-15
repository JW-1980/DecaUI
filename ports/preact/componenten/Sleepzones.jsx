/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sleepzones.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "sleepzones",
  "naam": "SleepZones",
  "categorie": "Visualisatie en indeling",
  "wat": "Twee sleepgebieden met maxima en een toetsenbordalternatief.",
  "props": "items, geplaatst, max, onWijzig, renderItem",
  "standaard": "Oppakken en verzinken",
  "accent": null,
  "heeftGedrag": true
};

/**
 * SleepZones — Visualisatie en indeling.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Sleepzones({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("sleepzones", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="sleepzones"
      {...rest}
    >
      <div className="sleepzones" style={{ width: "100%" }}>
      <div className="sleepzone" data-zone="bron">
      <div className="sleepzone__kop"><span>Niet gekoppeld</span><span data-tel="">2</span></div>
      <div className="sleepitem" draggable="true" data-item="a"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1" /><circle cx="15" cy="7" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="17" r="1" /><circle cx="15" cy="17" r="1" /></svg>Factuur 2026-0412 <button className="knop--tekst" data-naar="doel" aria-label="Naar gekoppeld" style={{ marginLeft: "auto", minHeight: "1.6rem", padding: "0 .3rem" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></button></div>
      <div className="sleepitem" draggable="true" data-item="b"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1" /><circle cx="15" cy="7" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="17" r="1" /><circle cx="15" cy="17" r="1" /></svg>Bon 12 maart <button className="knop--tekst" data-naar="doel" aria-label="Naar gekoppeld" style={{ marginLeft: "auto", minHeight: "1.6rem", padding: "0 .3rem" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></button></div>
      </div>
      <div className="sleepzone" data-zone="doel">
      <div className="sleepzone__kop"><span>Gekoppeld</span><span data-tel="">1</span></div>
      <div className="sleepitem" draggable="true" data-item="c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1" /><circle cx="15" cy="7" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="17" r="1" /><circle cx="15" cy="17" r="1" /></svg>Bankmutatie 0412 <button className="knop--tekst" data-naar="bron" aria-label="Terug naar niet gekoppeld" style={{ marginLeft: "auto", minHeight: "1.6rem", padding: "0 .3rem" }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg></button></div>
      </div>
      </div>
    </div>
  );
}

Sleepzones.meta = meta;
