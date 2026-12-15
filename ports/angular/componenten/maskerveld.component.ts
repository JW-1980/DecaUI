// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/maskerveld.json.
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

export const MASKERVELD_META = {
  "id": "maskerveld",
  "naam": "Maskerveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Nummerveld met vaste notatie voor btw-id (NL), KvK en BSN; regels en bronnen in nummer-notatie.ts (KEUZE-1-C6 in BESLUITEN-FISCAAL.md); VIES alleen via de aanroeper.",
  "props": "soort, waarde, onWaarde, vies, onControleerVies",
  "standaard": "Spookmasker met resterende tekens",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Maskerveld — Formulier- en weergavebouwstenen.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-maskerveld",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="maskerveld">
      <div class="demo demo--vol">
      <div class="maskerveld" data-masker>
      <input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 1"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 2"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 3"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 4">
      </div>
      <div class="veld__hulp" data-melding>Vier tekens van de controlecode.</div>
      </div>
    </div>
  `,
})
export class MaskerveldComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("maskerveld", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("maskerveld", this.root.nativeElement);
  }
}
