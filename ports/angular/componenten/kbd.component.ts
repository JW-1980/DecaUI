// Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kbd.json.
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

export const KBD_META = {
  "id": "kbd",
  "naam": "Kbd",
  "categorie": "Basisbediening",
  "wat": "Toets of sneltoets als semantisch <kbd> (KBD-1, 30-11-2026); voor het commandopalet, het overzicht van sneltoetsen, de bovenbalk en het menu Bestand. Tests: packages/ui/src/componenten/Kbd.test.tsx.",
  "props": "grootte (sm, md), variant (toets, tekst), aria-hidden, className",
  "standaard": "Rustige toets",
  "accent": null,
  "heeftGedrag": false
};

/**
 * Kbd — Basisbediening.
 * Standalone component; de canonieke markup staat in de template.
 */
@Component({
  selector: "deca-kbd",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "deca-host" },
  template: `
    <div #root class="port-component {{ className }}" data-deca="kbd">
      <div class="demo">
      <div class="demo__rij"><span class="kbd">⌘</span><span class="kbd">K</span><span class="aantal" style="color:var(--on-surface-variant);font-size:.75rem">Commandopalet</span></div>
      <div class="demo__rij"><span class="kbd kbd--groot">⌘</span><span class="kbd kbd--groot">↵</span><span class="aantal" style="color:var(--on-surface-variant);font-size:.75rem">Boeken en sluiten</span></div>
      <div class="demo__rij"><span class="kbd">Esc</span><span class="aantal" style="color:var(--on-surface-variant);font-size:.75rem">Sluiten</span></div>
      </div>
    </div>
  `,
})
export class KbdComponent implements AfterViewInit, OnDestroy {
  @Input() className = "";

  @ViewChild("root", { static: true }) root!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    initialiseer("kbd", this.root.nativeElement);
  }

  ngOnDestroy(): void {
    opruimen("kbd", this.root.nativeElement);
  }
}
