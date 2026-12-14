/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzekaarten.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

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

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Keuzekaarten — Formulieren en invoer. */
export default class Keuzekaarten extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="keuzekaarten"
      {{levenscyclus "keuzekaarten"}}
    >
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
}
