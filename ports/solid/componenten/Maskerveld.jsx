/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/maskerveld.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "maskerveld",
  "naam": "Maskerveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in nummer-notatie.ts (KEUZE-1-C6 in BESLUITEN-FISCAAL.md); VIES alleen via de aanroeper.",
  "props": "soort, waarde, onWaarde, vies, onControleerVies",
  "standaard": "Spookmasker met resterende tekens",
  "accent": null,
  "heeftGedrag": true
};

/** Maskerveld — Formulier- en weergavebouwstenen. */
export default function Maskerveld(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("maskerveld", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="maskerveld"
      {...rest}
    >
      <div class="demo demo--vol">
      <div class="maskerveld" data-masker="">
      <input class="maskerveld__vak" maxLength="1" inputMode="text" aria-label="Teken 1" /><input class="maskerveld__vak" maxLength="1" inputMode="text" aria-label="Teken 2" /><input class="maskerveld__vak" maxLength="1" inputMode="text" aria-label="Teken 3" /><input class="maskerveld__vak" maxLength="1" inputMode="text" aria-label="Teken 4" />
      </div>
      <div class="veld__hulp" data-melding="">Vier tekens van de controlecode.</div>
      </div>
    </div>
  );
}

Maskerveld.meta = meta;
