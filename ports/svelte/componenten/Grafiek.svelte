<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/grafiek.json. -->
<script module>
  export const meta = {
  "id": "grafiek",
  "naam": "Grafiek",
  "categorie": "Visualisatie en indeling",
  "wat": "Staaf-, lijn-, taart- of metergrafiek met tekstalternatief.",
  "props": "soort, gegevens, titel, eenheid, kleuren, beweging, hoogte, meterMaximum, onKies, band (gevuld vlak tussen twee reeksen, LIQ90-BAND)",
  "standaard": "Groeiende staven",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("grafiek", root));
  onDestroy(() => opruimen("grafiek", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="grafiek" {...rest}>
  <div class="grafiek">
  <div class="grafiek__vlak" role="img" aria-label="Omzet per maand: oktober 34, november 58, december 42, januari 71, februari 48, maart 84 duizend euro">
  <div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:40.476190476190474"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:69.04761904761905"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:50"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:84.52380952380952"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:57.14285714285714"></div><div class="grafiek__staaf" style="--waarde:100"></div>
  </div>
  <div class="grafiek__labels"><span>okt</span><span>nov</span><span>dec</span><span>jan</span><span>feb</span><span>mrt</span></div>
  <div class="veld__hulp">Omzet in duizenden euro's · maart is de lopende maand.</div>
  </div>
</div>
