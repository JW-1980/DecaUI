// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/datumbereik.json.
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

export const DATUMBEREIK_META = {
  "id": "datumbereik",
  "naam": "Datumbereik",
  "categorie": "Formulieren en invoer",
  "wat": "Twee vrije datums (van en tot en met) met één controle dat de einddatum niet vóór de begindatum ligt; de fout staat bij het tweede veld. Voorinstellingen komen als volledige { van, tot }-paren van de aanroeper.",
  "props": "van, tot, onWijzig, label, vanLabel, totLabel, min, max, voorinstellingen, hulptekst, fout, uitgeschakeld",
  "standaard": "Dagenteller met periode in woorden",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Datumbereik — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-datumbereik",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="datumbereik">
      <div style="display:grid;gap:.45rem;width:100%">
      <div class="datumbereik">
      <input class="invoer" type="text" placeholder="01-01-2026" value="01-01-2026" aria-label="Vanaf">
      <span class="datumbereik__tot">tot</span>
      <input class="invoer" type="text" placeholder="31-03-2026" value="31-03-2026" aria-label="Tot en met">
      </div>
      <div class="demo__rij">
      <button class="knop knop--tekst" style="font-size:.72rem">Deze maand</button>
      <button class="knop knop--tekst" style="font-size:.72rem">Dit kwartaal</button>
      <button class="knop knop--tekst" style="font-size:.72rem">Dit jaar</button>
      </div>
      </div>
    </div>
  `,
})
export class DatumbereikComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("datumbereik", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("datumbereik", this.root.nativeElement);
  }
}
