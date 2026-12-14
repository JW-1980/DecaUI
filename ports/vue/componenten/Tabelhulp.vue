<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tabelhulp.json. -->
<script>
export const meta = {
  "id": "tabelhulp",
  "naam": "SorteerKop / TabelWerkbalk / TabelGeenResultaat",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Sorteerbare kop met aria-sort, filterpaneel en afdrukken, lege filtertoestand.",
  "props": "richting, onSorteer, filters, actieveFilters, afdrukken, acties",
  "standaard": "Sorteerkop in drie standen",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="tabelhulp">
    <div class="demo demo--vol">
    <div class="tabelhulp">
    <div class="tabelhulp__filters">
    <button class="filterchip" aria-pressed="true" data-filter>Alles</button>
    <button class="filterchip" aria-pressed="false" data-filter>Openstaand</button>
    <button class="filterchip" aria-pressed="false" data-filter>Betaald</button>
    </div>
    <span data-telling>24 rijen</span>
    </div>
    <div class="demo__rij">
    <button class="knop knop--secundair" style="min-height:2.2rem;font-size:.75rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5"/></svg>Exporteren</button>
    <button class="knop knop--tekst" style="font-size:.75rem">Kolommen</button>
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
onMounted(() => initialiseer("tabelhulp", root.value));
onBeforeUnmount(() => opruimen("tabelhulp", root.value));
</script>
