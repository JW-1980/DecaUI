// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/trendlijn.json.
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

export const TRENDLIJN_META = {
  "id": "trendlijn",
  "naam": "Trendlijn",
  "categorie": "Meerstapsformulieren",
  "wat": "Het verloop van één cijfer als zachte lijn met verloop en eindpunt, zonder assen; een tabel voor schermlezers. Rekent niets uit en toont niets bij minder dan twee geldige punten.",
  "props": "punten (label, waarde, tekst), titel, hoogte",
  "standaard": "Rustig met focusrand",
  "accent": "Lijn die zichzelf tekent",
  "heeftGedrag": false
};

/**
 * Trendlijn — Meerstapsformulieren.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-trendlijn",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="trendlijn">
      <div style="width:100%;display:grid;gap:.3rem">
      <svg class="trendlijn" viewBox="0 0 240 60" preserveAspectRatio="none" role="img" aria-label="Omzet stijgt van 22 naar 64 duizend euro">
      <path class="vlak" d="M0.0,56.0 L26.7,46.1 L53.3,51.0 L80.0,36.2 L106.7,41.1 L133.3,26.3 L160.0,18.9 L186.7,23.8 L213.3,11.4 L240.0,4.0 L240,60 L0,60 Z"></path>
      <path class="lijn" d="M0.0,56.0 L26.7,46.1 L53.3,51.0 L80.0,36.2 L106.7,41.1 L133.3,26.3 L160.0,18.9 L186.7,23.8 L213.3,11.4 L240.0,4.0"></path>
      <circle cx="240" cy="4" r="3"></circle>
      </svg>
      <div class="demo__rij" style="justify-content:space-between"><span class="veld__hulp">jan</span><span class="veld__hulp">mrt</span><span class="veld__hulp">mei</span><span class="veld__hulp">jul</span></div>
      </div>
    </div>
  `,
})
export class TrendlijnComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("trendlijn", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("trendlijn", this.root.nativeElement);
  }
}
