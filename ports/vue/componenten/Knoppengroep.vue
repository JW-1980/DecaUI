<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knoppengroep.json. -->
<script>
export const meta = {
  "id": "knoppengroep",
  "naam": "Knoppengroep / Knoppenrij",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
  "props": "label, opties, waarde, onWijzig, meervoudig, grootte, volleBreedte; uitlijning",
  "standaard": "Glijdende pil",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="knoppengroep">
    <div class="demo demo--vol">
    <div class="knoppengroep" role="group" aria-label="Weergave">
    <button aria-pressed="true">Lijst</button>
    <button aria-pressed="false">Kaarten</button>
    <button aria-pressed="false">Raster</button>
    </div>
    <div class="veld__hulp" data-uit>Weergave: lijst</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("knoppengroep", root.value));
onBeforeUnmount(() => opruimen("knoppengroep", root.value));
</script>
