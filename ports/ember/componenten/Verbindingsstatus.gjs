/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/verbindingsstatus.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "verbindingsstatus",
  "naam": "Verbindingsstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding.",
  "props": "stand, tekst, live",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": true
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Verbindingsstatus — Statusbalkonderdelen. */
export default class Verbindingsstatus extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="verbindingsstatus"
      {{levenscyclus "verbindingsstatus"}}
    >
      <div class="demo demo--vol">
      <div class="statusbalk" style="border-radius:8px;width:100%">
      <span class="statusitem" data-verbinding><span class="statusitem__stip"></span><span data-tekst>Online</span></span>
      <button class="knop knop--tekst" style="font-size:.68rem;min-height:1.8rem" data-wissel>Simuleer offline</button>
      </div>
      <div class="veld__hulp">Offline verandert de status, niet de inhoud: u kunt blijven werken.</div>
      </div>
    </div>
  </template>
}
