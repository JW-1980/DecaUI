<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/afbeelding.json. -->
<script>
export const meta = {
  "id": "afbeelding",
  "naam": "Afbeelding",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Vast kader met verhouding en object-fit; verplichte alt of expliciet decoratief; terugval met Opnieuw proberen; met bijschrift een figure.",
  "props": "src, alt/decoratief, verhouding, pasIn, terugval, bijschrift",
  "standaard": "Terugval met herstel",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="afbeelding">
    <figure class="afbeelding" style="width:100%;margin:0">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>
    <figcaption>Bijlage · scan van de factuur</figcaption>
    </figure>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("afbeelding", root.value));
onBeforeUnmount(() => opruimen("afbeelding", root.value));
</script>
