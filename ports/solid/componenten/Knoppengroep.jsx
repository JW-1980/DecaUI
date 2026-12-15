/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knoppengroep.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "knoppengroep",
  "naam": "Knoppengroep / Knoppenrij",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
  "props": "label, opties, waarde, onWijzig, meervoudig, grootte, volleBreedte; uitlijning",
  "standaard": "Glijdende pil",
  "accent": null,
  "heeftGedrag": true
};

/** Knoppengroep / Knoppenrij — Formulier- en weergavebouwstenen. */
export default function Knoppengroep(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("knoppengroep", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="knoppengroep"
      {...rest}
    >
      <div class="demo demo--vol">
      <div class="knoppengroep" role="group" aria-label="Weergave">
      <button aria-pressed="true">Lijst</button>
      <button aria-pressed="false">Kaarten</button>
      <button aria-pressed="false">Raster</button>
      </div>
      <div class="veld__hulp" data-uit="">Weergave: lijst</div>
      </div>
    </div>
  );
}

Knoppengroep.meta = meta;
