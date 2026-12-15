/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/invoerraster.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "invoerraster",
  "naam": "Invoerraster",
  "categorie": "Formulieren en invoer",
  "wat": "Bewerkbare regels in de bestaande Tabel: kolomdefinities kiezen tekst, aantal, bedrag, keuze of alleen tonen. Met toevoegen, verwijderen, fout per cel, lege toestand, laden, fout, alleen-lezen en de kaartvariant op 320 px. Rekent niets zelf; de totaalregel komt uit de rekenkern.",
  "props": "caption, kolommen, regels, onWijzig, onToevoegen, onVerwijderen, fouten, totaal, alleenLezen, uitgeschakeld, laden, fout",
  "standaard": "Focusrij en kolomlicht",
  "accent": null,
  "heeftGedrag": false
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Invoerraster — Formulieren en invoer. */
export default class Invoerraster extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="invoerraster"
      {{levenscyclus "invoerraster"}}
    >
      <div class="invoerraster" style="width:100%">
      <div class="veld"><label class="veld__label" for="ir-1">Ordernummer</label><input class="invoer" id="ir-1" value="PO-2026-0081"></div>
      <div class="veld"><label class="veld__label" for="ir-2">Orderdatum</label><input class="invoer" id="ir-2" value="14-03-2026"></div>
      <div class="veld"><label class="veld__label" for="ir-3">Leverancier</label><input class="invoer" id="ir-3" value="Studio Noord"></div>
      <div class="veld"><label class="veld__label" for="ir-4">Kostenplaats</label><input class="invoer" id="ir-4" value="Marketing"></div>
      </div>
    </div>
  </template>
}
