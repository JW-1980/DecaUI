<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kalender.json. -->
<script>
export const meta = {
  "id": "kalender",
  "naam": "Kalender",
  "categorie": "Formulieren en invoer",
  "wat": "Maandraster met roosternavigatie (pijltjes, Home/End, Page Up/Down, Shift voor een jaar), één tabstop, aria-selected, aria-current=\"date\", grenzen met aria-disabled, termijnen in de toegankelijke naam. Variant Gekozen dag groeit in.",
  "props": "waarde, onKies, min, max, termijnen, weeknummers, vandaag, autoFocus",
  "standaard": "Gekozen dag groeit in",
  "accent": "Maand schuift in de bladerrichting",
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="kalender">
    <div class="kalender" data-kalender></div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("kalender", root.value));
onBeforeUnmount(() => opruimen("kalender", root.value));
</script>
