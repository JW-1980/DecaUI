<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzelijst.json. -->
<script>
export const meta = {
  "id": "keuzelijst",
  "naam": "Keuzelijst",
  "categorie": "Formulieren en invoer",
  "wat": "Native select met label, hulp, fout en optgroups.",
  "props": "opties (waarde, label, uitgeschakeld, groep), native selectattributen",
  "standaard": "Draaiende pijl",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="keuzelijst">
    <div class="veld" style="width:100%;max-width:20rem">
    <label class="veld__label" for="kl-gb">Grootboekrekening</label>
    <select class="select" id="kl-gb">
    <option>4400 · Crediteuren</option>
    <option>4700 · Inkopen kantoor</option>
    <option>8100 · Rente en bankkosten</option>
    </select>
    <div class="veld__hulp">De laatste keuze staat bovenaan.</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("keuzelijst", root.value));
onBeforeUnmount(() => opruimen("keuzelijst", root.value));
</script>
