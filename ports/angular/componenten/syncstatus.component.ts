// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/syncstatus.json.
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

export const SYNCSTATUS_META = {
  "id": "syncstatus",
  "naam": "Syncstatus",
  "categorie": "Statusbalkonderdelen",
  "wat": "De stand van de sync uit SyncStatus (uit, wacht, verstuurd, geweigerd, conflict) als koppeling; alleen als component, niet in de balk van het product (C7).",
  "props": "status, href, conflictHref, laatstVerstuurd, teksten; syncstand()",
  "standaard": "Stand vloeit over",
  "accent": "Aandacht, twee keer",
  "heeftGedrag": true
};

/**
 * Syncstatus — Statusbalkonderdelen.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-syncstatus",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="syncstatus">
      <div class="demo demo--vol">
      <div class="statusbalk" style="border-radius:8px;width:100%">
      <span class="syncstatus" data-sync><span class="syncstatus__pijl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg></span><span data-synctekst>Synchroniseren…</span></span>
      </div>
      <div class="veld__hulp">De pijl draait alleen zolang het synchroniseren duurt.</div>
      </div>
    </div>
  `,
})
export class SyncstatusComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("syncstatus", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("syncstatus", this.root.nativeElement);
  }
}
