<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/verbindingsstatus.json. -->
<script>
export const meta = {
  "id": "verbindingsstatus",
  "naam": "Verbindingsstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding.",
  "props": "stand, tekst, live",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="verbindingsstatus">
    <div class="demo demo--vol">
    <div class="statusbalk" style="border-radius:8px;width:100%">
    <span class="statusitem" data-verbinding><span class="statusitem__stip"></span><span data-tekst>Online</span></span>
    <button class="knop knop--tekst" style="font-size:.68rem;min-height:1.8rem" data-wissel>Simuleer offline</button>
    </div>
    <div class="veld__hulp">Offline verandert de status, niet de inhoud: u kunt blijven werken.</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("verbindingsstatus", root.value));
onBeforeUnmount(() => opruimen("verbindingsstatus", root.value));
</script>
