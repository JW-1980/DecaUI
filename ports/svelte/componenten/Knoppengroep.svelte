<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knoppengroep.json. -->
<script module>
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
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("knoppengroep", root));
  onDestroy(() => opruimen("knoppengroep", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="knoppengroep" {...rest}>
  <div class="demo demo--vol">
  <div class="knoppengroep" role="group" aria-label="Weergave">
  <button aria-pressed="true">Lijst</button>
  <button aria-pressed="false">Kaarten</button>
  <button aria-pressed="false">Raster</button>
  </div>
  <div class="veld__hulp" data-uit>Weergave: lijst</div>
  </div>
</div>
