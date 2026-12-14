// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/verbindingsstatus.json.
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

export const VERBINDINGSSTATUS_META = {
  "id": "verbindingsstatus",
  "naam": "Verbindingsstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "Online of offline (netwerkmelding van de browser) en de vier standen van de Hub-verbinding.",
  "props": "stand, tekst, live",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Verbindingsstatus — Statusbalkonderdelen.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-verbindingsstatus",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="verbindingsstatus">
      <div class="demo demo--vol">
      <div class="statusbalk" style="border-radius:8px;width:100%">
      <span class="statusitem" data-verbinding><span class="statusitem__stip"></span><span data-tekst>Online</span></span>
      <button class="knop knop--tekst" style="font-size:.68rem;min-height:1.8rem" data-wissel>Simuleer offline</button>
      </div>
      <div class="veld__hulp">Offline verandert de status, niet de inhoud: u kunt blijven werken.</div>
      </div>
    </div>
  `,
})
export class VerbindingsstatusComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("verbindingsstatus", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("verbindingsstatus", this.root.nativeElement);
  }
}
