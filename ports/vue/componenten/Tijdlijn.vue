<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdlijn.json. -->
<script>
export const meta = {
  "id": "tijdlijn",
  "naam": "Tijdlijn",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard Uitklapbare details).",
  "props": "gebeurtenissen, label, volgorde",
  "standaard": "Uitklapbare details",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="tijdlijn">
    <ul class="tijdlijn" style="width:100%">
    <li><span class="tijdlijn__tijd">14:05</span><span>Kostenplaats gewijzigd</span><span class="tijdlijn__dot tijdlijn__dot--nu"></span></li>
    <li><span class="tijdlijn__tijd">09:12</span><span>Factuur gekoppeld</span><span class="tijdlijn__dot"></span></li>
    <li><span class="tijdlijn__tijd">12 mrt</span><span>Bedrag gecorrigeerd</span><span class="tijdlijn__dot"></span></li>
    <li><span class="tijdlijn__tijd">08 mrt</span><span>Mutatie geïmporteerd</span><span class="tijdlijn__dot"></span></li>
    </ul>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("tijdlijn", root.value));
onBeforeUnmount(() => opruimen("tijdlijn", root.value));
</script>
