<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formuliervoet.json. -->
<script>
export const meta = {
  "id": "formuliervoet",
  "naam": "FormulierVoet",
  "categorie": "Basisbediening",
  "wat": "Vaste actiebalk: links secundair, rechts primair.",
  "props": "links, rechts, className",
  "standaard": "Opslaan wordt bevestiging",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="formuliervoet">
    <div class="werkvlak" style="width:100%">
    <div class="veld__hulp">Wijzigingen worden pas bewaard als u opslaat.</div>
    <div class="werkvlak__voet">
    <button class="knop knop--tekst">Annuleren</button>
    <button class="knop knop--secundair">Concept bewaren</button>
    <button class="knop knop--primair">Opslaan</button>
    </div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("formuliervoet", root.value));
onBeforeUnmount(() => opruimen("formuliervoet", root.value));
</script>
