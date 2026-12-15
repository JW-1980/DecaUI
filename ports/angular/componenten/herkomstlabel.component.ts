// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/herkomstlabel.json.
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

export const HERKOMSTLABEL_META = {
  "id": "herkomstlabel",
  "naam": "Herkomstlabel",
  "categorie": "Register van handelingen: revisie, ongedaan maken en terugdraaien",
  "wat": "De bron van een handeling met vast pictogram; AI, MCP-server en MCP-client met gestippelde paarse rand; klapt de herkomst uit (standaard Herkomst die uitklapt).",
  "props": "bron, details, uitklapbaar, kort",
  "standaard": "Herkomst die uitklapt",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Herkomstlabel — Register van handelingen: revisie, ongedaan maken en terugdraaien.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-herkomstlabel",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="herkomstlabel">
      <div class="demo demo--vol">
      <div class="demo__rij">
      <span class="herkomstlabel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>handmatig</span>
      <span class="herkomstlabel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z"/></svg>bankimport</span>
      <span class="herkomstlabel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg>AI-voorstel</span>
      </div>
      <div class="veld__hulp">Herkomst staat bij de waarde, niet in een legenda.</div>
      </div>
    </div>
  `,
})
export class HerkomstlabelComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("herkomstlabel", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("herkomstlabel", this.root.nativeElement);
  }
}
