// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/wizard.json.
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

export const WIZARD_META = {
  "id": "wizard",
  "naam": "Wizard",
  "categorie": "Meerstapsformulieren",
  "wat": "Omhulsel voor een meerstapsformulier: stapper, voortgang, inhoud en voet. Opent standaard als modaal venster (WizardVenster); weergave=\"ingebed\" alleen voor een gedocumenteerde uitzondering.",
  "props": "stappen, huidig, onKies, vrijKiesbaar, afgerond, variatie, voortgang, voet, weergave, titel, ondertitel, icoon, onSluiten, breedte",
  "standaard": "Panelen schuiven met de richting",
  "accent": "Voltooien met bevestiging",
  "heeftGedrag": true
};

/**
 * Wizard — Meerstapsformulieren.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-wizard",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="wizard">
      <div class="wizard" style="width:100%" data-wizard>
      <ol class="stapper" data-stapper>
      <li class="stapper__stap stapper__stap--actief"><span class="stapper__bol">1</span>Gegevens</li>
      <li class="stapper__lijn"></li>
      <li class="stapper__stap"><span class="stapper__bol">2</span>Bedrag</li>
      <li class="stapper__lijn"></li>
      <li class="stapper__stap"><span class="stapper__bol">3</span>Klaar</li>
      </ol>
      <div class="wizard__vlak" data-vlak>Stap 1 van 3 · Wie ontvangt de factuur?</div>
      <div class="wizard__voet">
      <button class="knop knop--tekst" data-terug disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>Terug</button>
      <button class="knop knop--primair" data-verder>Volgende<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </div>
      </div>
    </div>
  `,
})
export class WizardComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("wizard", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("wizard", this.root.nativeElement);
  }
}
