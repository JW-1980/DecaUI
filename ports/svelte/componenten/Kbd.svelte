<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kbd.json. -->
<script module>
  export const meta = {
  "id": "kbd",
  "naam": "Kbd",
  "categorie": "Basisbediening",
  "wat": "Toets of sneltoets als semantisch <kbd> (KBD-1, 30-11-2026); voor het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand. Tests: packages/ui/src/componenten/Kbd.test.tsx.",
  "props": "grootte (sm, md), variant (toets, tekst), aria-hidden, className",
  "standaard": "Rustige toets",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("kbd", root));
  onDestroy(() => opruimen("kbd", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="kbd" {...rest}>
  <div class="demo">
  <div class="demo__rij"><span class="kbd">⌘</span><span class="kbd">K</span><span class="aantal" style="color:var(--on-surface-variant);font-size:.75rem">Commandopalet</span></div>
  <div class="demo__rij"><span class="kbd kbd--groot">⌘</span><span class="kbd kbd--groot">↵</span><span class="aantal" style="color:var(--on-surface-variant);font-size:.75rem">Boeken en sluiten</span></div>
  <div class="demo__rij"><span class="kbd">Esc</span><span class="aantal" style="color:var(--on-surface-variant);font-size:.75rem">Sluiten</span></div>
  </div>
</div>
