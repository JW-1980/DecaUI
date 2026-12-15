<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldfout.json. -->
<script module>
  export const meta = {
  "id": "veldfout",
  "naam": "VeldFout",
  "categorie": "Formulieren en invoer",
  "wat": "Gedeelde foutweergave: badge Ongeldige invoer, inline melding (role=\"alert\") met foutpictogram en uitleg-popover met hover, focus, klik en Escape.",
  "props": "id, fout; hulponderdedel VeldFoutBadge",
  "standaard": "Rustig controleren",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("veldfout", root));
  onDestroy(() => opruimen("veldfout", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="veldfout" {...rest}>
  <div class="veld veld--fout" style="width:100%;max-width:20rem">
  <label class="veld__label" for="vf-mail">E-mailadres</label>
  <input class="invoer" id="vf-mail" value="jan@" aria-invalid="true" aria-describedby="vf-fout">
  <div class="veldfout" id="vf-fout"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>Er ontbreekt een domein, bijvoorbeeld @voorbeeld.nl.</div>
  </div>
</div>
