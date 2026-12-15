// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/keuzekaarten.json.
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

export const KEUZEKAARTEN_META = {
  "id": "keuzekaarten",
  "naam": "Keuzekaarten",
  "categorie": "Formulieren en invoer",
  "wat": "Radiogroep als kaarten, met fieldset/legend en native radio's.",
  "props": "legenda, naam, keuzes, waarde, onChange, kolommen",
  "standaard": "Vinkje dat zich tekent",
  "accent": "Gekozen kaart naar voren",
  "heeftGedrag": false
};

/**
 * Keuzekaarten — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-keuzekaarten",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="keuzekaarten">
      <fieldset class="keuzekaarten" style="width:100%">
      <legend class="veld__label" style="margin-bottom:.4rem">Soort relatie</legend>
      <label class="keuzekaart">
      <input type="radio" name="kk-soort" value="zakelijk" checked>
      <span class="keuzerondje"></span>
      <span class="keuzekaart__tekst"><b>Zakelijk</b><span>Met btw-nummer en KvK</span></span>
      </label>
      <label class="keuzekaart">
      <input type="radio" name="kk-soort" value="particulier">
      <span class="keuzerondje"></span>
      <span class="keuzekaart__tekst"><b>Particulier</b><span>Zonder btw, wel factuur</span></span>
      </label>
      </fieldset>
    </div>
  `,
})
export class KeuzekaartenComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("keuzekaarten", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("keuzekaarten", this.root.nativeElement);
  }
}
