// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/revisiehistorie.json.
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

export const REVISIEHISTORIE_META = {
  "id": "revisiehistorie",
  "naam": "Revisiehistorie",
  "categorie": "Revisiehistorie",
  "wat": "Bewaarde versies met wie, wanneer, diff en herstelknop; herstellen schrijft een nieuwe versie.",
  "props": "revisies, veldLabels, magHerstellen, onHerstel, onOpnieuw, fout",
  "standaard": "Tijdlijn met uitklapbare versies",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Revisiehistorie — Revisiehistorie.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-revisiehistorie",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="revisiehistorie">
      <div class="revisiehistorie" style="width:100%">
      <div class="revisie revisie--nu">
      <span class="revisie__stip"></span>
      <div>
      <div class="revisie__kop"><b>Vandaag 14:05</b><span>Jan Willem</span><span class="herkomstlabel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>handmatig</span></div>
      <div class="revisie__diff"><del>Kostenplaats: 4700</del><ins>Kostenplaats: Marketing</ins></div>
      </div>
      </div>
      <div class="revisie">
      <span class="revisie__stip"></span>
      <div>
      <div class="revisie__kop"><b>13 maart 09:12</b><span>Anna</span></div>
      <div class="revisie__diff"><ins>Factuur gekoppeld aan 2026-0412</ins></div>
      </div>
      </div>
      <div class="revisie">
      <span class="revisie__stip"></span>
      <div>
      <div class="revisie__kop"><b>12 maart 16:40</b><span>Systeem</span></div>
      <div class="revisie__diff"><del>Bedrag: € 85,00</del><ins>Bedrag: € 84,50</ins></div>
      </div>
      </div>
      <button class="knop knop--tekst" style="font-size:.72rem;justify-self:start"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8"/><path d="M3 3v5h5"/></svg>Deze versie herstellen</button>
      </div>
    </div>
  `,
})
export class RevisiehistorieComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("revisiehistorie", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("revisiehistorie", this.root.nativeElement);
  }
}
