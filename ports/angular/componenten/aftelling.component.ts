// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/aftelling.json.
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

export const AFTELLING_META = {
  "id": "aftelling",
  "naam": "Aftelling",
  "categorie": "Meerstapsformulieren",
  "wat": "Telt zelf af tot een eindtijd: Nog mm:ss geldig met een aflopende balk (Voortgangsbalk). Rekent op de klok, stopt na verlopen en bij verwijderen, roept onVerlopen één keer aan en meldt zich bij een schermlezer alleen bij nog één minuut en bij verlopen (aria-live=\"polite\").",
  "props": "tot (Date), onVerlopen, label, duur, className; hulpfunctie formatAftelling",
  "standaard": "Laatste minuut in aandacht",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Aftelling — Meerstapsformulieren.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-aftelling",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="aftelling">
      <div class="demo demo--vol">
      <div class="aftelling" data-aftelling>
      <span class="aftelling__deel"><span class="aftelling__getal" data-deel="u">00</span><span class="aftelling__label">uur</span></span>
      <span class="aftelling__scheiding">:</span>
      <span class="aftelling__deel"><span class="aftelling__getal" data-deel="m">15</span><span class="aftelling__label">min</span></span>
      <span class="aftelling__scheiding">:</span>
      <span class="aftelling__deel"><span class="aftelling__getal" data-deel="s">00</span><span class="aftelling__label">sec</span></span>
      </div>
      <div class="demo__rij">
      <button class="knop knop--secundair" style="font-size:.72rem;min-height:2.2rem" data-start><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>Start 15 seconden</button>
      <span class="veld__hulp">Daarna stopt de beweging.</span>
      </div>
      </div>
    </div>
  `,
})
export class AftellingComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("aftelling", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("aftelling", this.root.nativeElement);
  }
}
