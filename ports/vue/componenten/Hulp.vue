<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulp.json. -->
<script>
export const meta = {
  "id": "hulp",
  "naam": "HulpPaneel",
  "categorie": "Vensters en context",
  "wat": "Niet-modaal zijpaneel met korte uitleg en uitklapbare lange uitleg; onderaan versie en status van de tekst, hoogstens drie gerelateerde pagina's en Was deze uitleg nuttig? (HULP-8).",
  "props": "open, onOpenChange, titel, kort, uitgebreid, terugNaar, meta, gerelateerd, terugkoppeling",
  "standaard": "Paneel dat inschuift",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="hulp">
    <div class="hulp" role="note">
    <strong style="display:flex;align-items:center;gap:.35rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>Zo werkt de btw-berekening</strong>
    <span>Het tarief komt uit de artikelregel. Ontbreekt het, dan gebruikt DecaUI het tarief van de relatie en meldt dat.</span>
    <a href="#" style="color:inherit;text-decoration:underline;font-weight:600">Meer uitleg</a>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("hulp", root.value));
onBeforeUnmount(() => opruimen("hulp", root.value));
</script>
