<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/qr-code.json. -->
<script>
export const meta = {
  "id": "qr-code",
  "naam": "QrCode",
  "categorie": "Meerstapsformulieren",
  "wat": "Een echte QR-code als SVG uit een tekst (qrcode-generator, in de browser gemaakt), altijd zwart op wit met een witte stille zone van vier modules, ook in het donkere thema. Beschrijvende naam voor een schermlezer; past de tekst niet (meer dan 2.331 bytes), dan staat er een melding. Gebouwd voor het sleutelscherm (ONTWERP-REGIE-1, 30-11-2026).",
  "props": "waarde, label, grootte, className; hulpfuncties maakQrModules, qrPad",
  "standaard": "Koppelverloop met stappen",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="qr-code">
    <div class="demo__rij" style="gap:.75rem">
    <div data-qr></div>
    <div style="display:grid;gap:.15rem">
    <span style="font-size:.78rem;font-weight:600">Scan met de app</span>
    <span class="veld__hulp">De code bevat alleen een sleutel, geen gegevens.</span>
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
onMounted(() => initialiseer("qr-code", root.value));
onBeforeUnmount(() => opruimen("qr-code", root.value));
</script>
