<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldgroep.json. -->
<script module>
  export const meta = {
  "id": "veldgroep",
  "naam": "Veldgroep",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "fieldset met legend, hulptekst en groepsfout (VeldFout), beide via aria-describedby; kolommen per containerbreedte.",
  "props": "legenda, verborgenLegenda, beschrijving, fout, kolommen, uitgeschakeld, variant",
  "standaard": "Inklapbare groep",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("veldgroep", root));
  onDestroy(() => opruimen("veldgroep", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="veldgroep" {...rest}>
  <fieldset class="veldgroep veldgroep--2" style="width:100%;border:0;padding:0;margin:0">
  <legend class="veld__label" style="margin-bottom:.4rem;font-size:.8125rem;font-weight:600">Periode</legend>
  <div class="veld"><label class="veld__label" for="vg-1">Van</label><input class="invoer" id="vg-1" value="01-01-2026"></div>
  <div class="veld"><label class="veld__label" for="vg-2">Tot en met</label><input class="invoer" id="vg-2" value="31-03-2026"></div>
  </fieldset>
</div>
