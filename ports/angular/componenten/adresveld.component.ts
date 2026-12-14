// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/adresveld.json.
import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewChild,
  ViewEncapsulation,
} from "@angular/core";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const ADRESVELD_META = {
  "id": "adresveld",
  "naam": "Adresveld",
  "categorie": "Formulieren en invoer",
  "wat": "Samengestelde invoer voor een Nederlands adres: postcode, huisnummer, toevoeging, straat en plaats. Geen eigen postcodevalidatie en geen buitenlandse adreslogica; fouten per deel of voor de groep.",
  "props": "waarde, onWijzig, label, hulptekst, fout, fouten, alleenLezen, uitgeschakeld",
  "standaard": "Live envelopvoorbeeld",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Adresveld — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-adresveld",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="adresveld">
      <div class="adresveld" style="width:100%">
      <div class="veld adresveld__straat">
      <label class="veld__label" for="av-straat">Straat en huisnummer</label>
      <input class="invoer" id="av-straat" value="Oude Boteringestraat 42">
      </div>
      <div class="veld">
      <label class="veld__label" for="av-postcode">Postcode</label>
      <input class="invoer" id="av-postcode" value="9712 GL">
      </div>
      <div class="veld">
      <label class="veld__label" for="av-plaats">Plaats</label>
      <input class="invoer" id="av-plaats" value="Groningen">
      </div>
      </div>
    </div>
  `,
})
export class AdresveldComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("adresveld", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("adresveld", this.root.nativeElement);
  }
}
