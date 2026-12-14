<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzelijst.json. -->
<script module>
  export const meta = {
  "id": "keuzelijst",
  "naam": "Keuzelijst",
  "categorie": "Formulieren en invoer",
  "wat": "Native select met label, hulp, fout en optgroups.",
  "props": "opties (waarde, label, uitgeschakeld, groep), native selectattributen",
  "standaard": "Draaiende pijl",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("keuzelijst", root));
  onDestroy(() => opruimen("keuzelijst", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="keuzelijst" {...rest}>
  <div class="veld" style="width:100%;max-width:20rem">
  <label class="veld__label" for="kl-gb">Grootboekrekening</label>
  <select class="select" id="kl-gb">
  <option>4400 · Crediteuren</option>
  <option>4700 · Inkopen kantoor</option>
  <option>8100 · Rente en bankkosten</option>
  </select>
  <div class="veld__hulp">De laatste keuze staat bovenaan.</div>
  </div>
</div>
