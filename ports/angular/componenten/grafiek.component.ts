// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/grafiek.json.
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

export const GRAFIEK_META = {
  "id": "grafiek",
  "naam": "Grafiek",
  "categorie": "Visualisatie en indeling",
  "wat": "Staaf-, lijn-, taart- of metergrafiek met tekstalternatief.",
  "props": "soort, gegevens, titel, eenheid, kleuren, beweging, hoogte, meterMaximum, onKies, band (gevuld vlak tussen twee reeksen, LIQ90-BAND)",
  "standaard": "Groeiende staven",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Grafiek — Visualisatie en indeling.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-grafiek",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="grafiek">
      <div class="grafiek">
      <div class="grafiek__vlak" role="img" aria-label="Omzet per maand: oktober 34, november 58, december 42, januari 71, februari 48, maart 84 duizend euro">
      <div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:40.476190476190474"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:69.04761904761905"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:50"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:84.52380952380952"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:57.14285714285714"></div><div class="grafiek__staaf" style="--waarde:100"></div>
      </div>
      <div class="grafiek__labels"><span>okt</span><span>nov</span><span>dec</span><span>jan</span><span>feb</span><span>mrt</span></div>
      <div class="veld__hulp">Omzet in duizenden euro's · maart is de lopende maand.</div>
      </div>
    </div>
  `,
})
export class GrafiekComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("grafiek", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("grafiek", this.root.nativeElement);
  }
}
