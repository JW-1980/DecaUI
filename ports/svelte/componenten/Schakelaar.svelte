<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/schakelaar.json. -->
<script module>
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
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("schakelaar", root));
  onDestroy(() => opruimen("schakelaar", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="schakelaar" {...rest}>
  <div style="display:grid;gap:.2rem;width:100%">
  <label class="schakelaar">
  <input type="checkbox" checked>
  <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
  <span>Meldingen bij een nieuwe mutatie</span>
  <span class="schakelaar__stand" data-stand>Aan</span>
  </label>
  <label class="schakelaar">
  <input type="checkbox">
  <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
  <span>Automatisch boeken</span>
  <span class="schakelaar__stand" data-stand>Uit</span>
  </label>
  </div>
</div>
