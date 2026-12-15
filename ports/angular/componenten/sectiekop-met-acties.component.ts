// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/sectiekop-met-acties.json.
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

export const SECTIEKOPMETACTIES_META = {
  "id": "sectiekop-met-acties",
  "naam": "Sectiekop",
  "categorie": "Basisbediening",
  "wat": "Kop van een sectie binnen een pagina: titel in een echt kopniveau links, acties of status rechts; op een smal scherm lopen de acties door en breekt een lange titel af (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/MeerUitleg.test.tsx (samen met MeerUitleg).",
  "props": "titel, kopNiveau (2, 3, 4), acties, id",
  "standaard": "Inklapbare sectie",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Sectiekop — Basisbediening.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-sectiekop-met-acties",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="sectiekop-met-acties">
      <div class="sectiekop" style="width:100%">
      <div class="sectiekop__titel">Recente boekingen <span class="statuslabel statuslabel--neutraal">24</span></div>
      <div class="sectiekop__acties">
      <button class="knop knop--tekst" style="font-size:.78rem">Alles bekijken <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </div>
      </div>
    </div>
  `,
})
export class SectiekopMetActiesComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("sectiekop-met-acties", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("sectiekop-met-acties", this.root.nativeElement);
  }
}
