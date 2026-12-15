<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/laadindicator.json. -->
<script module>
  export const meta = {
  "id": "laadindicator",
  "naam": "Laadindicator",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Ring met role=\"status\" en label; verschijnt na 400 ms; stil bij prefers-reduced-motion en html.animaties-uit.",
  "props": "label, grootte, inline, toon, zichtbaarLabel, vertraging, blok",
  "standaard": "Zachte staart",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("laadindicator", root));
  onDestroy(() => opruimen("laadindicator", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="laadindicator" {...rest}>
  <div class="demo demo--vol">
  <div class="laadindicator"><span class="laadindicator__ring"></span>Mutaties ophalen…</div>
  <div class="laadindicator" style="font-size:.75rem"><span class="laadindicator__ring" style="width:.8rem;height:.8rem"></span>Bezig met controleren</div>
  <div class="veld__hulp">De tekst staat naast de ring, nooit alleen de ring.</div>
  </div>
</div>
