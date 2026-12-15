<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/adresveld.json. -->
<script module>
  export const meta = {
  "id": "adresveld",
  "naam": "Adresveld",
  "categorie": "Formulieren en invoer",
  "wat": "Samengestelde invoer voor een Nederlands adres: postcode, huisnummer, toevoeging, straat en plaats. Geen eigen postcodevalidatie en geen buitenlandse adreslogica; fouten per deel of voor de groep.",
  "props": "waarde, onWijzig, label, hulptekst, fout, fouten, alleenLezen, uitgeschakeld",
  "standaard": "Live envelopvoorbeeld",
  "accent": null,
  "heeftGedrag": false
};
</script>

<script>
  import { onDestroy, onMount } from "svelte";
  import { initialiseer, opruimen } from "../../js/index.mjs";

  let { className = "", class: eigenClass = "", ...rest } = $props();
  let root;

  onMount(() => initialiseer("adresveld", root));
  onDestroy(() => opruimen("adresveld", root));
</script>

<div bind:this={root} class="port-component {className} {eigenClass}" data-deca="adresveld" {...rest}>
  <div class="adresveld" style="width:100%">
  <div class="veld adresveld__straat">
  <label class="veld__label" for="av-straat">Straat en huisnummer</label>
  <input class="invoer" id="av-straat" value="Oude Boteringestraat 42">
  </div>
  <div class="veld">
  <label class="veld__label" for="av-postcode">Postcode</label>
  <input class="invoer" id="av-postcode" value="9712 GL">
  </div>
  <div class="veld">
  <label class="veld__label" for="av-plaats">Plaats</label>
  <input class="invoer" id="av-plaats" value="Groningen">
  </div>
  </div>
</div>
