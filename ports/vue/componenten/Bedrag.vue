<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedrag.json. -->
<script>
export const meta = {
  "id": "bedrag",
  "naam": "Bedrag",
  "categorie": "Weergave van getallen",
  "wat": "Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën.",
  "props": "waarde, teken, variant, valuta",
  "standaard": "Oplichten bij wijziging",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="bedrag">
    <div class="demo demo--vol">
    <div class="bedrag bedrag--groot">€ 12.480,50</div>
    <div class="demo__rij">
    <span class="bedrag">€ 84,50</span>
    <span class="bedrag bedrag--negatief">− € 1.250,00</span>
    <span class="bedrag"><span class="bedrag__valuta">EUR</span>312,40</span>
    </div>
    <div class="veld__hulp">Bedragen staan met tabelcijfers, nooit in monospace.</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("bedrag", root.value));
onBeforeUnmount(() => opruimen("bedrag", root.value));
</script>
