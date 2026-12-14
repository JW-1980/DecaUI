<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekkeuze.json. -->
<script>
export const meta = {
  "id": "zoekkeuze",
  "naam": "Zoekkeuze",
  "categorie": "Formulieren en invoer",
  "wat": "Combobox met zoeken: typen filtert, pijltjes kiezen, Enter bevestigt, Esc sluit.",
  "props": "label, opties, waarde, onChange, geenResultaat, max, onGetypt (vrije tekst naast suggesties; optie met vrij)",
  "standaard": "Zwevende lijst met contactschaduw",
  "accent": null,
  "heeftGedrag": true
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="zoekkeuze">
    <div class="veld zoekkeuze" style="width:100%;max-width:18rem">
    <label class="veld__label" for="zk-in">Relatie</label>
    <input class="invoer" id="zk-in" role="combobox" aria-expanded="false" aria-controls="zk-lijst" aria-autocomplete="list" placeholder="Typ een naam…" autocomplete="off">
    <ul class="zoekkeuze__lijst" id="zk-lijst" role="listbox" hidden></ul>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("zoekkeuze", root.value));
onBeforeUnmount(() => opruimen("zoekkeuze", root.value));
</script>
