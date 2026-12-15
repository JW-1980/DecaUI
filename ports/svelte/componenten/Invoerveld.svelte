<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/invoerveld.json. -->
<script module>
  export const meta = {
  "id": "invoerveld",
  "naam": "Invoerveld",
  "categorie": "Formulieren en invoer",
  "wat": "Tekstveld met label, hulptekst, fout en invoergroep voor voor-/achtervoegsel.",
  "props": "label, hulptekst, fout, voorvoegsel, nasuffix",
  "standaard": "Groeiende onderlijn",
  "accent": "Verloopring bij focus",
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("invoerveld", root));
  onDestroy(() => opruimen("invoerveld", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="invoerveld" {...rest}>
  <div class="demo demo--vol" style="max-width:20rem">
  <div class="veld">
  <label class="veld__label" for="iv-rel">Relatienummer</label>
  <input class="invoer" id="iv-rel" value="REL-2026-0184">
  <div class="veld__hulp">U vindt dit nummer op de factuur.</div>
  </div>
  <div class="veld">
  <label class="veld__label" for="iv-zoek">Zoeken</label>
  <div class="veld__omhulsel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="invoer invoer--met-icoon" id="iv-zoek" placeholder="Naam of nummer"></div>
  </div>
  </div>
</div>
