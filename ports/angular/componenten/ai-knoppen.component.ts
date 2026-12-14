// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/ai-knoppen.json.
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

export const AIKNOPPEN_META = {
  "id": "ai-knoppen",
  "naam": "AiKnop",
  "categorie": "AI en begeleiding",
  "wat": "Algemene AI-knop met popover, reden en lokale terugval.",
  "props": "label, uitleg, beschikbaar, redenUit, instellenHref, bezig, lokaal",
  "standaard": "Glinsterend pictogram",
  "accent": "Voorstel klaar met teller",
  "heeftGedrag": true
};

/**
 * AiKnop — AI en begeleiding.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-ai-knoppen",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="ai-knoppen">
      <div class="demo demo--vol">
      <div class="demo__rij">
      <button class="ai-knop" data-ai><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg>Vraag AI</button>
      <button class="ai-knop ai-knop--tover" data-tover><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z"/></svg>Tover</button>
      </div>
      <div class="veld__hulp" data-uit>De AI stelt voor, u beslist. Nooit andersom.</div>
      </div>
    </div>
  `,
})
export class AiKnoppenComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("ai-knoppen", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("ai-knoppen", this.root.nativeElement);
  }
}
