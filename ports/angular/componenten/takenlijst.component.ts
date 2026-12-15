// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/takenlijst.json.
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

export const TAKENLIJST_META = {
  "id": "takenlijst",
  "naam": "Takenlijst / Taak",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "To-do of checklist met selectievakje, titel, status, uitleg en actie.",
  "props": "taken, label, leegTekst, voet; per taak afgevinkt, onWissel, status, extra, actie",
  "standaard": "Afvinken met getekend vinkje",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Takenlijst / Taak — Lijsten, tabellen en paginering.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-takenlijst",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="takenlijst">
      <div class="demo demo--vol">
      <ul class="takenlijst" data-taken>
      <li class="taak" data-klaar="nee">
      <span class="taak__greep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg></span>
      <span class="taak__tekst">
      <span class="taak__titel">Btw-aangifte Q1 controleren</span>
      <span class="taak__meta"><span class="taak__prioriteit taak__prioriteit--hoog">Hoog</span> · vandaag</span>
      </span>
      <label class="selectievakje"><input type="checkbox" aria-label="Btw-aangifte Q1 controleren"><span class="alleen-lezer">Klaar</span></label>
      </li>
      <li class="taak" data-klaar="nee">
      <span class="taak__greep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg></span>
      <span class="taak__tekst">
      <span class="taak__titel">Bankmutaties van maart afletteren</span>
      <span class="taak__meta"><span class="taak__prioriteit">Normaal</span> · deze week</span>
      </span>
      <label class="selectievakje"><input type="checkbox" aria-label="Bankmutaties afletteren"></label>
      </li>
      <li class="taak taak--klaar" data-klaar="ja">
      <span class="taak__greep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg></span>
      <span class="taak__tekst">
      <span class="taak__titel">Jaarrekening 2025 vastgesteld</span>
      <span class="taak__meta"><span class="taak__prioriteit">Normaal</span> · klaar</span>
      </span>
      <label class="selectievakje"><input type="checkbox" checked aria-label="Jaarrekening 2025"></label>
      </li>
      </ul>
      <div class="veld__hulp" data-taaktelling>1 van 3 klaar</div>
      </div>
    </div>
  `,
})
export class TakenlijstComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("takenlijst", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("takenlijst", this.root.nativeElement);
  }
}
