// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bestandskiezer.json.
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

export const BESTANDSKIEZER_META = {
  "id": "bestandskiezer",
  "naam": "Bestandskiezer",
  "categorie": "Formulieren en invoer",
  "wat": "Een Knop die een verborgen bestandsveld opent (COMPONENT-STANDAARD-1, 30-11-2026): alleen de knop is focusbaar, het veld zit buiten de tabvolgorde en wordt na elke keuze geleegd, zodat hetzelfde bestand opnieuw gekozen kan worden. Alle Knop-props gelden. Controle op type en grootte blijft bij de aanroeper; sleepgebied en lijst met gekozen bestanden zijn nog kandidaat.",
  "props": "onKies(bestanden), accept, capture, multiple, disabled, bezig, alle Knop-props, ref (knop, open())",
  "standaard": "Voortgangsring om het bestandsicoon",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Bestandskiezer — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-bestandskiezer",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="bestandskiezer">
      <label class="bestandskiezer" style="width:100%">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 3v12M7 8l5-5 5 5"/></svg>
      <span><b>Sleep een bestand hierheen</b><br>of <span style="color:var(--primary);text-decoration:underline">kies een bestand</span> · PDF of JPG, max. 10 MB</span>
      <input type="file" accept="application/pdf,image/jpeg,image/png">
      <span class="veld__hulp" data-bestand></span>
      </label>
    </div>
  `,
})
export class BestandskiezerComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("bestandskiezer", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("bestandskiezer", this.root.nativeElement);
  }
}
