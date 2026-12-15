/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/invoerveld.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "invoerveld",
  "naam": "Invoerveld",
  "categorie": "Formulieren en invoer",
  "wat": "Tekstveld met label, hulptekst, fout en invoergroep voor voor-/achtervoegsel.",
  "props": "label, hulptekst, fout, voorvoegsel, nasuffix",
  "standaard": "Groeiende onderlijn",
  "accent": "Verloopring bij focus",
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Invoerveld — Formulieren en invoer. */
export default class Invoerveld extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="invoerveld"
      {{levenscyclus "invoerveld"}}
    >
      <div class="demo demo--vol" style="max-width:20rem">
      <div class="veld">
      <label class="veld__label" for="iv-rel">Relatienummer</label>
      <input class="invoer" id="iv-rel" value="REL-2026-0184">
      <div class="veld__hulp">U vindt dit nummer op de factuur.</div>
      </div>
      <div class="veld">
      <label class="veld__label" for="iv-zoek">Zoeken</label>
      <div class="veld__omhulsel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="invoer invoer--met-icoon" id="iv-zoek" placeholder="Naam of nummer"></div>
      </div>
      </div>
    </div>
  </template>
}
