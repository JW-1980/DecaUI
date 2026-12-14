<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formuliervoet.json. -->
<script module>
  export const meta = {
  "id": "formuliervoet",
  "naam": "FormulierVoet",
  "categorie": "Basisbediening",
  "wat": "Vaste actiebalk: links secundair, rechts primair.",
  "props": "links, rechts, className",
  "standaard": "Opslaan wordt bevestiging",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("formuliervoet", root));
  onDestroy(() => opruimen("formuliervoet", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="formuliervoet" {...rest}>
  <div class="werkvlak" style="width:100%">
  <div class="veld__hulp">Wijzigingen worden pas bewaard als u opslaat.</div>
  <div class="werkvlak__voet">
  <button class="knop knop--tekst">Annuleren</button>
  <button class="knop knop--secundair">Concept bewaren</button>
  <button class="knop knop--primair">Opslaan</button>
  </div>
  </div>
</div>
