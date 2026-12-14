<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/schakelaar.json. -->
<script>
export const meta = {
  "id": "schakelaar",
  "naam": "Schakelaar",
  "categorie": "Formulieren en invoer",
  "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
  "props": "label, aan, onWijzig, uitleg, standTekst, disabled, bezig, indeling",
  "standaard": "Standtekst die meeschuift",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="schakelaar">
    <div style="display:grid;gap:.2rem;width:100%">
    <label class="schakelaar">
    <input type="checkbox" checked>
    <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
    <span>Meldingen bij een nieuwe mutatie</span>
    <span class="schakelaar__stand" data-stand>Aan</span>
    </label>
    <label class="schakelaar">
    <input type="checkbox">
    <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
    <span>Automatisch boeken</span>
    <span class="schakelaar__stand" data-stand>Uit</span>
    </label>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("schakelaar", root.value));
onBeforeUnmount(() => opruimen("schakelaar", root.value));
</script>
