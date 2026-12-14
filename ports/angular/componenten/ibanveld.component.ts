// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/ibanveld.json.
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

export const IBANVELD_META = {
  "id": "ibanveld",
  "naam": "IbanVeld / IbanWeergave",
  "categorie": "Formulieren en invoer",
  "wat": "IBAN-invoer die spaties en kleine letters toestaat en bij het verlaten in groepen van vier zet; het veld toont zelf geen fout, de aanroeper geeft ibanFout(waarde) als fout (Nederlandse tekst per reden uit IBAN_FOUTTEKSTEN, of eigen teksten). Alleen een voorcontrole: de kern controleert opnieuw. IbanWeergave toont een IBAN in groepen die niet afbreken (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/IbanVeld.test.tsx.",
  "props": "waarde, onWaarde, alle Invoerveld-props; ibanFout(invoer, teksten?); IbanWeergave iban",
  "standaard": "Plakken en opschonen",
  "accent": "Vergelijken met de administratie",
  "heeftGedrag": false
};

/**
 * IbanVeld / IbanWeergave — Formulieren en invoer.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-ibanveld",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="ibanveld">
      <div class="demo demo--vol">
      <div class="veld" style="max-width:22rem">
      <label class="veld__label" for="ib-in">IBAN</label>
      <input class="invoer" id="ib-in" style="font-family:var(--d-mono);letter-spacing:.06em" value="NL18 RABO 0123 4567 89">
      </div>
      <div class="iban">
      <span class="iban__waarde">NL18 RABO 0123 4567 89</span>
      <span class="iban__controle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>Elfproef klopt</span>
      </div>
      </div>
    </div>
  `,
})
export class IbanveldComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("ibanveld", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("ibanveld", this.root.nativeElement);
  }
}
