<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datatabel.json. -->
<script>
export const meta = {
  "id": "datatabel",
  "naam": "DataTabel",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters, paginering, zebra.",
  "props": "titel, kolommen, rijen, instellingen, onWijzig",
  "standaard": "Selectie met lopende som",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="datatabel">
    <div class="tabelscroller" style="width:100%">
    <table class="tabel tabel--zebra">
    <thead><tr><th>Mutatie</th><th>Status</th><th class="num">Bedrag</th><th></th></tr></thead>
    <tbody>
    <tr><td>2026-0412 · Bakkerij</td><td><span class="statuslabel statuslabel--succes"><span class="statuslabel__stip"></span>Betaald</span></td><td class="num">€ 84,50</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
    <tr><td>2026-0413 · Studio Noord</td><td><span class="statuslabel statuslabel--aandacht"><span class="statuslabel__stip"></span>Open</span></td><td class="num">€ 1.250,00</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
    <tr><td>2026-0414 · Van Zant</td><td><span class="statuslabel statuslabel--kritiek"><span class="statuslabel__stip"></span>Achterstallig</span></td><td class="num">€ 2.180,00</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
    </tbody>
    </table>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("datatabel", root.value));
onBeforeUnmount(() => opruimen("datatabel", root.value));
</script>
