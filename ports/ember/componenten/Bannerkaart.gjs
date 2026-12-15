/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bannerkaart.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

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

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** BannerKaart — AI en begeleiding. */
export default class Bannerkaart extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="bannerkaart"
      {{levenscyclus "bannerkaart"}}
    >
      <div class="bannerkaart" style="width:100%">
      <span class="chip d-chip d-chip--merk" style="align-self:start">Nieuw</span>
      <div class="bannerkaart__titel">Btw-aangifte in één keer</div>
      <div class="bannerkaart__tekst">DecaUI vult de aangifte voor uit uw boekingen en laat zien waar het bedrag vandaan komt.</div>
      <div><button class="knop knop--primair" style="min-height:2.3rem;font-size:.76rem">Zo werkt het</button></div>
      </div>
    </div>
  </template>
}
