/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/actiedialoog.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "actiedialoog",
  "naam": "Actiedialoog",
  "categorie": "Vensters en context",
  "wat": "Dialoog voor één handeling (bevestigen of bewaren) op Dialoog: Annuleren en een primaire of gevaar-knop; tijdens bezig knoppen uit en niet te sluiten; fout als Melding (kritiek, of aandacht bij een weigering). Een promise uit onBevestig laat de dialoog zelf bezig en fout beheren (COMPONENT-STANDAARD-1, 30-11-2026). Tests: packages/ui/src/componenten/Actiedialoog.test.tsx.",
  "props": "open, titel, tekst, bevestigLabel, annuleerLabel, bevestigIcoon, gevaar, kanBevestigen, onBevestig, onSluit, onKlaar, bezig, fout, foutTitel, foutTekst, children",
  "standaard": "Venster uit zijn knop",
  "accent": null,
  "heeftGedrag": true
};

/** Actiedialoog — Vensters en context. */
export default function Actiedialoog(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("actiedialoog", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="actiedialoog"
      {...rest}
    >
      <div class="demo demo--vol">
      <button class="knop knop--gevaar" data-open=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>Mutatie verwijderen</button>
      <dialog class="dialoog" data-dlg="" aria-labelledby="ad-titel">
      <div class="dialoog__vlak actiedialoog__vlak">
      <div class="dialoog__kop">
      <div class="dialoog__titel" id="ad-titel">Mutatie 2026-0412 verwijderen?</div>
      <button class="sluitknop" data-sluit="" aria-label="Sluiten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
      </div>
      <ul class="actiedialoog__lijst">
      <li>De boeking verdwijnt uit grootboek 4400.</li>
      <li>De koppeling met de bankmutatie wordt verbroken.</li>
      <li>U kunt dit binnen 30 dagen ongedaan maken.</li>
      </ul>
      <div class="dialoog__voet">
      <button class="knop knop--tekst" data-sluit="">Annuleren</button>
      <button class="knop knop--gevaar" data-sluit="">Verwijderen</button>
      </div>
      </div>
      </dialog>
      </div>
    </div>
  );
}

Actiedialoog.meta = meta;
