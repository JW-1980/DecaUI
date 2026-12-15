// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/periodekiezer.json.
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

export const PERIODEKIEZER_META = {
  "id": "periodekiezer",
  "naam": "Periodekiezer",
  "categorie": "Formulieren en invoer",
  "wat": "Kiest een boekjaar, maand of btw-tijdvak uit de jaren die de aanroeper aanlevert; toont de stand van het jaar (lopend, open, afgesloten) als tekst en pictogram. Rekent geen boekjaren of tijdvakken uit.",
  "props": "soort, waarde, onWijzig, jaren, label, hulptekst, fout, uitgeschakeld, toonStatus, tijdvakSoorten",
  "standaard": "Stapper met glijdend jaartal",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Periodekiezer — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-periodekiezer",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="periodekiezer">
      <div style="display:grid;gap:.5rem;width:100%">
      <div class="periodekiezer" role="group" aria-label="Periode">
      <button type="button" aria-pressed="false">Q1</button>
      <button type="button" aria-pressed="true">Q2</button>
      <button type="button" aria-pressed="false">Q3</button>
      <button type="button" aria-pressed="false">Q4</button>
      </div>
      <div class="veld__hulp">1 april – 30 juni 2026 · 128 mutaties</div>
      </div>
    </div>
  `,
})
export class PeriodekiezerComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("periodekiezer", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("periodekiezer", this.root.nativeElement);
  }
}
