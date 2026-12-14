<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/percentage.json. -->
<script module>
  export const meta = {
  "id": "percentage",
  "naam": "Percentage",
  "categorie": "Weergave van getallen",
  "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
  "props": "waarde, decimalen",
  "standaard": "Met minibalk",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("percentage", root));
  onDestroy(() => opruimen("percentage", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="percentage" {...rest}>
  <div class="demo demo--vol">
  <div class="demo__rij" style="gap:1.4rem">
  <span class="percentage percentage--op">+4,2%</span>
  <span class="percentage percentage--neer">−1,8%</span>
  <span class="percentage">0,0%</span>
  </div>
  <div class="veld__hulp">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>
  </div>
</div>
