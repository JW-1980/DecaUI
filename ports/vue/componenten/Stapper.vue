<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/stapper.json. -->
<script>
export const meta = {
  "id": "stapper",
  "naam": "Stapper",
  "categorie": "Meerstapsformulieren",
  "wat": "Stapnavigatie met aria-current, vinkjes en drie varianten.",
  "props": "stappen, huidig, label, onKies, vrijKiesbaar, afgerond, variatie",
  "standaard": "Vloeiende verbindingslijn",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="stapper">
    <div class="demo demo--vol">
    <ol class="stapper">
    <li class="stapper__stap stapper__stap--klaar"><span class="stapper__bol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Relatie</li>
    <li class="stapper__lijn"></li>
    <li class="stapper__stap stapper__stap--actief"><span class="stapper__bol">2</span>Bedrag</li>
    <li class="stapper__lijn"></li>
    <li class="stapper__stap"><span class="stapper__bol">3</span>Boeken</li>
    </ol>
    <div class="veld__hulp">Stap 2 van 3 · u kunt altijd terug.</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("stapper", root.value));
onBeforeUnmount(() => opruimen("stapper", root.value));
</script>
