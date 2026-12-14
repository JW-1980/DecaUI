<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzekaarten.json. -->
<script>
export const meta = {
  "id": "keuzekaarten",
  "naam": "Keuzekaarten",
  "categorie": "Formulieren en invoer",
  "wat": "Radiogroep als kaarten, met fieldset/legend en native radio's.",
  "props": "legenda, naam, keuzes, waarde, onChange, kolommen",
  "standaard": "Vinkje dat zich tekent",
  "accent": "Gekozen kaart naar voren",
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="keuzekaarten">
    <fieldset class="keuzekaarten" style="width:100%">
    <legend class="veld__label" style="margin-bottom:.4rem">Soort relatie</legend>
    <label class="keuzekaart">
    <input type="radio" name="kk-soort" value="zakelijk" checked>
    <span class="keuzerondje"></span>
    <span class="keuzekaart__tekst"><b>Zakelijk</b><span>Met btw-nummer en KvK</span></span>
    </label>
    <label class="keuzekaart">
    <input type="radio" name="kk-soort" value="particulier">
    <span class="keuzerondje"></span>
    <span class="keuzekaart__tekst"><b>Particulier</b><span>Zonder btw, wel factuur</span></span>
    </label>
    </fieldset>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("keuzekaarten", root.value));
onBeforeUnmount(() => opruimen("keuzekaarten", root.value));
</script>
