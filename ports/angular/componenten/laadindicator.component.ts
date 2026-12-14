// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/laadindicator.json.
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

export const LAADINDICATOR_META = {
  "id": "laadindicator",
  "naam": "Laadindicator",
  "categorie": "Formulier- en weergavebouwstenen",
  "wat": "Ring met role=\"status\" en label; verschijnt na 400 ms; stil bij prefers-reduced-motion en html.animaties-uit.",
  "props": "label, grootte, inline, toon, zichtbaarLabel, vertraging, blok",
  "standaard": "Zachte staart",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Laadindicator — Formulier- en weergavebouwstenen.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-laadindicator",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="laadindicator">
      <div class="demo demo--vol">
      <div class="laadindicator"><span class="laadindicator__ring"></span>Mutaties ophalen…</div>
      <div class="laadindicator" style="font-size:.75rem"><span class="laadindicator__ring" style="width:.8rem;height:.8rem"></span>Bezig met controleren</div>
      <div class="veld__hulp">De tekst staat naast de ring, nooit alleen de ring.</div>
      </div>
    </div>
  `,
})
export class LaadindicatorComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("laadindicator", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("laadindicator", this.root.nativeElement);
  }
}
