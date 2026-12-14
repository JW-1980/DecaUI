<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/periodekiezer.json. -->
<script>
export const meta = {
  "id": "periodekiezer",
  "naam": "Periodekiezer",
  "categorie": "Formulieren en invoer",
  "wat": "Kiest een boekjaar, maand of btw-tijdvak uit de jaren die de aanroeper aanlevert; toont de stand van het jaar (lopend, open, afgesloten) als tekst en pictogram. Rekent geen boekjaren of tijdvakken uit.",
  "props": "soort, waarde, onWijzig, jaren, label, hulptekst, fout, uitgeschakeld, toonStatus, tijdvakSoorten",
  "standaard": "Stapper met glijdend jaartal",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="periodekiezer">
    <div style="display:grid;gap:.5rem;width:100%">
    <div class="periodekiezer" role="group" aria-label="Periode">
    <button type="button" aria-pressed="false">Q1</button>
    <button type="button" aria-pressed="true">Q2</button>
    <button type="button" aria-pressed="false">Q3</button>
    <button type="button" aria-pressed="false">Q4</button>
    </div>
    <div class="veld__hulp">1 april – 30 juni 2026 · 128 mutaties</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("periodekiezer", root.value));
onBeforeUnmount(() => opruimen("periodekiezer", root.value));
</script>
