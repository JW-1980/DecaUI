// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knoppengroep.json.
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

export const KNOPPENGROEP_META = {
  "id": "knoppengroep",
  "naam": "Knoppengroep / Knoppenrij",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Segmentknop: één keuze (role=\"radiogroup\", één tabstop, pijltoetsen, Home/End) of meerdere (aria-pressed); Knoppenrij is een benoemde groep losse knoppen.",
  "props": "label, opties, waarde, onWijzig, meervoudig, grootte, volleBreedte; uitlijning",
  "standaard": "Glijdende pil",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Knoppengroep / Knoppenrij — Formulier- en weergavebouwstenen.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-knoppengroep",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="knoppengroep">
      <div class="demo demo--vol">
      <div class="knoppengroep" role="group" aria-label="Weergave">
      <button aria-pressed="true">Lijst</button>
      <button aria-pressed="false">Kaarten</button>
      <button aria-pressed="false">Raster</button>
      </div>
      <div class="veld__hulp" data-uit>Weergave: lijst</div>
      </div>
    </div>
  `,
})
export class KnoppengroepComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("knoppengroep", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("knoppengroep", this.root.nativeElement);
  }
}
