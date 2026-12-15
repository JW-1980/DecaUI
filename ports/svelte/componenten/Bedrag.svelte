<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedrag.json. -->
<script module>
  export const meta = {
  "id": "bedrag",
  "naam": "Bedrag",
  "categorie": "Weergave van getallen",
  "wat": "Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën.",
  "props": "waarde, teken, variant, valuta",
  "standaard": "Oplichten bij wijziging",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("bedrag", root));
  onDestroy(() => opruimen("bedrag", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="bedrag" {...rest}>
  <div class="demo demo--vol">
  <div class="bedrag bedrag--groot">€ 12.480,50</div>
  <div class="demo__rij">
  <span class="bedrag">€ 84,50</span>
  <span class="bedrag bedrag--negatief">− € 1.250,00</span>
  <span class="bedrag"><span class="bedrag__valuta">EUR</span>312,40</span>
  </div>
  <div class="veld__hulp">Bedragen staan met tabelcijfers, nooit in monospace.</div>
  </div>
</div>
