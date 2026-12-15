// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/formuliervoet.json.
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

export const FORMULIERVOET_META = {
  "id": "formuliervoet",
  "naam": "FormulierVoet",
  "categorie": "Basisbediening",
  "wat": "Vaste actiebalk: links secundair, rechts primair.",
  "props": "links, rechts, className",
  "standaard": "Opslaan wordt bevestiging",
  "accent": null,
  "heeftGedrag": false
};

/**
 * FormulierVoet — Basisbediening.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-formuliervoet",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="formuliervoet">
      <div class="werkvlak" style="width:100%">
      <div class="veld__hulp">Wijzigingen worden pas bewaard als u opslaat.</div>
      <div class="werkvlak__voet">
      <button class="knop knop--tekst">Annuleren</button>
      <button class="knop knop--secundair">Concept bewaren</button>
      <button class="knop knop--primair">Opslaan</button>
      </div>
      </div>
    </div>
  `,
})
export class FormuliervoetComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("formuliervoet", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("formuliervoet", this.root.nativeElement);
  }
}
