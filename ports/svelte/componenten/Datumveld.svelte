<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumveld.json. -->
<script module>
  export const meta = {
  "id": "datumveld",
  "naam": "Datumveld",
  "categorie": "Formulieren en invoer",
  "wat": "Datum in dd-mm-jjjj met masker, controle bij verlaten en (besluit KEUZE-1-C8) een kalenderknop die een datumkiezer-dialoog opent; Escape en Annuleren sluiten zonder wijziging.",
  "props": "waarde, onWijzig, onGelezen of ISO-modus iso, onIso (§12e), min, max, kalender (standaard aan)",
  "standaard": "Lezing in gewone taal",
  "accent": null,
  "heeftGedrag": true
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("datumveld", root));
  onDestroy(() => opruimen("datumveld", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="datumveld" {...rest}>
  <div class="veld" style="width:100%;max-width:13rem">
  <label class="veld__label" for="dv-datum">Factuurdatum</label>
  <input class="invoer invoer--datum" id="dv-datum" inputmode="numeric" placeholder="dd-mm-jjjj" value="14-03-2026" aria-describedby="dv-hulp">
  <div class="veld__hulp" id="dv-hulp">Vorm: 14-03-2026.</div>
  </div>
</div>
