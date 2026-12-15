/* Gegenereerd door ports/tools/bouw-poorten.mjs uit ports/spec/componenten/kalender.json. */
import { onMount, splitProps } from "solid-js";
import { initialiseer } from "../../js/index.mjs";

export const meta = {
  "id": "kalender",
  "naam": "Kalender",
  "categorie": "Formulieren en invoer",
  "wat": "Maandraster met roosternavigatie (pijltjes, Home/End, Page Up/Down, Shift voor een jaar), één tabstop, aria-selected, aria-current=\"date\", grenzen met aria-disabled, termijnen in de toegankelijke naam. Variant Gekozen dag groeit in.",
  "props": "waarde, onKies, min, max, termijnen, weeknummers, vandaag, autoFocus",
  "standaard": "Gekozen dag groeit in",
  "accent": "Maand schuift in de bladerrichting",
  "heeftGedrag": true
};

/** Kalender — Formulieren en invoer. */
export default function Kalender(props) {
  const [lokaal, rest] = splitProps(props, ["className", "class"]);
  let root;

  onMount(() => initialiseer("kalender", root));

  return (
    <div
      ref={root}
      class={
        "port-component" +
        (lokaal.className ? " " + lokaal.className : "") +
        (lokaal.class ? " " + lokaal.class : "")
      }
      data-deca="kalender"
      {...rest}
    >
      <div class="kalender" data-kalender=""></div>
    </div>
  );
}

Kalender.meta = meta;
