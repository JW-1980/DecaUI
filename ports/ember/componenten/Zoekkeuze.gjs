/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/zoekkeuze.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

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

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Zoekkeuze — Formulieren en invoer. */
export default class Zoekkeuze extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="zoekkeuze"
      {{levenscyclus "zoekkeuze"}}
    >
      <div class="veld zoekkeuze" style="width:100%;max-width:18rem">
      <label class="veld__label" for="zk-in">Relatie</label>
      <input class="invoer" id="zk-in" role="combobox" aria-expanded="false" aria-controls="zk-lijst" aria-autocomplete="list" placeholder="Typ een naam…" autocomplete="off">
      <ul class="zoekkeuze__lijst" id="zk-lijst" role="listbox" hidden></ul>
      </div>
    </div>
  </template>
}
