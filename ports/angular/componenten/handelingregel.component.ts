// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/handelingregel.json.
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

export const HANDELINGREGEL_META = {
  "id": "handelingregel",
  "naam": "Handelingregel",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Eén handeling: bron, wat, wanneer, status, terugdraaiklasse, hangt af van, Ongedaan maken/Compenseren/Opnieuw doen; op een grens geen knop maar de route; revisie-diff via Revisiehistorie (standaard Regel die openklapt, accent Compensatie schuift onder de handeling).",
  "props": "handeling, onOngedaanMaken, onOpnieuwDoen, onRoute, afhankelijkheidNamen, revisies, veldLabels, details, bezig",
  "standaard": "Regel die openklapt",
  "accent": "Compensatie schuift onder de handeling",
  "heeftGedrag": true
};

/**
 * Handelingregel — Register van handelingen: revisie, ongedaan maken en terugdraaien.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-handelingregel",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="handelingregel">
      <div class="demo demo--vol">
      <div class="handelingregel">
      <span class="handelingregel__tekst">Mutatie 2026-0412 verwijderd <span>· 30 dagen ongedaan te maken</span></span>
      <button class="knop knop--tekst" style="font-size:.72rem;min-height:2rem" data-ongedaan><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8"/><path d="M3 3v5h5"/></svg>Ongedaan</button>
      </div>
      <div class="veld__hulp" data-uit>Ongedaan maken schrijft een nieuwe versie, geen verwijdering.</div>
      </div>
    </div>
  `,
})
export class HandelingregelComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("handelingregel", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("handelingregel", this.root.nativeElement);
  }
}
