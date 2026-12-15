// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/tijdveld.json.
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

export const TIJDVELD_META = {
  "id": "tijdveld",
  "naam": "Tijdveld",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "uu:mm in 24-uursnotatie met masker, normaliseren bij verlaten, min/max en stappen met pijltoetsen; hulpbron tijd-invoer.ts.",
  "props": "waarde, onWijzig, onGelezen, min, max, stap",
  "standaard": "Uitgesproken tijd",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Tijdveld — Formulier- en weergavebouwstenen.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-tijdveld",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="tijdveld">
      <div class="veld" style="width:100%;max-width:13rem">
      <label class="veld__label" for="tv-tijd">Tijd</label>
      <input class="invoer" id="tv-tijd" type="time" value="14:30">
      <div class="veld__hulp" data-gesproken>Half drie 's middags</div>
      </div>
    </div>
  `,
})
export class TijdveldComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("tijdveld", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("tijdveld", this.root.nativeElement);
  }
}
