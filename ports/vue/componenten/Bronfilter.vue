<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bronfilter.json. -->
<script>
export const meta = {
  "id": "bronfilter",
  "naam": "Bronfilter",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
  "props": "actief, onWijzig, tellers, paneelId",
  "standaard": "Markering glijdt naar de bron",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="bronfilter">
    <div class="demo demo--vol">
    <div class="bronfilter" data-bron>
    <button class="filterchip" aria-pressed="true">Alles</button>
    <button class="filterchip" aria-pressed="false">Bank</button>
    <button class="filterchip" aria-pressed="false">AI</button>
    <button class="filterchip" aria-pressed="false">Handmatig</button>
    </div>
    <div class="veld__hulp" data-uit>Alle herkomsten</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("bronfilter", root.value));
onBeforeUnmount(() => opruimen("bronfilter", root.value));
</script>
