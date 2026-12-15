// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/lijstregel.json.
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

export const LIJSTREGEL_META = {
  "id": "lijstregel",
  "naam": "Lijstregel",
  "categorie": "Formulieren en invoer",
  "wat": "Eén regel in een kaartlijst: label (met optionele subtekst) links, statuslabel of getal rechts, scheidingslijn tussen regels en optioneel een voortgangsbalk. Voor de werkomgevingsdashboards (ONTWERP-CIJFERVELD-B). Rekent niets.",
  "props": "label, subtekst, getal, badge (toon, tekst), voortgang, voortgangLabel, element",
  "standaard": null,
  "accent": null,
  "heeftGedrag": false
};

/**
 * Lijstregel — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-lijstregel",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="lijstregel">
      <div style="width:100%">

      <button class="lijstregel">
      <span class="lijstregel__bol">BD</span>
      <span class="lijstregel__tekst"><b>Bakkerij De Vries</b><span>14 maart · 4400</span></span>
      <span class="lijstregel__waarde">− € 84,50</span>
      </button>
      <button class="lijstregel">
      <span class="lijstregel__bol">SN</span>
      <span class="lijstregel__tekst"><b>Studio Noord</b><span>13 maart · 4700</span></span>
      <span class="lijstregel__waarde">− € 1.250,00</span>
      </button>
      <button class="lijstregel">
      <span class="lijstregel__bol">GG</span>
      <span class="lijstregel__tekst"><b>Gemeente Groningen</b><span>12 maart · 8100</span></span>
      <span class="lijstregel__waarde">− € 312,40</span>
      </button>
      </div>
    </div>
  `,
})
export class LijstregelComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("lijstregel", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("lijstregel", this.root.nativeElement);
  }
}
