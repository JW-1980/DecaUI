/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdveld.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "tijdveld",
  "naam": "Tijdveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "uu:mm in 24-uursnotatie met masker, normaliseren bij verlaten, min/max en stappen met pijltoetsen; hulpbron tijd-invoer.ts.",
  "props": "waarde, onWijzig, onGelezen, min, max, stap",
  "standaard": "Uitgesproken tijd",
  "accent": null,
  "heeftGedrag": true
};

/** Tijdveld — Formulier- en weergavebouwstenen. */
export default function Tijdveld(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("tijdveld", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="tijdveld"
      {...rest}
    >
      <div class="veld" style={{ width: "100%", "max-width": "13rem" }}>
      <label class="veld__label" for="tv-tijd">Tijd</label>
      <input class="invoer" id="tv-tijd" type="time" value="14:30" />
      <div class="veld__hulp" data-gesproken="">Half drie 's middags</div>
      </div>
    </div>
  );
}

Tijdveld.meta = meta;
