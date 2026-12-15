/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/veldgroep.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "veldgroep",
  "naam": "Veldgroep",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "fieldset met legend, hulptekst en groepsfout (VeldFout), beide via aria-describedby; kolommen per containerbreedte.",
  "props": "legenda, verborgenLegenda, beschrijving, fout, kolommen, uitgeschakeld, variant",
  "standaard": "Inklapbare groep",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Veldgroep — Formulier- en weergavebouwstenen. */
export default class Veldgroep extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="veldgroep"
      {{levenscyclus "veldgroep"}}
    >
      <fieldset class="veldgroep veldgroep--2" style="width:100%;border:0;padding:0;margin:0">
      <legend class="veld__label" style="margin-bottom:.4rem;font-size:.8125rem;font-weight:600">Periode</legend>
      <div class="veld"><label class="veld__label" for="vg-1">Van</label><input class="invoer" id="vg-1" value="01-01-2026"></div>
      <div class="veld"><label class="veld__label" for="vg-2">Tot en met</label><input class="invoer" id="vg-2" value="31-03-2026"></div>
      </fieldset>
    </div>
  </template>
}
