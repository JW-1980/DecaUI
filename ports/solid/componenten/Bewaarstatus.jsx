/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bewaarstatus.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "bewaarstatus",
  "naam": "Bewaarstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Automatisch bewaren met de lade Bewaargeschiedenis; alleen een mislukte opslag is een live-regio.",
  "props": "stand, laatsteBewaard, momenten, opnieuw, onNegeer, teksten",
  "standaard": "Stand vloeit over",
  "accent": "Vinkje na opslaan",
  "heeftGedrag": true
};

/** Bewaarstatus — Statusbalkonderdelen. */
export default function Bewaarstatus(props) {
  const [lokaal, rest] = splitProps(props, ["className"]);
  let root;

  onMount(() => initialiseer("bewaarstatus", root));

  return (
    <div
      ref={root}
      class={"port-component" + (lokaal.className ? " " + lokaal.className : "")}
      data-deca="bewaarstatus"
      {...rest}
    >
      <div class="demo demo--vol">
      <div class="statusbalk" style={{ borderRadius: "8px", width: "100%" }}>
      <span class="statusitem"><span class="statusitem__stip"></span><span data-bewaard>Alles bewaard</span></span>
      </div>
      <button class="knop knop--secundair" style={{ fontSize: ".72rem", minHeight: "2.2rem" }} data-bewaar><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z" /></svg>Bewaren</button>
      </div>
    </div>
  );
}

Bewaarstatus.meta = meta;
