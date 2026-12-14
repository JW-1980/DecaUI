<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sorteerbaar.json. -->
<script>
export const meta = {
  "id": "sorteerbaar",
  "naam": "Sorteerbaar",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk.",
  "props": "rijen, kolommen, begin, zoek, zoekLabel, filters, actieveFilters, afdrukken",
  "standaard": "FLIP-sortering",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="sorteerbaar">
    <div class="demo demo--vol" style="max-width:16rem">
    <div class="veld">
    <label class="veld__label" for="sr-op">Sorteren op</label>
    <select class="select" id="sr-op">
    <option value="datum">Datum, nieuwste eerst</option>
    <option value="bedrag">Bedrag, hoogste eerst</option>
    <option value="naam">Naam, A–Z</option>
    </select>
    </div>
    <ol data-lijst style="display:grid;gap:.25rem;font-size:.78rem;list-style:none"></ol>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("sorteerbaar", root.value));
onBeforeUnmount(() => opruimen("sorteerbaar", root.value));
</script>
