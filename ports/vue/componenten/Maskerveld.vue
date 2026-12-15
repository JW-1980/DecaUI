<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/maskerveld.json. -->
<script>
export const meta = {
  "id": "maskerveld",
  "naam": "Maskerveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in nummer-notatie.ts (KEUZE-1-C6 in BESLUITEN-FISCAAL.md); VIES alleen via de aanroeper.",
  "props": "soort, waarde, onWaarde, vies, onControleerVies",
  "standaard": "Spookmasker met resterende tekens",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="maskerveld">
    <div class="demo demo--vol">
    <div class="maskerveld" data-masker>
    <input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 1"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 2"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 3"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 4">
    </div>
    <div class="veld__hulp" data-melding>Vier tekens van de controlecode.</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("maskerveld", root.value));
onBeforeUnmount(() => opruimen("maskerveld", root.value));
</script>
