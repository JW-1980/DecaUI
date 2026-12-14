// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/velduitleg.json.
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

export const VELDUITLEG_META = {
  "id": "velduitleg",
  "naam": "VeldUitleg",
  "categorie": "Vensters en context",
  "wat": "Het i-icoon naast een veldlabel (HULP-3): korte uitleg in een niet-modale popover, Meer uitleg opent het hulppaneel bij de alinea van het veld. Elk standaardveld krijgt het met de prop uitleg; de app bouwt die prop met veldUitleg(route, element) uit apps/web/src/hulp/veldhulp.ts. Ontwerp ZES-B9 (operator-opdracht, zonder Stitch): design/verkenning-premium/hulp-herkomst.html — pictogram 16 px in een rond vlak van 28 px (aanraakdoel 44 px), indigo bij aanwijzen en open, popover dekkend met dunne rand en zachte schaduw. In een Keuzerondjegroep staat het icoon buiten de legend, zodat de groepsnaam alleen het label is.",
  "props": "label, uitleg (kort, onMeer, anker, titel, meerLabel)",
  "standaard": "Rustig met focusrand",
  "accent": "Zachte opkomst",
  "heeftGedrag": true
};

/**
 * VeldUitleg — Vensters en context.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-velduitleg",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="velduitleg">
      <div class="velduitleg" style="width:100%;max-width:22rem">
      <span class="velduitleg__term">Kostendrager
      <button class="hulpknop" aria-label="Uitleg over kostendrager" data-tip>?</button>
      </span>
      <span data-uitleg hidden>De kostenplaats binnen een project. Laat leeg als de boeking niet aan een project hangt.</span>
      <input class="invoer" value="Marketing" aria-label="Kostendrager">
      </div>
    </div>
  `,
})
export class VelduitlegComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("velduitleg", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("velduitleg", this.root.nativeElement);
  }
}
