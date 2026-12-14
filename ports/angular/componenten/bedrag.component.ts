// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bedrag.json.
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

export const BEDRAG_META = {
  "id": "bedrag",
  "naam": "Bedrag",
  "categorie": "Weergave van getallen",
  "wat": "Exacte bedragweergave die nooit afbreekt; EUR of vreemde valuta, drie typografieën.",
  "props": "waarde, teken, variant, valuta",
  "standaard": "Oplichten bij wijziging",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Bedrag — Weergave van getallen.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-bedrag",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="bedrag">
      <div class="demo demo--vol">
      <div class="bedrag bedrag--groot">€ 12.480,50</div>
      <div class="demo__rij">
      <span class="bedrag">€ 84,50</span>
      <span class="bedrag bedrag--negatief">− € 1.250,00</span>
      <span class="bedrag"><span class="bedrag__valuta">EUR</span>312,40</span>
      </div>
      <div class="veld__hulp">Bedragen staan met tabelcijfers, nooit in monospace.</div>
      </div>
    </div>
  `,
})
export class BedragComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("bedrag", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("bedrag", this.root.nativeElement);
  }
}
