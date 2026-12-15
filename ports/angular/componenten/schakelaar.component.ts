// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/schakelaar.json.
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

export const SCHAKELAAR_META = {
  "id": "schakelaar",
  "naam": "Schakelaar",
  "categorie": "Formulieren en invoer",
  "wat": "<button role=\"switch\"> met aria-checked; de hele rij is de knop (44px), stand ook als tekst Aan/Uit. Variant Standtekst die meeschuift.",
  "props": "label, aan, onWijzig, uitleg, standTekst, disabled, bezig, indeling",
  "standaard": "Standtekst die meeschuift",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Schakelaar — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-schakelaar",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="schakelaar">
      <div style="display:grid;gap:.2rem;width:100%">
      <label class="schakelaar">
      <input type="checkbox" checked>
      <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
      <span>Meldingen bij een nieuwe mutatie</span>
      <span class="schakelaar__stand" data-stand>Aan</span>
      </label>
      <label class="schakelaar">
      <input type="checkbox">
      <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
      <span>Automatisch boeken</span>
      <span class="schakelaar__stand" data-stand>Uit</span>
      </label>
      </div>
    </div>
  `,
})
export class SchakelaarComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("schakelaar", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("schakelaar", this.root.nativeElement);
  }
}
