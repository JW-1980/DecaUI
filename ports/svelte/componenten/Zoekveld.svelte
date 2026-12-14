<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekveld.json. -->
<script module>
  export const meta = {
  "id": "zoekveld",
  "naam": "Zoekveld",
  "categorie": "Formulieren en invoer",
  "wat": "<input type=\"search\"> in role=\"search\", wisknop, Escape wist, optionele sneltoets, wachttijd voor onZoek, aantal in een statusregel en als pil. Variant Aantal als pil in het veld.",
  "props": "label, waarde, onWijzig, onZoek, vertraging, bezig, aantalResultaten, sneltoets, als",
  "standaard": "Aantal als pil in het veld",
  "accent": null,
  "heeftGedrag": true
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("zoekveld", root));
  onDestroy(() => opruimen("zoekveld", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="zoekveld" {...rest}>
  <div class="veld" style="width:100%;max-width:20rem">
  <label class="veld__label" for="zv-in">Zoeken in mutaties</label>
  <div class="veld__omhulsel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="invoer invoer--met-icoon" id="zv-in" type="search" placeholder="Naam, bedrag of nummer" style="padding-right:2.4rem"><button class="sluitknop" data-wis aria-label="Wissen" style="position:absolute;right:.3rem;width:2rem;height:2rem;display:none"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
  <div class="veld__hulp" data-telling>24 mutaties</div>
  </div>
</div>
