<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/voortgangsbalk.json. -->
<script>
export const meta = {
  "id": "voortgangsbalk",
  "naam": "Voortgangsbalk",
  "categorie": "Meerstapsformulieren",
  "wat": "Voortgang met role=progressbar; onbepaald zonder totaal.",
  "props": "label, percentage, waardetekst, grootte, streepjes, toon",
  "standaard": "Aandacht bij bijna vol",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="voortgangsbalk">
    <div class="demo demo--vol" style="max-width:20rem">
    <div class="voortgang">
    <div class="voortgang__kop"><span>Bestand verwerken</span><span data-pct>40%</span></div>
    <div class="voortgang__spoor"><div class="voortgang__vulling" data-vulling style="width:40%"></div></div>
    </div>
    <div class="voortgang">
    <div class="voortgang__kop"><span>Controle</span><span>Klaar</span></div>
    <div class="voortgang__spoor"><div class="voortgang__vulling voortgang__vulling--succes" style="width:100%"></div></div>
    </div>
    <button class="knop knop--secundair" style="font-size:.72rem;min-height:2.2rem" data-verder><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>10% erbij</button>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("voortgangsbalk", root.value));
onBeforeUnmount(() => opruimen("voortgangsbalk", root.value));
</script>
