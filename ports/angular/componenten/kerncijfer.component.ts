// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kerncijfer.json.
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

export const KERNCIJFER_META = {
  "id": "kerncijfer",
  "naam": "Kerncijfer / Kerncijfers",
  "categorie": "Meerstapsformulieren",
  "wat": "Eén getal dat telt, met label, verandering en een korte lijn; een rij van vier voor het dashboard en de bovenkant van lijsten. Rekent niets uit: het getal komt van de rekenkern.",
  "props": "label, icoon, waarde, context, trend (tekst, richting, beoordeling), reeks, href, formaat (tegel/hero), onder, niveau",
  "standaard": "Tegels die optillen",
  "accent": "Uitgelichte tegel",
  "heeftGedrag": false
};

/**
 * Kerncijfer / Kerncijfers — Meerstapsformulieren.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-kerncijfer",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="kerncijfer">
      <div class="demo demo--vol">
      <div class="kerncijfer">
      <span class="kerncijfer__label">Omzet dit kwartaal</span>
      <span class="kerncijfer__waarde">€ 52.480,50</span>
      <span class="kerncijfer__rij"><span class="percentage percentage--op">+12,4%</span> t.o.v. vorig kwartaal</span>
      </div>
      <div class="kerncijfers" style="margin-top:.4rem">
      <div class="kerncijfer"><span class="kerncijfer__label">Openstaand</span><span class="kerncijfer__waarde" style="font-size:1.2rem">€ 8.240,00</span></div>
      <div class="kerncijfer"><span class="kerncijfer__label">Mutaties</span><span class="kerncijfer__waarde" style="font-size:1.2rem">128</span></div>
      </div>
      </div>
    </div>
  `,
})
export class KerncijferComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("kerncijfer", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("kerncijfer", this.root.nativeElement);
  }
}
