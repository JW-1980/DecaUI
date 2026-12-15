<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/briefdocument.json. -->
<script>
export const meta = {
  "id": "briefdocument",
  "naam": "BriefDocument",
  "categorie": "Documenten en rapporten",
  "wat": "Brief of memo met afzender, geadresseerde, datum en body.",
  "props": "afzender, geadresseerde, datum, onderwerp, logo, voet",
  "standaard": "Verzenden vraagt bevestiging",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="briefdocument">
    <div class="document" style="width:100%">
    <div class="document__watermerk">CONCEPT</div>
    <div class="document__kop">
    <div>
    <div class="document__afzender">Studio Noord</div>
    <div style="font-size:.62rem;color:#6a6c7c">Oude Boteringestraat 42 · Groningen</div>
    </div>
    <div class="document__meta">14-03-2026<br>2026-0412</div>
    </div>
    <div class="document__titel">Aanmaning openstaande factuur</div>
    <p class="document__alinea">Beste heer De Vries,</p>
    <p class="document__alinea">Op 28 februari is factuur 2026-0398 vervallen. Wij verzoeken u het bedrag van € 84,50 binnen veertien dagen te voldoen.</p>
    <p class="document__alinea">Met vriendelijke groet,<br>Studio Noord</p>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("briefdocument", root.value));
onBeforeUnmount(() => opruimen("briefdocument", root.value));
</script>
