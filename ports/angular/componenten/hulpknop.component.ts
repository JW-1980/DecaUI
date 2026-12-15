// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/hulpknop.json.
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

export const HULPKNOP_META = {
  "id": "hulpknop",
  "naam": "HulpKnop",
  "categorie": "Vensters en context",
  "wat": "Het standaard help-icoon met label; opent het hulppaneel en geeft de focus terug. Zonder hulpId kiest de app de uitleg van de huidige route uit de gebruikershandleiding.",
  "props": "titel, kort, uitgebreid, label, ariaLabel, compact, icoon",
  "standaard": "Vraagteken wordt sluitkruis",
  "accent": null,
  "heeftGedrag": true
};

/**
 * HulpKnop — Vensters en context.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-hulpknop",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="hulpknop">
      <div class="demo">
      <div class="demo__rij">
      <span style="font-size:.8125rem">Periode vergrendelen</span>
      <button class="hulpknop" data-hulp aria-expanded="false" aria-label="Uitleg over vergrendelen">?</button>
      </div>
      <div class="hulp" data-paneel hidden>
      <span>Een vergrendelde periode kan alleen door een beheerder worden heropend. Boek eerst alle openstaande posten.</span>
      </div>
      </div>
    </div>
  `,
})
export class HulpknopComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("hulpknop", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("hulpknop", this.root.nativeElement);
  }
}
