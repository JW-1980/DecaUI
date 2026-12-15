// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/knop.json.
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

export const KNOP_META = {
  "id": "knop",
  "naam": "Knop",
  "categorie": "Basisbediening",
  "wat": "Commandoknop met vier varianten, optioneel icoon en 44 px-minimum. De hoekafronding volgt het token --knop-radius (standaard 0.5rem; pil in het thema Loop, LOOP-PIL-1).",
  "props": "variant, icoon, breed, native knopattributen; als link: KnopLink (href, extern, §12e)",
  "standaard": "Fysieke druk",
  "accent": "Zwevende primaire actie",
  "heeftGedrag": true
};

/**
 * Knop — Basisbediening.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-knop",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="knop">

      <div class="demo demo--vol">
      <div class="demo__rij">
      <button class="knop knop--primair" data-boek>Boeken</button>
      <button class="knop knop--secundair">Annuleren</button>
      <button class="knop knop--tekst">Meer <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      </div>
      <div class="demo__rij">
      <button class="knop knop--gevaar">Verwijderen</button>
      <button class="knop knop--secundair" disabled>Uit</button>
      <button class="knop knop--secundair" aria-label="Download"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5"/></svg></button>
      </div>
      </div>
    </div>
  `,
})
export class KnopComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("knop", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("knop", this.root.nativeElement);
  }
}
