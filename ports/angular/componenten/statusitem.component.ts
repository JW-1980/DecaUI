// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/statusitem.json.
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

export const STATUSITEM_META = {
  "id": "statusitem",
  "naam": "Statusitem",
  "categorie": "Statusbalkonderdelen",
  "wat": "Eén item in de statusbalk: pictogram en korte tekst in de kleur van de toon; span, knop (onClick, met aria-haspopup=\"dialog\") of koppeling (href).",
  "props": "icoon, toon (succes, aandacht, kritiek, info, neutraal), titel, live, onClick, uitgeklapt, href, label, stand",
  "standaard": "Toestand vloeit over",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Statusitem — Statusbalkonderdelen.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-statusitem",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="statusitem">
      <div class="statusbalk" style="border-radius:8px;width:100%">
      <span class="statusitem"><span class="statusitem__stip"></span>Verbonden</span>
      <span class="statusitem">laatst bewaard 14:05</span>
      <span class="statusitem statusitem--bezig"><span class="statusitem__stip"></span>Bezig…</span>
      <span class="statusitem">v1.0.0</span>
      </div>
    </div>
  `,
})
export class StatusitemComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("statusitem", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("statusitem", this.root.nativeElement);
  }
}
