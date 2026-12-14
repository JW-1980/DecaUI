<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdveld.json. -->
<script module>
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
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("tijdveld", root));
  onDestroy(() => opruimen("tijdveld", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="tijdveld" {...rest}>
  <div class="veld" style="width:100%;max-width:13rem">
  <label class="veld__label" for="tv-tijd">Tijd</label>
  <input class="invoer" id="tv-tijd" type="time" value="14:30">
  <div class="veld__hulp" data-gesproken>Half drie 's middags</div>
  </div>
</div>
