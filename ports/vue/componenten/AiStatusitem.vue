<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/ai-statusitem.json. -->
<script>
export const meta = {
  "id": "ai-statusitem",
  "naam": "AiStatusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "De AI-samenvatting als koppeling en de voortgangschip met vulling tijdens het installeren (Vullende chip).",
  "props": "samenvatting, voortgang",
  "standaard": "Vullende chip",
  "accent": "Klaar-moment",
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="ai-statusitem">
    <div class="statusbalk" style="border-radius:8px;width:100%">
    <span class="ai-statusitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z"/></svg>AI leest 3 facturen</span>
    <span class="statusitem" style="margin-left:auto">u kunt doorwerken</span>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("ai-statusitem", root.value));
onBeforeUnmount(() => opruimen("ai-statusitem", root.value));
</script>
