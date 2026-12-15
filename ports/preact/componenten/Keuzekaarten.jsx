/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzekaarten.json. */
import { useEffect, useRef } from "preact/hooks";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "keuzekaarten",
  "naam": "Keuzekaarten",
  "categorie": "Formulieren en invoer",
  "wat": "Radiogroep als kaarten, met fieldset/legend en native radio's.",
  "props": "legenda, naam, keuzes, waarde, onChange, kolommen",
  "standaard": "Vinkje dat zich tekent",
  "accent": "Gekozen kaart naar voren",
  "heeftGedrag": false
};

/**
 * Keuzekaarten — Formulieren en invoer.
 * Canonieke DecaUI-markup; het gedrag start één keer na de eerste render.
 */
export default function Keuzekaarten({ className = "", ...rest }) {
  const root = useRef(null);
  const gestart = useRef(false);

  useEffect(() => {
    if (gestart.current) return;
    gestart.current = true;
    initialiseer("keuzekaarten", root.current);
    // De oorspronkelijke initialisatie bindt listeners aan de DOM-knopen;
    // die verdwijnen met de component, dus er is geen handmatige cleanup.
  }, []);

  return (
    <div
      ref={root}
      className={"port-component" + (className ? " " + className : "")}
      data-deca="keuzekaarten"
      {...rest}
    >
      <fieldset className="keuzekaarten" style={{ width: "100%" }}>
      <legend className="veld__label" style={{ marginBottom: ".4rem" }}>Soort relatie</legend>
      <label className="keuzekaart">
      <input type="radio" name="kk-soort" value="zakelijk" defaultChecked />
      <span className="keuzerondje"></span>
      <span className="keuzekaart__tekst"><b>Zakelijk</b><span>Met btw-nummer en KvK</span></span>
      </label>
      <label className="keuzekaart">
      <input type="radio" name="kk-soort" value="particulier" />
      <span className="keuzerondje"></span>
      <span className="keuzekaart__tekst"><b>Particulier</b><span>Zonder btw, wel factuur</span></span>
      </label>
      </fieldset>
    </div>
  );
}

Keuzekaarten.meta = meta;
