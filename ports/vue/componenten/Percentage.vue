<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/percentage.json. -->
<script>
export const meta = {
  "id": "percentage",
  "naam": "Percentage",
  "categorie": "Weergave van getallen",
  "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
  "props": "waarde, decimalen",
  "standaard": "Met minibalk",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="percentage">
    <div class="demo demo--vol">
    <div class="demo__rij" style="gap:1.4rem">
    <span class="percentage percentage--op">+4,2%</span>
    <span class="percentage percentage--neer">−1,8%</span>
    <span class="percentage">0,0%</span>
    </div>
    <div class="veld__hulp">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("percentage", root.value));
onBeforeUnmount(() => opruimen("percentage", root.value));
</script>
