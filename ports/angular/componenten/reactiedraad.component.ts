// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/reactiedraad.json.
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

export const REACTIEDRAAD_META = {
  "id": "reactiedraad",
  "naam": "Reactiedraad",
  "categorie": "Lijsten, tabellen en paginering",
  "wat": "Gesprek als boom van reacties (feature REACTIEDRAAD-1, docs/BRONNENFORUM-FO.md §5): type en status als pil met pictogram en woord, herkomstlabel, hoogstens drie niveaus inspringing en daarna plat met Antwoord op …, verwijderd door de schrijver, schrijfveld met soort bijdrage. Toestanden leeg (met Nieuw gesprek), laden, fout (Opnieuw proberen), alleen-lezen (slot met Inloggen en Account maken) en schrijven (tekst blijft staan bij een fout, alles uit tijdens het plaatsen). Haalt niets op. Varianten Antwoordveld klapt uit (standaard) en Telefoon: draad als volgend scherm (volgendScherm).",
  "props": "reacties (id, ouderId, auteur, op, tekst, type, status, label, verwijderd), laden, fout, onOpnieuw, alleenLezen, alleenLezenSlot, onPlaatsen, onBeantwoorden, onOplossen, onMelden, onMarkeerAlsAntwoord, onNieuwGesprek, volgendScherm",
  "standaard": "Antwoordveld klapt uit",
  "accent": "Telefoon: draad als volgend scherm",
  "heeftGedrag": true
};

/**
 * Reactiedraad — Lijsten, tabellen en paginering.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-reactiedraad",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="reactiedraad">
      <div class="reactiedraad" style="width:100%">
      <div class="reactie">
      <span class="reactie__bol">AH</span>
      <div class="reactie__vlak">
      <div class="reactie__kop"><b>Anna</b><span>14:02</span></div>
      <span>De factuur van Studio Noord hoort bij project Mercurius.</span>
      </div>
      </div>
      <div class="reactie reactie--eigen">
      <span class="reactie__bol">JW</span>
      <div class="reactie__vlak">
      <div class="reactie__kop"><b>Jan Willem</b><span>14:05</span></div>
      <span>Aangepast. De kostenplaats staat nu goed.</span>
      </div>
      </div>
      <div class="reactie__invoer">
      <input class="invoer" data-invoer placeholder="Schrijf een reactie…" aria-label="Reactie">
      <button class="knop knop--primair" data-stuur aria-label="Verstuur"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
      </div>
      <div class="veld__hulp">Enter verstuurt; de tekst blijft in de thread.</div>
      </div>
    </div>
  `,
})
export class ReactiedraadComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("reactiedraad", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("reactiedraad", this.root.nativeElement);
  }
}
