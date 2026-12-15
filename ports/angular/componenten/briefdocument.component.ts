// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/briefdocument.json.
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

export const BRIEFDOCUMENT_META = {
  "id": "briefdocument",
  "naam": "BriefDocument",
  "categorie": "Documenten en rapporten",
  "wat": "Brief of memo met afzender, geadresseerde, datum en body.",
  "props": "afzender, geadresseerde, datum, onderwerp, logo, voet",
  "standaard": "Verzenden vraagt bevestiging",
  "accent": null,
  "heeftGedrag": false
};

/**
 * BriefDocument — Documenten en rapporten.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-briefdocument",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="briefdocument">
      <div class="document" style="width:100%">
      <div class="document__watermerk">CONCEPT</div>
      <div class="document__kop">
      <div>
      <div class="document__afzender">Studio Noord</div>
      <div style="font-size:.62rem;color:#6a6c7c">Oude Boteringestraat 42 · Groningen</div>
      </div>
      <div class="document__meta">14-03-2026<br>2026-0412</div>
      </div>
      <div class="document__titel">Aanmaning openstaande factuur</div>
      <p class="document__alinea">Beste heer De Vries,</p>
      <p class="document__alinea">Op 28 februari is factuur 2026-0398 vervallen. Wij verzoeken u het bedrag van € 84,50 binnen veertien dagen te voldoen.</p>
      <p class="document__alinea">Met vriendelijke groet,<br>Studio Noord</p>
      </div>
    </div>
  `,
})
export class BriefdocumentComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("briefdocument", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("briefdocument", this.root.nativeElement);
  }
}
