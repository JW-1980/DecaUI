<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bronfilter.json. -->
<script module>
  export const meta = {
  "id": "bronfilter",
  "naam": "Bronfilter",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
  "props": "actief, onWijzig, tellers, paneelId",
  "standaard": "Markering glijdt naar de bron",
  "accent": null,
  "heeftGedrag": true
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("bronfilter", root));
  onDestroy(() => opruimen("bronfilter", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="bronfilter" {...rest}>
  <div class="demo demo--vol">
  <div class="bronfilter" data-bron>
  <button class="filterchip" aria-pressed="true">Alles</button>
  <button class="filterchip" aria-pressed="false">Bank</button>
  <button class="filterchip" aria-pressed="false">AI</button>
  <button class="filterchip" aria-pressed="false">Handmatig</button>
  </div>
  <div class="veld__hulp" data-uit>Alle herkomsten</div>
  </div>
</div>
