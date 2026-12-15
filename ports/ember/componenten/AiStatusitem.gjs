/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/ai-statusitem.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "ai-statusitem",
  "naam": "AiStatusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "De AI-samenvatting als koppeling en de voortgangschip met vulling tijdens het installeren (Vullende chip).",
  "props": "samenvatting, voortgang",
  "standaard": "Vullende chip",
  "accent": "Klaar-moment",
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** AiStatusitem — Statusbalkonderdelen. */
export default class AiStatusitem extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="ai-statusitem"
      {{levenscyclus "ai-statusitem"}}
    >
      <div class="statusbalk" style="border-radius:8px;width:100%">
      <span class="ai-statusitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z"/></svg>AI leest 3 facturen</span>
      <span class="statusitem" style="margin-left:auto">u kunt doorwerken</span>
      </div>
    </div>
  </template>
}
