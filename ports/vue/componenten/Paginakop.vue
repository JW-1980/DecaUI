<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/paginakop.json. -->
<script>
export const meta = {
  "id": "paginakop",
  "naam": "Paginakop",
  "categorie": "Basisbediening",
  "wat": "Paginakop met één titel, korte intro, acties en optionele hulp.",
  "props": "titel, intro, introMeer (§12e), acties, hulp",
  "standaard": "Kop die bij scrollen loskomt",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="paginakop">
    <div class="paginakop" style="width:100%">
    <a class="paginakop__terug" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>Bankmutaties</a>
    <div class="paginakop__rij">
    <div>
    <div class="paginakop__titel">Mutatie 2026-0412</div>
    <div class="paginakop__onder">ING · 14 maart 2026</div>
    </div>
    <span class="statuslabel statuslabel--aandacht"><span class="statuslabel__stip"></span>Te beoordelen</span>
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
onMounted(() => initialiseer("paginakop", root.value));
onBeforeUnmount(() => opruimen("paginakop", root.value));
</script>
