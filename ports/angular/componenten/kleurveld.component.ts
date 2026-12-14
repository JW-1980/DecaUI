// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kleurveld.json.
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

export const KLEURVELD_META = {
  "id": "kleurveld",
  "naam": "Kleurveld",
  "categorie": "Formulieren en invoer",
  "wat": "Kleurcode als tekst met de systeemkleurkiezer ervoor; alleen een geldige #rrggbb gaat naar de aanroeper (ronde 4, §12e).",
  "props": "label, waarde, onWijzig, hulptekst, fout, uitleg, disabled, required",
  "standaard": "Rustig kiezer en code",
  "accent": "Met vaste keuzes",
  "heeftGedrag": true
};

/**
 * Kleurveld — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-kleurveld",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="kleurveld">
      <div class="demo demo--vol">
      <div class="kleurveld">
      <label class="kleurveld__vak" style="background:#2b3bc4">
      <input type="color" value="#2b3bc4" aria-label="Kies een kleur">
      </label>
      <span class="kleurveld__waarde" data-waarde>#2B3BC4</span>
      </div>
      <div class="kleurstaal" data-stalen>
      <button type="button" style="background:#2b3bc4" aria-label="Kleur #2b3bc4" aria-pressed="true"></button><button type="button" style="background:#0f766e" aria-label="Kleur #0f766e" aria-pressed="false"></button><button type="button" style="background:#b45309" aria-label="Kleur #b45309" aria-pressed="false"></button><button type="button" style="background:#b91c1c" aria-label="Kleur #b91c1c" aria-pressed="false"></button><button type="button" style="background:#6b4fc4" aria-label="Kleur #6b4fc4" aria-pressed="false"></button><button type="button" style="background:#3d4056" aria-label="Kleur #3d4056" aria-pressed="false"></button>
      </div>
      </div>
    </div>
  `,
})
export class KleurveldComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("kleurveld", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("kleurveld", this.root.nativeElement);
  }
}
