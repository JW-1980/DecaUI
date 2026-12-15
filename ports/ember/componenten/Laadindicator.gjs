/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/laadindicator.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "laadindicator",
  "naam": "Laadindicator",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Ring met role=\"status\" en label; verschijnt na 400 ms; stil bij prefers-reduced-motion en html.animaties-uit.",
  "props": "label, grootte, inline, toon, zichtbaarLabel, vertraging, blok",
  "standaard": "Zachte staart",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Laadindicator — Formulier- en weergavebouwstenen. */
export default class Laadindicator extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="laadindicator"
      {{levenscyclus "laadindicator"}}
    >
      <div class="demo demo--vol">
      <div class="laadindicator"><span class="laadindicator__ring"></span>Mutaties ophalen…</div>
      <div class="laadindicator" style="font-size:.75rem"><span class="laadindicator__ring" style="width:.8rem;height:.8rem"></span>Bezig met controleren</div>
      <div class="veld__hulp">De tekst staat naast de ring, nooit alleen de ring.</div>
      </div>
    </div>
  </template>
}
