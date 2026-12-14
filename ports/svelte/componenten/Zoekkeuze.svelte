<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekkeuze.json. -->
<script module>
  export const meta = {
  "id": "zoekkeuze",
  "naam": "Zoekkeuze",
  "categorie": "Formulieren en invoer",
  "wat": "Combobox met zoeken: typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit.",
  "props": "label, opties, waarde, onChange, geenResultaat, max, onGetypt (vrije tekst naast suggesties; optie met vrij)",
  "standaard": "Zwevende lijst met contactschaduw",
  "accent": null,
  "heeftGedrag": true
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("zoekkeuze", root));
  onDestroy(() => opruimen("zoekkeuze", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="zoekkeuze" {...rest}>
  <div class="veld zoekkeuze" style="width:100%;max-width:18rem">
  <label class="veld__label" for="zk-in">Relatie</label>
  <input class="invoer" id="zk-in" role="combobox" aria-expanded="false" aria-controls="zk-lijst" aria-autocomplete="list" placeholder="Typ een naam…" autocomplete="off">
  <ul class="zoekkeuze__lijst" id="zk-lijst" role="listbox" hidden></ul>
  </div>
</div>
