/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumveld.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "datumveld",
  "naam": "Datumveld",
  "categorie": "Formulieren en invoer",
  "wat": "Datum in dd-mm-jjjj met masker, controle bij verlaten en (besluit KEUZE-1-C8) een kalenderknop die een datumkiezer-dialoog opent; Escape en Annuleren sluiten zonder wijziging.",
  "props": "waarde, onWijzig, onGelezen of ISO-modus iso, onIso (§12e), min, max, kalender (standaard aan)",
  "standaard": "Lezing in gewone taal",
  "accent": null,
  "heeftGedrag": true
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Datumveld — Formulieren en invoer. */
export default class Datumveld extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="datumveld"
      {{levenscyclus "datumveld"}}
    >
      <div class="veld" style="width:100%;max-width:13rem">
      <label class="veld__label" for="dv-datum">Factuurdatum</label>
      <input class="invoer invoer--datum" id="dv-datum" inputmode="numeric" placeholder="dd-mm-jjjj" value="14-03-2026" aria-describedby="dv-hulp">
      <div class="veld__hulp" id="dv-hulp">Vorm: 14-03-2026.</div>
      </div>
    </div>
  </template>
}
