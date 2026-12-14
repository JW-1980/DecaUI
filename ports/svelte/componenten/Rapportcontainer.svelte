<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/rapportcontainer.json. -->
<script module>
  export const meta = {
  "id": "rapportcontainer",
  "naam": "RapportContainer",
  "categorie": "Documenten en rapporten",
  "wat": "A4-achtige container voor rapporten en afdrukbare overzichten.",
  "props": "titel, ondertitel, voet, breed",
  "standaard": "Leesliniaal",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("rapportcontainer", root));
  onDestroy(() => opruimen("rapportcontainer", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="rapportcontainer" {...rest}>
  <div class="rapport" style="width:100%">
  <div class="rapport__kop"><span>Resultatenrekening</span><span>Q1 2026</span></div>
  <div class="rapport__vlak">
  <div class="regeltabel">
  <div class="regeltabel__regel"><span class="regeltabel__label">Omzet</span><span class="bedrag">€ 52.480,50</span></div>
  <div class="regeltabel__regel"><span class="regeltabel__label">Inkoop</span><span class="bedrag bedrag--negatief">− € 18.420,00</span></div>
  <div class="regeltabel__regel regeltabel__regel--totaal"><span class="regeltabel__label">Brutomarge</span><span class="bedrag">€ 34.060,50</span></div>
  </div>
  <div class="veld__hulp">Gegenereerd uit 128 boekingen · geen handmatige aanpassing.</div>
  </div>
  </div>
</div>
