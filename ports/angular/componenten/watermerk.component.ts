// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/watermerk.json.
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

export const WATERMERK_META = {
  "id": "watermerk",
  "naam": "Watermerk",
  "categorie": "Documenten en rapporten",
  "wat": "Diagonaal watermerk over een document of scherm.",
  "props": "tekst, toon, grootte, dekking",
  "standaard": "Conceptwatermerk",
  "accent": "Van concept naar vastgesteld",
  "heeftGedrag": false
};

/**
 * Watermerk — Documenten en rapporten.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-watermerk",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="watermerk">
      <div class="watermerk" style="width:100%">
      <span class="watermerk__tekst">CONCEPT</span>
      <div style="position:absolute;left:.7rem;top:.6rem;font-family:var(--d-mono);font-size:.55rem;color:var(--on-surface-variant);text-transform:uppercase;letter-spacing:.06em">Nog niet verstuurd</div>
      </div>
    </div>
  `,
})
export class WatermerkComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("watermerk", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("watermerk", this.root.nativeElement);
  }
}
