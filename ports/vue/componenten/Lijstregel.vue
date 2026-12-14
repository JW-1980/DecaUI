<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/lijstregel.json. -->
<script>
export const meta = {
  "id": "lijstregel",
  "naam": "Lijstregel",
  "categorie": "Formulieren en invoer",
  "wat": "Eén regel in een kaartlijst: label (met optionele subtekst) links, statuslabel of getal rechts, scheidingslijn tussen regels en optioneel een voortgangsbalk. Voor de werkomgevingsdashboards (ONTWERP-CIJFERVELD-B). Rekent niets.",
  "props": "label, subtekst, getal, badge (toon, tekst), voortgang, voortgangLabel, element",
  "standaard": null,
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="lijstregel">
    <div style="width:100%">

    <button class="lijstregel">
    <span class="lijstregel__bol">BD</span>
    <span class="lijstregel__tekst"><b>Bakkerij De Vries</b><span>14 maart · 4400</span></span>
    <span class="lijstregel__waarde">− € 84,50</span>
    </button>
    <button class="lijstregel">
    <span class="lijstregel__bol">SN</span>
    <span class="lijstregel__tekst"><b>Studio Noord</b><span>13 maart · 4700</span></span>
    <span class="lijstregel__waarde">− € 1.250,00</span>
    </button>
    <button class="lijstregel">
    <span class="lijstregel__bol">GG</span>
    <span class="lijstregel__tekst"><b>Gemeente Groningen</b><span>12 maart · 8100</span></span>
    <span class="lijstregel__waarde">− € 312,40</span>
    </button>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("lijstregel", root.value));
onBeforeUnmount(() => opruimen("lijstregel", root.value));
</script>
