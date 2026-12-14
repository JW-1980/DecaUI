/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datatabel.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "datatabel",
  "naam": "DataTabel",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Volledig geconfigureerde rapporttabel: kolomkeuze, sorteren, filters, paginering, zebra.",
  "props": "titel, kolommen, rijen, instellingen, onWijzig",
  "standaard": "Selectie met lopende som",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** DataTabel — Lijsten, tabellen en paginering. */
export default class Datatabel extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="datatabel"
      {{levenscyclus "datatabel"}}
    >
      <div class="tabelscroller" style="width:100%">
      <table class="tabel tabel--zebra">
      <thead><tr><th>Mutatie</th><th>Status</th><th class="num">Bedrag</th><th></th></tr></thead>
      <tbody>
      <tr><td>2026-0412 · Bakkerij</td><td><span class="statuslabel statuslabel--succes"><span class="statuslabel__stip"></span>Betaald</span></td><td class="num">€ 84,50</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
      <tr><td>2026-0413 · Studio Noord</td><td><span class="statuslabel statuslabel--aandacht"><span class="statuslabel__stip"></span>Open</span></td><td class="num">€ 1.250,00</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
      <tr><td>2026-0414 · Van Zant</td><td><span class="statuslabel statuslabel--kritiek"><span class="statuslabel__stip"></span>Achterstallig</span></td><td class="num">€ 2.180,00</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
      </tbody>
      </table>
      </div>
    </div>
  </template>
}
