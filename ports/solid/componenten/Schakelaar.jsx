/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/schakelaar.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "schakelaar",
  "naam": "Schakelaar",
  "categorie": "Formulieren en invoer",
  "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
  "props": "label, aan, onWijzig, uitleg, standTekst, disabled, bezig, indeling",
  "standaard": "Standtekst die meeschuift",
  "accent": null,
  "heeftGedrag": true
};

/** Schakelaar — Formulieren en invoer. */
export default function Schakelaar(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("schakelaar", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="schakelaar"
      {...rest}
    >
      <div style={{ display: "grid", gap: ".2rem", width: "100%" }}>
      <label class="schakelaar">
      <input type="checkbox" checked />
      <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
      <span>Meldingen bij een nieuwe mutatie</span>
      <span class="schakelaar__stand" data-stand="">Aan</span>
      </label>
      <label class="schakelaar">
      <input type="checkbox" />
      <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
      <span>Automatisch boeken</span>
      <span class="schakelaar__stand" data-stand="">Uit</span>
      </label>
      </div>
    </div>
  );
}

Schakelaar.meta = meta;
