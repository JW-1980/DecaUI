// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/percentage.json.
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

export const PERCENTAGE_META = {
  "id": "percentage",
  "naam": "Percentage",
  "categorie": "Weergave van getallen",
  "wat": "Percentage met komma, duizendtallen en procentteken; verwijdert eindnullen.",
  "props": "waarde, decimalen",
  "standaard": "Met minibalk",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Percentage — Weergave van getallen.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-percentage",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="percentage">
      <div class="demo demo--vol">
      <div class="demo__rij" style="gap:1.4rem">
      <span class="percentage percentage--op">+4,2%</span>
      <span class="percentage percentage--neer">−1,8%</span>
      <span class="percentage">0,0%</span>
      </div>
      <div class="veld__hulp">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>
      </div>
    </div>
  `,
})
export class PercentageComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("percentage", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("percentage", this.root.nativeElement);
  }
}
