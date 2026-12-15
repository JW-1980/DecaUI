// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/selectievakje.json.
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

export const SELECTIEVAKJE_META = {
  "id": "selectievakje",
  "naam": "Selectievakje",
  "categorie": "Formulieren en invoer",
  "wat": "Echt <input type=\"checkbox\"> met label als 44px-klikzone, hulptekst, fout en onbepaalde stand; SelectievakjeGroep met Alles selecteren en telling. Variant Tekenend vinkje.",
  "props": "label, beschrijving, fout, onbepaald, labelZichtbaar; groep: legenda, opties, waarden, onWijzig, alles",
  "standaard": "Tekenend vinkje",
  "accent": null,
  "heeftGedrag": true
};

/**
 * Selectievakje — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-selectievakje",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="selectievakje">
      <div style="display:grid;gap:.45rem;width:100%">
      <label class="selectievakje"><input type="checkbox" data-alles checked><span class="selectievakje__tekst"><b>Alle mutaties</b><small>3 van 3 geselecteerd</small></span></label>
      <div style="display:grid;gap:.35rem;padding-left:1.6rem">
      <label class="selectievakje"><input type="checkbox" data-kind checked>2026-0412 · Bakkerij De Vries</label>
      <label class="selectievakje"><input type="checkbox" data-kind checked>2026-0413 · Studio Noord</label>
      <label class="selectievakje"><input type="checkbox" data-kind checked>2026-0414 · Kantoor van Zant</label>
      </div>
      </div>
    </div>
  `,
})
export class SelectievakjeComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("selectievakje", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("selectievakje", this.root.nativeElement);
  }
}
