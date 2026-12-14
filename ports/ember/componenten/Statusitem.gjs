/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statusitem.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "statusitem",
  "naam": "Statusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; span, knop (onClick, met aria-haspopup=\"dialog\") of koppeling (href).",
  "props": "icoon, toon (succes, aandacht, kritiek, info, neutraal), titel, live, onClick, uitgeklapt, href, label, stand",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Statusitem — Statusbalkonderdelen. */
export default class Statusitem extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="statusitem"
      {{levenscyclus "statusitem"}}
    >
      <div class="statusbalk" style="border-radius:8px;width:100%">
      <span class="statusitem"><span class="statusitem__stip"></span>Verbonden</span>
      <span class="statusitem">laatst bewaard 14:05</span>
      <span class="statusitem statusitem--bezig"><span class="statusitem__stip"></span>Bezig…</span>
      <span class="statusitem">v1.0.0</span>
      </div>
    </div>
  </template>
}
