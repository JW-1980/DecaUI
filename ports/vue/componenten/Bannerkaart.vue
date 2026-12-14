<!-- Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bannerkaart.json. -->
<script>
export const meta = {
  "id": "bannerkaart",
  "naam": "BannerKaart",
  "categorie": "AI en begeleiding",
  "wat": "Advertentiekaart met plaatshouderbeeld, actie en uitleg.",
  "props": "id, label, titel, afbeelding, actie*, uitleg, onDismiss",
  "standaard": "Uitleg die openvouwt",
  "accent": null,
  "heeftGedrag": false
};
</script>

<template>
  <div ref="root" class="port-component" :class="className" v-bind="$attrs" data-deca="bannerkaart">
    <div class="bannerkaart" style="width:100%">
    <span class="chip d-chip d-chip--merk" style="align-self:start">Nieuw</span>
    <div class="bannerkaart__titel">Btw-aangifte in één keer</div>
    <div class="bannerkaart__tekst">DecaUI vult de aangifte voor uit uw boekingen en laat zien waar het bedrag vandaan komt.</div>
    <div><button class="knop knop--primair" style="min-height:2.3rem;font-size:.76rem">Zo werkt het</button></div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { initialiseer, opruimen } from "../../js/index.mjs";

defineOptions({ inheritAttrs: false });
defineProps({ className: { type: String, default: "" } });

const root = ref(null);
onMounted(() => initialiseer("bannerkaart", root.value));
onBeforeUnmount(() => opruimen("bannerkaart", root.value));
</script>
