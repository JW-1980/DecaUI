<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdlijn.json. -->
<script module>
  export const meta = {
  "id": "tijdlijn",
  "naam": "Tijdlijn",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard Uitklapbare details).",
  "props": "gebeurtenissen, label, volgorde",
  "standaard": "Uitklapbare details",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("tijdlijn", root));
  onDestroy(() => opruimen("tijdlijn", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="tijdlijn" {...rest}>
  <ul class="tijdlijn" style="width:100%">
  <li><span class="tijdlijn__tijd">14:05</span><span>Kostenplaats gewijzigd</span><span class="tijdlijn__dot tijdlijn__dot--nu"></span></li>
  <li><span class="tijdlijn__tijd">09:12</span><span>Factuur gekoppeld</span><span class="tijdlijn__dot"></span></li>
  <li><span class="tijdlijn__tijd">12 mrt</span><span>Bedrag gecorrigeerd</span><span class="tijdlijn__dot"></span></li>
  <li><span class="tijdlijn__tijd">08 mrt</span><span>Mutatie geïmporteerd</span><span class="tijdlijn__dot"></span></li>
  </ul>
</div>
