// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedragveld.json.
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

export const BEDRAGVELD_META = {
  "id": "bedragveld",
  "naam": "Bedragveld",
  "categorie": "Formulieren en invoer",
  "wat": "Bedrag in NL-notatie met niet-bewerkbaar €; normaliseert een ondubbelzinnige punt bij blur.",
  "props": "waarde, onWijzig, onGelezen, decimalen, valuta",
  "standaard": "Duizendtallen tijdens typen",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Bedragveld — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-bedragveld",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="bedragveld">
      <div class="veld" style="width:100%;max-width:14rem">
      <label class="veld__label" for="bv-bedrag">Bedrag</label>
      <div class="veld__omhulsel">
      <input class="invoer" id="bv-bedrag" inputmode="decimal" value="1.234,56" style="padding-left:1.6rem;text-align:right;padding-right:2.4rem">
      <span style="position:absolute;left:.65rem;pointer-events:none;color:var(--on-surface-variant);font-size:.85rem">€</span>
      <span class="veld__eenheid">EUR</span>
      </div>
      <div class="veld__hulp" data-uitleg>Plakken mag: € 1.234,56 of 1,234.56.</div>
      </div>
    </div>
  `,
})
export class BedragveldComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("bedragveld", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("bedragveld", this.root.nativeElement);
  }
}
