<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/watermerk.json. -->
<script module>
  export const meta = {
  "id": "watermerk",
  "naam": "Watermerk",
  "categorie": "Documenten en rapporten",
  "wat": "Diagonaal watermerk over een document of scherm.",
  "props": "tekst, toon, grootte, dekking",
  "standaard": "Conceptwatermerk",
  "accent": "Van concept naar vastgesteld",
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("watermerk", root));
  onDestroy(() => opruimen("watermerk", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="watermerk" {...rest}>
  <div class="watermerk" style="width:100%">
  <span class="watermerk__tekst">CONCEPT</span>
  <div style="position:absolute;left:.7rem;top:.6rem;font-family:var(--d-mono);font-size:.55rem;color:var(--on-surface-variant);text-transform:uppercase;letter-spacing:.06em">Nog niet verstuurd</div>
  </div>
</div>
