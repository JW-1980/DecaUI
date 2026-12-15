<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statuslabel.json. -->
<script module>
  export const meta = {
  "id": "statuslabel",
  "naam": "Statuslabel",
  "categorie": "Status, meldingen en toestanden",
  "wat": "Label met pictogram, tekst en kleur; kleur is nooit de enige drager. Met onKlik is het hele label een knop met pijltje (aanraakdoel 44 px) die iets opent, zoals de uitleg van de vertrouwensscore (ontwerp design/ontwerp-vertrouwensscore/, besluit operator 02-12-2026); niet samen met verwijderbaar.",
  "props": "toon, icoon, afbreken, live, onKlik, klikLabel, opent",
  "standaard": "Statuswissel",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("statuslabel", root));
  onDestroy(() => opruimen("statuslabel", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="statuslabel" {...rest}>
  <div class="demo demo--vol">
  <div class="demo__rij">
  <span class="statuslabel statuslabel--succes"><span class="statuslabel__stip"></span>Betaald</span>
  <span class="statuslabel statuslabel--aandacht"><span class="statuslabel__stip"></span>Te beoordelen</span>
  <span class="statuslabel statuslabel--kritiek"><span class="statuslabel__stip"></span>Achterstallig</span>
  </div>
  <div class="demo__rij">
  <span class="statuslabel statuslabel--info"><span class="statuslabel__stip"></span>In behandeling<span class="statuslabel__teller">3</span></span>
  <span class="statuslabel statuslabel--neutraal"><span class="statuslabel__stip"></span>Concept</span>
  </div>
  </div>
</div>
