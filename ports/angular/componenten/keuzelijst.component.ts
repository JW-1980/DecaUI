// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzelijst.json.
import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewEncapsulation,
} from "@angular/core";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const KEUZELIJST_META = {
  "id": "keuzelijst",
  "naam": "Keuzelijst",
  "categorie": "Formulieren en invoer",
  "wat": "Native select met label, hulp, fout en optgroups.",
  "props": "opties (waarde, label, uitgeschakeld, groep), native selectattributen",
  "standaard": "Draaiende pijl",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Keuzelijst — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-keuzelijst",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="port-component {{ className }}" data-deca="keuzelijst">
      <div class="veld" style="width:100%;max-width:20rem">
      <label class="veld__label" for="kl-gb">Grootboekrekening</label>
      <select class="select" id="kl-gb">
      <option>4400 · Crediteuren</option>
      <option>4700 · Inkopen kantoor</option>
      <option>8100 · Rente en bankkosten</option>
      </select>
      <div class="veld__hulp">De laatste keuze staat bovenaan.</div>
      </div>
    </div>
  `,
})
export class KeuzelijstComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  constructor(private readonly element: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    initialiseer("keuzelijst", this.element.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("keuzelijst", this.element.nativeElement);
  }
}
