/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/voortgangsbalk.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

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

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Voortgangsbalk — Meerstapsformulieren. */
export default class Voortgangsbalk extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="voortgangsbalk"
      {{levenscyclus "voortgangsbalk"}}
    >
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
}
