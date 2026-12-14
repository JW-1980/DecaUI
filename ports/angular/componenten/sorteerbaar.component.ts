// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sorteerbaar.json.
import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewEncapsulation,
} from "@angular/core";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const SORTEERBAAR_META = {
  "id": "sorteerbaar",
  "naam": "Sorteerbaar",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Hangt sortering en een optioneel zoekfilter aan één tabel; zonder zoek geen werkbalk.",
  "props": "rijen, kolommen, begin, zoek, zoekLabel, filters, actieveFilters, afdrukken",
  "standaard": "FLIP-sortering",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Sorteerbaar — Lijsten, tabellen en paginering.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-sorteerbaar",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="port-component {{ className }}" data-deca="sorteerbaar">
      <div class="demo demo--vol" style="max-width:16rem">
      <div class="veld">
      <label class="veld__label" for="sr-op">Sorteren op</label>
      <select class="select" id="sr-op">
      <option value="datum">Datum, nieuwste eerst</option>
      <option value="bedrag">Bedrag, hoogste eerst</option>
      <option value="naam">Naam, A–Z</option>
      </select>
      </div>
      <ol data-lijst style="display:grid;gap:.25rem;font-size:.78rem;list-style:none"></ol>
      </div>
    </div>
  `,
})
export class SorteerbaarComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  constructor(private readonly element: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    initialiseer("sorteerbaar", this.element.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("sorteerbaar", this.element.nativeElement);
  }
}
