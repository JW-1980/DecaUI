<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdveld.json. -->
<script>
export const meta = {
  "id": "tijdveld",
  "naam": "Tijdveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "uu:mm in 24-uursnotatie met masker, normaliseren bij verlaten, min/max en stappen met pijltoetsen; hulpbron tijd-invoer.ts.",
  "props": "waarde, onWijzig, onGelezen, min, max, stap",
  "standaard": "Uitgesproken tijd",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="tijdveld">
    <div class="veld" style="width:100%;max-width:13rem">
    <label class="veld__label" for="tv-tijd">Tijd</label>
    <input class="invoer" id="tv-tijd" type="time" value="14:30">
    <div class="veld__hulp" data-gesproken>Half drie 's middags</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("tijdveld", root.value));
onBeforeUnmount(() => opruimen("tijdveld", root.value));
</script>
