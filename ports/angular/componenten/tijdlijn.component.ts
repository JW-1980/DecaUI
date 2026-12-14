// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdlijn.json.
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

export const TIJDLIJN_META = {
  "id": "tijdlijn",
  "naam": "Tijdlijn",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Gebeurtenissen in tijdsvolgorde met uitklapbare details (standaard Uitklapbare details).",
  "props": "gebeurtenissen, label, volgorde",
  "standaard": "Uitklapbare details",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Tijdlijn — Register van handelingen: revisie, ongedaan maken en terugdraaien.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-tijdlijn",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="tijdlijn">
      <ul class="tijdlijn" style="width:100%">
      <li><span class="tijdlijn__tijd">14:05</span><span>Kostenplaats gewijzigd</span><span class="tijdlijn__dot tijdlijn__dot--nu"></span></li>
      <li><span class="tijdlijn__tijd">09:12</span><span>Factuur gekoppeld</span><span class="tijdlijn__dot"></span></li>
      <li><span class="tijdlijn__tijd">12 mrt</span><span>Bedrag gecorrigeerd</span><span class="tijdlijn__dot"></span></li>
      <li><span class="tijdlijn__tijd">08 mrt</span><span>Mutatie geïmporteerd</span><span class="tijdlijn__dot"></span></li>
      </ul>
    </div>
  `,
})
export class TijdlijnComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("tijdlijn", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("tijdlijn", this.root.nativeElement);
  }
}
