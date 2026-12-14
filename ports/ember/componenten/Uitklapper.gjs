/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/uitklapper.json. */
import Component from "@glimmer/component";
import { modifier } from "ember-modifier";
import { initialiseer, opruimen } from "../../js/index.mjs";

export const meta = {
  "id": "uitklapper",
  "naam": "Uitklapper",
  "categorie": "Basisbediening",
  "wat": "Uitklapkop met het paneel eronder, gecontroleerd (open, onOpenChange) of ongecontroleerd (standaardOpen), optioneel als Kaart; een dicht paneel staat niet in de pagina (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Uitklapper.test.tsx.",
  "props": "titel, meta, open, onOpenChange, standaardOpen, kopNiveau, alsKaart, paneelId, dichtInDom (§12e)",
  "standaard": "Zachte hoogte",
  "accent": null,
  "heeftGedrag": true
};

const levenscyclus = modifier((element, [id]) => {
  initialiseer(id, element);
  return () => opruimen(id, element);
});

/** Uitklapper — Basisbediening. */
export default class Uitklapper extends Component {
  get className() {
    return this.args.className ?? "";
  }

  <template>
    <div
      class="port-component {{this.className}}"
      data-deca="uitklapper"
      {{levenscyclus "uitklapper"}}
    >
      <div style="display:grid;gap:.4rem;width:100%">
      <div class="uitklapper">
      <button class="uitklapper__kop" aria-expanded="true">Kenmerken <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="uitklapper__vlak"><div><div class="uitklapper__inhoud">Project, kostendrager en btw-code zijn gezet.</div></div></div>
      </div>
      <div class="uitklapper">
      <button class="uitklapper__kop" aria-expanded="false">Bijlagen (1) <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="uitklapper__vlak"><div><div class="uitklapper__inhoud">factuur-2026-0412.pdf · 84 kB</div></div></div>
      </div>
      </div>
    </div>
  </template>
}
