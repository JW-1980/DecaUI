<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/gegevenslijst.json. -->
<script module>
  export const meta = {
  "id": "gegevenslijst",
  "naam": "Gegevenslijst",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Sleutel-waardelijst met echte dl/dt/dd; per regel optioneel een Statuslabel en een actie; lege waarde als streepje met spraaktekst (VERVOLG-30-11-2). Gebruikt in Wat de app las (web en mobiel).",
  "props": "items (sleutel, term, waarde, leeg, bedrag, status, actie als element of { label, onKlik }), variant (standaard/dicht), uitlijning, scheiding, kolommen, totaal, laden, label, legeTekst",
  "standaard": "Meer tonen",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("gegevenslijst", root));
  onDestroy(() => opruimen("gegevenslijst", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="gegevenslijst" {...rest}>
  <div class="gegevenslijst" style="width:100%">
  <div class="gegevenslijst__rij"><span class="gegevenslijst__label">Factuurnummer</span><span class="gegevenslijst__waarde">2026-0412</span></div>
  <div class="gegevenslijst__rij"><span class="gegevenslijst__label">Relatie</span><span class="gegevenslijst__waarde">Bakkerij De Vries</span></div>
  <div class="gegevenslijst__rij"><span class="gegevenslijst__label">Vervaldatum</span><span class="gegevenslijst__waarde">31-03-2026</span></div>
  <div class="gegevenslijst__rij"><span class="gegevenslijst__label">Openstaand</span><span class="gegevenslijst__waarde bedrag">€ 84,50</span></div>
  </div>
</div>
