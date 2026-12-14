// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/getalveld.json.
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

export const GETALVELD_META = {
  "id": "getalveld",
  "naam": "Getalveld",
  "categorie": "Formulieren en invoer",
  "wat": "Getal zonder valuta, met dezelfde normalisatie; voor percentages, aantallen, uren en koersen.",
  "props": "waarde, onWijzig, decimalen, voorvoegsel, nasuffix",
  "standaard": "Pijltoetsen met tik",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Getalveld — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-getalveld",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="getalveld">
      <div class="veld" style="width:100%;max-width:13rem">
      <label class="veld__label" for="gv-aantal">Aantal</label>
      <div style="display:flex;gap:.3rem">
      <button class="knop knop--secundair" data-min aria-label="Eén minder" style="width:2.75rem;padding:0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg></button>
      <input class="invoer" id="gv-aantal" type="text" inputmode="numeric" value="12" style="text-align:center;flex:1">
      <button class="knop knop--secundair" data-plus aria-label="Eén meer" style="width:2.75rem;padding:0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
      </div>
      <div class="veld__hulp">Stap 1, minstens 1.</div>
      </div>
    </div>
  `,
})
export class GetalveldComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("getalveld", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("getalveld", this.root.nativeElement);
  }
}
