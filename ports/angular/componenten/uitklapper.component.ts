// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/uitklapper.json.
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

export const UITKLAPPER_META = {
  "id": "uitklapper",
  "naam": "Uitklapper",
  "categorie": "Basisbediening",
  "wat": "Uitklapkop met het paneel eronder, gecontroleerd (open, onOpenChange) of ongecontroleerd (standaardOpen), optioneel als Kaart; een dicht paneel staat niet in de pagina (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Uitklapper.test.tsx.",
  "props": "titel, meta, open, onOpenChange, standaardOpen, kopNiveau, alsKaart, paneelId, dichtInDom (§12e)",
  "standaard": "Zachte hoogte",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Uitklapper — Basisbediening.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-uitklapper",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="uitklapper">
      <div style="display:grid;gap:.4rem;width:100%">
      <div class="uitklapper">
      <button class="uitklapper__kop" aria-expanded="true">Kenmerken <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="uitklapper__vlak"><div><div class="uitklapper__inhoud">Project, kostendrager en btw-code zijn gezet.</div></div></div>
      </div>
      <div class="uitklapper">
      <button class="uitklapper__kop" aria-expanded="false">Bijlagen (1) <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="uitklapper__vlak"><div><div class="uitklapper__inhoud">factuur-2026-0412.pdf · 84 kB</div></div></div>
      </div>
      </div>
    </div>
  `,
})
export class UitklapperComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("uitklapper", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("uitklapper", this.root.nativeElement);
  }
}
