<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aantal.json. -->
<script>
export const meta = {
  "id": "aantal",
  "naam": "Aantal",
  "categorie": "Weergave van getallen",
  "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
  "props": "waarde, decimalen",
  "standaard": "Plus één",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="aantal">
    <div class="demo demo--vol">
    <div class="demo__rij" style="gap:1.2rem">
    <span class="aantal" style="font-size:1.25rem">12<span class="aantal__eenheid">stuks</span></span>
    <span class="aantal">1.284<span class="aantal__eenheid">mutaties</span></span>
    </div>
    <div class="veld__hulp">Eenheid met vaste spatie, ook voor de schermlezer.</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("aantal", root.value));
onBeforeUnmount(() => opruimen("aantal", root.value));
</script>
