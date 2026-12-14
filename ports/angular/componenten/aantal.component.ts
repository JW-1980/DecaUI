// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aantal.json.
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

export const AANTAL_META = {
  "id": "aantal",
  "naam": "Aantal",
  "categorie": "Weergave van getallen",
  "wat": "Aantal in NL-notatie met duizendtallen; rondt nooit af.",
  "props": "waarde, decimalen",
  "standaard": "Plus één",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Aantal — Weergave van getallen.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-aantal",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="aantal">
      <div class="demo demo--vol">
      <div class="demo__rij" style="gap:1.2rem">
      <span class="aantal" style="font-size:1.25rem">12<span class="aantal__eenheid">stuks</span></span>
      <span class="aantal">1.284<span class="aantal__eenheid">mutaties</span></span>
      </div>
      <div class="veld__hulp">Eenheid met vaste spatie, ook voor de schermlezer.</div>
      </div>
    </div>
  `,
})
export class AantalComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("aantal", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("aantal", this.root.nativeElement);
  }
}
