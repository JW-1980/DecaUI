// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bronfilter.json.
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

export const BRONFILTER_META = {
  "id": "bronfilter",
  "naam": "Bronfilter",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "Tabs (pil) per bron met teller, boven het register (standaard Markering glijdt naar de bron).",
  "props": "actief, onWijzig, tellers, paneelId",
  "standaard": "Markering glijdt naar de bron",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Bronfilter — Register van handelingen: revisie, ongedaan maken en terugdraaien.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-bronfilter",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="bronfilter">
      <div class="demo demo--vol">
      <div class="bronfilter" data-bron>
      <button class="filterchip" aria-pressed="true">Alles</button>
      <button class="filterchip" aria-pressed="false">Bank</button>
      <button class="filterchip" aria-pressed="false">AI</button>
      <button class="filterchip" aria-pressed="false">Handmatig</button>
      </div>
      <div class="veld__hulp" data-uit>Alle herkomsten</div>
      </div>
    </div>
  `,
})
export class BronfilterComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("bronfilter", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("bronfilter", this.root.nativeElement);
  }
}
