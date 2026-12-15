<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulpknop.json. -->
<script>
export const meta = {
  "id": "hulpknop",
  "naam": "HulpKnop",
  "categorie": "Vensters en context",
  "wat": "Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder hulpId kiest de app de uitleg van de huidige route uit de gebruikershandleiding.",
  "props": "titel, kort, uitgebreid, label, ariaLabel, compact, icoon",
  "standaard": "Vraagteken wordt sluitkruis",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="hulpknop">
    <div class="demo">
    <div class="demo__rij">
    <span style="font-size:.8125rem">Periode vergrendelen</span>
    <button class="hulpknop" data-hulp aria-expanded="false" aria-label="Uitleg over vergrendelen">?</button>
    </div>
    <div class="hulp" data-paneel hidden>
    <span>Een vergrendelde periode kan alleen door een beheerder worden heropend. Boek eerst alle openstaande posten.</span>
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
onMounted(() => initialiseer("hulpknop", root.value));
onBeforeUnmount(() => opruimen("hulpknop", root.value));
</script>
