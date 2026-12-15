// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/bannerkaart.json.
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

export const BANNERKAART_META = {
  "id": "bannerkaart",
  "naam": "BannerKaart",
  "categorie": "AI en begeleiding",
  "wat": "Advertentiekaart met plaatshouderbeeld, actie en uitleg.",
  "props": "id, label, titel, afbeelding, actie*, uitleg, onDismiss",
  "standaard": "Uitleg die openvouwt",
  "accent": null,
  "heeftGedrag": false
};

/**
 * BannerKaart — AI en begeleiding.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-bannerkaart",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="bannerkaart">
      <div class="bannerkaart" style="width:100%">
      <span class="chip d-chip d-chip--merk" style="align-self:start">Nieuw</span>
      <div class="bannerkaart__titel">Btw-aangifte in één keer</div>
      <div class="bannerkaart__tekst">DecaUI vult de aangifte voor uit uw boekingen en laat zien waar het bedrag vandaan komt.</div>
      <div><button class="knop knop--primair" style="min-height:2.3rem;font-size:.76rem">Zo werkt het</button></div>
      </div>
    </div>
  `,
})
export class BannerkaartComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("bannerkaart", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("bannerkaart", this.root.nativeElement);
  }
}
