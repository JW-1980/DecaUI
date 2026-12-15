<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statusitem.json. -->
<script>
export const meta = {
  "id": "statusitem",
  "naam": "Statusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; span, knop (onClick, met aria-haspopup=\"dialog\") of koppeling (href).",
  "props": "icoon, toon (succes, aandacht, kritiek, info, neutraal), titel, live, onClick, uitgeklapt, href, label, stand",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="statusitem">
    <div class="statusbalk" style="border-radius:8px;width:100%">
    <span class="statusitem"><span class="statusitem__stip"></span>Verbonden</span>
    <span class="statusitem">laatst bewaard 14:05</span>
    <span class="statusitem statusitem--bezig"><span class="statusitem__stip"></span>Bezig…</span>
    <span class="statusitem">v1.0.0</span>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("statusitem", root.value));
onBeforeUnmount(() => opruimen("statusitem", root.value));
</script>
